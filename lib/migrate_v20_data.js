// Data for migrate_v20.js. Sources are official or self-published pages, checked 30 Nov 2026.
export const INSERTS = [
  // Publishers and makers. City was reported as Baramati, Maharashtra, but that was not on the official Instagram profile or post, so it is left unset.
  { section: 'india_orgs', slug: 'mitra-board-games', fields: { name: 'Mitra Board Games', kind: 'Publisher', city: '', tags: ['publisher'], blurb: 'New Indian publisher. Its first game is Surang - The Battle of Rival Ant Colonies, which it is playtesting at TTOX 2026.', url: 'https://www.instagram.com/mitra_boardgames/', sources: ['instagram.com/mitra_boardgames', 'instagram.com/mitra_boardgames/p/DgVNZB9AUtY/'] } },

  // Indian games. Facts are from the publisher's Instagram post of 30 Nov 2026. No BoardGameGeek page or official website was found. No personal names were published.
  { section: 'games', slug: 'surang', fields: { name: 'Surang - The Battle of Rival Ant Colonies', designers: [], publisher: 'Mitra Board Games', year: null, tags: [], style: 'tile placement and hand management', players: '2 to 4', play_time: '20 min', availability: 'in playtesting', blurb: 'First game from Mitra Board Games. A tunnel race: pick a colony, build a path and race to the centre; a rival colony can use a tunnel you just dug. In playtesting at TTOX 2026, 5 to 6 Dec, at table DS2. The publisher\'s Instagram post lists the morning session on 5 Dec.', url: 'https://www.instagram.com/mitra_boardgames/', website: '', bgg: '', sources: ['instagram.com/mitra_boardgames', 'instagram.com/mitra_boardgames/p/DgVNZB9AUtY/', 'ttox.in'] } },
];

export const PATCHES = [
  // Official Zenwood shop page lists a Second Edition. The year stays 2022 (first edition). Stock was not claimed.
  { section: 'games', slug: 'parikrama', expect: { blurb: "Light card game about trekking across India's landscapes." }, set: { blurb: "Light card game about trekking across India's landscapes. A 2nd edition is out, listed on the official Zenwood Games shop as Second Edition (2 to 4 players, 30 to 45 minutes, ages 14+).", sources: ['sidhantchand.com', 'zenwoodgames.com/products/parikrama-a-travel-card-game'] } },
];
