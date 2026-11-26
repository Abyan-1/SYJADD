// @ts-check
// The ONE place that sets the domain. Override with PUBLIC_SITE_URL if it changes.
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://syhadd.com';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Pages are prerendered (static) by default. Only API routes that opt out with
// `export const prerender = false` run as Vercel serverless functions.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
  build: { format: 'directory' },
});
