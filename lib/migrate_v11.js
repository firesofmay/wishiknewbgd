// v0.11: fill missing BoardGameGeek links on Indian games, from the BGG XML API.
// Only games with a confident match (same name, plus designer or publisher or year) are linked.
// Uncertain or missing matches are left alone. Image and designer-photo fields are not touched.
// Run through POST /api/admin/migrate with header x-migration: v11 (x-dry-run: 1 first).
// Sets the bgg URL only when that field is still empty. If year is empty and BGG has one, fills year too.
// Safe to run more than once: already-linked or later-edited entries are left as they are.
import { LINKS } from './migrate_v11_data.js';

const NAME = 'v11_bgg_links';
const SECTION = 'games';

export async function migrateV11(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const { rows } = await q(`select id, slug, fields from entries where section = $1 and status = 'approved'`, [SECTION]);
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const out = { name: NAME, dry, linked: [], year_filled: [], unchanged: [], missing: [] };
  for (const rec of LINKS) {
    const row = bySlug.get(rec.slug);
    if (!row) { out.missing.push(rec.slug); continue; }
    const f = row.fields || {};
    const add = {};
    if (!f.bgg) add.bgg = rec.bgg;
    const yearMissing = f.year === undefined || f.year === null || f.year === '';
    if (yearMissing && rec.year) add.year = rec.year;
    if (!Object.keys(add).length) { out.unchanged.push(rec.slug); continue; }
    if (add.bgg) out.linked.push({ slug: rec.slug, name: rec.name, bgg: rec.bgg });
    if (add.year) out.year_filled.push({ slug: rec.slug, year: rec.year });
    if (!dry) await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [row.id, JSON.stringify(add)]);
  }
  if (!dry) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
