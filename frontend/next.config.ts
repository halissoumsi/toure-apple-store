import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 96, 160, 256, 384, 512],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
