// Official December 2026 schedule from @thegamenightclub, re-checked 2 Dec 2026
// at instagram.com/p/DgX_gYGIC9w/. No personal phones, WhatsApp links, or street addresses.
// Venue is not named; the post says public venues, details kept private. City is Pune.
// 4 and 5 Dec events were added in v25. Flagship Night on 25 Dec is dated, but the official
// post says details are soon and does not list a time or ticket price.
const GROUP = [['The Game Night Club', 'https://wishiknewbgd.com/groups/the-game-night-club']];
const SOURCES = ['instagram.com/thegamenightclub', 'instagram.com/p/DgX_gYGIC9w/ (The Game Night Club)'];
const URL = 'https://www.instagram.com/p/DgX_gYGIC9w/';

function friday(slug, when, start) {
  return { section: 'events', slug, fields: { name: 'Game Night at The Game Night Club', kind: 'Game night', city: 'Pune', when, next: '', tags: ['meetup'], blurb: 'A Friday board game night run by The Game Night Club in Pune. All board games, from 7:30 PM onwards. Official posts list tickets at Rs 299 early bird till Thursday 12 noon, and Rs 399 after. Public venues; details are kept private. Book through their Instagram.', venue: '', region: 'India', start_date: start, end_date: start, date_status: 'announced', url: URL, links: GROUP, sources: SOURCES } };
}

function saturday(slug, when, start) {
  return { section: 'events', slug, fields: { name: 'Blood on the Clocktower at The Game Night Club', kind: 'Game night', city: 'Pune', when, next: '', tags: ['meetup'], blurb: 'A Saturday meetup run by The Game Night Club in Pune, with two sessions. Blood on the Clocktower runs from 2 to 5 PM, with a 1:30 PM rules session for newcomers. Board games run from 6 to 9 PM. Official posts list tickets at Rs 299 early bird till Friday 12 noon, and Rs 399 after. Public venues; details are kept private. Book through their Instagram.', venue: '', region: 'India', start_date: start, end_date: start, date_status: 'announced', url: URL, links: GROUP, sources: SOURCES } };
}

export const INSERTS = [
  friday('the-game-night-club-game-night-11-dec-2026', '11 Dec 2026, 7:30 PM onwards', '2026-12-11'),
  saturday('the-game-night-club-botc-12-dec-2026', '12 Dec 2026, BOTC 2 to 5 PM (rules at 1:30 PM), board games 6 to 9 PM', '2026-12-12'),
  friday('the-game-night-club-game-night-18-dec-2026', '18 Dec 2026, 7:30 PM onwards', '2026-12-18'),
  saturday('the-game-night-club-botc-19-dec-2026', '19 Dec 2026, BOTC 2 to 5 PM (rules at 1:30 PM), board games 6 to 9 PM', '2026-12-19'),
  { section: 'events', slug: 'the-game-night-club-flagship-night-25-dec-2026', fields: { name: 'Flagship Night at The Game Night Club', kind: 'Flagship night', city: 'Pune', when: '25 Dec 2026', next: '', tags: ['meetup'], blurb: 'The monthly Flagship Night from The Game Night Club in Pune, Christmas edition, on 25 Dec 2026. The official December schedule calls it a big night at a hand-picked cafe and says details are soon. No time or ticket price has been posted yet. Public venues; details are kept private. Book through their Instagram.', venue: '', region: 'India', start_date: '2026-12-25', end_date: '2026-12-25', date_status: 'announced', url: URL, links: GROUP, sources: SOURCES } },
  saturday('the-game-night-club-botc-26-dec-2026', '26 Dec 2026, BOTC 2 to 5 PM (rules at 1:30 PM), board games 6 to 9 PM', '2026-12-26'),
];

export const PATCHES = [];
