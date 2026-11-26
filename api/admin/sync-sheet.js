import { q, requireToken } from '../../lib/db.js';
import { SHEET_ID, TABS, rowsFromTab, hashFields } from '../../lib/sheet.js';
import { IMAGE_KEYS } from '../../lib/fields.js';

// POST /api/admin/sync-sheet   headers: Authorization: Bearer <SYNC_TOKEN>, optional x-dry-run: 1
// Pulls both tabs of the IBGDC community manufacturers sheet and upserts them into section 'manufacturers'.
// Adds new rows, updates rows it wrote before, never deletes, and never touches a row an admin has edited.
const today = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);

export default async function handler(req, res) {
  if (!requireToken(req, res, ['SYNC_TOKEN', 'ADMIN_TOKEN'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const dry = req.query.dry === '1' || req.headers['x-dry-run'] === '1';
  const sheetRows = [], skipped = [];
  for (const t of TABS) {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${t.gid}`, { redirect: 'follow' });
    if (!r.ok) return res.status(502).json({ error: `Could not read sheet tab ${t.label} (${r.status}).` });
    const out = rowsFromTab(await r.text(), t.label);
    sheetRows.push(...out.rows); skipped.push(...out.skipped);
  }
  const existing = await q(`select id, slug, fields, sort_order from entries where section = 'manufacturers'`);
  const bySlug = new Map(existing.rows.map((e) => [e.slug, e]));
  let next = existing.rows.reduce((m, e) => Math.max(m, e.sort_order || 0), 0) + 1;
  const sum = { added: [], updated: [], unchanged: [], kept_admin_edit: [], skipped, needs_note: [] };
  const seen = new Set();
  for (const row of sheetRows) {
    if (seen.has(row.slug)) { skipped.push(`duplicate row: ${row.fields.name}`); continue; }
    seen.add(row.slug);
    if (row.needsNote) sum.needs_note.push(row.fields.name);
    const h = hashFields(row.fields);
    const cur = bySlug.get(row.slug);
    if (!cur) {
      sum.added.push(row.fields.name);
      if (!dry) await q(`insert into entries (section, slug, fields, sort_order, status) values ('manufacturers', $1, $2, $3, 'approved')`, [row.slug, { ...row.fields, last_checked: today(), sources: ['IBGDC community sheet'], _sheet: { key: row.key, hash: h } }, next++]);
      continue;
    }
    const meta = cur.fields && cur.fields._sheet;
    if (!meta || meta.hash !== hashFields(cur.fields)) { sum.kept_admin_edit.push(row.fields.name); continue; }
    if (meta.hash === h) { sum.unchanged.push(row.fields.name); continue; }
    sum.updated.push(row.fields.name);
    if (!dry) {
      const kept = {};
      for (const k of IMAGE_KEYS) if (cur.fields && cur.fields[k] !== undefined && cur.fields[k] !== '') kept[k] = cur.fields[k];
      await q(`update entries set fields = $2, updated_at = now() where id = $1`, [cur.id, { ...cur.fields, ...row.fields, ...kept, last_checked: today(), _sheet: { key: row.key, hash: h } }]);
    }
  }
  return res.status(200).json({ dry, counts: Object.fromEntries(Object.entries(sum).map(([k, v]) => [k, v.length])), ...sum });
}
