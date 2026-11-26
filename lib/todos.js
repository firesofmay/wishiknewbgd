// Facts the site does not know yet. These are never shown to visitors (the row or sentence is hidden);
// the list is only for the owner: /admin (behind ADMIN_TOKEN) and research/v04_todos.md (scripts_todo_report.mjs).
import { SEC, entryUrl, SITE } from './model.js';

const isPublisher = (o) => (o.tags || []).includes('publisher');

export function todoReport(d) {
  const groups = {};
  const add = (field, where, section, e) => {
    const g = (groups[field] = groups[field] || { field, where, items: [] });
    g.items.push(e ? { name: e.name, url: SITE + entryUrl(section, e), id: e._id } : { name: section });
  };
  for (const g of d.games) {
    if (!g.players) add('players', 'Game page facts row "Players" (hidden)', 'games', g);
    if (!g.play_time) add('play_time', 'Game page facts row "Play time" (hidden)', 'games', g);
    if (!g.weight) add('weight', 'Game page facts row "Weight" (hidden)', 'games', g);
  }
  for (const o of d.india_orgs) if (isPublisher(o) && !o.accepts_pitches) add('accepts_pitches', 'Publisher page row and game page publisher card "Accepting pitches" (hidden)', 'india_orgs', o);
  for (const o of d.global_publishers) if (!o.accepts_pitches) add('accepts_pitches', 'Publisher page row and game page publisher card "Accepting pitches" (hidden)', 'global_publishers', o);
  for (const c of d.creators) if ((c.type || []).includes('Newsletter') && !c.frequency) add('frequency (newsletter)', 'Creator page row "How often" (hidden)', 'creators', c);
  for (const k of Object.keys(SEC)) for (const e of d[k]) {
    if (!e.last_checked) add('last_checked', 'Entry page "Checked" badge and row (hidden)', k, e);
    if (!(e.sources && e.sources.length) && !e.url && !(e.links && e.links.length) && k !== 'manufacturers') add('sources', 'Entry page "Sources:" line (hidden)', k, e);
  }
  add('newsletter frequency (site)', 'Home newsletter card sentence "how often" (removed)', 'Home page /');
  add('contributor credits', 'About page "Contributors" block (removed)', 'About page /about');
  const hidden = [
    ['availability (games)', '"Available now" chip on Indian games is hidden; "On preorder" not shown.', d.games.filter((g) => !g.availability).length],
    ['box_art (games)', 'Only from the publisher. Until then every game shows the dye fallback cover.', d.games.filter((g) => !g.box_art).length],
    ['photo (designers)', 'Only from the person. Until then initials on the dye tile.', d.designers.filter((x) => !x.photo).length],
    ['logo (publishers)', 'Only from the publisher. Until then the section icon.', d.india_orgs.filter((x) => !x.logo).length],
    ['last issue link (newsletter)', '"Read the last issue" hidden until the first issue exists.', 1],
  ].map(([field, why, n]) => ({ field, why, n }));
  return { fields: Object.values(groups), fallbacks: hidden };
}
