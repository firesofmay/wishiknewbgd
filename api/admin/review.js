import { db, q, readBody, requireAdmin, slugify, SECTIONS } from '../../lib/db.js';
import { cleanFields } from '../../lib/fields.js';

// The date an approved edit or entry was last checked by a person (India time).
const today = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);

// POST { id, action: 'approve'|'reject', section?, fields? }
export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const b = readBody(req) || {};
  const { rows } = await q(`select * from submissions where id = $1`, [Number(b.id)]);
  const s = rows[0];
  if (!s) return res.status(404).json({ error: 'No such submission.' });
  if (s.status !== 'pending') return res.status(409).json({ error: `Already ${s.status}.` });
  if (b.action === 'reject') {
    await q(`update submissions set status = 'rejected', reviewed_at = now() where id = $1`, [s.id]);
    return res.status(200).json({ ok: true, status: 'rejected' });
  }
  if (b.action !== 'approve') return res.status(400).json({ error: 'Unknown action.' });
  const c = await db().connect();
  try {
    await c.query('begin');
    let entryId;
    if (s.kind === 'edit') {
      const e = await c.query(`select id, section, fields from entries where id = $1 for update`, [s.entry_id]);
      if (!e.rows[0]) throw Object.assign(new Error('The entry was removed.'), { code: 410 });
      const fields = b.fields ? cleanFields(e.rows[0].section, b.fields, e.rows[0].fields) : { ...s.proposed };
      fields.last_checked = today();
      await c.query(`update entries set fields = $2, updated_at = now() where id = $1`, [s.entry_id, fields]);
      entryId = s.entry_id;
    } else {
      const section = String(b.section || '');
      if (!SECTIONS.includes(section)) throw Object.assign(new Error('Pick a section.'), { code: 400 });
      const fields = cleanFields(section, b.fields || {}, {});
      fields.last_checked = today();
      let sl = slugify(fields.name), k = 2;
      while ((await c.query('select 1 from entries where section = $1 and slug = $2', [section, sl])).rowCount) sl = `${slugify(fields.name)}-${k++}`;
      const mx = await c.query('select coalesce(max(sort_order), 0) + 10 as n from entries where section = $1', [section]);
      const ins = await c.query(`insert into entries (section, slug, fields, sort_order) values ($1,$2,$3,$4) returning id`, [section, sl, fields, mx.rows[0].n]);
      entryId = ins.rows[0].id;
      await c.query(`update submissions set section = $2, entry_id = $3 where id = $1`, [s.id, section, entryId]);
    }
    await c.query(`update submissions set status = 'approved', reviewed_at = now() where id = $1`, [s.id]);
    await c.query('commit');
    return res.status(200).json({ ok: true, status: 'approved', entry_id: entryId });
  } catch (e) {
    await c.query('rollback');
    return res.status(e.code && e.code < 500 ? e.code : 400).json({ error: e.message });
  } finally { c.release(); }
}
