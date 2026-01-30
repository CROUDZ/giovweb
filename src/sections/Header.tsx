'use client';

import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { cn, scrollToSection } from '@/lib/utils';
import { AnimatedMenuIcon } from '@/components/AnimatedMenuIcon';
import { useCursor } from '@/contexts/CursorContext';

// Icône de souris pour le toggle
const MouseIcon = ({ enabled }: { enabled: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-opacity duration-200 "
    style={{ opacity: enabled ? 1 : 0.5 }}
  >
    <rect x="6" y="3" width="12" height="18" rx="6" />
    <line x1="12" y1="7" x2="12" y2="11" />
    {!enabled && (
      <line x1="4" y1="4" x2="20" y2="20" strokeWidth="2.5" stroke="var(--accent-primary)" />
    )}
  </svg>
);

const navItems = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const { isCustomCursorEnabled, toggleCustomCursor } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Détection de la section active
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string): void => {
    setMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <m.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'fixed w-full z-50 transition-all duration-500',
        isScrolled
          ? 'py-3'
          : 'py-5'
      )}
      style={{
        background: isScrolled ? 'rgba(12, 12, 12, 0.8)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
      }}
    >
      <div className="container-narrow flex justify-between items-center">
        {/* Logo */}
        <m.button
          onClick={() => handleNavClick('accueil')}
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
            style={{ 
              background: 'var(--accent-primary)', 
              color: 'var(--bg-primary)' 
            }}
          >
            GW
          </div>
          <span className="text-lg font-semibold tracking-tight hidden sm:block" style={{ color: 'var(--text-primary)' }}>
            Giovanni
          </span>
        </m.button>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-1" role="navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={cn(
                'relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer',
                activeSection === item.id
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <m.div
                  layoutId="activeSection"
                  className="absolute inset-0 rounded-lg -z-10"
                  style={{ background: 'var(--accent-muted)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Bouton toggle curseur + CTA Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <m.button
            onClick={toggleCustomCursor}
            aria-label={isCustomCursorEnabled ? 'Désactiver le curseur personnalisé' : 'Activer le curseur personnalisé'}
            className="p-2 rounded-lg cursor-pointer transition-colors duration-200"
            style={{ 
              background: 'var(--bg-elevated)', 
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)'
            }}
            whileHover={{ scale: 1.05, color: 'var(--accent-primary)' }}
            whileTap={{ scale: 0.95 }}
            title={isCustomCursorEnabled ? 'Désactiver le curseur personnalisé' : 'Activer le curseur personnalisé'}
          >
            <MouseIcon enabled={isCustomCursorEnabled} />
          </m.button>
          
          <m.button
            onClick={() => handleNavClick('contact')}
            className="btn-primary text-sm cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Discutons
          </m.button>
        </div>

        {/* Menu Mobile */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-lg cursor-pointer"
          style={{ 
            background: 'var(--bg-elevated)', 
            border: '1px solid var(--border-subtle)' 
          }}
        >
          <AnimatedMenuIcon open={mobileMenuOpen} className="w-5 h-5" />
        </button>
      </div>

      {/* Menu Mobile Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 p-4"
            style={{ 
              background: 'rgba(12, 12, 12, 0.95)', 
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <m.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'w-full text-left px-4 py-3 rounded-lg font-medium transition-all cursor-pointer',
                    activeSection === item.id
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)]'
                  )}
                  style={{
                    background: activeSection === item.id ? 'var(--accent-muted)' : 'transparent'
                  }}
                >
                  {item.label}
                </m.button>
              ))}
              <m.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                onClick={() => handleNavClick('contact')}
                className="btn-primary mt-2 w-full cursor-pointer"
              >
                Discutons
              </m.button>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
};

Header.displayName = 'Header';

export default Header;
