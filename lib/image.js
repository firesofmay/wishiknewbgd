// Image field helpers and submission URL checks. Rendering lives in ui.js.
import { lookup } from 'node:dns/promises';
import net from 'node:net';
import { SITE } from './model.js';

export const IMAGE_KEYS = ['image_url', 'image_credit', 'image_source_url', 'image_kind', 'image_fallback_url', 'image_width', 'image_height', 'image_tile'];
export const LOCAL_IMAGE = /^\/images\/[A-Za-z0-9][A-Za-z0-9._-]*\.(webp|jpg|jpeg|png|gif|avif)$/i;
export const PERSON_SECTIONS = new Set(['designers', 'artists', 'global_designers']);
export const isPerson = (section) => PERSON_SECTIONS.has(section);

const HTTPS = /^https:\/\/[^\s]+\.[^\s]+$/i;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/avif']);

export function defaultImageKind(section) {
  if (section === 'games') return 'box_art';
  if (isPerson(section)) return 'photo';
  if (section === 'events') return 'banner';
  return 'logo';
}

export function imageKind(e, section) {
  const k = String(e && e.image_kind || '').trim();
  if (k === 'box_art' || k === 'box art') return 'box_art';
  if (k === 'photo' || k === 'logo' || k === 'banner' || k === 'icon') return k;
  return defaultImageKind(section);
}

export function isDarkTile(e) {
  if (e && e.image_tile === 'dark') return true;
  const s = `${(e && e._slug) || ''} ${(e && e.slug) || ''} ${(e && e.name) || ''}`;
  return /memesys/i.test(s);
}

// Light logos that need a tinted tile rather than plain white.
export function isTintTile(e) {
  return !!(e && e.image_tile === 'tint');
}

export function isLocalImagePath(u) {
  return LOCAL_IMAGE.test(String(u || ''));
}

export function absImageUrl(u) {
  if (!u) return '';
  if (String(u).startsWith('/')) return SITE + u;
  return u;
}

export function imageAlt(e, section) {
  const name = (e && e.name) || 'this entry';
  const k = imageKind(e, section);
  if (k === 'box_art') return `Box art for ${name}`;
  if (k === 'photo') return `Portrait of ${name}`;
  if (k === 'banner') return `Banner for ${name}`;
  if (k === 'icon') return `Site icon of ${name}`;
  return `Logo of ${name}`;
}

export function defaultSize(e, section, fallback) {
  if (e && e.image_width && e.image_height) return { w: Number(e.image_width), h: Number(e.image_height) };
  if (fallback) return fallback;
  const k = imageKind(e, section);
  if (k === 'box_art') return { w: 600, h: 600 };
  if (k === 'photo') return { w: 400, h: 400 };
  return { w: 256, h: 256 };
}

function isBadIp(ip) {
  if (net.isIP(ip) === 4) {
    const [a, b] = ip.split('.').map(Number);
    if (a === 0 || a === 10 || a === 127 || a >= 224) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && (b === 168 || b === 0)) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    return false;
  }
  if (net.isIP(ip) === 6) {
    const s = ip.toLowerCase();
    if (s === '::1' || s === '::') return true;
    if (s.startsWith('fc') || s.startsWith('fd') || s.startsWith('fe80')) return true;
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(s);
    if (mapped) return isBadIp(mapped[1]);
    return false;
  }
  return true;
}

async function assertPublicHttps(url) {
  let u;
  try { u = new URL(url); } catch { throw new Error('Please enter a full https image link.'); }
  if (u.protocol !== 'https:') throw new Error('Image links must start with https://.');
  const host = u.hostname;
  if (!host || host === 'localhost' || host.endsWith('.local') || host === '0.0.0.0' || (/^\d+\.\d+\.\d+\.\d+$/.test(host) && isBadIp(host))) {
    throw new Error('That image link is not allowed.');
  }
  const ips = await lookup(host, { all: true });
  if (!ips.length || ips.some((a) => isBadIp(a.address))) throw new Error('That image link is not allowed.');
  return u.href;
}

async function safeFetch(url, headers, hops = 0) {
  if (hops > 3) throw new Error('That image link could not be checked.');
  const href = await assertPublicHttps(url);
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 8000);
  try {
    const r = await fetch(href, { method: 'GET', redirect: 'manual', headers, signal: ac.signal });
    if ([301, 302, 303, 307, 308].includes(r.status)) {
      const loc = r.headers.get('location');
      if (!loc) throw new Error('That image link could not be checked.');
      return safeFetch(new URL(loc, href).href, headers, hops + 1);
    }
    return r;
  } finally { clearTimeout(t); }
}

function typeOk(ct) {
  const t = String(ct || '').split(';')[0].trim().toLowerCase();
  return TYPES.has(t);
}

// Returns { ok: true, url } or { ok: false, error }. Empty is ok. Local /images/ paths skip the network.
export async function validateImageUrl(url) {
  const u = String(url || '').trim();
  if (!u) return { ok: true, url: '' };
  if (isLocalImagePath(u)) return { ok: true, url: u, local: true };
  if (!HTTPS.test(u)) return { ok: false, error: 'Image links must start with https:// and point to a picture (jpeg, png, webp or gif).' };
  try {
    const r = await safeFetch(u, { Range: 'bytes=0-0', 'User-Agent': 'WishIKnewBGD/1.0 (image check)' });
    if (r.status !== 200 && r.status !== 206) return { ok: false, error: 'That image link could not be opened. Please check the address.' };
    const len = Number(r.headers.get('content-length') || (r.headers.get('content-range') || '').split('/')[1] || 0);
    if (len && len > MAX_IMAGE_BYTES) return { ok: false, error: 'That image is too large. Please use a file under 3 MB.' };
    const ct = r.headers.get('content-type') || '';
    if (typeOk(ct)) { try { r.body && r.body.cancel && r.body.cancel(); } catch {} return { ok: true, url: u }; }
    const r2 = await safeFetch(u, { 'User-Agent': 'WishIKnewBGD/1.0 (image check)' });
    if (r2.status !== 200 && r2.status !== 206) return { ok: false, error: 'That image link could not be opened. Please check the address.' };
    const cl = Number(r2.headers.get('content-length') || 0);
    if (cl && cl > MAX_IMAGE_BYTES) { try { r2.body && r2.body.cancel && r2.body.cancel(); } catch {} return { ok: false, error: 'That image is too large. Please use a file under 3 MB.' }; }
    if (typeOk(r2.headers.get('content-type') || '')) { try { r2.body && r2.body.cancel && r2.body.cancel(); } catch {} return { ok: true, url: u }; }
    const buf = Buffer.from(await r2.arrayBuffer());
    if (buf.length > MAX_IMAGE_BYTES) return { ok: false, error: 'That image is too large. Please use a file under 3 MB.' };
    const magic = buf.slice(0, 12);
    const isImg = (magic[0] === 0xff && magic[1] === 0xd8)
      || (magic[0] === 0x89 && magic.toString('ascii', 1, 4) === 'PNG')
      || (magic.toString('ascii', 0, 4) === 'RIFF' && magic.toString('ascii', 8, 12) === 'WEBP')
      || magic.toString('ascii', 0, 3) === 'GIF'
      || magic.toString('ascii', 4, 8) === 'ftyp';
    if (!isImg) return { ok: false, error: 'That link does not look like an image. Please use a jpeg, png, webp or gif.' };
    return { ok: true, url: u };
  } catch (err) {
    if (err && /must start with https|not allowed|full https/.test(err.message || '')) return { ok: false, error: err.message };
    return { ok: false, error: 'That image link could not be checked. Please use a public https image.' };
  }
}
