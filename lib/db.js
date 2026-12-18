import pg from 'pg';
import crypto from 'node:crypto';
import fs from 'node:fs';

let pool;
export function db() {
  if (!pool) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    const local = /@(127\.0\.0\.1|localhost)[:/]/.test(url);
    pool = new pg.Pool({ connectionString: url, max: 3, ssl: local ? false : { rejectUnauthorized: true }, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10000, statement_timeout: 10000 });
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
  // Keyed by IP_HASH_KEY, with no fallback: without it no hash is stored and the rate limit counts everyone in one shared bucket.
  const key = process.env.IP_HASH_KEY;
  if (!key) return null;
  return crypto.createHmac('sha256', key).update(ip).digest('hex').slice(0, 32);
}

// Every page, the sitemap, the search index, llms files and the calendar are built from the approved entries.
// Each server instance keeps one copy of them in memory.
//
// Each deployment carries a snapshot of the approved entries (lib/entries_snapshot.json, written by
// scripts/build_entries_snapshot.mjs right before a deploy and never committed). It also carries the latest approved
// submissions shown on /changes, each checked by its own checksum. Content changes ship with the
// Tuesday and Friday releases, and each release carries a fresh snapshot, so a valid snapshot is the truth:
// the instance serves it and never reads the entries from the database. A change made to the database goes live
// with the next release. Set ENTRIES_SNAPSHOT=off to ignore the snapshot.
//
// If the snapshot is missing, unreadable or tampered with, the instance falls back to the database: it loads the
// table once and re-checks a small fingerprint every ENTRIES_CHECK_SECONDS seconds (default 60).
// Each caller gets its own fresh copy, so nothing can change data that another request is using.
const DB_CHECK_MS = (() => { const n = Number(process.env.ENTRIES_CHECK_SECONDS); return Number.isFinite(n) && n >= 0 ? n * 1000 : 60000; })();
export const ENTRIES_SQL = `select id, section, slug, fields, created_at from entries where status = 'approved' order by section, sort_order, id`;
// The latest approved submissions, as /changes lists them.
export const CHANGES_SQL = `select s.kind, s.section, s.reviewed_at, e.slug, coalesce(e.fields->>'name', s.proposed->>'name') as name
  from submissions s left join entries e on e.id = s.entry_id where s.status = 'approved' and s.reviewed_at is not null order by s.reviewed_at desc limit 60`;
export const FINGERPRINT_SQL = `select count(*)::int as n, coalesce(md5(string_agg(id::text || '|' || section || '|' || slug || '|' || sort_order::text || '|' || fields::text, E'\n' order by id)), '') as v from entries where status = 'approved'`;
export const SNAPSHOT_FILE = new URL('./entries_snapshot.json', import.meta.url);
export const SNAPSHOT_FORMAT = 1;
let held = null;      // { text, ver, checkedAt, source: 'snapshot' | 'database' }
let loading = null;   // one load or check at a time per instance
let snapshotTried = false;
export const entriesCacheStats = { fullPulls: 0, checks: 0, hits: 0, lastPullBytes: 0, snapshotSeeds: 0 };

// One consistent read of the approved rows and their fingerprint. Used by loads from the database and by the snapshot builder.
export async function readEntriesConsistent() {
  const c = await db().connect();
  try {
    await c.query('begin isolation level repeatable read read only');
    const f = await c.query(FINGERPRINT_SQL);
    const r = await c.query(ENTRIES_SQL);
    const ch = await c.query(CHANGES_SQL);
    await c.query('commit');
    return { rows: r.rows, ver: f.rows[0].n + ':' + f.rows[0].v, changes: ch.rows };
  } catch (e) { try { await c.query('rollback'); } catch {} throw e; }
  finally { c.release(); }
}
export const snapshotChecksum = (text) => crypto.createHash('sha256').update(text).digest('hex');

// The snapshot's /changes list, or null when it is missing or fails its checksum (then /changes reads the database).
function snapshotChanges(s) {
  if (!Array.isArray(s.changes) || snapshotChecksum(JSON.stringify(s.changes)) !== s.changes_sha256) return null;
  const ok = s.changes.every((c) => c && typeof c.kind === 'string' && typeof c.reviewed_at === 'string');
  return ok ? s.changes : null;
}

// Reads and validates the snapshot file of this deployment. Returns { ok, reason, ver, builtAt, rows, text, changes }. Never throws.
export function readSnapshotFile() {
  if (String(process.env.ENTRIES_SNAPSHOT || '').toLowerCase() === 'off') return { ok: false, present: false, reason: 'switched off by ENTRIES_SNAPSHOT=off' };
  let raw;
  try { raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8'); } catch { return { ok: false, present: false, reason: 'no snapshot file in this deployment' }; }
  try {
    const s = JSON.parse(raw);
    if (!s || s.format !== SNAPSHOT_FORMAT || !Array.isArray(s.rows)) throw new Error('unknown format');
    if (!s.rows.length) throw new Error('no rows');
    for (const r of s.rows) if (!r || !Number.isInteger(r.id) || typeof r.section !== 'string' || typeof r.slug !== 'string' || !r.fields || typeof r.fields !== 'object') throw new Error('bad row');
    const text = JSON.stringify(s.rows);
    if (snapshotChecksum(text) !== s.sha256) throw new Error('checksum mismatch');
    if (typeof s.ver !== 'string' || !s.ver.startsWith(s.rows.length + ':')) throw new Error('fingerprint does not match the row count');
    return { ok: true, present: true, reason: 'ok', ver: s.ver, builtAt: s.builtAt || null, rows: s.rows.length, text, changes: snapshotChanges(s) };
  } catch (e) {
    return { ok: false, present: true, reason: 'snapshot ignored: ' + (e && e.message) };
  }
}

async function pullFromDatabase() {
  const { rows, ver } = await readEntriesConsistent();
  const text = JSON.stringify(rows);
  held = { text, ver, checkedAt: Date.now(), source: 'database' };
  entriesCacheStats.fullPulls++; entriesCacheStats.lastPullBytes = text.length;
  console.log('entries full pull', rows.length, 'rows', text.length, 'bytes');
  return text;
}

async function refreshEntries() {
  const now = Date.now();
  try {
    if (!held && !snapshotTried) {
      snapshotTried = true;
      const snap = readSnapshotFile();
      if (snap.ok) {
        held = { text: snap.text, ver: snap.ver, checkedAt: now, source: 'snapshot', changes: snap.changes };
        entriesCacheStats.snapshotSeeds++;
        return held.text;
      }
      if (snap.present) console.error('entries snapshot ignored, falling back to the database:', snap.reason);
    }
    if (!held) return await pullFromDatabase();
    // Database mode only: the snapshot copy is never re-checked.
    entriesCacheStats.checks++;
    const { rows } = await q(FINGERPRINT_SQL);
    if (rows[0].n + ':' + rows[0].v === held.ver) { held.checkedAt = Date.now(); return held.text; }
    return await pullFromDatabase();
  } catch (e) {
    if (held) { // keep serving what we have and try again in 10 seconds
      console.error('entries check failed, serving the copy held in memory (' + held.source + ')', e && e.message);
      held.checkedAt = now - DB_CHECK_MS + 10000;
      return held.text;
    }
    throw e;
  }
}

async function entriesText() {
  if (held && (held.source === 'snapshot' || Date.now() - held.checkedAt < DB_CHECK_MS)) { entriesCacheStats.hits++; return held.text; }
  if (!loading) loading = refreshEntries().finally(() => { loading = null; });
  return loading;
}

// The fingerprint of the entries this instance serves, for the X-Entries-Ver response header.
export async function entriesVersion() {
  try { await entriesText(); return held ? held.ver : null; } catch { return null; }
}
export async function setEntriesVersionHeader(res) {
  const v = await entriesVersion();
  if (v) res.setHeader('X-Entries-Ver', v);
}

// For GET /api/admin/digest?view=entries-sync. Reads the snapshot file of this deployment (the same file the page
// functions carry) and compares it with the live database on demand. It does not report any instance's memory,
// because each function has its own. What visitors are served is shown by the X-Entries-Ver header on public pages.
export async function entriesSyncStatus() {
  const snap = readSnapshotFile();
  let live = null, liveError = null;
  try { const { rows } = await q(FINGERPRINT_SQL); live = rows[0].n + ':' + rows[0].v; } catch (e) { liveError = String(e && e.message || e); }
  return {
    live_fingerprint: live,
    live_error: liveError,
    snapshot: { present: snap.present, valid: snap.ok, reason: snap.reason, fingerprint: snap.ver || null, built_at: snap.builtAt || null, rows: snap.rows || null, matches_live: snap.ok && live ? snap.ver === live : null },
    mode: snap.ok ? 'snapshot' : 'database (fallback)',
    in_sync: Boolean(snap.ok && live && snap.ver === live),
    note: 'Compare X-Entries-Ver on a public page (for example /indian-games) with live_fingerprint. In snapshot mode, database changes go live with the next release.',
  };
}

// The /changes list bundled in this deployment's snapshot, or null when the instance is not serving a valid snapshot
// that carries one. Reads the file once per instance.
export async function snapshotChangesList() {
  try { await entriesText(); } catch { return null; }
  return held && held.source === 'snapshot' && Array.isArray(held.changes) ? held.changes : null;
}

export async function allApproved() {
  const rows = JSON.parse(await entriesText());
  const out = Object.fromEntries(SECTIONS.map((s) => [s, []]));
  for (const r of rows) if (out[r.section]) out[r.section].push({ ...r.fields, _id: r.id, _slug: r.slug, _created: r.created_at });
  return out;
}

export function readBody(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  return b && typeof b === 'object' ? b : null;
}

export function isBot(b) {
  return Boolean(String(b.website || '').trim()) || (Number(b.elapsed) > 0 && Number(b.elapsed) < 1500);
}

// True when the request carries a Bearer token equal to one of the named environment variables.
export function tokenMatchesAny(req, names) {
  const auth = String(req.headers.authorization || '');
  const got = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  return names.some((n) => tokenMatches(got, process.env[n]));
}

export async function tooMany(table, hash, perHour) {
  const { rows } = await q(`select count(*)::int as n from ${table} where ip_hash = $1 and created_at > now() - interval '1 hour'`, [hash || 'no-ip-hash-key']);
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
