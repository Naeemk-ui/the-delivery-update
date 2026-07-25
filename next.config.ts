import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/deliveryman/apply',
        destination: 'https://thedelivery.co.za/deliveryman/apply',
        permanent: false,
      },
      {
        source: '/vendor/apply',
        destination: 'https://thedelivery.co.za/vendor/apply',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    // Points localization requests to the live backend.
    const legacyHost = process.env.LEGACY_BACKEND_URL || 'https://thedelivery.co.za';

    return {
      beforeFiles: [
        // Localization
        { source: '/lang/:path*', destination: `${legacyHost}/lang/:path*` },
      ],
    };
  },
};

export default nextConfig;
