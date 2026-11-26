# Wish I Knew: Board Game Design (v0.4, database backed)

v0.4 rebuilds every page from the design handoff (design_handoff/wishiknew-design). Clean URLs: /indian-games, /indian-games/<slug>, /events, /events/<slug> and so on (see lib/model.js SECTION_LIST). Old *.html URLs redirect (vercel.json). Extra routes: /sitemap.xml, /robots.txt, /events.ics, /search-index.json (minimal search fields), /search?q=, /start-here, /about, /changes. /open-data redirects to /about.
Function count: the Hobby plan allows 12 functions, so /sitemap.xml is served by api/data.js (f=sitemap).
Schema migration: POST /api/admin/migrate (Bearer SYNC_TOKEN or ADMIN_TOKEN, x-dry-run: 1 for a dry run) adds the v0.4 fields (lib/migrate_v04.js). Additive; never overwrites. scripts_todo_report.mjs lists every [TODO].
Icons: lib/icons.js is generated from assets/icons. Share cards: assets/og/og-<section>.png.

All directory data lives in Postgres (table `entries`). Pages are rendered on request by `api/page.js` from approved rows; `seed/seed.js` is only used once to fill an empty database.

- `api/submit.js`: new suggestions (kind=new) and Edit button proposals (kind=edit) go to `submissions` as pending.
- `api/subscribe.js`: newsletter sign-ups go to `newsletter_subscribers`.
- `/admin`: review queue with old vs proposed diff, Approve and Reject. Password = ADMIN_TOKEN env var.
- `api/admin/digest?since=ISO`: JSON of submissions and sign-ups since a time. Header `Authorization: Bearer <DIGEST_TOKEN>` (read only; ADMIN_TOKEN also works). DIGEST_TOKEN cannot open /admin or change anything.
- `api/admin/setup` (POST): creates tables, seeds if empty; `?blob=1` copies old Blob submissions; `&deleteTest=1` deletes the Blob test entry.
- `api/admin/delete` (POST): remove spam or test rows by id.
- Email hooks (lib/notify.js) run only when RESEND_API_KEY is set. Optional: RESEND_FROM, NOTIFY_TO, RESEND_SEGMENT_ID.

Local: start Postgres, then `DATABASE_URL=... ADMIN_TOKEN=... node dev.mjs` (port 8774).

Speed (v0.4.1): functions run in sin1 (vercel.json `regions` and `functions`), next to the database. Pages are edge cached for 5 minutes with stale-while-revalidate for a day; past events are dropped at render time and again in the browser (data-end on each event row, js/site.js). Fonts are self-hosted in assets/fonts. CSS and JS are cached as immutable with a content hash in the URL: run `node scripts_assetv.mjs` after editing css/site.css, js/site.js or js/admin.js. Each page response carries a Server-Timing header (db, render, region).

v0.5 (Nov 2026): new section Artists and illustrators (/artists-and-illustrators, section key `artists`, submit type `artist`) for people who make board game art rather than design games. One-off cleanup lib/migrate_v05.js runs with POST /api/admin/migrate plus header `x-migration: v05` (same tokens, x-dry-run supported). It rewrites pending suggestions into neutral site copy with the right section, fixes a few live blurbs, rejects test rows and deletes test subscribers. Safe to re-run. Admin approval now prefills from the suggestion's section and fields when present.

v0.7 (Nov 2026): official images on cards and entry pages (`image_url`, `image_credit`, `image_source_url`, `image_kind`), served from `/images/`. Seed with POST `/api/admin/migrate` and header `x-migration: v07` (same tokens, `x-dry-run: 1` supported). Additive and safe to re-run; existing image fields are never overwritten. The IBGDC sheet sync does not touch image fields. Ajay and Jayati Ambekar individual portraits are not published on the pair entry.

v0.8 (Nov 2026): Board Games India kind, tags and blurb updated, and the entry is ranked ahead of Owls On Board on Where to buy. Run with POST `/api/admin/migrate` and header `x-migration: v08` (same tokens, `x-dry-run: 1` supported). Safe to re-run. The IBGDC sheet sync only writes the manufacturers section, so this edit is not overwritten.

## v0.10 icons (Nov 2026)

- `lib/migrate_v10.js` (header `x-migration: v10`, name `v10_icons`) fills `image_*` fields with each organisation's own site icon (`image_kind: icon`) where an entry had no image, swaps four faint logos for clearer crops (`-v2` files), and sets `image_tile: dark` on white logos. Idempotent; people sections are never touched.
- Icon files: `images/<section-path>-<slug>.webp` plus a PNG fallback. Source pipeline: `icons_v09/` in the workspace.
- Footer shows the official "Powered by BGG" logo (`assets/powered-by-bgg-reversed.svg`), linked to boardgamegeek.com, as the BGG XML API terms require.
- `assets/site.webmanifest` is linked from every page with the favicon set.

## v0.10 no public data dump
- /data.json and /data.csv return 404 unless the request carries Authorization: Bearer <SYNC_TOKEN, DIGEST_TOKEN or ADMIN_TOKEN>; then they are sent private, no-store. Nothing internal depended on them (digest and sheet sync read Postgres directly; scripts_todo_report.mjs sends SYNC_TOKEN when DATA_URL is used).
- The Open data page, its footer link, the FAQ answer and the sitemap entry are removed; /open-data permanently redirects to /about.
- /search-index.json keeps only what Ctrl/Cmd K search needs: name, city (40 chars max), short tags (80 chars max), section label, page URL and section group. No blurbs, outside links or images.
- Pages stay crawlable and keep their JSON-LD. /events.ics stays (events only).

## v0.11 Community: board game cafes (Nov 2026)

- New pages: `/community` (landing), `/community/cafes` (99 cafes, filters and a map) and `/community/cafes/<id>`. Served by `api/page.js` (p=community, p=cafes); no new function.
- Data pipeline: source files live in `content/data-sources/` (markdown with one ```yaml block per entry). Run `node scripts/import-community-data.mjs` after replacing a file. It validates every entry (unique URL-safe ids, required fields, https URLs, numeric coordinates, allowed category or date_status values, expected count) and exits 1 on any problem. Output: `data/<name>.json` (build only) and `api/_data/<name>.js` (bundled into the page function). Datasets, reviewed fixes and image manifests are listed in `scripts/community-data.config.mjs`.
- `content/`, `data/` and `scripts/` are never deployed (scripts/build_prod_body.py skips them), and vercel.json redirects those paths, `/seed/*` and `/lib/migrate_*` to the 404 page, so there is no bulk download.
- Cafe images: only `icon_url` / `hero_image_url` from the file, self-hosted as `images/cafes-<id>-icon.webp` / `-hero.webp` with a credit line (`scripts/cafe-images.json`). Missing images use `assets/cafe-placeholder.svg` (drawn in the site palette) or the cafe icon tile.
- Map: Leaflet 1.9.4 self-hosted in `assets/vendor/leaflet/` with OpenStreetMap tiles. `js/cafes.js` loads it after page load on desktop and only after "Show map" on phones. Pins come from data attributes on the cards.
- Rules from the source file: founder names are shown only when a press source is named (never "per Google reviews"); editor notes (verify, image or source remarks) are hidden and the entry shows "Not yet verified"; hours, phone and rating are labelled as a Google Maps snapshot of 24 Nov 2026.
- Cross-links with existing entries are hand-checked in `lib/community_links.js` (UNCERTAIN lists look-alikes that are not linked).
