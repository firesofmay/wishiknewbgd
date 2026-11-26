import { q, readBody, requireAdmin } from '../../lib/db.js';

// POST { submissions: [ids], subscribers: [ids], entries: [ids] } removes rows for good (spam or test data).
export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const b = readBody(req) || {};
  const ids = (a) => (Array.isArray(a) ? a.map(Number).filter((n) => Number.isInteger(n) && n > 0) : []);
  const out = {};
  out.submissions = (await q('delete from submissions where id = any($1::int[])', [ids(b.submissions)])).rowCount;
  out.subscribers = (await q('delete from newsletter_subscribers where id = any($1::int[])', [ids(b.subscribers)])).rowCount;
  out.entries = (await q('delete from entries where id = any($1::int[])', [ids(b.entries)])).rowCount;
  return res.status(200).json(out);
}
