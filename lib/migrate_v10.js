// v0.10: site icons for entries with no image, plus fixes for faint or broken logos.
// Run through POST /api/admin/migrate with header x-migration: v10 (x-dry-run: 1 first).
// Modes in ICON_SEED:
//   fill    - set image fields only when the entry has no image_url yet.
//   replace - swap the file only when image_url still equals the old path in "was".
//   tile    - set image_tile only when image_url still equals "was".
// People sections are never touched. Board Games India is left alone (handled by v09).
// Every step compares current values first, so running it again changes nothing.
import { ICON_SEED } from './migrate_v10_data.js';

const NAME = 'v10_icons';
const SKIP = new Set(['stores:board-games-india-bgi']);
const PEOPLE = new Set(['designers', 'artists', 'global_designers']);
const FILL_KEYS = ['image_url', 'image_fallback_url', 'image_credit', 'image_source_url', 'image_kind', 'image_width', 'image_height', 'image_tile'];
const REPLACE_KEYS = ['image_url', 'image_fallback_url', 'image_width', 'image_height', 'image_tile'];

export async function migrateV10(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const { rows } = await q(`select id, section, slug, fields from entries where status = 'approved'`);
  const byKey = new Map(rows.map((r) => [`${r.section}:${r.slug}`, r]));
  const out = { name: NAME, dry, filled: [], replaced: [], tiled: [], unchanged: [], skipped: [], missing: [] };
  for (const rec of ICON_SEED) {
    const key = `${rec.section}:${rec.slug}`;
    if (SKIP.has(key) || PEOPLE.has(rec.section)) { out.skipped.push(key); continue; }
    const row = byKey.get(key);
    if (!row) { out.missing.push(key); continue; }
    const f = row.fields || {};
    const add = {};
    if (rec.mode === 'fill') {
      if (f.image_url) { out.unchanged.push(`${key} (has image)`); continue; }
      for (const k of FILL_KEYS) if (rec[k] !== undefined && rec[k] !== '') add[k] = rec[k];
    } else if (rec.mode === 'replace') {
      if (f.image_url === rec.image_url) { out.unchanged.push(key); continue; }
      if (f.image_url !== rec.was) { out.unchanged.push(`${key} (image changed since, left alone)`); continue; }
      for (const k of REPLACE_KEYS) if (rec[k] !== undefined && rec[k] !== '') add[k] = rec[k];
    } else if (rec.mode === 'tile') {
      if (f.image_url !== rec.was) { out.unchanged.push(`${key} (image changed since, left alone)`); continue; }
      if (f.image_tile === rec.image_tile) { out.unchanged.push(key); continue; }
      add.image_tile = rec.image_tile;
    }
    if (!Object.keys(add).length) { out.unchanged.push(key); continue; }
    (rec.mode === 'fill' ? out.filled : rec.mode === 'replace' ? out.replaced : out.tiled).push(key);
    if (!dry) await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [row.id, JSON.stringify(add)]);
  }
  if (!dry) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
