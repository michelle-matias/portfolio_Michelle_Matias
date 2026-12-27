import { defineConfig } from "vitest/config";

/** The test questions for the real AI service. Each run costs money. */
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["tests/assistant/*.live.ts"],
    testTimeout: 60_000,
  },
});
