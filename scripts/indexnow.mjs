#!/usr/bin/env node
// IndexNow ping: tells Bing, Yandex and other IndexNow search engines which URLs changed.
// Run it as a ship-flow step AFTER a production deploy is verified. It reads the live sitemap, so it only
// ever announces URLs that are already public. It never runs on its own.
//
//   node scripts/indexnow.mjs --dry                 show what would be sent
//   node scripts/indexnow.mjs --since 2026-12-12    send URLs whose sitemap lastmod is on or after that date
//   node scripts/indexnow.mjs --all                 send every URL in the sitemap
//   node scripts/indexnow.mjs --url /privacy --url /llms.txt   send these paths (can be repeated)
//
// Options: --site https://wishiknewbgd.com   --key-file <name>.txt (default: the only 32 hex .txt file in the repo root)
// The key is public by design: the same text is served at /<key>.txt so search engines can check we own the site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i > -1 ? args[i + 1] : undefined; };
const opts = (n) => args.flatMap((a, i) => (a === `--${n}` ? [args[i + 1]] : []));

const site = (opt('site') || 'https://wishiknewbgd.com').replace(/\/$/, '');
const host = new URL(site).host;
const keyFile = opt('key-file') || fs.readdirSync(root).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) { console.error('No IndexNow key file found in the repo root.'); process.exit(1); }
const key = keyFile.replace(/\.txt$/, '');
const keyLocation = `${site}/${keyFile}`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) { console.error(`Key file is not live at ${keyLocation} (HTTP ${live.status}). Deploy it first.`); process.exit(1); }

let urls;
if (opts('url').length) urls = opts('url').map((u) => (u.startsWith('http') ? u : site + u));
else {
  const xml = await (await fetch(`${site}/sitemap.xml`)).text();
  const entries = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] || '' }));
  if (!entries.length) { console.error('Sitemap had no URLs.'); process.exit(1); }
  const since = opt('since');
  if (flag('all') || !since) urls = entries.map((e) => e.loc);
  else urls = entries.filter((e) => !e.lastmod || e.lastmod >= since.slice(0, e.lastmod.length)).map((e) => e.loc);
  if (!flag('all') && !since) console.log('No --since given, so sending the whole sitemap (same as --all).');
}
urls = [...new Set(urls)].filter((u) => u.startsWith(site));
console.log(`${urls.length} URL(s) for ${host}`);
if (flag('dry')) { console.log(urls.slice(0, 10).join('\n') + (urls.length > 10 ? `\n... and ${urls.length - 10} more` : '')); process.exit(0); }

for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000);
  const r = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: batch }),
  });
  console.log(`batch ${i / 10000 + 1}: HTTP ${r.status} (${batch.length} URLs)`);
  if (r.status >= 400) { console.error(await r.text()); process.exitCode = 1; }
}
