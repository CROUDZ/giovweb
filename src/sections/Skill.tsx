'use client';

import React, { useState } from 'react';
import { m } from 'framer-motion';
import {
  CheckCircle,
  Globe,
  Server,
  Database,
  Smartphone,
  Code2,
} from 'lucide-react';
import SkillsPopup from './SkillsPopup';

const Skill: React.FC = () => {
  // Portfolio data
  const skills = [
    {
      name: 'Frontend',
      icon: <Globe className="w-6 h-6" />,
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'CSS',
        'HTML',
        'JavaScript',
      ],
    },
    {
      name: 'Backend',
      icon: <Server className="w-6 h-6" />,
      technologies: [
        'Node.js',
        'Express',
        'Rest API',
        'TypeScript',
        'JavaScript',
      ],
    },
    {
      name: 'Database',
      icon: <Database className="w-6 h-6" />,
      technologies: ['PostgreSQL', 'MongoDB', 'Prisma', 'MySQL'],
    },
    {
      name: 'Mobile',
      icon: <Smartphone className="w-6 h-6" />,
      technologies: ['React Native'],
    },
    {
      name: 'DevOps',
      icon: <Code2 className="w-6 h-6" />,
      technologies: ['Vercel', 'GitHub'],
    },
  ];

  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <m.section
      id="competences"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className=" py-20 lg:py-32 container mx-auto px-4 lg:px-8 relative overflow-hidden"
    >
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-center mb-16 flex flex-col items-center gap-2 lg:gap-4"
      >
        <span className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium">
          Mes compétences
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Technologies que je{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            maîtrise
          </span>
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Un éventail complet de technologies modernes pour créer des solutions
          robustes et évolutives.
        </p>
        <button
          onClick={() => setPopupOpen(true)}
          className="bg-gray-800/80 cursor-pointer hover:bg-gray-700/90 text-gray-300 px-4 py-2 rounded-full shadow transition-all text-sm flex items-center gap-2 backdrop-blur border border-gray-700"
          style={{ opacity: 0.7 }}
          aria-label="Voir les détails des compétences"
        >
          <span>Détails</span>
        </button>
      </m.div>
      {/* Flat grid, no extra div */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <m.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-700 hover:shadow-lg transition-shadow"
          >
            {/* Fusion des wrappers */}
            <div className="flex items-center mb-6">
              <div className="p-3 bg-blue-900/20 rounded-xl text-blue-400 mr-4">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold">{skill.name}</h3>
            </div>
            {/* Technologies limitées à 6, fragment utilisé */}
            <>
              {skill.technologies.slice(0, 6).map((tech, techIndex) => (
                <div key={techIndex} className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                  <span className="text-gray-300">{tech}</span>
                </div>
              ))}
            </>
          </m.div>
        ))}
      </div>
      <SkillsPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </m.section>
  );
};

Skill.displayName = 'Skill';

export default Skill;
