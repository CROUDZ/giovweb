import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Home, User, Zap, Rocket, Mail } from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';

// Particules flottantes pour l'effet magique
const FloatingParticle = ({ delay = 0 }) => (
  <motion.div
    className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60"
    initial={{ y: 100, x: Math.random() * 200, opacity: 0 }}
    animate={{
      y: -100,
      x: Math.random() * 200 + Math.sin(Date.now() * 0.001) * 50,
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
  />
);

// Effet de lueur magique
const MagicGlow = () => (
  <motion.div
    className="absolute inset-0 opacity-30"
    animate={{
      background: [
        'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
        'radial-gradient(circle at 80% 50%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)',
        'radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
        'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
      ],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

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

    let isUserScrolling = false;
    let scrollTimeout: NodeJS.Timeout | null = null;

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
      isUserScrolling = true;

      // Clear le timeout précédent
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      // Mettre à jour immédiatement
      updateActiveSection();

      // Marquer que l'utilisateur a fini de scroller après 150ms
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false;
      }, 150);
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
      {/* Particules de fond */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} />
        ))}
      </div>

      {/* Sur mobile, pas d'animation de disparition pour éviter le clignotement */}
      {isMobile ? (
        showHeader && (
          <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            // Pas de prop exit ni AnimatePresence sur mobile
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn(
              'fixed w-full z-50 transition-all duration-500',
              isScrolled
                ? 'bg-gray-900/70 backdrop-blur-xl shadow-2xl border-b border-gray-700/50'
                : 'bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/30'
            )}
          >
            {/* Effet de lueur magique */}
            <MagicGlow />

            <div className="container mx-auto px-4 lg:px-8 relative">
              <div className="flex justify-between items-center h-16">
                {/* Logo avec effets avancés */}
                <motion.div
                  className="flex items-center space-x-3 relative z-10 focus:outline-none"
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative focus:outline-none"
                  >
                    <motion.div
                      className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl focus:outline-none"
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(59, 130, 246, 0.2)',
                          '0 0 15px rgba(147, 51, 234, 0.3)',
                          '0 0 10px rgba(59, 130, 246, 0.2)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="text-white font-bold text-lg">GD</span>
                    </motion.div>

                    {/* Effet sparkle au hover */}
                    <motion.div
                      className="absolute -top-1 -right-1"
                      initial={{ scale: 0, rotate: 0 }}
                      whileHover={{ scale: 1, rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      GiovDev
                    </span>
                    <motion.div
                      className="h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mt-1"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </motion.div>
                </motion.div>

                {/* Navigation Desktop avec effets premium */}
                <nav className="hidden md:flex items-center space-x-2">
                  {navItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={cn(
                          'relative px-6 py-3 font-medium transition-all duration-300 rounded-full group overflow-hidden focus:outline-none',
                          activeSection === item.id
                            ? 'text-white shadow-lg'
                            : 'text-gray-300 hover:text-white'
                        )}
                        whileTap={{ scale: 0.95 }}
                      >
                        {/* Background animé */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                          initial={{ scale: activeSection === item.id ? 1 : 0 }}
                          animate={{ scale: activeSection === item.id ? 1 : 0 }}
                          whileHover={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />

                        {/* Effet de particules au hover */}
                        <div
                          className="absolute inset-0 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all ease duration-600"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 80%)',
                          }}
                        />

                        <span className="relative z-10 flex items-center space-x-2">
                          <IconComponent className="w-4 h-4" />
                          <span>{item.label}</span>
                        </span>

                        {/* Effet de lueur en bas */}
                        {activeSection === item.id && (
                          <motion.div
                            layoutId="activeGlow"
                            className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-80"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Boutons droite */}
                <div className="flex items-center space-x-4">
                  {/* Bouton menu mobile stylé */}
                  <motion.button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {mobileMenuOpen ? (
                        <X className="w-6 h-6" />
                      ) : (
                        <Menu className="w-6 h-6" />
                      )}
                    </motion.div>
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Menu Mobile Stylé */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -20 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50 shadow-2xl"
                >
                  <motion.nav
                    className="container mx-auto px-4 py-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {navItems.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.button
                          key={item.id}
                          onClick={() => {
                            handleNavClick(item.id);
                            setMobileMenuOpen(false);
                          }}
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={cn(
                            'flex items-center space-x-4 w-full text-left px-6 py-4 rounded-2xl font-medium transition-all duration-300 mb-2 group focus:outline-none',
                            activeSection === item.id
                              ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg'
                              : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600'
                          )}
                          whileHover={{ x: 10, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <IconComponent className="w-5 h-5" />
                          <span className="text-lg">{item.label}</span>

                          {/* Effet de particules */}
                          <motion.div
                            className="ml-auto w-2 h-2 rounded-full bg-current opacity-0 group-hover:opacity-100"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        </motion.button>
                      );
                    })}
                  </motion.nav>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )
      ) : (
        <AnimatePresence>
          {showHeader && (
            <motion.header
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={cn(
                'fixed w-full z-50 transition-all duration-500',
                isScrolled
                  ? 'bg-gray-900/70 backdrop-blur-xl shadow-2xl border-b border-gray-700/50'
                  : 'bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/30'
              )}
            >
              {/* Effet de lueur magique */}
              <MagicGlow />

              <div className="container mx-auto px-4 lg:px-8 relative">
                <div className="flex justify-between items-center h-16">
                  {/* Logo avec effets avancés */}
                  <motion.div
                    className="flex items-center space-x-3 relative z-10 focus:outline-none"
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="relative focus:outline-none"
                    >
                      <motion.div
                        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl focus:outline-none"
                        animate={{
                          boxShadow: [
                            '0 0 10px rgba(59, 130, 246, 0.2)',
                            '0 0 15px rgba(147, 51, 234, 0.3)',
                            '0 0 10px rgba(59, 130, 246, 0.2)',
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <span className="text-white font-bold text-lg">GD</span>
                      </motion.div>

                      {/* Effet sparkle au hover */}
                      <motion.div
                        className="absolute -top-1 -right-1"
                        initial={{ scale: 0, rotate: 0 }}
                        whileHover={{ scale: 1, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                      </motion.div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        GiovDev
                      </span>
                      <motion.div
                        className="h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mt-1"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Navigation Desktop avec effets premium */}
                  <nav className="hidden md:flex items-center space-x-2">
                    {navItems.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className={cn(
                            'relative px-6 py-3 font-medium transition-all duration-300 rounded-full group overflow-hidden focus:outline-none',
                            activeSection === item.id
                              ? 'text-white shadow-lg'
                              : 'text-gray-300 hover:text-white'
                          )}
                          whileTap={{ scale: 0.95 }}
                        >
                          {/* Background animé */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                            initial={{
                              scale: activeSection === item.id ? 1 : 0,
                            }}
                            animate={{
                              scale: activeSection === item.id ? 1 : 0,
                            }}
                            whileHover={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          />

                          {/* Effet de particules au hover */}
                          <div
                            className="absolute inset-0 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all ease duration-600"
                            style={{
                              background:
                                'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 80%)',
                            }}
                          />

                          <span className="relative z-10 flex items-center space-x-2">
                            <IconComponent className="w-4 h-4" />
                            <span>{item.label}</span>
                          </span>

                          {/* Effet de lueur en bas */}
                          {activeSection === item.id && (
                            <motion.div
                              layoutId="activeGlow"
                              className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-80"
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </nav>

                  {/* Boutons droite */}
                  <div className="flex items-center space-x-4">
                    {/* Bouton menu mobile stylé */}
                    <motion.button
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      className="md:hidden p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none"
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {mobileMenuOpen ? (
                          <X className="w-6 h-6" />
                        ) : (
                          <Menu className="w-6 h-6" />
                        )}
                      </motion.div>
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Menu Mobile Stylé */}
              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -20 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50 shadow-2xl"
                  >
                    <motion.nav
                      className="container mx-auto px-4 py-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {navItems.map((item, index) => {
                        const IconComponent = item.icon;
                        return (
                          <motion.button
                            key={item.id}
                            onClick={() => {
                              handleNavClick(item.id);
                              setMobileMenuOpen(false);
                            }}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={cn(
                              'flex items-center space-x-4 w-full text-left px-6 py-4 rounded-2xl font-medium transition-all duration-300 mb-2 group focus:outline-none',
                              activeSection === item.id
                                ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg'
                                : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600'
                            )}
                            whileHover={{ x: 10, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <IconComponent className="w-5 h-5" />
                            <span className="text-lg">{item.label}</span>

                            {/* Effet de particules */}
                            <motion.div
                              className="ml-auto w-2 h-2 rounded-full bg-current opacity-0 group-hover:opacity-100"
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                          </motion.button>
                        );
                      })}
                    </motion.nav>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.header>
          )}
        </AnimatePresence>
      )}
    </>
  );
};

export default Header;
