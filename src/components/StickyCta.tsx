'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { CONTACT_HREF } from '@/lib/navigation';

// Bouton de devis toujours à portée de pouce sur mobile, une fois le haut de
// page passé. Il disparaît quand le formulaire ou un appel à l'action est à
// l'écran, pour ne pas faire doublon.
const StickyCta = () => {
  const [pastTop, setPastTop] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const top =
      document.getElementById('accueil') ?? document.querySelector('main h1');
    const targets = document.querySelectorAll('#contact, #cta-title');
    if (!top) return;

    const topObserver = new IntersectionObserver(([entry]) =>
      setPastTop(!entry.isIntersecting)
    );
    const visible = new Set<Element>();
    const ctaObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setCtaVisible(visible.size > 0);
      },
      { threshold: 0.1 }
    );
    topObserver.observe(top);
    targets.forEach((target) => ctaObserver.observe(target));
    return () => {
      topObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const visible = pastTop && !ctaVisible;

  return (
    <div
      className={cn(
        'md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-paper/95 backdrop-blur border-t border-line transition-transform duration-300 motion-reduce:transition-none',
        visible ? 'translate-y-0' : 'translate-y-full'
      )}
      aria-hidden={!visible}
      inert={!visible}
    >
      <Link
        href={CONTACT_HREF}
        className="btn btn-ink w-full"
        data-track="devis:barre-mobile"
      >
        Recevoir mon devis gratuit
      </Link>
    </div>
  );
};

export default StickyCta;
