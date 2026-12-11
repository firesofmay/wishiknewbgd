// Local stand-in for Vercel: serves static files and runs api/*.js handlers.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const root = process.cwd();
const types = { '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif', '.txt': 'text/plain', '.woff2': 'font/woff2' };
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'); let p = u.pathname; const query = Object.fromEntries(u.searchParams);
  let m;
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const red = cfg.redirects.find((r) => r.source === p);
  if (red) { res.statusCode = 308; res.setHeader('Location', red.destination + u.search); return res.end(); }
  const secs = 'indian-games|indian-designers|artists-and-illustrators|publishers-and-makers|make-your-game|where-to-buy|events|groups|creators|world-publishers|world-designers';
  const pages = 'india|meet-people|world|start-here|about|privacy|changes|whats-new|open-data|search|submit|edit|admin|menu';
  const fixed = { '/': ['page', { p: 'index' }], '/sitemap.xml': ['data', { f: 'sitemap' }], '/events.ics': ['ics', {}], '/data.json': ['data', { f: 'json' }], '/data.csv': ['data', { f: 'csv' }], '/search-index.json': ['data', { f: 'index' }], '/llms.txt': ['data', { f: 'llms' }], '/llms-full.txt': ['data', { f: 'llmsfull' }], '/api/search-log': ['data', { f: 'slog' }] };
  const isStatic = fs.existsSync(path.join(root, p)) && !fs.statSync(path.join(root, p)).isDirectory();
  if (fixed[p]) { Object.assign(query, fixed[p][1]); p = '/api/' + fixed[p][0]; }
  else if (p === '/guides') { query.p = 'guides'; p = '/api/page'; }
  else if ((m = p.match(/^\/guides\/([^/]+)$/))) { query.p = 'guides'; query.slug = m[1]; p = '/api/page'; }
  else if (p === '/community') { query.p = 'community'; p = '/api/page'; }
  else if (p === '/community/cafes') { query.p = 'cafes'; p = '/api/page'; }
  else if ((m = p.match(/^\/community\/cafes\/([^/]+)$/))) { query.p = 'cafes'; query.slug = m[1]; p = '/api/page'; }
  else if ((m = p.match(new RegExp(`^/(${secs})/([^/]+)$`)))) { query.p = m[1]; query.slug = m[2]; p = '/api/page'; }
  else if ((m = p.match(new RegExp(`^/(${secs}|${pages})$`)))) { query.p = m[1]; p = '/api/page'; }
  else if (!isStatic && !p.startsWith('/api/')) { query.p = '404'; p = '/api/page'; }
  if (p.startsWith('/api/')) {
    const file = path.join(root, p + '.js'); if (!fs.existsSync(file)) { res.statusCode = 404; return res.end('nf'); }
    let raw = ''; for await (const c of req) raw += c;
    req.query = query; try { req.body = raw ? JSON.parse(raw) : undefined; } catch { req.body = raw; }
    res.status = (c) => { res.statusCode = c; return res; };
    res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); return res; };
    res.send = (s) => { res.end(s); return res; };
    try { const mod = await import(pathToFileURL(file).href); await mod.default(req, res); } catch (e) { console.error(e); res.statusCode = 500; res.end(String(e)); }
    return;
  }
  const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end('nf'); }
  res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(res);
}).listen(Number(process.env.PORT || 8774), '127.0.0.1', () => console.log('dev on', process.env.PORT || 8774));
