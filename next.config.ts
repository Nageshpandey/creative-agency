import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material', 'lodash'],
  },
  async redirects() {
    return [
      {
        source: '/services/application-development',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/user-experience-design-ued',
        destination: '/services/ui-ux-design',
        permanent: true,
      },
      {
        source: '/services/ai-automation-integrations',
        destination: '/services/ai-automation',
        permanent: true,
      },
      {
        source: '/services/seo-search-engine-optimization',
        destination: '/services/seo-geo',
        permanent: true,
      },
      {
        source: '/services/graphic-design',
        destination: '/services/branding-design',
        permanent: true,
      },
      {
        source: '/services/logo-design',
        destination: '/services/branding-design',
        permanent: true,
      },
      {
        source: '/guarantee-and-refund-policy',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/pricing',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/pricing/:path*',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/solutions',
        destination: '/services',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/codemineralbase/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/api/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
