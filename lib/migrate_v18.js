// v0.18: close admin submission 38 after merging it into the existing file-backed cafe entry.
// The cafe change itself is in api/_data/cafes.js (built from the source markdown). Approving the
// submission would have created a duplicate Postgres entry, so it is marked rejected with a merge note.
// Run through POST /api/admin/migrate with header x-migration: v18 (x-dry-run: 1 first).
// Safe to run more than once: it only updates submission 38 while that row is still pending.
const NAME = 'v18_close_submission_38_board_game_library';
const NOTE = 'Merged into the existing cafe entry board-game-library-pimpri-chinchwad. Instagram and blurb were applied there. The suggested image was not added.';

export async function migrateV18(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const out = { name: NAME, dry, closed: [], unchanged: [], missing: [] };
  const { rows } = await q(`select id, status, kind, note from submissions where id = 38`);
  if (!rows[0]) {
    out.missing.push('submissions:38');
  } else if (rows[0].status !== 'pending') {
    out.unchanged.push(`submissions:38:${rows[0].status}`);
  } else {
    out.closed.push({ id: 38, kind: rows[0].kind, status: 'rejected' });
    if (!dry) {
      await q(`update submissions set status = 'rejected', reviewed_at = now(), note = $2 where id = $1 and status = 'pending'`, [38, NOTE]);
    }
  }
  if (!dry) await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
