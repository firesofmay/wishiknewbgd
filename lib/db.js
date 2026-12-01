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

export async function allApproved() {
  const { rows } = await q(`select id, section, slug, fields, created_at from entries where status = 'approved' order by section, sort_order, id`);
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
