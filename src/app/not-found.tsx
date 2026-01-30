'use client';

import { m } from 'framer-motion';
import { Home, Search, ArrowLeft, Compass } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  const suggestions = [
    { label: 'Mes projets', href: '/#projects' },
    { label: 'Mes compétences', href: '/#competences' },
    { label: 'Contact', href: '/#contact' },
    { label: 'À propos', href: '/#a-propos' },
  ];

  return (
    <main 
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background Elements */}
      <span className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Floating 404 numbers */}
        {['4', '0', '4'].map((num, i) => (
          <m.span
            key={i}
            className="absolute text-8xl font-bold"
            style={{
              top: `${20 + i * 25}%`,
              left: `${10 + i * 30}%`,
              color: 'var(--accent-muted)',
              opacity: 0.3,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            {num}
          </m.span>
        ))}

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <m.span
            key={i}
            className="absolute w-2 h-2 rounded-full"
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
          style={{ border: '2px solid var(--accent-muted)' }}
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

      <section className="max-w-2xl mx-auto text-center">
        {/* 404 Animation */}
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
                rotate: [0, -5, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="text-8xl md:text-9xl font-bold block"
              style={{ color: 'var(--accent-primary)' }}
            >
              404
            </m.span>
            {/* Floating compass */}
            <m.span
              className="absolute -top-4 -right-4"
              animate={{
                rotate: [0, 360],
                y: [0, -10, 0],
              }}
              transition={{
                rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
                y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <span 
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
                style={{ 
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  boxShadow: 'var(--shadow-accent)'
                }}
              >
                <Compass className="w-7 h-7" style={{ color: 'var(--bg-primary)' }} />
              </span>
            </m.span>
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
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Page introuvable
          </h1>
          <p 
            className="text-xl mb-6 max-w-lg mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Oups ! Il semblerait que vous vous soyez perdu dans l'espace
            numérique. La page que vous cherchez n'existe pas ou a été déplacée.
          </p>
        </m.div>

        {/* Search Suggestion */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-8"
        >
          <span 
            className="rounded-2xl p-6 block"
            style={{ 
              background: 'var(--accent-muted)',
              border: '1px solid var(--border-accent)'
            }}
          >
            <span className="flex items-center justify-center mb-4">
              <Search className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />
            </span>
            <h3 
              className="text-lg font-semibold mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              Que cherchiez-vous ?
            </h3>
            <span className="flex flex-wrap justify-center gap-2">
              {suggestions.map((item, index) => (
                <m.span key={index} whileHover={{ scale: 1.05 }}>
                  <Link
                    href={item.href}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-colors inline-block"
                    style={{ 
                      background: 'var(--bg-secondary)',
                      color: 'var(--accent-primary)',
                      border: '1px solid var(--border-accent)'
                    }}
                  >
                    {item.label}
                  </Link>
                </m.span>
              ))}
            </span>
          </span>
        </m.div>

        {/* Action Buttons */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <m.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="group inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: 'var(--bg-primary)',
                boxShadow: 'var(--shadow-accent)'
              }}
            >
              <Home className="w-5 h-5 mr-2" />
              Retour à l'accueil
            </Link>
          </m.span>

          <m.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ 
                background: 'var(--bg-secondary)',
                border: '2px solid var(--accent-primary)',
                color: 'var(--accent-primary)'
              }}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Page précédente
            </button>
          </m.span>
        </m.div>

        {/* Fun Facts */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="rounded-2xl p-6"
          style={{ 
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <h4 
            className="text-lg font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            Le saviez-vous ?
          </h4>
          <p 
            className="text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            L'erreur 404 tire son nom du bureau 404 du CERN où était hébergé le
            premier serveur web au monde. Quand une page n'était pas trouvée, on
            disait qu'elle était "404 - Not Found" !
          </p>
        </m.div>
      </section>
    </main>
  );
}
