'use client';

import React from 'react';
import { motion } from 'framer-motion';

// Memo pour éviter rerender si props identiques (ici pas de props donc simple)
const About: React.FC = React.memo(() => {
  return (
    <section id="a-propos" className="py-20 lg:py-32 bg-gray-800/50">
      <div className="flex justify-center items-center mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
          style={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium mb-4">
              À propos de moi
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Passionné par la{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                technologie
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Développeur full-stack avec une passion pour créer des solutions
              innovantes et des expériences utilisateur exceptionnelles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Mon parcours en quelques mots
            </h3>

            <p className="text-lg text-gray-300 leading-relaxed">
              Développeur full-stack passionné avec plus de 2 ans d'expérience
              dans la création d'applications web modernes et performantes. Je
              maîtrise l'écosystème JavaScript/TypeScript de bout en bout.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Mon expertise couvre React, Next.js, Node.js, ainsi que les bases
              de données SQL et NoSQL. J'ai également de l'expérience dans
              l'intégration d'APIs tierces et l'intégration d'IA.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

export default About;
