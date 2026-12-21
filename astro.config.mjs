import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.marksatterfield.com',
  trailingSlash: 'always',
  image: { layout: 'constrained', responsiveStyles: true },
});
