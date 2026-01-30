'use client';

import React, { useCallback, useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { scrollToSection } from '@/lib/utils';
import { ArrowDown, ArrowRight } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { SplitText, TextReveal, FloatingElement } from '@/components/AnimatedElements';



const HeroSection: React.FC = React.memo(() => {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const onScrollToProjets = useCallback(() => scrollToSection('projects'), []);
  const onScrollToContact = useCallback(() => scrollToSection('contact'), []);
  const onScrollToAPropos = useCallback(() => scrollToSection('a-propos'), []);

  return (
    <section 
      ref={containerRef}
      id="accueil" 
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <m.main 
        className="container-narrow relative z-10 pt-32 pb-20 max-w-4xl"
        style={{ y, opacity, scale }}
      >
          {/* Badge with glow effect */}
          <m.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          >
            <span className="badge mb-8 backdrop-blur-sm">
              <m.span 
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Disponible pour de nouveaux projets
            </span>
          </m.div>

          {/* Main title with split text animation */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
              <SplitText delay={0.4}>
                Je crée des
              </SplitText>
              <br />
              <span style={{ color: 'var(--accent-primary)' }}>
                <SplitText delay={0.6}>
                  expériences web
                </SplitText>
              </span>
              <br />
              <SplitText delay={0.8}>
                qui marquent
              </SplitText>
            </h1>
          </m.div>

          {/* Description with text reveal */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="max-w-2xl mb-12"
          >
            <p className="text-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <TextReveal delay={1.1}>
                Développeur Full-Stack basé en France. Je conçois et développe des applications web modernes, performantes et accessibles qui transforment vos idées en réalité digitale.
              </TextReveal>
            </p>
          </m.div>

          {/* CTAs with magnetic effect */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="flex flex-wrap gap-4 mb-20"
          >
            <MagneticButton 
              className="btn-primary cursor-pointer group"
              onClick={onScrollToProjets}
            >
              <span className="relative z-10 flex items-center gap-2 ">
                Voir mes projets
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </MagneticButton>

            <MagneticButton 
              className="btn-secondary cursor-pointer"
              onClick={onScrollToContact}
            >
              Me contacter
            </MagneticButton>
          </m.div>

          {/* Stats with staggered animation */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="grid grid-cols-3 gap-8 pt-8 max-w-lg"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {[
              { value: '2+', label: "Années d'exp." },
              { value: '10+', label: 'Projets' },
              { value: '100%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <m.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                className="group"
              >
                <m.div 
                  className="text-4xl font-bold mb-1 transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                  whileHover={{ color: 'var(--accent-primary)' }}
                >
                  {stat.value}
                </m.div>
                <div 
                  className="text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {stat.label}
                </div>
              </m.div>
            ))}
          </m.div>
      </m.main>

      {/* Scroll indicator with floating animation */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <FloatingElement duration={2} distance={8}>
          <button
            onClick={onScrollToAPropos}
            className="p-3 cursor-pointer rounded-full transition-colors hover:bg-white/5"
            aria-label="Défiler vers le bas"
            style={{ color: 'var(--text-muted)' }}
            data-cursor="pointer"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </FloatingElement>
      </m.div>

      {/* Bottom gradient fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ 
          background: `linear-gradient(to top, var(--bg-primary), transparent)` 
        }}
      />
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
