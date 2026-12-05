// v0.21: Board Games India retailers added to Where to buy, after a 30 Nov 2026 check of official sites and public Maps listings.
// Skipped where a public shop could not be verified: Board Game Kingdom, Toys Wagon, and Toyhood. See the deploy log in the private wishiknewbgd-drafts repo.
// Run through POST /api/admin/migrate with header x-migration: v21 (x-dry-run: 1 first).
// Inserts a new entry only when (section, slug) is free. Safe to run more than once.
import { INSERTS, PATCHES } from './migrate_v21_data.js';

const NAME = 'v21_bgi_retailers_where_to_buy';
const CHECKED = '2026-11-30';
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

export async function migrateV21(q, { dry = false } = {}) {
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
