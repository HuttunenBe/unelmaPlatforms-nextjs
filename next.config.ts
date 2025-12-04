import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  // reactStrictMode: false, 
  /* config options here */

  // Allow images from localhost
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost"
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com"
      }
    ],
  },
};

export default nextConfig;
