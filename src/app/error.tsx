'use client';

import { useEffect } from 'react';
import { m } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main 
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background Elements */}
      <span className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <m.span
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: 'rgba(239, 68, 68, 0.2)',
            }}
            animate={{
              y: [0, -100, -200],
              opacity: [0, 0.4, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Geometric Shapes */}
        <m.span
          className="fixed top-16 right-16 w-16 h-16 rounded-full"
          style={{ border: '2px solid rgba(239, 68, 68, 0.2)' }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <m.span
          className="fixed bottom-16 left-16 w-12 h-12 rounded-lg"
          style={{ background: 'rgba(239, 68, 68, 0.1)' }}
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

      <section className="max-w-2xl mx-auto text-center">
        {/* Animated Error Icon */}
        <m.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay: 0.1,
          }}
          className="mb-8"
        >
          <span className="relative inline-block">
            <m.span
              animate={{
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
              className="w-32 h-32 mx-auto rounded-3xl flex items-center justify-center shadow-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #ef4444, #f97316)',
                boxShadow: '0 0 40px rgba(239, 68, 68, 0.3)'
              }}
            >
              <AlertTriangle className="w-16 h-16 text-white" />
            </m.span>
            {/* Pulsing ring */}
            <m.span
              className="absolute inset-0 rounded-3xl"
              style={{ border: '4px solid rgba(239, 68, 68, 0.3)' }}
              animate={{
                scale: [1, 1.15, 1],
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

        {/* Error Message */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-8"
        >
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Oups ! Quelque chose s'est mal passé
          </h1>
          <p 
            className="text-xl mb-6 max-w-lg mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Une erreur inattendue s'est produite. Ne vous inquiétez pas, 
            je travaille déjà à résoudre le problème.
          </p>

          {/* Error Details (Development mode) */}
          {process.env.NODE_ENV === 'development' && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.5 }}
              className="rounded-xl p-4 mb-6 text-left"
              style={{ 
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)'
              }}
            >
              <h3 className="font-semibold mb-2" style={{ color: '#fca5a5' }}>
                Détails de l'erreur (mode développement) :
              </h3>
              <code className="text-sm break-all" style={{ color: '#fecaca' }}>
                {error.message}
              </code>
            </m.div>
          )}
        </m.div>

        {/* Action Buttons */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <m.button
            onClick={reset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ 
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: 'var(--bg-primary)',
              boxShadow: 'var(--shadow-accent)'
            }}
          >
            <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
            Réessayer
          </m.button>
          <m.button
            onClick={() => (window.location.href = '/')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ 
              background: 'var(--bg-secondary)',
              border: '2px solid var(--accent-primary)',
              color: 'var(--accent-primary)'
            }}
          >
            <Home className="w-5 h-5 mr-2" />
            Retour à l'accueil
          </m.button>
        </m.div>
      </section>
    </main>
  );
}
