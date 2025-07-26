'use client';

import React, { useCallback } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { scrollToSection } from '@/lib/utils';
import { Mail, ChevronDown, ArrowRight } from 'lucide-react';

import GithubSvg from '@/assets/github.svg';

const socialLinks = [
  {
    icon: <GithubSvg className="w-6 h-6" />,
    href: 'https://github.com',
    label: 'GitHub',
  },
  {
    icon: <Mail className="w-6 h-6" />,
    href: 'mailto:contact@jeandev.com',
    label: 'Email',
  },
];

const HeroSection: React.FC = React.memo(() => {
  const { scrollY } = useScroll();

  // Memorisation des animations scroll (réduction des plages et des scales)
  const welcomeBadgeOpacity = useTransform(scrollY, [0, 150], [1, 0]);
  const welcomeBadgeScale = useTransform(scrollY, [0, 150], [1, 0.85]);

  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  const titleScale = useTransform(scrollY, [0, 250], [1, 0.9]);

  const descriptionOpacity = useTransform(scrollY, [0, 350], [1, 0]);
  const descriptionScale = useTransform(scrollY, [0, 350], [1, 0.93]);

  const buttonsOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const buttonsScale = useTransform(scrollY, [0, 450], [1, 0.96]);

  const codeBoxOpacity = useTransform(scrollY, [0, 550], [1, 0]);
  const codeBoxScale = useTransform(scrollY, [0, 550], [1, 0.98]);

  const socialOpacity = useTransform(scrollY, [0, 650], [1, 0]);
  const socialScale = useTransform(scrollY, [0, 650], [1, 0.98]);

  // useCallback pour éviter recréation des fonctions
  const onScrollToProjets = useCallback(() => scrollToSection('projets'), []);
  const onScrollToContact = useCallback(() => scrollToSection('contact'), []);
  const onScrollToAPropos = useCallback(() => scrollToSection('a-propos'), []);

  return (
    <section
      id="accueil"
      className="min-h-screen flex pt-16 items-center relative overflow-hidden"
    >
      {/* Background effects - moins d'éléments et animations plus simples */}
      <div className="absolute inset-0 overflow-hidden">
        <m.div
          className="absolute top-1/4 left-[10%] w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"
          animate={{ scale: [1, 1.1, 1], y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <m.div
          className="absolute bottom-1/3 right-[15%] w-72 h-72 bg-purple-500/15 rounded-full blur-[90px]"
          animate={{ scale: [1, 1.15, 1], x: [-15, 15, -15] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
        {/* Réduction du nombre de petits cercles animés */}
        {[...Array(3)].map((_, i) => (
          <m.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-blue-500/30"
            style={{ top: `${20 + i * 25}%`, left: `${30 + i * 20}%` }}
            animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2 + i, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <div className="container mx-auto pt-16 px-4 lg:px-8 relative z-10">
        <div className="flex justify-center min-h-[calc(100vh-4rem)]">
          <div className="w-full max-w-3xl text-center">
            <m.div
              style={{ opacity: welcomeBadgeOpacity, scale: welcomeBadgeScale }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="mb-8"
            >
              <m.span
                className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium"
                whileHover={{ scale: 1.05 }}
              >
                👋 Bienvenue sur mon portfolio
              </m.span>
            </m.div>

            <m.h1
              style={{ opacity: titleOpacity, scale: titleScale }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              <m.span
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                Développeur Full-Stack
              </m.span>
            </m.h1>

            <m.p
              style={{ opacity: descriptionOpacity, scale: descriptionScale }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
            >
              Je transforme des{' '}
              <span className="font-semibold text-blue-400">
                idées complexes
              </span>{' '}
              en{' '}
              <span className="font-semibold text-purple-400">
                solutions élégantes
              </span>{' '}
              et performantes
            </m.p>

            <m.div
              style={{ opacity: buttonsOpacity, scale: buttonsScale }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <m.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onScrollToProjets}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Voir mes projets <ArrowRight className="w-5 h-5" />
              </m.button>

              <m.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onScrollToContact}
                className="px-8 py-4 bg-gray-800 border-2 border-gray-600 text-gray-100 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Me contacter
              </m.button>
            </m.div>

            <m.div
              style={{ opacity: codeBoxOpacity, scale: codeBoxScale }}
              className="relative mx-auto max-w-2xl h-40 mb-12 rounded-2xl bg-gray-900/80 backdrop-blur-sm border border-gray-700 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {/* contenu code animé ici, inchangé */}
              <div className="absolute top-3 left-4 flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="pt-12 px-6 font-mono text-sm leading-relaxed">
                <m.div
                  animate={{ y: [-420, 0] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="space-y-1"
                >
                  {/* lignes de code colorées (inchangées) */}
                  <div className="text-blue-400">{`// Création d'expériences digitales exceptionnelles`}</div>
                  <div className="text-green-400">{`const innovation = idées => solutions;`}</div>
                  <div className="text-purple-400">{`<WebApp performance={true} design={élégant} />`}</div>
                  <div className="text-yellow-400">{`function transformerVisionEnRéalité(client) {`}</div>
                  <div className="text-blue-300">{`  return solutionsSurMesure(client.besoins);`}</div>
                  <div className="text-yellow-400">{`}`}</div>
                  <div className="text-gray-400">{`// Technologies maîtrisées`}</div>
                  <div className="text-green-400">{`const stack = ["React", "Node.js", "NextJS"];`}</div>
                  <div className="text-purple-400">{`const database = ["MongoDB", "PostgreSQL"];`}</div>
                  <div className="text-blue-400">{`const cloud = ["AWS", "Docker", "Kubernetes"];`}</div>
                  <div className="text-orange-400">{`class DeveloperExperience {`}</div>
                  <div className="text-blue-300">{`  constructor() { this.passion = true; }`}</div>
                  <div className="text-blue-300">{`  createAmazingApps() { return "✨"; }`}</div>
                  <div className="text-orange-400">{`}`}</div>
                  <div className="text-gray-400">{`// Chaque projet est unique`}</div>
                  <div className="text-green-400">{`const approche = "sur-mesure";`}</div>
                  <div className="text-purple-400">{`const qualité = "premium";`}</div>
                  <div className="text-blue-400">{`const résultat = "exceptionnel";`}</div>
                  <div className="text-yellow-400">{`console.log("Prêt pour votre projet!");`}</div>
                  <div className="text-gray-400">{``}</div>
                  <div className="text-blue-400">{`// Création d'expériences digitales exceptionnelles`}</div>
                  <div className="text-green-400">{`const innovation = idées => solutions;`}</div>
                  <div className="text-purple-400">{`<WebApp performance={true} design={élégant} />`}</div>
                  <div className="text-yellow-400">{`function transformerVisionEnRéalité(client) {`}</div>
                  <div className="text-blue-300">{`  return solutionsSurMesure(client.besoins);`}</div>
                </m.div>
              </div>
            </m.div>

            <m.div
              style={{ opacity: socialOpacity, scale: socialScale }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex items-center justify-center gap-6 pb-24"
            >
              {socialLinks.map((social, index) => (
                <m.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-gray-800 hover:bg-blue-900/20 rounded-xl transition-all shadow-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </m.a>
              ))}
            </m.div>
          </div>
        </div>

        <m.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <button
            onClick={onScrollToAPropos}
            className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all group"
            type="button"
            aria-label="Scroll vers À propos"
          >
            <ChevronDown className="w-6 h-6 text-blue-400 group-hover:text-purple-600 transition-colors" />
          </button>
        </m.div>
      </div>
    </section>
  );
});


HeroSection.displayName = 'HeroSection';

export default HeroSection;
