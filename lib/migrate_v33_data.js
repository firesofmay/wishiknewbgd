// Data for migrate_v33.js. Official sources: hivebluelabs.com, instagram.com/hblgames,
// instagram.com/p/Dgjb-vvpf6S/ (The Game Atelier now open), instagram.com/p/DgkynlyEUbg/ (HBL at the shop).
// HBL Games is Hiveblue Labs (already listed): Bengaluru, CIN U32404KA2025PTC202690, ships in India.
// No phone or office street address. No new images. No em or en dashes.
export const INSERTS = [];

export const PATCHES = [
  {
    section: 'india_orgs',
    slug: 'hiveblue-labs',
    expect: { blurb: 'Card games including Corporate Udaan and Perfect 20.', url: 'https://hivebluelabs.com/' },
    set: {
      blurb: 'Bengaluru card-game maker behind Corporate Udaan and Perfect 20, also known as HBL Games on Instagram. Official site is hivebluelabs.com. Ships across India. An HBL Games post says Corporate Udaan and Perfect 20 are on the shelf at The Game Atelier in Bengaluru.',
      links: [
        ['Instagram', 'https://www.instagram.com/hblgames/'],
        ['Corporate Udaan', 'https://wishiknewbgd.com/indian-games/corporate-udaan'],
        ['Perfect 20', 'https://wishiknewbgd.com/indian-games/perfect-20'],
        ['The Game Atelier', 'https://wishiknewbgd.com/where-to-buy/the-game-atelier'],
      ],
      sources: ['hivebluelabs.com', 'instagram.com/hblgames', 'instagram.com/p/DgkynlyEUbg'],
    },
  },
  {
    section: 'games',
    slug: 'corporate-udaan',
    expect: {
      blurb: 'Card game about office politics for 2 to 5 players.',
      url: 'https://www.owlsonboard.com/products/corporate-udaan',
    },
    set: {
      blurb: 'Fun and strategic card game that turns workplace chaos into a challenge: collect opportunities, dodge setbacks and navigate surprise events while competing to reach the milestone first. Official site lists it at Rs 649 (was Rs 999). The maker\'s Amazon listing states 2 to 5 players and 15 to 25 minutes. An HBL Games post says it is stocked at The Game Atelier in Bengaluru.',
      url: 'https://hivebluelabs.com/product/corporate-udaan/',
      website: 'https://hivebluelabs.com/product/corporate-udaan/',
      players: '2 to 5',
      play_time: '15 to 25 min',
      links: [['The Game Atelier', 'https://wishiknewbgd.com/where-to-buy/the-game-atelier']],
      sources: ['hivebluelabs.com/product/corporate-udaan', 'amazon.in/HBL-Corporate-Politics-Professionals-Strategy/dp/B0GW46GD65', 'instagram.com/p/DgkynlyEUbg'],
    },
  },
  {
    section: 'games',
    slug: 'perfect-20',
    expect: {
      blurb: 'Short card game for 2 to 5 players from a Bengaluru studio.',
      url: 'https://www.owlsonboard.com/products/perfect-20',
    },
    set: {
      blurb: 'Fast-paced strategy card game where players race to hit exactly 20 points, not more, not less. Official site says it is designed for 2 to 5 players and lists it at Rs 649 (was Rs 999). Play time is not stated on the official product page. An HBL Games post says it is stocked at The Game Atelier in Bengaluru.',
      url: 'https://hivebluelabs.com/product/perfect-20/',
      website: 'https://hivebluelabs.com/product/perfect-20/',
      players: '2 to 5',
      links: [['The Game Atelier', 'https://wishiknewbgd.com/where-to-buy/the-game-atelier']],
      sources: ['hivebluelabs.com/product/perfect-20', 'instagram.com/p/DgkynlyEUbg'],
    },
  },
  {
    section: 'stores',
    slug: 'the-game-atelier',
    expect: {
      blurb: 'Bengaluru board game retailer and play space. Official Instagram describes it as experience-led and community-built in Bangalore, India. A Dec 2026 post shows them unpacking games and setting up tables as The Game Atelier takes shape.',
      url: 'https://www.instagram.com/thegameatelier/',
    },
    set: {
      blurb: 'Bengaluru board game retailer and play space at Safina Plaza, 1st Floor, Infantry Road. Official Instagram announced it is now open: a space to discover new games, learn as you play, find your people and take home your next favourite. An HBL Games post says Corporate Udaan and Perfect 20 are on the shelf there.',
      tags: ['indian'],
      links: [
        ['Now open announcement', 'https://www.instagram.com/p/Dgjb-vvpf6S/'],
        ['Corporate Udaan', 'https://wishiknewbgd.com/indian-games/corporate-udaan'],
        ['Perfect 20', 'https://wishiknewbgd.com/indian-games/perfect-20'],
        ['Hiveblue Labs', 'https://wishiknewbgd.com/publishers-and-makers/hiveblue-labs'],
      ],
      sources: ['instagram.com/thegameatelier', 'instagram.com/p/Dgjb-vvpf6S', 'instagram.com/p/DgkynlyEUbg', 'instagram.com/p/DgiA6jvpUOJ'],
    },
  },
];
