import { q, db, SCHEMA, SECTIONS, slugify, requireAdmin } from '../../lib/db.js';
import seed from '../../seed/seed.js';

// POST /api/admin/setup            creates tables, seeds entries if the table is empty
// POST /api/admin/setup?blob=1     also copies old Blob submissions into the submissions table
export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const out = {};
  await q(SCHEMA);
  const { rows } = await q('select count(*)::int as n from entries');
  if (rows[0].n === 0) {
    const c = await db().connect();
    try {
      await c.query('begin');
      for (const s of SECTIONS) {
        const used = new Set();
        let i = 0;
        for (const f of seed[s] || []) {
          let sl = slugify(f.name), k = 2;
          while (used.has(sl)) sl = `${slugify(f.name)}-${k++}`;
          used.add(sl);
          await c.query('insert into entries (section, slug, fields, sort_order) values ($1,$2,$3,$4)', [s, sl, f, (i += 10)]);
        }
      }
      await c.query('commit');
      out.seeded = true;
    } catch (e) { await c.query('rollback'); throw e; } finally { c.release(); }
  } else out.seeded = false;
  if (req.query.blob === '1') out.blob = await migrateBlob(req.query.deleteTest === '1');
  const counts = await q('select section, count(*)::int as n from entries group by section order by section');
  out.entries = Object.fromEntries(counts.rows.map((r) => [r.section, r.n]));
  return res.status(200).json(out);
}

async function migrateBlob(deleteTest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { skipped: 'no blob token' };
  const { list, get, del } = await import('@vercel/blob');
  const { blobs } = await list({ prefix: 'submissions/' });
  const res = { found: blobs.length, inserted: 0, deleted: 0 };
  for (const b of blobs) {
    const g = await get(b.pathname, { access: 'private' });
    const rec = JSON.parse(await new Response(g.stream).text());
    const isTest = /^test\b/i.test(rec.name || '');
    const proposed = { type: rec.type, name: rec.name, link: rec.link, city: rec.city, notes: rec.notes };
    const r = await q(`insert into submissions (kind, proposed, email, status, created_at, reviewed_at, legacy_ref, note)
      values ('new',$1,$2,$3,$4,$5,$6,$7) on conflict (legacy_ref) do nothing`,
      [proposed, rec.email || null, isTest ? 'rejected' : 'pending', rec.received || new Date().toISOString(), isTest ? new Date().toISOString() : null, b.pathname, isTest ? 'Test entry from the Blob form, marked rejected during migration' : 'Migrated from Blob']);
    res.inserted += r.rowCount;
    if (isTest && deleteTest) { await del(b.url); res.deleted++; }
  }
  return res;
}
