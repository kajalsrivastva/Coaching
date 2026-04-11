import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["localhost"],
  },
  reactCompiler: true,
  devIndicators: false,
};

export default nextConfig;
