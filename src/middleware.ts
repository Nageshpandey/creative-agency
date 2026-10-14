import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const BOT_REGEX =
  /googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|twitterbot|facebookexternalhit|meta-externalagent|linkedinbot|whatsapp|telegrambot|slackbot|discordbot|applebot|ahrefs|semrush|petalbot|bytespider|gptbot|claudebot|perplexity|crawler|spider/i;

export async function middleware(req: NextRequest) {
  const ua = req.headers.get('user-agent') || '';

  // Intercept and log all search engine bots and crawlers visiting the site
  if (BOT_REGEX.test(ua)) {
    const pathname = req.nextUrl.pathname;

    // Avoid logging static bundles or internal api loops
    if (!pathname.startsWith('/api/') && !pathname.startsWith('/_next/')) {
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
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon.png
     */
    '/((?!_next/static|_next/image|favicon.ico|icon.png).*)',
  ],
};
