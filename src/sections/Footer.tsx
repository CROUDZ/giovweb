import React from 'react';
import { scrollToSection } from '@/lib/utils';

const Footer: React.FC = () => {

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'a-propos', label: 'À propos' },
    { id: 'competences', label: 'Compétences' },
    { id: 'projets', label: 'Projets' },
    { id: 'contact', label: 'Contact' },
  ];
    return (
 <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">JD</span>
                </div>
                <span className="text-xl font-bold">JeanDev</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Développeur full-stack passionné par la création d'expériences
                numériques exceptionnelles.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6">
              <nav className="flex gap-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} JeanDev. Tous droits réservés.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Conçu avec ❤️ en utilisant Next.js, TypeScript et Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    );
};

export default Footer;