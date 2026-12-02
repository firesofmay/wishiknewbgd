// Local checks for the 7-day event keep window. Run: node scripts/test_event_dates.js
import {
  todayIST, addDaysISO, EVENT_KEEP_DAYS, eventCloseDate, eventKeepUntil,
  eventExpired, eventRecentlyPast, isListedEvent, occurrences, schedule, longDate,
} from '../lib/model.js';

let failed = 0;
function eq(name, got, want) {
  const a = JSON.stringify(got), b = JSON.stringify(want);
  if (a !== b) { console.error('FAIL', name, 'got', got, 'want', want); failed += 1; }
  else console.log('ok', name);
}

eq('keep days', EVENT_KEEP_DAYS, 7);
eq('addDays month roll', addDaysISO('2026-12-04', 7), '2026-12-11');
eq('addDays year roll', addDaysISO('2026-12-25', 7), '2027-01-01');
eq('addDays bad', addDaysISO('Dec 4', 7), '');

eq('todayIST fixed', todayIST(Date.parse('2026-12-02T06:31:00Z')), '2026-12-02'); // 12:01 IST
eq('todayIST before midnight IST', todayIST(Date.parse('2026-12-01T18:29:00Z')), '2026-12-01');
eq('todayIST after midnight IST', todayIST(Date.parse('2026-12-01T18:30:00Z')), '2026-12-02');

const cept = { name: 'CEPT Winter Exhibition 2026', start_date: '2026-11-24', end_date: '2026-12-04', date_status: 'announced' };
eq('close uses end', eventCloseDate(cept), '2026-12-04');
eq('keep until', eventKeepUntil(cept), '2026-12-11');
eq('during event', eventExpired(cept, '2026-12-02'), false);
eq('during not recent', eventRecentlyPast(cept, '2026-12-02'), false);
eq('listed during', isListedEvent(cept, '2026-12-02'), true);
eq('occ during', occurrences(cept, '2026-12-02').map((o) => o.status), ['announced']);

eq('day after end is recent', eventRecentlyPast(cept, '2026-12-05'), true);
eq('not expired on Dec 5', eventExpired(cept, '2026-12-05'), false);
eq('occ past on Dec 5', occurrences(cept, '2026-12-05').map((o) => o.status), ['past']);
eq('listed on last keep day', isListedEvent(cept, '2026-12-11'), true);
eq('occ past on last keep day', occurrences(cept, '2026-12-11').map((o) => o.status), ['past']);
eq('expired day after keep', eventExpired(cept, '2026-12-12'), true);
eq('not listed after keep', isListedEvent(cept, '2026-12-12'), false);
eq('no occ after keep', occurrences(cept, '2026-12-12'), []);

const startOnly = { name: 'One day', start_date: '2026-11-20', end_date: '', date_status: 'announced' };
eq('close falls back to start', eventCloseDate(startOnly), '2026-11-20');
eq('keep from start', eventKeepUntil(startOnly), '2026-11-27');
eq('expired after start+7', eventExpired(startOnly, '2026-11-28'), true);
eq('listed on start+7', isListedEvent(startOnly, '2026-11-27'), true);

const undated = { name: 'GAMX', date_status: 'recurring' };
eq('undated never expires', eventExpired(undated, '2026-12-02'), false);
eq('undated stays listed', isListedEvent(undated, '2026-12-02'), true);
eq('undated not in dated schedule', schedule([undated], '2026-12-02').recurring.map((e) => e.name), ['GAMX']);

const ttrpg = { name: 'TTRPGCon', start_date: '2026-08-08', end_date: '2026-08-09', date_status: 'expected', expected_months: '8' };
eq('series edition expired', eventExpired(ttrpg, '2026-12-02'), true);
eq('series still listed', isListedEvent(ttrpg, '2026-12-02'), true);
const tOcc = occurrences(ttrpg, '2026-12-02');
eq('series occ is expected next year', tOcc.map((o) => [o.status, o.ym]), [['expected', '2027-08']]);

const recently = { name: 'Last week', start_date: '2026-11-28', end_date: '2026-11-28' };
eq('recent one-off listed', isListedEvent(recently, '2026-12-02'), true);
eq('recent one-off is past', occurrences(recently, '2026-12-02')[0].status, 'past');
eq('longDate past has no expected', /expected/.test(longDate(occurrences(recently, '2026-12-02')[0])), false);

if (failed) { console.error(failed, 'failed'); process.exit(1); }
console.log('all checks passed');
