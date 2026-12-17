import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the original JPEGs: Chrome then embeds them as-is in the exported PDF.
    // Optimized WebP/AVIF get re-embedded losslessly and push the PDF past its 10 MB limit.
    unoptimized: true,
  },
};

export default nextConfig;
