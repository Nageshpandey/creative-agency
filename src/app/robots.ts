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
          'BraveBot',
          'Qwantify',
          'MojeekBot',
          'Sogou web spider',
          '360Spider',
          'CocCocBot',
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
          'DeepSeekBot',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'FacebookBot',
          'MistralAI',
          'MistralBot',
          'Grok',
          'xai-bot',
          'Applebot',
          'Applebot-Extended',
          'Google-Extended',
          'ByteSpider',
          'Diffbot',
          'Cohere-ai',
          'CCBot',
          'Amazonbot',
          'YouBot',
          'TavilyBot',
          'FirecrawlAgent',
          'KagiBot',
          'DuckAssistBot',
        ],
        allow: '/',
        disallow: ['/codemineralbase/', '/api/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
