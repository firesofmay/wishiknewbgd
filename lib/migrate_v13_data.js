// Data for migrate_v13.js. Sources are official or self-published pages, checked 26 Nov 2026.
export const INSERTS = [
  // Make your game already lists online tools (digital prototyping, print on demand). There is no separate play-aids section, so this is added there as kind "Play aid", city "Online".
  { section: 'manufacturers', slug: 'board-on-time', fields: { name: 'Board on Time', kind: 'Play aid', city: 'Online', moq: '', blurb: 'A free board game timer you can install on your phone. It covers per-turn and time-bank modes, optional negative time like Board Game Arena, saved local presets, and synced rooms so the same timer runs across phones. Made by Board on Weekends.', url: 'https://board-on-time.vercel.app/', sources: ['board-on-time.vercel.app', 'instagram.com/boardonweekends'] } },
];

export const PATCHES = [
  // Official shop is live and still selling TTOX Winter (5 to 6 Dec 2026) visitor passes. The Champions 2-day pass is sold out; two-day and single-day visitor passes are still available (checked 26 Nov 2026).
  { section: 'events', slug: 'ttox', expect: { name: 'TTOX', url: 'https://ttox.in/' }, set: { links: [['Visitor passes', 'https://ttox.in/products/ttox-passes']] } },
];
