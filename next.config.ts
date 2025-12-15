import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // reactStrictMode: false,
  /* config options here */

  // Allow images from localhost
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'renowned-ducks-862d968eaa.strapiapp.com',
      },
      {
        protocol: 'https',
        hostname: 'renowned-ducks-862d968eaa.media.strapiapp.com',
      },
      // temporarily for testing with second deployed backend
      {
        protocol: 'https',
        hostname: 'cheerful-dog-796219912d.strapiapp.com',
      },
      {
        protocol: 'https',
        hostname: 'cheerful-dog-796219912d.strapiapp.com',
      }
    ],
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
