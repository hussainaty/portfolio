/**
 * Absolute site URL for metadata, Open Graph, sitemap and robots.
 * Order: an explicit NEXT_PUBLIC_SITE_URL (custom domain), then the
 * production URL Vercel injects at build time, then localhost for dev.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
