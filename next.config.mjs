/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.visionarchitecture.co.in',
          },
        ],
        destination: 'https://visionarchitecture.co.in/:path*',
        permanent: true,
      },
      {
        source: '/cookies-policy',
        destination: '/cookie-policy',
        permanent: true,
      },
      {
        source: '/terms-conditions',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/landscape',
        destination: '/hospitality-architecture',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
      },
      {
        protocol: 'https',
        hostname: '*.website-files.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.website-files.com',
      },
    ],
  },
};

export default nextConfig;
