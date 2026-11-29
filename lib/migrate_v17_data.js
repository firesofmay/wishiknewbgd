// Data for migrate_v17.js. Sources are official or self-published pages, checked 29 Nov 2026.
export const INSERTS = [
  // Where to buy. Official site still describes the Safina Plaza venue, not a live shop, so this is listed as opening soon.
  { section: 'stores', slug: 'yutori-spaces', fields: { name: 'Yutori Spaces', kind: 'Board game shop', city: 'Bengaluru', tags: ['store'], blurb: 'Flagship board game store at Safina Plaza, Infantry Road, Bengaluru, from the team behind the Yutori Spaces venue that hosts TTOX Winter. Opening soon.', url: 'https://yutorispaces.com/', sources: ['yutorispaces.com', 'instagram.com/p/DgIE69zhY86 (Yutori Spaces)', 'ttox.in'] } },

  // Groups
  { section: 'communities', slug: 'the-tiebreaker-club', fields: { name: 'The Tiebreaker Club', kind: 'Meetup', city: 'Pune', join: 'See the Instagram page', tags: ['players'], blurb: 'Pune group that runs recurring long-format Legends of the Table nights at Cafe Peter, Baner, and occasional outdoor game nights.', url: 'https://www.instagram.com/thetiebreakerclub/', sources: ['instagram.com/thetiebreakerclub', 'instagram.com/p/DfzaTf_o1Vm (The Tiebreaker Club)'] } },
];

export const PATCHES = [
  // Official exhibitor early-bird prices, confirmed on the Unboxed Game Fest site (also seen in a @zenwood.games story).
  { section: 'events', slug: 'unboxed-game-fest', expect: { blurb: 'Two-day board game festival with playable games, a pre-loved market, tournaments and designer tables.' }, set: { blurb: 'Two-day board game festival with playable games, a pre-loved market, tournaments and designer tables. Early-bird exhibitor booths run until 15 Dec 2026: ₹15,000 for a regular booth, ₹10,000 for a half booth, and ₹4,500 for a playtest booth.', sources: ['ugf.unboxedclub.org'] } },

  { section: 'communities', slug: 'social-shuffle', expect: { blurb: 'Pune board game meetup with 100+ games to play. Top 5 nominee for Meetup Organiser at the TTOX Awards 2026.' }, set: { blurb: 'Pune board game meetup with 100+ games to play. Top 5 nominee for Meetup Organiser at the TTOX Awards 2026. They also launched the Strategic Shufflers Club, a long-format strategy group joined through WhatsApp.', sources: ['instagram.com/socialshufflepune', 'instagram.com/p/DaCYaaMsZ80 (Social Shuffle)', 'instagram.com/p/DgKd9rLujQk (Social Shuffle)'] } },
];
