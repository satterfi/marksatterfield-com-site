/*
  fetch-missing-images.mjs
  PURPOSE: download the images that articles and pages still load from WordPress,
  save each one next to its Markdown file, and point the Markdown at the local copy.
  Only image links change; your text is left alone. Safe to run more than once.

  RUN IT from the site's top folder, while WordPress is still online:
      node scripts/fetch-missing-images.mjs
*/
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'src/content';                        // where posts and pages live
const SITE = 'https://www.marksatterfield.com';    // the WordPress site

// An upload address, with any number of folders before wp-content.
// The optional "i1.wp.com/" part covers copies served by WordPress's image cache.
const UPLOAD = /https?:\/\/(?:i\d\.wp\.com\/)?(?:www\.)?marksatterfield\.com\/(?:[\w-]+\/)*wp-content\/uploads\/[^\s)"'<>]+/g;

// Turns [![picture](file)](wordpress page) into just the picture,
// because those WordPress pages will disappear.
const LINKED = /\[(!\[[^\]]*\]\([^)]*\))\]\(https?:\/\/(?:www\.)?marksatterfield\.com\/wp2\/[^)]*\)/g;

// Folders where WordPress may really keep its uploads. Old links can point to a
// folder that no longer exists, so each of these is tried in turn.
const FOLDERS = ['/wp2/wp2/wp', '/wp2/wp2', '/wp2/wp', '/wp2', '/wp', ''];

// Download one address. Returns the bytes, or null if it is not a working image.
async function download(url) {
  try {
    const res = await fetch(url);
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !type.startsWith('image/')) return null;   // skip error pages
    return Buffer.from(await res.arrayBuffer());
  } catch {
    return null;                                             // network problem
  }
}

const failed = [];                                 // reported at the end
let saved = 0;                                     // how many images were stored

// Look at every Markdown file under src/content
for (const name of await readdir(ROOT, { recursive: true })) {
  if (!name.endsWith('.md')) continue;
  const file = path.join(ROOT, name);
  const before = await readFile(file, 'utf8');
  let text = before;

  for (const url of new Set(before.match(UPLOAD) ?? [])) {
    // Drop the cache server and "?fit=..." settings to get the plain address
    const clean = SITE + url.replace(/^.*?marksatterfield\.com/, '').split('?')[0];
    // WordPress names small copies photo-300x200.jpg; try the full-size file first
    const original = clean.replace(/-\d+x\d+(?=\.\w+$)/, '');

    // Try the linked folder first, then every other folder; full size before small copy
    const linked = clean.slice(SITE.length).split('/wp-content/')[0];
    const candidates = new Set();
    for (const folder of [linked, ...FOLDERS]) {
      for (const address of [original, clean]) {
        candidates.add(`${SITE}${folder}/wp-content/${address.split('/wp-content/')[1]}`);
      }
    }

    let data = null;
    let used = original;
    for (const candidate of candidates) {
      data = await download(candidate);
      if (data) { used = candidate; console.log(`Found ${candidate}`); break; }
    }
    if (!data) { failed.push(`${file}: ${url}`); continue; } // keep the old link

    // Build a tidy file name; the year and month prevent two "image.png" files clashing
    const [year, month, base] = used.split('/').slice(-3);
    const local = `${year}-${month}-${decodeURIComponent(base)}`
      .toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/-+\./g, '.');

    await writeFile(path.join(path.dirname(file), local), data);
    text = text.replaceAll(url, `./${local}`);     // point the article at the copy
    saved++;
  }

  text = text.replace(LINKED, '$1');               // remove links to WordPress pages
  if (text !== before) await writeFile(file, text);
}

console.log(`Saved ${saved} images.`);
if (failed.length) console.log(`Could not download ${failed.length}:\n${failed.join('\n')}`);
