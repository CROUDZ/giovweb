'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTACT_HREF, isCurrent, navItems } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import Logo from '@/components/Logo';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Menu ouvert : Échap le ferme et la page derrière ne défile plus
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    // Le flou d'arrière-plan rendrait le menu « fixed » relatif à l'en-tête :
    // il est retiré pendant que le menu est ouvert
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-line',
        menuOpen ? 'bg-paper' : 'bg-paper/90 backdrop-blur'
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="logo-link -ml-1 px-1 py-2 text-ink"
          onClick={close}
        >
          {/* La violette n'éclot qu'en arrivant sur l'accueil */}
          <Logo className="h-9 w-auto" bloom={pathname === '/'} />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    isCurrent(item.href, pathname) ? 'page' : undefined
                  }
                  className="text-base text-muted hover:text-ink transition-colors aria-[current=page]:text-ink aria-[current=page]:font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={CONTACT_HREF} className="btn btn-ink">
                Devis gratuit
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden -mr-3 grid size-12 place-items-center"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navigation principale"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain border-t border-line bg-paper"
        >
          <ul className="px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={
                    isCurrent(item.href, pathname) ? 'page' : undefined
                  }
                  className="heading flex items-center justify-between border-b border-line py-4 text-3xl aria-[current=page]:text-violette"
                >
                  {item.label}
                  <svg
                    viewBox="0 0 16 16"
                    className="size-5 text-violette"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 3l5 5-5 5" />
                  </svg>
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Link
                href={CONTACT_HREF}
                onClick={close}
                className="btn btn-ink w-full"
              >
                Devis gratuit
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
