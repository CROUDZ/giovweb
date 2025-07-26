"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Globe,
  Server,
  Database,
  Smartphone,
  Code2,
  Palette,
} from 'lucide-react';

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
  return (
    <section id="competences" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
              Mes compétences
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Technologies que je{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                maîtrise
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Un éventail complet de technologies modernes pour créer des
              solutions robustes et évolutives.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mr-4">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold">{skill.name}</h3>
                </div>

                <div className="space-y-3">
                  {skill.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: techIndex * 0.1 }}
                      className="flex items-center"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                      <span className="text-gray-600 dark:text-gray-300">
                        {tech}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skill;
