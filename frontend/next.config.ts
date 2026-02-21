import type { NextConfig } from "next";

// Allow Next.js <Image> to fetch from any remote URL by using
// `remotePatterns` wildcard hostname. This config covers both
// http and https protocols and will match any hostname so that
// images can be loaded from arbitrary external sources.
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
