import { q, requireToken } from '../../lib/db.js';

// GET /api/admin/digest?since=2026-11-23T00:00:00Z   (header: Authorization: Bearer <DIGEST_TOKEN>; read only)
export default async function handler(req, res) {
  if (!requireToken(req, res, ['DIGEST_TOKEN', 'ADMIN_TOKEN'])) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET.' });
  const d = req.query.since ? new Date(String(req.query.since)) : new Date(Date.now() - 864e5);
  if (isNaN(d)) return res.status(400).json({ error: 'since should be an ISO date.' });
  const since = d.toISOString();
  const subs = await q(`select id, kind, status, section, entry_id, proposed, email, note, created_at, reviewed_at from submissions where created_at > $1 or reviewed_at > $1 order by created_at`, [since]);
  const news = await q(`select id, email, source, status, created_at from newsletter_subscribers where created_at > $1 order by created_at`, [since]);
  const tot = await q(`select (select count(*)::int from submissions where status = 'pending') as pending, (select count(*)::int from newsletter_subscribers where status = 'subscribed') as subscribers`);
  return res.status(200).json({
    since, now: new Date().toISOString(),
    counts: { submissions: subs.rowCount, new_entries: subs.rows.filter((r) => r.kind === 'new').length, edits: subs.rows.filter((r) => r.kind === 'edit').length, newsletter_signups: news.rowCount, ...tot.rows[0] },
    submissions: subs.rows, newsletter_signups: news.rows,
  });
}
