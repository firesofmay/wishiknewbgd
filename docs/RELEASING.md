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

Pages and data files read the approved entries from a copy held in memory by each server instance. How that copy is filled depends on whether the deployment carries a valid entries snapshot (see below).

### Entries snapshot (every deploy)

Each deployment carries a snapshot of the approved entries and their fingerprint. It is generated at release time and never committed (it is in `.gitignore`, and `/lib/entries_snapshot.json` redirects to the 404 page). Content changes ship with the Tuesday and Friday releases, and each release carries a fresh snapshot, so a valid snapshot is treated as the truth:

- The instance serves the snapshot and never reads the entries from the database. There is no periodic check.
- A change made to the database (an approved submission, an admin edit or delete, a migration, the sheet sync) goes live with the next release, when a new snapshot is built. It does not show up before that, except in the database fallback mode below.
- If the snapshot is missing, unreadable or tampered with, or `ENTRIES_SNAPSHOT=off` is set, the instance falls back to the database: it loads the table once and re-checks a small fingerprint every `ENTRIES_CHECK_SECONDS` seconds (default 60). This mode uses much more Neon transfer and keeps Neon awake, so a production release must not ship without a snapshot.

Steps:

1. Build the deploy body with `scripts/release_build.py`. It checks out the release commit in a clean temporary worktree, builds the snapshot there, refuses to continue if the snapshot is missing or invalid (always for production), and writes the body:
   `python3 scripts/release_build.py <commit> production <out_dir> scripts/prod_tree_<latest>.json --from-rows=<rows.json>`
   (`--db` instead of `--from-rows` reads the database with `DATABASE_URL`. The rows file is the result of one SQL statement that returns the approved rows plus the count and fingerprint on every row.)
2. Upload and deploy as usual.
3. After the deploy, check sync. Public pages, the sitemap, search index, llms files and the calendar send an `X-Entries-Ver` header with the fingerprint of the entries they serve. Compare it with the live database fingerprint:
   `curl -sI https://wishiknewbgd.com/indian-games | grep -i x-entries-ver`
   `GET /api/admin/digest?view=entries-sync` with the digest or admin token compares the snapshot in the deployment with the database on demand and returns `in_sync`, the snapshot fingerprint and build time, and the live fingerprint. `node scripts/build_entries_snapshot.mjs --check` does the same from the box.
4. If the header or the sync view shows that the snapshot no longer matches the database, the site serves the snapshot until the next release. To publish the change sooner, release again with a rebuilt snapshot.

### Backups and other release notes

- Before every real migration, export the private tables: `DATABASE_URL=... node scripts/backup_private.mjs` writes `submissions` and `newsletter_subscribers` to the private backup store. They contain email addresses, so never commit or print them.
- `scripts/release_build.py` also keeps a copy of each release snapshot in the private ops backups folder.
- Database connections verify the server certificate (`rejectUnauthorized: true`) and give up after 5 seconds if the database cannot be reached, with a 10 second statement timeout.
- `IP_HASH_KEY` must be set in each Vercel environment. Without it no IP hash is stored and the rate limit counts all visitors in one shared bucket.
- Preview deployments share the production database. On a preview, `/api/submit` and `/api/subscribe` answer ok and save nothing.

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
