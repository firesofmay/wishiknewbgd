import { allApproved, q, snapshotChangesList, setEntriesVersionHeader, CHANGES_SQL } from '../lib/db.js';
import { renderPage, notFound } from '../lib/render.js';
import { counts, todayIST, isListedEvent } from '../lib/model.js';
import { cafeAliasRedirect } from '../lib/community.js';
import { withRequestHost } from '../lib/site_config.js';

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
      // The edit form shows public entry fields only, so it is served from the entries this instance already holds.
      const id = Number(req.query.id);
      let row = null;
      if (Number.isInteger(id) && id > 0) {
        for (const [section, list] of Object.entries(data)) {
          const e = list.find((x) => x._id === id);
          if (!e) continue;
          const { _id, _slug, _created, ...fields } = e;
          row = { id: _id, section, slug: _slug, fields };
          break;
        }
      }
      extra.entry = row;
      extra.claim = req.query.claim === '1';
    }
    if (p === 'changes') {
      // Bundled in the release snapshot. Only the database fallback mode (no valid snapshot) reads submissions.
      let rows = await snapshotChangesList();
      if (!rows) ({ rows } = await q(CHANGES_SQL));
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
    // The /search page is not logged. Search logging happens only from the search dialog (POST /api/search-log).
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    await setEntriesVersionHeader(res); // fingerprint of the entries served, for the sync check
    // Edge cache 5 minutes, then serve the old copy while a fresh one is built in the background.
    // Events stay listed for 7 days after they end, then drop at render time. js/site.js also hides rows past data-hide-after, so a stale cached copy never keeps them.
    // Edge cache for a day, then serve the old copy while a fresh one is built in the background. Entries only change with a release, and every deploy purges the edge cache.
    // Unknown paths (404) are cached for an hour, so scanners do not invoke the function on every hit. Admin and search pages are never cached.
    // /edit is cached like other pages: it shows public entry fields only, and entries change only with a release.
    const cache = ['admin', 'search'].includes(p) ? 'no-store' : status === 404 ? 'public, max-age=0, s-maxage=3600' : status !== 200 ? 'no-store' : 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800';
    res.setHeader('Cache-Control', cache);
    res.setHeader('Server-Timing', `db;dur=${tDb - t0}, extra;dur=${tQ - tDb}, render;dur=${Date.now() - tQ}, region;desc=${process.env.VERCEL_REGION || 'local'}`);
    return res.status(status).send(html);
  } catch (e) {
    console.error('page failed', p, e && e.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).send('The directory is having a moment. Please try again shortly.');
  }
}
