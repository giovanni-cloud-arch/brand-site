import type { APIRoute } from 'astro';

// Never add "Disallow: /" here for pre-launch: a crawler that can't fetch a page never sees its
// noindex tag, and the URL can still get indexed from links. PRE_LAUNCH in src/config.ts handles it.

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
