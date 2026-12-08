// Data for migrate_v36_5.js. Sources checked 8 Dec 2026:
// TTOX official site https://ttox.in/ (no 2027 dates or TTOX MAX yet; the TTOX MAX note is reported, not yet officially announced)
// Kickstarter prelaunch page https://www.kickstarter.com/projects/smokebombstudios/shonen-showdown-the-anime-combat-boardgame
// Studio site https://www.smokebombstudios.com/
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No phones, no street addresses, no em or en dashes.
const TTOX_BLURB = "India's largest tabletop convention. Designer zone, guided tables and the TTOX Awards. Official visitor passes for TTOX Winter currently show as sold out. The official FAQ says limited walk-in registrations will be allowed, which will be at full price. At the Winter Edition (5 to 6 Dec 2026): Non Zero Games launches Pookalam: The King's Welcome at Booth B4 (1 to 4 players, 30 to 45 min, ages 14+). Paper Dosa Studio demos TrainWALA on Sun 6 Dec at table DL4. Okapia Games brings Tess, Tess Kites and Darts, and Kotay to Stall A1. Board Games Hubballi brings Cats from Hell.";
const TTOX_NOTE = " Next edition: TTOX MAX, a three-day 9th edition on 4 to 6 June 2027, is reported, not yet officially announced.";
const TTOX_LINKS = [['Visitor passes', 'https://ttox.in/products/ttox-passes'], ["Pookalam: The King's Welcome", 'https://wishiknewbgd.com/indian-games/pookalam-the-king-s-welcome'], ['TrainWALA', 'https://wishiknewbgd.com/indian-games/trainwala'], ['Tess', 'https://wishiknewbgd.com/indian-games/tess'], ['Kotay', 'https://wishiknewbgd.com/indian-games/kotay'], ['Cats from Hell', 'https://wishiknewbgd.com/indian-games/cats-from-hell'], ['Okapia Games', 'https://wishiknewbgd.com/publishers-and-makers/okapia-games'], ['Non Zero Games', 'https://wishiknewbgd.com/publishers-and-makers/non-zero-games'], ['Paper Dosa Studio', 'https://wishiknewbgd.com/publishers-and-makers/paper-dosa-studio']];
const KS = 'https://www.kickstarter.com/projects/smokebombstudios/shonen-showdown-the-anime-combat-boardgame';

export const INSERTS = [
  { section: 'games', slug: 'shonen-showdown', fields: {
    name: 'Shonen Showdown',
    designers: [],
    publisher: 'Smokebomb Studios',
    year: null,
    tags: ['card game', 'crowdfunded'],
    style: 'anime-themed PvP fighting card game',
    players: '2 to 4',
    play_time: '',
    availability: '',
    release_label: 'Kickstarter prelaunch',
    hide_price_compare: true,
    blurb: 'Anime-themed PvP fighting game for 2 to 4 players from Smokebomb Studios. Players play cards for special abilities and move their mini across a hex grid arena, choosing from 4 characters: Blademaster, Electromancer, Geomancer and Teleporter. Smokebomb Studios has a Kickstarter prelaunch page for it, marked Launching soon, and says the official launch is coming soon.',
    url: KS,
    website: '',
    bgg: '',
    sources: ['kickstarter.com/projects/smokebombstudios/shonen-showdown-the-anime-combat-boardgame'],
    image_url: '/images/indian-games-shonen-showdown.webp',
    image_credit: 'Image: Smokebomb Studios (Kickstarter)',
    image_source_url: KS,
    image_kind: 'box_art',
    image_width: 1024,
    image_height: 576
  } },

  { section: 'india_orgs', slug: 'smokebomb-studios', fields: {
    name: 'Smokebomb Studios',
    kind: 'Studio',
    city: '',
    tags: ['publisher'],
    blurb: "Indian tabletop roleplaying group behind Living Chronicles, an online D&D platform, and D&D conventions including the Bangalore D&D Con. Its Kickstarter creator profile lists Shonen Showdown, an anime-themed PvP fighting game, which has a prelaunch page marked Launching soon.",
    url: 'https://www.smokebombstudios.com/',
    links: [['Shonen Showdown', 'https://wishiknewbgd.com/indian-games/shonen-showdown'], ['Kickstarter', KS], ['Instagram', 'https://www.instagram.com/smokebomb.studios/']],
    sources: ['smokebombstudios.com', 'kickstarter.com/projects/smokebombstudios/shonen-showdown-the-anime-combat-boardgame', 'instagram.com/smokebomb.studios']
  } },
];

export const PATCHES = [
  { section: 'events', slug: 'ttox',
    expect: { blurb: TTOX_BLURB, links: TTOX_LINKS },
    set: { blurb: TTOX_BLURB + TTOX_NOTE, links: [...TTOX_LINKS, ['WITS (War of Wits)', 'https://wishiknewbgd.com/events/wits-war-of-wits']] } },
];
