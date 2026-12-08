import type { NextConfig } from "next";

// PAGES_BASE_PATH é definido só no build do GitHub Pages (ex.: "/site-isabel-abreu").
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
