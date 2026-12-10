// Data for migrate_v36_8.js. Source checked 10 Dec 2026:
// Zenwood Games official shop, Dariya https://zenwoodgames.com/products/dariya-a-push-your-luck-fishing-strategy-game
// Product title starts "(Preorder)". Available to buy. Price left out: Mayank asked on 10 Dec 2026 to remove pricing for all games.
// Development status: "Dariya is currently in development. Components, artwork and release timing are subject to final production confirmation. Preorders are open. Dispatch timing will be confirmed after production is finalized."
// Approved for production by Mayank in chat (10 Dec 2026, 10:35 PM IST): "Go live with the Dariya update". Price dropped per his 10:36 PM IST note.
export const INSERTS = [];

const OLD_BLURB = 'A 2 to 4 player deck-building, push-your-luck fishing game, about 40 minutes, designed by Hrishikesh Parikh and Sagnik Ghosh and published by Zenwood Games. It won the Golden Elephant at Game Makers Mela 2026. The official page lists it as in development. A preorder is listed at Rs 1,499, but the official page says orders are not open yet.';
const NEW_BLURB = 'A 2 to 4 player deck-building, push-your-luck fishing game, about 40 minutes, designed by Hrishikesh Parikh and Sagnik Ghosh and published by Zenwood Games. It won the Golden Elephant at Game Makers Mela 2026. The official page lists it as in development and says preorders are open. Dispatch timing will be confirmed after production is finalized.';

export const PATCHES = [
  { section: 'games', slug: 'dariya', expect: { blurb: OLD_BLURB }, set: { blurb: NEW_BLURB } },
];
