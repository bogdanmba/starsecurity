import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// BASE_PATH se folosește doar pentru copia de test de pe GitHub Pages (/starsecurity).
export default defineConfig({
  site: 'https://starsecurity.ro',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/oferta/multumim') && !page.includes('/404') && !page.endsWith('.txt'),
      lastmod: new Date(),
      changefreq: 'monthly',
    }),
  ],
});
