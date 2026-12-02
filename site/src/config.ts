// Site-wide settings. Holding site: no personal data lives here yet.
// The site URL itself is set in astro.config.mjs (SITE_URL) and read via Astro.site.

// Pre-launch mode. While true, every page gets <meta name="robots" content="noindex, nofollow">
// and an "under construction" banner. Set to false to launch.
// robots.txt deliberately stays "Allow: /", so crawlers can fetch pages and see the noindex tag.
export const PRE_LAUNCH = true;

export const site = {
  name: 'Coming soon', // shown in the browser tab; replace at launch
  description: 'This site is under construction.',
};
