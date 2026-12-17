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

async function localize(url) {
  const u = new URL(url, SITE);
  const file = 'images' + decodeURIComponent(u.pathname).replace(/^.*\/uploads/, '');
  const r = await fetch(u);
  if (!r.ok) { console.warn('Missing image', u.href); return url; }
  await fs.mkdir(path.dirname(`public/${file}`), { recursive: true });
  await fs.writeFile(`public/${file}`, Buffer.from(await r.arrayBuffer()));
  return '/' + encodeURI(file);
}

async function body(html) {
  let md = td.turndown(html);
  const urls = new Set(md.match(/https?:\/\/(www\.)?marksatterfield\.com\/(wp2\/)?wp-content\/uploads\/[^\s)"']+/g));
  for (const u of [...urls].sort((a, b) => b.length - a.length)) md = md.replaceAll(u, await localize(u));
  return md.replace(/https?:\/\/(www\.)?marksatterfield\.com\/(?=post\/|contact|about)/g, '/');
}

const save = (dir, name, data, md) => fs.writeFile(`src/content/${dir}/${name}.md`,
  `---\n${Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n')}\n---\n\n${md}\n`);

const posts = await api('posts');
for (const p of posts) {
  const img = p._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  await save('posts', p.slug, {
    title: text(p.title.rendered), date: p.date.slice(0, 10), description: text(p.excerpt.rendered).slice(0, 220),
    categories: (p._embedded?.['wp:term']?.[0] ?? []).map((c) => text(c.name)),
    image: img && await localize(img),
  }, await body(p.content.rendered));
}
const pages = await api('pages');
for (const p of pages) await save('pages', p.slug, { title: text(p.title.rendered) }, await body(p.content.rendered));
console.log(`Imported ${posts.length} posts and ${pages.length} pages`);
