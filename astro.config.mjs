// @ts-check
// The ONE place that sets the domain. Override with PUBLIC_SITE_URL if it changes.
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://syjadd.com';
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
    // /admin is the CMS and /thank-you is noindex: keep both out of the sitemap.
    sitemap({ filter: (page) => !/\/(admin|thank-you)(\/|$)/.test(page) }),
  ],
  build: { format: 'directory' },
  // Astro's built-in origin check compares the browser's Origin with the URL
  // the function sees, which differs on Vercel (deployment URL vs. alias) and
  // rejected every form with 403. src/lib/forms.ts does its own check instead,
  // against the Host the browser actually requested.
  security: { checkOrigin: false },
});
