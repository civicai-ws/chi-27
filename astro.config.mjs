import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Served from GitHub Pages at https://civicai-ws.github.io
export default defineConfig({
  site: 'https://civicai-ws.github.io',
  base: '/',
  trailingSlash: 'always',
  // Keep the space where a line break separates text from a link or bold text.
  compressHTML: true,
  prefetch: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
