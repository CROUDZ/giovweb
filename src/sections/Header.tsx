'use client';

import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, User, Zap, Rocket, Mail } from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Affiche toujours le header tout en haut
      if (currentScrollY <= 0) {
        setShowHeader(true);
        setIsScrolled(false);
        lastScrollY = currentScrollY;
        return;
      }

      setIsScrolled(currentScrollY > 50);

      // Correction mobile : ne jamais cacher le header si le menu mobile est ouvert
      if (mobileMenuOpen) {
        setShowHeader(true);
        lastScrollY = currentScrollY;
        return;
      }

      // Si on scroll vers le bas, cache le header
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      }
      // Si on scroll vers le haut, affiche le header
      else if (currentScrollY < lastScrollY) {
        setShowHeader(true);
      }

      lastScrollY = currentScrollY;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sections = [
      'accueil',
      'a-propos',
      'competences',
      'services',
      'contact',
    ];

    const scrollTimeout: NodeJS.Timeout | null = null;

    // Fonction pour déterminer la section active basée sur la position de scroll
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 120; // Offset pour le header fixe
      let currentSection = sections[0]; // Par défaut sur accueil

      for (let i = 0; i < sections.length; i++) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const elementTop = element.offsetTop;
          const elementBottom = elementTop + element.offsetHeight;

          // Si on est dans cette section ou après son début
          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            currentSection = sections[i];
            break;
          }
          // Pour la dernière section, on la considère active même si on dépasse
          if (i === sections.length - 1 && scrollPosition >= elementTop) {
            currentSection = sections[i];
          }
        }
      }

      setActiveSection(currentSection);
    };

    // Gestion du scroll avec debounce léger
    const handleScroll = () => {
      // Clear le timeout précédent
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      // Mettre à jour immédiatement
      updateActiveSection();
    };

    // Throttle avec requestAnimationFrame pour la performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Écouter le scroll
    window.addEventListener('scroll', throttledHandleScroll, { passive: true });

    // Initialiser la section active
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, []);

  const navItems = [
    { id: 'accueil', label: 'Accueil', icon: Home },
    { id: 'a-propos', label: 'À propos', icon: User },
    { id: 'competences', label: 'Compétences', icon: Zap },
    { id: 'services', label: 'Services', icon: Rocket },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  // Fonction pour gérer le clic sur navigation avec transition fluide
  const handleNavClick = (sectionId: string) => {
    // Mise à jour immédiate pour le feedback visuel
    setActiveSection(sectionId);

    // Scroll vers la section
    scrollToSection(sectionId);

    // Petit délai pour laisser le scroll se terminer avant de réactiver la détection auto
    setTimeout(() => {
      // La détection automatique reprendra naturellement avec le scroll
    }, 100);
  };

  return (
    <>
      {isMobile ? (
        showHeader && (
          <m.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            // Animation simplifiée : durée réduite
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={cn(
              'fixed w-full z-50 transition-all duration-300',
              isScrolled
                ? 'bg-gray-900/70 backdrop-blur-xl shadow-2xl border-b border-gray-700/50'
                : 'bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/30'
            )}
          >
            <div className="container mx-auto px-4 lg:px-8 relative">
              <div className="flex justify-between items-center h-16">
                {/* Logo simplifié, suppression des animations avancées */}
                <div className="flex items-center space-x-3 relative z-10 focus:outline-none">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl focus:outline-none">
                    <span className="text-white font-bold text-lg">GD</span>
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    GiovDev
                  </span>
                </div>
                {/* Navigation Desktop simplifiée */}
                <nav className="hidden md:flex items-center space-x-2">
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
                {/* Bouton menu mobile avec accessibilité corrigée */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label={
                    mobileMenuOpen
                      ? 'Fermer le menu de navigation'
                      : 'Ouvrir le menu de navigation'
                  }
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu"
                  className="md:hidden p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg focus:outline-none"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
            {/* Menu Mobile simplifié */}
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
                  <nav
                    className="container mx-auto px-4 py-6"
                    role="navigation"
                    aria-label="Menu de navigation mobile"
                  >
                    {navItems.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            handleNavClick(item.id);
                            setMobileMenuOpen(false);
                          }}
                          aria-label={`Aller à la section ${item.label}`}
                          className={cn(
                            'flex items-center space-x-4 w-full text-left px-6 py-4 rounded-2xl font-medium mb-2 group focus:outline-none transition-colors duration-200',
                            activeSection === item.id
                              ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg'
                              : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600'
                          )}
                        >
                          <IconComponent className="w-5 h-5" />
                          <span className="text-lg">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </m.div>
              )}
            </AnimatePresence>
          </m.header>
        )
      ) : (
        <AnimatePresence>
          {showHeader && (
            <m.header
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={cn(
                'fixed w-full z-50 transition-all duration-300',
                isScrolled
                  ? 'bg-gray-900/70 backdrop-blur-xl shadow-2xl border-b border-gray-700/50'
                  : 'bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/30'
              )}
            >
              {/* Suppression de MagicGlow */}
              <div className="container mx-auto px-4 lg:px-8 relative">
                <div className="flex justify-between items-center h-16">
                  {/* Logo simplifié */}
                  <div className="flex items-center space-x-3 relative z-10 focus:outline-none">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl focus:outline-none">
                      <span className="text-white font-bold text-lg">GD</span>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      GiovDev
                    </span>
                  </div>
                  {/* Navigation Desktop simplifiée */}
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
                  {/* Bouton menu mobile avec accessibilité corrigée */}
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={
                      mobileMenuOpen
                        ? 'Fermer le menu de navigation'
                        : 'Ouvrir le menu de navigation'
                    }
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-menu"
                    className="md:hidden p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg focus:outline-none"
                  >
                    {mobileMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </div>
              {/* Menu Mobile simplifié */}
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
                    <nav
                      className="container mx-auto px-4 py-6"
                      role="navigation"
                      aria-label="Menu de navigation mobile"
                    >
                      {navItems.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              handleNavClick(item.id);
                              setMobileMenuOpen(false);
                            }}
                            aria-label={`Aller à la section ${item.label}`}
                            className={cn(
                              'flex items-center space-x-4 w-full text-left px-6 py-4 rounded-2xl font-medium mb-2 group focus:outline-none transition-colors duration-200',
                              activeSection === item.id
                                ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg'
                                : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600'
                            )}
                          >
                            <IconComponent className="w-5 h-5" />
                            <span className="text-lg">{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </m.div>
                )}
              </AnimatePresence>
            </m.header>
          )}
        </AnimatePresence>
      )}
    </>
  );
};

Header.displayName = 'Header';

export default Header;
