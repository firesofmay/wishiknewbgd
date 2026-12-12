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

// POST /api/admin/migrate   headers: Authorization: Bearer <SYNC_TOKEN or ADMIN_TOKEN>, optional x-dry-run: 1
// Applies the fixed, additive field migration in lib/migrate_v04.js, or with header x-migration: v05 / v06 / v07 / v08 / v09 / v10 / v11 / v12 / v13 / v14 / v15 / v16 / v17 / v18 / v19 / v20 / v21 / v22 / v23 / v24 / v25 / v26 / v27 / v28 / v29 / v30 / v31 / v32 / v33 / v34 / v35 / v36.2 / v36.3 / v36.4 / v36.5 / v36.6 / v36.7 / v36.8 / v36.9 / v36.10 / v36.12 / v36.13
// the matching later migration. All are safe to run more than once.
export default async function handler(req, res) {
  if (!requireToken(req, res, ['SYNC_TOKEN', 'ADMIN_TOKEN'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const dry = req.headers['x-dry-run'] === '1';
  const which = req.headers['x-migration'];
  // Never apply v24, v25, v26, v27, v28, v29, v30, v31, v32, v33, v34 or v35 or v36.2 or v36.3 or v36.4 or v36.5 or v36.6 or v36.7 or v36.8 or v36.9 or v36.10 or v36.12 or v36.13 or v36.16 or v36.18 or v36.19 from a preview or local deploy, because those share the production database.
  if ((which === 'v24' || which === 'v25' || which === 'v26' || which === 'v27' || which === 'v28' || which === 'v29' || which === 'v30' || which === 'v31' || which === 'v32' || which === 'v33' || which === 'v34' || which === 'v35' || which === 'v36.2' || which === 'v36.3' || which === 'v36.4' || which === 'v36.5' || which === 'v36.6' || which === 'v36.7' || which === 'v36.12' || which === 'v36.13' || which === 'v36.16' || which === 'v36.18' || which === 'v36.19') && !dry && process.env.VERCEL_ENV !== 'production') {
    return res.status(403).json({ error: which + ' can only be applied on production after approval. Use x-dry-run: 1 to preview the plan.' });
  }
  const out = which === 'v36.19' ? await migrateV3619(q, { dry }) : which === 'v36.18' ? await migrateV3618(q, { dry }) : which === 'v36.16' ? await migrateV3616(q, { dry }) : which === 'v36.13' ? await migrateV3613(q, { dry }) : which === 'v36.12' ? await migrateV3612(q, { dry }) : which === 'v36.10' ? await migrateV3610(q, { dry }) : which === 'v36.9' ? await migrateV369(q, { dry }) : which === 'v36.8' ? await migrateV368(q, { dry }) : which === 'v36.7' ? await migrateV367(q, { dry }) : which === 'v36.6' ? await migrateV366(q, { dry }) : which === 'v36.5' ? await migrateV365(q, { dry }) : which === 'v36.4' ? await migrateV364(q, { dry }) : which === 'v36.3' ? await migrateV363(q, { dry }) : which === 'v36.2' ? await migrateV362(q, { dry }) : which === 'v35' ? await migrateV35(q, { dry }) : which === 'v34' ? await migrateV34(q, { dry }) : which === 'v33' ? await migrateV33(q, { dry }) : which === 'v32' ? await migrateV32(q, { dry }) : which === 'v31' ? await migrateV31(q, { dry }) : which === 'v30' ? await migrateV30(q, { dry }) : which === 'v29' ? await migrateV29(q, { dry }) : which === 'v28' ? await migrateV28(q, { dry }) : which === 'v27' ? await migrateV27(q, { dry }) : which === 'v26' ? await migrateV26(q, { dry }) : which === 'v25' ? await migrateV25(q, { dry }) : which === 'v24' ? await migrateV24(q, { dry }) : which === 'v23' ? await migrateV23(q, { dry }) : which === 'v22' ? await migrateV22(q, { dry }) : which === 'v21' ? await migrateV21(q, { dry }) : which === 'v20' ? await migrateV20(q, { dry }) : which === 'v19' ? await migrateV19(q, { dry }) : which === 'v18' ? await migrateV18(q, { dry }) : which === 'v17' ? await migrateV17(q, { dry }) : which === 'v16' ? await migrateV16(q, { dry }) : which === 'v15' ? await migrateV15(q, { dry }) : which === 'v14' ? await migrateV14(q, { dry }) : which === 'v13' ? await migrateV13(q, { dry }) : which === 'v12' ? await migrateV12(q, { dry }) : which === 'v11' ? await migrateV11(q, { dry }) : which === 'v10' ? await migrateV10(q, { dry }) : which === 'v09' ? await migrateV09(q, { dry }) : which === 'v08' ? await migrateV08(q, { dry }) : which === 'v07' ? await migrateV07(q, { dry }) : which === 'v06' ? await migrateV06(q, { dry }) : which === 'v05' ? await migrateV05(q, { dry }) : await migrate(q, { dry });
  return res.status(200).json({ ok: !out.error, dry, ...out });
}
