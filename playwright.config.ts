import { defineConfig } from "@playwright/test";

const url = "http://localhost:3210";

/** Checks the built site in a browser. Run `npm run build` first. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: url,
    // Skips the entrance animations, so that colours are checked at full strength.
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command: "npm run start -- --port 3210",
    url: `${url}/en`,
    reuseExistingServer: !process.env.CI,
  },
});
