// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The one place the public URL lives. Change the default here, or set SITE_URL at build time.
const SITE_URL = process.env.SITE_URL ?? 'https://example.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // The CloudFront Function maps /x/ to /x/index.html, so every page is a folder.
  trailingSlash: 'always',
  // CSP allows inline styles (not scripts): inlining the small CSS saves a request per page.
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  devToolbar: { enabled: false },
  vite: {
    // CSP is script-src 'self': never inline a script (or any asset) into the HTML.
    build: { assetsInlineLimit: 0 },
  },
});
