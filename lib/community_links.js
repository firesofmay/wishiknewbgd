// Manual cross-links between the cafes dataset (community/cafes) and entries already on the site.
// Only confirmed matches are linked (same business: matching website domain, or same name and city).
// UNCERTAIN lists look-alikes that are NOT linked; check them before moving any into LINKS.
export const CAFE_LINKS = {
  'the-bored-game-company': [['stores', 'bored-game-company'], ['india_orgs', 'bored-game-company']],
  'meeple-syrup-cafe': [['communities', 'meeple-syrup-cafe']],
  'roll-play': [['india_orgs', 'roll-play']],
  'gameistry-entertainment': [['stores', 'gameistry']],
  'the-board-room-anna-nagar': [['stores', 'the-board-room']],
  'the-board-room-mylapore': [['stores', 'the-board-room']],
  'the-board-room-pvr-inox-phoenix-velachery': [['stores', 'the-board-room']],
  'the-board-room-vellore': [['stores', 'the-board-room']],
  'anand-boardgame-club-abc': [['communities', 'anand-boardgame-club-abc']],
};
export const UNCERTAIN = [
  ['the-boardway-game-cafe', 'stores', 'boardway', 'Erode cafe vs the Boardway online store: similar name, no shared website or handle'],
  ['on-board', 'stores', 'owls-on-board', 'Name overlap only'],
  ['bored-bored-game-club', 'stores', 'bored-game-company', 'Name overlap only (Mangaluru club, unrelated)'],
];
