// v0.9: set the Board Games India logo on the existing Where to buy entry.
// Official file: https://www.boardgamesindia.com/image/catalog/bgi_icon.png
// (1024x1024 PNG, also used as their favicon). Their site blocks hotlinking
// (Cloudflare 1011) when the file is requested with a wishiknewbgd.com referer,
// so the site serves a 256x256 copy at /images/where-to-buy-board-games-india-bgi.webp.
// Safe to run more than once. Does not change kind, blurb, tags or sort order.
const NAME = 'v09_bgi_logo';
const SECTION = 'stores';
const SLUG = 'board-games-india-bgi';
const ENTRY_ID = 127;
const OFFICIAL = 'https://www.boardgamesindia.com/image/catalog/bgi_icon.png';
const SOURCE = 'https://www.boardgamesindia.com/';
const CREDIT = 'Logo: Board Games India';
const KIND = 'logo';
const IMAGE_URL = '/images/where-to-buy-board-games-india-bgi.webp';
const WIDTH = 256;
const HEIGHT = 256;

function same(f) {
  return (f.image_url || '') === IMAGE_URL
    && (f.image_credit || '') === CREDIT
    && (f.image_source_url || '') === SOURCE
    && (f.image_kind || '') === KIND
    && Number(f.image_width) === WIDTH
    && Number(f.image_height) === HEIGHT;
}

export async function migrateV09(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const applied = await q(`select 1 from schema_migrations where name = $1`, [NAME]);
  if (applied.rowCount) return { name: NAME, already: true, message: 'v09_bgi_logo already applied.' };

  const { rows } = await q(
    `select id, slug, fields from entries where section = $1 and slug = $2 and status = 'approved'`,
    [SECTION, SLUG],
  );
  const bgi = rows[0];
  if (!bgi) return { name: NAME, error: `No approved ${SECTION} entry with slug ${SLUG}.` };
  if (Number(bgi.id) !== ENTRY_ID) {
    return { name: NAME, error: `Entry ${SECTION}:${SLUG} has id ${bgi.id}, expected ${ENTRY_ID}.` };
  }

  const f = bgi.fields || {};
  const before = {
    image_url: f.image_url || '',
    image_credit: f.image_credit || '',
    image_source_url: f.image_source_url || '',
    image_kind: f.image_kind || '',
    image_width: f.image_width || '',
    image_height: f.image_height || '',
  };
  const after = {
    image_url: IMAGE_URL,
    image_credit: CREDIT,
    image_source_url: SOURCE,
    image_kind: KIND,
    image_width: WIDTH,
    image_height: HEIGHT,
  };
  const alreadyGood = same(f);
  const out = {
    name: NAME,
    official_icon: OFFICIAL,
    host: 'self_hosted_webp',
    before,
    after,
    fields_changed: !alreadyGood,
    patched: alreadyGood ? [] : [`${SECTION}:${SLUG}`],
  };
  if (dry) return out;
  if (!alreadyGood) {
    await q(`update entries set fields = fields || $2::jsonb, updated_at = now() where id = $1`, [bgi.id, JSON.stringify(after)]);
  }
  await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  return out;
}
