'use client';

import { useEffect, Fragment } from 'react';
import { m } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';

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
    <>
      {/* Fond animé réduit */}
      {[...Array(8)].map((_, i) => (
        <m.div
          key={i}
          className="fixed w-1 h-1 bg-red-400/30 rounded-full pointer-events-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            zIndex: -10,
          }}
          animate={{
            y: [0, -100, -200],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Contenu principal */}
      <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 flex items-center justify-center px-4">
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
              <m.div
                animate={{
                  rotate: [0, -10, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
                className="w-32 h-32 mx-auto bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl flex items-center justify-center shadow-2xl"
              >
                <AlertTriangle className="w-16 h-16 text-white" />
              </m.div>
              {/* Floating particles (6 max) */}
              {[...Array(6)].map((_, i) => (
                <m.div
                  key={i}
                  className="absolute w-2 h-2 bg-red-400 rounded-full"
                  style={{
                    top: `${20 + i * 15}%`,
                    left: `${10 + i * 15}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </span>
          </m.div>

          {/* Error Message */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Oups ! Quelque chose s'est mal passé
            </h1>
            <p className="text-xl text-gray-300 mb-6 max-w-lg mx-auto">
              Une erreur inattendue s'est produite. Ne vous inquiétez pas, nos
              développeurs sont déjà en train de résoudre le problème.
            </p>
            {/* Error Details (Development mode) */}
            {process.env.NODE_ENV === 'development' && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 0.5 }}
                className="bg-red-900/20 border border-red-800 rounded-xl p-4 mb-6 text-left"
              >
                <h3 className="font-semibold text-red-200 mb-2">
                  Détails de l'erreur (mode développement) :
                </h3>
                <code className="text-sm text-red-300 break-all">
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
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
              Réessayer
            </m.button>
            <m.button
              onClick={() => (window.location.href = '/')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gray-800 border-2 border-blue-400 text-blue-400 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Home className="w-5 h-5 mr-2" />
              Retour à l'accueil
            </m.button>
          </m.div>

          {/* Additional Help */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 p-6 bg-blue-900/20 rounded-2xl border border-blue-800"
          >
            <h3 className="text-lg font-semibold text-blue-100 mb-2">
              Besoin d'aide ?
            </h3>
            <p className="text-blue-300 mb-4">
              Si le problème persiste, n'hésitez pas à me contacter directement.
            </p>
            <m.a
              href="mailto:contact@giovanni.dev"
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center text-blue-400 font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              contact@giovanni.dev
            </m.a>
          </m.div>
        </section>
      </main>
    </>
  );
}
