import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yakubulaw.com',

  // Keep spaces between inline elements exactly as written (Astro 7 strips them by default).
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
    // Keep vendor prefixes that iPhones on older iOS versions still need.
    build: { cssTarget: ['safari15', 'chrome107', 'firefox104'] },
  },

  integrations: [sitemap()],
});
