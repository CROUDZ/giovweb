'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

function send(data: Record<string, unknown>) {
  const body = JSON.stringify({
    ...data,
    language: navigator.language,
    width: window.innerWidth,
  });
  if (!navigator.sendBeacon?.('/api/track', body)) {
    fetch('/api/track', { method: 'POST', body, keepalive: true }).catch(
      () => {}
    );
  }
}

// Envoie une page vue à /api/track à chaque changement de page, et une action
// à chaque clic sur un élément marqué data-track="nom-de-l-action"
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;

    const params = new URLSearchParams(window.location.search);
    send({
      path: pathname,
      referrer: document.referrer,
      source: params.get('utm_source') || params.get('ref'),
    });
  }, [pathname]);

  // Un seul écouteur pour tout le site : les composants serveur n'ont qu'à
  // poser l'attribut
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const action = target
        ?.closest?.('[data-track]')
        ?.getAttribute('data-track');
      const path = window.location.pathname;
      if (!action || path.startsWith('/admin')) return;
      send({ type: 'action', action, path });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () =>
      document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
