'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    // Avoid re-tracking the same path in rapid succession (e.g. fast re-renders)
    if (!pathname || pathname === lastTrackedPath.current) return;
    
    // Do not track admin portal visits
    if (pathname.startsWith('/codemineralbase') || pathname.startsWith('/api')) {
      return;
    }

    lastTrackedPath.current = pathname;

    const trackVisit = async () => {
      try {
        await fetch('/api/track', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            path: pathname,
            referrer: typeof document !== 'undefined' ? document.referrer : '',
          }),
        });
      } catch {
        // Silently catch tracking errors so user experience is never impacted
      }
    };

    // Delay slightly so it doesn't block initial interactive paint
    const timer = setTimeout(() => {
      trackVisit();
    }, 400);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
