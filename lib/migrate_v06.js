// v0.6: add official website and BoardGameGeek page fields on Indian games.
// Additive only. An existing website or bgg value is never overwritten.
// URLs were checked to resolve and to belong to that exact game (BGG: title, publisher and year).
export const GAME_LINKS = [
  { name: 'Cats from Hell', set: { website: 'https://catsfromhell.co/' } },
  { name: 'SHASN', set: { website: 'https://buyshasn.com/', bgg: 'https://boardgamegeek.com/boardgame/257305/shasn' } },
  { name: 'Tycoon: India 1981', set: { website: 'https://zenwoodgames.com/products/tycoon-india-1981-an-economic-strategy-game-on-india', bgg: 'https://boardgamegeek.com/boardgame/372571/tycoon-india-1981' } },
  { name: 'Chai Garam', set: { website: 'https://mozaicgames.com/products/chai-garam', bgg: 'https://boardgamegeek.com/boardgame/345408/chai-garam' } },
  { name: 'Lakshadweep', set: { website: 'https://lumaworld.in/products/lakshadweep', bgg: 'https://boardgamegeek.com/boardgame/373877/lakshadweep' } },
  { name: 'Boitas', set: { website: 'https://kheogames.com/product/boitas/', bgg: 'https://boardgamegeek.com/boardgame/424277/boitas' } },
  { name: 'Parikrama', set: { website: 'https://zenwoodgames.com/products/parikrama-a-travel-card-game', bgg: 'https://boardgamegeek.com/boardgame/355704/parikrama' } },
  { name: 'Nayakas', set: { website: 'https://goindiagames.com/products/nayakas-board-game', bgg: 'https://boardgamegeek.com/boardgame/447281/nayakas' } },
  { name: 'Panchayat', set: { website: 'https://kheogames.com/product/panchayat/', bgg: 'https://boardgamegeek.com/boardgame/376029/panchayat' } },
  { name: 'Go Goa', set: { website: 'https://kheogames.com/product/go-goa/', bgg: 'https://boardgamegeek.com/boardgame/344685/go-goa' } },
  { name: 'Samachar', set: { website: 'https://kheogames.com/product/samachar-card-game/', bgg: 'https://boardgamegeek.com/boardgame/380914/samachar' } },
  { name: 'Karigar-e-Taj', set: { website: 'https://mozaicgames.com/products/karigar-e-taj', bgg: 'https://boardgamegeek.com/boardgame/345069/karigar-e-taj' } },
  { name: 'Indus 2500 BCE', set: { website: 'https://mozaicgames.com/products/indus', bgg: 'https://boardgamegeek.com/boardgame/313349/indus-2500-bce' } },
  { name: 'Bharata 600 BC', set: { bgg: 'https://boardgamegeek.com/boardgame/325882/bharata-600-bc' } },
  { name: 'Yudhbhoomi', set: { website: 'https://mozaicgames.com/products/new-yudhbhoomi', bgg: 'https://boardgamegeek.com/boardgame/299726/yudhbhoomi-an-indian-game-of-war' } },
  { name: 'Uninvited Guests at a Wedding', set: { website: 'https://mozaicgames.com/products/uninvited-guests-at-a-wedding', bgg: 'https://boardgamegeek.com/boardgame/448958/uninvited-guests-at-a-wedding' } },
  { name: 'Kantara: Spirits of the Forest', set: { website: 'https://mozaicgames.com/products/kantara' } },
  { name: 'Seas the Day', set: { bgg: 'https://boardgamegeek.com/boardgame/312998/seas-the-day' } },
  { name: 'Athangudi: Artisans of Chettinad', set: { website: 'https://www.xotoxo.com/athangudi-artisans-of-chettinad' } },
  { name: 'Election Tamasha', set: { website: 'https://electiontamasha.co.in/' } },
  { name: 'Pookalam: The King\'s Welcome', set: { website: 'https://nonzerogames.com/' } },
  { name: 'Furry Pawlitics', set: { website: 'https://mozaicgames.com/products/furry-pawlitics' } },
  { name: 'Rain', set: { website: 'https://mozaicgames.com/products/rain-mini-card-game' } },
  { name: 'GridL', set: { website: 'https://zenwoodgames.com/products/gridl-an-abstract-deduction-game', bgg: 'https://boardgamegeek.com/boardgame/372373/gridl' } },
  { name: 'Kursi', set: { website: 'https://zenwoodgames.com/products/kursi-a-political-strategy-game', bgg: 'https://boardgamegeek.com/boardgame/412695/kursi' } },
];

export async function migrateV06(q, { dry = false } = {}) {
  const { rows } = await q(`select id, section, fields from entries where section = 'games'`);
  const out = { checked: 0, updated: 0, patched: [], missing: [] };
  for (const p of GAME_LINKS) if (!rows.some((r) => r.fields.name === p.name)) out.missing.push(p.name);
  for (const r of rows) {
    out.checked++;
    const p = GAME_LINKS.find((x) => x.name === r.fields.name);
    if (!p) continue;
    const add = {};
    for (const [k, v] of Object.entries(p.set)) if (r.fields[k] === undefined) add[k] = v;
    if (!Object.keys(add).length) continue;
    out.updated++;
    out.patched.push(`${r.fields.name}: ${Object.keys(add).join(', ')}`);
    if (!dry) await q(`update entries set fields = $2::jsonb || fields, updated_at = now() where id = $1`, [r.id, JSON.stringify(add)]);
  }
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  if (!dry) await q(`insert into schema_migrations (name) values ('v06_game_links') on conflict do nothing`);
  return out;
}
