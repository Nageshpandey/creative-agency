import { NextRequest, NextResponse } from 'next/server';
import { recordVisitorLog } from '@/lib/visitorStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));

    // Extract client IP address from x-forwarded-for, cf-connecting-ip, or x-real-ip
    const forwardedFor = req.headers.get('x-forwarded-for');
    const cfIp = req.headers.get('cf-connecting-ip');
    const realIp = req.headers.get('x-real-ip');

    // x-forwarded-for can be a list of IPs: "client, proxy1, proxy2"
    let clientIp = (forwardedFor ? forwardedFor.split(',')[0].trim() : '') || cfIp || realIp || '127.0.0.1';

    // Normalize IPv6 localhost
    if (clientIp === '::1' || clientIp === '::ffff:127.0.0.1') {
      clientIp = '127.0.0.1';
    }

    const path = typeof body.path === 'string' ? body.path : '/';
    const referrer = typeof body.referrer === 'string' && body.referrer ? body.referrer : (req.headers.get('referer') || 'Direct');
    const userAgent = req.headers.get('user-agent') || '';

    // Ignore admin dashboard routes to avoid skewing tracking
    if (path.startsWith('/codemineralbase') || path.startsWith('/api')) {
      return NextResponse.json({ success: true, ignored: true });
    }

    // Record visit asynchronously
    const log = await recordVisitorLog({
      ip: clientIp,
      path,
      referrer,
      userAgent,
      headers: req.headers,
    });

    return NextResponse.json({ success: true, logId: log.id });
  } catch (error) {
    console.error('[API/TRACK] Error recording visitor:', error);
    return NextResponse.json({ success: false, message: 'Failed to record tracking' }, { status: 500 });
  }
}
