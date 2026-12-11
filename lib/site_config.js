import { AsyncLocalStorage } from 'node:async_hooks';

// Public site settings that are safe to commit. Every value is public by design (it ends up in page HTML).
// Each can also be set as a Vercel environment variable of the same name; the env var wins.
// Leave a value empty to turn that feature off.
//
// CLARITY_PROJECT_ID          Microsoft Clarity project id (clarity.microsoft.com, Settings, Overview). Empty means Clarity never loads.
// GOOGLE_SITE_VERIFICATION    The content value of Google Search Console's HTML tag method.
// BING_MSVALIDATE             The content value of Bing Webmaster Tools' msvalidate.01 meta tag.
export const SITE_CONFIG = {
  CLARITY_PROJECT_ID: 'zrjd3iowzw',
  GOOGLE_SITE_VERIFICATION: '_cnoQH8-MZ8EjpmfiIftqnH2dsjZgqKCAjE7bUtfeT4',
  BING_MSVALIDATE: '',
};

const SHAPES = { CLARITY_PROJECT_ID: /^[A-Za-z0-9]{6,20}$/, GOOGLE_SITE_VERIFICATION: /^[A-Za-z0-9_-]{10,120}$/, BING_MSVALIDATE: /^[A-Za-z0-9]{10,64}$/ };

// Returns the configured value only when it looks right, so a typo can never inject markup.
export function cfg(name) {
  const v = String((process.env && process.env[name]) || SITE_CONFIG[name] || '').trim();
  return SHAPES[name].test(v) ? v : '';
}

// Pages that must never be measured or recorded: the review queue and the edit forms.
export const isPrivatePath = (p) => /^\/(admin|edit)(\/|\?|$)/.test(String(p || ''));

// Fork safety: analytics, session recording, the search log and the verification metas only run on the live site's own
// domains. Previews (*.vercel.app), localhost and forks on other domains get none of them, even if they copy the ids below.
export const TRACKED_HOSTS = ['wishiknewbgd.com', 'www.wishiknewbgd.com'];
const hostStore = new AsyncLocalStorage();

export function requestHost(req) {
  const h = String((req && req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || '').split(',')[0].trim().toLowerCase();
  return h.replace(/:\d+$/, '');
}
export const isTrackedHost = (host) => TRACKED_HOSTS.includes(String(host || ''));

// Runs fn with the request host remembered, so layout() can read it without threading it through every page function.
export function withRequestHost(req, fn) { return hostStore.run(requestHost(req), fn); }
// True only inside withRequestHost on a tracked host. Anything rendered outside it is treated as untracked.
export function trackingAllowed() { return isTrackedHost(hostStore.getStore()); }
