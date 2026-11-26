// Optional email hooks. Both do nothing until RESEND_API_KEY is set on the project.
async function resend(path, body) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'skipped';
  try {
    const r = await fetch(`https://api.resend.com${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return r.ok ? 'sent' : `failed ${r.status}`;
  } catch {
    return 'failed';
  }
}

export function notifySubmission(row) {
  const lines = [`Kind: ${row.kind}`, `Section: ${row.section || ''}`, `Entry id: ${row.entry_id || ''}`, '', JSON.stringify(row.proposed, null, 2), '', 'Review it on /admin.'];
  return resend('/emails', {
    from: process.env.RESEND_FROM || 'Wish I Knew <onboarding@resend.dev>',
    to: [process.env.NOTIFY_TO || 'wishiknewbgd@gmail.com'],
    subject: `New ${row.kind === 'edit' ? 'edit' : 'suggestion'}: ${row.proposed.name || ''}`,
    text: lines.join('\n'),
  });
}

// Adds a newsletter subscriber to Resend contacts, in a segment if RESEND_SEGMENT_ID is set.
export function addContact(email) {
  const seg = process.env.RESEND_SEGMENT_ID;
  return resend('/contacts', seg ? { email, unsubscribed: false, segments: [{ id: seg }] } : { email, unsubscribed: false });
}
