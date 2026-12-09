import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Temporary: case study images are served from Contra's CDN until they are
    // moved into /public.
    remotePatterns: [{ protocol: "https", hostname: "media.contra.com", pathname: "/image/upload/**" }],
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
