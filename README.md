# Wish I Knew: Board Game Design

Live site: [https://wishiknewbgd.com](https://wishiknewbgd.com)

A free, India-first directory and field guide for board game makers. This repository is the current site source. It matches the production deploy of 26 Nov 2026, 9:38 PM IST, plus build inputs that are not shipped to Vercel.

The older working folder had many past versions, screenshots, and private files. Those were left out of this repo on purpose.

## Drafts and ops notes

Unpublished guide drafts, launch post drafts, the unpublished creators and conventions research, the deploy log (`DEPLOY_LOG.md`) and the Resend setup notes (`NOTES_resend.md`) live in the private repo `firesofmay/wishiknewbgd-drafts`, not here. They were also scrubbed from this repo's history.

## Releasing and maintenance

- [docs/RELEASING.md](docs/RELEASING.md): preview and test a change, run migrations, deploy, verify, update the sitemap, search and llms.txt mappings, ping IndexNow, and record the release.
- [docs/MAINTENANCE.md](docs/MAINTENANCE.md): weekly checks of analytics, searches, recordings, indexing, links, events and stale entries.
- Configurable IDs (Clarity project id, Google and Bing verification) live in `lib/site_config.js` or in environment variables of the same name. They only take effect on wishiknewbgd.com and www.wishiknewbgd.com. Forks should set their own values or leave them empty.
- What the live site collects is described on the [privacy page](https://wishiknewbgd.com/privacy).

## License

MIT, see [LICENSE](LICENSE). Cafe, event and maker listings are facts collected from official sources and linked back to them. Logos and images belong to their owners and are used with credit.

## Folder layout

The site itself sits at the repo root (this used to live in a local folder called `site_v04`).

- `api/` - Vercel functions. `api/page.js` renders pages. `api/_data/` holds generated cafe data bundled into the page function. `api/admin/` is the review queue, digest, sheet sync, setup, and migrations.
- `lib/` - shared code: models, rendering, community cafe helpers, field lists, and one-off migrations (`lib/migrate_vNN.js`).
- `assets/`, `css/`, `js/`, `images/` - static files. Official entry images are under `images/`. Share cards are under `assets/og/`.
- `content/data-sources/` - markdown source for the cafe directory (one YAML block per entry). Not deployed.
- `data/` - generated JSON from the importer, currently `cafes.json`. Not deployed.
- `scripts/` - the community importer, cafe image map, and deploy helpers (`build_prod_body.py`, `known_shas.json`, the current production tree).
- `seed/seed.js` - used once to fill an empty Postgres database. Live pages read approved rows from the database, not this file.
- `vercel.json` - routes, redirects, headers, and the 12 function mappings.
- `dev.mjs` - local server (port 8774). Not deployed.
- `docs/site-readme.md` - earlier technical notes for this codebase.
- `docs/RELEASING.md` - how to preview, test, migrate, deploy and verify a release.
- `docs/MAINTENANCE.md` - the weekly upkeep checklist.
- `design_handoff/` - original design tokens, HTML, icons, and screen mockups.

## How data flows

1. Edit the markdown in `content/data-sources/` (and, if needed, reviewed corrections or featured ids in `scripts/community-data.config.mjs`).
2. Run `node scripts/import-community-data.mjs`. It writes `data/<name>.json` and `api/_data/<name>.js`. It fails loudly on a bad entry instead of skipping it.
3. Cafe pages, the map, and filters read `api/_data/cafes.js` (and `cafes_aliases.js` for old slugs) at request time.
4. Everything else in the directory (games, events, publishers, and so on) lives in Postgres, in the `entries` table. Pages are rendered on request by `api/page.js` from approved rows.
5. The public submit form writes pending rows to `submissions`. Newsletter sign-ups go to `newsletter_subscribers`. Review happens at `/admin`.
6. Schema and content fixes that belong in the database are applied with a migration file in `lib/` and a POST to `/api/admin/migrate`.

Closed cafes stay in the cafe data with `status: closed`. They get a small "This cafe has closed" page and are hidden from the map, lists, counts, sitemap, and search.

## How deploys work

- Vercel project: `wishiknewbgd`, Hobby plan.
- Hobby allows 12 serverless functions. Stay at 12. That is why `/sitemap.xml` is served by `api/data.js` (`f=sitemap`) instead of its own function. The twelve functions are the files under `api/` and `api/admin/` (not `api/_data/`).
- Always build on top of the latest production deploy. Check production first. After a deploy, append an entry to `DEPLOY_LOG.md` in the private drafts repo.
- Production bodies are built with:

  `python3 scripts/build_prod_body.py scripts/prod_tree_dpl_8FZ8.json /tmp/wishiknew-deploy`

  The script walks this repo, skips build inputs (`content/`, `data/`, `scripts/`) and the draft or docs folders, skips unused raster fallbacks under `images/` that production never shipped, and writes a deploy body plus any new files to upload. It uses `scripts/known_shas.json` so files Vercel already has are sent as sha references only.
- After a successful deploy, update `scripts/known_shas.json` and replace `scripts/prod_tree_dpl_8FZ8.json` (or add a new tree file) with the new production file list.
- Migrations: `POST /api/admin/migrate` with `Authorization: Bearer <token>` and header `x-migration: vNN` (for example `v13`; required, and an unknown name gets a 400). A call is a dry run unless it sends `x-apply: 1`. The token is the `SYNC_TOKEN` or `ADMIN_TOKEN` Vercel env var. Keep it outside this repo, in a local `secrets/` folder (gitignored) or in Vercel env. Always dry-run first.
- Helper scripts `scripts/daily_digest.sh` and `scripts/sync_sheet.sh` read tokens from `secrets/` or from `$WISHIKNEWBGD_SECRETS`. Do not put those tokens in the repo, in `.env` files that get committed, or in the remote git URL.
- Database reads: the approved entries are held in memory per server instance and re-checked with a tiny fingerprint query every `ENTRIES_CHECK_SECONDS` seconds (default 60, `0` = every request). Changes show up within that time. This keeps Neon network transfer low on the free plan. A deploy can also carry a snapshot of the entries (`lib/entries_snapshot.json`, generated by `scripts/build_entries_snapshot.mjs`, gitignored) so a cold start does not pull the table either; it is still checked against the database fingerprint before it counts as verified. See docs/RELEASING.md.
- Email sending (`lib/notify.js`) is a no-op until `RESEND_API_KEY` is set in Vercel env.

## Local development

Start Postgres, then from the repo root:

`DATABASE_URL=... ADMIN_TOKEN=... node dev.mjs`

The dev server listens on port 8774. After editing `css/site.css`, `js/site.js`, or `js/admin.js`, run `node scripts_assetv.mjs` so the content-hash URLs stay in sync.

## House rules

- Site copy is English or Hinglish only, never Devanagari.
- Do not use em dashes or en dashes in site copy. Use commas, periods, colons, or hyphens.
- India-first: Indian entries and context come first.
- No personal contact details: do not publish personal phone numbers or street addresses of private people. Emails are allowed only in obfuscated form (for example "name at domain dot com", no raw @ and no mailto links) so scrapers can't harvest them, and only when the person shared it publicly or submitted it for listing (such as the artists form). Business phone numbers that already belong on the public cafe directory may stay.
- Only official or self-published images, with credit.
- Do not commit secrets, API keys, tokens, `.env` files, WhatsApp archives, or private messages.
- Featured cafes are set in `scripts/community-data.config.mjs` (`featured`). Do not hand-edit the generated `api/_data` files to change rank.
- Creators and Conventions are later phases, with their research kept in the private drafts repo. Do not publish those sections until the owner says to go ahead.
- Guide drafts are not live. They live in the private drafts repo; wait for review before shipping them.
