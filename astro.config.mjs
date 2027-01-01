// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.identitysummit.cloud',
  integrations: [sitemap()],
  // Astro 7 entfernt sonst Leerzeichen zwischen Inline-Elementen (z. B. Navigation, Archivseiten).
  compressHTML: true,
  redirects: {
    '/agenda': '/archive/2026',
    '/speaker': '/archive/2026',
  },

  vite: {
    plugins: [tailwindcss()],
    // Ohne Ziel entfernt Vite 8 Vendor-Prefixe, die aeltere Safari-Versionen brauchen.
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] }
  }
});