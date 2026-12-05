// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { publicContentReady } from './src/data/profile.ts';

const site = process.env.PORTFOLIO_SITE_URL || 'https://zakyr.my.id';
const release = process.env.NETLIFY === 'true' || process.env.PORTFOLIO_RELEASE === '1';

const origin = new URL(site);
if (origin.protocol !== 'https:' || origin.origin !== site.replace(/\/$/, '')) {
  throw new Error('PORTFOLIO_SITE_URL must be an HTTPS origin without credentials, path, query or fragment.');
}

if (release && !publicContentReady) {
  throw new Error('Release requires approved portfolio content and a public email in src/data/profile.ts.');
}

export default defineConfig({
  output: 'static',
  site,
  integrations: publicContentReady
    ? [sitemap({ i18n: { defaultLocale: 'id', locales: { id: 'id', en: 'en' } } })]
    : [],
  vite: { plugins: [tailwindcss()] },
});
