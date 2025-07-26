"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Star,
  ArrowRight,
  Zap,
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
  MessageCircle,
  Sparkles,
  Globe,
  Rocket,
} from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      title: 'Site Vitrine',
      subtitle: 'Présence digitale essentielle',
      description: 'Parfait pour démarrer votre présence en ligne',
      price: 'À partir de 150€',
      icon: <Globe className="w-8 h-8" />,
      features: [
        'Design moderne et responsive',
        'Optimisation SEO incluse',
        'Formulaire de contact',
        'Mise en ligne complète',
      ],
      popular: false,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
    },
    {
      id: 2,
      title: 'Site Professionnel',
      subtitle: 'Solution complète',
      description: 'Pour une présence en ligne qui convertit',
      price: 'À partir de 350€',
      icon: <BadgeCheck className="w-8 h-8" />,
      features: [
        'Plusieurs pages optimisées',
        'Système de gestion de contenu',
        'Analytics avancés',
        'Design sur-mesure',
      ],
      popular: true,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
    },
    {
      id: 3,
      title: 'Plateforme Interactive',
      subtitle: 'Solution avancée',
      description: 'Pour des projets avec des besoins spécifiques',
      price: 'À partir de 800€',
      icon: <Rocket className="w-8 h-8" />,
      features: [
        'Fonctionnalités sur-mesure',
        'Espace membre sécurisé',
        'Intégrations API',
        'Maintenance incluse',
      ],
      popular: false,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-500/10 to-teal-500/10',
    },
  ];

  const benefits = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Design Modern',
      desc: 'Interface qui convertit vos visiteurs en clients',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'SEO Optimisé',
      desc: 'Visible sur Google dès le premier jour',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Sécurisé',
      desc: 'Protection complète et certificat SSL inclus',
    },
  ];

  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }} // réduit la durée
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <span
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium mb-6 shadow-lg"
          >
            <Zap className="w-4 h-4 mr-2" />
            Solutions sur-mesure
          </span>

          <h2
            className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-purple-100"
          >
            Votre présence digitale,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              votre succès
            </span>
          </h2>

          <p className="text-xl text-gray-300 leading-relaxed">
            Chaque projet est unique. Découvrez nos formules et obtenez un devis
            personnalisé gratuit.
          </p>
        </motion.div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="text-blue-400 mb-4 flex justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">
                {benefit.title}
              </h3>
              <p className="text-gray-400 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* Price Disclaimer */}
        <div
          className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-6 mb-12 border border-amber-500/20 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center text-center md:text-left">
            <div className="mr-4 text-amber-400 mb-4 md:mb-0 flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.5 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-amber-300 mb-2">
                💡 Prix uniquement indicatifs
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Les tarifs affichés sont des{' '}
                <span className="font-bold text-amber-300">
                  estimations de base
                </span>
                . Selon la complexité, les fonctionnalités demandées et vos
                besoins spécifiques,
                <span className="font-bold text-white">
                  {' '}
                  le prix final peut être inférieur ou supérieur
                </span>
                . Contactez-moi pour un{' '}
                <span className="font-bold text-amber-300">
                  devis précis et gratuit
                </span>{' '}
                !
              </p>
            </div>
          </div>
        </div>

        {/* Services Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={cn(
                'relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden group cursor-pointer transition-all duration-200',
                service.popular &&
                  'ring-2 ring-purple-500/50 shadow-2xl shadow-purple-500/20 scale-105'
              )}
              onClick={() => scrollToSection('contact')}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    Le plus populaire
                  </span>
                </div>
              )}

              {/* Background Gradient */}
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-200',
                  service.bgGradient
                )}
              />

              <div className="relative z-10 p-8">
                {/* Icon */}
                <div
                  className={cn(
                    'inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r mb-6 text-white shadow-lg',
                    service.gradient
                  )}
                >
                  {service.icon}
                </div>

                {/* Content */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-gray-300">{service.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div
                    className={cn(
                      'text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r',
                      service.gradient
                    )}
                  >
                    {service.price}
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-yellow-400 font-medium">
                      Prix indicatif uniquement
                    </p>
                    <p className="text-xs text-gray-500">
                      Peut varier selon vos besoins
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  className={cn(
                    'w-full py-3 px-6 rounded-xl font-bold transition-all flex items-center justify-center text-white shadow-lg',
                    'bg-gradient-to-r hover:shadow-xl transform cursor-pointer',
                    service.gradient
                  )}
                  onClick={() => scrollToSection('contact')}
                >
                  Démarrer mon projet
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-blue-500/20 text-center relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white mb-6 shadow-xl"
            >
              <MessageCircle className="w-10 h-10" />
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à démarrer votre projet ?
            </h3>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Les prix affichés sont des{' '}
              <span className="font-bold text-blue-300">
                estimations qui peuvent varier
              </span>{' '}
              selon vos besoins. Parlons de votre projet pour un{' '}
              <span className="font-bold text-white">
                devis précis et gratuit
              </span>{' '}
              en 24h.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl text-lg"
                onClick={() => scrollToSection('contact')}
              >
                <MessageCircle className="w-5 h-5" />
                Connaître le prix réel de mon projet
              </button>
            </div>

            <p className="text-sm text-gray-400 mt-4">
              ✓ Devis précis sous 24h • ✓ Prix adapté à votre budget • ✓
              Conseils personnalisés
            </p>
          </div>
        </div>

        {/* Guarantee */}
        <div
          className="mt-16 text-center max-w-2xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 text-green-400 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              Garantie satisfaction
            </h4>
            <p className="text-gray-400 text-sm">
              Révisions illimitées jusqu'à validation finale. Votre satisfaction
              est notre priorité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
