import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // On the deploy host, Turbopack's child Node process exits before connecting; run the Tailwind loader in threads.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  // The old /products page is now part of My Work.
  redirects: async () => [{ source: "/products", destination: "/work", permanent: true }],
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
};

export default nextConfig;
