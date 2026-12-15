import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Artwork uses quality 90 (ArtImage), everything else the default 75.
  images: { qualities: [75, 90] },
};

export default nextConfig;
