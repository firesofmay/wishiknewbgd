// v0.36.4: remove the cancelled Board Game Studies Colloquium 2027 (BGSC) listing.
// Run through POST /api/admin/migrate with header x-migration: v36.4 (x-dry-run: 1 first).
// Sets status to hidden only when the row is currently approved and the expected name matches.
// Safe to run more than once. Apply only on production after approval.
const NAME = 'v36_4_remove_cancelled_bgsc_2027';
const SECTION = 'events';
const SLUG = 'board-game-studies-colloquium-2027-bgsc';
const EXPECT_NAME = 'Board Game Studies Colloquium 2027 (BGSC)';

export async function migrateV364(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const out = { name: NAME, dry, hidden: [], unchanged: [], missing: [], conflicts: [] };
  const key = `${SECTION}:${SLUG}`;
  const { rows } = await q(`select id, section, slug, status, fields from entries where section = $1 and slug = $2`, [SECTION, SLUG]);
  if (!rows.length) {
    out.missing.push(key);
  } else {
    const row = rows[0];
    const currentName = row.fields && row.fields.name;
    if (row.status === 'hidden') {
      out.unchanged.push(key);
    } else if (row.status !== 'approved') {
      out.conflicts.push({ key, status: row.status });
    } else if (currentName !== EXPECT_NAME) {
      out.conflicts.push({ key, fields: ['name'] });
    } else {
      out.hidden.push(key);
      if (!dry) await q(`update entries set status = 'hidden', updated_at = now() where id = $1 and status = 'approved'`, [row.id]);
    }
  }
  if (!dry && !out.conflicts.length) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
