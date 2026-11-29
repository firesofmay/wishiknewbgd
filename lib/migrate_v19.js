// v0.19: My Toys (Ghatkopar East, Mumbai) on Where to buy, from the Board Games India retailers page and a public Maps listing.
// PlacesSearch (cursor.concierge) was not installed in this session, so the Maps check used public listing data for the same address.
// Run through POST /api/admin/migrate with header x-migration: v19 (x-dry-run: 1 first).
// Inserts a new entry only when (section, slug) is free. Safe to run more than once.
import { INSERTS, PATCHES } from './migrate_v19_data.js';

const NAME = 'v19_my_toys_ghatkopar';
const CHECKED = '2026-11-29';
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

export async function migrateV19(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const out = { name: NAME, dry, inserted: [], patched: [], unchanged: [], conflicts: [], missing: [] };
  const { rows } = await q(`select id, section, slug, fields from entries`);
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
