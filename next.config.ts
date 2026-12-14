import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Admin routes contain private consumer data — never store or share
  // their responses in any cache.
  headers: async () => [
    {
      source: "/admin/:path*",
      headers: [{ key: "Cache-Control", value: "private, no-store" }],
    },
    {
      source: "/api/admin/:path*",
      headers: [{ key: "Cache-Control", value: "private, no-store" }],
    },
  ],
};

export default nextConfig;
