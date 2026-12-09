// Data for migrate_v36_6.js. Sources checked 9 Dec 2026:
// Official UGF homepage https://ugf.unboxedclub.org/ (workshop titles: Game Design Unboxed, Turns-Actions-Rewards, Math, Logic, and Play; Fri 8 Jan, 9 AM to 5 PM)
// Official UGF workshop data https://ugf.unboxedclub.org/sections.js (full titles, hosts, 6-hour design workshop and game jam)
// Allevents listing https://allevents.in/ahmedabad/unboxed-game-fest-2027-tickets/80006468027370 (workshop tickets, Early Bird Rs 2,500, fest 9 to 10 Jan, Shreyas Foundation)
// Zenwood official product page https://zenwoodgames.com/products/tycoon-india-1981-2027-definitive-edition-upgrade-add-on-packs (three packs, preorder)
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No phones, no street addresses, no em or en dashes.
export const INSERTS = [];

const UGF_INTRO = "Two-day board game festival with playable games, a pre-loved market, tournaments and designer tables. Early-bird exhibitor booths run until 15 Dec 2026: ₹15,000 for a regular booth, ₹10,000 for a half booth, and ₹4,500 for a playtest booth.";
const UGF_OLD_WS = " Pre-fest workshop on Friday 8 Jan 2027, 9 AM to 5 PM, in Ahmedabad. Topic: Turns-Actions-Rewards: A Game Designer's Cookbook. Host: Sidhant Chand, Founder and Lead Designer of Zenwood Games. Early Bird Rs 2,500 (regular Rs 2,700).";
const UGF_NEW_WS = " Three pre-fest workshops on Friday 8 Jan 2027, 9 AM to 5 PM, in Ahmedabad. (1) Turns-Actions-Rewards: A Game Designer's Cookbook, hosted by Sidhant Chand, Founder and Lead Designer of Zenwood Games. (2) Game Design Unboxed, a 6-hour board game design workshop and game jam hosted by Phalgun Polepalli, Founder of Mozaic Games. (3) Math, Logic, and Play: Designing Games for Project-Based Learning in Classrooms, hosted by Saumil Shah and Dharita Soni, on board games for mathematics, logical thinking and education, aimed at educators and designers. Each workshop: Early Bird Rs 2,500 (regular Rs 2,700).";
const UGF_REG = " Register: https://allevents.in/ahmedabad/unboxed-game-fest-2027-tickets/80006468027370";
const UGF_SOURCES = ['ugf.unboxedclub.org', 'ugf.unboxedclub.org/workshops.html', 'instagram.com/p/DgscQHRhqfM', 'allevents.in/ahmedabad/unboxed-game-fest-2027-tickets/80006468027370'];

const ZEN_OLD = "Sidhant Chand's studio. Tycoon: India 1981, Parikrama, GridL and Dariya. A 2027 Definitive Edition of Tycoon: India 1981 is on preorder, and Dariya is in development. Won Indian Publisher at the TTOX Awards 2026. Sidhant Chand, the founder, runs the pre-fest Unboxed Game Fest workshop Turns-Actions-Rewards: A Game Designer's Cookbook on 8 Jan 2027.";
const ZEN_NEW = " Zenwood has three Tycoon: India 1981 upgrade and add-on packs for the Definitive Edition up for preorder, letting existing owners get the Kickstarter-exclusive content: the Kickstarter Add-ons Pack (Rs 940), the 2027 Definitive Edition Update Pack (Rs 1,128) and the Complete Upgrade Bundle (Rs 1,880).";

const MOZ_OLD = "Founded 2018 as Dice Toy Labs by Phalgun Polepalli and Shwetha Badarinath. Licenses games from Indian designers.";
const MOZ_NEW = " Phalgun Polepalli, a founder, runs the pre-fest Unboxed Game Fest workshop Game Design Unboxed, a 6-hour board game design workshop and game jam, on 8 Jan 2027.";

export const PATCHES = [
  { section: 'events', slug: 'unboxed-game-fest',
    expect: { blurb: UGF_INTRO + UGF_OLD_WS + UGF_REG },
    set: { blurb: UGF_INTRO + UGF_NEW_WS + UGF_REG, sources: [...UGF_SOURCES, 'ugf.unboxedclub.org/sections.js', 'instagram.com/p/DgscCO1hsq3', 'instagram.com/p/DgscfWdhFNP'] } },

  { section: 'india_orgs', slug: 'zenwood-games',
    expect: { blurb: ZEN_OLD, links: [['Unboxed Game Fest', '/events/unboxed-game-fest']] },
    set: { blurb: ZEN_OLD + ZEN_NEW, links: [['Unboxed Game Fest', '/events/unboxed-game-fest'], ['Tycoon upgrade and add-on packs', 'https://zenwoodgames.com/products/tycoon-india-1981-2027-definitive-edition-upgrade-add-on-packs']] } },

  { section: 'india_orgs', slug: 'mozaic-games',
    expect: { blurb: MOZ_OLD },
    set: { blurb: MOZ_OLD + MOZ_NEW } },
];
