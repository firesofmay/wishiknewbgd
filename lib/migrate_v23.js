// v0.23: hide three toy-first stores on Where to buy (My Toys, Toy Time, Blue Balloon Toys).
// Bookswagon and SHPAZZ Mart stay listed. Cafe directory is unchanged.
// Run through POST /api/admin/migrate with header x-migration: v23 (x-dry-run: 1 first).
// Sets status to hidden only when the row is currently approved. Safe to run more than once.
const NAME = 'v23_hide_toy_first_stores';
const SECTION = 'stores';
const SLUGS = ['my-toys', 'toy-time', 'blue-balloon-toys'];

export async function migrateV23(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const out = { name: NAME, dry, hidden: [], unchanged: [], missing: [], conflicts: [] };
  for (const slug of SLUGS) {
    const key = `${SECTION}:${slug}`;
    const { rows } = await q(`select id, section, slug, status from entries where section = $1 and slug = $2`, [SECTION, slug]);
    if (!rows.length) { out.missing.push(key); continue; }
    const row = rows[0];
    if (row.status === 'hidden') { out.unchanged.push(key); continue; }
    if (row.status !== 'approved') { out.conflicts.push({ key, status: row.status }); continue; }
    out.hidden.push(key);
    if (!dry) await q(`update entries set status = 'hidden', updated_at = now() where id = $1 and status = 'approved'`, [row.id]);
  }
  if (!dry) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
