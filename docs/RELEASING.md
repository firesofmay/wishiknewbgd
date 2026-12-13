# Releasing

This guide is for anyone who ships a change to the live site, https://wishiknewbgd.com. It describes the steps in order. Nothing goes to production until the project owner has approved that release.

## Before you start

- Work on a branch, not on `main`. Name it for the change, for example `preview/v36.17-short-name`.
- Build on top of the latest production code. Check that `main` has not moved since you started.
- Keep secrets out of the repo. Tokens live in Vercel environment variables or in a local, gitignored `secrets/` folder.
- Follow the house rules in the [README](../README.md#house-rules): English or Hinglish only, no em dashes or en dashes, no personal contact details, official images only.
- The Hobby plan allows 12 serverless functions. Do not add a new file under `api/`; route new endpoints through an existing function.

## 1. Build a preview

- Make a preview deployment of your branch. A preview never changes the live site.
- Preview deployments show a "Draft preview only" banner and are marked noindex.
- Analytics, session recording, the search log and the search engine verification tags only load when the request host is `wishiknewbgd.com` or `www.wishiknewbgd.com`. Previews and forks do not load them. To check that they render, run the site locally and send the live host name:

  `curl -H "Host: wishiknewbgd.com" http://127.0.0.1:8774/`

## 2. Test the preview on desktop and mobile

- Open every page you changed, plus the home page, one section page and one entry page.
- Check desktop (about 1280 px wide) and mobile (about 390 px wide). Take screenshots of anything visual.
- Try search: open the dialog with Ctrl K or Cmd K, type a few queries, and check `/search?q=`.
- Check that links, images, the menu and forms still work.
- Check the browser console for errors.

## 3. Update the mappings on every release

Whenever pages or entries are added, changed or removed, check that the discovery files and page metadata still match the site:

- **Sitemap:** `/sitemap.xml` lists every public page, and every URL has a `<lastmod>`. New pages must be added. Removed pages must disappear.
- **Search index:** `/search-index.json` is built from the approved data on request, so it updates by itself. After content changes, search for a new or renamed entry and confirm it shows up in the dialog and on `/search?q=`.
- **llms.txt:** `/llms.txt` and `/llms-full.txt` are also built from the approved data. Open both and check that new sections or guides are listed and counts look right.
- **City aliases and tags:** if entries use a new city spelling, add it to `CITY_ALIASES` in `js/search.js`. Check that new tags are useful and spelled consistently.
- **Page metadata:** every new public page needs a unique `<title>`, a meta description, a canonical link, Open Graph tags and JSON-LD where it fits (for example an Event or Person). Canonical links must point at the page itself.

Keep checks light by default: fetch `/sitemap.xml` once and check a handful of URLs from it (a list page, a game, a maker, a designer) for titles, descriptions, canonicals and lastmod values. Do not fetch every URL in the sitemap on production or on a preview. Every page render can read the database, and full-site audits use up the free Neon network transfer allowance. A full-site audit is only for a release that changes many pages or the sitemap itself, and then it should run against a local copy of the site, not production.

## 4. Migrations

Only needed when the change touches the database.

1. Add the migration as `lib/migrate_vNN.js` and wire it into `api/admin/migrate.js` by adding its name to `MIGRATIONS`. The `x-migration` header is required and must match a known name exactly; a missing, unknown or misspelled name (for example `v36_19`) gets a 400 and nothing runs. A real run is refused outside production.
2. Dry run it first: `POST /api/admin/migrate` with `Authorization: Bearer <token>` and header `x-migration: vNN`. A dry run is the default, so no other header is needed (`x-dry-run: 1` also works). Read the plan and check for conflicts.
3. After the owner approves, run it for real on production by adding the header `x-apply: 1`. Without `x-apply: 1` the call stays a dry run.
4. Run the dry run again to confirm nothing is left to do. Migrations should be safe to run more than once.

Preview deployments share the production database, so never run a real migration from a preview.

Pages and data files read the approved entries from a copy held in memory by each server instance. The copy is checked against a small database fingerprint at most every `ENTRIES_CHECK_SECONDS` (default 60; `0` checks on every request), and the full table is pulled again only when the fingerprint changes. This keeps Neon network transfer low. After a migration, a warm instance can serve the old data for up to that long, so wait a minute (or add a cache-busting query string) before verifying a release.

### Entries snapshot (every deploy)

A cold server instance used to pull the whole entries table (about 0.25 MB) from Neon. To avoid that, each deployment carries a snapshot of the approved entries and their fingerprint, and a cold start seeds its in-memory copy from it, then runs the normal fingerprint check on the first request. The table is pulled only if the fingerprint no longer matches. The snapshot is generated, never committed (it is in `.gitignore`, and `/lib/entries_snapshot.json` redirects to the 404 page).

1. Right before building the deploy body, run `DATABASE_URL=... node scripts/build_entries_snapshot.mjs` (read only). If it fails it removes any old snapshot and the deploy simply behaves as before.
2. Build and upload the deploy body from the working copy as usual; `lib/entries_snapshot.json` is included like any other file under `lib/`. Run a migration only after the deploy, then wait for the next check as above.
3. After the deploy, check sync: `GET /api/admin/digest?view=entries-sync` with the digest or admin token. It returns `in_sync`, the snapshot fingerprint and build time, the fingerprint held by the instance, the live database fingerprint and which source it holds (`snapshot` or `database`). `node scripts/build_entries_snapshot.mjs --check` compares the file with the database from the box.
4. A snapshot that is older than the database (for example after an approved edit or a migration) is harmless: the first request sees a different fingerprint and loads the latest rows. It only means that cold starts pull the table again until the next deploy. Rebuild the snapshot at each Tuesday and Friday release, or after any migration if you want the saving back sooner.
5. Set `ENTRIES_SNAPSHOT=off` to ignore the snapshot without a redeploy.

## 5. Get approval and deploy

- Show the preview link, what changed and the test results to the project owner.
- Deploy to production only after the owner approves that release in writing.
- Deploy the same files that were tested on the preview.

## 6. Verify live

- Open the live site and repeat the key checks from step 2, on desktop and mobile, for the pages the release changed plus a few key pages. Spot-check about 10 URLs in total (home, a list page, a game, a maker, a designer, the sitemap, `search-index.json`, `llms.txt` and a path that should return 404) instead of scanning the whole site. If a screenshot or visual check is needed, do it on those pages only.
- Check that `/sitemap.xml`, `/robots.txt`, `/llms.txt` and `/llms-full.txt` return 200.
- If the release changed tracking or verification tags, check the page source of the live home page.

## 7. Tell search engines

After the live site is verified, tell IndexNow which URLs changed:

- `node scripts/indexnow.mjs --since 2026-12-12` sends URLs whose sitemap `lastmod` is on or after that date.
- `node scripts/indexnow.mjs --url /some-page` sends specific paths.
- `node scripts/indexnow.mjs --all` sends every URL in the sitemap.
- Add `--dry` to see what would be sent.

The IndexNow key is public by design and is served as a key file at the site root.

## 8. Record the release

- Fast-forward `main` to the released commit.
- Record the production file tree and update `scripts/known_shas.json`, so the next deploy only uploads changed files.
- Write down what was released, what was verified and anything left open.
