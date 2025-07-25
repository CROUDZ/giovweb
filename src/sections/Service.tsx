import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Star,
  ArrowRight,
  Zap,
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { scrollToSection } from '../lib/utils';

const Services: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: 'Site Vitrine Essentiel',
      description:
        'Une présence en ligne basique pour présenter votre activité',
      price: '100€',
      featured: false,
      features: [
        '1 page responsive',
        'Design moderne',
        'Optimisation SEO basique',
        'Formulaire de contact',
        'Mise en ligne',
      ],
      limitations: [
        'Aucune fonctionnalité dynamique',
        'Pas de gestion de contenu',
        "Pas d'analytics avancé",
        'Pas de multi-langues',
      ],
      popularity: 'Idéal pour les startups',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 2,
      title: 'Site Vitrine Avancé',
      description: 'Une solution complète pour développer votre visibilité',
      price: '200€',
      featured: false,
      features: [
        '3-5 pages responsive',
        'Design personnalisé',
        'SEO avancé',
        'Système de gestion de contenu',
        'Analytics intégré',
        'Formulaire de contact',
        'Mise en ligne',
      ],
      limitations: [
        'Pas de fonctionnalités e-commerce',
        'Pas de connexion utilisateur',
        'Pas de multi-langues',
      ],
      popularity: 'Le plus populaire',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      id: 3,
      title: 'Site Professionnel Premium',
      description: 'Une présence en ligne haut de gamme pour impressionner',
      price: '500€',
      featured: false,
      features: [
        '5-10 pages responsive',
        'Design sur-mesure premium',
        'SEO expert',
        'Gestion de contenu avancée',
        'Multi-langues',
        'Blog intégré',
        'Analytics premium',
        'Optimisation performance',
        'Mise en ligne',
      ],
      limitations: [
        'Pas de fonctionnalités e-commerce',
        'Pas de système de réservation',
      ],
      popularity: 'Pour les entreprises établies',
      color: 'from-amber-500 to-orange-500',
    },
    {
      id: 4,
      title: 'Plateforme Interactive',
      description: 'Une solution complète avec fonctionnalités avancées',
      price: '1000€',
      featured: false,
      features: [
        'Site complet + fonctionnalités',
        'Système de réservation/rdv',
        'Zone membre sécurisée',
        'Intégration API tierces',
        'E-commerce basique',
        'Design premium interactif',
        'Optimisation maximale',
        'Maintenance 1 mois incluse',
        'Mise en ligne',
      ],
      limitations: [],
      popularity: 'Pour les projets ambitieux',
      color: 'from-emerald-500 to-teal-600',
    },
  ];

  const additionalServices = [
    {
      title: 'Hébergement Premium',
      description:
        'Hébergement optimisé avec support 24/7 et mise à jour automatique',
      price: '15€/mois',
      features: [
        '100% SSD',
        'Backups quotidiens',
        'Sécurité renforcée',
        'Support prioritaire',
      ],
    },
    {
      title: 'Maintenance Proactive',
      description: 'Gardez votre site à jour et sécurisé sans effort',
      price: '30€/mois',
      features: [
        'Mises à jour mensuelles',
        'Sauvegardes quotidiennes',
        'Surveillance 24/7',
        'Support technique',
      ],
    },
    {
      title: 'Optimisation SEO Expert',
      description: 'Augmentez votre visibilité sur les moteurs de recherche',
      price: '150€',
      features: [
        'Audit complet',
        'Optimisation technique',
        'Stratégie de mots-clés',
        'Rapport mensuel',
      ],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <motion.span
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium mb-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <Zap className="w-4 h-4 mr-2" />
            Des solutions sur mesure
          </motion.span>

          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Des services adaptés à chaque ambition
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Choisissez la solution qui correspond à vos objectifs. Plus votre
            projet est ambitieux, plus votre visibilité en ligne sera
            impactante.
          </motion.p>
        </motion.div>

        {/* Section de persuasion */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {[
            {
              icon: <BadgeCheck className="w-8 h-8" />,
              title: 'Qualité Professionnelle',
              desc: 'Chaque projet est développé avec les dernières technologies pour une performance optimale',
            },
            {
              icon: <ShieldCheck className="w-8 h-8" />,
              title: 'Sécurité Garantie',
              desc: 'Sites sécurisés avec protocoles HTTPS et protection contre les vulnérabilités',
            },
            {
              icon: <TrendingUp className="w-8 h-8" />,
              title: 'ROI Maximisé',
              desc: 'Conception orientée résultats pour transformer vos visiteurs en clients',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bannière d'information sur les prix */}
        <motion.div
          className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-6 mb-12 border border-yellow-200 dark:border-yellow-700/50 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="mr-4 text-yellow-600 dark:text-yellow-400 mb-4 md:mb-0">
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-amber-700 dark:text-yellow-300 mb-2">
                Prix indicatifs uniquement
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Les tarifs présentés sont des estimations basées sur des projets
                standards. Chaque projet étant unique, je vous propose un{' '}
                <span className="font-bold text-amber-700 dark:text-yellow-300">
                  devis personnalisé et gratuit
                </span>{' '}
                adapté à vos besoins spécifiques.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Services principaux */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: service.id * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                'relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden h-full flex flex-col',
                service.featured &&
                  'md:col-span-2 lg:col-span-1 lg:transform lg:scale-105 lg:z-10'
              )}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {service.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4" />
                    Recommandé
                  </span>
                </div>
              )}

              <div
                className={cn(
                  'h-3 w-full bg-gradient-to-r',
                  service.color,
                  hoveredId === service.id ? 'opacity-100' : 'opacity-90'
                )}
              />

              <div className="p-6 pb-4 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                      {service.popularity}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                      {service.price}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Estimation indicative
                    </div>
                    {service.id === 4 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        + hébergement
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {service.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-bold text-lg mb-3">
                    Ce qui est inclus :
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.limitations.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-bold text-lg mb-3">Non inclus :</h4>
                    <ul className="space-y-2">
                      {service.limitations.map((limitation, idx) => (
                        <li key={idx} className="flex items-start">
                          <X className="w-5 h-5 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-500 dark:text-gray-400">
                            {limitation}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="px-6 pb-6">
                <motion.button
                  className={cn(
                    'w-full py-3 px-6 rounded-lg font-bold transition-all flex items-center justify-center',
                    service.featured
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-lg shadow-purple-500/30 hover:shadow-xl'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                  )}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection('contact')}
                >
                  Démarrer mon projet
                  <ArrowRight className="ml-2 w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section de contact pour devis gratuit */}
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 mb-16 shadow-xl overflow-hidden relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-blue-600 mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Devis gratuit sur mesure
            </h3>
            <p className="text-blue-100 text-lg mb-8">
              Les tarifs présentés sont des estimations. Pour un devis
              personnalisé adapté à votre projet, contactez-moi dès maintenant
              pour une consultation gratuite.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a
                href="#contact"
                className="px-6 py-3 bg-white text-blue-700 font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg hover:bg-gray-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                Demander un devis
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Services supplémentaires */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center mb-4">
            Services complémentaires
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Optimisez votre présence en ligne avec ces services complémentaires
            qui augmentent votre visibilité et sécurisent votre investissement.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-lg"
                whileHover={{ y: -10 }}
              >
                <h4 className="text-xl font-bold mb-2">{service.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <div className="text-2xl font-bold mb-4">{service.price}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Prix indicatif
                </div>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check className="w-4 h-4 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Garantie */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-8 text-center border border-blue-100 dark:border-blue-800/50 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500 text-white mb-6">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Satisfait ou amélioré gratuitement
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            Nous garantissons votre satisfaction. Si votre site ne répond pas à
            vos attentes dans les 15 jours suivant la livraison, nous
            effectuerons les modifications nécessaires sans frais
            supplémentaires.
          </p>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            * Dans le cadre des fonctionnalités initialement convenues
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
