import { allApproved, q, ipHash, setEntriesVersionHeader } from '../lib/db.js';
import { logSearch } from '../lib/search_log.js';
import { renderPage, notFound } from '../lib/render.js';
import { counts, todayIST, isListedEvent } from '../lib/model.js';
import { cafeAliasRedirect } from '../lib/community.js';
import { withRequestHost, isTrackedHost, requestHost } from '../lib/site_config.js';

export default function handler(req, res) {
  return withRequestHost(req, () => handle(req, res));
}

async function handle(req, res) {
  const p = String(req.query.p || 'index').replace(/\.html$/, '');
  const slug = req.query.slug ? String(req.query.slug) : '';
  const t0 = Date.now();
  try {
    const data = await allApproved();
    const tDb = Date.now();
    const extra = { slug };
    if (p === 'edit') {
      const id = Number(req.query.id);
      if (Number.isInteger(id) && id > 0) {
        const { rows } = await q(`select id, section, slug, fields from entries where id = $1 and status = 'approved'`, [id]);
        extra.entry = rows[0] || null;
      }
      extra.claim = req.query.claim === '1';
    }
    if (p === 'changes') {
      const { rows } = await q(`select s.kind, s.section, s.reviewed_at, e.slug, coalesce(e.fields->>'name', s.proposed->>'name') as name
        from submissions s left join entries e on e.id = s.entry_id where s.status = 'approved' and s.reviewed_at is not null order by s.reviewed_at desc limit 60`);
      extra.changes = rows;
    }
    if (p === 'search') { extra.q = String(req.query.q || '').slice(0, 100); extra.type = String(req.query.type || '').slice(0, 30); }
    if (p === 'cafes' && slug) {
      const to = cafeAliasRedirect(slug);
      if (to) {
        res.setHeader('Location', to);
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400');
        return res.status(301).end();
      }
    }
    const tQ = Date.now();
    if (p === 'events' && slug) {
      const e = data.events.find((x) => x._slug === slug);
      if (e && !isListedEvent(e, todayIST())) {
        res.setHeader('Location', '/events');
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800');
        return res.status(302).end();
      }
    }
    let html = renderPage(p, data, extra), status = 200;
    if (!html) { html = notFound(counts(data)); status = 404; }
    // Anonymous search log for the /search page. Skipped for crawlers and for searches the dialog already logged (s=d).
    if (p === 'search' && status === 200 && extra.q && req.method === 'GET' && req.query.s !== 'd' && isTrackedHost(requestHost(req)) && !/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i.test(String(req.headers['user-agent'] || ''))) {
      await logSearch({ q: extra.q, n: extra.found, type: extra.foundType, src: 'page' }, ipHash(req));
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    await setEntriesVersionHeader(res); // fingerprint of the entries served, for the sync check
    // Edge cache 5 minutes, then serve the old copy while a fresh one is built in the background.
    // Events stay listed for 7 days after they end, then drop at render time. js/site.js also hides rows past data-hide-after, so a stale cached copy never keeps them.
    // Edge cache for a day, then serve the old copy while a fresh one is built in the background. Entries only change with a release, and every deploy purges the edge cache.
    // Unknown paths (404) are cached for an hour, so scanners do not invoke the function on every hit. Admin, edit and search pages are never cached.
    const cache = ['admin', 'edit', 'search'].includes(p) ? 'no-store' : status === 404 ? 'public, max-age=0, s-maxage=3600' : status !== 200 ? 'no-store' : 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800';
    res.setHeader('Cache-Control', cache);
    res.setHeader('Server-Timing', `db;dur=${tDb - t0}, extra;dur=${tQ - tDb}, render;dur=${Date.now() - tQ}, region;desc=${process.env.VERCEL_REGION || 'local'}`);
    return res.status(status).send(html);
  } catch (e) {
    console.error('page failed', p, e && e.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).send('The directory is having a moment. Please try again shortly.');
  }
}
