// IBGDC community sheet of Indian game manufacturers -> 'manufacturers' entries.
// Only these fields are ever kept: name, kind, city, moq, blurb, url.
// Phone numbers, contact names and street addresses in the sheet are never read into the database.
import crypto from 'node:crypto';

export const SHEET_ID = '1EDNYTPjJKwY2iKEcyu2ygh6UW5nh2i2szwoYBtgS6Og';
export const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`;
export const TABS = [{ gid: '0', label: 'Manufacturers' }, { gid: '1629619418', label: 'Pouches and bags' }];

// Hand-written neutral notes and checked websites, keyed by normalised "name|city".
// Rows without an entry here get no note (the summary lists them so a note can be added).
export const OVERRIDES = {
  'nirman impresse|mumbai': { blurb: 'Offset and digital printer since 1977. A community member says they help you think through your design.', url: 'https://nirmanimpresse.in/' },
  'mohit printers|mumbai': { blurb: 'Card game printer. Reviewers call them professional and careful about card alignment.', url: 'https://mohitprinters.com/' },
  'manikandan printer|chennai': { blurb: 'Printing press. Recommended in the sheet for tuck boxes.' },
  'citi prints|chennai': { blurb: 'Printing press that has printed a published card game for a community member.' },
  'manu graphics|bengaluru': { blurb: 'Takes small runs and can also print rulebooks and boxes. One reviewer suggests being present for colour checks and reports uneven card borders and slow assembly.' },
  'nandi printers|bengaluru': { blurb: 'Long-running industrial playing card maker (bridge and poker sizes, 280 GSM stock). Costs more than smaller shops, with a higher minimum order.', url: 'https://nandiplayingcards.com/' },
  'grafi print private limited w q judge press|bengaluru': { blurb: 'Prints card and board games. One reviewer found good rates and quality, though the job took longer than first quoted.' },
  'caxton printer|hyderabad': { blurb: 'Printing press, reviewed in the sheet as high quality and efficient.' },
  'blue mount games|nagpur': { blurb: 'Makes classic games such as chess, ludo and snakes and ladders. Smaller runs possible at a higher price.' },
  'hira printers|navi mumbai': { blurb: 'Printing and packaging firm. Has made sample boxes for SHASN editions.', url: 'https://hiraprint.com/', moq: 'Limited runs on request' },
  'sharda cards pvt ltd|mumbai': { blurb: 'Playing card and game card maker with a low minimum order.', url: 'https://www.shardacards.com/' },
  'band of capes|pune': { blurb: 'Makes board and card games.', url: 'https://bandofcapes.com/' },
  'printtolio|hyderabad': { blurb: 'Pouch maker, useful for bags to hold game pieces.' },
  'prakruti|': { blurb: 'Bag and pouch maker.' },
};

export const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const PHONE = /\+?\d[\d\s().\/-]{7,}\d/g;
const noPhones = (s) => String(s || '').replace(PHONE, (m) => (m.replace(/\D/g, '').length >= 9 ? '' : m));
const clean = (s, n = 200) => noPhones(s).replace(/\s+/g, ' ').replace(/\s*,\s*$/, '').trim().slice(0, n);

export function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

// Returns { rows: [{key, slug, fields}], skipped: [reason] }
export function rowsFromTab(csv, tabLabel) {
  const all = parseCSV(csv);
  const h = all.findIndex((r) => r.some((c) => /company name/i.test(c)));
  if (h < 0) return { rows: [], skipped: [`${tabLabel}: header row not found`] };
  const head = all[h].map((c) => c.toLowerCase());
  const col = (re) => head.findIndex((c) => re.test(c));
  const ci = { name: col(/company/), city: col(/location/), kind: col(/resource/), moq: col(/moq|minimum order/) };
  const rows = [], skipped = [];
  for (const r of all.slice(h + 1)) {
    const get = (k) => (ci[k] >= 0 ? r[ci[k]] || '' : '');
    const name = clean(get('name'), 120);
    if (!name || !/[a-z]/i.test(name)) { if (r.some((c) => c.trim())) skipped.push(`${tabLabel}: a row with no company name`); continue; }
    const city = clean(get('city'), 80);
    const kind = clean(get('kind').split(/\n+/).map((x) => x.trim()).filter(Boolean).join(', ').replace(/\bPuch\b/gi, 'Pouch'), 160);
    let moq = clean(get('moq'), 80);
    if (/^(n\/?a|not sure|-)?$/i.test(moq)) moq = '';
    const key = `${norm(name)}|${norm(city)}`;
    const o = OVERRIDES[key] || {};
    const fields = { name, kind: kind || tabLabel, city: city || 'Not listed', moq: o.moq ?? moq, blurb: o.blurb || '', url: o.url || '' };
    rows.push({ key, slug: `${norm(name)} ${norm(city)}`.trim().replace(/\s+/g, '-').slice(0, 80), fields, needsNote: !o.blurb });
  }
  return { rows, skipped };
}

const MANAGED = ['name', 'kind', 'city', 'moq', 'blurb', 'url'];
export const hashFields = (f) => crypto.createHash('sha1').update(JSON.stringify(MANAGED.map((k) => f[k] ?? ''))).digest('hex');
