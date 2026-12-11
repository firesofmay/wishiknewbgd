// File-based guides. One markdown file per guide under lib/guides/.
// Not a database section: other WIS-15 drafts stay unpublished until they are ready.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'guides');

export const GUIDES = [
  {
    slug: 'ai-playtest',
    file: 'ai-playtest.md',
    title: 'How to playtest your game 1,000 times before a single human sees it',
    summary: 'A beginner, no-code guide to simulating playtests with a free AI chat tool, using Claim the Night as the running example.',
    url: '/guides/ai-playtest',
    short: 'AI playtest',
    last_checked: '2026-12',
  },
];

// GUIDES is the published list. Drafts stay out of this array (WIS-15 drafts stay private).
export function publishedGuides() {
  return GUIDES.filter((g) => g.status !== 'draft');
}

export function getGuide(slug) {
  const meta = publishedGuides().find((g) => g.slug === slug);
  if (!meta) return null;
  const raw = fs.readFileSync(path.join(DIR, meta.file), 'utf8');
  return { ...meta, body: stripFrontmatter(raw) };
}

function stripFrontmatter(raw) {
  if (!raw.startsWith('---\n')) return raw;
  const end = raw.indexOf('\n---\n', 4);
  return end < 0 ? raw : raw.slice(end + 5).replace(/^\n+/, '');
}

// Anchor id for a guide heading, e.g. "What you'll need" -> "what-you-ll-need". Search links to these.
export const headingId = (t) => String(t).replace(/[*`]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(s) {
  const hold = [];
  const keep = (html) => {
    hold.push(html);
    return `\u0000H${hold.length - 1}\u0000`;
  };
  let t = s;
  t = t.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`));
  // Linked names written as [**Name**](url)**:** should render as a bold link and a colon.
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)(\*\*:\*\*|\*\*:)?/g, (_, label, url, colon) => {
    if (/^\s*javascript:/i.test(url) || /^\s*data:/i.test(url)) return esc(label.replace(/^\*\*|\*\*$/g, ''));
    const strong = /^\*\*([\s\S]+)\*\*$/.exec(label);
    const text = esc(strong ? strong[1] : label);
    const inner = strong ? `<strong>${text}</strong>` : text;
    return keep(`<a href="${esc(url)}">${inner}</a>${colon ? ':' : ''}`);
  });
  t = esc(t);
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\u0000H(\d+)\u0000/g, (_, i) => hold[Number(i)]);
  return t;
}

function codeBlock(text) {
  const raw = text.replace(/\n$/, '');
  return `<div class="guide-code"><div class="guide-code-bar"><button type="button" class="guide-copy" data-guide-copy>Copy</button></div><pre><code>${esc(raw)}</code></pre></div>`;
}

function isListLine(line, kind) {
  if (kind === 'ul') return /^[-*] /.test(line);
  if (kind === 'ol') return /^\d+\. /.test(line);
  return false;
}

function listKind(line) {
  if (/^[-*] /.test(line)) return 'ul';
  if (/^\d+\. /.test(line)) return 'ol';
  return null;
}

function listItemText(line) {
  return line.replace(/^[-*] /, '').replace(/^\d+\. /, '');
}

function blocks(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (lines[i].trim() === '') { i += 1; continue; }
    if (lines[i].startsWith('# ') && !lines[i].startsWith('## ')) { i += 1; continue; }
    if (lines[i].startsWith('### ')) { out.push(`<h3 id="${headingId(lines[i].slice(4))}">${inline(lines[i].slice(4))}</h3>`); i += 1; continue; }
    if (lines[i].startsWith('## ')) { out.push(`<h2 class="serif" id="${headingId(lines[i].slice(3))}">${inline(lines[i].slice(3))}</h2>`); i += 1; continue; }
    const kind = listKind(lines[i]);
    if (kind) {
      const items = [];
      while (i < lines.length && isListLine(lines[i], kind)) {
        items.push(`<li>${inline(listItemText(lines[i]))}</li>`);
        i += 1;
      }
      out.push(`<${kind}>${items.join('')}</${kind}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() !== '' && !listKind(lines[i]) && !lines[i].startsWith('#')) {
      para.push(lines[i]);
      i += 1;
    }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('');
}

export function renderGuideHtml(md) {
  const pieces = md.split(/(^```[^\n]*\n[\s\S]*?^```[ \t]*$)/m);
  return pieces.map((piece) => {
    const m = piece.match(/^```[^\n]*\n([\s\S]*?)^```[ \t]*$/m);
    return m ? codeBlock(m[1]) : blocks(piece);
  }).join('');
}
