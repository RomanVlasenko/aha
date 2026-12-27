import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set SITE_URL when the subdomain is chosen, e.g. https://psych.romanvlasenko.com
  site: process.env.SITE_URL,
  trailingSlash: 'always',
  // Keep scripts and fonts as separate files so the content security policy stays strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
