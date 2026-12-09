// Data for migrate_v36_7.js. Sources checked 9 Dec 2026:
// Wild Ass Games official shop, Royal Jaipur Sweets https://wildassgames.com/products/royal-jaipur-sweets (Rs 1,499, 2 to 6 players, teach 5 min, play 25 to 35 min, available to buy)
// Wild Ass Games official shop, A Light Game https://wildassgames.com/products/a-light-game (Rs 1,299, 2 players, teach 5 min, play 15 min, available to buy)
// Yutori Spaces: Mayank confirmed on 9 Dec 2026 that the store is open now.
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No phones, no street addresses, no em or en dashes.
const RJS = 'https://wildassgames.com/products/royal-jaipur-sweets';
const ALG = 'https://wildassgames.com/products/a-light-game';

export const INSERTS = [
  { section: 'games', slug: 'royal-jaipur-sweets', fields: {
    name: 'Royal Jaipur Sweets',
    designers: ['Shradha Jain', 'Saumil Shah'],
    publisher: 'Wild Ass Games',
    year: null,
    tags: ['card game', 'strategy'],
    style: 'light-medium strategy card game',
    players: '2 to 6',
    play_time: '25 to 35 min',
    availability: '',
    blurb: 'Strategy card game for 2 to 6 players from Wild Ass Games, set in a busy Jaipur sweet shop during the festive season. As rival packing specialists, players pick sweets from a shared shelf, claim boxes and pack them with the right combination of mithais, racing to fill their target number of boxes. Teach time 5 minutes, play time 25 to 35 minutes. The official shop lists it at Rs 1,499.',
    url: RJS,
    website: '',
    bgg: '',
    sources: ['wildassgames.com/products/royal-jaipur-sweets'],
    image_url: '/images/indian-games-royal-jaipur-sweets.webp',
    image_credit: 'Image: Wild Ass Games',
    image_source_url: RJS,
    image_kind: 'box_art',
    image_width: 1000,
    image_height: 650
  } },

  { section: 'games', slug: 'a-light-game', fields: {
    name: 'A Light Game',
    designers: ['Ishani Shah', 'Saumil Shah'],
    publisher: 'Wild Ass Games',
    year: null,
    tags: ['card game', 'strategy', 'two-player'],
    style: 'light-medium strategy card game',
    players: '2',
    play_time: '15 min',
    availability: '',
    blurb: 'Two-player strategy card game from Wild Ass Games. Two neighbours shop at the last minute for supplies to build their festive light displays, taking turns picking light bulbs and batteries and hoping to outshine each other. Each bulb needs an exact voltage, and matching colours earns elegance bonuses. Teach time 5 minutes, play time 15 minutes. The official shop lists it at Rs 1,299. Artwork by Kareena Shamsi.',
    url: ALG,
    website: '',
    bgg: '',
    sources: ['wildassgames.com/products/a-light-game'],
    image_url: '/images/indian-games-a-light-game.webp',
    image_credit: 'Image: Wild Ass Games',
    image_source_url: ALG,
    image_kind: 'box_art',
    image_width: 706,
    image_height: 1000
  } },
];

const YUT_OLD = 'Flagship board game store at Safina Plaza, Infantry Road, Bengaluru, from the team behind the Yutori Spaces venue that hosts TTOX Winter. Opening soon.';
const YUT_NEW = 'Flagship board game store at Safina Plaza, Infantry Road, Bengaluru, from the team behind the Yutori Spaces venue that hosts TTOX Winter. Now open.';

export const PATCHES = [
  { section: 'stores', slug: 'yutori-spaces', expect: { blurb: YUT_OLD }, set: { blurb: YUT_NEW } },
];
