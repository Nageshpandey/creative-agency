'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

function sendTrackingData(data: Record<string, unknown>) {
  const payload = JSON.stringify(data);

  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([payload], { type: 'application/json' });
    const sent = navigator.sendBeacon('/api/track', blob);
    if (sent) return;
  }

  fetch('/api/track', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}

function getClientEnvironment() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return undefined;

  const ua = navigator.userAgent || '';
  let browserHint = '';
  let osHint = '';
  let isMobileHint = false;
  let isTabletHint = false;

  const navAny = navigator as unknown as {
    userAgentData?: {
      brands?: { brand: string; version: string }[];
      mobile?: boolean;
      platform?: string;
    };
    brave?: { isBrave?: () => Promise<boolean> };
  };

  if (navAny.userAgentData) {
    if (navAny.userAgentData.platform) {
      osHint = navAny.userAgentData.platform;
    }
    if (typeof navAny.userAgentData.mobile === 'boolean') {
      isMobileHint = navAny.userAgentData.mobile;
    }
    if (Array.isArray(navAny.userAgentData.brands)) {
      const realBrand = navAny.userAgentData.brands.find(
        (b) => !/not[\s_]?a[\s_]?brand|chromium/i.test(b.brand)
      );
      if (realBrand) {
        browserHint = realBrand.brand;
      }
    }
  }

  // Brave Detection
  if (typeof navAny.brave?.isBrave === 'function') {
    browserHint = 'Brave';
  }

  // iPadOS 13+ detection (reports as Macintosh in UA, but has multi-touch)
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) {
    osHint = 'iPadOS';
    isTabletHint = true;
  }

  return {
    clientUa: ua,
    browserHint,
    osHint,
    isMobileHint,
    isTabletHint,
    screenWidth: typeof window.screen !== 'undefined' ? window.screen.width : undefined,
    screenHeight: typeof window.screen !== 'undefined' ? window.screen.height : undefined,
  };
}

export default function VisitorTracker() {
  const pathname = usePathname();
  const currentSessionId = useRef<string | null>(null);
  const sessionStartTime = useRef<number>(Date.now());
  const lastTrackedPath = useRef<string | null>(null);

  // Send duration update for current session
  const flushCurrentSessionDuration = () => {
    if (!currentSessionId.current) return;
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - sessionStartTime.current) / 1000));
    sendTrackingData({
      action: 'heartbeat',
      sessionId: currentSessionId.current,
      duration: elapsedSeconds,
    });
  };

  useEffect(() => {
    if (!pathname) return;

    // Do not track admin portal visits
    if (pathname.startsWith('/codemineralbase') || pathname.startsWith('/api')) {
      return;
    }

    // Flush previous session if moving between pages
    if (lastTrackedPath.current && lastTrackedPath.current !== pathname) {
      flushCurrentSessionDuration();
    }

    // Avoid duplicate initialization on identical path
    if (lastTrackedPath.current === pathname && currentSessionId.current) {
      return;
    }

    lastTrackedPath.current = pathname;

    // Generate new unique session ID and reset timer for this page visit
    const newSessionId = `vis_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    currentSessionId.current = newSessionId;
    sessionStartTime.current = Date.now();

    // 1. Initial Page View tracking with rich client environment hints
    const clientHint = getClientEnvironment();
    sendTrackingData({
      action: 'visit',
      sessionId: newSessionId,
      path: pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      duration: 0,
      clientUa: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      clientHint,
    });

    // 2. High-Accuracy GPS Geolocation detection (silently checks or requests if granted)
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      try {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            const accuracy = Math.round(pos.coords.accuracy);
            if (typeof lat === 'number' && typeof lon === 'number') {
              sendTrackingData({
                action: 'location_update',
                sessionId: newSessionId,
                lat,
                lon,
                accuracy,
                locSource: 'gps',
              });
            }
          },
          () => {
            // Geolocation not granted or timed out, IP fallback is seamlessly active
          },
          {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 60000,
          }
        );
      } catch {
        // Ignore any browser security restrictions
      }
    }

    // 3. Periodic heartbeat while user is actively reading/interacting (every 10s)
    const intervalId = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        flushCurrentSessionDuration();
      }
    }, 10000);

    // 3. Capture exact duration when tab is minimized, switched, or closed
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushCurrentSessionDuration();
      }
    };

    const handleBeforeUnload = () => {
      flushCurrentSessionDuration();
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleBeforeUnload);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
      flushCurrentSessionDuration();
    };
  }, [pathname]);

  return null;
}
