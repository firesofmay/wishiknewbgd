// Data for migrate_v28.js. Official or self-published sources, checked 3 Dec 2026.
// Akasmak stays off the public Indian games list (prototypes watchlist only).
export const INSERTS = [];

export const PATCHES = [
  // Play Store listing is live (BoardHopper, initial public release, updated 28 Nov 2026).
  // Do not mention iOS. Do not copy the Play Store phone, email, or office address.
  { section: 'india_orgs', slug: 'boardhopper', expect: { blurb: 'Find players and venues. Runs libraries and registrations for events. Made by Tanstaafl Labs LLP. Official platform partner for T.A.G. and TTOX, and live across 10+ venues in Mumbai and Bangalore. The official platform guide is at www.boardhopper.in/guide.', links: [['Guide', 'https://www.boardhopper.in/guide']], sources: ['boardhopper.in', 'boardhopper.in/about', 'boardhopper.in/guide'] }, set: { blurb: 'Find players and venues. Runs libraries and registrations for events. Made by Tanstaafl Labs LLP. Official platform partner for T.A.G. and TTOX, and live across 10+ venues in Mumbai and Bangalore. The official platform guide is at www.boardhopper.in/guide. The Android app is on Google Play.', links: [['Guide', 'https://www.boardhopper.in/guide'], ['Android app', 'https://play.google.com/store/apps/details?id=in.turnhopper.themez']], sources: ['boardhopper.in', 'boardhopper.in/about', 'boardhopper.in/guide', 'play.google.com/store/apps/details?id=in.turnhopper.themez'] } },

  // Official shop still shows visitor passes as sold out. Official FAQ still has the walk-in line.
  // Chat-only logistics (guided schedule, BoardHopper signups, designer slots, no tournaments, no BOTC booth) were left out.
  { section: 'events', slug: 'ttox', expect: { blurb: "India's largest tabletop convention. Designer zone, guided tables and the TTOX Awards.", sources: [] }, set: { blurb: "India's largest tabletop convention. Designer zone, guided tables and the TTOX Awards. Official visitor passes for TTOX Winter currently show as sold out. The official FAQ says limited walk-in registrations will be allowed, which will be at full price.", sources: ['ttox.in', 'ttox.in/products/ttox-passes', 'ttox.in/pages/faqs'] } },
];
