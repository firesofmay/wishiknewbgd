// Data for migrate_v15.js. Sources are official or self-published pages, checked 27 Nov 2026.
export const INSERTS = [
  // Franz Dias's public ChatGPT rulebook tool, from the Game Design Lab Linktree and Game Makers Mela.
  { section: 'manufacturers', slug: 'rulegpt', fields: { name: 'RuleGPT', kind: 'Rulebook tool', city: 'Online', moq: '', blurb: 'A ChatGPT tool by Franz Dias that helps designers draft, structure and edit board game rulebooks. It is meant to support writing, not to replace design decisions.', url: 'https://chatgpt.com/g/g-691885d229688191b1ecb3c0aa391690-rulegpt-boardgame-rulebook-writer-editor', sources: ['chatgpt.com/g/g-691885d229688191b1ecb3c0aa391690-rulegpt-boardgame-rulebook-writer-editor', 'gamemakers.fun'] } },

  // Further Artists entries: public work or an official game credit, and a public link.
  { section: 'artists', slug: 'megha', fields: { name: 'Megha', city: 'India', role: 'Illustrator', games: [], blurb: 'Illustration, art prints and stickers, shared as Mysa Cozy Art. No published tabletop art credit listed yet.', url: 'https://mysacozyart.com/', links: [], sources: ['mysacozyart.com'] } },
  { section: 'artists', slug: 'von-asis', fields: { name: 'Von Asis', city: 'Philippines', role: 'Illustrator', games: ['Yudhbhoomi'], blurb: 'Filipino illustrator. Warrior illustrations for Yudhbhoomi, published by Mozaic Games.', url: 'https://www.instagram.com/vonstrous', links: [], sources: ['instagram.com/vonstrous'] } },
  { section: 'artists', slug: 'soumik-lahiri', fields: { name: 'Soumik Lahiri', city: 'Bengaluru', role: 'Art director and illustrator', games: ['SHASN', 'SHASN: Azadi'], blurb: 'Art direction and illustration for SHASN, including campaign and box art. Also the artist of SHASN: Azadi.', url: 'https://www.soumiklahiridesign.com/', links: [['Behance', 'https://www.behance.net/Artwalk'], ['LayerUp', 'https://layerup.games/who/116809/soumik-lahiri']], sources: ['soumiklahiridesign.com', 'layerup.games/who/116809/soumik-lahiri', 'boardgamegeek.com/boardgame/257305/shasn/credits'] } },
  { section: 'artists', slug: 'alisha-coelho-pereira', fields: { name: 'Alisha Coelho Pereira', city: 'Goa', role: 'Graphic designer and illustrator', games: ['SHASN', 'SHASN: Azadi', 'Trivia Pirates'], blurb: 'Graphic designer and illustrator. Additional design on SHASN, senior graphic design on SHASN: Azadi, and graphic design on Trivia Pirates.', url: 'https://www.alishacoelhopereira.com/', links: [['SHASN team', 'https://www.playshasn.com/about-us']], sources: ['alishacoelhopereira.com', 'playshasn.com/about-us', 'Trivia Pirates official rulebook'] } },
];

export const PATCHES = [
  // Official public links for The Game Design Lab. Do not add raw WhatsApp invites; the group stays invite-only.
  { section: 'communities', slug: 'the-game-design-lab', expect: { url: '', join: 'Invite only, ask a member' }, set: { links: [['Official links', 'https://linktr.ee/bgdl.india']], sources: ['linktr.ee/bgdl.india'] } },
];
