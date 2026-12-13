import { q, readBody, isBot, ipHash, tooMany } from '../lib/db.js';
import { addContact } from '../lib/notify.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST.' }); }
  const b = readBody(req);
  if (!b) return res.status(400).json({ error: 'Could not read the form.' });
  if (isBot(b)) return res.status(200).json({ ok: true });
  // Preview deployments share the production database, so they answer ok without saving anything.
  if (process.env.VERCEL_ENV === 'preview') return res.status(200).json({ ok: true, preview: true });
  const email = String(b.email || '').trim().toLowerCase().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  const hash = ipHash(req);
  try {
    if (await tooMany('newsletter_subscribers', hash, 10)) return res.status(429).json({ error: 'Too many sign-ups from here. Please try again later.' });
    const r = await q(`insert into newsletter_subscribers (email, source, ip_hash) values ($1,$2,$3)
      on conflict (email) do update set status = 'subscribed' returning (xmax = 0) as created`, [email, String(b.source || 'home').slice(0, 40), hash]);
    const created = r.rows[0].created;
    const n = created ? await addContact(email) : 'existing';
    console.log('subscriber', created ? 'added' : 'existing', 'resend', n);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('subscribe failed', e && e.message);
    return res.status(500).json({ error: 'Could not sign you up right now. Please try again in a minute.' });
  }
}
