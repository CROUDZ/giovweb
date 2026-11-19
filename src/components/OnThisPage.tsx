'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// Sommaire collant sous l'en-tête : une ligne d'étiquettes qui défile sur
// mobile, avec la section en cours mise en évidence.
export default function OnThisPage({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    // Une section est « en cours » quand son titre passe dans le haut de l'écran
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  // Garde l'étiquette active visible dans la ligne qui défile
  useEffect(() => {
    const link = listRef.current?.querySelector<HTMLElement>(
      `[href="#${active}"]`
    );
    const list = listRef.current;
    if (!link || !list) return;
    const left = link.offsetLeft - list.clientWidth / 2 + link.clientWidth / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  return (
    <nav
      aria-label="Sur cette page"
      className="sticky top-16 z-30 border-b border-line bg-paper/95 backdrop-blur"
    >
      <ul
        ref={listRef}
        className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
              className={cn(
                'inline-block whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
                active === item.id
                  ? 'border-violette bg-violette text-paper'
                  : 'border-line bg-white text-ink hover:border-violette'
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
