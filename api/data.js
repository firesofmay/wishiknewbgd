import crypto from 'node:crypto';
import { allApproved } from '../lib/db.js';
import { SITE, SEC, entryUrl, todayIST, isListedEvent, counts } from '../lib/model.js';
import { searchIndexFor } from '../lib/render.js';
import { cafeSitemapUrls } from '../lib/community.js';
import { handleLog } from '../lib/search_log.js';
import { buildLlms } from '../lib/llms.js';
import { GUIDES } from '../lib/guides.js';
import { WHATS_NEW } from '../lib/whats_new.js';

// GET /search-index.json (minimal fields for Ctrl/Cmd K search), /sitemap.xml (f=sitemap), /llms.txt and /llms-full.txt (f=llms, f=llmsfull),
// and POST /api/search-log (f=slog, the anonymous search log).
// /data.json and /data.csv are no longer public: without a valid Bearer SYNC_TOKEN, DIGEST_TOKEN or ADMIN_TOKEN
// they return 404, and with one they are sent no-store (never cached at the edge).
// Kept in one function: the Hobby plan allows 12 functions per deployment.
const csvCell = (v) => { const s = Array.isArray(v) ? v.map((x) => (Array.isArray(x) ? x.join(' | ') : x)).join('; ') : String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
function internal(req) {
  const auth = String(req.headers.authorization || '');
  const got = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  return ['SYNC_TOKEN', 'DIGEST_TOKEN', 'ADMIN_TOKEN'].some((n) => { const want = process.env[n]; return Boolean(want && got && got.length === want.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want))); });
}
export default async function handler(req, res) {
  const f = String(req.query.f || 'json');
  if (f === 'sitemap') return sitemap(req, res);
  if (f === 'slog') return handleLog(req, res);
  if (f === 'llms' || f === 'llmsfull') return llms(req, res, f === 'llmsfull');
  if (f !== 'index' && !internal(req)) { res.setHeader('Cache-Control', 'no-store'); return res.status(404).json({ error: 'Not found.' }); }
  try {
    const d = await allApproved();
    if (f === 'index') {
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(200).send(JSON.stringify(searchIndexFor(d, counts(d))));
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    const rows = [];
    for (const key of Object.keys(SEC)) for (const e of d[key]) {
      const fields = Object.fromEntries(Object.entries(e).filter(([k]) => !k.startsWith('_')));
      rows.push({ section: SEC[key].path, id: e._id, page: SITE + entryUrl(key, e), ...fields });
    }
    if (f === 'csv') {
      const cols = ['section', 'id', 'name', 'city', 'kind', 'tags', 'link', 'website', 'bgg', 'page', 'last_checked', 'image_url', 'image_credit', 'image_source_url', 'image_kind'];
      const out = [cols.join(',')].concat(rows.map((r) => [r.section, r.id, r.name, r.city || r.where || '', r.kind || (r.type || []).join('; '), r.tags || r.type || [], r.url || (r.links && r.links[0] && r.links[0][1]) || '', r.website || '', r.bgg || '', r.page, r.last_checked || '', r.image_url || '', r.image_credit || '', r.image_source_url || '', r.image_kind || ''].map(csvCell).join(',')));
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="wishiknewbgd.csv"');
      return res.status(200).send(out.join('\n') + '\n');
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).send(JSON.stringify({ source: SITE, note: 'Public information only. "page" is the entry on this site, "url" is the entry\'s own public link.', generated: new Date().toISOString(), count: rows.length, entries: rows }, null, 1));
  } catch (e) {
    console.error('data failed', e && e.message);
    return res.status(500).json({ error: 'Could not load data right now.' });
  }
}

async function llms(req, res, full) {
  try {
    const d = await allApproved();
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).send(buildLlms(d, full));
  } catch (e) {
    console.error('llms failed', e && e.message);
    return res.status(500).send('error');
  }
}

async function sitemap(req, res) {
  try {
    const d = await allApproved();
    const urls = ['/', '/start-here', '/india', '/meet-people', '/world', '/about', '/privacy', '/changes', '/whats-new', '/submit', '/guides', '/guides/ai-playtest'];
    for (const key of Object.keys(SEC)) { urls.push(`/${SEC[key].path}`); for (const e of d[key]) { if (key === 'events' && !isListedEvent(e, todayIST())) continue; urls.push(entryUrl(key, e)); } }
    urls.push(...cafeSitemapUrls());
    const full = (v) => (/^\d{4}-\d{2}(-\d{2})?$/.test(v || '') ? v : '');
    const newest = (keys) => keys.flatMap((k) => d[k].map((e) => full(e.last_checked))).filter(Boolean).sort((a, b) => a.padEnd(10, '0').localeCompare(b.padEnd(10, '0'))).pop() || '';
    const GROUP_KEYS = (g) => Object.keys(SEC).filter((k) => SEC[k].group === g);
    // Template pages have no last_checked, so they take the newest date of what they list, or a fixed date that is bumped when their copy changes.
    const STATIC = { '/start-here': '2026-12-11', '/about': '2026-12-11', '/submit': '2026-11-24', '/privacy': '2026-12-12', '/community': '2026-11-24', '/community/cafes': '2026-11-24', '/guides': GUIDES.reduce((m, g) => (g.last_checked > m ? g.last_checked : m), ''), '/whats-new': WHATS_NEW[0] ? WHATS_NEW[0].date : '' };
    const pageMod = (u) => {
      if (STATIC[u]) return STATIC[u];
      if (u === '/' || u === '/changes') return newest(Object.keys(SEC));
      if (u === '/india' || u === '/meet-people' || u === '/world') return newest(GROUP_KEYS(u === '/india' ? 'india' : u === '/world' ? 'world' : 'meet'));
      const hub = Object.keys(SEC).find((k) => u === `/${SEC[k].path}`);
      if (hub) return newest([hub]);
      const g = GUIDES.find((x) => x.url === u);
      return g ? g.last_checked : '';
    };
    const lastmod = (u) => { const key = Object.keys(SEC).find((k) => u.startsWith(`/${SEC[k].path}/`)); const e = key && d[key].find((x) => u === entryUrl(key, x)); if (u.startsWith('/community/cafes/')) return '<lastmod>2026-11-24</lastmod>'; const m = e ? full(e.last_checked) : pageMod(u); return m ? `<lastmod>${m}</lastmod>` : ''; };
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}${u}</loc>${lastmod(u)}</url>`).join('\n')}\n</urlset>\n`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).send(xml);
  } catch (e) {
    console.error('sitemap failed', e && e.message);
    return res.status(500).send('error');
  }
}
