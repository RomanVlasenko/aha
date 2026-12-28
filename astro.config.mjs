import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// SITE_URL overrides the address, e.g. for a test host.
const site = process.env.SITE_URL ?? 'https://aha.romanvlasenko.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  // Ties each page to its other language. The root is only a language chooser, so it is left out.
  integrations: [
    sitemap({
      filter: (page) => page !== new URL('/', site).href,
      i18n: { defaultLocale: 'en', locales: { en: 'en', uk: 'uk' } },
    }),
  ],
  // Keep scripts and fonts as separate files so the content security policy stays strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
