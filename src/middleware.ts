import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Comprehensive list of Search Engines, AI Crawlers, Social Previews, and SEO Bots
const BOT_REGEX =
  /googlebot|google-extended|googleother|vertexbot|inspectiontool|mediapartners-google|adsbot-google|bingbot|bingpreview|msnbot|yandex|baiduspider|duckduckbot|duckassist|slurp|yeti|sogou|seznam|petalbot|applebot|bravebot|qwant|mojeek|360spider|coccoc|twitterbot|facebookexternalhit|facebookbot|meta-externalagent|meta-externalfetcher|linkedinbot|whatsapp|telegrambot|slackbot|discordbot|pinterest|redditbot|skypeuripreview|mastodon|bluesky|bsky|threadsbot|snapchat|quora|ahrefs|semrush|dotbot|rogerbot|mj12bot|blexbot|seokicks|serpstat|screaming frog|sitebulb|uptimerobot|pingdom|lighthouse|gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|anthropic-ai|perplexity|bytespider|amazonbot|cohere-ai|diffbot|ccbot|deepseek|mistral|grok|xai|tavily|firecrawl|kagibot|youbot|phind|iask|omgili|timpi|webzio|dataforseo|imagesift|cursor|devin|codeium|ia_archiver|archive\.org|turnitin|crawler|spider/i;


export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    /\.(?:svg|png|jpg|jpeg|webp|gif|ico|css|js|woff2?|txt|xml|json|map)$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  const ua = req.headers.get('user-agent') || '';

  // Intercept and log all search engine bots and crawlers visiting content pages
  if (BOT_REGEX.test(ua)) {
    const forwardedFor = req.headers.get('x-forwarded-for');
      const cfIp = req.headers.get('cf-connecting-ip');
      const realIp = req.headers.get('x-real-ip');
      const clientIp =
        (forwardedFor ? forwardedFor.split(',')[0].trim() : '') ||
        cfIp ||
        realIp ||
        '127.0.0.1';

      const trackUrl = new URL('/api/track', req.url);

      // Asynchronously record bot crawl in background
      fetch(trackUrl.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': clientIp,
          'user-agent': ua,
        },
        body: JSON.stringify({
          action: 'bot_crawl',
          path: pathname,
          ip: clientIp,
          userAgent: ua,
          referrer: req.headers.get('referer') || 'Direct Search Crawler',
        }),
      }).catch(() => {});
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match page routes only; skip APIs, Next internals, metadata files, and static assets
     */
    '/((?!api/|_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|opengraph-image|robots.txt|sitemap.xml|feed.xml|llms.txt|llms-full.txt).*)',
  ],
};
