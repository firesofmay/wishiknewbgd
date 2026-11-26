// Community pages (v0.11): /community, /community/cafes and /community/cafes/<id>.
// Data comes from content/data-sources/*.md through scripts/import-community-data.mjs (bundled as api/_data/*.js).
// Nothing here is served as a bulk file: each page embeds only what it shows.
import CAFES from '../api/_data/cafes.js';
import CAFE_ALIASES from '../api/_data/cafes_aliases.js';
import { CAFE_LINKS } from './community_links.js';
import { E, ic, icoTile, ext, host, layout, crumbs, crumbLd, pageHead, entryThumb } from './ui.js';
import { SITE, SEC, DYE, entryUrl } from './model.js';
import { ASSET_V } from './assetv.js';

export { CAFES };
export const isOpenCafe = (c) => c.status !== 'closed';
export const OPEN_CAFES = CAFES.filter(isOpenCafe);
export const cafeAliasRedirect = (id) => (CAFE_ALIASES[id] ? `/community/cafes/${CAFE_ALIASES[id]}` : '');
export const CAFE_SNAPSHOT = '24 Nov 2026';
export const cafeUrl = (c) => `/community/cafes/${c.id}`;
const CAFE_LD_TYPE = { 'Board game cafe': 'CafeOrCoffeeShop', 'Cafe with a board game library': 'CafeOrCoffeeShop', 'Puzzle & board game cafe': 'CafeOrCoffeeShop', 'Game store with play area': 'Store' };
const CAT_SHORT = { 'Board game cafe': 'Board game cafe', 'Board game club / lounge': 'Club or lounge', 'Cafe with a board game library': 'Cafe with games', 'Game store with play area': 'Store with play area', 'Hybrid (board games + video games / pool / arcade)': 'Games plus video games or pool', 'Puzzle & board game cafe': 'Puzzle and board game cafe' };
export const catLabel = (cat) => CAT_SHORT[cat] || cat;
export const cityOf = (c) => c.city.replace(/\s*\(.*\)\s*$/, '').trim();
const areaOf = (c) => { const m = /\((.*)\)\s*$/.exec(c.city); return m ? m[1] : ''; };
const placeLine = (c) => [areaOf(c), cityOf(c), c.state === cityOf(c) ? '' : c.state].filter(Boolean).join(', ');
const slugCity = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// founder_or_owner: show only names with a press or published source. Names "per Google reviews",
// unverified hosts and anything marked "confirm" stay hidden (the source file asks for this).
const PRESS = /(Deccan Herald|Deccan Chronicle|The Hindu|Mint|The News Minute|The South First|Markhub24|Rocket Health|LBB|Enidhi|GoTN|Business Standard|Better India)/;
export function founderShown(c) {
  const f = c.founder_or_owner || '';
  if (!f || /per Google reviews|unverified|confirm/i.test(f)) return '';
  return PRESS.test(f) ? f : '';
}
// notes: visitor tips are shown; notes for the editor (verification, image or source remarks) are not.
const EDITOR_NOTE = /verify|unverified|hero is|full logo|place_id|owner name|did not resolve|confirm|coordinates from|editor:/i;
export const publicNote = (c) => (c.notes && !EDITOR_NOTE.test(c.notes) ? c.notes : '');
export const needsCheck = (c) => /verify|unverified|permanently closed/i.test(c.notes || '') || c.latitude === '' || c.latitude == null;
// Two blurbs in the source file are research notes ("No Google Places match..."); show a plain line instead.
export const blurbOf = (c) => (/Google Places/.test(c.blurb) ? 'Listed on a public map of board game cafes, but not confirmed yet. Check before you go.' : c.blurb);
const ratingText = (c) => (c.google_rating ? (/per /.test(c.google_rating) ? `Rated ${c.google_rating}` : `Google rating ${c.google_rating}`) : '');

function cafeThumb(c, size = 48) {
  if (!c._icon) return icoTile('meet', 'cafe', size);
  const small = Math.max(c._icon.w, c._icon.h) <= 128;
  return `<span class="ethumb ${small ? 'icon' : 'logo'}" style="width:${size}px;height:${size}px"><img src="${E(c._icon.src)}" alt="${E(c.name)} logo" width="${c._icon.w}" height="${c._icon.h}" loading="lazy" decoding="async"/></span>`;
}
const blank = ' target="_blank" rel="noopener noreferrer"';
const nt = '<span class="vh"> (opens in a new tab)</span>';

function cafeCard(c) {
  const hasPin = typeof c.latitude === 'number';
  const hay = [c.name, c.city, c.state, c.category, catLabel(c.category), c.blurb].join(' ').toLowerCase();
  return `<article class="card ecard ccard" id="c-${E(c.id)}" data-state="${E(c.state)}" data-city="${E(cityOf(c))}" data-kind="${E(c.category)}"${hasPin ? ` data-lat="${c.latitude}" data-lng="${c.longitude}"` : ''} data-url="${cafeUrl(c)}" data-name="${E(c.name)}" data-search="${E(hay)}">${cafeThumb(c)}
<div class="bd"><h3><a href="${cafeUrl(c)}">${E(c.name)}</a></h3><p class="soft meta">${E(catLabel(c.category))} &middot; ${E(placeLine(c))}</p><p class="bl">${E(blurbOf(c))}</p>${ratingText(c) ? `<p class="soft rate">${E(ratingText(c))}</p>` : ''}
<div class="ft"><a class="lnk" href="${E(c.google_maps_url)}"${blank}>Directions${nt}</a><a class="lnk" href="${cafeUrl(c)}" aria-label="Details for ${E(c.name)}">Details</a></div></div></article>`;
}

// Featured (_rank from the config) first, then file order. Array.sort is stable.
const byRank = (a, b) => (a._rank || 1e9) - (b._rank || 1e9);
const STATE_ORDER = [...new Set(OPEN_CAFES.map((c) => c.state))];
const cityCounts = () => { const n = {}; for (const c of OPEN_CAFES) n[cityOf(c)] = (n[cityOf(c)] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };

export function cafesPage(d, c) {
  const items = [['/', 'Home'], ['/community', 'Community'], ['/community/cafes', 'Cafes']];
  const cats = Object.keys(CAT_SHORT).map((k) => [k, OPEN_CAFES.filter((x) => x.category === k).length]).filter(([, n]) => n);
  const states = STATE_ORDER.map((s) => [s, OPEN_CAFES.filter((x) => x.state === s).length]);
  const cities = cityCounts();
  const lede = 'Places to play, learn new games and meet the people who host them. Many cafes run game nights, and some will let you playtest a prototype if you ask first.';
  const countLine = `${OPEN_CAFES.length} cafes and clubs in ${states.length} states and union territories &middot; Ratings, hours and phone numbers are a Google Maps snapshot from ${CAFE_SNAPSHOT} &middot; <a href="/submit?type=cafe">Suggest a cafe</a>`;
  const tools = `<div class="toolbar ctools">${`<div class="fsearch">${ic('search')}<label for="cfs" class="vh">Search cafes</label><input id="cfs" type="search" placeholder="Search by name, city or area"/></div>`}
<label class="vh" for="cst">State</label><select id="cst"><option value="">All states</option>${states.map(([s, n]) => `<option value="${E(s)}">${E(s)} (${n})</option>`).join('')}</select>
<label class="vh" for="cct">City</label><select id="cct"><option value="">All cities</option>${cities.map(([s, n]) => `<option value="${E(s)}">${E(s)} (${n})</option>`).join('')}</select>
<button type="button" class="btn ghost maptoggle" id="cmap-toggle" aria-expanded="false" aria-controls="cmap-wrap">${ic('map')}<span>Show map</span></button></div>
<div class="chips cchips" role="group" aria-label="Kind of place"><button type="button" class="chip" data-cat="" aria-pressed="true">All ${OPEN_CAFES.length}</button>${cats.map(([k, n]) => `<button type="button" class="chip" data-cat="${E(k)}" aria-pressed="false">${E(catLabel(k))} ${n}</button>`).join('')}</div>`;
  const map = `<div class="cmap-wrap" id="cmap-wrap"><div class="cmap" id="cmap" role="region" aria-label="Map of board game cafes"><p class="soft cmap-msg">The map loads here. Every cafe is also listed below.</p></div><p class="soft cmap-note">${OPEN_CAFES.filter((x) => typeof x.latitude !== 'number').length ? `${OPEN_CAFES.filter((x) => typeof x.latitude !== 'number').length} cafe without exact coordinates is listed below but not pinned on the map.` : ''}</p></div>`;
  const groups = STATE_ORDER.map((s) => { const list = OPEN_CAFES.filter((x) => x.state === s).sort(byRank); return `<section class="cgroup" data-group="${E(s)}" aria-labelledby="st-${slugCity(s)}"><h2 class="serif" id="st-${slugCity(s)}">${E(s)} <span class="soft n">${list.length}</span></h2><div class="grid3">${list.map(cafeCard).join('')}</div></section>`; }).join('');
  const body = `<div class="inner">${crumbs(items)}${pageHead('meet', 'cafe', 'Board game cafes in India', E(lede), countLine)}
<div class="results cafes" id="cafes">${tools}${map}<p class="soft" role="status" id="ccount">Showing all ${OPEN_CAFES.length} cafes</p>${groups}<p class="empty soft" hidden>No cafe matches. Clear a filter, or <a href="/submit?type=cafe">suggest a cafe</a>.</p>
<p class="soft" style="font-size:14px">Missing a cafe, or did one close? <a href="/submit?type=cafe">Tell us</a>. Looking for meetups without a fixed venue? See <a href="/groups">Groups</a>.</p></div></div>`;
  const ld = [crumbLd(items), { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Board game cafes in India', numberOfItems: OPEN_CAFES.length, itemListElement: OPEN_CAFES.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + cafeUrl(x), name: x.name })) }];
  const scripts = `<script src="/js/cafes.js?v=${ASSET_V.cafes}" defer></script>`;
  return layout({ path: '/community/cafes', title: 'Board game cafes in India', desc: 'Nearly 100 board game cafes and clubs across India, with a map, directions and opening hours. Find a table to play, learn games or meet playtesters.', body, c, cur: 'meet', og: 'cafes', ogAlt: 'Nearly 100 board game cafes and clubs in India', jsonld: ld, scripts });
}

function linkedEntries(d, c) {
  return (CAFE_LINKS[c.id] || []).map(([sec, slug]) => { const e = (d[sec] || []).find((x) => x._slug === slug); return e ? [sec, e] : null; }).filter(Boolean);
}
// Reverse links for an existing entry page: cafes that are the same business.
export function cafesForEntry(section, e) {
  return OPEN_CAFES.filter((c) => (CAFE_LINKS[c.id] || []).some(([s, slug]) => s === section && slug === e._slug));
}
export function cafeBlockForEntry(section, e) {
  const list = cafesForEntry(section, e);
  if (!list.length) return '';
  return `<section class="stack" style="gap:18px" aria-labelledby="h-cafes"><h2 class="serif" id="h-cafes" style="font-size:28px">${list.length > 1 ? 'Their cafes' : 'Their cafe'}</h2><div class="grid3">${list.map(cafeCard).join('')}</div></section>`;
}

export function cafePage(id, d, cnt) {
  const c = CAFES.find((x) => x.id === id);
  if (!c) return null;
  const items = [['/', 'Home'], ['/community', 'Community'], ['/community/cafes', 'Cafes'], [cafeUrl(c), c.name]];
  if (c.status === 'closed') {
    const city = cityOf(c);
    const cityUrl = `/community/cafes?city=${encodeURIComponent(city)}`;
    const same = OPEN_CAFES.filter((x) => cityOf(x) === city).sort((a, b) => byRank(a, b) || needsCheck(a) - needsCheck(b)).slice(0, 3);
    const more = same.length ? `<section class="stack" style="gap:18px" aria-labelledby="h-more"><div class="sechead"><h2 class="serif" id="h-more" style="font-size:28px">Open cafes in ${E(city)}</h2><a class="lnk" href="${cityUrl}">All ${OPEN_CAFES.filter((x) => cityOf(x) === city).length} in ${E(city)} ${ic('arrow')}</a></div><div class="grid3">${same.map(cafeCard).join('')}</div></section>` : '';
    const body = `<div class="inner" style="gap:40px">${crumbs(items)}
<article class="entry"><div class="info"><div class="kick">${icoTile('meet', 'cafe', 28)}<span class="kicker">${E(catLabel(c.category))}</span><span class="status exp">Closed</span></div>
<h1 class="serif">${E(c.name)}</h1>
<p>This cafe has closed.</p>
<p class="blurb">${E(c.name)} in ${E(placeLine(c))} has closed, so it is no longer listed with open cafes on this map.</p>
${c.address ? `<p class="soft">${E(c.address)}</p>` : ''}
<div class="acts"><a class="btn" href="${cityUrl}">See cafes in ${E(city)} ${ic('arrow')}</a><a class="btn ghost" href="/submit?type=cafe&amp;name=${encodeURIComponent(c.name)}">${ic('edit')}Suggest a correction</a></div>
</div></article>${more}</div>`;
    return layout({ path: cafeUrl(c), title: `${c.name} has closed`, desc: `${c.name} in ${placeLine(c)} has closed. See other board game cafes in ${city}.`.slice(0, 280), body, c: cnt, cur: 'meet', og: 'cafes', robots: 'noindex' });
  }
  let visual;
  if (c._hero) visual = `<div class="cv photo"><img src="${E(c._hero.src)}" alt="${E(c.name)}, image from their website" width="${c._hero.w}" height="${c._hero.h}" loading="eager" fetchpriority="high" decoding="async"/></div><p class="credit"><a href="${E(c._hero.source_url)}"${blank}>Image from ${E(host(c.website) || c._hero.via)}${nt}</a></p>`;
  else if (c._icon) visual = `<div class="cv"><div class="cover has-img contain${Math.max(c._icon.w, c._icon.h) <= 128 ? ' icon' : ''}"><img src="${E(c._icon.src)}" alt="${E(c.name)} logo" width="${c._icon.w}" height="${c._icon.h}" loading="eager" decoding="async"/></div></div><p class="credit"><a href="${E(c._icon.source_url)}"${blank}>${/google\.com$/.test(c._icon.via) ? `Site icon of ${E(host(c.website) || c.name)}` : `Logo via ${E(c._icon.via)}`}${nt}</a></p>`;
  else visual = `<div class="cv photo ph"><img src="/assets/cafe-placeholder.svg" alt="" width="600" height="400" loading="eager" decoding="async"/></div><p class="credit">Illustration, not a photo of this cafe.</p>`;
  const acts = [`<a class="btn" href="${E(c.google_maps_url)}"${blank}>${ic('pin')}Directions on Google Maps${nt}</a>`];
  if (c.website) acts.push(`<a class="btn ghost" href="${E(c.website)}"${blank}>Website ${ic('external')}${nt}</a>`);
  if (c.instagram) acts.push(`<a class="btn ghost" href="${E(c.instagram)}"${blank}>Instagram ${ic('external')}${nt}</a>`);
  const rows = [];
  const R = (k, v) => { if (v) rows.push([k, v]); };
  R('Kind', E(catLabel(c.category)));
  R('Area', E(placeLine(c)));
  R('Address', E(c.address));
  R('Hours', c.hours ? `${E(c.hours)}<br/><span class="soft" style="font-weight:400">As listed on Google Maps, ${CAFE_SNAPSHOT}</span>` : '');
  R('Phone', c.phone ? `<a href="tel:${E(c.phone.replace(/[^+0-9]/g, ''))}">${E(c.phone)}</a>` : '');
  R('Rating', c.google_rating ? `${E(c.google_rating.replace(/ reviews\)$/, ' reviews)'))}<br/><span class="soft" style="font-weight:400">${/per /.test(c.google_rating) ? 'Snapshot' : 'Google Maps snapshot'}, ${CAFE_SNAPSHOT}</span>` : '');
  R('Founded or run by', E(founderShown(c)));
  R('Good to know', E(publicNote(c)));
  R('Last checked', 'Nov 2026');
  const linked = linkedEntries(d, c);
  const also = linked.length ? `<section class="stack" style="gap:18px" aria-labelledby="h-also"><h2 class="serif" id="h-also" style="font-size:28px">Also on Wish I Knew</h2><div class="related">${linked.map(([sec, e]) => `<div class="card rcard">${entryThumb(sec, e, 56)}<div class="stack" style="gap:6px"><p class="kicker">${E(SEC[sec].short)}</p><h2><a href="${entryUrl(sec, e)}">${E(e.name)}</a></h2><p class="soft">${E([e.kind, e.city].filter(Boolean).join(' · '))}</p><a class="lnk" href="${entryUrl(sec, e)}">See entry ${ic('arrow')}</a></div></div>`).join('')}</div></section>` : '';
  const same = OPEN_CAFES.filter((x) => x !== c && cityOf(x) === cityOf(c)).sort((a, b) => byRank(a, b) || needsCheck(a) - needsCheck(b)).slice(0, 3);
  const more = same.length ? `<section class="stack" style="gap:18px" aria-labelledby="h-more"><div class="sechead"><h2 class="serif" id="h-more" style="font-size:28px">More cafes in ${E(cityOf(c))}</h2><a class="lnk" href="/community/cafes?city=${encodeURIComponent(cityOf(c))}">All ${OPEN_CAFES.filter((x) => cityOf(x) === cityOf(c)).length} in ${E(cityOf(c))} ${ic('arrow')}</a></div><div class="grid3">${same.map(cafeCard).join('')}</div></section>` : '';
  const check = needsCheck(c) ? `<span class="status exp">Not yet verified</span>` : `<span class="status ok">${ic('check')}Checked Nov 2026</span>`;
  const body = `<div class="inner" style="gap:40px">${crumbs(items)}
<article class="entry"><div class="visual">${visual}</div><div class="info"><div class="kick">${icoTile('meet', 'cafe', 28)}<span class="kicker">${E(catLabel(c.category))}</span>${check}</div>
<h1 class="serif">${E(c.name)}</h1><p>${E(placeLine(c))}</p><p class="blurb">${E(blurbOf(c))}</p>
${needsCheck(c) ? '<p class="soft" style="font-size:15px">Some details here are not confirmed yet. Check Google Maps or Instagram before you go.</p>' : ''}
<div class="acts">${acts.join('')}</div>
<dl class="card facts">${rows.map(([k, v]) => `<div><dt>${E(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>
<div class="share"><button type="button" class="lnk" data-share data-title="${E(c.name)}" style="background:none;border:0;cursor:pointer;color:#22427A;font:inherit;font-weight:600;font-size:15px">${ic('share')}Share</button><a class="lnk" href="/submit?type=cafe&amp;name=${encodeURIComponent(c.name)}">${ic('edit')}Suggest a correction</a><span class="soft">Sources: Google Maps${[c.website, c.instagram].filter(Boolean).map((u) => `, ${E(host(u))}`).join('')}</span></div>
</div></article>${also}${more}</div>`;
  const ldType = CAFE_LD_TYPE[c.category] || 'EntertainmentBusiness';
  const ld = { '@context': 'https://schema.org', '@type': ldType, name: c.name, url: SITE + cafeUrl(c), description: blurbOf(c), address: { '@type': 'PostalAddress', streetAddress: c.address || undefined, addressLocality: cityOf(c), addressRegion: c.state, addressCountry: 'IN' }, hasMap: c.google_maps_url, sameAs: [c.website, c.instagram].filter(Boolean) };
  if (typeof c.latitude === 'number') ld.geo = { '@type': 'GeoCoordinates', latitude: c.latitude, longitude: c.longitude };
  if (c.phone) ld.telephone = c.phone;
  if (c._hero || c._icon) ld.image = SITE + (c._hero || c._icon).src;
  return layout({ path: cafeUrl(c), title: `${c.name}, board game cafe in ${cityOf(c)}`, desc: `${c.name}, ${placeLine(c)}: ${blurbOf(c)}`.slice(0, 280), body, c: cnt, cur: 'meet', og: 'cafes', ogType: 'article', ogTitle: `${c.name} | Board game cafes in India`, ogImage: c._hero ? SITE + c._hero.src : undefined, ogWidth: c._hero ? c._hero.w : undefined, ogHeight: c._hero ? c._hero.h : undefined, jsonld: [crumbLd(items), ld] });
}

export function communityPage(d, c) {
  const items = [['/', 'Home'], ['/community', 'Community']];
  const cities = cityCounts().slice(0, 8);
  const card = (href, icon, title, n, unit, text) => `<article class="card ecard">${icoTile('meet', icon, 48)}<div class="bd"><h2 style="font-size:19px;font-weight:600"><a href="${href}" style="color:#1D1A17">${E(title)}</a></h2><p class="soft meta">${n} ${unit}</p><p class="bl">${E(text)}</p></div></article>`;
  const body = `<div class="inner">${crumbs(items)}${pageHead('meet', 'groups', 'Community', E('Where to play, playtest and meet people who love board games, across India.'), `${OPEN_CAFES.length + c.communities + c.events + c.creators} entries`)}
<article class="card feature" style="--dye:${DYE.meet}"><div class="stack" style="gap:8px"><p class="kicker">New</p><h2 class="serif">Board game cafes in India</h2><p>${OPEN_CAFES.length} cafes and clubs in ${new Set(OPEN_CAFES.map((x) => x.state)).size} states, on a map, with directions and opening hours. A good cafe is the easiest place to find strangers who will play your prototype.</p>
<div class="chips" style="margin-top:6px">${cities.map(([s, n]) => `<a class="chip" href="/community/cafes?city=${encodeURIComponent(s)}">${E(s)} ${n}</a>`).join('')}</div></div><a class="btn" href="/community/cafes">See all cafes ${ic('arrow')}</a></article>
<div class="grid3">${card('/community/cafes', 'cafe', 'Board game cafes', OPEN_CAFES.length, 'cafes', 'Places to play and learn games, with a map of every city.')}${card('/groups', 'groups', SEC.communities.title, c.communities, 'groups', 'Playtest groups, clubs and online communities.')}${card('/events', 'events', SEC.events.title, c.events, 'events', 'Conventions, game days and playtest events.')}${card('/creators', 'creators', SEC.creators.title, c.creators, 'creators', 'Podcasts, YouTubers and newsletters worth following.')}</div></div>`;
  return layout({ path: '/community', title: 'Community: cafes, groups and events', desc: 'Where to play, playtest and meet people: nearly 100 board game cafes in India, plus groups, events and creators.', body, c, cur: 'meet', og: 'cafes', ogAlt: 'Nearly 100 board game cafes and clubs in India', jsonld: [crumbLd(items)] });
}

// Search index rows (name, city, category only).
export const cafeSearchRows = () => OPEN_CAFES.map((x) => ({ n: x.name, c: cityOf(x).slice(0, 40), t: catLabel(x.category).slice(0, 80), s: 'Board game cafe', u: cafeUrl(x), g: 'meet' }));
export const cafeSitemapUrls = () => ['/community', '/community/cafes', ...OPEN_CAFES.map(cafeUrl)];
