import { q, requireToken } from '../../lib/db.js';
import { migrate } from '../../lib/migrate_v04.js';
import { migrateV05 } from '../../lib/migrate_v05.js';
import { migrateV06 } from '../../lib/migrate_v06.js';
import { migrateV07 } from '../../lib/migrate_v07.js';
import { migrateV08 } from '../../lib/migrate_v08.js';
import { migrateV09 } from '../../lib/migrate_v09.js';
import { migrateV10 } from '../../lib/migrate_v10.js';
import { migrateV11 } from '../../lib/migrate_v11.js';
import { migrateV12 } from '../../lib/migrate_v12.js';
import { migrateV13 } from '../../lib/migrate_v13.js';
import { migrateV14 } from '../../lib/migrate_v14.js';
import { migrateV15 } from '../../lib/migrate_v15.js';
import { migrateV16 } from '../../lib/migrate_v16.js';
import { migrateV17 } from '../../lib/migrate_v17.js';
import { migrateV18 } from '../../lib/migrate_v18.js';
import { migrateV19 } from '../../lib/migrate_v19.js';
import { migrateV20 } from '../../lib/migrate_v20.js';
import { migrateV21 } from '../../lib/migrate_v21.js';
import { migrateV22 } from '../../lib/migrate_v22.js';
import { migrateV23 } from '../../lib/migrate_v23.js';
import { migrateV24 } from '../../lib/migrate_v24.js';
import { migrateV25 } from '../../lib/migrate_v25.js';
import { migrateV26 } from '../../lib/migrate_v26.js';
import { migrateV27 } from '../../lib/migrate_v27.js';
import { migrateV28 } from '../../lib/migrate_v28.js';
import { migrateV29 } from '../../lib/migrate_v29.js';
import { migrateV30 } from '../../lib/migrate_v30.js';
import { migrateV31 } from '../../lib/migrate_v31.js';
import { migrateV32 } from '../../lib/migrate_v32.js';
import { migrateV33 } from '../../lib/migrate_v33.js';
import { migrateV34 } from '../../lib/migrate_v34.js';
import { migrateV35 } from '../../lib/migrate_v35.js';
import { migrateV362 } from '../../lib/migrate_v36_2.js';
import { migrateV363 } from '../../lib/migrate_v36_3.js';
import { migrateV364 } from '../../lib/migrate_v36_4.js';
import { migrateV365 } from '../../lib/migrate_v36_5.js';
import { migrateV366 } from '../../lib/migrate_v36_6.js';
import { migrateV367 } from '../../lib/migrate_v36_7.js';
import { migrateV368 } from '../../lib/migrate_v36_8.js';
import { migrateV369 } from '../../lib/migrate_v36_9.js';
import { migrateV3610 } from '../../lib/migrate_v36_10.js';
import { migrateV3612 } from '../../lib/migrate_v36_12.js';
import { migrateV3613 } from '../../lib/migrate_v36_13.js';
import { migrateV3616 } from '../../lib/migrate_v36_16.js';
import { migrateV3618 } from '../../lib/migrate_v36_18.js';
import { migrateV3619 } from '../../lib/migrate_v36_19.js';

// POST /api/admin/migrate   headers: Authorization: Bearer <SYNC_TOKEN or ADMIN_TOKEN>, x-migration: <name>, x-apply: 1 for a real run
// x-migration is required and must be a known migration name: v04 (the original additive field migration in lib/migrate_v04.js) or one of
// NAMES. A missing, unknown or malformed name gets a 400 and nothing runs; there is no fallback to v04.
// Dry run is the default. A real run happens only with the header x-apply: 1 (and without x-dry-run: 1). All migrations are safe to run more than once.
const MIGRATIONS = {
  'v36.19': migrateV3619,
  'v36.18': migrateV3618,
  'v36.16': migrateV3616,
  'v36.13': migrateV3613,
  'v36.12': migrateV3612,
  'v36.10': migrateV3610,
  'v36.9': migrateV369,
  'v36.8': migrateV368,
  'v36.7': migrateV367,
  'v36.6': migrateV366,
  'v36.5': migrateV365,
  'v36.4': migrateV364,
  'v36.3': migrateV363,
  'v36.2': migrateV362,
  'v35': migrateV35,
  'v34': migrateV34,
  'v33': migrateV33,
  'v32': migrateV32,
  'v31': migrateV31,
  'v30': migrateV30,
  'v29': migrateV29,
  'v28': migrateV28,
  'v27': migrateV27,
  'v26': migrateV26,
  'v25': migrateV25,
  'v24': migrateV24,
  'v23': migrateV23,
  'v22': migrateV22,
  'v21': migrateV21,
  'v20': migrateV20,
  'v19': migrateV19,
  'v18': migrateV18,
  'v17': migrateV17,
  'v16': migrateV16,
  'v15': migrateV15,
  'v14': migrateV14,
  'v13': migrateV13,
  'v12': migrateV12,
  'v11': migrateV11,
  'v10': migrateV10,
  'v09': migrateV09,
  'v08': migrateV08,
  'v07': migrateV07,
  'v06': migrateV06,
  'v05': migrateV05,
};
const NAMES = ['v04', ...Object.keys(MIGRATIONS)];

export default async function handler(req, res) {
  if (!requireToken(req, res, ['SYNC_TOKEN', 'ADMIN_TOKEN'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const which = req.headers['x-migration'];
  if (which === undefined || which === '') {
    return res.status(400).json({ error: 'Missing x-migration header. Send the name of the migration to run, for example x-migration: v36.19.', known: NAMES });
  }
  if (typeof which !== 'string' || !NAMES.includes(which)) {
    return res.status(400).json({ error: 'Unknown x-migration value. Nothing was run. Use an exact known migration name, for example v36.19 (with a dot, not an underscore).', known: NAMES });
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
  const run = which === 'v04' ? migrate : MIGRATIONS[which];
  const out = await run(q, { dry });
  return res.status(200).json({ ok: !out.error, dry, migration: which, ...out });
}
