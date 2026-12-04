// What each section's entries look like, used to validate edits and new entries.
// v0.4 adds: last_checked (set on approval, not editable), sources, and per-section fields from the design handoff.
export const IMAGE_KEYS = ['image_url', 'image_credit', 'image_source_url', 'image_kind', 'image_fallback_url', 'image_width', 'image_height', 'image_tile'];
export const LOCAL_IMAGE = /^\/images\/[A-Za-z0-9][A-Za-z0-9._-]*\.(webp|jpg|jpeg|png|gif|avif)$/i;
const IMAGE = { image_url: 'u', image_credit: 's', image_source_url: 'u', image_kind: 's', image_fallback_url: 'c', image_width: 'c', image_height: 'c', image_tile: 'c' };
const COMMON = { sources: 'a', last_checked: 'c', ...IMAGE };
export const SHAPES = {
  events: { name: 's', kind: 's', city: 's', when: 's', next: 's', blurb: 'l', url: 'u', links: 'k', tags: 'a', start_date: 'd', end_date: 'd', venue: 's', region: 's', date_status: 's', expected_months: 's', expected_label: 's', ...COMMON },
  communities: { name: 's', kind: 's', city: 's', blurb: 'l', join: 's', url: 'u', links: 'k', tags: 'a', ...COMMON },
  games: { name: 's', designers: 'a', publisher: 's', year: 'y', blurb: 'l', url: 'u', website: 'u', bgg: 'u', tags: 'a', style: 's', players: 's', play_time: 's', weight: 's', availability: 's', box_art: 'u', spotlight: 'b', ...COMMON },
  designers: { name: 's', city: 's', role: 's', games: 'a', links: 'k', photo: 'u', ...COMMON },
  artists: { name: 's', city: 's', role: 's', games: 'a', blurb: 'l', url: 'u', links: 'k', photo: 'u', contact: 's', ...COMMON },
  india_orgs: { name: 's', kind: 's', city: 's', blurb: 'l', url: 'u', tags: 'a', accepts_pitches: 's', logo: 'u', ...COMMON },
  stores: { name: 's', kind: 's', city: 's', blurb: 'l', url: 'u', tags: 'a', featured: 'b', ...COMMON },
  global_publishers: { name: 's', where: 's', known: 's', url: 'u', accepts_pitches: 's', ...COMMON },
  global_designers: { name: 's', where: 's', known: 's', url: 'u', ...COMMON },
  creators: { name: 's', who: 's', type: 'a', region: 's', blurb: 'l', url: 'u', frequency: 's', ...COMMON },
  manufacturers: { name: 's', kind: 's', city: 's', moq: 's', blurb: 'l', url: 'u', ...COMMON },
};
export const LABELS = {
  name: 'Name', kind: 'Kind', city: 'City', when: 'When it happens', next: 'Next edition', blurb: 'Description', url: 'Link', website: 'Official website', bgg: 'BoardGameGeek page',
  tags: 'Tags (comma separated)', join: 'How to join', designers: 'Designers (comma separated)', publisher: 'Publisher', year: 'Year',
  role: 'Role', games: 'Games (comma separated)', links: 'Links (one per line: Label | https://...)', where: 'Based in', known: 'Known for',
  type: 'Type (comma separated)', region: 'Region (India or Global)', who: 'Who', featured: 'Featured', moq: 'Minimum order (MOQ)',
  sources: 'Sources (comma separated links or names)', start_date: 'Start date (YYYY-MM-DD)', end_date: 'End date (YYYY-MM-DD)', venue: 'Venue',
  date_status: 'Date status (announced, expected or recurring)', expected_months: 'Usual months (numbers, comma separated, e.g. 6, 12)', expected_label: 'Usual timing label (e.g. Late Jan)',
  style: 'Style', players: 'Players', play_time: 'Play time', weight: 'Weight', availability: 'Availability (available, preorder, in playtesting, in development, or festival showcase)', box_art: 'Box art image link (from the publisher)',
  spotlight: 'Spotlight', photo: 'Photo link (from the person)', accepts_pitches: 'Accepting pitches (yes, no, or how)', logo: 'Logo link (from the publisher)', frequency: 'How often',
  image_url: 'Image URL', image_credit: 'Image credit',
  contact: 'Contact (write as name at domain dot com)',
};
const S = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const URLRE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

// Turn raw form input (strings) or JSON into clean fields for a section. Throws on bad input.
export function cleanFields(section, input, base = {}) {
  const shape = SHAPES[section];
  if (!shape) throw new Error('Unknown section.');
  const out = {};
  for (const [k, t] of Object.entries(shape)) {
    let v = input[k];
    if (v === undefined || t === 'c') { if (base[k] !== undefined) out[k] = base[k]; continue; }
    if (t === 's') out[k] = S(v, 200);
    else if (t === 'l') out[k] = S(v, 1200);
    else if (t === 'u') {
      v = S(v, 500);
      if (k === 'image_url' || k === 'image_fallback_url') {
        if (v && !LOCAL_IMAGE.test(v) && !/^https:\/\/[^\s]+\.[^\s]+$/i.test(v)) throw new Error('Image links must start with https:// or be a site image path.');
      } else if (v && !URLRE.test(v)) throw new Error('Links should start with https://');
      out[k] = v;
    }
    else if (t === 'a') out[k] = (Array.isArray(v) ? v : String(v).split(',')).map((x) => S(x, 80)).filter(Boolean).slice(0, 20);
    else if (t === 'y') { v = S(v, 4); if (v && !/^(19|20)\d\d$/.test(v)) throw new Error('Year should look like 2024.'); out[k] = v ? Number(v) : null; }
    else if (t === 'b') out[k] = base[k] ?? false; // not editable by visitors
    else if (t === 'c') { if (base[k] !== undefined) out[k] = base[k]; } // set by the review flow
    else if (t === 'd') { v = S(v, 10); if (v && !/^20\d\d-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/.test(v)) throw new Error('Dates should look like 2026-12-05.'); out[k] = v; }
    else if (t === 'k') {
      const lines = Array.isArray(v) ? v.map((x) => (Array.isArray(x) ? x.join(' | ') : String(x))) : String(v).split('\n');
      out[k] = lines.map((l) => l.split('|').map((x) => x.trim())).filter((p) => p[0] && p[1]).slice(0, 8).map(([l, u]) => {
        if (!URLRE.test(u)) throw new Error('Links should start with https://');
        return [S(l, 60), S(u, 500)];
      });
    }
  }
  if (out.contact) {
    out.contact = String(out.contact).replace(/([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+)/g, (_, local, domain) => `${local} at ${domain.replace(/\./g, ' dot ')}`).replace(/@/g, ' at ').replace(/\s+/g, ' ').trim();
  }
  if (!out.name || out.name.length < 2) throw new Error('Please add a name.');
  return out;
}

export function fieldToText(t, v) {
  if (v === null || v === undefined) return '';
  if (t === 'a') return v.join(', ');
  if (t === 'k') return v.map((p) => p.join(' | ')).join('\n');
  return String(v);
}

// Best guess at turning a "Suggest an entry" form into fields for a section.
const TYPE_TO_SECTION = { event: 'events', group: 'communities', game: 'games', designer: 'designers', artist: 'artists', publisher: 'india_orgs', store: 'stores', follow: 'creators' };
// A suggestion may carry a reviewed section and ready-made fields (p.section, p.fields); those win.
export function guessFromSuggestion(p) {
  const section = SHAPES[p.section] ? p.section : TYPE_TO_SECTION[p.type] || 'india_orgs';
  const shape = SHAPES[section];
  const pre = p.fields && typeof p.fields === 'object' ? p.fields : {};
  const f = {};
  for (const [k, t] of Object.entries(shape)) {
    if (pre[k] !== undefined) f[k] = pre[k];
    else if (k === 'name') f[k] = p.name || '';
    else if (k === 'url') f[k] = p.link || '';
    else if (k === 'city' || k === 'where') f[k] = p.city || '';
    else if (k === 'blurb' || k === 'known' || k === 'role') f[k] = p.notes || '';
    else if (t === 'a') f[k] = [];
    else if (t === 'k') f[k] = p.link ? [['Website', p.link]] : [];
    else if (t === 'y') f[k] = null;
    else if (t === 'b') f[k] = false;
    else f[k] = '';
  }
  if (p.image_url && !f.image_url) f.image_url = p.image_url;
  if (p.image_credit && !f.image_credit) f.image_credit = p.image_credit;
  if (f.image_url && !f.image_source_url) f.image_source_url = /^https:\/\//i.test(f.image_url) ? f.image_url : (p.link || '');
  if (f.image_url && !f.image_kind) {
    if (section === 'games') f.image_kind = 'box_art';
    else if (section === 'designers' || section === 'artists' || section === 'global_designers') f.image_kind = 'photo';
    else if (section === 'events') f.image_kind = 'banner';
    else f.image_kind = 'logo';
  }
  return { section, fields: f };
}
