'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Envoie une page vue à /api/track à chaque changement de page
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;

    const params = new URLSearchParams(window.location.search);
    const body = JSON.stringify({
      path: pathname,
      referrer: document.referrer,
      source: params.get('utm_source') || params.get('ref'),
      language: navigator.language,
      width: window.innerWidth,
    });

    if (!navigator.sendBeacon?.('/api/track', body)) {
      fetch('/api/track', { method: 'POST', body, keepalive: true }).catch(
        () => {}
      );
    }
  }, [pathname]);

  return null;
}
