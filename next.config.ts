import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // serve the self-contained one-line portfolio at the root
      beforeFiles: [{ source: "/", destination: "/one-line.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
