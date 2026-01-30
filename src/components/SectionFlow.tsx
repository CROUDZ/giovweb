'use client';

import React from 'react';
import { m } from 'framer-motion';

// Transition fluide entre sections
interface SectionTransitionProps {
  direction?: 'down' | 'up';
  variant?: 'wave' | 'gradient' | 'dots';
}

export const SectionTransition: React.FC<SectionTransitionProps> = ({ 
  direction = 'down',
  variant = 'gradient'
}) => {
  if (variant === 'gradient') {
    return (
      <div 
        className="relative h-32 -mt-16 pointer-events-none"
        style={{
          background: direction === 'down' 
            ? 'linear-gradient(to bottom, transparent, var(--bg-primary))'
            : 'linear-gradient(to top, transparent, var(--bg-primary))'
        }}
      />
    );
  }

  if (variant === 'wave') {
    return (
      <div className="relative h-24 -mt-12 overflow-hidden pointer-events-none">
        <svg 
          viewBox="0 0 1440 120" 
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
        >
          <path 
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </div>
    );
  }

  return null;
};

// Indicateur de section avec animation
interface SectionIndicatorProps {
  sections: { id: string; label: string }[];
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const SectionIndicator: React.FC<SectionIndicatorProps> = ({
  sections,
  activeSection,
  onNavigate
}) => {
  return (
    <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => onNavigate(section.id)}
          className="group flex items-center gap-3 cursor-pointer"
          aria-label={`Aller à ${section.label}`}
        >
          {/* Label qui apparaît au hover */}
          <span 
            className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
            style={{ color: 'var(--text-muted)' }}
          >
            {section.label}
          </span>
          
          {/* Point indicateur */}
          <m.div
            className="relative w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: activeSection === section.id 
                ? 'var(--accent-primary)' 
                : 'var(--border-medium)',
              boxShadow: activeSection === section.id 
                ? '0 0 10px var(--accent-primary)' 
                : 'none'
            }}
            whileHover={{ scale: 1.5 }}
          >
            {activeSection === section.id && (
              <m.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
                animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </m.div>
        </button>
      ))}
    </nav>
  );
};

// Composant pour révéler les éléments au scroll de manière fluide
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  className = '',
  delay = 0 
}) => {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.25, 0.1, 0.25, 1] // Cubic bezier pour une animation fluide
      }}
    >
      {children}
    </m.div>
  );
};

// Animation de "slide-in" pour les éléments
export const slideInVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  })
};
