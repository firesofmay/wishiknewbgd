// v36.24: listings of 15 Dec 2026. Adds Rivolt Games and Ogel (Where to buy), Tabletop Tour and Saturday Board Game Brunch
// (Events), Board Game Company and The Fun Boardgames (Groups), and 15 Indian publishers and studios. Fills in the dates of
// Unbored Nights: Christmas Edition and removes street addresses and a phone number from store blurbs.
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// Run through POST /api/admin/migrate with header x-migration: v36.24 (dry run is the default; x-apply: 1 for the real run).
// Reads only the rows it touches, to keep Neon network transfer low. Safe to run more than once.
import { INSERTS, PATCHES } from './migrate_v36_24_data.js';

const NAME = 'v36_24_listings_privacy';
const CHECKED = '2026-12-15';
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

export async function migrateV3624(q, { dry = false } = {}) {
  if (!dry) await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const out = { name: NAME, dry, inserted: [], patched: [], unchanged: [], conflicts: [], missing: [] };
  const keys = [...INSERTS, ...PATCHES].map((r) => `${r.section}:${r.slug}`);
  const { rows } = await q(`select id, section, slug, fields from entries where section || ':' || slug = any($1)`, [keys]);
  const byKey = new Map(rows.map((r) => [`${r.section}:${r.slug}`, r]));
  const nextSort = {};
  for (const r of INSERTS) {
    const key = `${r.section}:${r.slug}`;
    if (byKey.has(key)) { out.unchanged.push(key); continue; }
    if (nextSort[r.section] === undefined) {
      const mx = await q(`select coalesce(max(sort_order), 0) as n from entries where section = $1`, [r.section]);
      nextSort[r.section] = Number(mx.rows[0].n);
    }
    nextSort[r.section] += 10;
    out.inserted.push(key);
    if (!dry) await q(`insert into entries (section, slug, fields, sort_order, status) values ($1, $2, $3::jsonb, $4, 'approved')`, [r.section, r.slug, JSON.stringify({ ...r.fields, last_checked: CHECKED }), nextSort[r.section]]);
  }
  for (const p of PATCHES) {
    const key = `${p.section}:${p.slug}`;
    const row = byKey.get(key);
    if (!row) { out.missing.push(key); continue; }
    const f = row.fields || {};
    if (Object.entries(p.set).every(([k, v]) => same(f[k], v))) { out.unchanged.push(key); continue; }
    const bad = Object.entries(p.expect).filter(([k, v]) => !same(f[k], v)).map(([k]) => k);
    if (bad.length) { out.conflicts.push({ key, fields: bad }); continue; }
    out.patched.push({ key, fields: Object.keys(p.set) });
    if (!dry) await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [row.id, JSON.stringify({ ...p.set, last_checked: CHECKED })]);
  }
  if (!dry) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
