// Datasets for scripts/import-community-data.mjs. Add a dataset here, not in the importer.
// Each source is a markdown file in content/data-sources/ with one ```yaml block per entry.
export const DATASETS = [
  {
    key: 'cafes',
    file: 'india-board-game-cafes.md',
    out: 'cafes',
    expected: 119,
    required: ['id', 'name', 'category', 'city', 'state', 'google_maps_url', 'blurb'],
    // House rule: no street addresses or phone numbers. These keys must stay empty; the area goes in city, e.g. "Bengaluru (Koramangala)".
    empty: ['address', 'phone'],
    // Self-hosted copies of icon_url / hero_image_url (made by the image step; credit kept). Missing = placeholder.
    images: 'scripts/cafe-images.json',
    // Reviewed corrections applied before validation. Keep a reason for each; list them in the phase report.
    fixes: {
      'board-games-hub': { website: ['http://www.boardgameshub.in/', 'https://www.boardgameshub.in/', 'https version loads (checked 26 Nov 2026)'] },
      'gameon-cafe': { website: ['http://www.gameon99.com/', '', 'site has no working https and the file notes it did not resolve'] },
      'the-bored-game-company': { website: ['https://www.boredgamecompany.com/', 'https://boredgamecompany.com/in/en/', 'www host fails TLS; India site at this URL loads (checked 26 Nov 2026), same as our existing store entry'] },
      'paradice-board-gamer-s-haven': { website: ['https://paradiceboardgaming.com/', '', 'https certificate does not match the domain (checked 26 Nov 2026); Instagram kept'] },
      'the-board-game-lounge': { website: ['https://theboardgamelounge.in/', '', 'site fails TLS handshake and http returns 500 (checked 26 Nov 2026)'] },
      'the-board-room-mylapore': { blurb: ["The flagship of Chennai's biggest board game cafe chain: 700+ games, a veg and vegan menu with 30+ teas, and a separate work floor.", "The flagship of Chennai's biggest board game cafe chain: 700+ games, a veg and vegan menu with 30+ teas, and a separate work floor. The Board Room won Board Game Cafe at the TTOX Awards 2026.", 'TTOX Awards 2026 winners post by TTOX (instagram.com/p/DdEG9S7mdPS, 9 Sep 2026): Board Game Cafe, Boardroom India'] },
      'the-board-room-anna-nagar': { blurb: ["The Board Room's Anna Nagar branch, with its own kitchen, game gurus and quiz nights.", "The Board Room's Anna Nagar branch, with its own kitchen, game gurus and quiz nights. The Board Room won Board Game Cafe at the TTOX Awards 2026.", 'TTOX Awards 2026 winners post by TTOX (instagram.com/p/DdEG9S7mdPS, 9 Sep 2026): Board Game Cafe, Boardroom India'] },
      'the-board-room-vellore': { blurb: ["A Board Room franchise across from VIT, serving students with hourly play, pizzas, waffles and shakes.", "A Board Room franchise across from VIT, serving students with hourly play, pizzas, waffles and shakes. The Board Room won Board Game Cafe at the TTOX Awards 2026.", 'TTOX Awards 2026 winners post by TTOX (instagram.com/p/DdEG9S7mdPS, 9 Sep 2026): Board Game Cafe, Boardroom India'] },
      'anand-boardgame-club-abc': { blurb: ["A warm community club meeting at Comfy, Vallabh Vidyanagar, with weekend board game sessions plus book clubs and pickleball.", "A warm community club meeting at Comfy, Vallabh Vidyanagar, with weekend board game sessions plus book clubs and pickleball. Won Meetup Organiser at the TTOX Awards 2026.", 'TTOX Awards 2026 winners post by TTOX (instagram.com/p/DdEG9S7mdPS, 9 Sep 2026): Meetup Organiser, Anand Boardgame Club and Dice Hard'] },
    },
    // Shown first (in this order) within their state, city, filter and "more cafes in this city" lists.
    // Owner's request on 26 Nov 2026. Add ids here; do not edit the generated output.
    featured: ['the-board-room-mylapore', 'roll-play'],
    // Old slugs 301 to a kept id. Written to api/_data/cafes_aliases.js.
    aliases: { 'the-board-game-castle': 'castle-of-games' },
    urls: ['google_maps_url', 'website', 'instagram', 'hero_image_url', 'icon_url'],
    numbers: ['latitude', 'longitude'],
    enums: {
      status: ['open', 'closed'],
      category: ['Board game cafe', 'Board game club / lounge', 'Cafe with a board game library', 'Game store with play area', 'Hybrid (board games + video games / pool / arcade)', 'Puzzle & board game cafe'],
    },
  },
  // Phase 2: { key: 'creators', file: 'board-game-creators.md', out: 'creators', expected: 100, ... }
  // Phase 3: { key: 'conventions', file: 'board-game-conventions-2027.md', out: 'conventions', expected: 40, enums: { date_status: ['confirmed', 'reported', 'tba'] }, ... }
];
