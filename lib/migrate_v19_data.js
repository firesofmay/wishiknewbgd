// Data for migrate_v19.js. Sources: Board Games India retailers page and a public Maps listing, checked 29 Nov 2026.
export const INSERTS = [
  // Where to buy. Sleeves were only a chat report, so this entry does not claim stock. The official-looking catalog.to URL returned 404, so the Maps search link is used instead.
  { section: 'stores', slug: 'my-toys', fields: { name: 'My Toys', kind: 'Offline store', city: 'Mumbai (Ghatkopar East)', tags: ['store'], blurb: 'Toy shop in Ghatkopar East, Mumbai, at 3/73 Ramji Ashar Building, M.G. Road, opposite Pooja Hotel. Board Games India lists it as My Toys & Crackers. A public Maps listing checked on 29 Nov 2026 showed it open, rated 4.2 from 262 reviews, with hours Tuesday to Sunday 10:30 AM to 9 PM (closed Monday). Business phone +91 96199 98801.', url: 'https://www.google.com/maps/search/?api=1&query=My%20Toys%2C%20Ramji%20Ashar%20Building%2C%203%2F73%2C%20Mahatma%20Gandhi%20Road%2C%20opposite%20Pooja%20Hotel%2C%20Ghatkopar%20East%2C%20Mumbai%20400077', sources: ['boardgamesindia.com/retailers', 'google.com/maps (My Toys, Ghatkopar East, Mumbai)'] } },
];

export const PATCHES = [];
