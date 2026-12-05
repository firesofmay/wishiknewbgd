// Shared data helpers for v0.4: sections, URLs, event dates, counts and the search index.
import CAFE_ROWS from '../api/_data/cafes.js';
const CAFE_COUNT = CAFE_ROWS.filter((c) => c.status !== 'closed').length;
export const SITE = 'https://wishiknewbgd.com';
export const COMPARE_URL = 'https://www.bgfindertool.com/';
export const DYE = { start: '#D79F27', india: '#A3392B', meet: '#22427A', world: '#545E2A' };
export const GROUP_NAME = { start: 'Start here', india: 'India', meet: 'Meet people', world: 'World' };
export const GROUP_PATH = { start: 'start-here', india: 'india', meet: 'meet-people', world: 'world' };

// key, path, short label, page title, entry kicker, icon, group
export const SECTION_LIST = [
  ['games', 'indian-games', 'Games', 'Board games by Indian designers', 'Indian game', 'games', 'india'],
  ['designers', 'indian-designers', 'Designers', 'Indian designers', 'Indian designer', 'designers', 'india'],
  ['artists', 'artists-and-illustrators', 'Artists', 'Artists and illustrators', 'Artist or illustrator', 'designers', 'india'],
  ['india_orgs', 'publishers-and-makers', 'Publishers and makers', 'Indian publishers and makers', 'Indian publisher or maker', 'publishers', 'india'],
  ['manufacturers', 'make-your-game', 'Make your game', 'Make your game: manufacturers and printers in India', 'Manufacturer or printer', 'makers', 'india'],
  ['stores', 'where-to-buy', 'Where to buy', 'Where to buy board games in India', 'Store', 'buy', 'india'],
  ['events', 'events', 'Events', 'Events and conventions', 'Event', 'events', 'meet'],
  ['communities', 'groups', 'Groups', 'Groups and communities', 'Group', 'groups', 'meet'],
  ['creators', 'creators', 'Creators', 'Creators and media', 'Creator', 'creators', 'meet'],
  ['global_publishers', 'world-publishers', 'Publishers', 'World publishers', 'World publisher', 'world-publishers', 'world'],
  ['global_designers', 'world-designers', 'Designers', 'World designers', 'World designer', 'world-designers', 'world'],
];
export const SEC = Object.fromEntries(SECTION_LIST.map(([key, path, short, title, kicker, icon, group]) => [key, { key, path, short, title, kicker, icon, group, dye: DYE[group] }]));
export const BY_PATH = Object.fromEntries(SECTION_LIST.map(([key, path]) => [path, key]));
export const entryUrl = (section, e) => `/${SEC[section].path}/${e._slug}`;

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MON = MONTHS.map((m) => m.slice(0, 3));

// Today's date in India, as YYYY-MM-DD. Events are hidden or shown against this at request time.
export function todayIST(now = Date.now()) { return new Date(now + 330 * 60000).toISOString().slice(0, 10); }

// Keep a dated event on the site for this many days after its last day, then hide it.
export const EVENT_KEEP_DAYS = 7;

// Add days to a YYYY-MM-DD date, staying on the calendar (not a timezone wall clock).
export function addDaysISO(iso, days) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return '';
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + days));
  return dt.toISOString().slice(0, 10);
}

// Last calendar day of a dated event, or '' if it has no announced dates.
export function eventCloseDate(e) { return e.end_date || e.start_date || ''; }

// Last day the event should still be listed (close date plus EVENT_KEEP_DAYS).
export function eventKeepUntil(e) {
  const close = eventCloseDate(e);
  return close ? addDaysISO(close, EVENT_KEEP_DAYS) : '';
}

// True once the keep-until date is strictly behind today in IST.
export function eventExpired(e, today) {
  const until = eventKeepUntil(e);
  return Boolean(until && until < today);
}

// True while the event has ended but is still inside the keep window, so lists can mark it Past.
export function eventRecentlyPast(e, today) {
  const close = eventCloseDate(e);
  return Boolean(close && close < today && !eventExpired(e, today));
}

// Dated one-off events drop off after the keep window. Recurring series and undated events stay.
export function isListedEvent(e, today) {
  if (!eventExpired(e, today)) return true;
  return occurrences(e, today).length > 0;
}

// "2026-11" or "2026-11-23" -> "Nov 2026"
export function checkedLabel(d) {
  const m = /^(\d{4})-(\d{2})/.exec(d || '');
  return m ? `${MON[Number(m[2]) - 1]} ${m[1]}` : '';
}

export function eventRegion(e) {
  if (e.region) return e.region;
  const t = e.tags || [];
  if (t.includes('online') && !/bengaluru|mumbai|pune|delhi/i.test(e.city || '')) return 'Online';
  if (t.includes('abroad')) return 'Abroad';
  return 'India';
}

// All dated occurrences of one event in the next 13 months (announced first, then expected from past editions).
export function occurrences(e, today) {
  const out = [];
  const [ty, tm] = today.split('-').map(Number);
  const end = e.end_date || e.start_date;
  let announcedYM = '';
  if (e.start_date && addDaysISO(end, EVENT_KEEP_DAYS) >= today) {
    const status = end >= today ? 'announced' : 'past';
    out.push({ e, status, start: e.start_date, end, sort: e.start_date });
    announcedYM = e.start_date.slice(0, 7);
  }
  const pastYM = e.start_date && addDaysISO(end, EVENT_KEEP_DAYS) < today ? e.start_date.slice(0, 7) : '';
  const months = String(e.expected_months || '').split(',').map((x) => Number(x.trim())).filter((x) => x >= 1 && x <= 12);
  for (const m of months) {
    let y = m >= tm ? ty : ty + 1;
    let ym = `${y}-${String(m).padStart(2, '0')}`;
    if (ym === announcedYM || ym === pastYM) { y += 1; ym = `${y}-${String(m).padStart(2, '0')}`; }
    if (ym > `${ty + 1}-${String(tm).padStart(2, '0')}`) continue; // only the next 12 months
    const label = e.expected_label || (MONTHS[m - 1].length > 7 ? MON[m - 1] : MONTHS[m - 1]);
    const day = /^late/i.test(label) ? '25' : /^early/i.test(label) ? '05' : '15';
    out.push({ e, status: 'expected', ym, label, sort: `${ym}-${day}` });
  }
  return out;
}

export function schedule(events, today) {
  const dated = [], recurring = [];
  for (const e of events) {
    const occ = occurrences(e, today);
    if (occ.length) dated.push(...occ);
    else if (e.date_status === 'recurring' || !e.start_date) recurring.push(e);
  }
  dated.sort((a, b) => a.sort.localeCompare(b.sort) || a.e.name.localeCompare(b.e.name));
  return { dated, recurring };
}

// Date tile text: "5-6", "9", "Late Jan", "June". No en dashes in copy, so ranges use a hyphen.
export function tileDay(o) {
  if (o.status !== 'expected') {
    const a = Number(o.start.slice(8, 10)), b = Number(o.end.slice(8, 10));
    return o.start.slice(0, 7) === o.end.slice(0, 7) ? (a === b ? `${a}` : `${a}-${b}`) : `${a}+`;
  }
  return o.label;
}
export function tileMonth(o) { return MON[Number((o.status === 'expected' ? o.ym : o.start).slice(5, 7)) - 1].toUpperCase(); }
export function longDate(o) {
  if (o.status === 'expected') return `${o.label}${/\d{4}/.test(o.label) ? '' : ` ${o.ym.slice(0, 4)}`} (expected)`;
  const f = (d) => `${Number(d.slice(8, 10))} ${MON[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;
  return o.start === o.end ? f(o.start) : `${f(o.start)} to ${f(o.end)}`;
}

export function counts(d) {
  const c = Object.fromEntries(Object.keys(SEC).map((k) => [k, (d[k] || []).length]));
  c.events = (d.events || []).filter((e) => isListedEvent(e, todayIST())).length;
  c.cafes = CAFE_COUNT;
  c.total = Object.values(c).reduce((a, b) => a + b, 0);
  return c;
}

// Words for search: name, city and tags only (plus kind/type, which work as tags).
export function searchFields(section, e) {
  const city = e.city || e.where || e.region || '';
  const tags = [...(e.tags || []), ...(e.type || []), e.kind || ''].filter(Boolean);
  return { name: e.name, city, tags };
}
// Minimal public search index: name, city, short tags, section label, page URL and section group only.
// No blurbs, outside links or images, so it is not a copy of the whole map.
const short = (s, n) => { s = String(s || ''); if (s.length <= n) return s; const cut = s.slice(0, n); const i = cut.lastIndexOf(', '); return (i > 20 ? cut.slice(0, i) : cut).trim(); };
export function searchIndex(d) {
  // One result per entry name: an org listed in two sections (e.g. Band of Capes in Publishers and makers and Make your game)
  // shows once, from the first section, with the other listing's city and tags merged in so it still matches.
  const out = [], seen = new Map();
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  for (const key of Object.keys(SEC)) for (const e of d[key] || []) {
    if (key === 'events' && !isListedEvent(e, todayIST())) continue;
    const f = searchFields(key, e);
    const k = norm(f.name), prev = seen.get(k);
    if (prev) {
      const tags = new Set(prev.t.split(', ').filter(Boolean).concat(f.tags));
      prev.t = short([...tags].join(', '), 80);
      if (f.city && !prev.c.toLowerCase().includes(String(f.city).toLowerCase())) prev.c = short([prev.c, f.city].filter(Boolean).join(', '), 40);
      continue;
    }
    const item = { n: f.name, c: short(f.city, 40), t: short(f.tags.join(', '), 80), s: SEC[key].kicker, u: entryUrl(key, e), g: SEC[key].group };
    seen.set(k, item); out.push(item);
  }
  // Board game cafes (community/cafes): name, city and kind only. A cafe already listed in a section keeps that result.
  for (const x of CAFE_ROWS) {
    if (x.status === 'closed') continue;
    if (seen.has(norm(x.name))) continue;
    const city = x.city.replace(/\s*\(.*\)\s*$/, '');
    out.push({ n: x.name, c: short(city, 40), t: 'board game cafe', s: 'Board game cafe', u: `/community/cafes/${x.id}`, g: 'meet' });
  }
  return out;
}
export function searchMatch(item, q) {
  const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return false;
  const hay = `${item.n} ${item.c} ${item.t}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

// Initials for a person or org tile, e.g. "Sidhant Chand" -> "SC".
export function initials(name) {
  return String(name || '').replace(/\(.*?\)/g, '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';
}
// First sentence of a blurb, used as a game's "Style" when no style is set.
export function firstSentence(s) { const m = /^(.+?[.!?])(\s|$)/.exec(String(s || '').trim()); return m ? m[1].replace(/\.$/, '') : String(s || ''); }

// Recurring events whose only listed dates are in the past (e.g. GAMX "Two or three editions a year (Sep 2025, Apr 2026, Oct 2026)").
// Returns { when: text without the past dates, last: 'Oct 2026' } so pages show "Next: TBA · Last held Oct 2026" instead of old dates.
export function pastEditions(e, today) {
  const ym = today.slice(0, 7);
  let when = String(e.when || ''), best = '';
  const m = when.match(/\s*\(([^)]*\b(?:19|20)\d\d[^)]*)\)/);
  if (m) {
    const found = [...m[1].matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+((?:19|20)\d\d)\b/g)].map((x) => `${x[2]}-${String(MON.indexOf(x[1]) + 1).padStart(2, '0')}`);
    if (found.length && found.every((x) => x < ym)) { best = found.sort().pop(); when = when.replace(m[0], ''); }
  }
  const end = e.end_date || e.start_date;
  if (end && end < today && end.slice(0, 7) > best) best = end.slice(0, 7);
  if (!best || (e.start_date && (e.end_date || e.start_date) >= today)) return null;
  return { when: when.trim(), last: `${MON[Number(best.slice(5)) - 1]} ${best.slice(0, 4)}` };
}

// Name of an announced edition: "TTOX" + next "Winter edition 5 to 6 Dec 2026" gives "TTOX Winter edition".
export function announcedName(e) { const m = /^([A-Z][a-z]+ edition)\b/.exec(e.next || ''); return m ? `${e.name} ${m[1]}` : e.name; }
