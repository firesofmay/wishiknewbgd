// Writes lib/entries_snapshot.json: the approved entries and their fingerprint, so a cold server instance does not have to
// pull the whole table from Neon, plus the latest 60 approved submissions for /changes. Run it right before building a deploy body. The file is gitignored and never committed.
//
//   DATABASE_URL=... node scripts/build_entries_snapshot.mjs            read from the database (read only)
//   node scripts/build_entries_snapshot.mjs --from-rows rows.json       rows.json is the output of one SQL statement that returns the
//                                                                       approved rows plus n and v (count and md5 fingerprint) on every row.
//                                                                       It may also be { rows: [...], changes: [...] }, where changes is the
//                                                                       latest 60 approved submissions as /changes lists them. Without
//                                                                       changes, /changes reads the database.
//   node scripts/build_entries_snapshot.mjs --check                     only compare the existing snapshot with the database
//
// If the database cannot be reached or returns nothing, no snapshot is written (and an old one is removed), so the deploy
// simply falls back to the normal database load. The site never serves an empty or half-written snapshot.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../lib/entries_snapshot.json', import.meta.url));
const args = process.argv.slice(2);
const fromRows = args.includes('--from-rows') ? args[args.indexOf('--from-rows') + 1] : null;
const checkOnly = args.includes('--check');
const db = await import('../lib/db.js');

function fail(msg) {
  try { fs.rmSync(out, { force: true }); } catch {}
  console.error('NO SNAPSHOT WRITTEN: ' + msg + '. The deploy will load entries from the database on a cold start.');
  process.exit(1);
}

let rows, ver, changes;
try {
  if (fromRows) {
    const parsed = JSON.parse(fs.readFileSync(fromRows, 'utf8'));
    const src = Array.isArray(parsed) ? parsed : parsed && parsed.rows;
    if (!Array.isArray(parsed) && parsed && parsed.changes !== undefined) {
      if (!Array.isArray(parsed.changes)) throw new Error('changes in the rows file is not a list');
      changes = parsed.changes;
    }
    if (!Array.isArray(src) || !src.length) throw new Error('rows file is empty');
    ver = src[0].n + ':' + src[0].v;
    if (src.some((r) => r.n !== src[0].n || r.v !== src[0].v)) throw new Error('rows do not share one fingerprint');
    rows = src.map((r) => ({ id: r.id, section: r.section, slug: r.slug, fields: r.fields, created_at: r.created_at }));
  } else {
    ({ rows, ver, changes } = await db.readEntriesConsistent());
    changes = JSON.parse(JSON.stringify(changes));
    rows = JSON.parse(JSON.stringify(rows));
  }
  if (!rows.length) throw new Error('the database returned no approved entries');
  if (!ver.startsWith(rows.length + ':')) throw new Error('row count does not match the fingerprint');
} catch (e) { fail(String(e && e.message || e)); }

if (checkOnly) {
  const cur = JSON.parse(fs.readFileSync(out, 'utf8'));
  const { rows: f } = await db.q(db.FINGERPRINT_SQL);
  const live = f[0].n + ':' + f[0].v;
  console.log(JSON.stringify({ snapshot: cur.ver, live, in_sync: cur.ver === live, built_at: cur.builtAt }));
  process.exit(cur.ver === live ? 0 : 2);
}

const text = JSON.stringify(rows);
const snap = { format: db.SNAPSHOT_FORMAT, builtAt: new Date().toISOString(), ver, count: rows.length, sha256: db.snapshotChecksum(text), rows };
if (changes) Object.assign(snap, { changes, changes_sha256: db.snapshotChecksum(JSON.stringify(changes)) });
fs.writeFileSync(out + '.tmp', JSON.stringify(snap));
fs.renameSync(out + '.tmp', out);
console.log('snapshot written: ' + rows.length + ' rows, ' + (changes ? changes.length + ' changes' : 'no changes list') + ', ' + text.length + ' bytes, fingerprint ' + ver + ', built ' + snap.builtAt);
try { await db.db().end(); } catch {}
