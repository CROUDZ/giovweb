'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTACT_HREF, isCurrent, navItems } from '@/lib/navigation';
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
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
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
              <Link
                href={CONTACT_HREF}
                className="btn btn-ink"
                data-track="devis:en-tete"
              >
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

      {/* Le panneau reste dans la page, fermé comme ouvert : son repli
          s'anime aussi (voir .menu-mobile dans globals.css). Fermé, `inert`
          le retire du clavier et des lecteurs d'écran. Il est posé sous
          l'en-tête collant, donc le flou de celui-ci ne le gêne pas. */}
      <nav
        id="menu-mobile"
        aria-label="Navigation principale"
        inert={!menuOpen}
        data-open={menuOpen}
        className="menu-mobile md:hidden absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-paper"
      >
        <ul className="px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col">
          {navItems.map((item, i) => (
            <li key={item.href} style={{ '--i': i } as React.CSSProperties}>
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
          <li
            className="pt-6"
            style={{ '--i': navItems.length } as React.CSSProperties}
          >
            <Link
              href={CONTACT_HREF}
              onClick={close}
              className="btn btn-ink w-full"
              data-track="devis:menu-mobile"
            >
              Devis gratuit
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
