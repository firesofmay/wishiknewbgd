# Wish I Knew: Board Game Design, final design handoff

Redesign of https://wishiknewbgd.com. Build the site to match the screens in `screens/` using the tokens in `tokens.css` and the files in `assets/`. The `html/` folder holds the same screens as static HTML you can open in a browser and copy markup and values from (open them from inside this folder so the patterns load).

## The idea in one line
A map of board game design in India, styled like hand-block printed cotton. Four natural dyes map to the four menu groups, and the logo is a chaupar board (India's cross-shaped board game) whose four arms are those groups.

## Palette (see tokens.css for every value)
| Name | Hex | Use |
| --- | --- | --- |
| Cotton | #F3EEE3 | Page background |
| Paper | #FBF9F4 | Cards, header, inputs |
| Rule | #D9D0BE | 1px borders |
| Syahi (ink) | #1D1A17 | Text, buttons, footer |
| Syahi muted | #5A5249 | Secondary text |
| Haldi | #D79F27 | Start here. Ink text on it, never white |
| Madder | #A3392B | India: games, designers, publishers and makers, where to buy |
| Indigo | #22427A | Meet people: events, groups, creators. Also links |
| Harda | #545E2A | World: publishers, designers. Also "confirmed" status |

Fonts (Google Fonts): Young Serif 400 for headings, Mukta 400/500/600/700 for everything else.
Shape: flat. 6px radius on cards and buttons, 3 to 4px on tags and tiles, 1px rule borders, no soft shadows, no gradients. 44px minimum touch targets.

## Navigation
Four groups: Start here (designer path, glossary, FAQ) · India (Games, Designers, Publishers and makers, Where to buy) · Meet people (Events, Groups, Creators and media) · World (Publishers, Designers). Desktop: dropdowns. Phone: bottom-sheet menu (screens/MobileMenu.png).

## Screens
- Main: home. Search first; chaupar-board section map; Start here in 5 steps; Coming up (sorted by date, past events auto-hidden); game spotlight; Added in 2026; newsletter.
- Games: Indian games listing with filters, sort, cover on every card, Compare prices (BG Finder) and Edit.
- Game: entry page (example: Tycoon: India 1981). Every game, designer, publisher and event gets one: facts, actions, share, edit, sources, related designer and publisher, "More by".
- Events: grouped by month, date tiles, "Dates announced" vs "Expected", list/calendar/map views, .ics subscribe, recurring panel.
- MobileHome, MobileMenu: phone versions.
- Brand*: palette, logo rules, icon set, patterns, fallback covers, share cards.

## Assets
- `assets/logo-horizontal.svg`, `logo-horizontal-reverse.svg`, `logo-stacked.svg`: wordmark is outlined, no font needed.
- `assets/logo-mark.svg` (with board squares, 96px and up), `logo-mark-simple.svg` (small sizes), `logo-mark-ink.svg` (one colour).
- `assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180), `icon-512.png`.
- `assets/icons/*.svg`: 30 line icons, 24px grid, 1.75 stroke, currentColor.
- `assets/pattern-*.svg`: tileable block-print repeats; use as CSS background at 120px (60px for the thin footer edge).
- `assets/og/og-*.png`: 1200x630 share cards (home, indian-games, events, world-publishers). Make the rest in the same layout.

## Rules
- Fallback cover (dye pattern plus a cotton title label) shows only until real box art is added. Box art comes from publishers, at 4:3 with a 1px ink border.
- People photos only with permission; otherwise initials on their group's dye.
- No stock photos, no AI-generated images, no gradients, no emoji.
- Keep the logo arm order: haldi top, madder right, indigo bottom, harda left.
- Anything in [square brackets] in the screens is a fact still to be filled in.

## Build order
1. Quick fixes on the current site: mobile header padding, sort "Coming up" by date, search only over name/city/description/tags, Open Graph tags, sitemap.xml and robots.txt, cleanUrls on Vercel, skip link.
2. Move all entries into structured data files and generate pages from them (static site generator on Vercel), with JSON-LD and an events .ics feed.
3. Entry pages for every game, designer, publisher and event, cross-linked, each with a last-checked date.
4. New header, phone menu, home and events pages in this design.
5. Imagery, per-page filters, global search (Ctrl/Cmd K), city map view.
6. Start here guide and Learn pages, "Claim this entry", contributor credits, open data download.

## Done means
Works at 390px and 1440px with no sideways scroll; Lighthouse accessibility and SEO 95+; all text at 4.5:1 contrast or better; every entry has its own URL, share card, last-checked date and Edit link.
