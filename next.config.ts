import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pure static HTML: every route is prerendered to /out at build time.
  output: "export",
  // /research -> /research/index.html, matching the canonical URLs.
  trailingSlash: true,
  images: { unoptimized: true },
  // A stray lockfile in the home directory confuses root detection.
  turbopack: { root: __dirname },
};

export default nextConfig;
