import { NextRequest, NextResponse } from 'next/server';
import { recordVisitorLog, updateVisitorLogDuration, updateVisitorLogLocation } from '@/lib/visitorStore';

export async function POST(req: NextRequest) {
  try {
    let body: Record<string, unknown> = {};
    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      body = await req.json().catch(() => ({}));
    } else {
      const rawText = await req.text().catch(() => '');
      if (rawText) {
        try {
          body = JSON.parse(rawText);
        } catch {
          body = {};
        }
      }
    }

    const action = typeof body.action === 'string' ? body.action : 'visit';
    const sessionId =
      (typeof body.sessionId === 'string' && body.sessionId.trim()) ||
      (typeof body.logId === 'string' && body.logId.trim()) ||
      undefined;
    const duration =
      typeof body.duration === 'number'
        ? body.duration
        : typeof body.duration === 'string'
        ? parseFloat(body.duration)
        : undefined;

    // Handle high-accuracy GPS location update from client browser
    if (action === 'location_update' || action === 'location' || (sessionId && typeof body.lat === 'number' && typeof body.lon === 'number' && !body.path)) {
      if (sessionId && typeof body.lat === 'number' && typeof body.lon === 'number') {
        await updateVisitorLogLocation(sessionId, {
          lat: body.lat,
          lon: body.lon,
          exactAddress: typeof body.exactAddress === 'string' ? body.exactAddress : undefined,
          accuracy: typeof body.accuracy === 'number' ? body.accuracy : undefined,
          locSource: body.locSource === 'gps' ? 'gps' : 'ip',
          city: typeof body.city === 'string' ? body.city : undefined,
          region: typeof body.region === 'string' ? body.region : undefined,
          postalCode: typeof body.postalCode === 'string' ? body.postalCode : undefined,
        });
        return NextResponse.json({ success: true, locationUpdated: true, sessionId });
      }
    }

    // Handle session duration heartbeat / exit update
    if (action === 'heartbeat' || action === 'duration' || (sessionId && typeof duration === 'number' && !body.path)) {
      if (sessionId && typeof duration === 'number' && !isNaN(duration)) {
        await updateVisitorLogDuration(sessionId, duration);
        return NextResponse.json({ success: true, updated: true, sessionId, duration });
      }
    }

    // Extract client IP address from x-forwarded-for, cf-connecting-ip, or x-real-ip
    const forwardedFor = req.headers.get('x-forwarded-for');
    const cfIp = req.headers.get('cf-connecting-ip');
    const realIp = req.headers.get('x-real-ip');

    // x-forwarded-for can be a list of IPs: "client, proxy1, proxy2"
    let clientIp =
      (typeof body.ip === 'string' && body.ip.trim() && body.ip !== '127.0.0.1' ? body.ip.trim() : '') ||
      (forwardedFor ? forwardedFor.split(',')[0].trim() : '') ||
      cfIp ||
      realIp ||
      (typeof body.ip === 'string' && body.ip.trim() ? body.ip.trim() : '') ||
      '127.0.0.1';

    // Normalize IPv6 localhost
    if (clientIp === '::1' || clientIp === '::ffff:127.0.0.1') {
      clientIp = '127.0.0.1';
    }

    const path = typeof body.path === 'string' ? body.path : '/';
    const referrer = typeof body.referrer === 'string' && body.referrer ? body.referrer : (req.headers.get('referer') || 'Direct');
    const clientUa = typeof body.clientUa === 'string' && body.clientUa.trim() ? body.clientUa.trim() : '';
    const userAgent =
      (typeof body.userAgent === 'string' && body.userAgent.trim() ? body.userAgent.trim() : '') ||
      clientUa ||
      req.headers.get('user-agent') ||
      '';
    const clientHint = typeof body.clientHint === 'object' && body.clientHint ? (body.clientHint as Record<string, unknown>) : undefined;

    // Ignore admin dashboard routes to avoid skewing tracking
    if (path.startsWith('/codemineralbase') || path.startsWith('/api')) {
      return NextResponse.json({ success: true, ignored: true });
    }

    // Record visit asynchronously
    const log = await recordVisitorLog({
      sessionId,
      ip: clientIp,
      path,
      referrer,
      userAgent,
      headers: req.headers,
      duration: typeof duration === 'number' && !isNaN(duration) ? duration : 0,
      clientHint: clientHint as any,
    });

    return NextResponse.json({ success: true, logId: log.id, sessionId: log.sessionId || log.id });
  } catch (error) {
    console.error('[API/TRACK] Error recording visitor:', error);
    return NextResponse.json({ success: false, message: 'Failed to record tracking' }, { status: 500 });
  }
}
