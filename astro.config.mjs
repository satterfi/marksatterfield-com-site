// Astro settings for marksatterfield.com
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.marksatterfield.com', // used for canonical links
  trailingSlash: 'always',                 // addresses end in "/", like the old WordPress ones
  // Resize every image at build time and give the browser several sizes to pick from.
  image: { layout: 'constrained', responsiveStyles: true },
});
