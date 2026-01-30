'use client';

import React from 'react';
import { m } from 'framer-motion';

// Générer les particules une seule fois
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    opacity: 0.3 + Math.random() * 0.4,
    duration: 4 + Math.random() * 4,
    delay: Math.random() * 2,
  }));
};

const PARTICLES = generateParticles(15);

const BackgroundParticles: React.FC = React.memo(() => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated background pattern (dots grid) */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(var(--accent-primary) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((particle) => (
        <m.div
          key={`particle-${particle.id}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            background: 'var(--accent-primary)',
            opacity: particle.opacity,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
});

BackgroundParticles.displayName = 'BackgroundParticles';

export default BackgroundParticles;
