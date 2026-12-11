// Anonymous search log. Stores only: time, the query text (trimmed, lowercased, max 100 chars), result count,
// type filter, where it was typed (dialog or page), the clicked result path, and which environment wrote it.
// It never stores an IP address, user agent or cookie. The network address is hashed in memory only, to rate limit,
// and is never written to the database.
import { q, ipHash, readBody } from './db.js';
import { isTrackedHost, requestHost } from './site_config.js';

export const SEARCH_LOG_SQL = `create table if not exists search_log (
  id bigserial primary key,
  ts timestamptz not null default now(),
  q text not null,
  n integer,
  type text not null default '',
  src text not null,
  click text,
  env text not null default 'production'
);
create index if not exists search_log_ts_idx on search_log (ts);`;

export const KEEP_DAYS = 180;
const MAX_LEN = 100;
const PER_MIN = 40;          // per client, per server instance
const GLOBAL_PER_MIN = 300;  // across everyone, enforced in the insert itself

export function cleanQuery(s) {
  let t = String(s == null ? '' : s).normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (t.length > MAX_LEN) t = t.slice(0, MAX_LEN).trim();
  return t;
}
// Anything that looks like contact details or a pasted link is dropped instead of stored.
export const looksPersonal = (t) => /@/.test(t) || /(?:\d[\s().+-]*){9,}/.test(t) || /https?:\/\/|www\./.test(t);

const CLICK_RE = /^\/[A-Za-z0-9\-_/.#?=&%+~:,@!$'()*;]{0,199}$/;
const small = new Map();   // client hash -> { t, n }
const recent = new Map();  // dedupe key -> time
let lastPurge = 0;         // retention sweep, at most every 6 hours per server instance

function allow(hash, key) {
  const now = Date.now();
  if (small.size > 5000) small.clear();
  if (recent.size > 5000) recent.clear();
  const s = small.get(hash);
  if (!s || now - s.t > 60000) small.set(hash, { t: now, n: 1 });
  else if (++s.n > PER_MIN) return false;
  const last = recent.get(key);
  if (last && now - last < 4000) return false;
  recent.set(key, now);
  return true;
}

// Returns { ok, why }. Never throws.
export async function logSearch(row, hash = 'none') {
  try {
    const text = cleanQuery(row.q);
    if (text.length < 2) return { ok: false, why: 'short' };
    if (looksPersonal(text)) return { ok: false, why: 'personal' };
    const src = row.src === 'page' ? 'page' : row.src === 'dialog' ? 'dialog' : '';
    if (!src) return { ok: false, why: 'src' };
    const nRaw = Number(row.n);
    const n = Number.isInteger(nRaw) && nRaw >= 0 && nRaw <= 99999 ? nRaw : null;
    const type = String(row.type || '').replace(/[^A-Za-z ]/g, '').slice(0, 30);
    let click = null;
    if (row.click) { click = String(row.click); if (!CLICK_RE.test(click) || click.startsWith('//')) return { ok: false, why: 'click' }; }
    if (!allow(hash, `${src}|${text}|${click || ''}`)) return { ok: false, why: 'rate' };
    const env = process.env.VERCEL_ENV === 'production' ? 'production' : process.env.VERCEL_ENV || 'local';
    const r = await q(`insert into search_log (q, n, type, src, click, env)
      select $1, $2, $3, $4, $5, $6 where (select count(*) from search_log where ts > now() - interval '1 minute') < ${GLOBAL_PER_MIN}`, [text, n, type, src, click, env]);
    if (Date.now() - lastPurge > 6 * 3600 * 1000) { lastPurge = Date.now(); await q(`delete from search_log where ts < now() - interval '${KEEP_DAYS} days'`); }
    return r.rowCount ? { ok: true } : { ok: false, why: 'global' };
  } catch (e) {
    console.error('search log failed', e && e.message);
    return { ok: false, why: 'error' };
  }
}

// POST /api/search-log (rewritten to api/data.js?f=slog). Always answers 204 so the page never waits or errors.
export async function handleLog(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST.' }); }
  const origin = req.headers.origin;
  if (origin) { let h = ''; try { h = new URL(origin).host; } catch { /* ignore */ } if (h !== req.headers.host) return res.status(403).json({ error: 'Not allowed.' }); }
  else if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') return res.status(403).json({ error: 'Not allowed.' });
  if (!isTrackedHost(requestHost(req))) return res.status(204).end();  // previews and forks are not logged
  const b = readBody(req);
  if (!b) return res.status(204).end();
  await logSearch({ q: b.q, n: b.n, type: b.type, src: b.src, click: b.click }, ipHash(req));
  return res.status(204).end();
}

// For the admin digest: top queries, queries that found nothing, and the most clicked results.
export async function searchReport(days = 7, env = 'production', limit = 25) {
  const d = Math.min(Math.max(parseInt(days, 10) || 7, 1), KEEP_DAYS);
  const lim = Math.min(Math.max(parseInt(limit, 10) || 25, 1), 100);
  const where = `ts > now() - ($1 || ' days')::interval and env = $2`;
  const args = [String(d), env];
  const tot = await q(`select count(*) filter (where click is null)::int as searches, count(*) filter (where click is not null)::int as clicks,
    count(distinct q) filter (where click is null)::int as distinct_queries from search_log where ${where}`, args);
  const top = await q(`select q, count(*)::int as searches, round(avg(n))::int as avg_results, count(*) filter (where n = 0)::int as zero_result_searches
    from search_log where ${where} and click is null group by q order by searches desc, q limit ${lim}`, args);
  const zero = await q(`select q, count(*)::int as searches, max(ts) as last_seen
    from search_log where ${where} and click is null and n = 0 group by q order by searches desc, last_seen desc limit ${lim}`, args);
  const clicks = await q(`select click as path, count(*)::int as clicks from search_log where ${where} and click is not null group by click order by clicks desc, click limit ${lim}`, args);
  const bySrc = await q(`select src, count(*)::int as searches from search_log where ${where} and click is null group by src order by src`, args);
  return { days: d, env, ...tot.rows[0], by_source: Object.fromEntries(bySrc.rows.map((r) => [r.src, r.searches])), top_queries: top.rows, zero_result_queries: zero.rows, top_clicked: clicks.rows };
}
