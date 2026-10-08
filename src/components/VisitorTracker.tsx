'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    // Do not track admin portal visits
    if (pathname.startsWith('/codemineralbase') || pathname.startsWith('/api')) {
      return;
    }

    // Avoid duplicate tracking on the same path
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    const payload = JSON.stringify({
      path: pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    });

    // 1. sendBeacon is non-blocking, reliable, and immune to tab close/navigation
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      const sent = navigator.sendBeacon('/api/track', blob);
      if (sent) return;
    }

    // 2. Fetch with keepalive: true ensures background delivery even on navigation
    fetch('/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Silently catch tracking errors so user experience is never impacted
    });
  }, [pathname]);

  return null;
}
