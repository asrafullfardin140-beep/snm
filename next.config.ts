import type { NextConfig } from "next";

/**
 * Next.js config for SnM Millwork.
 * Static HTML drafts in design-draft/ and studio-a7k2/ are ignored by the app.
 */
const nextConfig: NextConfig = {
  // Optimize raster/webp assets served from /public/media
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
