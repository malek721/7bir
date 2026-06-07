import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // RSC + App Router optimizations
    optimizePackageImports: ["@tanstack/react-query"],
  },
};

export default nextConfig;
