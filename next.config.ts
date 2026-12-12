import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (~20% smaller than WebP) with WebP as the fallback. The first
    // request for each size encodes slower and both formats are cached.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
