// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.identitysummit.cloud',
  integrations: [sitemap()],
  redirects: {
    '/agenda': '/archive/2026',
    '/speaker': '/archive/2026',
  },

  vite: {
    plugins: [tailwindcss()]
  }
});