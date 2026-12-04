// Public site origin, used for canonical URLs, sitemap, robots and absolute OG image links.
// Set NEXT_PUBLIC_SITE_URL to the production domain (e.g. https://www.smipartners.com).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "SMI Partners";
export const SITE_TITLE = "SMI Partners | International Strategy, Investment & Diplomacy";
export const SITE_DESCRIPTION =
  "SMI Partners helps companies, investors, governments and foundations turn international needs into practical action: market entry, investment and diplomacy.";
