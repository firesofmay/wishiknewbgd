// Lists every fact the v0.4 site is missing (hidden from visitors), grouped by field with counts. Run: DATABASE_URL=... (or DATA_URL=<site>/api/data?f=json) node scripts_todo_report.mjs > ../research/v04_todos.md
import { SEC, entryUrl, SITE } from './lib/model.js';
import { todoReport } from './lib/todos.js';
// Reads the live data from DATA_URL (a deployment's /data.json, needs SYNC_TOKEN) when set, else the local database.
let d;
if (process.env.DATA_URL) {
  const h = process.env.BYPASS ? { 'x-vercel-protection-bypass': process.env.BYPASS } : {};
  if (process.env.SYNC_TOKEN) h.Authorization = `Bearer ${process.env.SYNC_TOKEN}`; // /data.json is token only since v0.10
  const j = await (await fetch(process.env.DATA_URL, { headers: h })).json();
  d = Object.fromEntries(Object.keys(SEC).map((k) => [k, []]));
  const byPath = Object.fromEntries(Object.keys(SEC).map((k) => [SEC[k].path, k]));
  for (const r of j.entries) { const k = byPath[r.section]; if (k) d[k].push({ ...r, _id: r.id }); }
} else d = await (await import('./lib/db.js')).allApproved();
const { fields, fallbacks } = todoReport(d);
const lines = ['# v0.4 missing facts (hidden from visitors)', '', `Generated ${new Date().toISOString().slice(0, 10)} from the database. None of these are shown to visitors: the row or sentence is hidden until the fact is known. The same list is in /admin after signing in.`, '', '## Counts by field', '', '| Field | Count | Where it would show |', '|---|---|---|'];
for (const g of fields) lines.push(`| ${g.field} | ${g.items.length} | ${g.where} |`);
lines.push('', '## Fields with a fallback (design slot hidden or fallback image used)', '', '| Field | Count | What happens now |', '|---|---|---|');
for (const x of fallbacks) lines.push(`| ${x.field} | ${x.n} | ${x.why} |`);
lines.push('', '## Every item');
for (const g of fields) { lines.push('', `### ${g.field} (${g.items.length})`, ''); for (const i of g.items) lines.push(i.url ? `- ${i.name} (${i.url})` : `- ${i.name}`); }
console.log(lines.join('\n'));
process.exit(0);
