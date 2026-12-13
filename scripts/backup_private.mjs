// Exports submissions and newsletter_subscribers (read only) to the private backup store, outside Neon and outside the repo.
// These tables hold email addresses, so the files must never be committed or printed.
//
//   DATABASE_URL=... node scripts/backup_private.mjs [out_dir]
//
// Default out_dir: /cursor/stores/store-d301e6f5-ef2d-452f-b435-104ee2192c61/wishiknewbgd-backups
// Writes submissions_<stamp>.json and newsletter_subscribers_<stamp>.json plus a manifest with row counts.
import fs from 'node:fs';
import path from 'node:path';

const outDir = process.argv[2] || '/cursor/stores/store-d301e6f5-ef2d-452f-b435-104ee2192c61/wishiknewbgd-backups';
const { q, db } = await import('../lib/db.js');
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + 'Z';
try {
  fs.mkdirSync(outDir, { recursive: true });
  const manifest = { created_at: new Date().toISOString(), tables: {} };
  for (const table of ['submissions', 'newsletter_subscribers']) {
    const { rows } = await q(`select * from ${table} order by id`);
    const file = path.join(outDir, `${table}_${stamp}.json`);
    fs.writeFileSync(file, JSON.stringify(rows), { mode: 0o600 });
    manifest.tables[table] = { rows: rows.length, file: path.basename(file), bytes: fs.statSync(file).size };
  }
  fs.writeFileSync(path.join(outDir, `manifest_${stamp}.json`), JSON.stringify(manifest, null, 1), { mode: 0o600 });
  console.log('backup written to', outDir, JSON.stringify(Object.fromEntries(Object.entries(manifest.tables).map(([k, v]) => [k, v.rows]))));
} catch (e) {
  console.error('BACKUP FAILED:', e && e.message);
  process.exitCode = 1;
} finally { try { await db().end(); } catch {} }
