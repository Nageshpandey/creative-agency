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

    // 1. Initial Page View tracking
    sendTrackingData({
      action: 'visit',
      sessionId: newSessionId,
      path: pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      duration: 0,
    });

    // 2. Periodic heartbeat while user is actively reading/interacting (every 10s)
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
