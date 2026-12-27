import { defineConfig } from 'astro/config';

export default defineConfig({
  // SITE_URL overrides the address, e.g. for a test host.
  site: process.env.SITE_URL ?? 'https://aha.romanvlasenko.com',
  trailingSlash: 'always',
  // Keep scripts and fonts as separate files so the content security policy stays strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
