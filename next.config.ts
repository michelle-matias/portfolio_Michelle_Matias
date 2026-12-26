import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Without a layout above `[locale]`, only this file can style every 404.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
