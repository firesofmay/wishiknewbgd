import { q, requireAdmin, allApproved } from '../../lib/db.js';
import { todoReport } from '../../lib/todos.js';
import { guessFromSuggestion } from '../../lib/fields.js';

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  const { rows } = await q(`select s.id, s.kind, s.entry_id, s.section, s.proposed, s.original, s.email, s.created_at, s.note,
      e.fields as current from submissions s left join entries e on e.id = s.entry_id where s.status = 'pending' order by s.created_at`);
  const items = rows.map((r) => (r.kind === 'new' ? { ...r, guess: guessFromSuggestion(r.proposed) } : r));
  const st = await q(`select
    (select count(*)::int from newsletter_subscribers where status = 'subscribed') as subscribers,
    (select count(*)::int from newsletter_subscribers where created_at > now() - interval '1 day') as subscribers_24h,
    (select count(*)::int from submissions where created_at > now() - interval '1 day') as submissions_24h,
    (select count(*)::int from entries where status = 'approved') as entries`);
  const todos = todoReport(await allApproved());
  return res.status(200).json({ pending: items, stats: st.rows[0], todos });
}
