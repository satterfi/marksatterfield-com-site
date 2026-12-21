import fs from 'node:fs/promises';
import path from 'node:path';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const SITE = 'https://www.marksatterfield.com';
const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
td.use(gfm); td.keep(['iframe', 'video']); td.remove(['script', 'style']);

const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&hellip;/g, '…').replace(/&nbsp;/g, ' ');
const text = (h) => decode(h.replace(/<[^>]+>/g, '')).replace(/\[…\]/, '…').trim();
const IMAGE = /\.(jpe?g|png|gif|webp|avif|svg)$/i;
const UPLOAD = /https?:\/\/(?:www\.)?marksatterfield\.com\/(?:wp2\/)?wp-content\/uploads\/[^\s)"'<>]+/g;

async function api(route) {
  for (const base of [`${SITE}/wp-json/wp/v2/`, `${SITE}/wp2/wp-json/wp/v2/`]) {
    const out = [];
    for (let page = 1; ; page++) {
      const r = await fetch(`${base}${route}?per_page=100&page=${page}&_embed=1`);
      if (!r.ok) break;
      out.push(...await r.json());
      if (page >= +r.headers.get('x-wp-totalpages')) return out;
    }
  }
  throw new Error(`Could not read ${route} from the WordPress API`);
}

// Saves the full-size original next to the article (images) or under public/files (other files).
async function grab(url, slug, dir, got) {
  const clean = url.split('?')[0];
  const original = clean.replace(/-(?:\d+x\d+|scaled)(?=\.\w+$)/, '');
  if (got.has(original)) return got.get(original);
  for (const u of new Set([original, clean])) {
    const r = await fetch(u);
    if (!r.ok) continue;
    const name = decodeURIComponent(path.basename(new URL(u).pathname)).toLowerCase()
      .replace(/[^a-z0-9.]+/g, '-').replace(/-+\./g, '.').replace(/^-/, '');
    const isImage = IMAGE.test(name);
    const target = isImage ? dir : `public/files/${slug}`;
    await fs.mkdir(target, { recursive: true });
    await fs.writeFile(path.join(target, name), Buffer.from(await r.arrayBuffer()));
    const ref = isImage ? `./${name}` : `/files/${slug}/${name}`;
    got.set(original, ref);
    return ref;
  }
  console.warn('Missing file', url);
  return url;
}

async function body(html, slug, dir, got) {
  let md = td.turndown(html);
  md = md.replace(/\[(!\[[^\]]*\]\([^)]*\))\]\([^)]*wp-content\/uploads[^)]*\)/g, '$1'); // drop links around images
  const urls = [...new Set(md.match(UPLOAD) ?? [])].sort((a, b) => b.length - a.length);
  for (const u of urls) md = md.replaceAll(u, await grab(u, slug, dir, got));
  return md.replace(/https?:\/\/(www\.)?marksatterfield\.com\/(?=post\/|contact|about)/g, '/');
}

async function save(kind, slug, dir, data, md) {
  await fs.mkdir(dir, { recursive: true });
  const head = Object.entries(data).filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
  await fs.writeFile(`${dir}/index.md`, `---\n${head}\n---\n\n${md}\n`);
}

for (const d of ['src/content/posts', 'src/content/pages', 'public/images', 'public/files']) await fs.rm(d, { recursive: true, force: true });

const posts = await api('posts');
for (const p of posts) {
  const dir = `src/content/posts/${p.slug}`, got = new Map();
  await fs.mkdir(dir, { recursive: true });
  const feat = p._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const image = feat && await grab(feat, p.slug, dir, got);
  await save('posts', p.slug, dir, {
    title: text(p.title.rendered), date: p.date.slice(0, 10),
    updated: p.modified.slice(0, 10) !== p.date.slice(0, 10) ? p.modified.slice(0, 10) : undefined,
    description: text(p.excerpt.rendered).slice(0, 220),
    categories: (p._embedded?.['wp:term']?.[0] ?? []).map((c) => text(c.name)),
    tags: (p._embedded?.['wp:term']?.[1] ?? []).map((c) => text(c.name)),
    image, imageAlt: image ? p._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? '' : undefined,
    draft: false, featured: false,
  }, await body(p.content.rendered, p.slug, dir, got));
}
const pages = await api('pages');
for (const p of pages) {
  const dir = `src/content/pages/${p.slug}`;
  await save('pages', p.slug, dir, { title: text(p.title.rendered) }, await body(p.content.rendered, p.slug, dir, new Map()));
}
for (const [slug, title, md] of [['about', 'About', 'Strategist and advisor working in technology and cyber risk.'], ['contact', 'Contact', 'Add your email or LinkedIn link here.']]) {
  if (!pages.some((p) => p.slug === slug)) await save('pages', slug, `src/content/pages/${slug}`, { title }, md);
}
console.log(`Imported ${posts.length} posts and ${pages.length} pages`);
