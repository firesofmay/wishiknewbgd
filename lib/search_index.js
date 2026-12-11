// Builds the public search index served at /search-index.json and used by the /search page.
// Only text that is already visible on a public page goes in: names, short descriptions, tags, cities, venues,
// guide text and static page text. Nothing from drafts, pending or hidden entries, contact fields, links or images.
// Phone numbers, email addresses and money amounts are stripped as a safety net.
import { SEC, SECTION_LIST, entryUrl, isListedEvent, todayIST } from './model.js';
import { CAFES, isOpenCafe, cafeUrl, catLabel, cityOf, blurbOf, publicNote } from './community.js';
import { publishedGuides, getGuide, headingId } from './guides.js';

// [label, colour group]. The order here is the order of type chips on the search page.
export const TYPES = [
  ['Game', 'india'], ['Designer', 'india'], ['Artist', 'india'], ['Publisher', 'india'], ['Maker', 'india'], ['Shop', 'india'],
  ['Event', 'meet'], ['Group', 'meet'], ['Creator', 'meet'], ['Cafe', 'meet'],
  ['World publisher', 'world'], ['World designer', 'world'],
  ['Guide', 'start'], ['Page', 'start'], ['Section', 'start'],
];
const T = Object.fromEntries(TYPES.map(([l], i) => [l, i]));
const SEC_TYPE = { games: 'Game', designers: 'Designer', artists: 'Artist', india_orgs: 'Publisher', manufacturers: 'Maker', stores: 'Shop', events: 'Event', communities: 'Group', creators: 'Creator', global_publishers: 'World publisher', global_designers: 'World designer' };

const PHONE = /\+?\d[\d\s().-]{7,}\d/g;
const MONEY = /(\u20B9|\bRs\.?\s?\d|\bINR\b|\bUSD\b|\bEUR\b|\bGBP\b|[$\u20AC\u00A3]\s?\d|\d\s?(rupees|lakhs?|crores?)\b|\b(lakhs?|crores?)\b)/i;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+/g;
// Plain, single-line, safe text. Drops any sentence that holds a phone number or a money amount.
export function clean(s, max) {
  let t = String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s*[\u2013\u2014]\s*/g, ', ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, ' ').trim();
  t = t.replace(EMAIL, ' ').replace(/\b(https?:\/\/|www\.)\S+/gi, ' ').replace(/\s+/g, ' ').trim();
  const bad = (x) => MONEY.test(x) || (x.match(PHONE) || []).some((p) => p.replace(/\D/g, '').length >= 9);
  if (bad(t)) t = (t.match(/[^.!?]+[.!?]*\s*/g) || [t]).filter((x) => !bad(x)).join('').trim();
  if (max && t.length > max) { const cut = t.slice(0, max), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(' ')); t = (i > max * 0.6 ? cut.slice(0, i) : cut).replace(/[ ,;:]+$/, ''); }
  return t;
}
const list = (a) => (Array.isArray(a) ? a : a ? [a] : []).map((x) => clean(x, 80)).filter(Boolean);
const join = (a, sep) => a.filter(Boolean).join(sep || ' ');

// Per section: what the entry is "about" (meta line), what else should find it (tags) and its description (body).
function fieldsFor(key, e) {
  switch (key) {
    case 'games': return { meta: join([list(e.designers).join(', '), clean(e.publisher, 80), e.year ? String(e.year) : ''], ' · '), tags: join([...list(e.tags), clean(e.style, 60), clean(e.availability, 40), clean(e.players, 20)], ' '), body: e.blurb };
    case 'designers': return { meta: join([clean(e.city, 60), clean(e.role, 120)], ' · '), tags: list(e.games).join(' '), body: '' };
    case 'artists': return { meta: join([clean(e.city, 60), clean(e.role, 120)], ' · '), tags: list(e.games).join(' '), body: e.blurb };
    case 'events': return { meta: join([clean(e.city, 60), clean(e.when || e.next, 100)], ' · '), tags: join([clean(e.kind, 60), clean(e.venue, 100), clean(e.region, 40), ...list(e.tags)], ' '), body: e.blurb };
    case 'communities': return { meta: join([clean(e.kind, 60), clean(e.city, 60)], ' · '), tags: list(e.tags).join(' '), body: join([e.blurb, e.join]) };
    case 'creators': return { meta: join([clean(e.who, 80), clean(e.region, 40)], ' · '), tags: list(e.type).join(' '), body: join([e.blurb, e.frequency ? `Posts ${e.frequency}.` : '']) };
    case 'global_publishers': case 'global_designers': return { meta: clean(e.where, 80), tags: '', body: e.known };
    default: return { meta: join([clean(e.kind, 60), clean(e.city, 60)], ' · '), tags: list(e.tags).join(' '), body: e.blurb };
  }
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');

// Strip a guide's markdown to plain text, section by section (## and ### headings). Code blocks are left out.
function guideSections(g) {
  const md = g.body.replace(/\r\n/g, '\n').replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, ' ');
  const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`_]/g, '').replace(/^[-*] |^\d+\. /gm, '').replace(/^#+ .*$/gm, ' ');
  const out = []; let cur = null;
  for (const line of md.split('\n')) {
    const m = /^(#{2,3}) (.+)$/.exec(line);
    if (m) { cur = { title: m[2].replace(/[*`]/g, '').trim(), text: '' }; out.push(cur); } else if (cur) cur.text += line + '\n';
  }
  return out.map((s) => ({ title: s.title, text: plain(s.text) }));
}

// extraPages: [{ label: 'Page' | 'Section', name, url, meta, body }] built by the renderer, which knows the page text.
export function buildSearchIndex(d, extraPages) {
  const docs = [], seen = new Map(), today = todayIST();
  const push = (type, name, url, meta, tags, body, max) => docs.push([T[type], clean(name, 120), url, clean(meta, 140), clean(tags, 160), clean(body, max || 700)]);
  for (const key of SECTION_LIST.map((r) => r[0])) {
    for (const e of d[key] || []) {
      if (key === 'events' && !isListedEvent(e, today)) continue;
      const f = fieldsFor(key, e), k = norm(e.name), prev = seen.get(k);
      if (prev) {
        // Same name in two sections (e.g. a publisher that is also a printer): one result, the other listing's words merged in.
        prev[4] = clean(`${prev[4]} ${f.tags}`, 160);
        if (f.body && !prev[5].includes(clean(f.body, 80))) prev[5] = clean(`${prev[5]} ${f.body}`, 700);
        continue;
      }
      push(SEC_TYPE[key], e.name, entryUrl(key, e), f.meta, f.tags, f.body);
      seen.set(k, docs[docs.length - 1]);
    }
  }
  // Board game cafes: not closed, public note and description only (no address, phone or hours).
  for (const c of CAFES) {
    if (!isOpenCafe(c) || seen.has(norm(c.name))) continue;
    push('Cafe', c.name, cafeUrl(c), join([catLabel(c.category), cityOf(c), c.state !== cityOf(c) ? c.state : ''], ' · '), join([c.category, c.city, c.state]), join([blurbOf(c), publicNote(c)]));
  }
  // Guides: the guide itself, then one result per heading so a topic opens the right part of the page.
  for (const gm of publishedGuides()) {
    const g = getGuide(gm.slug);
    if (!g) continue;
    push('Guide', g.title, g.url, 'Guide', g.short || '', g.summary);
    for (const s of guideSections(g)) if (s.text.trim().length > 40) push('Guide', s.title, `${g.url}#${headingId(s.title)}`, `${g.short || 'Guide'} guide`, '', s.text, 1200);
  }
  for (const p of extraPages || []) push(p.label, p.name, p.url, p.meta || '', '', p.body, 1500);
  return { v: 1, ty: TYPES, d: docs };
}
