// Data for migrate_v36_8.js. Source checked 10 Dec 2026:
// Zenwood Games official shop, Dariya https://zenwoodgames.com/products/dariya-a-push-your-luck-fishing-strategy-game
// Product title starts "(Preorder)". Price Rs 1,599 (compare at Rs 2,299), available to buy.
// Development status: "Dariya is currently in development. Components, artwork and release timing are subject to final production confirmation. Preorders are open. Dispatch timing will be confirmed after production is finalized."
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
export const INSERTS = [];

const OLD_BLURB = 'A 2 to 4 player deck-building, push-your-luck fishing game, about 40 minutes, designed by Hrishikesh Parikh and Sagnik Ghosh and published by Zenwood Games. It won the Golden Elephant at Game Makers Mela 2026. The official page lists it as in development. A preorder is listed at Rs 1,499, but the official page says orders are not open yet.';
const NEW_BLURB = 'A 2 to 4 player deck-building, push-your-luck fishing game, about 40 minutes, designed by Hrishikesh Parikh and Sagnik Ghosh and published by Zenwood Games. It won the Golden Elephant at Game Makers Mela 2026. The official page lists it as in development and says preorders are open, at Rs 1,599. Dispatch timing will be confirmed after production is finalized.';

export const PATCHES = [
  { section: 'games', slug: 'dariya', expect: { blurb: OLD_BLURB }, set: { blurb: NEW_BLURB } },
];
