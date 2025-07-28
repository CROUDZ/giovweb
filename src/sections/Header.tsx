'use client';

import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Home, User, Zap, Rocket, Mail } from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';
import { AnimatedMenuIcon } from '@/components/AnimatedMenuIcon';

const navItems = [
  { id: 'accueil', label: 'Accueil', icon: Home },
  { id: 'a-propos', label: 'À propos', icon: User },
  { id: 'competences', label: 'Compétences', icon: Zap },
  { id: 'services', label: 'Services', icon: Rocket },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sections = [
      'accueil',
      'a-propos',
      'competences',
      'services',
      'contact',
    ];

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 120;
      let currentSection = sections[0];

      for (let i = 0; i < sections.length; i++) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const elementTop = element.offsetTop;
          const elementBottom = elementTop + element.offsetHeight;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            currentSection = sections[i];
            break;
          }
          if (i === sections.length - 1 && scrollPosition >= elementTop) {
            currentSection = sections[i];
          }
        }
      }

      setActiveSection(currentSection);
    };

    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });

    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
    };
  }, []);

  const handleNavClick = (sectionId: string): void => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  const handleMobileNavClick = (sectionId: string): void => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 100);
  };

  return (
    <AnimatePresence>
      <m.header
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={cn(
          'fixed w-full z-50 transition-all duration-300',
          isScrolled
            ? 'bg-gray-900/70 backdrop-blur-xl border-b border-gray-700/50'
            : 'bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/30'
        )}
      >
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl">
              <span className="text-white font-bold text-lg">GW</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GiovWeb
            </span>
          </div>

          <nav
            className="hidden md:flex items-center space-x-2"
            role="navigation"
            aria-label="Menu de navigation principal"
          >
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  aria-label={`Aller à la section ${item.label}`}
                  className={cn(
                    'relative px-6 py-3 font-medium rounded-full group overflow-hidden focus:outline-none transition-colors duration-200',
                    activeSection === item.id
                      ? 'text-white shadow-lg bg-gradient-to-r from-blue-500 to-purple-600'
                      : 'text-gray-300 hover:text-white'
                  )}
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label={
              mobileMenuOpen
                ? 'Fermer le menu de navigation'
                : 'Ouvrir le menu de navigation'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg focus:outline-none"
          >
            <AnimatedMenuIcon open={mobileMenuOpen} className="w-6 h-6" />
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50 shadow-2xl"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
                {navItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleMobileNavClick(item.id)}
                      aria-label={`Aller à la section ${item.label}`}
                      className={cn(
                        'flex items-center gap-3 w-full text-left px-5 py-3 rounded-xl font-medium focus:outline-none transition-colors duration-150',
                        activeSection === item.id
                          ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow'
                          : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600'
                      )}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span className="text-base">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.header>
    </AnimatePresence>
  );
};

Header.displayName = 'Header';

export default Header;
