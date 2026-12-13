import pg from 'pg';
import crypto from 'node:crypto';
import fs from 'node:fs';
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
// whether anything changed. The full table is pulled again only when the fingerprint changes.
// A cold start used to pull the whole table too. Now each deployment can carry a snapshot of the approved entries
// (lib/entries_snapshot.json, written by scripts/build_entries_snapshot.mjs right before a deploy and never committed).
// A cold start seeds the held copy from that snapshot and then runs the normal fingerprint check at once, so the table
// is pulled only if the database no longer matches the snapshot. A missing, unreadable or tampered snapshot is ignored
// and the cold start pulls from the database as before. Set ENTRIES_SNAPSHOT=off to ignore the snapshot.
// Each caller still gets its own fresh copy, so nothing can change data that another request is using.
// ENTRIES_CHECK_SECONDS sets how often the fingerprint is checked (default 60). 0 checks on every request.
const CHECK_MS = (() => { const n = Number(process.env.ENTRIES_CHECK_SECONDS); return Number.isFinite(n) && n >= 0 ? n * 1000 : 60000; })();
export const ENTRIES_SQL = `select id, section, slug, fields, created_at from entries where status = 'approved' order by section, sort_order, id`;
export const FINGERPRINT_SQL = `select count(*)::int as n, coalesce(md5(string_agg(id::text || '|' || section || '|' || slug || '|' || sort_order::text || '|' || fields::text, E'\n' order by id)), '') as v from entries where status = 'approved'`;
export const SNAPSHOT_FILE = new URL('./entries_snapshot.json', import.meta.url);
export const SNAPSHOT_FORMAT = 1;
let held = null;      // { text, ver, checkedAt, source: 'snapshot' | 'database', verified: boolean }
let loading = null;   // one refresh at a time per instance
let snapshotInfo = { present: false, used: false, reason: 'not tried yet' };
export const entriesCacheStats = { fullPulls: 0, checks: 0, hits: 0, lastPullBytes: 0, snapshotSeeds: 0 };

// One consistent read of the approved rows and their fingerprint. Used by cold starts without a snapshot and by the snapshot builder.
export async function readEntriesConsistent() {
  const c = await db().connect();
  try {
    await c.query('begin isolation level repeatable read read only');
    const f = await c.query(FINGERPRINT_SQL);
    const r = await c.query(ENTRIES_SQL);
    await c.query('commit');
    return { rows: r.rows, ver: f.rows[0].n + ':' + f.rows[0].v };
  } catch (e) { try { await c.query('rollback'); } catch {} throw e; }
  finally { c.release(); }
}
export const snapshotChecksum = (text) => crypto.createHash('sha256').update(text).digest('hex');

// Returns { text, ver, builtAt, count } or null (with the reason kept in snapshotInfo). Never throws.
function loadSnapshot() {
  snapshotInfo = { present: false, used: false, reason: 'no snapshot file in this deployment' };
  if (String(process.env.ENTRIES_SNAPSHOT || '').toLowerCase() === 'off') { snapshotInfo.reason = 'switched off by ENTRIES_SNAPSHOT=off'; return null; }
  let raw;
  try { raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8'); } catch { return null; }
  snapshotInfo.present = true;
  try {
    const s = JSON.parse(raw);
    if (!s || s.format !== SNAPSHOT_FORMAT || !Array.isArray(s.rows)) throw new Error('unknown format');
    if (!s.rows.length) throw new Error('no rows');
    for (const r of s.rows) if (!r || !Number.isInteger(r.id) || typeof r.section !== 'string' || typeof r.slug !== 'string' || !r.fields || typeof r.fields !== 'object') throw new Error('bad row');
    const text = JSON.stringify(s.rows);
    if (snapshotChecksum(text) !== s.sha256) throw new Error('checksum mismatch');
    if (typeof s.ver !== 'string' || !s.ver.startsWith(s.rows.length + ':')) throw new Error('fingerprint does not match the row count');
    snapshotInfo = { present: true, used: false, reason: 'ok', ver: s.ver, builtAt: s.builtAt || null, rows: s.rows.length, bytes: text.length };
    return { text, ver: s.ver };
  } catch (e) {
    snapshotInfo.reason = 'snapshot ignored: ' + (e && e.message);
    console.error('entries snapshot ignored, falling back to the database', e && e.message);
    return null;
  }
}

async function refreshEntries() {
  const now = Date.now();
  try {
    if (!held) {
      const snap = loadSnapshot();
      // checkedAt 0: the fingerprint check below runs on this very request, before anything is served as verified.
      if (snap) { held = { text: snap.text, ver: snap.ver, checkedAt: 0, source: 'snapshot', verified: false }; snapshotInfo.used = true; entriesCacheStats.snapshotSeeds++; }
    }
    if (held) {
      entriesCacheStats.checks++;
      const { rows } = await q(FINGERPRINT_SQL);
      const ver = rows[0].n + ':' + rows[0].v;
      if (ver === held.ver) { held.checkedAt = Date.now(); held.verified = true; return held.text; }
    }
    // Same snapshot for the fingerprint and the rows, so they always match.
    const { rows, ver } = await readEntriesConsistent();
    const text = JSON.stringify(rows);
    held = { text, ver, checkedAt: Date.now(), source: 'database', verified: true };
    entriesCacheStats.fullPulls++; entriesCacheStats.lastPullBytes = text.length;
    console.log('entries full pull', rows.length, 'rows', text.length, 'bytes');
    return text;
  } catch (e) {
    if (held) { console.error('entries refresh failed, serving the copy held in memory (' + held.source + ')', e && e.message); held.checkedAt = now - CHECK_MS + 10000; return held.text; }
    throw e;
  }
}
async function entriesText() {
  if (CHECK_MS > 0 && held && Date.now() - held.checkedAt < CHECK_MS) { entriesCacheStats.hits++; return held.text; }
  if (!loading) loading = refreshEntries().finally(() => { loading = null; });
  return loading;
}

// For GET /api/admin/digest?view=entries-sync: what this instance holds, what the deployment's snapshot says, and what the database says now.
export async function entriesSyncStatus() {
  await entriesText().catch(() => {});
  let live = null, liveError = null;
  try { const { rows } = await q(FINGERPRINT_SQL); live = rows[0].n + ':' + rows[0].v; } catch (e) { liveError = String(e && e.message || e); }
  const snap = snapshotInfo;
  return {
    live_fingerprint: live,
    live_error: liveError,
    snapshot: { present: snap.present, valid: snap.reason === 'ok', used_to_seed: snap.used, reason: snap.reason, fingerprint: snap.ver || null, built_at: snap.builtAt || null, rows: snap.rows || null, matches_live: snap.ver && live ? snap.ver === live : null },
    held: held ? { source: held.source, fingerprint: held.ver, verified_against_database: held.verified, last_checked_at: held.checkedAt ? new Date(held.checkedAt).toISOString() : null, matches_live: live ? held.ver === live : null } : null,
    check_seconds: CHECK_MS / 1000,
    counters: { ...entriesCacheStats },
    in_sync: Boolean(live && held && held.ver === live),
  };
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
