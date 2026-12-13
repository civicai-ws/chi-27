import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Served from GitHub Pages at https://tulanecs.github.io/civicai
export default defineConfig({
  site: 'https://tulanecs.github.io',
  base: '/civicai',
  trailingSlash: 'always',
  // Keep the space where a line break separates text from a link or bold text.
  compressHTML: true,
  prefetch: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
