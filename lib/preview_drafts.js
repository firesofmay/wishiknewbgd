// In-memory overlay of the v36.12 preview draft (and the v36.4 BGSC removal), used only on Vercel preview deployments.
// It never writes to the database. Production (VERCEL_ENV=production) is unchanged.
import { PATCHES } from './migrate_v36_12_data.js';
const INSERTS = [];

const CHECKED = '2026-12-10';
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

export function isDraftPreview() {
  return process.env.VERCEL_ENV === 'preview';
}

export function applyDraftPreview(data) {
  if (!isDraftPreview() || !data) return data;
  const out = { ...data };
  for (const section of Object.keys(out)) {
    if (Array.isArray(out[section])) out[section] = out[section].slice();
  }
  for (const r of INSERTS) {
    if (!Array.isArray(out[r.section])) continue;
    if (out[r.section].some((e) => e._slug === r.slug)) continue;
    out[r.section].push({ ...r.fields, last_checked: CHECKED, _id: 0, _slug: r.slug, _created: CHECKED, _draft: true });
  }
  for (const p of PATCHES) {
    const list = out[p.section];
    if (!Array.isArray(list)) continue;
    const i = list.findIndex((e) => e._slug === p.slug);
    if (i < 0) continue;
    const e = list[i];
    if (!Object.entries(p.expect).every(([k, v]) => same(e[k], v))) continue;
    list[i] = { ...e, ...p.set, last_checked: CHECKED, _draft: true };
  }
  for (const r of REMOVALS) {
    const list = out[r.section];
    if (!Array.isArray(list)) continue;
    const i = list.findIndex((e) => e._slug === r.slug);
    if (i < 0) continue;
    const e = list[i];
    if (!Object.entries(r.expect).every(([k, v]) => same(e[k], v))) continue;
    list.splice(i, 1);
  }
  return out;
}

// Preview-only: drop a listing from rendered data. Does not write to the database.
const REMOVALS = [
  { section: 'events', slug: 'board-game-studies-colloquium-2027-bgsc', expect: { name: 'Board Game Studies Colloquium 2027 (BGSC)' } },
];
