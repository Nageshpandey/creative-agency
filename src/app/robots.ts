import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.codeminerals.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/codemineralbase/', '/api/admin/'],
      },
      {
        userAgent: ['Googlebot', 'Bingbot', 'msnbot', 'Slurp', 'DuckDuckBot', 'Baiduspider', 'YandexBot'],
        allow: '/',
        disallow: ['/codemineralbase/', '/api/admin/'],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'PerplexityBot',
          'ClaudeBot',
          'Claude-Web',
          'Applebot',
          'Applebot-Extended',
          'Google-Extended',
          'ByteSpider',
          'Diffbot',
          'Cohere-ai',
        ],
        allow: '/',
        disallow: ['/codemineralbase/', '/api/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
