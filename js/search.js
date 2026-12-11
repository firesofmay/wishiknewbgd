// Site search core. One file, two users: the browser (lazy-loaded on first open of the search dialog)
// and the server (the /search page and the index builder), so both rank and highlight the same way.
// Works on a plain index: { v: 1, ty: [[label, group], ...], d: [[typeIndex, name, url, meta, tags, body], ...] }.
// Case and accents are ignored. Ranking: name, then meta and tags, then body text.
// A word that matches nothing exactly is retried with a small typo allowance.

const DYE = { start: '#D79F27', india: '#A3392B', meet: '#22427A', world: '#545E2A' };

// Lower-case, strip accents, turn everything that is not a letter or digit into a space.
// Always the same length as the input, so positions in the folded text are positions in the original.
export function fold(s) {
  s = String(s == null ? '' : s);
  let o = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    const f = ch.normalize('NFD').charAt(0).toLowerCase();
    o += f.length === 1 ? f : ch.toLowerCase().charAt(0) || ' ';
  }
  return o.replace(/[^\p{L}\p{N}]/gu, (m) => ' '.repeat(m.length));
}
const toks = (f) => f.split(' ').filter(Boolean);
const uniq = (a) => Array.from(new Set(a));

// City names that changed or have an older spelling. Searching any name in a group also finds the others.
// Applied at query time, so the index stays the same size. "new delhi" is folded into the Delhi group.
export const CITY_ALIASES = [
  ['bangalore', 'bengaluru'], ['bombay', 'mumbai'], ['gurgaon', 'gurugram'], ['calcutta', 'kolkata'],
  ['madras', 'chennai'], ['poona', 'pune'], ['baroda', 'vadodara'], ['mysore', 'mysuru'],
  ['trivandrum', 'thiruvananthapuram'], ['cochin', 'kochi'], ['pondicherry', 'puducherry'],
  ['mangalore', 'mangaluru'], ['delhi', 'new delhi', 'ncr'],
];
const ALIAS = new Map();
for (const g of CITY_ALIASES) { const names = uniq(g.flatMap((x) => x.split(' '))).filter((x) => x !== 'new'); for (const x of names) ALIAS.set(x, names); }
// Other names for a query word: the rest of its city group (exact word, or a prefix of 5+ letters while typing).
function aliasOf(w) {
  let g = ALIAS.get(w);
  if (!g && w.length >= 5) { const hit = CITY_ALIASES.map((x) => ALIAS.get(x[0].split(' ')[0]) || ALIAS.get(x[0])).find((names) => names.some((a) => a.startsWith(w))); if (hit) g = hit; }
  return g ? g.filter((a) => a !== w) : [];
}


export function prepare(raw) {
  const docs = raw.d.map((r) => {
    const nf = fold(r[1]);
    return { ti: r[0], n: r[1], u: r[2], m: r[3], t: r[4], b: r[5], nf, nt: toks(nf), tt: uniq(toks(fold(`${r[3]} ${r[4]}`))), bt: uniq(toks(fold(r[5]))) };
  });
  return { ty: raw.ty, docs };
}

// Edit distance (insert, delete, swap two letters, replace), giving up above max.
function dist(a, b, max) {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > max) return max + 1;
  let p2 = null, p1 = [];
  for (let j = 0; j <= lb; j++) p1[j] = j;
  for (let i = 1; i <= la; i++) {
    const c = [i];
    let lo = i;
    for (let j = 1; j <= lb; j++) {
      let v = Math.min(p1[j] + 1, c[j - 1] + 1, p1[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) v = Math.min(v, p2[j - 2] + 1);
      c[j] = v;
      if (v < lo) lo = v;
    }
    if (lo > max) return max + 1;
    p2 = p1; p1 = c;
  }
  return p1[lb];
}
// Typed so far: does w look like the start of t, give or take a typo?
function prefixNear(t, w, k) {
  for (let L = w.length - 1; L <= w.length + 1; L++) if (t.length > L && dist(w, t.slice(0, L), k) <= k) return true;
  return false;
}
const maxTypo = (w) => (w.length < 4 ? 0 : w.length < 8 ? 1 : 2);
// Does token t match word w? Returns the number of leading characters to highlight, or 0.
function tokHit(t, w, typo, sub) {
  if (t.startsWith(w)) return w.length;
  if (sub && w.length >= 3 && t.indexOf(w) > 0) return -1;
  if (typo) {
    const k = maxTypo(w);
    if (k && dist(w, t, k) <= k) return t.length;
    if (k && w.length >= 4 && prefixNear(t, w, k)) return t.length;
  }
  return 0;
}

const NAME_TOP = 100, NAME_PRE = 80, NAME_SUB = 45, TAG_TOP = 40, TAG_PRE = 30, TAG_SUB = 20, BODY_TOP = 15, BODY_PRE = 10;
function strictScore(d, w) {
  let s = 0;
  for (const t of d.nt) { const v = t === w ? NAME_TOP : t.startsWith(w) ? NAME_PRE : w.length >= 3 && t.indexOf(w) > 0 ? NAME_SUB : 0; if (v > s) s = v; }
  if (s >= NAME_TOP) return s;
  for (const t of d.tt) { const v = t === w ? TAG_TOP : t.startsWith(w) ? TAG_PRE : w.length >= 3 && t.indexOf(w) > 0 ? TAG_SUB : 0; if (v > s) s = v; }
  if (s >= TAG_TOP) return s;
  for (const t of d.bt) { const v = t === w ? BODY_TOP : t.startsWith(w) ? BODY_PRE : 0; if (v > s) s = v; }
  return s;
}
function typoScore(d, w) {
  const k = maxTypo(w);
  if (!k) return 0;
  const near = (t) => dist(w, t, k) <= k || (w.length >= 4 && prefixNear(t, w, k));
  for (const t of d.nt) if (near(t)) return 40;
  for (const t of d.tt) if (near(t)) return 22;
  for (const t of d.bt) if (near(t)) return 6;
  return 0;
}

export function queryWords(q) { return uniq(toks(fold(q).trim()).join(' ').replace(/\bnew delhi\b/g, 'delhi').split(' ').filter(Boolean)).slice(0, 8); }

// Returns { words, typo, hits: [{ i, s }] (best first), counts: { typeIndex: n } }.
export function search(P, q) {
  const words = queryWords(q);
  if (!words.length) return { words, typo: [], hits: [], counts: {} };
  const alts = words.map(aliasOf);
  const best = (fn, d, k) => Math.max(fn(d, words[k]), ...alts[k].map((a) => fn(d, a)));
  const sc = P.docs.map((d) => words.map((w, k) => best(strictScore, d, k)));
  const typo = words.map((w, k) => !sc.some((r) => r[k] > 0));
  typo.forEach((t, k) => { if (t) P.docs.forEach((d, i) => { sc[i][k] = best(typoScore, d, k); }); });
  const whole = words.join(' ');
  const hits = [];
  P.docs.forEach((d, i) => {
    const r = sc[i];
    if (r.some((v) => !v)) return;
    let s = r.reduce((a, b) => a + b, 0);
    if (d.nf.trim().replace(/ +/g, ' ') === whole) s += 60; else if (d.nf.trim().replace(/ +/g, ' ').startsWith(whole)) s += 30;
    hits.push({ i, s });
  });
  hits.sort((a, b) => b.s - a.s || P.docs[a.i].n.length - P.docs[b.i].n.length || (P.docs[a.i].n < P.docs[b.i].n ? -1 : 1));
  const counts = {};
  for (const h of hits) { const t = P.docs[h.i].ti; counts[t] = (counts[t] || 0) + 1; }
  return { words, alts, typo, hits, counts };
}

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);

// Character ranges of text that match the query words.
function ranges(text, words, typo, sub, alts) {
  const f = fold(text), out = [], re = /[^ ]+/g;
  let m;
  while ((m = re.exec(f))) {
    for (let k = 0; k < words.length; k++) {
      let h = tokHit(m[0], words[k], typo[k], sub), w = words[k];
      // A city alias counts as the whole word.
      for (const a of (alts && alts[k]) || []) { if (h > 0) break; if (m[0] === a || (a.length >= 5 && m[0].startsWith(a))) { h = m[0].length; w = a; } }
      if (h) { out.push(h === -1 ? [m.index + m[0].indexOf(w), w.length, k] : [m.index, h, k]); break; }
    }
  }
  return out;
}
function mark(text, rs, from, to) {
  let o = '', at = from;
  for (const [s, l] of rs) {
    if (s < from || s + l > to || s < at) continue;
    o += esc(text.slice(at, s)) + '<mark>' + esc(text.slice(s, s + l)) + '</mark>';
    at = s + l;
  }
  return o + esc(text.slice(at, to));
}
// Highlight matches in a short text such as a name.
export function highlight(text, words, typo, sub, alts) { return mark(text, ranges(text, words, typo, sub, alts), 0, text.length); }
// A window of about max characters around the best cluster of matches, with matches marked.
export function snippet(text, words, typo, max, alts) {
  max = max || 120;
  const rs = ranges(text, words, typo, false, alts);
  if (!rs.length) return null;
  let best = rs[0][0], bestN = 0;
  for (const [s] of rs) {
    const n = new Set(rs.filter((r) => r[0] >= s - 30 && r[0] < s + max - 30).map((r) => r[2])).size;
    if (n > bestN) { bestN = n; best = s; }
  }
  let a = Math.max(0, best - 35);
  if (a > 0) { const sp = text.lastIndexOf(' ', a); a = sp < 0 ? 0 : sp + 1; }
  let b = Math.min(text.length, a + max);
  if (b < text.length) { const sp = text.lastIndexOf(' ', b); if (sp > a + 40) b = sp; }
  return (a > 0 ? '... ' : '') + mark(text, rs, a, b) + (b < text.length ? ' ...' : '');
}
function plainStart(text, max) {
  if (text.length <= max) return esc(text);
  let b = text.lastIndexOf(' ', max);
  if (b < 40) b = max;
  return esc(text.slice(0, b)) + ' ...';
}

// What to show for one hit: highlighted name, a second line, the type label and the colour group.
export function view(P, h, res) {
  const d = P.docs[h.i], ty = P.ty[d.ti];
  const name = highlight(d.n, res.words, res.typo, true, res.alts);
  let line = snippet(d.b, res.words, res.typo, 120, res.alts);
  if (d.u.indexOf('#') > -1) {
    // A part of a page: always say which page it is from.
    line = highlight(d.m, res.words, res.typo, false, res.alts) + ' \u00b7 ' + (line || plainStart(d.b, 90));
  } else if (!line) {
    const meta = [d.m, d.t].filter(Boolean).join(' \u00b7 ');
    const mm = meta && snippet(meta, res.words, res.typo, 120, res.alts);
    line = mm ? mm + (d.b ? ' \u00b7 ' + plainStart(d.b, 90) : '') : (d.b ? plainStart(d.b, 120) : esc(d.m));
  }
  return { name, line, label: ty[0], group: ty[1], url: d.u };
}
// One result row. Pass opt.id for the dialog's keyboard list (role option), none for the search page.
export function rowHtml(v, opt) {
  opt = opt || {};
  const a = opt.id ? ` role="option" id="${opt.id}" aria-selected="false"` : '';
  return `<li><a href="${esc(v.url)}"${a}><span class="ico" style="background:${DYE[v.group] || '#5A5249'}"></span><span class="rt"><b>${v.name}</b><small>${v.line}</small></span><span class="tchip">${esc(v.label)}</span></a></li>`;
}
