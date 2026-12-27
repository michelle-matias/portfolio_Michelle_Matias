/** Set by Vercel to the main address of the site, without `https://`. */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * The public address, without a slash at the end. It is only known once the
 * site is published, so other builds use the local address.
 */
export const siteUrl = (
  process.env.SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/+$/, "");
