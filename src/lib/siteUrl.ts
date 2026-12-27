/**
 * The public address, without a slash at the end. It is only known once the
 * site is published, so other builds use the local address.
 */
export const siteUrl = (
  process.env.SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");
