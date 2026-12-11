// v0.36.16: anonymous search log table (no IP, no user agent, no cookies).
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// Run through POST /api/admin/migrate with header x-migration: v36.16 (x-dry-run: 1 first).
import { SEARCH_LOG_SQL } from './search_log.js';

const NAME = 'v36_16_search_log';

export async function migrateV3616(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const ex = await q(`select to_regclass('public.search_log') as t`);
  const exists = Boolean(ex.rows[0] && ex.rows[0].t);
  const out = { name: NAME, dry, table: 'search_log', existed: exists, created: false };
  if (!dry) {
    await q(SEARCH_LOG_SQL);
    out.created = !exists;
    await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  } else {
    out.would_create = !exists;
  }
  return out;
}
