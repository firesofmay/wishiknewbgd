import pg from 'pg';
import crypto from 'node:crypto';
import { applyDraftPreview } from './preview_drafts.js';

let pool;
export function db() {
  if (!pool) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    const local = /@(127\.0\.0\.1|localhost)[:/]/.test(url);
    pool = new pg.Pool({ connectionString: url, max: 3, ssl: local ? false : { rejectUnauthorized: false } });
    // An idle connection dropped by the database (Neon suspends idle projects) must not crash the instance; a crash empties the in-memory entries copy.
    pool.on('error', (e) => { console.error('pg pool idle client error', e && e.message); });
  }
  return pool;
}
export const q = (text, params) => db().query(text, params);

export const SCHEMA = `
create table if not exists entries (
  id serial primary key,
  section text not null,
  slug text not null,
  fields jsonb not null,
  sort_order integer not null default 0,
  status text not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (section, slug)
);
create index if not exists entries_section_idx on entries (section, status, sort_order);
create table if not exists submissions (
  id serial primary key,
  kind text not null check (kind in ('new','edit')),
  entry_id integer references entries(id) on delete set null,
  section text,
  proposed jsonb not null,
  original jsonb,
  email text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  ip_hash text,
  legacy_ref text unique,
  note text
);
create index if not exists submissions_status_idx on submissions (status, created_at);
create table if not exists newsletter_subscribers (
  id serial primary key,
  email text not null unique,
  created_at timestamptz not null default now(),
  source text,
  status text not null default 'subscribed',
  ip_hash text
);
`;

export const SECTIONS = ['events', 'communities', 'games', 'designers', 'artists', 'india_orgs', 'stores', 'global_publishers', 'global_designers', 'creators', 'manufacturers'];

export function slugify(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'entry';
}

export function ipHash(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim() || 'unknown';
  const key = process.env.ADMIN_TOKEN || 'wishiknewbgd';
  return crypto.createHmac('sha256', key).update(ip).digest('hex').slice(0, 32);
}

// Every page, the sitemap, the search index, llms files and the calendar are built from the approved entries.
// Pulling the whole table (about 0.2 MB) for each of those requests was the main use of Neon network transfer, so
// this keeps one copy per server instance and only asks the database for a small fingerprint (a few bytes) to see
// whether anything changed. The full table is pulled again only when the fingerprint changes, or on a cold start.
// Each caller still gets its own fresh copy, so nothing can change data that another request is using.
// ENTRIES_CHECK_SECONDS sets how often the fingerprint is checked (default 60). 0 checks on every request.
const CHECK_MS = (() => { const n = Number(process.env.ENTRIES_CHECK_SECONDS); return Number.isFinite(n) && n >= 0 ? n * 1000 : 60000; })();
const ENTRIES_SQL = `select id, section, slug, fields, created_at from entries where status = 'approved' order by section, sort_order, id`;
const FINGERPRINT_SQL = `select count(*)::int as n, coalesce(md5(string_agg(id::text || '|' || section || '|' || slug || '|' || sort_order::text || '|' || fields::text, E'\n' order by id)), '') as v from entries where status = 'approved'`;
let held = null;      // { text, ver, checkedAt }
let loading = null;   // one refresh at a time per instance
export const entriesCacheStats = { fullPulls: 0, checks: 0, hits: 0, lastPullBytes: 0 };

async function refreshEntries() {
  const now = Date.now();
  try {
    if (held) {
      entriesCacheStats.checks++;
      const { rows } = await q(FINGERPRINT_SQL);
      const ver = rows[0].n + ':' + rows[0].v;
      if (ver === held.ver) { held.checkedAt = now; return held.text; }
    }
    // Same snapshot for the fingerprint and the rows, so they always match.
    const c = await db().connect();
    try {
      await c.query('begin isolation level repeatable read read only');
      const f = await c.query(FINGERPRINT_SQL);
      const r = await c.query(ENTRIES_SQL);
      await c.query('commit');
      const text = JSON.stringify(r.rows);
      held = { text, ver: f.rows[0].n + ':' + f.rows[0].v, checkedAt: Date.now() };
      entriesCacheStats.fullPulls++; entriesCacheStats.lastPullBytes = text.length;
      console.log('entries full pull', r.rows.length, 'rows', text.length, 'bytes');
      return text;
    } catch (e) { try { await c.query('rollback'); } catch {} throw e; }
    finally { c.release(); }
  } catch (e) {
    if (held) { console.error('entries refresh failed, serving the copy held in memory', e && e.message); held.checkedAt = now - CHECK_MS + 10000; return held.text; }
    throw e;
  }
}
async function entriesText() {
  if (CHECK_MS > 0 && held && Date.now() - held.checkedAt < CHECK_MS) { entriesCacheStats.hits++; return held.text; }
  if (!loading) loading = refreshEntries().finally(() => { loading = null; });
  return loading;
}

export async function allApproved() {
  const rows = JSON.parse(await entriesText());
  const out = Object.fromEntries(SECTIONS.map((s) => [s, []]));
  for (const r of rows) if (out[r.section]) out[r.section].push({ ...r.fields, _id: r.id, _slug: r.slug, _created: r.created_at });
  return applyDraftPreview(out);
}

export function readBody(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  return b && typeof b === 'object' ? b : null;
}

export function isBot(b) {
  return Boolean(String(b.website || '').trim()) || (Number(b.elapsed) > 0 && Number(b.elapsed) < 1500);
}

export async function tooMany(table, hash, perHour) {
  const { rows } = await q(`select count(*)::int as n from ${table} where ip_hash = $1 and created_at > now() - interval '1 hour'`, [hash]);
  return rows[0].n >= perHour;
}

function tokenMatches(got, want) {
  return Boolean(want && got && got.length === want.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want)));
}
function presented(req) {
  const auth = String(req.headers.authorization || '');
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : String(req.headers['x-admin-token'] || '').trim();
}
// Only checks the given env var names. Admin pages and writes pass ['ADMIN_TOKEN'];
// the read-only digest passes ['DIGEST_TOKEN', 'ADMIN_TOKEN'].
export function requireToken(req, res, names) {
  const got = presented(req);
  const ok = names.some((n) => tokenMatches(got, process.env[n]));
  if (!ok) { res.status(401).json({ error: 'Not authorised.' }); return false; }
  res.setHeader('Cache-Control', 'no-store');
  return true;
}
export const requireAdmin = (req, res) => requireToken(req, res, ['ADMIN_TOKEN']);
