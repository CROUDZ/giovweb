'use client';

import React, { useRef, useState } from 'react';
import { m, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import Image, { StaticImageData } from 'next/image';
import MagneticButton from '@/components/MagneticButton';
import { StaggerContainer, staggerItem } from '@/components/AnimatedElements';

interface Project {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  url: string;
  technologies: string[];
  category: string;
}

import Osmium from '@/assets/project/osmium.webp';
import Runkko from '@/assets/project/runkko.webp';
import Este from '@/assets/project/este.webp';
import Frippouille from '@/assets/project/frippouille.webp';

// 3D Tilt Card Component
const TiltCard: React.FC<{ project: Project; index: number }> = ({ project }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <m.a
      ref={cardRef}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      variants={staggerItem}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="block relative group"
      data-cursor="view"
    >
      {/* Glow effect on hover */}
      <m.div
        className="absolute -inset-1 rounded-2xl opacity-0 blur-xl transition-opacity duration-500"
        style={{ 
          background: 'var(--accent-primary)',
        }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
      />
      
      <div 
        className="relative rounded-2xl overflow-hidden"
        style={{ 
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-subtle)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <m.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </m.div>
          
          {/* Overlay on hover */}
          <m.div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0, 0, 0, 0.7)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <m.div
              className="flex items-center gap-2 px-6 py-3 rounded-full"
              style={{ 
                background: 'var(--accent-primary)',
                color: 'var(--bg-primary)',
                transform: 'translateZ(50px)'
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: isHovered ? 1 : 0, 
                opacity: isHovered ? 1 : 0 
              }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <span className="text-sm font-medium">Visiter le site</span>
              <ExternalLink className="w-4 h-4" />
            </m.div>
          </m.div>

          {/* Category badge */}
          <div 
            className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md"
            style={{ 
              background: 'rgba(0, 0, 0, 0.5)',
              color: 'var(--accent-primary)',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}
          >
            {project.category}
          </div>
        </div>

        {/* Content */}
        <div 
          className="p-6"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="flex items-start justify-between mb-3">
            <h3 
              className="text-xl font-bold transition-colors"
              style={{ color: isHovered ? 'var(--accent-primary)' : 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
            <m.div
              animate={{ 
                x: isHovered ? 4 : 0,
                y: isHovered ? -4 : 0
              }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight 
                className="w-5 h-5 shrink-0"
                style={{ color: 'var(--text-muted)' }}
              />
            </m.div>
          </div>
          
          <p 
            className="text-sm mb-4 line-clamp-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <m.span 
                key={tech} 
                className="tech-tag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                {tech}
              </m.span>
            ))}
          </div>
        </div>
      </div>
    </m.a>
  );
};

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const projects: Project[] = [
    {
      id: 'Runkko',
      title: 'Runkko',
      description: 'Site vitrine moderne pour créateur de contenu avec intégration API YouTube.',
      image: Runkko,
      url: 'https://runkko.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'API YouTube'],
      category: 'Site Vitrine',
    },
    {
      id: 'Frippouille',
      title: 'Frippouille',
      description: 'Portfolio élégant pour YouTubeur avec animations fluides et design responsive.',
      image: Frippouille,
      url: 'https://frippouille.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'Framer Motion'],
      category: 'Site Vitrine',
    },
    {
      id: 'osmium',
      title: 'OsmiumCraft',
      description: 'Site communautaire pour serveur Minecraft avec design immersif.',
      image: Osmium,
      url: 'https://osmiumcraft.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS'],
      category: 'Site Vitrine',
    },
    {
      id: 'Este',
      title: 'Este',
      description: 'Site personnel pour créateur de contenu avec statistiques YouTube en temps réel.',
      image: Este,
      url: 'https://esteytb.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'API YouTube'],
      category: 'Site Vitrine',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Animated background pattern */}
      <m.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(var(--accent-primary) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          y: backgroundY
        }}
      />
      
      <div className="container-narrow relative z-10">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <m.span 
            className="badge mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Portfolio
          </m.span>
          
          <h2 
            className="text-4xl sm:text-5xl font-bold mb-6" 
            style={{ color: 'var(--text-primary)' }}
          >
            Mes{' '}
            <span 
              className="relative inline-block"
              style={{ color: 'var(--accent-primary)' }}
            >
              réalisations
              <m.span
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </span>
          </h2>
          
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Une sélection de projets qui illustrent mon expertise et ma passion pour le développement web.
          </p>
        </m.div>

        {/* Projects Grid with Stagger */}
        <StaggerContainer 
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
          staggerDelay={0.15}
        >
          {projects.map((project, index) => (
            <TiltCard key={project.id} project={project} index={index} />
          ))}
        </StaggerContainer>

        {/* CTA Banner */}
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 relative"
        >
          <div 
            className="absolute inset-0 rounded-3xl"
            style={{ 
              background: 'linear-gradient(135deg, var(--accent-primary), #06b6d4)',
              opacity: 0.1,
              filter: 'blur(40px)'
            }}
          />
          
          <div 
            className="relative p-10 md:p-14 rounded-3xl text-center overflow-hidden"
            style={{ 
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            {/* Decorative elements */}
            <div 
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-20"
              style={{ background: 'var(--accent-primary)' }}
            />
            
            <m.h3 
              className="text-3xl md:text-4xl font-bold mb-4 relative z-10"
              style={{ color: 'var(--text-primary)' }}
            >
              Prêt à{' '}
              <span style={{ color: 'var(--accent-primary)' }}>collaborer</span> ?
            </m.h3>
            
            <p 
              className="text-lg mb-8 max-w-xl mx-auto relative z-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              En tant que nouveau freelance, je propose des tarifs préférentiels. 
              Discutons de votre projet !
            </p>
            
            <div className="relative z-10 flex flex-wrap justify-center gap-4">
              <MagneticButton
                className="btn-primary cursor-pointer group"
                onClick={() => scrollToSection('contact')}
              >
                <span className="flex items-center gap-2">
                  Démarrer un projet
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </MagneticButton>
              
              <MagneticButton
                className="btn-secondary cursor-pointer"
                onClick={() => scrollToSection('avis-clients')}
              >
                Voir les avis
              </MagneticButton>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

Projects.displayName = 'Projects';

export default Projects;
