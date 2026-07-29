import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    remotePatterns: [new URL("https://shopping-phinf.pstatic.net/**")],
  },
};

export default nextConfig;
