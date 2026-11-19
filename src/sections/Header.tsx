'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTACT_HREF, isCurrent, navItems } from '@/lib/navigation';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="heading text-2xl" onClick={close}>
          Giovanni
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
          className="md:hidden -mr-2 p-2"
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
          className="md:hidden border-t border-line bg-paper"
        >
          <ul className="px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={
                    isCurrent(item.href, pathname) ? 'page' : undefined
                  }
                  className="block py-3 text-lg aria-[current=page]:font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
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
