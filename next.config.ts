import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    // Cloudflare Workers has no built-in Next.js image optimizer;
    // images in /public are already resized, so serve them as-is.
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;

// Enables Cloudflare bindings during `next dev`
initOpenNextCloudflareForDev();
