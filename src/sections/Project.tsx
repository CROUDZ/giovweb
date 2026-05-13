'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  m,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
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
import Arkooff from '@/assets/project/arkooff.webp';
import Neuralmint from '@/assets/project/neuralmint.webp';

// 3D Tilt Card Component
const TiltCard: React.FC<{
  project: Project;
  index: number;
  className?: string;
  isFeatured?: boolean;
}> = ({ project, className, isFeatured = false }) => {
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
      className={`block relative group ${className ?? ''}`}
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
            animate={{ scale: isHovered && !isFeatured ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={isFeatured ? 'object-contain' : 'object-cover'}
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
                transform: 'translateZ(50px)',
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: isHovered ? 1 : 0,
                opacity: isHovered ? 1 : 0,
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
              border: '1px solid rgba(16, 185, 129, 0.3)',
            }}
          >
            {project.category}
          </div>

          {/* Featured label */}
          {isFeatured && (
            <div
              className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide backdrop-blur-md"
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--accent-primary)',
                border: '1px solid rgba(16, 185, 129, 0.45)',
              }}
            >
              A la une
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-start justify-between mb-3">
            <h3
              className={`text-xl font-bold transition-colors ${isHovered ? 'text-accent-primary' : 'text-text-primary'}`}
            >
              {project.title}
            </h3>
            <m.div
              animate={{
                x: isHovered ? 4 : 0,
                y: isHovered ? -4 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight className="w-5 h-5 shrink-0 text-text-muted" />
            </m.div>
          </div>

          <p className="text-sm mb-4 line-clamp-2 text-text-secondary">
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
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const projects: Project[] = [
    {
      id : 'Neuralmint',
      title: 'Neuralmint',
      description:
        'Site de cryptomonnaie avec intégration API pour données en temps réel.',
      image: Neuralmint,
      url: 'https://neuralmint.tech/',
      technologies: ['Next.js', 'TailwindCSS', 'Intégration IA', 'REST API', 'ProstgreSQL'],
      category: 'Application Web',
    },
    {
      id: 'Runkko',
      title: 'Runkko',
      description:
        'Site vitrine moderne pour créateur de contenu avec intégration API YouTube.',
      image: Runkko,
      url: 'https://runkko.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'API YouTube'],
      category: 'Site Vitrine',
    },
    {
      id: 'Arkooff',
      title: 'Arkooff',
      description:
        'Portfolio élégant pour YouTubeur avec animations fluides et design responsive.',
      image: Arkooff,
      url: 'https://arkooff.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'Framer Motion'],
      category: 'Site Vitrine',
    },
    {
      id: 'osmium',
      title: 'OsmiumCraft',
      description:
        'Site communautaire pour serveur Minecraft avec design immersif.',
      image: Osmium,
      url: 'https://osmiumcraft.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS'],
      category: 'Site Vitrine',
    },
    {
      id: 'Este',
      title: 'Este',
      description:
        'Site personnel pour créateur de contenu avec statistiques YouTube en temps réel.',
      image: Este,
      url: 'https://esteytb.netlify.app/',
      technologies: ['Next.js', 'TailwindCSS', 'API YouTube'],
      category: 'Site Vitrine',
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = isMobile ? 1 : 4;
  const featuredProjectId = projects[0]?.id;
  const featuredProject = !isMobile ? projects[0] : undefined;
  const paginatedProjects = !isMobile ? projects.slice(1) : projects;

  const projectPages = paginatedProjects.reduce<Project[][]>(
    (pages, project, index) => {
      if (index % projectsPerPage === 0) {
        pages.push([]);
      }
      pages[pages.length - 1].push(project);
      return pages;
    },
    []
  );
  const totalPages = Math.max(1, projectPages.length + (isMobile ? 0 : 1));
  const currentProjects = isMobile
    ? projectPages[currentPage - 1] ?? []
    : currentPage === 1
      ? []
      : projectPages[currentPage - 2] ?? [];
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const goToPage = (page: number) => {
    const safePage = Math.min(Math.max(page, 1), totalPages);
    setCurrentPage(safePage);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 lg:py-32 relative overflow-hidden"
    >
      {/* Animated background pattern */}
      <m.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(var(--accent-primary) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          y: backgroundY,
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

          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-text-primary">
            Mes{' '}
            <span className="relative inline-block text-accent-primary">
              réalisations
              <m.span
                className="absolute -bottom-2 left-0 h-1 rounded-full bg-accent-primary"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </span>
          </h2>

          <p className="text-lg max-w-2xl mx-auto text-text-secondary">
            Une sélection de projets qui illustrent mon expertise et ma passion
            pour le développement web.
          </p>
        </m.div>

        <div className="relative">
          {totalPages > 1 && (
            <>
              <button
                type="button"
                className="hidden md:inline-flex absolute -left-18 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-bg-secondary text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Page precedente"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                className="hidden md:inline-flex absolute -right-18 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-bg-secondary text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Page suivante"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Featured Project */}
          {featuredProject && currentPage === 1 && (
            <m.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12`"
            >
              <TiltCard
                project={featuredProject}
                index={0}
                isFeatured
              />
            </m.div>
          )}

          {/* Projects Grid with Stagger */}
          <StaggerContainer
            key={currentPage}
            className="grid md:grid-cols-2 gap-6 lg:gap-8"
            staggerDelay={0.15}
          >
            {currentProjects.map((project, index) => (
              <TiltCard
                key={project.id}
                project={project}
                index={index}
                isFeatured={project.id === featuredProjectId}
              />
            ))}
          </StaggerContainer>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-bg-secondary text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Page precedente"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Pagination">
                {pageNumbers.map((page) => {
                  const isActive = page === currentPage;

                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`Aller a la page ${page}`}
                      className={`h-2.5 w-2.5 rounded-full transition-all ${
                        isActive
                          ? 'bg-accent-primary scale-125'
                          : 'bg-text-muted/40 hover:bg-text-muted/70'
                      }`}
                    >
                      <span className="sr-only">Page {page}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-bg-secondary text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Page suivante"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {/* CTA Banner */}
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 relative"
        >
          <div
            className="absolute inset-5 rounded-3xl"
            style={{
              background:
                'linear-gradient(135deg, var(--accent-primary), #06b6d4)',
              opacity: 0.1,
              filter: 'blur(40px)',
            }}
          />

          <div className="relative p-10 md:p-14 rounded-3xl text-center overflow-hidden bg-bg-tertiary border border-border-subtle">

            <m.h3 className="text-3xl md:text-4xl font-bold mb-4 relative z-10 text-text-primary">
              Prêt à <span className="text-accent-primary">collaborer</span> ?
            </m.h3>

            <p className="text-lg mb-8 max-w-xl mx-auto relative z-10 text-text-secondary">
              En tant que nouveau freelance, je propose des tarifs
              préférentiels. Discutons de votre projet !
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
