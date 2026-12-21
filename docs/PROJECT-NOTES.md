# Project notes: marksatterfield.com

Read this first when asking for changes (or when handing the project to someone new).

## How it fits together
- **Site repo** (this one): the content and page wiring. Astro static site.
- **Theme repo** `satterfi/site-theme`: shared look (Base, Landing, Card, Post, theme.css).
  This site installs it by version tag in package.json, e.g. `github:satterfi/site-theme#v1.3.0`.
- **Hosting:** Cloudflare Worker `marksatterfield-com-site`, built from the `main` branch.

## Where things live
- `src/site.json`   site name, headline, menu, footer text, optional `style` overrides.
- `src/content/posts/<name>/index.md`   one folder per article, images beside it.
- `src/content/pages/<name>/index.md`   About, Contact and other pages.
- `src/content.config.ts`   the allowed post fields (title, date, categories, tags, image, ...).
- `src/pages/`   index (home), post/[slug], post/category/[category], post/tag/[tag], [page], 404.
- `scripts/import.mjs`   one-time WordPress import. Do not re-run after editing posts.
- `scripts/image-report.mjs`   `npm run images` lists every image and its credit.
- `public/admin/`   Sveltia web editor (reads and saves the `dev` branch).
- `docs/post-template.md`   copy this to start a new post.

## Workflow
1. Work on `dev` (GitHub web editor or a Codespace). Stop the Codespace when done.
2. Open a pull request `dev` into `main` and merge it. That publishes.
3. To change the theme: edit `site-theme`, push, tag a new version (`git tag v1.x.0 && git push origin v1.x.0`),
   then bump the version in this repo's package.json, run `npm install`, commit and push.
Cloudflare preview builds are turned off on purpose.

## Decisions
- Category = broad topic shown on the home page. Tags = narrow labels with their own pages.
- Post addresses stay `/post/<name>/` and `/post/category/<name>/` to match the old WordPress site.
- Goal: no stock photos. Use own images; fill in `imageCredit` for each. Posts without an image get generated cover art.

## Ideas not built yet
Tag cloud, search, RSS feed, contact form.
