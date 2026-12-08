// v0.7: seed official image fields from the PHASE 1 manifest (self-hosted under /images/).
// Additive only. Existing image_* values are never overwritten. Safe to run more than once.
// Blocked: Ajay and Jayati Ambekar individual portraits are not published on the pair entry.
import { IMAGE_SEED } from './migrate_v07_data.js';

const NAME = 'v07_images';
const BLOCKED = new Set(['ajay-and-jayati-ambekar', 'ajay-ambekar', 'jayati-ambekar', 'board-game-studies-colloquium-2027-bgsc']);
const KEYS = ['image_url', 'image_credit', 'image_source_url', 'image_kind', 'image_fallback_url', 'image_width', 'image_height'];

export async function migrateV07(q, { dry = false } = {}) {
  const applied = await q(`select 1 from schema_migrations where name = $1`, [NAME]);
  if (applied.rowCount) return { name: NAME, already: true, message: 'v07_images already applied.' };

  const { rows } = await q(`select id, section, slug, fields from entries where status = 'approved'`);
  const byKey = new Map(rows.map((r) => [`${r.section}:${r.slug}`, r]));
  const out = { name: NAME, checked: IMAGE_SEED.length, would_update: 0, updated: 0, unchanged: 0, missing: [], blocked: [], patched: [] };

  for (const rec of IMAGE_SEED) {
    if (BLOCKED.has(rec.slug) || /ambekar/i.test(rec.slug)) {
      out.blocked.push(`${rec.section}:${rec.slug}`);
      continue;
    }
    const row = byKey.get(`${rec.section}:${rec.slug}`);
    if (!row) { out.missing.push(`${rec.section}:${rec.slug}`); continue; }
    const f = row.fields || {};
    if (f.image_url) { out.unchanged++; continue; }
    const add = {};
    for (const k of KEYS) if (rec[k] !== undefined && rec[k] !== '' && rec[k] !== null && (f[k] === undefined || f[k] === '' || f[k] === null)) add[k] = rec[k];
    if (!add.image_url) { out.unchanged++; continue; }
    out.would_update++;
    out.patched.push(`${rec.section}:${rec.slug}`);
    if (!dry) {
      await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [row.id, JSON.stringify(add)]);
      out.updated++;
    }
  }

  if (!dry) {
    await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
    out.updated = out.would_update;
  }
  return out;
}
