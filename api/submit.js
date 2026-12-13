import { q, readBody, isBot, ipHash, tooMany } from '../lib/db.js';
import { cleanFields } from '../lib/fields.js';
import { validateImageUrl } from '../lib/image.js';
import { notifySubmission } from '../lib/notify.js';

const TYPES = ['event', 'group', 'game', 'designer', 'artist', 'publisher', 'store', 'cafe', 'follow', 'fix', 'other'];
const S = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n) : '');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST.' }); }
  const b = readBody(req);
  if (!b) return res.status(400).json({ error: 'Could not read the form.' });
  if (isBot(b)) return res.status(200).json({ ok: true });
  // Preview deployments share the production database, so they answer ok without saving anything.
  if (process.env.VERCEL_ENV === 'preview') return res.status(200).json({ ok: true, preview: true });

  const email = S(b.email, 200);
  if (email && !EMAIL.test(email)) return res.status(400).json({ error: 'That email address does not look right.' });
  const hash = ipHash(req);
  try {
    if (await tooMany('submissions', hash, 20)) return res.status(429).json({ error: 'Too many in one hour. Please try again later.' });
    let row;
    if (b.kind === 'edit') {
      const id = Number(b.entry_id);
      const { rows } = await q(`select id, section, fields from entries where id = $1 and status = 'approved'`, [id]);
      const entry = rows[0];
      if (!entry) return res.status(404).json({ error: 'That entry no longer exists.' });
      let proposed;
      try { proposed = cleanFields(entry.section, b.fields || {}, entry.fields); } catch (e) { return res.status(400).json({ error: e.message }); }
      const imgCheck = await validateImageUrl(proposed.image_url);
      if (!imgCheck.ok) return res.status(400).json({ error: imgCheck.error });
      if ((proposed.image_url || '') !== (entry.fields.image_url || '')) {
        proposed.image_fallback_url = '';
        proposed.image_width = '';
        proposed.image_height = '';
        if (/^https:\/\//i.test(proposed.image_url || '')) proposed.image_source_url = proposed.image_source_url || proposed.image_url;
      }
      if (JSON.stringify(proposed) === JSON.stringify(cleanFields(entry.section, entry.fields, entry.fields))) return res.status(400).json({ error: 'Nothing changed yet.' });
      const r = await q(`insert into submissions (kind, entry_id, section, proposed, original, email, ip_hash, note) values ('edit',$1,$2,$3,$4,$5,$6,$7) returning id, kind, entry_id, section, proposed`,
        [entry.id, entry.section, proposed, entry.fields, email || null, hash, S(b.note, 500) || null]);
      row = r.rows[0];
    } else {
      const p = { type: TYPES.includes(b.type) ? b.type : 'other', name: S(b.name, 200), link: S(b.link, 500), city: S(b.city, 100), notes: S(b.notes, 3000), image_url: S(b.image_url, 500), image_credit: S(b.image_credit, 200) };
      if (p.name.length < 2) return res.status(400).json({ error: 'Please add a name.' });
      if (p.link && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(p.link)) return res.status(400).json({ error: 'The link should start with https://' });
      const imgCheck = await validateImageUrl(p.image_url);
      if (!imgCheck.ok) return res.status(400).json({ error: imgCheck.error });
      const r = await q(`insert into submissions (kind, proposed, email, ip_hash) values ('new',$1,$2,$3) returning id, kind, entry_id, section, proposed`, [p, email || null, hash]);
      row = r.rows[0];
    }
    const n = await notifySubmission(row);
    console.log('submission saved', row.id, row.kind, 'notify', n);
    return res.status(200).json({ ok: true, id: row.id });
  } catch (e) {
    console.error('submit failed', e && e.message);
    return res.status(500).json({ error: 'Could not save right now. Please try again in a minute.' });
  }
}
