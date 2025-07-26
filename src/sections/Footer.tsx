'use client';

import React, { useCallback } from 'react';
import { scrollToSection } from '@/lib/utils';

const navItems = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
];

const Footer: React.FC = React.memo(() => {
  // Memoiser la fonction de scroll pour éviter de la recréer à chaque rendu
  const handleClick = useCallback((id: string) => {
    scrollToSection(id);
  }, []);

  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row flex-wrap justify-between items-center gap-8 md:gap-0">
          <div className="mb-6 md:mb-0 w-full md:w-auto flex-shrink-0">
            <div className="flex items-center space-x-3 mb-4 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">GD</span>
              </div>
              <span className="text-xl md:text-2xl font-bold">GiovDev</span>
            </div>
            <p className="text-gray-200 max-w-md text-center md:text-left text-sm md:text-base">
              Développeur full-stack passionné par la création
              d&apos;expériences numériques exceptionnelles.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
            <nav className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className="text-gray-300 hover:text-white transition-colors text-base md:text-lg px-2 py-1"
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-200 text-xs md:text-base">
            &copy; {new Date().getFullYear()} JeanDev. Tous droits réservés.
          </p>
          <p className="text-gray-200 text-xs md:text-sm mt-2">
            Conçu avec ❤️ en utilisant Next.js, TypeScript et Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
