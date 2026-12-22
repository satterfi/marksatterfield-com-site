# Project notes: marksatterfield.com

Read this first when asking for changes (or when handing the project to someone new).

## How it fits together
- **Site repo** (this one): content and settings only.
- **Theme repo** `satterfi/chalkline-theme` (the shared theme): builds the pages, styles, tag cloud, all-articles page,
  and provides the import and image tools. See its README for every setting.
  This site installs it by version tag in package.json, e.g. `github:satterfi/chalkline-theme#v3.0.0`.
- **Hosting:** Cloudflare Worker `marksatterfield-com-site`, built from the `main` branch.

## Home page blocks
`home.sections` in src/site.json picks and orders the blocks: featured, topics, carousel, tagCloud, latest.

## Where things live
- `src/site.json`   all site settings (name, address, menu, footer, routes, redirects, import).
- `astro.config.mjs` and `src/content.config.ts`   one-line hookups to the theme. Rarely edited.
- `src/content/posts/<name>/index.md`   one folder per article, images beside it.
- `src/content/pages/<name>/index.md`   About, Contact and other pages.
- `docs/post-template.md`   copy this to start a new post.
- `public/admin/`   Sveltia web editor (reads and saves the `dev` branch).
- Generated automatically on every build, with no files: home, /articles/ (filterable), /tags/ (tag cloud),
  category and tag pages, redirects for old WordPress listing pages.

## Workflow
1. Work on `dev` (GitHub web editor or a Codespace). Stop the Codespace when done.
2. Open a pull request `dev` into `main` and merge it. That publishes.
3. To change the theme: edit `chalkline-theme`, push, tag a new version, then bump the version in this repo's
   package.json, run `npm install`, commit and push.
Cloudflare preview builds are turned off on purpose. Do not re-run the WordPress import after editing posts.

## Decisions
- Category = broad topic on the home page. Tags = narrow labels with their own pages and the tag cloud.
- Post addresses stay `/post/<name>/` and `/post/category/<name>/` to match the old WordPress site.
- Goal: no stock photos. Use own images and fill in `imageCredit`. Posts without an image get generated cover art.
- WordPress listing pages (article grid, carousel, tag cloud) are not stored as files; the theme generates them.
