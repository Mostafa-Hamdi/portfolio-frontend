import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    deviceSizes: [480, 640, 828, 1080, 1440],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 80],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
