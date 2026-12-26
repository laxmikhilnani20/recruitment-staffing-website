import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages project site: https://laxmikhilnani20.github.io/recruitment-staffing-website/
  site: 'https://laxmikhilnani20.github.io',
  base: '/recruitment-staffing-website',
  output: 'static',
  build: { format: 'directory' },
});
