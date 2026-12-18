import { q, requireToken } from '../../lib/db.js';
import { migrateV3624 } from '../../lib/migrate_v36_24.js';
import { migrateV3625 } from '../../lib/migrate_v36_25.js';

// POST /api/admin/migrate   headers: Authorization: Bearer <SYNC_TOKEN or ADMIN_TOKEN>, x-migration: <name>, x-apply: 1 for a real run
// x-migration is required and must be a known migration name. A missing, unknown or malformed name gets a 400 and nothing runs.
// Migrations that have already been applied were removed from the deployment; they stay in git history.
// To add a new migration, add lib/migrate_<name>.js exporting a function (q, { dry }) and register it in MIGRATIONS below.
// Dry run is the default. A real run happens only with the header x-apply: 1 (and without x-dry-run: 1). All migrations are safe to run more than once.
const MIGRATIONS = {
  'v36.24': migrateV3624,
  'v36.25': migrateV3625,
};

export default async function handler(req, res) {
  if (!requireToken(req, res, ['SYNC_TOKEN', 'ADMIN_TOKEN'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const which = req.headers['x-migration'];
  const names = Object.keys(MIGRATIONS);
  if (which === undefined || which === '') {
    return res.status(400).json({ error: 'Missing x-migration header. Send the name of the migration to run, for example x-migration: v36.24.', known: names });
  }
  if (typeof which !== 'string' || !names.includes(which)) {
    return res.status(400).json({ error: 'Unknown x-migration value. Nothing was run. Use an exact known migration name, for example v36.24 (with a dot, not an underscore).', known: names });
  }
  const applyHeader = req.headers['x-apply'];
  if (applyHeader !== undefined && applyHeader !== '1') {
    return res.status(400).json({ error: 'x-apply must be 1 for a real run, or left out for a dry run. Nothing was run.' });
  }
  // Dry run by default. A real run needs x-apply: 1, and x-dry-run: 1 always keeps it a dry run.
  const dry = !(applyHeader === '1' && req.headers['x-dry-run'] !== '1');
  // Never apply a migration for real from a preview or local deploy, because those share the production database.
  if (!dry && process.env.VERCEL_ENV !== 'production') {
    return res.status(403).json({ error: which + ' can only be applied on production after approval. Leave out x-apply to preview the plan.' });
  }
  const out = await MIGRATIONS[which](q, { dry });
  return res.status(200).json({ ok: !out.error, dry, migration: which, ...out });
}
