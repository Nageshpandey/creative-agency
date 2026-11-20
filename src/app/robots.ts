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
        userAgent: [
          'Googlebot',
          'Bingbot',
          'msnbot',
          'Slurp',
          'DuckDuckBot',
          'Baiduspider',
          'YandexBot',
          'Yeti',
          'SeznamBot',
          'PetalBot',
        ],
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
          'anthropic-ai',
          'Applebot',
          'Applebot-Extended',
          'Google-Extended',
          'ByteSpider',
          'Diffbot',
          'Cohere-ai',
          'CCBot',
          'Amazonbot',
          'YouBot',
        ],
        allow: '/',
        disallow: ['/codemineralbase/', '/api/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
