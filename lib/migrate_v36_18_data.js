// Data for migrate_v36_18.js. Sources checked 12 Dec 2026:
// 1. Wild Ass Games Instagram post, 11 Dec 2026, instagram.com/p/Dg0a5S0E9PG: "Game design: Shradha Jain", "Game development and art: Saumil Shah". 2 to 6 players.
//    Official shop https://wildassgames.com/products/royal-jaipur-sweets: 2-6 players, teach 5 min, play 25-35 min.
// 2. Mozaic Games Instagram post, 10 Dec 2026, instagram.com/p/Dgy-Qj2x031: Totally Normal Langurs and The Wedding Album joined the Mozaic Small Box Collection, both 2 to 8 players.
//    Official shop https://mozaicgames.com/products/the-wedding-album-2-8-players-light-strategy-family-fun-party (published 27 Nov 2026). Box front: 2-8, 14+, 30 min, "Game by Phalgun Polepalli".
// 3. GameBae India Instagram, 11 Dec 2026 instagram.com/p/Dgzu5sPBDnw (Who Did It?) and 10 Dec 2026 instagram.com/p/Dgy56smPsY4 (I Know... You Don't!, 3 to 7 players, 10 minutes).
//    GameBae shop https://gamebae.in/ says it is the official licensee of Blue Orange in India.
// 6. SkipTurn https://skipturn.app: free game night toolkit web app; settings and about text say "Made in India".
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No prices, no phones, no street addresses, no em or en dashes.
const WA = 'https://mozaicgames.com/products/the-wedding-album-2-8-players-light-strategy-family-fun-party';

export const INSERTS = [
  { section: 'games', slug: 'the-wedding-album', fields: {
    name: 'The Wedding Album',
    designers: ['Phalgun Polepalli'],
    publisher: 'Mozaic Games',
    year: 2026,
    tags: ['card game', 'party', 'family'],
    style: 'light strategy party card game about an Indian wedding photo album',
    players: '2 to 8',
    play_time: '30 min',
    availability: '',
    blurb: "Light strategy party card game for 2 to 8 players from Mozaic Games, part of the Mozaic Small Box Collection. Yashh and Devanshi's wedding photos are in, and everyone is trying to sneak their way into the album. Secretly swap photos to stay in the couple's good books, or catch your rivals tampering, and watch out for camera glitches and false accusations. The box shows ages 14 and up and about 30 minutes.",
    url: WA,
    website: '',
    bgg: '',
    sources: ['mozaicgames.com/products/the-wedding-album-2-8-players-light-strategy-family-fun-party', 'instagram.com/p/Dgy-Qj2x031 (Mozaic Games)'],
    image_url: '/images/indian-games-the-wedding-album.webp',
    image_credit: 'Image: Mozaic Games',
    image_source_url: WA,
    image_kind: 'box_art',
    image_width: 900,
    image_height: 1370
  } },

  { section: 'manufacturers', slug: 'skipturn', fields: {
    name: 'SkipTurn',
    kind: 'Play aid',
    city: 'Online',
    moq: '',
    blurb: 'A free game night toolkit web app, made in India. It picks who goes first, sets a random turn order, splits players into teams, tracks scores and runs a multi-player game timer, and it has a dice roller. It works offline after the first visit and needs no account or app store. The maker, Arpit, also offers playtesting and design reviews for designers.',
    url: 'https://skipturn.app/',
    sources: ['skipturn.app', 'instagram.com/skipturn'],
    image_url: '/images/make-your-game-skipturn.webp',
    image_credit: 'Image: SkipTurn',
    image_source_url: 'https://skipturn.app/',
    image_kind: 'logo',
    image_width: 256,
    image_height: 256
  } },
];

const RJS_OLD = 'Strategy card game for 2 to 6 players from Wild Ass Games, set in a busy Jaipur sweet shop during the festive season. As rival packing specialists, players pick sweets from a shared shelf, claim boxes and pack them with the right combination of mithais, racing to fill their target number of boxes. Teach time 5 minutes, play time 25 to 35 minutes.';
const RJS_NEW = RJS_OLD + ' Game design by Shradha Jain. Game development and art by Saumil Shah.';

const TNL_OLD = 'Push-your-luck card game: langurs make mischief while tourists watch. Action programming with deck building. Art by Fabian Gonsalves.';
const TNL_NEW = 'Push-your-luck card game: langurs make mischief while tourists watch. Action programming with deck building. Art by Fabian Gonsalves. Part of the Mozaic Small Box Collection.';

const GB_OLD = 'Makes international titles in India under licence.';
const GB_NEW = 'Makes international titles in India under licence. Its shop sells Blue Orange card games in India, including Who Did It? and the deduction game I Know... You Don\'t.';

export const PATCHES = [
  { section: 'games', slug: 'royal-jaipur-sweets', expect: { blurb: RJS_OLD, designers: ['Shradha Jain', 'Saumil Shah'] }, set: { blurb: RJS_NEW, designers: ['Shradha Jain'], sources: ['wildassgames.com/products/royal-jaipur-sweets', 'instagram.com/p/Dg0a5S0E9PG (Wild Ass Games)'] } },
  { section: 'games', slug: 'totally-normal-langurs', expect: { blurb: TNL_OLD }, set: { blurb: TNL_NEW, sources: ['mozaicgames.com/products/totally-normal-langurs', 'instagram.com/p/DX0i715AUCf (Mozaic Games)', 'instagram.com/fabskribbler', 'instagram.com/p/Dgy-Qj2x031 (Mozaic Games)'] } },
  { section: 'india_orgs', slug: 'gamebae-blue-orange-india', expect: { blurb: GB_OLD }, set: { blurb: GB_NEW, sources: ['gamebae.in', 'instagram.com/p/Dgzu5sPBDnw (GameBae India)', 'instagram.com/p/Dgy56smPsY4 (GameBae India)'] } },
];
