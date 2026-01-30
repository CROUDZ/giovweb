'use client';

import React, { useState, useRef } from 'react';
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Paintbrush, Server, Database, Rocket } from 'lucide-react';
import SkillsPopup from './SkillsPopup';
import { StaggerContainer, staggerItem } from '@/components/AnimatedElements';

// Interactive skill card with 3D hover
const SkillCard: React.FC<{
  skill: {
    name: string;
    description: string;
    technologies: string[];
    icon: React.ComponentType<{ className?: string }>;
  };
  index: number;
  isActive: boolean;
  onHover: (name: string | null) => void;
}> = ({ skill, isActive, onHover }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onHover(null);
  };

  return (
    <m.div
      ref={cardRef}
      variants={staggerItem}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHover(skill.name)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative cursor-pointer perspective-1000"
    >
      {/* Glow effect */}
      <m.div
        className="absolute -inset-1 rounded-2xl opacity-0 blur-xl"
        style={{ background: 'var(--accent-primary)' }}
        animate={{ opacity: isActive ? 0.2 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      <div 
        className="relative p-6 rounded-2xl transition-all duration-300"
        style={{ 
          background: 'var(--bg-secondary)',
          border: `1px solid ${isActive ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Icon */}
        <m.div 
          className="mb-4"
          style={{ 
            transform: 'translateZ(30px)',
            color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)'
          }}
          animate={{ scale: isActive ? 1.05 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <skill.icon className="w-10 h-10" />
        </m.div>
        
        {/* Title & Description */}
        <div style={{ transform: 'translateZ(20px)' }}>
          <h3 
            className="text-xl font-bold mb-2 transition-colors duration-300"
            style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)' }}
          >
            {skill.name}
          </h3>
          <p 
            className="text-sm mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            {skill.description}
          </p>
        </div>
        
        {/* Technologies with staggered reveal on hover */}
        <div 
          className="flex flex-wrap gap-2"
          style={{ transform: 'translateZ(10px)' }}
        >
          {skill.technologies.map((tech, i) => (
            <m.span 
              key={tech}
              className="tech-tag"
              initial={{ opacity: 0.7 }}
              animate={{ 
                opacity: isActive ? 1 : 0.7,
                scale: isActive ? 1.05 : 1,
                y: isActive ? -2 : 0
              }}
              transition={{ 
                duration: 0.2,
                delay: isActive ? i * 0.03 : 0
              }}
            >
              {tech}
            </m.span>
          ))}
        </div>
        
        {/* Animated corner accent */}
          <m.div
          className="absolute bottom-0 right-0 w-16 h-16 "
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
            <svg viewBox="0 0 100 100" className="w-full h-full">
            <m.path
              d="M100 0 L100 70 Q100 100 70 100 L0 100"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isActive ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />
            </svg>
        </m.div>
      </div>
    </m.div>
  );
};

const Skill: React.FC = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const skills = [
    {
      name: 'Frontend',
      description: 'Interfaces modernes et réactives',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      icon: Paintbrush,
    },
    {
      name: 'Backend',
      description: 'APIs robustes et scalables',
      technologies: ['Node.js', 'Express', 'REST API', 'TypeScript'],
      icon: Server,
    },
    {
      name: 'Base de données',
      description: 'Stockage et gestion des données',
      technologies: ['PostgreSQL', 'MongoDB', 'Prisma', 'MySQL'],
      icon: Database,
    },
    {
      name: 'DevOps',
      description: 'Déploiement et versioning',
      technologies: ['Vercel', 'Netlify', 'GitHub', 'Docker'],
      icon: Rocket,
    },
  ];

  // Marquee animation for tech stack
  const allTechs = skills.flatMap(s => s.technologies);
  const duplicatedTechs = [...allTechs, ...allTechs];

  return (
    <section
      id="competences"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="container-narrow relative z-10">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <m.span 
            className="badge mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Expertise
          </m.span>
          
          <h2 className="text-4xl sm:text-5xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Mon{' '}
            <span className="relative inline-block">
              <span style={{ color: 'var(--accent-primary)' }}>stack</span>
              <m.span
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
            {' '}technique
          </h2>
          
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Des technologies modernes pour créer des solutions performantes et évolutives.
          </p>
        </m.div>

        {/* Skills Grid */}
        <StaggerContainer 
          className="grid md:grid-cols-2 gap-5"
          staggerDelay={0.1}
        >
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              isActive={activeCategory === skill.name}
              onHover={setActiveCategory}
            />
          ))}
        </StaggerContainer>

        {/* Animated tech marquee */}
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 overflow-hidden"
        >
          <div className="relative">
            {/* Fade edges */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, var(--bg-primary), transparent)' }}
            />
            <div 
              className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, var(--bg-primary), transparent)' }}
            />
            
            {/* Marquee */}
            <m.div
              className="flex gap-4 py-4"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }}
            >
              {duplicatedTechs.map((tech, i) => (
                <div
                  key={`${tech}-${i}`}
                  className="shrink-0 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap"
                  style={{ 
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {tech}
                </div>
              ))}
            </m.div>
          </div>
        </m.div>

        {/* CTA */}
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center mt-12"
        >
          <m.button
            onClick={() => setPopupOpen(true)}
            className="inline-flex items-center gap-2 text-sm cursor-pointer group"
            style={{ color: 'var(--accent-primary)' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="border-b border-current pb-0.5 transition-all group-hover:pb-1">
              Voir toutes mes compétences en détail
            </span>
            <m.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </m.span>
          </m.button>
        </m.div>
      </div>

      <SkillsPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </section>
  );
};

Skill.displayName = 'Skill';

export default Skill;
