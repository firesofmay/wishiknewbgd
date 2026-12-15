// Build-time import: content/data-sources/*.md (one ```yaml block per entry) -> data/<out>.json + api/_data/<out>.js.
// data/ and content/ are build inputs and are never deployed; api/_data/ is bundled into the page function only,
// so there is no public bulk file. Fails loudly (exit 1) on any bad entry instead of skipping it.
// Usage: node scripts/import-community-data.mjs [datasetKey...]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATASETS } from './community-data.config.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (ds, where, msg) => errors.push(`${ds.file}: ${where}: ${msg}`);

// Strict flat YAML: every line is `key: "string"` (JSON-style escapes) or `key: bare`. Anything else is an error.
function parseBlock(ds, text, at) {
  const o = {};
  text.split('\n').forEach((line, i) => {
    if (!line.trim() || line.trim().startsWith('#')) return;
    const m = /^([a-z][a-z0-9_]*):\s*(.*)$/.exec(line);
    if (!m) return fail(ds, `line ${at + i + 1}`, `cannot parse "${line}"`);
    let v = m[2].trim();
    if (v.startsWith('"')) {
      try { v = JSON.parse(v); } catch { return fail(ds, `line ${at + i + 1}`, `bad quoted string ${v}`); }
    } else if (v.startsWith("'")) {
      if (!v.endsWith("'")) return fail(ds, `line ${at + i + 1}`, 'unterminated string');
      v = v.slice(1, -1).replace(/''/g, "'");
    }
    if (m[1] in o) fail(ds, `line ${at + i + 1}`, `duplicate key ${m[1]}`);
    o[m[1]] = v;
  });
  return o;
}

function importDataset(ds) {
  const md = readFileSync(join(ROOT, 'content/data-sources', ds.file), 'utf8');
  const lines = md.split('\n');
  const out = [];
  let section = '';
  for (let i = 0; i < lines.length; i++) {
    if (/^## /.test(lines[i])) section = lines[i].slice(3).trim();
    if (lines[i].trim() !== '```yaml') continue;
    const start = i + 1; let j = start;
    while (j < lines.length && lines[j].trim() !== '```') j++;
    if (j >= lines.length) { fail(ds, `line ${i + 1}`, 'unclosed yaml block'); break; }
    const e = parseBlock(ds, lines.slice(start, j).join('\n'), start);
    e._section = section;
    out.push(e);
    i = j;
  }
  for (const e of out) {
    const fx = (ds.fixes || {})[e.id];
    for (const [k, [from, to]] of Object.entries(fx || {})) {
      if (e[k] !== from) fail(ds, `id ${e.id}`, `fix for ${k} expected "${from}" but the file has "${e[k]}"; review the fix`);
      else e[k] = to;
    }
  }
  const imgs = ds.images ? JSON.parse(readFileSync(join(ROOT, ds.images), 'utf8')) : {};
  for (const e of out) for (const kind of ['icon', 'hero']) {
    const im = imgs[`${e.id}|${kind}`];
    if (im && im.source_url === e[`${kind === 'icon' ? 'icon' : 'hero_image'}_url`]) e[`_${kind}`] = { src: im.src, w: im.w, h: im.h, via: im.via, source_url: im.source_url };
  }
  const seen = new Set();
  for (const e of out) {
    const where = `id ${e.id || '(none)'}`;
    for (const k of ds.required || []) if (!String(e[k] ?? '').trim()) fail(ds, where, `missing required ${k}`);
    for (const k of ds.empty || []) if (String(e[k] ?? '').trim()) fail(ds, where, `${k} must be empty (no street addresses or phone numbers on the site)`);
    if (e.id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)) fail(ds, where, 'id is not a URL-safe slug');
    if (seen.has(e.id)) fail(ds, where, 'duplicate id'); seen.add(e.id);
    for (const k of ds.urls || []) if (e[k] && !/^https:\/\/[^\s]+$/.test(e[k])) fail(ds, where, `${k} must start with https: ${e[k]}`);
    for (const k of ds.numbers || []) {
      if (e[k] === undefined || e[k] === '') continue;
      const n = Number(e[k]);
      if (!Number.isFinite(n)) fail(ds, where, `${k} is not a number: ${e[k]}`); else e[k] = n;
    }
    for (const [k, allowed] of Object.entries(ds.enums || {})) if (e[k] && !allowed.includes(e[k])) fail(ds, where, `${k} "${e[k]}" is not one of ${allowed.join(' | ')}`);
    if ('latitude' in e && typeof e.latitude === 'number' && (e.latitude < 6 || e.latitude > 37 || e.longitude < 68 || e.longitude > 98)) fail(ds, where, `coordinates outside India: ${e.latitude}, ${e.longitude}`);
  }
  // featured: ids listed in rank order (1 = first). Written as _rank; pages show ranked entries first
  // inside each group, filter and "more in this city" list. File order is kept for everything else.
  (ds.featured || []).forEach((id, i) => {
    const e = out.find((x) => x.id === id);
    if (!e) fail(ds, `featured ${id}`, 'featured id is not in the file');
    else if (e._rank) fail(ds, `featured ${id}`, 'listed twice in featured');
    else e._rank = i + 1;
  });
  if (ds.expected && out.length !== ds.expected) fail(ds, 'count', `expected ${ds.expected} entries, found ${out.length}`);
  const aliases = ds.aliases || {};
  const ids = new Set(out.map((x) => x.id));
  for (const [from, to] of Object.entries(aliases)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(from)) fail(ds, `alias ${from}`, 'alias id is not a URL-safe slug');
    if (ids.has(from)) fail(ds, `alias ${from}`, 'alias id still has an entry; remove the old entry or drop the alias');
    if (!ids.has(to)) fail(ds, `alias ${from}`, `target id ${to} is not in the file`);
  }
  out._aliases = aliases;
  return out;
}

const want = process.argv.slice(2);
const results = {};
for (const ds of DATASETS.filter((d) => !want.length || want.includes(d.key))) results[ds.key] = [ds, importDataset(ds)];
if (errors.length) { console.error(`Import FAILED with ${errors.length} problem(s):\n- ${errors.join('\n- ')}`); process.exit(1); }
mkdirSync(join(ROOT, 'data'), { recursive: true });
mkdirSync(join(ROOT, 'api/_data'), { recursive: true });
for (const [key, [ds, list]] of Object.entries(results)) {
  writeFileSync(join(ROOT, 'data', `${ds.out}.json`), JSON.stringify(list, null, 1) + '\n');
  writeFileSync(join(ROOT, 'api/_data', `${ds.out}.js`), `// Generated by scripts/import-community-data.mjs from content/data-sources/${ds.file}. Do not edit by hand.\nexport default ${JSON.stringify(list)};\n`);
  if (list._aliases) {
    writeFileSync(join(ROOT, 'api/_data', `${ds.out}_aliases.js`), `// Generated by scripts/import-community-data.mjs. Do not edit by hand.\nexport default ${JSON.stringify(list._aliases)};\n`);
  }
  console.log(`${key}: ${list.length} entries -> data/${ds.out}.json, api/_data/${ds.out}.js`);
}
