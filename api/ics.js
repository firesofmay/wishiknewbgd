import { allApproved, setEntriesVersionHeader } from '../lib/db.js';
import { SITE, entryUrl, todayIST, announcedName } from '../lib/model.js';

// GET /events.ics (all events with announced dates) or /events.ics?e=<slug> (one event).
const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const fold = (line) => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); } out.push(s); return out.join('\r\n'); };
const day = (d) => d.replace(/-/g, '');
const next = (d) => { const t = new Date(`${d}T00:00:00Z`); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10).replace(/-/g, ''); };
export default async function handler(req, res) {
  try {
    const d = await allApproved();
    const today = todayIST();
    const one = req.query.e ? String(req.query.e) : '';
    const evs = d.events.filter((e) => e.start_date && (e.end_date || e.start_date) >= today && (!one || e._slug === one));
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wish I Knew//Board game design events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Wish I Knew: board game design events', 'X-WR-TIMEZONE:Asia/Kolkata', 'REFRESH-INTERVAL;VALUE=DURATION:P1D'];
    for (const e of evs) {
      const url = SITE + entryUrl('events', e);
      lines.push('BEGIN:VEVENT', `UID:wik-event-${e._id}-${day(e.start_date)}@wishiknewbgd.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${day(e.start_date)}`, `DTEND;VALUE=DATE:${next(e.end_date || e.start_date)}`,
        `SUMMARY:${esc(announcedName(e))}`, `LOCATION:${esc([e.venue, e.city].filter(Boolean).join(', '))}`, `DESCRIPTION:${esc(`${e.blurb || ''}\nCheck the event link before you travel: ${e.url || url}\nOn Wish I Knew: ${url}`)}`, `URL:${url}`, 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    await setEntriesVersionHeader(res);
    res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
    res.setHeader('Content-Disposition', `inline; filename="${one ? one : 'events'}.ics"`);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).send(lines.map(fold).join('\r\n') + '\r\n');
  } catch (e) {
    console.error('ics failed', e && e.message);
    return res.status(500).send('Could not build the calendar right now.');
  }
}
