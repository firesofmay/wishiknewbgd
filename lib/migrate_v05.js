// v0.5 content cleanup, run once through POST /api/admin/migrate with header x-migration: v05.
// 1. Pending suggestions #13 to #21: neutral site copy, reviewed section and ready-made fields (no source notes).
// 2. Two new pending suggestions for the Artists and illustrators section.
// 3. Live entries: remove first-person and provenance text from blurbs, move "Kind:" and "Sources:" into their fields.
// 4. Reject any pending test rows; delete test newsletter addresses (@example.com).
// Each change checks the current value first, so running it again changes nothing.
const BGSC = 'https://boardgamestudies.site/colloquium/bgsc-2027';
const PENDING = [
  { id: 13, name: 'Snake and Ladder: Peak Panik', section: 'games', notes: 'Card game by Arshad Amal, published by Chakravyooh Games in 2026. Players race to land exactly on 100 with number, ladder, snake and action cards. 2 to 6 players, about 20 minutes. Sold on Amazon India.',
    fields: { name: 'Snake and Ladder: Peak Panik', designers: ['Arshad Amal'], publisher: 'Chakravyooh Games', year: 2026, blurb: 'Snakes and ladders as a fast card game: players race to land exactly on 100 with number, ladder, snake and action cards.', url: 'https://chakravyoohgames.com/published-games/', tags: ['card game', 'family'], players: '2 to 6', play_time: '20 min', sources: ['chakravyoohgames.com/published-games', 'boardgamesswap.com/boardgames/snake-and-ladder-peak-panik'] } },
  { id: 14, name: 'Partying in Your 30s', section: 'games', notes: 'Humour card game in development from Indore. Players compete to throw the most successful party of the week. Pre-release game days have been held in Indore. Not on sale yet.',
    fields: { name: 'Partying in Your 30s', designers: [], publisher: '', year: null, blurb: 'Humour card game in development: players compete to throw the most successful party of the week. Pre-release game days have been held in Indore.', url: 'https://linktr.ee/piy30boardgame', tags: ['card game', 'party'], sources: ['linktr.ee/piy30boardgame', 'reddit.com/r/Indore'] } },
  { id: 15, name: 'Sahana VJ', section: 'artists', notes: 'Bengaluru illustrator. Board game art credits include Chai, Chai: High Tea, Chai: Tea for 2, Namma Bengaluru and Vallamkali: Boat Races of Alappuzha.',
    fields: { name: 'Sahana VJ', city: 'Bengaluru', role: 'Illustrator', games: ['Chai', 'Chai: High Tea', 'Chai: Tea for 2', 'Namma Bengaluru', 'Vallamkali: Boat Races of Alappuzha'], blurb: 'Bengaluru illustrator with art credits on the Chai series, Namma Bengaluru and Vallamkali: Boat Races of Alappuzha.', url: 'https://boardgamegeek.com/boardgameartist/113258/sahana-vj', links: [['LayerUp', 'https://layerup.games/who/113258/sahana-vj']], sources: ['boardgamegeek.com', 'layerup.games'] } },
  { id: 16, name: 'Meeple Syrup Cafe', section: 'communities', notes: 'Board game cafe in HAL 3rd Stage, Bengaluru, with a large game library, game hosts who teach new players, food and table bookings. Also sells games.',
    fields: { name: 'Meeple Syrup Cafe', kind: 'Board game cafe', city: 'Bengaluru', blurb: 'Board game cafe in HAL 3rd Stage with a large game library, game hosts who teach new players, food and table bookings. Also sells games, including Indian titles.', join: 'Walk in or book a table', url: 'https://meeplesyrupcafe.odoo.com/', tags: ['players'], sources: ['meeplesyrupcafe.odoo.com', 'district.in'] } },
  { id: 17, name: 'Bored Game Company', section: 'stores', notes: 'Online board game store with party, family and strategy titles, plus its own game, Grab That Dino. Ships across India and abroad.',
    fields: { name: 'Bored Game Company', kind: 'Online store', city: 'India', blurb: 'Online board game store with party, family and strategy titles, plus its own game, Grab That Dino. Ships across India and abroad.', url: 'https://in.boredgamecompany.com/', tags: ['store'], sources: ['in.boredgamecompany.com'] } },
  { id: 18, name: 'Tabletop Re-Boxing', section: 'stores', notes: '3D printed inserts, card trays, dice towers, travel boxes and print-and-play games, made in India. Takes custom and bulk orders.',
    fields: { name: 'Tabletop Re-Boxing', kind: 'Accessories', city: 'India', blurb: '3D printed board game inserts, card trays, dice towers, travel boxes and print-and-play games, made in India. Takes custom and bulk orders.', url: 'https://tabletopreboxing.shop/', tags: ['store'], sources: ['tabletopreboxing.shop'] } },
  { id: 19, name: 'Shakay Studio', section: 'manufacturers', notes: '3D printing studio in Bengaluru for prototypes and custom game components. Minimum order: 1 piece.',
    fields: { name: 'Shakay Studio', kind: '3D printing', city: 'Bengaluru', moq: '1 piece', blurb: '3D printing in PLA, ABS and TPU for prototypes and custom game components such as tokens and miniature containers, in custom colours and finishes. Ships across India.', url: 'https://meeple.in/the-board/manufacturer/other/other-shakay-studio', sources: ['meeple.in', 'linkedin.com'] } },
  { id: 20, name: 'Adam in Wales', section: 'creators', notes: 'Game design YouTube channel by Adam Porter, a published designer based in Wales.',
    fields: { name: 'Adam in Wales', who: 'Adam Porter', type: ['YouTube', 'Design'], region: 'Global', blurb: 'Game design channel by Adam Porter, a published designer based in Wales: deep dives on mechanisms, designer diaries and the state of the industry.', url: 'https://www.youtube.com/@AdaminWales', sources: ['youtube.com/@AdaminWales', 'adamportergames.com'] } },
  { id: 21, name: 'Board Games Insider', section: 'creators', notes: 'Weekly podcast on how the hobby game industry works, for designers, developers, publishers and illustrators.',
    fields: { name: 'Board Games Insider', who: 'Ignacy Trzewiczek, Corey Thompson and Stephen Buonocore', type: ['Podcast'], region: 'Global', frequency: 'Weekly', blurb: 'Weekly podcast on how the hobby game industry works, for designers, developers, publishers and illustrators.', url: 'https://boardgamesinsider.com/', sources: ['boardgamesinsider.com'] } },
];
const NEW_ARTISTS = [
  { ref: 'v05-artist-alecster-silveira', name: 'Alecster Silveira', link: 'https://kheogames.com/product/go-goa/', city: 'Goa', notes: 'Goan illustrator of Go Goa (Kheo Games, 2021).',
    fields: { name: 'Alecster Silveira', city: 'Goa', role: 'Illustrator', games: ['Go Goa'], blurb: 'Goan illustrator who made the art for Go Goa, the roll and write game from Kheo Games.', url: 'https://kheogames.com/product/go-goa/', sources: ['kheogames.com/product/go-goa', 'boardgamearena.com'] } },
  { ref: 'v05-artist-ishan-trivedi', name: 'Ishan Trivedi', link: 'https://boardgamegeek.com/boardgameartist/132272/ishan-trivedi', city: 'India', notes: 'Indian illustrator who made the artwork for Bharata 600 BC (GoIndia Games).',
    fields: { name: 'Ishan Trivedi', city: 'India', role: 'Illustrator', games: ['Bharata 600 BC'], blurb: 'Indian illustrator who made the artwork for Bharata 600 BC from GoIndia Games.', url: 'https://boardgamegeek.com/boardgameartist/132272/ishan-trivedi', sources: ['boardgamegeek.com', 'csp.indica.in'] } },
];
const LIVE = [
  { id: 230, name: 'Board Game Studies Colloquium 2027 (BGSC)', when: (f) => /Telegram|Suggested section/.test(f.blurb || ''),
    set: { blurb: 'The 29th Board Game Studies Colloquium, on Board Games in Asia: Histories, Cultures, Communities, and Futures. Open to scholars, designers, educators, curators and collectors. Paper and poster submissions close 30 Nov 2026; registration closes 15 Jan 2027.', kind: 'Academic conference', when: '22 to 26 Feb 2027', start_date: '2027-02-22', end_date: '2027-02-26', venue: 'Hotel Southern Star', region: 'India', date_status: 'announced', expected_months: '2', sources: [BGSC] } },
  { id: 21, name: 'The Game Design Lab', when: (f) => /chat I know/.test(f.blurb || ''),
    set: { blurb: 'One of the busiest chats for Indian designers: playtest requests, manufacturing questions and contract talk.' } },
  { id: 227, name: 'Skillmatics', when: (f) => /Sources:/.test(f.blurb || ''),
    set: { blurb: 'Educational and family card and board games, founded in 2016 by Dhvanil Sheth and Devanshi Kejriwal. Best known for Guess in 10.', kind: 'Publisher', sources: ['Forbes profile of Dhvanil Sheth', 'Peak XV portfolio page', 'Dealroom'] } },
  { id: 228, name: 'Funskool India', when: (f) => /Sources:/.test(f.blurb || ''),
    set: { blurb: 'Toy and game maker since 1988 (MRF Group), with factories in Goa and Ranipet. Makes Indian editions of Catan, Dobble and Scotland Yard under licence.', kind: 'Manufacturer and licensee', sources: ['funskoolindia.com/our-story', 'Indian Retailer interview (Jul 2025)'] } },
  { id: 229, name: 'Bored Game Company', when: (f) => /Source:/.test(f.blurb || ''),
    set: { blurb: 'Game manufacturer for indie designers and publishers: boxes, boards, cards, wooden parts and bags, with low minimum orders.', kind: 'Manufacturer', sources: ['boredgamecompany.com/in/en/manufacture'] } },
];
// Key-order independent JSON, since jsonb does not keep key order.
const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x));
const TYPE = { games: 'game', artists: 'artist', communities: 'group', stores: 'store', manufacturers: 'other', creators: 'follow' };

export async function migrateV05(q, { dry = false } = {}) {
  const out = { pending_rewritten: [], pending_skipped: [], artists_added: [], live_fixed: [], tests_rejected: [], subscribers_deleted: [] };
  for (const p of PENDING) {
    const { rows } = await q(`select id, status, proposed from submissions where id = $1`, [p.id]);
    const r = rows[0];
    if (!r || r.status !== 'pending' || r.proposed.name !== p.name) { out.pending_skipped.push(`#${p.id} ${r ? r.status : 'missing'}`); continue; }
    const proposed = { type: TYPE[p.section], name: p.name, link: p.fields.url || '', city: p.fields.city || '', notes: p.notes, section: p.section, fields: p.fields };
    if (stable(r.proposed) === stable(proposed)) continue;
    out.pending_rewritten.push(`#${p.id} ${p.name} -> ${p.section}`);
    if (!dry) await q(`update submissions set proposed = $2 where id = $1 and status = 'pending'`, [p.id, proposed]);
  }
  for (const a of NEW_ARTISTS) {
    const { rowCount } = await q(`select 1 from submissions where legacy_ref = $1`, [a.ref]);
    if (rowCount) continue;
    out.artists_added.push(a.name);
    if (!dry) await q(`insert into submissions (kind, proposed, ip_hash, legacy_ref) values ('new', $1, 'migration-v05', $2)`, [{ type: 'artist', name: a.name, link: a.link, city: a.city, notes: a.notes, section: 'artists', fields: a.fields }, a.ref]);
  }
  for (const l of LIVE) {
    const { rows } = await q(`select id, fields from entries where id = $1`, [l.id]);
    const r = rows[0];
    if (!r || r.fields.name !== l.name || !l.when(r.fields)) continue;
    out.live_fixed.push(`${l.id} ${l.name}`);
    if (!dry) await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [l.id, JSON.stringify(l.set)]);
  }
  const t = await q(`select id, proposed->>'name' as name from submissions where status = 'pending' and (proposed->>'name' ilike 'TEST%' or coalesce(note, '') ilike 'TEST%' or proposed::text ilike '%smoke test%' or proposed::text ilike '%please reject%')`);
  for (const r of t.rows) {
    out.tests_rejected.push(`#${r.id} ${r.name}`);
    if (!dry) await q(`update submissions set status = 'rejected', reviewed_at = now() where id = $1 and status = 'pending'`, [r.id]);
  }
  const s = await q(`select id, email from newsletter_subscribers where email ilike '%@example.com' or email ilike 'test-%' or email ilike 'test+%'`);
  for (const r of s.rows) {
    out.subscribers_deleted.push(`#${r.id} ${r.email}`);
    if (!dry) await q(`delete from newsletter_subscribers where id = $1`, [r.id]);
  }
  const pend = await q(`select id, proposed->>'name' as name, proposed->>'section' as section from submissions where status = 'pending' order by id`);
  out.pending_now = pend.rows.map((r) => `#${r.id} ${r.name}${r.section ? ` (${r.section})` : ''}`);
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  if (!dry) await q(`insert into schema_migrations (name) values ('v05_cleanup') on conflict do nothing`);
  return out;
}
