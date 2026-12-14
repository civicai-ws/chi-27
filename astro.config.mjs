import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Served from GitHub Pages at https://syedamahnoorasad.github.io/civic-ai-chi-27-workshop
export default defineConfig({
  site: 'https://syedamahnoorasad.github.io',
  base: '/civic-ai-chi-27-workshop',
  trailingSlash: 'always',
  // Keep the space where a line break separates text from a link or bold text.
  compressHTML: true,
  prefetch: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
