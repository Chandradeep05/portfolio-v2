import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [92, 95, 100],
    deviceSizes: [420, 640, 768, 1024, 1280, 1440],
    imageSizes: [320, 390, 480, 640, 800],
  },
  async redirects() {
    return [
      {
        source: "/astra-graph",
        destination: "/anvaya",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
