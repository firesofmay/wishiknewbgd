// v0.4 schema migration: adds the design handoff's data-model fields to existing entries.
// Additive only. A key that already exists on an entry is never overwritten, so admin edits win.
// Facts here come from the entries themselves (their "when" and "next" text). Nothing is invented;
// anything unknown is left out and shows as [TODO] on the site.
export const DEFAULT_LAST_CHECKED = '2026-11'; // the month the map was compiled from public sources

const ev = (name, set) => ({ section: 'events', name, set });
export const PATCHES = [
  ev('TTOX', { start_date: '2026-12-05', end_date: '2026-12-06', venue: 'Yutori Spaces', region: 'India', date_status: 'announced', expected_months: '6, 12' }),
  ev('GAMX', { region: 'India', date_status: 'recurring' }),
  ev('WITS (War of Wits)', { start_date: '2027-02-06', end_date: '2027-02-07', region: 'India', date_status: 'announced', expected_months: '2' }),
  ev('Unboxed Game Fest', { start_date: '2027-01-09', end_date: '2027-01-10', venue: 'Shreyas Foundation', region: 'India', date_status: 'announced', expected_months: '1' }),
  ev('Game Makers Mela', { region: 'India', date_status: 'expected', expected_months: '8' }),
  ev('MeepleCon', { region: 'India', date_status: 'expected', expected_months: '10' }),
  ev('Replay Con', { region: 'India', date_status: 'expected', expected_months: '9' }),
  ev('Mozaic Board Game Design Workshop', { region: 'India', date_status: 'recurring' }),
  ev('IBGDC PAGER contest', { region: 'Online', date_status: 'expected', expected_months: '9' }),
  ev('The PlayLab', { region: 'India', date_status: 'recurring' }),
  ev('TTOX Digital', { region: 'Online', date_status: 'recurring' }),
  ev('Comic Con India', { region: 'India', date_status: 'recurring' }),
  ev('SPIEL Essen', { region: 'Abroad', date_status: 'expected', expected_months: '10' }),
  ev('Spielwarenmesse', { region: 'Abroad', date_status: 'expected', expected_months: '1', expected_label: 'Late Jan' }),
  ev('Gen Con', { region: 'Abroad', date_status: 'expected', expected_months: '8' }),
  ev('UK Games Expo', { region: 'Abroad', date_status: 'expected', expected_months: '5', expected_label: 'Late May' }),
  ev('Protospiel Online', { region: 'Online', date_status: 'recurring' }),
  ev('Tokyo Game Market', { region: 'Abroad', date_status: 'recurring' }),
  { section: 'games', name: 'Tycoon: India 1981', set: { spotlight: true } },
];

export async function migrate(q, { dry = false } = {}) {
  const { rows } = await q(`select id, section, fields from entries`);
  const out = { checked: 0, updated: 0, patched: [], missing: [] };
  for (const p of PATCHES) if (!rows.some((r) => r.section === p.section && r.fields.name === p.name)) out.missing.push(`${p.section}:${p.name}`);
  for (const r of rows) {
    out.checked++;
    const add = {};
    if (r.fields.last_checked === undefined) add.last_checked = DEFAULT_LAST_CHECKED;
    if (r.fields.sources === undefined) add.sources = [];
    const p = PATCHES.find((x) => x.section === r.section && x.name === r.fields.name);
    if (p) for (const [k, v] of Object.entries(p.set)) if (r.fields[k] === undefined) add[k] = v;
    if (!Object.keys(add).length) continue;
    out.updated++;
    if (p) out.patched.push(`${r.section}:${r.fields.name}`);
    // jsonb concat with the existing fields on the right, so existing keys always win
    if (!dry) await q(`update entries set fields = $2::jsonb || fields where id = $1`, [r.id, JSON.stringify(add)]);
  }
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  if (!dry) await q(`insert into schema_migrations (name) values ('v04_fields') on conflict do nothing`);
  return out;
}
