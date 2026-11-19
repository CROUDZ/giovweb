'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

// Bouton de devis toujours à portée de pouce sur mobile, une fois le hero
// passé. Il disparaît quand le formulaire de contact est à l'écran.
const StickyCta = () => {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('accueil');
    const contact = document.getElementById('contact');
    if (!hero || !contact) return;

    const heroObserver = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting)
    );
    const contactObserver = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    heroObserver.observe(hero);
    contactObserver.observe(contact);
    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !contactVisible;

  return (
    <div
      className={cn(
        'md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-paper/95 backdrop-blur border-t border-line transition-transform duration-300 motion-reduce:transition-none',
        visible ? 'translate-y-0' : 'translate-y-full'
      )}
      aria-hidden={!visible}
      inert={!visible}
    >
      <a href="#contact" className="btn btn-ink w-full">
        Recevoir mon devis gratuit
      </a>
    </div>
  );
};

export default StickyCta;
