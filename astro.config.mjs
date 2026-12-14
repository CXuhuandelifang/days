import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/site.config';

const site = process.env.SITE_URL || siteConfig.siteUrl;
const rawBase = process.env.BASE_PATH ?? siteConfig.basePath;
const base = rawBase && rawBase !== '/' ? rawBase.replace(/\/+$/, '') : '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
