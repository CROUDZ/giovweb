'use client';

import { motion } from 'framer-motion';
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
    <>
      {/* Background Particles (réduit à 10) */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-1 h-1 bg-blue-400/20 rounded-full pointer-events-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            zIndex: -10,
          }}
          animate={{
            y: [0, -100, -200],
            opacity: [0, 1, 0],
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
      <motion.div
        className="fixed top-20 left-20 w-20 h-20 border-2 border-blue-300/20 rounded-full pointer-events-none"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ zIndex: -9 }}
      />
      <motion.div
        className="fixed bottom-20 right-20 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-xl pointer-events-none"
        animate={{
          rotate: [0, -360],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ zIndex: -9 }}
      />

      {/* Main Content */}
      <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 flex items-center justify-center px-4">
        <section className="max-w-xl mx-auto text-center">
          {/* Main Logo */}
          <motion.div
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
              <span className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-2xl">
                GD
              </span>
              {/* Pulsing ring */}
              <motion.div
                className="absolute inset-0 border-4 border-blue-400/30 rounded-2xl"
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
          </motion.div>

          {/* Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Giovanni
              </span>
            </h1>
            <p className="text-gray-400 font-medium">
              Développeur Full-Stack
            </p>
          </motion.div>

          {/* Floating Tech Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex justify-center items-center gap-4 mb-12"
          >
            {icons.map(({ icon: Icon, delay }, index) => (
              <motion.div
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
                className="w-12 h-12 bg-gray-800 rounded-xl shadow-lg flex items-center justify-center"
              >
                <motion.div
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
                  <Icon className="w-6 h-6 text-blue-400" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Loading Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mb-8"
          >
            {/* Progress Bar */}
            <div className="w-64 h-2 bg-gray-700 rounded-full mx-auto mb-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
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
                <motion.div
                  key={index}
                  className="w-3 h-3 bg-blue-500 rounded-full"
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
          </motion.div>

          {/* Loading Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="space-y-2"
          >
            <motion.p
              className="text-gray-400 font-medium"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Chargement en cours...
            </motion.p>
            <motion.p
              className="text-sm text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Préparation de l'expérience portfolio
            </motion.p>
          </motion.div>
        </section>
      </main>
    </>
  );
}