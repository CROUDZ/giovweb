'use client';

import React, { useCallback } from 'react';
import { scrollToSection } from '@/lib/utils';

const navItems = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
];

const Footer: React.FC = React.memo(() => {
  const handleClick = useCallback((id: string) => {
    scrollToSection(id);
  }, []);

  return (
    <footer 
      className="py-12"
      style={{ 
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)'
      }}
    >
      <div className="container-narrow">
        {/* Top section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{ 
                background: 'var(--accent-primary)', 
                color: 'var(--bg-primary)' 
              }}
            >
              GW
            </div>
            <span 
              className="text-lg font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              Giovanni
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className="text-sm transition-colors cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p 
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            © {new Date().getFullYear()} Giovanni. Tous droits réservés.
          </p>
          <p 
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            Conçu avec passion à Toulouse 🇫🇷
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
