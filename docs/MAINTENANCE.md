# Maintenance

This guide is for anyone who looks after the live site, https://wishiknewbgd.com, between releases. A weekly pass is enough for most of it. Changes found here go through the normal release steps in [RELEASING.md](RELEASING.md).

## Weekly review

### Site usage

- In Vercel, open the project's Analytics tab and look at page views, top pages, referrers, countries and devices for the last 7 days.
- In the Speed Insights tab, look for pages that load slowly on mobile.
- Note pages that get visits but few clicks onward, and pages nobody finds.

### Searches

- The admin digest has a search view: `GET /api/admin/digest?view=search&days=7`. It needs the read-only digest token or the admin token in the `Authorization: Bearer` header.
- It returns the top queries, the queries that found nothing, and the most opened results.
- For zero-result searches, decide whether the thing is missing from the site (add it or suggest it), or the search should have found it (improve aliases, tags or wording).
- The search log stores only the query text, result count, type filter, source, clicked path and time. It keeps no IP address, browser details or cookies, and rows are deleted after 180 days.

### Session recordings

- In Microsoft Clarity, look at recordings and heatmaps for signs of friction: rage clicks, dead clicks, quick backs, and scrolling that stops early.
- Check mobile and desktop separately.
- Turn repeated problems into small fixes, such as a clearer label, a bigger tap target or a missing link.

### Search engine indexing

- In Google Search Console, check Pages (indexed and not indexed, and why), sitemaps, and any manual actions or security issues.
- In Bing Webmaster Tools, check indexing, sitemap status and crawl errors.
- If `/sitemap.xml` is missing new pages or has stale URLs, fix it in the next release.

## Content checks

### Broken links

- Check links on pages that changed recently, and a sample of older entries.
- Replace dead links with the official page, or remove them if there is no official replacement.
- Check that images still load and still carry their credit.

### Passed events

- Events stay listed for 7 days after they end, then drop off at render time.
- Check that past events have left the events list and the sitemap, and that recurring events show their next date.

### Stale entries

- Every entry shows when it was last checked. Look for entries whose date is old, especially events, shops and groups.
- Recheck them against official sources and update the entry, or mark what changed.

### Fixed lastmod pages

- Some template pages have a fixed `lastmod` in the sitemap code in `api/data.js` (`STATIC`): `/start-here`, `/about` and `/submit`.
- When the text of one of these pages changes, update its date in `STATIC` in the same change.

## Configuration and forks

- Configurable IDs live in `lib/site_config.js`, and can also be set as Vercel environment variables of the same name: `CLARITY_PROJECT_ID`, `GOOGLE_SITE_VERIFICATION` and `BING_MSVALIDATE`. An environment variable wins over the file. An empty value turns that feature off.
- These IDs are public by design, because they appear in the page HTML. They are not secrets.
- Tracking only runs on `wishiknewbgd.com` and `www.wishiknewbgd.com`. If you fork this project, set your own IDs or leave them empty, and change `TRACKED_HOSTS` in `lib/site_config.js` and the hostname check in `js/site.js` if you want tracking on your own domain.
- The [privacy page](https://wishiknewbgd.com/privacy) explains what the live site collects.
