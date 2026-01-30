'use client';

import React, { useRef } from 'react';
import { m, useInView } from 'framer-motion';
import { TextReveal, StaggerContainer, staggerItem } from '@/components/AnimatedElements';
import { Flame, Handshake, Sparkles } from 'lucide-react';

const About: React.FC = React.memo(() => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const highlights = [
    {
      title: 'Approche',
      description: 'Je privilégie la qualité à la quantité, avec une attention particulière aux détails et à l\'expérience utilisateur.',
      icon: Sparkles,
      number: '01'
    },
    {
      title: 'Expertise',
      description: 'Maîtrise de l\'écosystème JavaScript moderne : React, Next.js, Node.js, et bases de données SQL/NoSQL.',
      icon: Flame,
      number: '02'
    },
    {
      title: 'Collaboration',
      description: 'Communication transparente et suivi régulier pour garantir que le projet correspond à vos attentes.',
      icon: Handshake,
      number: '03'
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="a-propos"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="container-narrow relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left column - Title and intro */}
          <div>
            <m.span 
              className="badge mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              À propos
            </m.span>
            
            <m.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-8">
                <span style={{ color: 'var(--text-primary)' }}>
                  Un développeur
                </span>
                <br />
                <span className="relative inline-block mt-2">
                  <span style={{ color: 'var(--accent-primary)' }}>passionné</span>
                  <m.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1, delay: 0.5 }}
                  >
                    <m.path
                      d="M2 8C50 2 150 2 198 8"
                      stroke="var(--accent-primary)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      style={{ pathLength: 0 }}
                      animate={isInView ? { pathLength: 1 } : {}}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </m.svg>
                </span>
              </h2>
            </m.div>
            
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <p 
                className="text-lg leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <TextReveal delay={0.4}>
                  Développeur full-stack avec plus de 2 ans d'expérience, je me spécialise dans la création d'applications web modernes et performantes.
                </TextReveal>
              </p>
              
              <p 
                className="text-lg leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <TextReveal delay={0.6}>
                  Chaque projet est une opportunité d'apprendre et de repousser mes limites. Je m'engage à livrer un travail de qualité, dans les délais convenus.
                </TextReveal>
              </p>
            </m.div>

            {/* Stats row */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-10 mt-10 pt-10"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              {[
                { value: '2+', label: 'Années' },
                { value: '10+', label: 'Projets' },
                { value: '∞', label: 'Curiosité' },
              ].map((stat, i) => (
                <m.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                >
                  <div 
                    className="text-3xl font-bold mb-1"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.value}
                  </div>
                  <div 
                    className="text-sm"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {stat.label}
                  </div>
                </m.div>
              ))}
            </m.div>
          </div>

          {/* Right column - Highlight cards */}
          <StaggerContainer className="space-y-5" staggerDelay={0.15}>
            {highlights.map((item, index) => (
              <m.div
                key={index}
                variants={staggerItem}
                className="group relative"
              >
                {/* Glow on hover */}
                <div 
                  className="absolute inset-2 rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-500"
                  style={{ background: 'var(--accent-primary)' }}
                />
                
                <div 
                  className="relative p-6 rounded-2xl transition-all duration-300 group-hover:translate-x-2"
                  style={{ 
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div className="flex items-start gap-4">
                    {/* Number */}
                    <span 
                      className="text-xs font-mono opacity-30"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.number}
                    </span>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <item.icon
                          className="h-6 w-6"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <h3 
                          className="text-lg font-semibold transition-colors duration-300 group-hover:text-[var(--accent-primary)]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p 
                        className="leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.description}
                      </p>
                    </div>

                  </div>
                </div>
              </m.div>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
});

About.displayName = 'About';

export default About;
