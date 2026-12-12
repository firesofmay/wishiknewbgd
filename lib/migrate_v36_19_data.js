// Data for migrate_v36_19.js. Sources checked 12 Dec 2026:
// 1. Logicology (Nagpur): https://www.logicology.in/games lists Prime Time and Turn the Tables, both "by Logicology".
//    https://www.logicology.in/games/prime-time: math board game, 2 to 6 players, ages 8+, 15 to 30 minutes, patent-pending design.
//    https://www.logicology.in/games/turn-the-tables: multiplication card game, 2 to 6 players, ages 6+, 15 to 20 minutes, 64 number cards and 26 special cards.
//    https://www.logicology.in/about: "Made in India"; registered office in Nagpur (address not listed on the site).
// 2. Daily Bread: designer Andy Desa's public Bluesky post of 22 Feb 2025, https://bsky.app/profile/andydgames.bsky.social/post/3liqnhhyyrk2s
//    "I used thermocol foam to create player boards for my prototype of Daily Bread." That post is the only public source used.
// 3. Zambaara: https://www.zambaara.com/ describes an elemental card game, strategic gameplay for 2 to 8 players, pre-booking open, Battle Pack in 2 to 4 and 5 to 8 player editions.
//    Official rulebook PDF https://www.zambaara.com/Pdf%20rulebook.pdf: 55 cards, 4 bracelets, 4 to 5 players, age 14+, Battle Mode 10 to 20 min, Ritual Mode 40 to 45 min, "(c) BloodRed Pvt Ltd".
//    Official Instagram @zambaara: 10 to 15 minutes of gameplay; exhibited at TTOX in Bengaluru.
//    No designer is named on the official site, rulebook or Instagram.
// Approved by Mayank for production on 12 Dec 2026.
// No prices, no phones, no street addresses, no em or en dashes.

export const INSERTS = [
  { section: 'india_orgs', slug: 'logicology', fields: {
    name: 'Logicology',
    kind: 'Publisher',
    city: 'Nagpur',
    tags: ['publisher'],
    blurb: 'Maker of maths brain games for children and families, based in Nagpur. Its games page lists Prime Time, a maths board game about prime numbers and factors, and Turn the Tables, a multiplication card game. Logicology says its games are made in India.',
    url: 'https://www.logicology.in/',
    sources: ['logicology.in/games', 'logicology.in/about'],
    image_url: '/images/publishers-and-makers-logicology.webp',
    image_credit: 'Image: Logicology',
    image_source_url: 'https://www.logicology.in/',
    image_kind: 'logo',
    image_width: 256,
    image_height: 256
  } },

  { section: 'games', slug: 'prime-time', fields: {
    name: 'Prime Time',
    designers: [],
    publisher: 'Logicology',
    year: '',
    tags: ['strategy', 'family'],
    style: 'maths strategy board game about prime numbers, factors and number patterns',
    players: '2 to 6',
    play_time: '15 to 30 min',
    availability: '',
    blurb: 'Maths strategy board game from Logicology of Nagpur, for 2 to 6 players. Players compete and try to outsmart each other, and along the way primes, factors and number patterns start to make sense. Logicology says the design is patent pending and that no maths knowledge is needed to play. Ages 8 and up, 15 to 30 minutes.',
    url: 'https://www.logicology.in/games/prime-time',
    website: '',
    bgg: '',
    sources: ['logicology.in/games/prime-time', 'logicology.in/games'],
    image_url: '/images/indian-games-prime-time.webp',
    image_credit: 'Image: Logicology',
    image_source_url: 'https://www.logicology.in/games/prime-time',
    image_kind: 'box_art',
    image_width: 900,
    image_height: 1125
  } },

  { section: 'games', slug: 'turn-the-tables', fields: {
    name: 'Turn the Tables',
    designers: [],
    publisher: 'Logicology',
    year: '',
    tags: ['card game', 'family'],
    style: 'fast multiplication card game with matching and special cards',
    players: '2 to 6',
    play_time: '15 to 20 min',
    availability: '',
    blurb: 'Fast multiplication card game from Logicology of Nagpur, for 2 to 6 players. Play a matching card and be the first to empty your hand, with special cards that add twists. The box has 64 number cards and 26 special cards. Ages 6 and up, 15 to 20 minutes.',
    url: 'https://www.logicology.in/games/turn-the-tables',
    website: '',
    bgg: '',
    sources: ['logicology.in/games/turn-the-tables', 'logicology.in/games'],
    image_url: '/images/indian-games-turn-the-tables.webp',
    image_credit: 'Image: Logicology',
    image_source_url: 'https://www.logicology.in/games/turn-the-tables',
    image_kind: 'box_art',
    image_width: 900,
    image_height: 900
  } },

  { section: 'games', slug: 'daily-bread', fields: {
    name: 'Daily Bread',
    designers: ['Andy Desa'],
    publisher: '',
    year: '',
    tags: [],
    style: 'board game prototype',
    players: '',
    play_time: '',
    availability: 'in playtesting',
    blurb: 'Board game prototype by designer Andy Desa, in playtesting. On 22 Feb 2025 he posted a photo of player boards he made from thermocol foam for the prototype.',
    url: 'https://bsky.app/profile/andydgames.bsky.social/post/3liqnhhyyrk2s',
    website: '',
    bgg: '',
    sources: ['bsky.app/profile/andydgames.bsky.social/post/3liqnhhyyrk2s'],
    image_url: '/images/indian-games-daily-bread.webp',
    image_credit: 'Image: Andy Desa on Bluesky',
    image_source_url: 'https://bsky.app/profile/andydgames.bsky.social/post/3liqnhhyyrk2s',
    image_kind: 'prototype',
    image_width: 800,
    image_height: 1766
  } },

  { section: 'india_orgs', slug: 'zambaara', fields: {
    name: 'Zambaara (BloodRed Pvt Ltd)',
    kind: 'Publisher',
    city: 'India',
    tags: ['publisher'],
    blurb: 'Maker of Zambaara, an elemental card game with four tribes, Lava, Rain, Wind and Mountain, and power cards. The official rulebook carries the copyright of BloodRed Pvt Ltd. Zambaara has run tables and tournaments at events in Bengaluru, and the Battle Pack is open for pre-booking.',
    url: 'https://www.zambaara.com/',
    sources: ['zambaara.com', 'zambaara.com (official rulebook PDF)', 'instagram.com/zambaara']
  } },

  { section: 'games', slug: 'zambaara', fields: {
    name: 'Zambaara',
    designers: [],
    publisher: 'Zambaara (BloodRed Pvt Ltd)',
    year: '',
    tags: ['card game', 'strategy', 'party'],
    style: 'elemental card game of tribes, power cards and bracelets',
    players: '2 to 8',
    play_time: '10 to 20 min (Battle Mode)',
    availability: 'preorder',
    blurb: 'Indian elemental card game. Players follow a sacred element cycle of Lava, Rain, Wind and Mountain, use power cards such as Meteor, Reverse, Freeze and Lightning, and collect the four element bracelets to become the Zampion. The official site lists 2 to 8 players and says pre-booking is open. The official rulebook lists 55 cards, 4 bracelets, 4 to 5 players and ages 14 and up, with Battle Mode at 10 to 20 minutes and Ritual Mode at 40 to 45 minutes.',
    url: 'https://www.zambaara.com/',
    website: '',
    bgg: '',
    sources: ['zambaara.com', 'zambaara.com (official rulebook PDF)', 'instagram.com/zambaara'],
    image_url: '/images/indian-games-zambaara.webp',
    image_credit: 'Image: Zambaara',
    image_source_url: 'https://www.zambaara.com/',
    image_kind: 'box_art',
    image_width: 900,
    image_height: 922
  } },
];

export const PATCHES = [];
