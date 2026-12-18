// v0.4 pages, rebuilt from the design handoff (Main, Games, Game, Events, MobileHome, MobileMenu).
import { E, ic, icoTile, initialsTile, coverClass, cover, pills, ext, host, checked, editBtn, layout, crumbs, crumbLd, pageHead, menuSheet, entryThumb, entryVisual } from './ui.js';
import { isPerson, absImageUrl, imageAlt, defaultSize, defaultImageKind } from './image.js';
import { ASSET_V } from './assetv.js';
import { SITE, COMPARE_URL, SEC, BY_PATH, DYE, GROUP_NAME, GROUP_PATH, entryUrl, todayIST, pastEditions, announcedName, schedule, tileDay, tileMonth, longDate, counts, eventRegion, checkedLabel, firstSentence, initials, MONTHS, MON, occurrences, addDaysISO, EVENT_KEEP_DAYS, eventRecentlyPast, isListedEvent } from './model.js';
// Last day of an occurrence, and the last day it should still be listed (7 days later). Pages are cached at the edge, so js/site.js also hides rows after that keep-until date.
const occEnd = (o) => (o.status === 'expected' ? `${o.ym}-31` : o.end);
const occHideAfter = (o) => addDaysISO(occEnd(o), EVENT_KEEP_DAYS);
const endAttrs = (o) => `data-end="${occEnd(o)}" data-hide-after="${occHideAfter(o)}"`;
import { SHAPES, LABELS, fieldToText } from './fields.js';
import { SHEET_URL } from './sheet.js';
import { cafesPage, cafePage, communityPage, cafeBlockForEntry, CAFES } from './community.js';
import { WHATS_NEW } from './whats_new.js';
import { publishedGuides, getGuide, renderGuideHtml } from './guides.js';
import { buildSearchIndex, TYPES } from './search_index.js';
import * as SS from '../js/search.js';
import { cfg } from './site_config.js';

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const byName = (list, name) => list.find((x) => norm(x.name) === norm(name));
function findOrg(d, pub) {
  if (!pub) return null;
  const n = norm(pub);
  return d.india_orgs.find((o) => norm(o.name) === n) || d.india_orgs.find((o) => n.startsWith(norm(o.name)) || norm(o.name).startsWith(n.split(' with ')[0]));
}
const personLink = (d, name) => { const p = byName(d.designers, name); return p ? `<a href="${entryUrl('designers', p)}">${E(name)}</a>` : E(name); };
const orgLink = (d, name) => { const o = findOrg(d, name); return o ? `<a href="${entryUrl('india_orgs', o)}">${E(name)}</a>` : E(name); };
const gameIdx = (d, g) => d.games.indexOf(g);
const year = () => Number(todayIST().slice(0, 4));
const isPublisher = (o) => (o.tags || []).includes('publisher');
const AVAIL_LABEL = {
  'in playtesting': 'In playtesting',
  'in development': 'In development',
  'festival showcase': 'Festival showcase',
};
const availabilityKey = (e) => String(e?.availability || '').toLowerCase();
const availabilityLabel = (e) => AVAIL_LABEL[availabilityKey(e)] || '';
const isInPlaytesting = (e) => availabilityKey(e) === 'in playtesting';
const hideBuyPrompts = (e) => Boolean(availabilityLabel(e));
// Per-entry flag in the data: hide_price_compare hides the price compare links for that entry only.
const hidePriceCompare = (e) => hideBuyPrompts(e) || e?.hide_price_compare === true;

// ---------- shared bits ----------
function dateTile(o, small) {
  const ab = eventRegion(o.e) === 'Abroad';
  const day = tileDay(o);
  return `<span class="dt" aria-hidden="true"><span class="m${ab ? ' abroad' : ''}">${tileMonth(o)}</span><span class="d${day.length > 5 ? ' small' : ''}">${E(day)}</span></span>`;
}
const evName = (o) => {
  if (o.status !== 'expected') return announcedName(o.e);
  const mm = new RegExp(`${MONTHS[Number(o.ym.slice(5, 7)) - 1]} \\((\\w+)\\)`).exec(o.e.when || ''); // "June (Summer)" in the event's own "when" text
  return mm ? `${o.e.name} ${mm[1]} edition` : o.e.name;
};
// The venue belongs to the announced edition only.
const whereOcc = (o) => whereLine(o.status === 'expected' ? { ...o.e, venue: '' } : o.e);
const statusPill = (o) => (o.status === 'announced' ? `<span class="status ok">${ic('check')}Dates announced</span>` : o.status === 'past' ? `<span class="status was">Past</span>` : `<span class="status exp">Expected</span>`);
const whereLine = (e) => `<span class="where">${ic('pin')}${E([e.venue, e.city].filter(Boolean).join(', '))}</span>`;
const srDate = (o) => `<span class="vh">${E(longDate(o))}. </span>`;

function gameCard(d, g) {
  const i = gameIdx(d, g);
  const by = (g.designers || []).map((n) => personLink(d, n)).join(', ');
  const tags = g.tags || [];
  const status = availabilityLabel(g);
  const statusKey = availabilityKey(g);
  const filterTags = status && !tags.includes(statusKey) ? [...tags, statusKey] : tags;
  const price = hidePriceCompare(g) ? '' : `<a class="lnk" href="${COMPARE_URL}" target="_blank" rel="noopener noreferrer" aria-label="Compare prices for ${E(g.name)} (opens in a new tab)">Compare prices ${ic('arrow')}</a>`;
  return `<article class="card gcard" id="${E(g._slug)}" data-tags="${E(filterTags.join('|'))}" data-pub="${E(g.publisher || '')}" data-year="${g.year || 0}" data-name="${E(g.name)}" data-i="${i}" data-search="${E([g.name, g.publisher, ...(g.designers || []), ...tags, status].join(' ').toLowerCase())}">
<div class="cv">${cover(g, i)}</div>
<div class="bd"><p class="soft meta">${[g.year, g.publisher].filter(Boolean).map(E).join(' &middot; ')}</p>
<h3><a href="${entryUrl('games', g)}">${E(g.name)}</a></h3>${status ? `<span class="status exp">${E(status)}</span>` : ''}${by ? `<p class="by">by ${by}</p>` : ''}${pills(tags)}
<div class="ft"><span class="glinks">${price}${g.website ? ext(g.website, 'Website') : ''}${g.bgg ? ext(g.bgg, 'BGG') : ''}</span>${editBtn(g)}</div></div></article>`;
}

function metaLine(section, e) {
  switch (section) {
    case 'designers': case 'artists': return [e.city, e.role].filter(Boolean).join(' · ');
    case 'india_orgs': case 'stores': case 'communities': case 'manufacturers': return [e.kind, e.city].filter(Boolean).join(' · ');
    case 'global_publishers': case 'global_designers': return e.where || '';
    case 'creators': return [(e.type || []).join(', '), e.who].filter(Boolean).join(' · ');
    case 'events': return [e.kind, e.city].filter(Boolean).join(' · ');
    default: return '';
  }
}
function blurbOf(section, e) {
  if (section === 'global_publishers' || section === 'global_designers') return e.known ? `Known for ${e.known}.` : '';
  if (section === 'designers') return e.games && e.games.length ? `Games: ${e.games.join(', ')}.` : '';
  if (section === 'artists') return e.blurb || (e.games && e.games.length ? `Art for ${e.games.join(', ')}.` : '');
  return e.blurb || '';
}
function entryCard(section, e, extraHtml = '') {
  const s = SEC[section];
  const tile = entryThumb(section, e, 48);
  const tags = section === 'creators' ? [] : (e.tags || []);
  return `<article class="card ecard" id="${E(e._slug)}" data-tags="${E([...(e.tags || []), ...(e.type || []), e.kind || ''].join('|').toLowerCase())}" data-search="${E([e.name, e.city, e.where, e.kind, e.who, ...(e.tags || []), ...(e.type || []), ...(e.games || [])].filter(Boolean).join(' ').toLowerCase())}">${tile}
<div class="bd"><h3><a href="${entryUrl(section, e)}">${E(e.name)}</a></h3><p class="soft meta">${E(metaLine(section, e))}</p>${blurbOf(section, e) ? `<p class="bl">${E(blurbOf(section, e))}</p>` : ''}${extraHtml}${pills(tags)}
<div class="ft">${e.url ? ext(e.url, host(e.url) || 'Website') : (e.links && e.links[0] ? ext(e.links[0][1], e.links[0][0]) : '<span></span>')}${editBtn(e)}</div></div></article>`;
}

function startSteps(d, c) {
  const L = (section, name, label) => { const e = byName(d[section], name); return e ? `<li><a href="${entryUrl(section, e)}">${ic('arrow')}${E(label || name)}</a></li>` : ''; };
  const steps = [
    ['Play and study', 'Learn why games work before you make one.', [L('creators', 'Ludology'), L('creators', 'Board Game Design Lab'), L('creators', 'Watch It Played')], ['creators', `${c.creators} creators`]],
    ['Make a prototype', 'Print cheap, change often, keep it ugly.', [L('india_orgs', 'Printo'), L('india_orgs', 'Flio by DotFig'), L('india_orgs', 'Hextasy')], ['india_orgs', `${d.india_orgs.filter((o) => (o.tags || []).includes('maker')).length} makers`, '/publishers-and-makers?f=maker']],
    ['Playtest with strangers', 'Friends are kind. Strangers are useful.', [L('communities', 'The PlayLab', 'The PlayLab, Pune'), L('events', 'GAMX', 'GAMX, Bengaluru'), L('communities', 'Break My Game')], ['communities', `${c.communities} groups`]],
    ['Pitch a publisher', 'Find who licenses games like yours.', [L('india_orgs', 'Mozaic Games'), L('india_orgs', 'Chakravyooh Games'), `<li><a href="/world-publishers">${ic('arrow')}World publishers</a></li>`], ['global_publishers', `${d.india_orgs.filter(isPublisher).length + c.global_publishers} publishers`, '/world-publishers']],
    ['Publish or crowdfund', 'See how Indian designers took games to market.', [L('games', 'SHASN'), L('games', 'Tycoon: India 1981'), L('communities', 'IBGDC (India Board Game Designers Collective)', 'IBGDC agreement template')], ['games', `${c.games} games`]],
  ];
  return steps.map(([h, p, links, [sec, label, href]], i) => `<article class="card step"><div class="sh"><span class="num serif" aria-hidden="true">${i + 1}</span><h3><span class="vh">Step ${i + 1}: </span>${E(h)}</h3></div><p class="soft">${E(p)}</p><ul>${links.join('')}</ul><a class="foot2" href="${href || `/${SEC[sec].path}`}">${icoTile(SEC[sec].group, SEC[sec].icon, 20)}${E(label)}</a></article>`).join('');
}

// ---------- home ----------

function guidesHomeSection() {
  const list = publishedGuides();
  if (!list.length) return '';
  const items = list.map((g) => `<li><a href="${E(g.url)}"><span><b>${E(g.title)}</b><small>${E(g.summary)}</small></span></a></li>`).join('');
  return `<section class="stack" style="gap:24px;padding-top:24px" aria-labelledby="h-guides"><div class="sechead"><div class="stack" style="gap:8px"><p class="kicker">Guides</p><h2 class="serif" id="h-guides">Short, practical write-ups for board game designers</h2></div><a class="lnk" href="/guides">See all guides ${ic('arrow')}</a></div>
<ul class="guide-index home-guides">${items}</ul></section>`;
}

function home(d, c) {
  const today = todayIST();
  const { dated } = schedule(d.events, today);
  const ann = dated.filter((o) => o.status === 'announced');
  const up = (ann.length >= 3 ? ann.slice(0, 3) : [...ann, ...dated.filter((o) => o.status !== 'announced')].slice(0, 3)).sort((a, b) => a.sort.localeCompare(b.sort));
  const spot = d.games.find((g) => g.spotlight) || d.games[0];
  const y = year();
  const added = d.games.filter((g) => g.year === y);
  const tile = (g, label, rows) => `<div class="tile t-${g}"><h2 class="tl">${label}</h2>${rows.map(([u, l, n]) => `<a href="${u}"><span>${E(l)}</span><span class="n">${n ?? ''}</span></a>`).join('')}</div>`;
  const rowsOf = (keys, labels = {}) => keys.map((k) => [`/${SEC[k].path}`, labels[k] || SEC[k].short, c[k]]);
  const addedLine = (e) => (e.publisher ? `${firstSentence(e.blurb)}. ${e.publisher}` : firstSentence(e.blurb));
  const addedOther = d.communities.filter((e) => new RegExp(`started in \\w+ ${y}`).test(e.blurb || ''));
  const addedRows = [...added.slice(0, 4).map((g) => ['games', g]), ...addedOther.slice(0, 1).map((e) => ['communities', e])];
  const body = `<section class="hero2"><div class="hero">
<p class="kicker"><span class="only-d">A map of board game design, starting from India</span><span class="only-m">Starting from India</span></p>
<h1 class="serif">Everything I wish I knew when I started designing board games.</h1>
<p class="soft lede">Who makes games in India, where to playtest, who publishes, where to buy, and the people worth learning from. Public information only, checked by hand.</p>
<form class="bigsearch" action="/search" role="search"><label for="hq" class="vh">Search the map</label><div class="sbox">${ic('search')}<input id="hq" name="q" type="search" placeholder="Try SHASN, Pune, playtest, printer" data-mph="Search ${c.total} entries"/></div><button class="btn" type="submit">Search</button></form>
<div class="popular"><span class="soft">Popular:</span><a class="chip" href="/search?q=pune">Playtest in Pune</a><a class="chip" href="/world-publishers">Publishers taking pitches</a><a class="chip" href="/where-to-buy">Buy Indian games</a></div></div>
<div class="mapwrap"><nav class="chaupar" aria-label="Sections"><div class="e"></div>${tile('start', 'Start here', [['/start-here', 'The designer path'], ['/guides', 'Guides'], ['/start-here#glossary', 'Glossary'], ['/start-here#faq', 'FAQ']])}<div class="e"></div>
${tile('world', 'World', rowsOf(['global_publishers', 'global_designers']))}<div class="tile t-centre"><span class="serif big">${c.total}</span><span class="cap">entries</span></div>${tile('india', 'India', rowsOf(['games', 'designers', 'artists', 'india_orgs', 'manufacturers', 'stores'], { india_orgs: 'Publishers, makers', manufacturers: 'Make your game' }))}
<div class="e"></div>${tile('meet', 'Meet people', [...rowsOf(['events', 'communities']), ['/community/cafes', 'Cafes', c.cafes], ...rowsOf(['creators'])])}<div class="e"></div></nav>
</div></section>

<section class="stack" style="gap:24px;padding-top:24px" aria-labelledby="h-start"><div class="sechead"><div class="stack" style="gap:8px"><p class="kicker">Start here</p><h2 class="serif" id="h-start">From idea to published game in five moves</h2></div><a class="lnk" href="/start-here">Read the full guide ${ic('arrow')}</a></div>
<div class="steps homesteps">${startSteps(d, c)}</div></section>

${guidesHomeSection()}

<section class="pair">
<div class="card cardpad upc"><div class="sechead" style="align-items:center"><h2 class="serif" id="h-up">Coming up</h2><a class="btn ghost sm" href="/events.ics">${ic('calendar-add')}Add to my calendar</a></div>
<div>${up.map((o) => `<a class="evrow" href="${entryUrl('events', o.e)}" ${endAttrs(o)}>${dateTile(o)}<span class="evmain">${srDate(o)}<b>${E(evName(o))}</b>${whereOcc(o)}</span><span class="evtags v"><span class="pill">${E(o.e.kind)}</span>${statusPill(o)}</span></a>`).join('')}</div>
<a class="lnk" href="/events" style="margin-top:12px">All ${c.events} events ${ic('arrow')}</a></div>
<div class="card spot"><div class="cv">${cover(spot, gameIdx(d, spot), '', { eager: true })}</div><div class="in"><p class="kicker">Indian game spotlight</p><h2 class="serif">${E(spot.name)}</h2>
<p style="font-size:15px">by ${(spot.designers || []).map((n) => personLink(d, n)).join(', ')} &middot; ${orgLink(d, spot.publisher)} &middot; ${E(spot.year)}</p><p class="soft" style="font-size:16px;line-height:1.5">${E(spot.blurb)}</p>${pills(spot.tags)}
<div class="links"><a class="lnk" href="${entryUrl('games', spot)}">See the game ${ic('arrow')}</a>${hidePriceCompare(spot) ? '' : `<a class="lnk" href="${COMPARE_URL}" target="_blank" rel="noopener noreferrer">Compare prices ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`}</div></div></div>
</section>

<section class="browse only-m" aria-labelledby="h-browse"><h2 class="serif" id="h-browse">Browse the map</h2>${[['games', 'Indian games'], ['designers', 'Indian designers'], ['india_orgs', 'Publishers and makers'], ['manufacturers', 'Make your game'], ['stores', 'Where to buy'], ['events', 'Events'], ['communities', 'Groups'], ['cafes', 'Board game cafes'], ['creators', 'Creators and media'], ['global_publishers', 'World publishers'], ['global_designers', 'World designers']].map(([k, l]) => (k === 'cafes' ? `<a href="/community/cafes">${icoTile('meet', 'cafe', 32)}<span class="t">${l}</span><span class="soft n">${c.cafes}</span></a>` : `<a href="/${SEC[k].path}">${icoTile(SEC[k].group, SEC[k].icon, 32)}<span class="t">${l}</span><span class="soft n">${c[k]}</span></a>`)).join('')}</section>

<section class="pair top">
<div class="stack" style="gap:6px"><p class="kicker">New on the map</p><h2 class="serif" style="font-size:28px;margin-bottom:8px">Added in ${y}</h2>
${addedRows.map(([sec, e]) => `<a class="addrow" href="${entryUrl(sec, e)}">${icoTile(SEC[sec].group, SEC[sec].icon, 34)}<span class="t"><b>${E(e.name)}</b><span class="soft">${E(addedLine(e))}</span></span></a>`).join('')}
<a class="lnk" href="/changes" style="margin-top:12px">See everything that changed ${ic('arrow')}</a></div>
<div class="card news" id="newsletter"><div class="in"><p class="kicker">The newsletter</p><h2 class="serif" id="h-news">A short email when the map changes.</h2>
<p class="nl">New games, event dates and publishers taking pitches. No spam, unsubscribe any time.</p>
<form id="subscribe" novalidate><label for="em" class="vh">Email</label><input id="em" name="email" type="email" autocomplete="email" placeholder="you@example.com" required/><div class="hp" aria-hidden="true"><label>Leave this empty<input id="em-website" name="website" tabindex="-1" autocomplete="off"/></label></div><button class="join" type="submit" id="em-send">Join</button></form>
<p class="form-err" id="em-err" role="alert" hidden style="color:#F6E6BF"></p><p class="msg" id="em-ok" role="status" hidden>You are on the list. Thank you.</p></div><div class="strip pat-indigo-dark" aria-hidden="true"></div></div>
</section>`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Wish I Knew: Board Game Design', url: SITE + '/', potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/search?q={search_term_string}` }, 'query-input': 'required name=search_term_string' } },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Coming up', itemListElement: up.map((o, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + entryUrl('events', o.e), name: o.e.name })) }];
  return layout({ path: '/', title: 'Wish I Knew: Board Game Design, a map starting from India', desc: `A free map of board game design starting from India: ${c.games} Indian games, ${c.designers} designers, ${c.events} events, publishers, makers, groups and shops. Checked by hand.`, body, c, og: 'home', jsonld: ld, ogTitle: 'Everything I wish I knew when I started designing board games' });
}

// ---------- listing pages ----------
const LEDES = {
  games: 'Published, crowdfunded or on preorder, games still in playtesting or in development, and festival showcases. Each published game links to its designer, publisher and a price check across Indian stores.',
  designers: 'People with at least one game you can buy, back or print.',
  artists: 'Illustrators, artists and graphic designers for board games, including people available for hire. Published credits are listed where we have them.',
  india_orgs: 'A publisher pays for, makes and sells a game, usually paying the designer a royalty. Makers print cards, boxes and parts for prototypes. Shops are on Where to buy.',
  manufacturers: 'Who can print cards, boards, boxes and pouches once your game is ready. MOQ means minimum order quantity: the fewest copies they will make in one run. Ask for samples before you order. Source: community sheet maintained by IBGDC. Online tools for digital prototypes, remote playtests, play aids and rulebook tools are listed too, marked Online.',
  stores: 'Compare prices first, then buy from the store. Shops that sell Indian games are marked.',
  events: 'Where Indian designers show prototypes, meet publishers and play new games. Announced dates are marked; expected ones follow past editions, so check the link before you book.',
  communities: 'Places to find playtesters (people who play your unfinished game and tell you what is wrong with it), ask questions and meet other designers. Public groups have links. Invite-only chats are named without links.',
  creators: 'Podcasts, YouTubers and newsletters. Reviewers help you learn what players like. The design shows teach how games are made.',
  global_publishers: 'Publishers whose games you will see on most shelves. Many accept submissions; check each site for its current rules.',
  global_designers: 'Designers whose games are worth studying, with a few of their best known titles.',
};
// Make your game also lists online tools (digital prototyping, print on demand). They are not in the IBGDC sheet, so no sheet contact line.
const isOnlineTool = (e) => e.city === 'Online';
const CHIPS = {
  india_orgs: [['publisher', 'Publishers'], ['maker', 'Printing and parts'], ['cafe', 'Cafes and platforms']],
  stores: [['indian', 'Sells Indian games'], ['cafe', 'Store and cafe']],
  communities: null, creators: null,
};
function chipSet(section, list) {
  let chips = CHIPS[section];
  if (section === 'communities' || section === 'creators') {
    const cnt = {};
    for (const e of list) for (const t of [...(e.tags || []), ...(e.type || [])]) cnt[t.toLowerCase()] = (cnt[t.toLowerCase()] || 0) + 1;
    chips = Object.entries(cnt).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([t]) => [t, t[0].toUpperCase() + t.slice(1)]);
  }
  if (!chips) return '';
  return `<div class="chips" role="group" aria-label="Filter">${[['', `All ${list.length}`], ...chips].map(([v, l], i) => `<button type="button" class="chip" data-f="${E(v)}" aria-pressed="${i === 0}">${E(l)}</button>`).join('')}</div>`;
}
const fsearch = (label, ph) => `<div class="fsearch">${ic('search')}<label for="fs" class="vh">${E(label)}</label><input id="fs" type="search" placeholder="${E(ph)}"/></div>`;

function listPage(section, d, c) {
  const s = SEC[section], list = d[section];
  const items = [['/', 'Home'], [`/${GROUP_PATH[s.group]}`, GROUP_NAME[s.group]], [`/${s.path}`, s.short]];
  let main;
  if (section === 'games') main = gamesMain(d);
  else {
    let pre = '';
    if (section === 'manufacturers') pre = `<article class="card feature" style="--dye:${DYE.india}"><div class="stack" style="gap:8px"><p class="kicker">Source: community sheet maintained by IBGDC</p><h2 class="serif">Full list with contact details in the IBGDC community sheet</h2><p>This page is a summary of a Google Sheet maintained by the IBGDC community, where designers list the printers and manufacturers they have used, with contacts, minimum orders and honest reviews. For contact details and the full reviews, open the sheet.</p></div><a class="btn" href="${SHEET_URL}" target="_blank" rel="noopener noreferrer">Open the IBGDC sheet ${ic('external')}<span class="vh"> (opens in a new tab)</span></a></article>`;
    const extra = (e) => {
      if (section === 'manufacturers') return `${e.moq ? `<p style="font-size:14px"><b>Minimum order:</b> ${E(e.moq)}</p>` : ''}${isOnlineTool(e) ? '' : `<p style="font-size:14px"><a href="${SHEET_URL}" target="_blank" rel="noopener noreferrer">Contact via the IBGDC sheet<span class="vh"> (opens in a new tab)</span></a></p>`}`;
      if (section === 'events') { const pe = pastEditions(e, todayIST()); return pe ? `<p style="font-size:14px">${pe.when ? `<b>When:</b> ${E(pe.when)} &middot; ` : ''}<b>Next:</b> TBA &middot; Last held ${E(pe.last)}</p>` : `<p style="font-size:14px"><b>When:</b> ${E(e.when)}${e.next ? ` &middot; <b>Next:</b> ${E(e.next)}` : ''}</p>`; }
      if (section === 'communities' && e.join) return `<p style="font-size:14px"><b>How to join:</b> ${E(e.join)}</p>`;
      return '';
    };
    main = `${pre}<div class="results" style="flex:1 1 100%"><div class="toolbar">${fsearch(`Search ${s.title}`, 'Search by name, city or tag')}</div>${chipSet(section, list)}
<h2 class="vh">${E(s.title)}</h2>${list.length ? '' : `<p class="soft">No entries yet. <a href="/submit?type=${section === 'artists' ? 'artist' : 'other'}">Suggest one</a>.</p>`}<div class="grid3" id="items">${list.map((e) => entryCard(section, e, extra(e))).join('')}</div>${list.length ? '<p class="empty soft" hidden>Nothing matches. Try fewer words, or <a href="/submit">suggest an entry</a>.</p>' : ''}</div>`;
  }
  const countLine = `${list.length} ${section === 'games' ? 'games' : 'entries'} &middot; each checked by hand &middot; <a href="/submit?type=${({ games: 'game', designers: 'designer', artists: 'artist', india_orgs: 'publisher', stores: 'store', events: 'event', communities: 'group', creators: 'follow' })[section] || 'other'}">Suggest ${section === 'games' ? 'a game' : 'an entry'}</a>`;
  const body = `<div class="inner">${crumbs(items)}${pageHead(s.group, s.icon, E(s.title), E(LEDES[section]), countLine)}${main}</div>`;
  const ld = [crumbLd(items), { '@context': 'https://schema.org', '@type': 'ItemList', name: s.title, numberOfItems: list.length, itemListElement: list.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + entryUrl(section, e), name: e.name })) }];
  return layout({ path: `/${s.path}`, title: s.title, desc: `${s.title}: ${list.length} entries on Wish I Knew. ${LEDES[section]}`.slice(0, 300), body, c, cur: s.group, og: s.path, jsonld: ld });
}

function gamesMain(d) {
  const games = d.games;
  const TYPES = [['card game', 'Card game'], ['family', 'Family'], ['party', 'Party'], ['strategy', 'Strategy'], ['heavy', 'Heavy'], ['two-player', 'Two-player']];
  const REL = [['crowdfunded', 'Crowdfunded'], ['print and play', 'Print and play'], ['in playtesting', 'In playtesting'], ['in development', 'In development'], ['festival showcase', 'Festival showcase']];
  const n = (t) => games.filter((g) => (g.tags || []).includes(t) || availabilityKey(g) === t).length;
  const cb = (name, [v, l]) => (n(v) ? `<label class="cb"><input type="checkbox" name="${name}" value="${E(v)}"/><span style="flex:1">${E(l)}</span><span class="cnt">${n(v)}</span></label>` : '');
  const pubCounts = {};
  for (const g of games) if (g.publisher) pubCounts[g.publisher] = (pubCounts[g.publisher] || 0) + 1;
  const pubs = Object.keys(pubCounts).sort((a, b) => a.localeCompare(b));
  const pubsByCount = Object.keys(pubCounts).sort((a, b) => pubCounts[b] - pubCounts[a] || a.localeCompare(b));
  const y = year();
  const pbRadios = pubsByCount.map((p, i) => `<label class="cb"${i >= 5 ? ' hidden data-pb-extra' : ''}><input type="radio" name="pb-opt" value="${E(p)}"/><span style="flex:1">${E(p)}</span><span class="cnt">${pubCounts[p]}</span></label>`).join('');
  return `<div class="listing" id="games"><aside class="card filters" id="filters" aria-labelledby="h-filters">
<div class="filters-head"><span class="grab only-filt-m" aria-hidden="true"></span><h2 id="h-filters">Filters</h2><button type="button" class="lnk" data-clear>Clear</button><button type="button" class="iconbtn only-filt-m" data-close-filters aria-label="Close filters">${ic('close')}</button></div>
<details class="fgroup" open><summary>Type ${ic('chevron')}</summary><div class="fbody">${TYPES.map((t) => cb('type', t)).join('')}</div></details>
<details class="fgroup" open><summary>Release and status ${ic('chevron')}</summary><div class="fbody">${REL.map((t) => cb('rel', t)).join('')}</div></details>
<details class="fgroup" open><summary>Publisher ${ic('chevron')}</summary><div class="fbody"><label for="pb" class="flabel pb-select-label">Publisher</label><select id="pb"><option value="">All publishers</option>${pubs.map((p) => `<option>${E(p)}</option>`).join('')}</select>
<div class="pb-list" id="pb-list"><label class="cb"><input type="radio" name="pb-opt" value="" checked/><span style="flex:1">All publishers</span></label>${pbRadios}${pubsByCount.length > 5 ? `<button type="button" class="lnk" id="pb-more">Show all ${pubsByCount.length - 5} publishers</button>` : ''}</div></div></details>
</aside>
<div class="filt-backdrop" id="filt-backdrop" hidden></div>
<div class="results"><div class="toolbar">${fsearch('Search games', 'Search games, designers, publishers')}<button type="button" class="btn ghost filt-toggle" id="filt-toggle" aria-expanded="false" aria-controls="filters">${ic('filter')}Filters</button><label for="so" class="soft" style="font-size:14px">Sort</label><select id="so"><option value="i">Featured</option><option value="new" selected>Newest first</option><option value="az">A to Z</option><option value="pub">Publisher</option></select></div>
<div class="active-filters" id="active-filters" hidden></div>
<div class="chips" role="group" aria-label="Show"><button type="button" class="chip" data-f="" aria-pressed="true">All ${games.length}</button><button type="button" class="chip" data-f="new" aria-pressed="false">New in ${y}</button></div>
<p class="vh" role="status" id="gcount"></p>
<h2 class="vh">Games</h2><div class="grid3" id="items">${games.map((g, i) => [g, i]).sort((a, b) => (b[0].year || 0) - (a[0].year || 0) || a[1] - b[1]).map(([g]) => gameCard(d, g)).join('')}</div><p class="empty soft" hidden>No games match. Clear a filter or <a href="/submit?type=game">suggest a game</a>.</p>
<button type="button" class="btn ghost more" id="more" hidden>Show more games</button></div></div>`;
}

// ---------- entry pages ----------
function facts(section, e, d) {
  const rows = [];
  const R = (k, v) => { if (v !== '' && v != null) rows.push([k, v]); };
  if (section === 'games') {
    const org = findOrg(d, e.publisher);
    R('Year', E(e.year || ''));
    R('Publisher', e.publisher ? `${orgLink(d, e.publisher)}${org && org.city ? `, ${E(org.city)}` : ''}` : '');
    R('Style', E(e.style || firstSentence(e.blurb)));
    const rel = (e.tags || []).filter((t) => t === 'crowdfunded' || t === 'print and play');
    // Per-entry field in the data: release_label overrides the Release row text for that entry only.
    R('Release', (typeof e.release_label === 'string' && e.release_label.trim()) ? E(e.release_label.trim()) : availabilityLabel(e) || (rel.length ? E(rel.map((t) => t[0].toUpperCase() + t.slice(1)).join(', ')) : 'Published'));
    R('Players', e.players ? E(e.players) : '');
    R('Play time', e.play_time ? E(e.play_time) : '');
    R('Weight', e.weight ? E(e.weight) : '');
  } else if (section === 'events') {
    const occ = occurrences(e, todayIST());
    const live = occ.filter((o) => o.status === 'announced');
    const ended = occ.filter((o) => o.status === 'past');
    const exp = occ.filter((o) => o.status === 'expected');
    const pe = occ.length ? null : pastEditions(e, todayIST());
    if (pe) { R('Next', 'TBA'); R('Last held', E(pe.last)); R('Usually', E(pe.when)); } else if (ended[0] && !live[0]) {
      R('Last held', E(longDate(ended[0])));
      if (exp[0]) R('Next', E(longDate(exp[0])));
      R('Usually', E(e.when));
    } else {
      R('Next', occ.length ? E(longDate(occ[0])) : E(e.when));
      R('Usually', E(e.when));
      if (e.next) R('Announced', E(e.next));
    }
    R('Where', E([e.venue, e.city].filter(Boolean).join(', ')));
    R('Region', E(eventRegion(e)));
    R('Kind', E(e.kind));
  } else if (section === 'designers') {
    R('Based in', E(e.city)); R('Role', E(e.role));
    R('Games on the map', String(d.games.filter((g) => (g.designers || []).includes(e.name)).length || (e.games || []).length));
  } else if (section === 'artists') {
    R('Based in', E(e.city)); R('Role', E(e.role));
    if (e.contact) R('Contact', E(e.contact));
  } else if (section === 'india_orgs') {
    R('Kind', E(e.kind)); R('Based in', E(e.city));
    if (isPublisher(e)) R('Accepting pitches', e.accepts_pitches ? E(e.accepts_pitches) : '');
    const gs = d.games.filter((g) => findOrg(d, g.publisher) === e).length; if (gs) R('Games on the map', String(gs));
  } else if (section === 'global_publishers') {
    R('Based in', E(e.where)); R('Known for', E(e.known)); R('Accepting pitches', e.accepts_pitches ? E(e.accepts_pitches) : '');
  } else if (section === 'global_designers') {
    R('Based in', E(e.where)); R('Known for', E(e.known));
  } else if (section === 'creators') {
    R('Type', E((e.type || []).join(', '))); R('Who', E(e.who)); R('Region', E(e.region));
    if ((e.type || []).includes('Newsletter')) R('How often', e.frequency ? E(e.frequency) : '');
  } else if (section === 'manufacturers') {
    R('Kind', E(e.kind)); R('City', E(e.city)); R('Minimum order', E(e.moq)); if (!isOnlineTool(e)) R('Contact', `<a href="${SHEET_URL}" target="_blank" rel="noopener noreferrer">IBGDC community sheet<span class="vh"> (opens in a new tab)</span></a>`);
  } else {
    R('Kind', E(e.kind)); R('Based in', E(e.city)); if (e.join) R('How to join', E(e.join));
  }
  R('Last checked', e.last_checked ? E(checkedLabel(e.last_checked)) : '');
  return `<dl class="card facts">${rows.map(([k, v]) => `<div><dt>${E(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

function miniCard(d, g) {
  return `<a href="${entryUrl('games', g)}" class="card mini"><span class="cv">${cover(g, gameIdx(d, g))}</span><span class="t"><b>${E(g.name)}</b><span class="soft">${E([g.year, g.publisher].filter(Boolean).join(' · '))}</span></span></a>`;
}
function relatedPerson(d, name) {
  const p = byName(d.designers, name);
  if (!p) return '';
  const n = d.games.filter((g) => (g.designers || []).includes(p.name)).length;
  return `<div class="card rcard">${entryThumb('designers', p, 56)}<div class="stack" style="gap:6px"><p class="kicker">Designer</p><h2><a href="${entryUrl('designers', p)}">${E(p.name)}</a></h2><p class="soft">${E([p.city, p.role, `${n} game${n === 1 ? '' : 's'} on the map`].filter(Boolean).join(' · '))}</p><a class="lnk" href="${entryUrl('designers', p)}">See profile ${ic('arrow')}</a></div></div>`;
}
function relatedArtist(d, name) {
  const p = byName(d.artists, name);
  if (!p) return '';
  const n = d.games.filter((g) => (p.games || []).some((x) => norm(x) === norm(g.name))).length;
  return `<div class="card rcard">${entryThumb('artists', p, 56)}<div class="stack" style="gap:6px"><p class="kicker">Artist</p><h2><a href="${entryUrl('artists', p)}">${E(p.name)}</a></h2><p class="soft">${E([p.city, p.role, n ? `${n} game${n === 1 ? '' : 's'} on the map` : ''].filter(Boolean).join(' · '))}</p><a class="lnk" href="${entryUrl('artists', p)}">See profile ${ic('arrow')}</a></div></div>`;
}
function relatedOrg(d, o) {
  if (!o) return '';
  return `<div class="card rcard">${entryThumb('india_orgs', o, 56)}<div class="stack" style="gap:6px"><p class="kicker">Publisher</p><h2><a href="${entryUrl('india_orgs', o)}">${E(o.name)}</a></h2><p class="soft">${E([o.city, o.kind].filter(Boolean).join(' · '))}${o.accepts_pitches ? ` &middot; Accepting pitches: ${E(o.accepts_pitches)}` : ''}</p><a class="lnk" href="${entryUrl('india_orgs', o)}">See publisher ${ic('arrow')}</a></div></div>`;
}

function entryPage(section, e, d, c) {
  const s = SEC[section];
  const items = [['/', 'Home'], [`/${s.path}`, s.title.startsWith('Board games') ? 'Indian games' : s.title.split(':')[0]], [entryUrl(section, e), e.name]];
  const gi = gameIdx(d, e);
  const visual = entryVisual(section, e, gi);
  let by = '';
  if (section === 'games') {
    const pubBit = e.publisher ? ((isInPlaytesting(e) || availabilityKey(e) === 'in development') ? `from ${orgLink(d, e.publisher)}` : `published by ${orgLink(d, e.publisher)}`) : '';
    const designers = (e.designers || []).map((n) => personLink(d, n)).join(', ');
    by = (designers || pubBit) ? `<p>${designers ? `by ${designers}` : ''}${designers && pubBit ? ' &middot; ' : ''}${pubBit}</p>` : '';
  }
  else if (metaLine(section, e)) by = `<p>${E(metaLine(section, e))}</p>`;
  const blurb = section === 'designers' ? '' : blurbOf(section, e);
  const tagChips = [...(e.tags || []), ...(e.type || [])];
  const acts = [];
  if (section === 'games') {
    if (!hidePriceCompare(e)) acts.push(`<a class="btn" href="${COMPARE_URL}" target="_blank" rel="noopener noreferrer">Compare prices in India ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
    const o = findOrg(d, e.publisher); if (o) acts.push(`<a class="btn ghost" href="${entryUrl('india_orgs', o)}">Publisher page ${ic('arrow')}</a>`);
    if (e.website) acts.push(`<a class="btn ghost" href="${E(e.website)}" target="_blank" rel="noopener noreferrer">Official website ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
    if (e.bgg) acts.push(`<a class="btn ghost" href="${E(e.bgg)}" target="_blank" rel="noopener noreferrer">BoardGameGeek ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
    const sameUrl = (a, b) => a && b && String(a).replace(/\/$/, '') === String(b).replace(/\/$/, '');
    if (e.url && !sameUrl(e.url, e.website) && !sameUrl(e.url, e.bgg)) acts.push(`<a class="btn ghost" href="${E(e.url)}" target="_blank" rel="noopener noreferrer">${/boardgamegeek/.test(e.url) ? 'BoardGameGeek' : /kickstarter\.com/.test(e.url) ? 'Kickstarter' : 'Official page'} ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
  } else {
    const occ = section === 'events' ? occurrences(e, todayIST()) : [];
    if (occ[0] && occ[0].status === 'announced') acts.push(`<a class="btn" href="/events.ics?e=${E(e._slug)}">${ic('calendar-add')}Add to my calendar</a>`);
    if (e.url) acts.push(`<a class="btn${acts.length ? ' ghost' : ''}" href="${E(e.url)}" target="_blank" rel="noopener noreferrer">${E(section === 'stores' ? 'Visit the store' : 'Website')} ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
    for (const [l, u] of e.links || []) acts.push(`<a class="btn ghost" href="${E(u)}" target="_blank" rel="noopener noreferrer">${E(l)} ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>`);
  }
  const srcs = (e.sources && e.sources.length ? e.sources : [e.url, ...(e.links || []).map((x) => x[1])].filter(Boolean).map(host).concat(section === 'manufacturers' ? ['community sheet maintained by IBGDC'] : [])).filter(Boolean);
  let related = '', more = '';
  if (section === 'games') {
    related = [...(e.designers || []).map((n) => relatedPerson(d, n)), ...d.artists.filter((a) => (a.games || []).some((n) => norm(n) === norm(e.name))).map((a) => relatedArtist(d, a.name)), relatedOrg(d, findOrg(d, e.publisher))].filter(Boolean).join('');
    const first = (e.designers || [])[0];
    const others = d.games.filter((g) => g !== e && first && (g.designers || []).includes(first));
    if (others.length) more = `<section class="stack" style="gap:18px" aria-labelledby="h-more"><div class="sechead"><h2 class="serif" id="h-more" style="font-size:28px">More by ${E(first)}</h2>${byName(d.designers, first) ? `<a class="lnk" href="${entryUrl('designers', byName(d.designers, first))}">All ${others.length + 1} games ${ic('arrow')}</a>` : ''}</div><div class="minis">${others.slice(0, 6).map((g) => miniCard(d, g)).join('')}</div></section>`;
  } else if (section === 'designers') {
    related = relatedArtist(d, e.name);
    const gs = d.games.filter((g) => (g.designers || []).includes(e.name));
    const listed = (e.games || []).filter((n) => !gs.some((g) => norm(g.name) === norm(n)));
    if (gs.length || listed.length) more = `<section class="stack" style="gap:18px" aria-labelledby="h-more"><h2 class="serif" id="h-more" style="font-size:28px">Games by ${E(e.name)}</h2>${gs.length ? `<div class="minis">${gs.map((g) => miniCard(d, g)).join('')}</div>` : ''}${listed.length ? `<p class="soft">Also: ${E(listed.join(', '))}</p>` : ''}</section>`;
  } else if (section === 'artists') {
    related = relatedPerson(d, e.name);
    const gs = d.games.filter((g) => (e.games || []).some((n) => norm(n) === norm(g.name)));
    const listed = (e.games || []).filter((n) => !gs.some((g) => norm(g.name) === norm(n)));
    if (gs.length || listed.length) more = `<section class="stack" style="gap:18px" aria-labelledby="h-more"><h2 class="serif" id="h-more" style="font-size:28px">Art by ${E(e.name)}</h2>${gs.length ? `<div class="minis">${gs.map((g) => miniCard(d, g)).join('')}</div>` : ''}${listed.length ? `<p class="soft">${gs.length ? 'Also: ' : ''}${E(listed.join(', '))}</p>` : ''}</section>`;
  } else if (section === 'india_orgs') {
    const gs = d.games.filter((g) => findOrg(d, g.publisher) === e);
    if (gs.length) more = `<section class="stack" style="gap:18px" aria-labelledby="h-more"><h2 class="serif" id="h-more" style="font-size:28px">Games published by ${E(e.name)}</h2><div class="minis">${gs.map((g) => miniCard(d, g)).join('')}</div></section>`;
  } else {
    const same = d[section].filter((x) => x !== e && (x.city || x.where) && (x.city || x.where) === (e.city || e.where) && (section !== 'events' || isListedEvent(x, todayIST()))).slice(0, 3);
    if (same.length) more = `<section class="stack" style="gap:18px" aria-labelledby="h-more"><h2 class="serif" id="h-more" style="font-size:28px">More in ${E(e.city || e.where)}</h2><div class="grid3">${same.map((x) => entryCard(section, x)).join('')}</div></section>`;
  }
  const claim = (isPerson(section) || ['india_orgs', 'stores', 'communities', 'creators', 'events', 'manufacturers', 'global_publishers'].includes(section))
    ? `<div class="claim"><b>Is this you or your organisation?</b><p class="soft" style="font-size:14px">Claim this entry to correct it, add a public photo or logo, or say whether you take pitches. It goes live after a quick check.</p><a class="lnk" href="/edit?id=${e._id}&amp;claim=1" rel="nofollow">Claim this entry ${ic('arrow')}</a></div>` : '';
  const body = `<div class="inner" style="gap:40px">${crumbs(items)}
<article class="entry">${visual}<div class="info"><div class="kick">${icoTile(s.group, s.icon, 28)}<span class="kicker">${E(section === 'india_orgs' || section === 'manufacturers' || section === 'stores' || section === 'communities' || section === 'events' ? (e.kind || s.kicker) : s.kicker)}</span>${checked(e)}</div>
<h1 class="serif">${E(e.name)}</h1>${section === 'games' && availabilityLabel(e) ? `<span class="status exp">${E(availabilityLabel(e))}</span>` : section === 'events' && eventRecentlyPast(e, todayIST()) ? '<span class="status was">Past</span>' : ''}${by}${blurb ? `<p class="blurb">${E(blurb)}</p>` : ''}
${tagChips.length ? `<div class="pills" style="gap:6px">${tagChips.map((t) => `<a class="chip" href="/search?q=${encodeURIComponent(t)}">${E(t)}</a>`).join('')}</div>` : ''}
${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}
${facts(section, e, d)}
<div class="share"><button type="button" class="lnk" data-share data-title="${E(e.name)}" style="background:none;border:0;cursor:pointer;color:#22427A;font:inherit;font-weight:600;font-size:15px">${ic('share')}Share</button><a class="lnk" href="/edit?id=${e._id}" rel="nofollow">${ic('edit')}Suggest an edit</a>${srcs.length ? `<span class="soft">Sources: ${E([...new Set(srcs)].join(', '))}</span>` : ''}</div>
${claim}</div></article>
${related ? `<section class="related" aria-label="Related">${related}</section>` : ''}${cafeBlockForEntry(section, e)}${more}</div>`;
  // Recurring events share a name, so the date keeps each page's title and description unique.
  let when = '';
  if (section === 'events' && d.events.some((x) => x !== e && x.name === e.name)) {
    const o = occurrences(e, todayIST())[0];
    if (o && /^\d{4}-\d{2}-\d{2}$/.test(o.start || '')) when = `${Number(o.start.slice(8, 10))} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(o.start.slice(5, 7)) - 1]} ${o.start.slice(0, 4)}`;
  }
  let desc = `${e.name}${when ? ` on ${when}` : ''}: ${blurb || metaLine(section, e) || s.kicker}`;
  if (desc.length < 80) desc = desc.replace(/[.\s]+$/, '') + `. Listed on Wish I Knew, a hand-checked map of board game design in India, with public links and a last-checked date.`;
  const ogImg = absImageUrl(e.image_url);
  const ogSize = ogImg ? defaultSize(e, section) : null;
  return layout({ path: entryUrl(section, e), title: `${e.name}, ${s.kicker.toLowerCase()}${when ? `, ${when}` : ''}`, desc, body, c, cur: s.group, og: s.path, ogType: 'article', ogTitle: `${e.name} | ${s.title}`, ogImage: ogImg || undefined, ogWidth: ogSize ? ogSize.w : undefined, ogHeight: ogSize ? ogSize.h : undefined, ogAlt: ogImg ? imageAlt(e, section) : undefined, jsonld: [crumbLd(items), entryLd(section, e, d)] });
}

function entryLd(section, e, d) {
  const url = SITE + entryUrl(section, e);
  const base = { '@context': 'https://schema.org', url, name: e.name };
  const img = absImageUrl(e.image_url);
  if (img) {
    base.image = img;
    const k = e.image_kind || defaultImageKind(section);
    if (k === 'logo' || k === 'icon') base.logo = img;
  }
  const same = [...new Set([e.url, e.website, e.bgg, ...(e.links || []).map((x) => x[1])].filter(Boolean))];
  if (section === 'games') return { ...base, '@type': 'Game', description: e.blurb, datePublished: (e.year && !hideBuyPrompts(e)) ? String(e.year) : undefined, author: (e.designers || []).map((n) => ({ '@type': 'Person', name: n })), publisher: e.publisher ? { '@type': 'Organization', name: e.publisher } : undefined, keywords: (e.tags || []).join(', '), sameAs: same };
  if (isPerson(section)) return { ...base, '@type': 'Person', jobTitle: e.role || (section === 'artists' ? 'Board game artist' : 'Board game designer'), homeLocation: e.city || e.where, sameAs: same };
  if (section === 'events') {
    const o = occurrences(e, todayIST())[0];
    if (o && (o.status === 'announced' || o.status === 'past')) return { ...base, '@type': 'Event', description: e.blurb, startDate: o.start, endDate: o.end, eventStatus: o.status === 'past' ? 'https://schema.org/EventCompleted' : 'https://schema.org/EventScheduled', eventAttendanceMode: eventRegion(e) === 'Online' ? 'https://schema.org/OnlineEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: e.venue || e.city, address: e.city }, sameAs: same };
    return { ...base, '@type': 'EventSeries', description: e.blurb, sameAs: same };
  }
  if (section === 'stores') return { ...base, '@type': 'Store', description: e.blurb, sameAs: same };
  return { ...base, '@type': 'Organization', description: e.blurb || e.known, address: e.city || e.where, sameAs: same };
}

// ---------- events page ----------
function events(d, c) {
  const today = todayIST();
  const { dated, recurring } = schedule(d.events, today);
  const [ty, tm] = today.split('-').map(Number);
  const near = (o) => { const ym = (o.status === 'expected' ? o.ym : o.start).slice(0, 7); const [y, m] = ym.split('-').map(Number); return (y - ty) * 12 + (m - tm) <= 3; };
  const groups = [];
  for (const o of dated) {
    const ym = (o.status === 'expected' ? o.ym : o.start).slice(0, 7);
    const key = near(o) ? `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}` : `Later in ${ym.slice(0, 4)}, based on past editions`;
    let g = groups.find((x) => x.key === key); if (!g) groups.push(g = { key, list: [] }); g.list.push(o);
  }
  const CATS = [['convention', 'Conventions'], ['designers', 'For designers'], ['playtest', 'Playtesting'], ['contest', 'Contests'], ['workshop', 'Workshops'], ['tournament', 'Tournaments']];
  const attrs = (e) => `data-region="${E(eventRegion(e))}" data-tags="${E((e.tags || []).join('|'))}"`;
  const card = (o) => `<a class="evcard" href="${entryUrl('events', o.e)}" ${attrs(o.e)} ${endAttrs(o)}>${dateTile(o)}<span class="evmain">${srDate(o)}<b>${E(evName(o))}</b>${whereOcc(o)}</span><span class="evtags">${eventRegion(o.e) === 'Abroad' ? '<span class="pill abroad">Abroad</span>' : eventRegion(o.e) === 'Online' ? '<span class="pill">Online</span>' : ''}<span class="pill">${E(o.e.kind)}</span>${statusPill(o)}</span></a>`;
  const list = groups.map((g) => { const later = g.key.startsWith('Later'); return `<section${later ? ' data-later' : ''}><h2 class="serif">${E(g.key)}</h2>${g.list.map((o, i) => (later && i >= 5 ? card(o).replace('<a class="evcard"', '<a class="evcard" data-extra') : card(o))).join('')}${later && g.list.length > 5 ? `<button type="button" class="lnk" data-showmore style="background:none;border:0;cursor:pointer;color:#22427A;font:inherit;font-weight:600;font-size:15px;align-self:flex-start">Show ${g.list.length - 5} more expected events ${ic('arrow')}</button>` : ''}</section>`; }).join('') + `<p class="empty soft" hidden>No events match these filters.</p>`;
  // calendar view: one small month per month in the next 12
  const months = [];
  for (let k = 0; k < 12; k++) { const m = ((tm - 1 + k) % 12) + 1, y = ty + Math.floor((tm - 1 + k) / 12); months.push([y, m]); }
  // Calendar view: announced and expected events in their month; months with nothing are left out.
  const calView = `<div class="months">${months.map(([y, m]) => { const ym = `${y}-${String(m).padStart(2, '0')}`; const os = dated.filter((o) => (o.status === 'expected' ? o.ym : o.start).startsWith(ym)); return os.length ? `<div class="card"><h3 class="serif">${MONTHS[m - 1]} ${y}</h3><ul>${os.map((o) => `<li ${attrs(o.e)} ${endAttrs(o)}><a href="${entryUrl('events', o.e)}">${E(evName(o))}</a> <span class="soft">${E(o.status === 'expected' ? o.label : tileDay(o))}</span>${o.status === 'expected' ? ' <span class="status exp">Expected</span>' : o.status === 'past' ? ' <span class="status was">Past</span>' : ''}</li>`).join('')}</ul></div>` : ''; }).join('')}</div>`;
  const cities = {};
  const listedEvents = d.events.filter((e) => isListedEvent(e, today));
  for (const e of listedEvents) { const k = eventRegion(e) === 'Online' ? 'Online' : (e.city || 'Elsewhere'); (cities[k] = cities[k] || []).push(e); }
  const mapView = `<p class="soft" style="font-size:14px">Events grouped by city. Online events are listed together.</p>${Object.keys(cities).sort((a, b) => cities[b].length - cities[a].length || a.localeCompare(b)).map((k) => `<section class="citygroup"><h2 class="serif" style="font-size:22px">${ic('pin')}${E(k)} <span class="soft" style="font-size:15px;font-family:Mukta,sans-serif">${cities[k].length}</span></h2><div class="grid3">${cities[k].map((e) => entryCard('events', e)).join('')}</div></section>`).join('')}`;
  // mini calendar for the current month; js can page through months using the data below
  const ann = d.events.filter((e) => e.start_date && (e.end_date || e.start_date) >= today).map((e) => [e.start_date, e.end_date || e.start_date]);
  const firstAnn = ann.map((r) => r[0]).sort()[0];
  const [cy, cm] = firstAnn ? firstAnn.split('-').map(Number) : [ty, tm];
  const legend = (y, m) => dated.filter((o) => o.status === 'announced' && o.start.startsWith(`${y}-${String(m).padStart(2, '0')}`)).map((o) => `<li><span class="sw" aria-hidden="true"></span>${E(evName(o))}</li>`).join('');
  const mini = miniCal(cy, cm, ann, today) + `<ul class="legend">${legend(cy, cm)}</ul>`;
  const annNames = dated.filter((o) => o.status === 'announced').map((o) => [o.start, o.end, evName(o)]);
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/meet-people', 'Meet people'], ['/events', 'Events']])}
<div class="pagehead">${icoTile('meet', 'events', 56)}<div class="stack" style="gap:10px;flex:1 1 480px"><h1 class="serif">Events and conventions</h1><p class="soft lede">${E(LEDES.events)}</p><p class="soft" style="font-size:13px">${listedEvents.length} events &middot; <a href="/submit?type=event">Add your event</a></p></div><a class="btn" href="/events.ics">${ic('calendar-add')}Subscribe to calendar</a></div>
<div class="card evfilter" id="evfilter"><div role="group" aria-label="View" class="seg"><button type="button" data-view="list" aria-pressed="true">${ic('list')}List</button><button type="button" data-view="cal" aria-pressed="false">${ic('calendar-add')}Calendar</button><button type="button" data-view="map" aria-pressed="false">${ic('map')}By city</button></div><span class="vr" aria-hidden="true"></span>
<div class="chips" role="group" aria-label="Where">${['Everywhere', 'In India', 'Online', 'Abroad'].map((l, i) => `<button type="button" class="chip" data-region="${['', 'India', 'Online', 'Abroad'][i]}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div><span class="vr" aria-hidden="true"></span>
<div class="chips" role="group" aria-label="Kind">${CATS.map(([v, l]) => `<button type="button" class="chip" data-cat="${v}" aria-pressed="false">${l}</button>`).join('')}</div></div>
<div class="evlayout"><div class="evlist"><div data-pane="list" class="evlist">${list}</div><div data-pane="cal" hidden>${calView}</div><div data-pane="map" class="stack" style="gap:22px" hidden>${mapView}</div></div>
<aside class="evside" aria-label="Calendar and recurring events"><div class="card cal" id="minical" data-ann='${E(JSON.stringify(annNames))}' data-today="${today}" data-start="${cy}-${String(cm).padStart(2, '0')}">${mini}</div>
<div class="card reclist"><h2>Recurring, no fixed date</h2>${recurring.map((e) => { const pe = pastEditions(e, today); return `<a href="${entryUrl('events', e)}"><b>${E(e.name)}</b><span class="soft">${pe ? `Next: TBA &middot; Last held ${E(pe.last)}` : E(e.when)} &middot; ${E(e.city)}</span></a>`; }).join('')}</div>
<div class="dashed"><b style="font-size:15px">Running an event?</b><p class="soft" style="font-size:14px">Send the dates and a public link. It goes live after a quick check.</p><a class="lnk" href="/submit?type=event">Add your event ${ic('arrow')}</a></div></aside></div></div>`;
  const ld = [crumbLd([['/', 'Home'], ['/meet-people', 'Meet people'], ['/events', 'Events']]), ...dated.filter((o) => o.status === 'announced').map((o) => entryLd('events', o.e, d))];
  return layout({ path: '/events', title: 'Events and conventions for board game designers', desc: `Board game events, conventions and playtest days in India, online and abroad, sorted by date. ${dated.filter((o) => o.status === 'announced').length} with announced dates.`, body, c, cur: 'meet', og: 'events', jsonld: ld });
}
export function miniCal(y, m, ann, today) {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(); const lead = (first + 6) % 7; const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const on = (dd) => { const s = `${y}-${String(m).padStart(2, '0')}-${String(dd).padStart(2, '0')}`; return ann.some(([a, b]) => s >= a && s <= b); };
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<span></span>');
  for (let dd = 1; dd <= days; dd++) { const s = `${y}-${String(m).padStart(2, '0')}-${String(dd).padStart(2, '0')}`; cells.push(`<span class="c${on(dd) ? ' on' : ''}${s === today ? ' td' : ''}"${on(dd) ? ' title="Event day"' : ''}>${dd}</span>`); }
  return `<div class="top"><h2 aria-live="polite">${MONTHS[m - 1]} ${y}</h2><button type="button" class="nb" data-cal="-1" aria-label="Previous month"><span style="display:block;transform:rotate(90deg)">${ic('chevron')}</span></button><button type="button" class="nb" data-cal="1" aria-label="Next month"><span style="display:block;transform:rotate(-90deg)">${ic('chevron')}</span></button></div>
<div class="calgrid">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => `<span class="h" aria-hidden="true">${x}</span>`).join('')}${cells.join('')}</div>`;
}

// ---------- hubs, start here, about, changes, search ----------
const HUB_TEXT = { india: 'Games, designers, artists, publishers, printers and shops in India.', meet: 'Events, groups, cafes and creators: where to meet people and learn from them.', world: 'World publishers and designers worth studying.' };
function hub(g, d, c) {
  const keys = Object.keys(SEC).filter((k) => SEC[k].group === g);
  const body = `<div class="inner">${crumbs([['/', 'Home'], [`/${GROUP_PATH[g]}`, GROUP_NAME[g]]])}${pageHead(g, SEC[keys[0]].icon, E(GROUP_NAME[g]), E(HUB_TEXT[g]), `${keys.reduce((a, k) => a + c[k], 0) + (g === 'meet' ? c.cafes : 0)} entries`)}
<div class="grid3">${keys.map((k) => `<article class="card ecard">${icoTile(g, SEC[k].icon, 48)}<div class="bd"><h2 style="font-size:19px;font-weight:600"><a href="/${SEC[k].path}" style="color:#1D1A17">${E(SEC[k].title)}</a></h2><p class="soft meta">${c[k]} entries</p><p class="bl">${E(LEDES[k])}</p></div></article>`).join('')}${g === 'meet' ? `<article class="card ecard">${icoTile(g, 'cafe', 48)}<div class="bd"><h2 style="font-size:19px;font-weight:600"><a href="/community/cafes" style="color:#1D1A17">Board game cafes in India</a></h2><p class="soft meta">${c.cafes} cafes</p><p class="bl">Places to play, learn new games and meet people, with a map and directions.</p></div></article>` : ''}</div></div>`;
  return layout({ path: `/${GROUP_PATH[g]}`, title: GROUP_NAME[g], desc: `${GROUP_NAME[g]}: ${HUB_TEXT[g]}`, body, c, cur: g, og: 'home', jsonld: [crumbLd([['/', 'Home'], [`/${GROUP_PATH[g]}`, GROUP_NAME[g]]])] });
}

const GLOSSARY = [
  ['Prototype', 'An early, home-made version of a game, made to be played and changed.'],
  ['Playtest', 'A session where people play your unfinished game so you can see what works and what does not.'],
  ['Publisher', 'A company that pays for, makes and sells a game, usually paying the designer a royalty.'],
  ['Royalty', 'A share of each sale paid to the designer by the publisher.'],
  ['Pitch', 'A short presentation of your game to a publisher, often with a sell sheet and a video.'],
  ['MOQ', 'Minimum order quantity: the fewest copies a manufacturer will make in one run.'],
  ['Crowdfunding', 'Raising money from backers before the game is made, on a site such as Kickstarter or Gamefound.'],
  ['Print and play', 'A game you download and print at home.'],
  ['BGG', 'BoardGameGeek, the main board game database, with entries, forums and ratings.'],
];
const FAQ = [
  ['How are entries chosen?', 'Entries are public and checked by hand: games you can buy, back or print, people with a published game, and events, groups and shops with a public page. See About for more.'],
  ['How do I add or fix something?', 'Press Suggest an entry, or press Edit on any entry. Every change goes live after a quick review.'],
  ['What does "Expected" mean on an event?', 'The date is not announced yet. It follows past editions, so check the event link before you plan.'],
];
function startHere(d, c) {
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/start-here', 'Start here']])}${pageHead('start', 'start', 'Start here: the designer path', 'Five moves from idea to published game, each with places on the map to help. Then a short glossary and answers to common questions.', '')}
<h2 class="vh">Five moves</h2><div class="steps">${startSteps(d, c)}</div>
<section class="prose" id="glossary" aria-labelledby="h-gl"><h2 class="serif" id="h-gl">Glossary</h2><dl class="glossary">${GLOSSARY.map(([t, x]) => `<dt>${E(t)}</dt><dd>${E(x)}</dd>`).join('')}</dl></section>
<section class="prose" id="faq" aria-labelledby="h-faq"><h2 class="serif" id="h-faq">FAQ</h2>${FAQ.map(([q, a]) => `<h3>${E(q)}</h3><p>${E(a)}</p>`).join('')}</section></div>`;
  const ld = [crumbLd([['/', 'Home'], ['/start-here', 'Start here']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  return layout({ path: '/start-here', title: 'Start here: the board game designer path', desc: 'Five moves from idea to published board game, with groups, makers, publishers and events in India that help at each step. Plus a glossary and FAQ.', body, c, cur: 'start', og: 'start-here', jsonld: ld });
}

function privacy(c) {
  const clarity = Boolean(cfg('CLARITY_PROJECT_ID'));
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/privacy', 'Privacy']])}${pageHead('start', 'start', 'Privacy', '', '')}
<div class="prose"><p>This site has no accounts, no ads and no pop ups. We look at how it is used so we can make it better. This page lists everything we collect.</p>
<h2 class="serif">Visit counts</h2><p>We use Vercel Web Analytics to count page views and to see which pages, countries, browsers and devices people use, and Vercel Speed Insights to measure how fast pages load. Neither uses cookies, and neither follows you from site to site.</p>
${clarity ? `<h2 class="serif">Session recordings</h2><p>We use Microsoft Clarity to record how people use the site: clicks, taps, scrolling and mouse movement, shown as session recordings and heatmaps. We only use them to spot confusing pages and fix them. Clarity may set cookies to group your visits. Text typed into email boxes and text areas is masked, and recording is switched off on the review queue and the edit pages. Microsoft's own <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">privacy statement</a> covers the data Clarity collects.</p>` : ''}
<h2 class="serif">Search</h2><p>When you search, we save the words you typed, how many results there were, which result you opened, and the time. We do not save your IP address, your browser details or a cookie with it, so a search cannot be traced back to you. Searches that look like an email address, a phone number or a web link are thrown away, and the rest are deleted after 180 days. We use this to find out what people look for that is not on the map yet. Please do not type personal details into search.</p>
<h2 class="serif">Forms and the newsletter</h2><p>If you suggest an entry, edit one or join the newsletter, we keep what you send, including your email if you give one, so we can review it or send the update. Your email is never shown on the site. To stop spam we also keep a scrambled copy of your network address next to the form, which cannot be turned back into the address. To have your details removed, write to us.</p>
<h2 class="serif">What we do not do</h2><p>We show no ads. We do not sell your data, and we do not share it for advertising.</p>
<h2 class="serif">Open source</h2><p>The site code is open source under the MIT license on <a href="https://github.com/firesofmay/wishiknewbgd" target="_blank" rel="noopener noreferrer">GitHub<span class="vh"> (opens in a new tab)</span></a>. How releases and upkeep work is written down in <a href="https://github.com/firesofmay/wishiknewbgd/blob/main/docs/RELEASING.md" target="_blank" rel="noopener noreferrer">Releasing<span class="vh"> (opens in a new tab)</span></a> and <a href="https://github.com/firesofmay/wishiknewbgd/blob/main/docs/MAINTENANCE.md" target="_blank" rel="noopener noreferrer">Maintenance<span class="vh"> (opens in a new tab)</span></a>. Copies and forks of the site on other domains do not load the analytics, recordings or search log.</p>
<h2 class="serif">Questions</h2><p>Write to wishiknewbgd [at] gmail [dot] com. Last updated 12 December 2026.</p>
</div></div>`;
  return layout({ path: '/privacy', title: 'Privacy', desc: 'What this site collects: cookieless visit counts, ' + (clarity ? 'session recordings to improve the site, ' : '') + 'anonymous search logs and the forms you send. No ads, and we never sell your data.', body, c, og: 'home', jsonld: [crumbLd([['/', 'Home'], ['/privacy', 'Privacy']])] });
}
function about(d, c) {
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/about', 'About']])}${pageHead('start', 'start', 'About and how entries are chosen', '', '')}
<div class="prose"><p>Wish I Knew is a starting map of the board game design world, written from India by Mayank Jain. It collects the things a new designer looks for: events, playtest groups, Indian games and designers, publishers, printers, shops, and the world publishers and designers worth studying.</p>
<h2 class="serif">How entries are chosen</h2><ul><li>Public information only. No phone numbers, home addresses or private contact names.</li><li>Games are ones you can buy, back or print. Designers have at least one such game.</li><li>Events, groups and shops have a public page. Invite-only chats are named without links.</li><li>Every entry shows when it was last checked. Approved edits update that date.</li></ul>
<h2 class="serif">Corrections and claims</h2><p>Press Edit on any entry to fix it, or Claim this entry if it is about you or your organisation. Changes go live after a quick review.</p>
<h2 class="serif">Sources and credits</h2><p>The printers and manufacturers list is a summary of the community sheet maintained by IBGDC. Facts on each entry come from the public pages linked from it.</p>
</div></div>`;
  return layout({ path: '/about', title: 'About and how entries are chosen', desc: 'How Wish I Knew chooses entries: public information only, checked by hand, with a last-checked date on every entry.', body, c, og: 'home', jsonld: [crumbLd([['/', 'Home'], ['/about', 'About']])] });
}

function changes(d, c, extra) {
  const rows = (extra || []).map((r) => {
    const s = SEC[r.section]; const when = new Date(r.reviewed_at).toISOString().slice(0, 10);
    const link = s && r.slug ? `<a href="/${s.path}/${E(r.slug)}">${E(r.name)}</a>` : E(r.name);
    return `<li>${s ? icoTile(s.group, s.icon, 34) : ''}<div>${link}<p>${E(r.kind === 'edit' ? 'Updated' : 'Added')} &middot; ${E(s ? s.title : r.section)} &middot; ${E(when)}</p></div></li>`;
  }).join('');
  const sheet = d.manufacturers.length ? `<li>${icoTile('india', 'makers', 34)}<div><a href="/make-your-game">Make your game: ${d.manufacturers.length} manufacturers and printers</a><p>Added from the community sheet maintained by IBGDC</p></div></li>` : '';
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/changes', 'What changed']])}${pageHead('start', 'check', 'What changed', 'New entries and approved edits, newest first.', '')}
<section class="card cardpad"><ul class="added">${rows}${sheet}<li>${icoTile('start', 'start', 34)}<div><b>The map was compiled</b><p>November 2026, from public sources</p></div></li></ul></section></div>`;
  return layout({ path: '/changes', title: 'What changed', desc: 'New entries and approved edits on Wish I Knew, newest first.', body, c, og: 'home' });
}

// Weekly round-up from lib/whats_new.js (file data, newest first). Parts are strings or [label, path].
function whatsNew(c) {
  const part = (x) => (Array.isArray(x) ? `<a href="${E(x[1])}">${E(x[0])}</a>` : E(x));
  const weeks = WHATS_NEW.map((w) => `<section class="prose" aria-labelledby="w-${E(w.date)}"><h2 class="serif" id="w-${E(w.date)}">${E(w.title)}</h2>${w.covers ? `<p class="soft">${E(w.covers)}</p>` : ''}
${w.groups.map(([h, items]) => `<h3>${E(h)}</h3><ul>${items.map((it) => `<li>${it.map(part).join('')}</li>`).join('')}</ul>`).join('\n')}</section>`).join('\n');
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/whats-new', "What's new"]])}${pageHead('start', 'check', "What's new", 'A weekly round-up of what went live on Wish I Knew, newest first.', '')}
<div class="stack" style="gap:40px">${weeks}<p class="soft">Every approved edit, one by one: <a href="/changes">What changed</a>.</p></div></div>`;
  return layout({ path: '/whats-new', title: "What's new", desc: 'A weekly round-up of what went live on Wish I Knew: new Indian games, publishers, events, groups and site features, newest first.', body, c, og: 'home', jsonld: [crumbLd([['/', 'Home'], ['/whats-new', "What's new"]])] });
}

// Text of the static pages (About, Start here, hubs, What's new...) for the search index, taken from the rendered pages so it never drifts.
const plainText = (h) => String(h).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&middot;/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').replace(/ ([,.;:!?])/g, '$1').trim();
const SEARCH_PAGES = [['about', '/about'], ['privacy', '/privacy'], ['start-here', '/start-here'], ['india', '/india'], ['meet-people', '/meet-people'], ['world', '/world'], ['community', '/community'], ['cafes', '/community/cafes'], ['guides', '/guides'], ['whats-new', '/whats-new']];
export function staticPageDocs(d, c) {
  const out = [];
  for (const [p, url] of SEARCH_PAGES) {
    const html = renderPage(p, d, {}), main = (html || '').match(/<main[\s\S]*<\/main>/);
    if (!main) continue;
    const h1 = main[0].match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (!h1) continue;
    const title = plainText(h1[1]), rest = main[0].slice(main[0].indexOf('</h1>') + 5);
    out.push({ label: 'Page', name: title, url, meta: 'Page', body: plainText(rest) });
    const parts = p === 'cafes' ? [] : rest.split(/(?=<h2[^>]*\bid="[^"]+")/);
    for (const part of parts.slice(1)) {
      const m = part.match(/^<h2[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>([\s\S]*)$/);
      if (m) out.push({ label: 'Page', name: plainText(m[2]), url: `${url}#${m[1]}`, meta: `Page: ${title}`, body: plainText(m[3].split(/<h2[^>]*>/)[0]) });
    }
  }
  out.push({ label: 'Page', name: 'Suggest an entry', url: '/submit', meta: 'Page', body: 'Suggest a new game, designer, event, group or shop, or a correction. Public information only. Changes go live after a quick review.' });
  for (const k of Object.keys(SEC)) out.push({ label: 'Section', name: SEC[k].title, url: `/${SEC[k].path}`, meta: `Section: ${SEC[k].kicker}`, body: LEDES[k] || '' });
  return out;
}
// The page text barely changes, so build it at most once every five minutes per server instance.
let pageDocsCache = { at: 0, docs: null };
export function searchIndexFor(d, c) {
  if (!pageDocsCache.docs || Date.now() - pageDocsCache.at > 300000) pageDocsCache = { at: Date.now(), docs: staticPageDocs(d, c) };
  return buildSearchIndex(d, pageDocsCache.docs);
}

const SEARCH_MAX = 100;
function search(d, c, q, type, extra) {
  const P = SS.prepare(searchIndexFor(d, c));
  const res = q ? SS.search(P, q) : null;
  const ti = TYPES.findIndex(([l]) => l === type);
  const shown = res ? (ti > -1 ? res.hits.filter((h) => P.docs[h.i].ti === ti) : res.hits) : [];
  if (extra) { extra.found = shown.length; extra.foundType = ti > -1 ? TYPES[ti][0] : ''; }
  const href = (t) => `/search?q=${encodeURIComponent(q)}${t ? `&amp;type=${encodeURIComponent(t)}` : ''}`;
  const chips = res && res.hits.length ? `<nav class="tchips" aria-label="Filter by type"><a href="${href('')}"${ti < 0 ? ' aria-current="true"' : ''}>All <span>${res.hits.length}</span></a>${TYPES.map(([l], i) => (res.counts[i] ? `<a href="${href(l)}"${i === ti ? ' aria-current="true"' : ''}>${E(l)} <span>${res.counts[i]}</span></a>` : '')).join('')}</nav>` : '';
  const typoNote = res && res.hits.length && res.typo.some(Boolean) ? `<p class="soft">No exact match for ${res.words.filter((w, i) => res.typo[i]).map((w) => `&ldquo;${E(w)}&rdquo;`).join(', ')}, so these are close spellings.</p>` : '';
  const rows = shown.slice(0, SEARCH_MAX).map((h) => SS.rowHtml(SS.view(P, h, res))).join('');
  const more = shown.length > SEARCH_MAX ? `<p class="soft">Showing the first ${SEARCH_MAX} of ${shown.length}. Add a word to narrow it down.</p>` : '';
  const empty = q ? '<li class="soft" style="padding:8px">Nothing found. Try one word, a city, a tag or a topic, or <a href="/submit">suggest an entry</a>.</li>' : '<li class="soft" style="padding:8px">Search names, descriptions, tags, cities, guides and pages. Try Pune, card game, playtest or a designer name.</li>';
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/search', 'Search']])}<h1 class="serif" style="font-size:44px">Search the map</h1>
<form class="bigsearch" action="/search" role="search"><div class="sbox">${ic('search')}<label for="pq" class="vh">Search the map</label><input id="pq" name="q" type="search" value="${E(q)}" placeholder="Search ${c.total} entries, guides and pages"/></div><button class="btn" type="submit">Search</button></form>
${q ? `<p class="soft" role="status">${shown.length} result${shown.length === 1 ? '' : 's'} for &ldquo;${E(q)}&rdquo;${ti > -1 ? ` in ${E(TYPES[ti][0])}` : ''}</p>` : ''}${typoNote}${chips}
<ul class="sres card" style="padding:8px">${rows || empty}</ul>${more}</div>`;
  return layout({ path: '/search', title: q ? `Search: ${q}` : 'Search', desc: 'Search every entry, guide and page on the map by name, tag or any word in its description.', body, c, robots: q ? 'noindex, follow' : '', og: 'home' });
}

// ---------- forms ----------
function submit(c) {
  const opts = [['event', 'Event or convention'], ['group', 'Group or community'], ['game', 'Game by an Indian designer'], ['designer', 'Designer'], ['artist', 'Artist, illustrator or graphic designer'], ['publisher', 'Publisher or maker'], ['store', 'Store'], ['cafe', 'Board game cafe or club'], ['follow', 'Podcast, reviewer or creator'], ['other', 'Something else']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  const body = `<div class="inner">${crumbs([['/', 'Home'], ['/submit', 'Suggest an entry']])}${pageHead('start', 'edit', 'Suggest an entry', 'Know an event, group, game, designer, store or creator that belongs here? Send it in. To fix an existing entry, press Edit on its page. Public information only, please: no phone numbers or home addresses.', '')}
<form class="card form" id="suggest" novalidate>
<label for="f-type">What is it?<select name="type" id="f-type" required>${opts}</select></label>
<label for="f-name">Name<input name="name" id="f-name" required autocomplete="off" placeholder="Game, person, group or event name"/></label>
<label for="f-link">Public link<input name="link" id="f-link" type="url" placeholder="https://"/></label>
<label for="f-city">City<input name="city" id="f-city" placeholder="City, or Online"/></label>
<label for="f-notes">Details<span class="hint">Designer, publisher, year, dates, or anything else that helps.</span><textarea name="notes" id="f-notes" rows="5"></textarea></label>
<label for="f-image">Image URL (optional)<span class="hint">A public https link to official box art, a logo or a photo you have the right to share. No phone numbers or street addresses in the picture.</span><input name="image_url" id="f-image" type="url" placeholder="https://"/></label>
<label for="f-credit">Image credit (optional)<span class="hint">For example: Image from the publisher's official site.</span><input name="image_credit" id="f-credit" maxlength="200" placeholder="Image from their official site"/></label>
<label for="f-email">Your email (optional)<span class="hint">Only if you want a reply. Never shown on the site.</span><input name="email" id="f-email" type="email" autocomplete="email"/></label>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" id="f-website" tabindex="-1" autocomplete="off"/></label></div>
<button class="btn" type="submit" id="f-send" style="align-self:flex-start">Send suggestion</button>
<p class="form-err" id="f-err" role="alert" hidden></p></form>
<div class="card sent" id="f-done" hidden role="status"><h2 class="serif">Thank you. Your suggestion is in.</h2><p>It goes live once it is reviewed. <a href="/submit">Suggest another</a></p></div></div>`;
  return layout({ path: '/submit', title: 'Suggest an entry', desc: 'Suggest an event, group, game, designer, store or creator for the Wish I Knew map.', body, c, og: 'home' });
}
function edit(entry, c, claim) {
  if (!entry) return layout({ path: '/edit', title: 'Entry not found', desc: 'This entry may have been removed.', body: `<div class="inner"><h1 class="serif" style="font-size:44px">Entry not found</h1><p>It may have been removed. <a href="/">Back to the map</a>.</p></div>`, c, robots: 'noindex' });
  const s = SEC[entry.section]; const shape = SHAPES[entry.section];
  const e = { ...entry.fields, _id: entry.id, _slug: entry.slug };
  const hide = new Set(['image_kind', 'image_source_url', 'image_fallback_url', 'image_width', 'image_height', 'image_tile']);
  const inputs = Object.entries(shape).filter(([k, t]) => t !== 'b' && t !== 'c' && !hide.has(k)).map(([k, t]) => {
    const v = fieldToText(t, entry.fields[k]); const lab = LABELS[k] || k; const id = `x-${k}`;
    if (t === 'l' || t === 'k') return `<label for="${id}">${E(lab)}<textarea id="${id}" name="${k}" rows="${t === 'k' ? 3 : 4}">${E(v)}</textarea></label>`;
    const hint = k === 'image_url' ? `<span class="hint">A public https link to official box art, a logo or a photo you have the right to share. No phone numbers or street addresses in the picture.</span>` : (k === 'image_credit' ? `<span class="hint">For example: Image from the publisher's official site.</span>` : '');
    return `<label for="${id}">${E(lab)}${hint}<input id="${id}" name="${k}" value="${E(v)}"${t === 'u' ? ' type="url"' : ''}${k === 'name' ? ' required' : ''}/></label>`;
  }).join('\n');
  const back = entryUrl(entry.section, e);
  const body = `<div class="inner">${crumbs([['/', 'Home'], [`/${s.path}`, s.title], [back, e.name], ['', claim ? 'Claim' : 'Edit']])}${pageHead(s.group, 'edit', `${claim ? 'Claim' : 'Edit'} ${E(e.name)}`, claim ? 'Tell us how you are connected to this entry and fix anything that is wrong. Add a public photo or logo link only if it comes from you or your organisation. It goes live after a quick review.' : 'Fix anything that is wrong or out of date. Your edit goes live after a quick review. Public information only, please.', `<a href="${back}">Back to ${E(e.name)}</a> &middot; last checked ${E(checkedLabel(e.last_checked) || 'not yet')}`)}
<form class="card form" id="edit" data-id="${entry.id}" novalidate>
${inputs}
<label for="x-note">${claim ? 'How are you connected to this entry?' : 'What changed and why? (optional)'}<textarea id="x-note" name="_note" rows="2" placeholder="${claim ? 'For example: I am the designer; see my public page' : 'For example: new dates announced on their site'}">${claim ? 'Claim: ' : ''}</textarea></label>
<label for="x-email">Your email (optional)<span class="hint">Only if you want a reply. Never shown on the site.</span><input id="x-email" name="_email" type="email" autocomplete="email"/></label>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"/></label></div>
<button class="btn" type="submit" id="e-send" style="align-self:flex-start">Save</button>
<p class="form-err" id="e-err" role="alert" hidden></p></form>
<div class="card sent" id="e-done" hidden role="status"><h2 class="serif">Thanks, your ${claim ? 'claim' : 'edit'} is waiting for review.</h2><p>The entry changes once it is approved. <a href="${back}">Back to ${E(e.name)}</a></p></div></div>`;
  return layout({ path: `/edit?id=${entry.id}`, title: `Edit ${e.name}`, desc: `Suggest an edit to ${e.name}.`, body, c, robots: 'noindex', cur: s.group });
}
function admin(c) {
  const body = `<div class="inner"><h1 class="serif" style="font-size:44px">Review queue</h1><p class="soft">New entries and edits wait here until you approve them.</p>
<form class="card form" id="login" novalidate><label for="a-token">Admin password<input id="a-token" type="password" autocomplete="current-password"/></label><button class="btn" type="submit" style="align-self:flex-start">Open queue</button><p class="form-err" id="a-err" role="alert" hidden></p></form>
<div id="queue" hidden><div class="admin-stats" id="a-stats"></div><div id="a-list"></div><section id="a-todos" class="stack" style="gap:12px;margin-top:40px"></section></div></div>`;
  return layout({ path: '/admin', title: 'Admin', desc: 'Review queue.', body, c, robots: 'noindex, nofollow', scripts: `<script src="/js/admin.js?v=${ASSET_V.admin}" defer></script>` });
}
function menuPage(c) {
  return layout({ path: '/menu', title: 'Menu', desc: 'Every section of the map.', body: `<div class="inner"><h1 class="vh">Menu</h1>${menuSheet(c, true)}</div>`, c, robots: 'noindex, follow' });
}
export function notFound(c) {
  return layout({ path: '/404', title: 'Page not found', desc: 'This page is not on the map.', body: `<div class="inner"><h1 class="serif" style="font-size:44px">Page not found</h1><p>This page is not on the map. Try <a href="/search">search</a> or go <a href="/">home</a>.</p></div>`, c, robots: 'noindex' });
}

// p: page key; slug: entry slug for section pages; extra: edit entry, changes rows or search query

function guidesIndex(c) {
  const items = publishedGuides().map((g) => `<li><a href="${E(g.url)}"><span><b>${E(g.title)}</b><small>${E(g.summary)}</small></span></a></li>`).join('');
  const body = `<div class="inner"><div class="guide-shell">${crumbs([['/', 'Home'], ['/guides', 'Guides']])}${pageHead('start', 'playtest', 'Guides', 'Short, practical write-ups for board game designers.', '')}
<ul class="guide-index">${items}</ul></div></div>`;
  return layout({ path: '/guides', title: 'Guides', desc: 'Short, practical write-ups for board game designers, written from India.', body, c, cur: 'guides', og: 'start-here', jsonld: [crumbLd([['/', 'Home'], ['/guides', 'Guides']])] });
}

function guidePage(slug, c) {
  const g = getGuide(slug);
  if (!g) return null;
  const crumb = 'AI playtest';
  const body = `<div class="inner"><div class="guide-shell">${crumbs([['/', 'Home'], ['/guides', 'Guides'], [g.url, crumb]])}${pageHead('start', 'playtest', E(g.title), E(g.summary), '')}
<div class="prose guide-article">${renderGuideHtml(g.body)}</div></div></div>`;
  const ld = [
    crumbLd([['/', 'Home'], ['/guides', 'Guides'], [g.url, g.title]]),
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.summary, url: SITE + g.url, author: { '@type': 'Person', name: 'Mayank Jain' } },
  ];
  return layout({ path: g.url, title: g.title, desc: g.summary, body, c, cur: 'guides', og: 'start-here', jsonld: ld });
}

export function renderPage(p, d, extra = {}) {
  const c = counts(d);
  if (BY_PATH[p]) {
    const section = BY_PATH[p];
    if (extra.slug) { const e = d[section].find((x) => x._slug === extra.slug); return e ? entryPage(section, e, d, c) : null; }
    return section === 'events' ? events(d, c) : listPage(section, d, c);
  }
  switch (p) {
    case 'index': return home(d, c);
    case 'india': return hub('india', d, c);
    case 'meet-people': return hub('meet', d, c);
    case 'community': return communityPage(d, c);
    case 'cafes': return extra.slug ? cafePage(extra.slug, d, c) : cafesPage(d, c);
    case 'world': return hub('world', d, c);
    case 'start-here': return startHere(d, c);
    case 'about': return about(d, c);
    case 'privacy': return privacy(c);
    case 'changes': return changes(d, c, extra.changes);
    case 'whats-new': return whatsNew(c);
    case 'search': return search(d, c, extra.q || '', extra.type || '', extra);
    case 'submit': return submit(c);
    case 'edit': return edit(extra.entry, c, extra.claim);
    case 'admin': return admin(c);
    case 'menu': return menuPage(c);
    case 'guides': return extra.slug ? guidePage(extra.slug, c) : guidesIndex(c);
    default: return null;
  }
}
