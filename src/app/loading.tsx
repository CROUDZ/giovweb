'use client';

import { m } from 'framer-motion';
import {
  Code2,
  Database,
  Globe,
  Smartphone,
  Server,
  Palette,
} from 'lucide-react';

export default function Loading() {
  const icons = [
    { icon: Code2, delay: 0 },
    { icon: Database, delay: 0.1 },
    { icon: Globe, delay: 0.2 },
    { icon: Smartphone, delay: 0.3 },
    { icon: Server, delay: 0.4 },
    { icon: Palette, delay: 0.5 },
  ];

  return (
    <main 
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background Particles */}
      <span className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <m.span
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: 'var(--accent-primary)',
              opacity: 0.2,
            }}
            animate={{
              y: [0, -100, -200],
              opacity: [0, 0.4, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Geometric Shapes */}
        <m.span
          className="fixed top-20 left-20 w-20 h-20 rounded-full pointer-events-none"
          style={{ border: '2px solid var(--accent-muted)' }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <m.span
          className="fixed bottom-20 right-20 w-16 h-16 rounded-xl pointer-events-none"
          style={{ background: 'var(--accent-muted)' }}
          animate={{
            rotate: [0, -360],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </span>

      <section className="max-w-xl mx-auto text-center">
        {/* Main Logo */}
        <m.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 0.8,
          }}
          className="mb-8"
        >
          <span className="relative inline-block">
            <span 
              className="w-24 h-24 mx-auto rounded-2xl flex items-center justify-center font-bold text-3xl shadow-2xl"
              style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: 'var(--bg-primary)',
                boxShadow: 'var(--shadow-accent)'
              }}
            >
              GW
            </span>
            {/* Pulsing ring */}
            <m.span
              className="absolute inset-0 rounded-2xl"
              style={{ border: '4px solid var(--accent-glow)' }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </span>
        </m.div>

        {/* Brand Name */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span style={{ color: 'var(--accent-primary)' }}>
              Giovanni
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }} className="font-medium">
            Développeur Full-Stack
          </p>
        </m.div>

        {/* Floating Tech Icons */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex justify-center items-center gap-4 mb-12"
        >
          {icons.map(({ icon: Icon, delay }, index) => (
            <m.span
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: delay + 0.8,
                duration: 0.5,
                repeat: Infinity,
                repeatType: 'reverse',
                repeatDelay: 3,
              }}
              className="w-12 h-12 rounded-xl shadow-lg flex items-center justify-center"
              style={{ 
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <m.span
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: delay,
                }}
              >
                <Icon className="w-6 h-6" style={{ color: 'var(--accent-primary)' }} />
              </m.span>
            </m.span>
          ))}
        </m.div>

        {/* Loading Animation */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-8"
        >
          {/* Progress Bar */}
          <div 
            className="w-64 h-2 rounded-full mx-auto mb-4 overflow-hidden"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <m.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
          {/* Loading Dots */}
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map((index) => (
              <m.span
                key={index}
                className="w-3 h-3 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              />
            ))}
          </div>
        </m.div>

        {/* Loading Text */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="space-y-2"
        >
          <m.p
            className="font-medium"
            style={{ color: 'var(--text-secondary)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Chargement en cours...
          </m.p>
          <m.p
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Préparation de l'expérience portfolio
          </m.p>
        </m.div>
      </section>
    </main>
  );
}
