// Page shell and shared components for v0.4, built from the design handoff markup.
import { ICONS } from './icons.js';
import { cfg, isPrivatePath, trackingAllowed } from './site_config.js';
import { ASSET_V } from './assetv.js';
import { SITE, SEC, DYE, GROUP_NAME, GROUP_PATH, entryUrl, checkedLabel, initials } from './model.js';
import { publishedGuides } from './guides.js';
import { imageKind, isDarkTile, isTintTile, isPerson, imageAlt, defaultSize } from './image.js';

export const E = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[c]));
export const ic = (n) => (ICONS[n] || '').replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
export const TODO = (what) => `<span class="todo" title="Not yet known: ${E(what)}">[TODO${what ? `: ${E(what)}` : ''}]</span>`;
export const icoTile = (group, icon, size) => `<span class="ico${group === 'start' ? ' haldi' : ''}" style="width:${size}px;height:${size}px;background:${DYE[group]}">${ic(icon)}</span>`;
export const initialsTile = (group, name, size, fs) => `<span class="ico" aria-hidden="true" style="width:${size}px;height:${size}px;background:${DYE[group]};font-weight:700;font-size:${fs}px;border-radius:4px">${E(initials(name))}</span>`;
const COVERS = ['pat-madder-dark', 'pat-indigo-dark', 'pat-haldi-dark', 'pat-harda-dark'];
export const coverClass = (i) => COVERS[((i % 4) + 4) % 4];
export function picture(e, section, opts = {}) {
  const src = e.image_url;
  if (!src) return '';
  const alt = imageAlt(e, section);
  const { w, h } = defaultSize(e, section, opts.w && opts.h ? { w: opts.w, h: opts.h } : undefined);
  const loading = opts.loading || 'lazy';
  const pri = opts.fetchpriority ? ` fetchpriority="${E(opts.fetchpriority)}"` : '';
  const cls = opts.className ? ` class="${E(opts.className)}"` : '';
  return `<img src="${E(src)}" alt="${E(alt)}" width="${w}" height="${h}" loading="${loading}" decoding="async"${pri}${cls}/>`;
}

export function entryThumb(section, e, size = 48) {
  const s = SEC[section];
  if (!e.image_url) return isPerson(section) ? initialsTile(s.group, e.name, size, Math.round(size * 0.33)) : icoTile(s.group, s.icon, size);
  const k = imageKind(e, section);
  const cls = ['ethumb', k === 'photo' ? 'photo' : (k === 'box_art' ? 'box' : 'logo'), k === 'icon' ? 'icon' : '', isDarkTile(e) ? 'dark' : (isTintTile(e) ? 'tint' : '')].filter(Boolean).join(' ');
  return `<span class="${cls}" style="width:${size}px;height:${size}px">${picture(e, section, { loading: 'lazy' })}</span>`;
}

export function creditLine(e) {
  if (!e.image_url || !e.image_credit) return '';
  const text = E(e.image_credit);
  if (e.image_source_url && /^https:\/\//i.test(e.image_source_url)) {
    return `<p class="credit"><a href="${E(e.image_source_url)}" target="_blank" rel="noopener noreferrer">${text}<span class="vh"> (opens in a new tab)</span></a></p>`;
  }
  return `<p class="credit">${text}</p>`;
}

export function entryVisual(section, e, i) {
  const s = SEC[section];
  let inner;
  if (e.image_url) {
    const k = imageKind(e, section);
    const dark = isDarkTile(e);
    if (k === 'photo') inner = `<div class="cv photo">${picture(e, section, { loading: 'eager' })}</div>`;
    else if (k === 'box_art') inner = `<div class="cv"><div class="cover has-img">${picture(e, section, { loading: 'eager' })}</div></div>`;
    else inner = `<div class="cv"><div class="cover has-img contain${k === 'icon' ? ' icon' : ''}${dark ? ' dark' : (isTintTile(e) ? ' tint' : '')}">${picture(e, section, { loading: 'eager' })}</div></div>`;
  } else if (section === 'games') {
    inner = `<div class="cv">${cover(e, i)}</div>`;
  } else if (isPerson(section)) {
    inner = `<div class="cv person" style="background:${DYE[s.group]}" aria-hidden="true"><b>${E(initials(e.name))}</b></div>`;
  } else {
    inner = `<div class="cv" aria-hidden="true"><div class="cover ${s.group === 'india' ? 'pat-madder-dark' : s.group === 'meet' ? 'pat-indigo-dark' : 'pat-harda-dark'}"><span class="lab">${E(e.name)}</span></div></div>`;
  }
  return `<div class="visual">${inner}${creditLine(e)}</div>`;
}

// Fallback cover: a dye pattern with the name on a cotton label. Official images use image_url.
export function cover(e, i, labelStyle = '', opts = {}) {
  if (e.image_url) {
    const k = imageKind(e, 'games');
    const dark = isDarkTile(e);
    const contain = k !== 'box_art';
    const cls = `cover has-img${contain ? ' contain' : ''}${dark ? ' dark' : ''}`;
    const loading = opts.eager ? 'eager' : 'lazy';
    const pri = opts.eager ? 'high' : undefined;
    return `<div class="${cls}">${picture(e, 'games', { loading, fetchpriority: pri })}</div>`;
  }
  if (e.box_art) {
    return `<div class="cover has-img ${coverClass(i)}"><img src="${E(e.box_art)}" alt="Box art for ${E(e.name)}" width="600" height="600" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async"/></div>`;
  }
  return `<div class="cover ${coverClass(i)}"><span class="lab"${labelStyle ? ` style="${labelStyle}"` : ''}>${E(e.name)}</span></div>`;
}
export const pills = (arr) => (arr && arr.length ? `<div class="pills">${arr.map((t) => `<span class="pill">${E(t)}</span>`).join('')}</div>` : '');
export const ext = (url, label) => (url ? `<a class="lnk" href="${E(url)}" target="_blank" rel="noopener noreferrer">${E(label)} ${ic('external')}<span class="vh"> (opens in a new tab)</span></a>` : '');
export const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
export const checked = (e) => (e.last_checked ? `<span class="status ok">${ic('check')}Checked ${E(checkedLabel(e.last_checked))}</span>` : '');
export const editBtn = (e) => `<a class="editbtn" href="/edit?id=${e._id}" rel="nofollow" aria-label="Edit ${E(e.name)}">Edit</a>`;

function navData(c) {
  return {
    start: [['/start-here', 'The designer path', 'start'], ['/start-here#glossary', 'Glossary', 'dice'], ['/start-here#faq', 'FAQ', 'pitch']],
    india: ['games', 'designers', 'artists', 'india_orgs', 'manufacturers', 'stores'].map((k) => [`/${SEC[k].path}`, SEC[k].short, SEC[k].icon, c[k]]),
    meet: [...['events', 'communities'].map((k) => [`/${SEC[k].path}`, SEC[k].short, SEC[k].icon, c[k]]), ['/community/cafes', 'Cafes', 'cafe', c.cafes], [`/${SEC.creators.path}`, SEC.creators.short, SEC.creators.icon, c.creators]],
    world: ['global_publishers', 'global_designers'].map((k) => [`/${SEC[k].path}`, SEC[k].short, SEC[k].icon, c[k]]),
  };
}

function header(c, cur) {
  const nd = navData(c);
  const guideLinks = publishedGuides().map((g) => `<a href="${E(g.url)}">${icoTile('start', 'playtest', 28)}<span>${E(g.short || g.title)}</span></a>`).join('');
  const nav = `<div class="navitem"><a class="navbtn${cur === 'start' ? ' cur' : ''}" style="--dye:${DYE.start}" href="/start-here"${cur === 'start' ? ' aria-current="page"' : ''}><span class="sq" aria-hidden="true"></span>Start here</a></div>`
    + `<div class="navitem"><button type="button" class="navbtn${cur === 'guides' ? ' cur' : ''}" style="--dye:${DYE.start}" aria-expanded="false" aria-controls="dd-guides"${cur === 'guides' ? ' aria-current="true"' : ''}><span class="sq" aria-hidden="true"></span>Guides<span class="chev">${ic('chevron')}</span></button>`
    + `<div class="drop" id="dd-guides" hidden>${guideLinks}<a href="/guides"><span style="width:28px"></span><span>All guides</span></a></div></div>`
    + ['india', 'meet', 'world'].map((g) => `<div class="navitem"><button type="button" class="navbtn${cur === g ? ' cur' : ''}" style="--dye:${DYE[g]}" aria-expanded="false" aria-controls="dd-${g}"${cur === g ? ' aria-current="true"' : ''}><span class="sq" aria-hidden="true"></span>${GROUP_NAME[g]}<span class="chev">${ic('chevron')}</span></button>
<div class="drop" id="dd-${g}" hidden>${nd[g].map(([u, l, i, n]) => `<a href="${u}">${icoTile(g, i, 28)}<span>${E(l)}</span>${n != null ? `<span class="n">${n}</span>` : ''}</a>`).join('')}<a href="/${GROUP_PATH[g]}"><span style="width:28px"></span><span>All of ${GROUP_NAME[g]}</span></a></div></div>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Wish I Knew: Board Game Design, home"><picture><source media="(max-width: 639px)" srcset="/assets/logo-mark-simple.svg"/><img src="/assets/logo-mark.svg" alt="" width="36" height="36"/></picture><span class="t"><span class="serif t1">Wish I Knew</span><span class="t2">BOARD GAME DESIGN</span></span></a>
<nav class="nav" aria-label="Main">${nav}</nav>
<a class="searchbtn" href="/search" data-open-search>${ic('search')}<span>Search</span><kbd aria-hidden="true" data-kbd>Ctrl K</kbd></a>
<a class="btn suggest" href="/submit">Suggest an entry</a>
<div class="mob"><a class="iconbtn" href="/search" data-open-search aria-label="Search">${ic('search')}</a><a class="iconbtn dark" href="/menu" data-open-menu aria-label="Open menu" aria-haspopup="dialog">${ic('menu')}</a></div>
</div></header>`;
}

export function menuSheet(c, asPage = false) {
  const nd = navData(c);
  const sec = (g, items) => `<div class="sheet-sec"><p class="kicker" style="margin-bottom:4px">${GROUP_NAME[g]}</p>${items.map(([u, l, i, n]) => `<a href="${u}">${g === 'start' ? '<span class="sp"></span>' : icoTile(g, i, 28)}<span style="flex:1">${E(l)}</span>${n != null ? `<span class="n">${n}</span>` : ''}</a>`).join('')}</div>`;
  const inner = `<div class="sheet-in"><span class="grab" aria-hidden="true"></span><div class="sheet-top"><b style="font-size:17px">Menu</b>${asPage ? `<a class="iconbtn" href="/" aria-label="Close menu">${ic('close')}</a>` : `<button type="button" class="iconbtn" data-close aria-label="Close menu">${ic('close')}</button>`}</div>
${sec('start', [['/start-here', 'The designer path'], ['/start-here#glossary', 'Glossary and FAQ'], ['/whats-new', "What's new"]])}
<div class="sheet-sec"><p class="kicker" style="margin-bottom:4px">Guides</p>${publishedGuides().map((g) => `<a href="${E(g.url)}">${icoTile('start', 'playtest', 28)}<span style="flex:1">${E(g.short || g.title)}</span></a>`).join('')}<a href="/guides"><span class="sp"></span><span style="flex:1">All guides</span></a></div>
${sec('india', nd.india)}${sec('meet', nd.meet)}${sec('world', nd.world)}
<a class="btn" href="/submit">Suggest an entry</a></div>`;
  return asPage ? inner : `<dialog class="sheet" id="menu" aria-label="Menu">${inner}</dialog>`;
}

const searchDialog = (total) => `<dialog class="sdlg" id="sdlg" aria-label="Search the map" data-sv="${ASSET_V.search}"><div class="sdlg-in"><form class="sbox" action="/search" role="search"><input type="hidden" name="s" value="d" disabled/>${ic('search')}<label for="sq" class="vh">Search the map</label><input id="sq" name="q" type="search" autocomplete="off" spellcheck="false" placeholder="Search ${total} entries, guides and pages" aria-controls="sres"/><button type="button" class="iconbtn" data-close aria-label="Close search" style="border:0">${ic('close')}</button></form><p class="vh" role="status" id="sstat"></p><ul class="sres" id="sres" role="listbox" aria-label="Results"></ul><p class="soft" style="font-size:13px" id="shint">Type a name, a city, a tag or a topic, like Pune, card game or playtest.</p><p class="soft skeys" aria-hidden="true"><span><kbd>&uarr;</kbd> <kbd>&darr;</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></p></div></dialog>`;

function footer() {
  return `<footer class="foot"><div class="edge pat-madder-sm" aria-hidden="true"></div><div class="blk"><div class="wrap grid">
<div class="about"><img class="logo" src="/assets/logo-horizontal-reverse.svg" alt="Wish I Knew: Board Game Design" width="176" height="44"/>
<p>A starting map of the board game design world, written from India. Public information only. Every entry shows when it was last checked.</p>
<p>Missing someone, or something out of date? <a class="hl" href="/submit">Suggest an entry</a> or press Edit on any page.</p><a class="bgg" href="https://boardgamegeek.com" target="_blank" rel="noopener noreferrer"><img src="/assets/powered-by-bgg-reversed.svg" alt="Powered by BGG" width="135" height="30" loading="lazy" decoding="async"/><span class="vh"> (opens in a new tab)</span></a></div>
<div class="col"><p class="h">The site</p><a href="/about">About and how entries are chosen</a><a href="/changes">What changed</a><a href="/privacy">Privacy</a><a href="/whats-new">What's new</a><a href="/guides">Guides</a><a href="/events.ics">Events calendar feed</a></div>
<div class="col"><p class="h">Follow</p><a href="https://www.instagram.com/wishiknewbgd/">Instagram</a><a href="https://x.com/wishiknewbgd">X</a><a href="https://www.youtube.com/@wishiknewbgd">YouTube</a><p style="margin-top:6px">Made by Mayank Jain, <a class="hl" href="https://www.instagram.com/firesofmay/">@firesofmay</a></p></div>
</div></div></footer>`;
}

export const ogImage = (name) => `${SITE}/assets/og/og-${name}.png`;

// opts: { path, title, desc, body, cur, og, jsonld: [], robots, c (counts) }
// Search results show about 155 characters; keep descriptions tidy and never cut mid-word.
export const fitDesc = (t) => { const x = String(t || '').replace(/\s+/g, ' ').trim(); if (x.length <= 200) return x; const cut = x.slice(0, 197); return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 120)).replace(/[\s,;:.]+$/, '')}...`; };
export function layout(o) {
  const url = SITE + (o.path || '/');
  const title = o.title.includes('Wish I Knew') ? o.title : `${o.title} | Wish I Knew`;
  const ld = (o.jsonld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('');
  // Measurement. Never on the review queue or the edit forms. Clarity loads only on production and only when an id is configured.
  const priv = isPrivatePath(o.path);
  const gv = cfg('GOOGLE_SITE_VERIFICATION'), bv = cfg('BING_MSVALIDATE'), cl = cfg('CLARITY_PROJECT_ID');
  const tracked = trackingAllowed();
  const verify = !tracked ? '' : `${gv ? `<meta name="google-site-verification" content="${gv}"/>` : ''}${bv ? `<meta name="msvalidate.01" content="${bv}"/>` : ''}`;
  const measure = priv || !tracked ? '' : '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script><script defer src="/_vercel/insights/script.js"></script><script>window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments);};</script><script defer src="/_vercel/speed-insights/script.js"></script>'
    + (cl && process.env.VERCEL_ENV === 'production' ? `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${cl}");document.querySelectorAll('input[type=email],textarea').forEach(function(x){x.setAttribute('data-clarity-mask','True');});</script>` : '');
  const draftPreview = process.env.VERCEL_ENV === 'preview';
  const robots = draftPreview ? 'noindex, nofollow' : o.robots;
  const banner = draftPreview ? '<div role="status" style="background:#3A2F27;color:#F3EEE3;text-align:center;padding:10px 16px;font-size:14px">Draft preview only. These updates are not on the live site.</div>' : '';
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${E(title)}</title><meta name="description" content="${E(fitDesc(o.desc))}"/>${robots ? `<meta name="robots" content="${robots}"/>` : ''}
<link rel="canonical" href="${E(url)}"/>${verify}
<meta property="og:type" content="${o.ogType || 'website'}"/><meta property="og:site_name" content="Wish I Knew: Board Game Design"/><meta property="og:title" content="${E(o.ogTitle || o.title)}"/><meta property="og:description" content="${E(fitDesc(o.desc))}"/><meta property="og:url" content="${E(url)}"/><meta property="og:image" content="${E(o.ogImage || ogImage(o.og || 'home'))}"/><meta property="og:image:width" content="${o.ogWidth || 1200}"/><meta property="og:image:height" content="${o.ogHeight || 630}"/><meta property="og:image:alt" content="${E(o.ogAlt || o.ogTitle || o.title)}"/><meta property="og:locale" content="en_IN"/>
<meta name="twitter:card" content="summary_large_image"/><meta name="twitter:site" content="@wishiknewbgd"/>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"/><link rel="icon" href="/assets/favicon-32.png" sizes="32x32"/><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"/><link rel="manifest" href="/assets/site.webmanifest"/><meta name="theme-color" content="#F3EEE3"/>
<link rel="preload" href="/assets/fonts/mukta-400-latin.woff2" as="font" type="font/woff2" crossorigin/><link rel="preload" href="/assets/fonts/young-serif-400-latin.woff2" as="font" type="font/woff2" crossorigin/>
<link rel="stylesheet" href="/css/site.css?v=${ASSET_V.css}"/><link rel="alternate" type="text/calendar" title="Events" href="/events.ics"/>${ld}</head>
<body>${banner}${header(o.c, o.cur)}
<main id="main" class="wrap${o.mainClass ? ` ${o.mainClass}` : ''}" tabindex="-1">${o.body}</main>
${footer()}${menuSheet(o.c)}${searchDialog(o.c.total)}
<script src="/js/site.js?v=${ASSET_V.js}" defer></script>${measure}${o.scripts || ''}</body></html>`;
}

export const crumbs = (items) => `<nav aria-label="Breadcrumb" class="crumb">${items.map(([u, l], i) => (i === items.length - 1 ? `<span aria-current="page">${E(l)}</span>` : `<a href="${u}">${E(l)}</a><span aria-hidden="true">/</span>`)).join('')}</nav>`;
export const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([u, l], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: SITE + u })) });

export function pageHead(group, icon, h1, lede, countLine) {
  return `<div class="pagehead">${icoTile(group, icon, 56)}<div class="stack" style="gap:10px;flex:1 1 480px"><h1 class="serif">${h1}</h1>${lede ? `<p class="soft lede">${lede}</p>` : ''}${countLine ? `<p class="soft" style="font-size:13px">${countLine}</p>` : ''}</div></div>`;
}
export { entryUrl, SEC };
