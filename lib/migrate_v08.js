// v0.8: Board Games India listing, from a request by the company (Vibrant Hobbies LLP).
// Updates kind, tags and blurb on the existing Where to buy entry, and ranks it
// ahead of Owls On Board. Does not add a second Publishers and makers row:
// Boardway, the other publisher-plus-store listing, is also only on Where to buy.
// Image fields and any other keys are left as they are. Safe to run more than once.
const NAME = 'v08_bgi_listing';
const SECTION = 'stores';
const SLUG = 'board-games-india-bgi';
const KIND = 'Publisher, distributor and online store';
const BLURB = 'Publishes, distributes and sells board games in India, including preorders, group buys and Kickstarter fulfilment.';
const TAGS = ['store', 'publisher', 'distributor'];
const AHEAD_OF = 'owls-on-board';
const FIRST = 'bg-finder';

function sameTags(a, b) {
  return JSON.stringify([...(a || [])]) === JSON.stringify(b);
}

export async function migrateV08(q, { dry = false } = {}) {
  await q(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const applied = await q(`select 1 from schema_migrations where name = $1`, [NAME]);
  if (applied.rowCount) return { name: NAME, already: true, message: 'v08_bgi_listing already applied.' };

  const { rows } = await q(`select id, slug, fields, sort_order from entries where section = $1 and status = 'approved' order by sort_order, id`, [SECTION]);
  const bgi = rows.find((r) => r.slug === SLUG);
  if (!bgi) return { name: NAME, error: `No approved ${SECTION} entry with slug ${SLUG}.` };

  const out = { name: NAME, patched: [], reordered: [], missing: [] };
  if (!rows.some((r) => r.slug === AHEAD_OF)) out.missing.push(AHEAD_OF);
  if (!rows.some((r) => r.slug === FIRST)) out.missing.push(FIRST);

  const f = bgi.fields || {};
  const before = { kind: f.kind, blurb: f.blurb, tags: f.tags || [] };
  const fieldsChanged = f.kind !== KIND || f.blurb !== BLURB || !sameTags(f.tags, TAGS);
  const nextFields = fieldsChanged ? { ...f, kind: KIND, blurb: BLURB, tags: TAGS } : null;

  const rest = rows.filter((r) => r.slug !== SLUG && r.slug !== FIRST && r.slug !== AHEAD_OF);
  const finder = rows.find((r) => r.slug === FIRST);
  const owls = rows.find((r) => r.slug === AHEAD_OF);
  const ordered = [...(finder ? [finder] : []), bgi, ...(owls ? [owls] : []), ...rest];
  const plan = ordered.map((r, i) => ({ id: r.id, slug: r.slug, from: r.sort_order, to: (i + 1) * 10 }));
  const orderChanged = plan.some((p) => p.from !== p.to);

  out.before = before;
  out.after = { kind: KIND, blurb: BLURB, tags: TAGS };
  out.fields_changed = fieldsChanged;
  out.order = plan.map((p) => p.slug);
  if (fieldsChanged) out.patched.push(`${SECTION}:${SLUG}`);
  if (orderChanged) out.reordered = plan.filter((p) => p.from !== p.to).map((p) => `${p.slug}: ${p.from} -> ${p.to}`);

  if (!dry) {
    if (nextFields) {
      await q(`update entries set fields = $2::jsonb, updated_at = now() where id = $1`, [bgi.id, JSON.stringify(nextFields)]);
    }
    for (const p of plan) {
      if (p.from !== p.to) await q(`update entries set sort_order = $2, updated_at = now() where id = $1`, [p.id, p.to]);
    }
    await q(`insert into schema_migrations (name) values ($1) on conflict (name) do nothing`, [NAME]);
  }
  return out;
}
