// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { siteConfig } from './site.config.mjs';

// Static output by default — portable to any host with no vendor adapter.
export default defineConfig({
  site: siteConfig.site,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx()],
});
