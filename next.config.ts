import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Point the plugin to our i18n/request.ts file
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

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

export default withNextIntl(nextConfig);
