import { afterEach, beforeEach, expect, it, vi } from "vitest";

async function getSiteUrl(siteUrl: string, vercelDomain: string) {
  vi.stubEnv("SITE_URL", siteUrl);
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", vercelDomain);
  return (await import("@/lib/siteUrl")).siteUrl;
}

beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllEnvs());

it("uses the address that Vercel gives the site", async () => {
  expect(await getSiteUrl("", "example.vercel.app")).toBe(
    "https://example.vercel.app",
  );
});

it("prefers the address in the settings", async () => {
  expect(await getSiteUrl("https://example.com/", "example.vercel.app")).toBe(
    "https://example.com",
  );
});

it("uses the local address before the site is published", async () => {
  expect(await getSiteUrl("", "")).toBe("http://localhost:3000");
});
