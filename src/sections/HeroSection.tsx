"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { scrollToSection } from '@/lib/utils';
import { Mail, ChevronDown, ArrowRight } from 'lucide-react';

import GithubSvg from '@/assets/github.svg';

const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();

  // Transformations décalées pour chaque niveau d'éléments
  const welcomeBadgeOpacity = useTransform(scrollY, [0, 150], [1, 0]);
  const welcomeBadgeScale = useTransform(scrollY, [0, 150], [1, 0.7]);

  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  const titleScale = useTransform(scrollY, [0, 250], [1, 0.8]);

  const descriptionOpacity = useTransform(scrollY, [0, 350], [1, 0]);
  const descriptionScale = useTransform(scrollY, [0, 350], [1, 0.85]);

  const buttonsOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const buttonsScale = useTransform(scrollY, [0, 450], [1, 0.9]);

  const codeBoxOpacity = useTransform(scrollY, [0, 550], [1, 0]);
  const codeBoxScale = useTransform(scrollY, [0, 550], [1, 0.95]);

  const socialOpacity = useTransform(scrollY, [0, 650], [1, 0]);
  const socialScale = useTransform(scrollY, [0, 650], [1, 0.95]);

  return (
    <section
      id="accueil"
      className="min-h-screen flex pt-16 items-center relative overflow-hidden"
    >
      {/* Effets d'arrière-plan dynamiques */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-[10%] w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-[15%] w-96 h-96 bg-purple-500/15 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [-30, 30, -30],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Particules animées */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-blue-500/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto pt-16 px-4 lg:px-8 relative z-10">
        <div className="flex justify-center min-h-[calc(100vh-4rem)]">
          <div className="w-full max-w-3xl text-center">
            {/* Badge de bienvenue - Premier à disparaître */}
            <motion.div
              style={{ opacity: welcomeBadgeOpacity, scale: welcomeBadgeScale }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <motion.span
                className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium"
                whileHover={{ scale: 1.05 }}
              >
                👋 Bienvenue sur mon portfolio
              </motion.span>
            </motion.div>

            {/* Titre principal - Deuxième à disparaître */}
            <motion.h1
              style={{ opacity: titleOpacity, scale: titleScale }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              <motion.span
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                Développeur Full-Stack
              </motion.span>
            </motion.h1>

            {/* Description - Troisième à disparaître */}
            <motion.p
              style={{ opacity: descriptionOpacity, scale: descriptionScale }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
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
            </motion.p>

            {/* Boutons - Quatrième à disparaître */}
            <motion.div
              style={{ opacity: buttonsOpacity, scale: buttonsScale }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)',
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projets')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Voir mes projets
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, borderColor: '#3b82f6' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-gray-800 border-2 border-gray-600 text-gray-100 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Me contacter
              </motion.button>
            </motion.div>

            {/* Animation de code flottant - Cinquième à disparaître */}
            <motion.div
              style={{ opacity: codeBoxOpacity, scale: codeBoxScale }}
              className="relative mx-auto max-w-2xl h-40 mb-12 rounded-2xl bg-gray-900/80 backdrop-blur-sm border border-gray-700 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div className="absolute top-3 left-4 flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              <div className="pt-12 px-6 font-mono text-sm leading-relaxed">
                <motion.div
                  animate={{ y: [-420, 0] }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="space-y-1"
                >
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
                  {/* Duplication pour transition fluide */}
                  <div className="text-blue-400">{`// Création d'expériences digitales exceptionnelles`}</div>
                  <div className="text-green-400">{`const innovation = idées => solutions;`}</div>
                  <div className="text-purple-400">{`<WebApp performance={true} design={élégant} />`}</div>
                  <div className="text-yellow-400">{`function transformerVisionEnRéalité(client) {`}</div>
                  <div className="text-blue-300">{`  return solutionsSurMesure(client.besoins);`}</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Liens sociaux - Dernier à disparaître */}
            <motion.div
              style={{ opacity: socialOpacity, scale: socialScale }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex items-center justify-center gap-6 pb-24"
            >
              {[
                {
                  icon: <GithubSvg className="w-6 h-6" />,
                  href: 'https://github.com',
                  label: 'GitHub',
                },
                /*{
                  icon: <SiLinkedin className="w-6 h-6" />,
                  href: 'https://linkedin.com',
                  label: 'LinkedIn',
                },*/
                {
                  icon: <Mail className="w-6 h-6" />,
                  href: 'mailto:contact@jeandev.com',
                  label: 'Email',
                },
              ].map((social, index) => (
                <motion.a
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
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Indicateur de scroll animé */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <button
            onClick={() => scrollToSection('a-propos')}
            className="p-3 rounded-full bg-gray-800 shadow-lg hover:shadow-xl transition-all group"
          >
            <ChevronDown className="w-6 h-6 text-blue-400 group-hover:text-purple-600 transition-colors" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
