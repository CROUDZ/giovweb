'use client';

import React from 'react';
import { m } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
  MessageCircle,
  Sparkles,
  Globe,
  Rocket,
  ExternalLink,
  Percent,
} from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';
import Image, { StaticImageData } from 'next/image';

// Types
interface Project {
  id: string;
  title: string;
  description: string;
  image: StaticImageData; // Assuming you are using static images
  url: string;
  technologies: string[];
  completedAt: Date;
}

interface Category {
  title: string;
  icon: React.ReactNode;
  description: string;
  projects: Project[];
}

import Osmium from '@/assets/project/osmium.webp';
import Runkko from '@/assets/project/runkko.webp';
import Este from '@/assets/project/este.webp';
import PixelWar from '@/assets/project/pixelWar.webp';
import Frippouille from '@/assets/project/frippouille.webp';

const Services: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    React.useState<string>('Site one page');

  const categories: Category[] = [
    {
      title: 'Site one page',
      icon: <Globe className="w-6 h-6" />,
      description: 'Page unique percutante pour présenter votre activité',
      projects: [
        {
          id: 'Runkko',
          title: 'Runkko',
          description: 'Site vitrine pour youtubeur',
          image: Runkko,
          url: 'https://runkko.netlify.app/',
          technologies: ['React', 'Next.js', 'TailwindCSS', "serverless Netlify", "API Youtube"],
          completedAt: new Date('2025-08-01'),
        },
        {
          id: "Frippouille",
          title: "Frippouille",
          description: "Site vitrine pour youtubeur",
          image: Frippouille,
          url: 'https://frippouilleytb.netlify.app/',
          technologies: ['React', 'Next.js', 'TailwindCSS', "serverless Netlify", "API Youtube"],
          completedAt: new Date('2026-01-17'),
        }
      ],
    },
    {
      title: 'Site vitrine',
      icon: <Sparkles className="w-6 h-6" />,
      description: 'Présentation complète de votre entreprise',
      projects: [
        {
          id: 'osmium',
          title: 'OasmiumCraft',
          description: 'Serveur Minecraft PvP faction communautaire',
          image: Osmium,
          url: 'https://osmiumcraft.netlify.app/',
          technologies: ['React', 'Next.js', 'TailwindCSS'], 
          completedAt: new Date('2025-07-10'), 
        },
        {
          id: 'Este',
          title: 'Este',
          description: 'Site vitrine pour youtubeur',
          image: Este,
          url: 'https://esteytb.netlify.app/',
          technologies: ['React', 'Next.js', 'TailwindCSS', "serverless Netlify", "API Youtube"],
          completedAt: new Date('2025-08-21'),
        },
      ],
    },
    {
      title: 'Site e-commerce',
      icon: <ShieldCheck className="w-6 h-6" />,
      description: 'Boutique en ligne pour vendre vos produits',
      projects: [],
    },
    {
      title: 'Application web',
      icon: <Rocket className="w-6 h-6" />,
      description: 'Solution sur-mesure pour vos besoins spécifiques',
      projects: [
        {
          id: 'PixelWar',
          title: 'PixelWar',
          description: 'Event communautaire organisé par Hub du Rolplay',
          image: PixelWar,
          url: 'http://pixelwar-hubdurp.fr/',
          technologies: ['React', 'Next.js', 'TailwindCSS', 'WebSocket', 'Prisma', 'PostgreSQL', 'Discord API', 'Discord.js','Express'],
          completedAt: new Date('2025-03-01'),
        }
      ],
    },
    {
      title: 'Autre',
      icon: <Zap className="w-6 h-6" />,
      description: 'Projet personnalisé selon vos besoins',
      projects: [],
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
      id="projects"
      className="py-20 lg:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }} // réduit la durée
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
            <Zap className="w-4 h-4 mr-2" />
            Solutions sur-mesure
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-purple-100">
            Votre présence digitale,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              votre succès
            </span>
          </h2>

          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            Chaque projet étant unique, les prix ne sont pas affichés ici. Je
            vous propose un devis gratuit personnalisé selon vos besoins
            spécifiques.
          </p>

          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-200 font-medium cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Obtenir mon devis personnalisé
            <ArrowRight className="w-4 h-4" />
          </button>
        </m.div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {benefits.slice(0, 3).map((benefit, index) => (
            <React.Fragment key={index}>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:-translate-y-1 transition-transform duration-200">
                <div className="text-blue-400 mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-20">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Mes réalisations par catégorie
            </h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Découvrez mes projets et profitez d'une réduction exceptionnelle
              sur mes premières réalisations
            </p>
          </m.div>

          {/* Navigation des catégories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => {
              const isSelected = selectedCategory === category.title;
              const hasPromotion = category.projects.length < 3; // Changé la condition

              return (
                <m.button
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => setSelectedCategory(category.title)}
                  className={cn(
                    'relative px-6 py-3 border-none rounded-full font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer',
                    isSelected
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                  )}
                >
                  <span className="text-sm">{category.icon}</span>
                  {category.title}
                  {hasPromotion && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                      -75%
                    </span>
                  )}
                </m.button>
              );
            })}
          </div>

          {/* Projets de la catégorie sélectionnée */}
          <div className="min-h-[400px]">
            {(() => {
              const selectedCat = categories.find(
                (cat) => cat.title === selectedCategory
              );
              if (!selectedCat) return null;

              const projectsRemaining = 3 - selectedCat.projects.length; // Toujours basé sur 3 projets max

              return (
                <m.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  {/* Header de la catégorie sélectionnée */}
                  <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <div className="text-blue-400">{selectedCat.icon}</div>
                      <h4 className="text-2xl font-bold text-white">
                        {selectedCat.title}
                      </h4>
                    </div>
                    <p className="text-gray-300 mb-4 max-w-2xl mx-auto">
                      {selectedCat.description}
                    </p>
                  </div>

                  {/* Grille des projets */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Afficher les projets existants */}
                    {selectedCat.projects.map((project, index) => (
                      <m.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                        onClick={() => window.open(project.url, '_blank')}
                      >
                        <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 relative overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            width={200}
                            height={200}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <ExternalLink className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        <div className="p-6">
                          <h5 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                            {project.title}
                          </h5>
                          <p className="text-gray-400 text-sm mb-4">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies
                              .slice(0, 3)
                              .map((tech, i) => (
                                <span
                                  key={i}
                                  className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full"
                                >
                                  {tech}
                                </span>
                              ))}
                            {project.technologies.length > 3 && (
                              <span className="text-xs text-gray-400">
                                +{project.technologies.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </m.div>
                    ))}

                    {/* Afficher la promotion s'il reste des places */}
                    {projectsRemaining > 0 && (
                      <div className="col-span-full">
                        <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20 text-center">
                          <div className="max-w-2xl mx-auto">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white mb-6 shadow-xl">
                              <Percent className="w-10 h-10" />
                            </div>
                            <h4 className="text-3xl font-bold text-white mb-4">
                              Offre de lancement exclusive
                            </h4>
                            <p className="text-orange-200 text-lg mb-6">
                              Bénéficiez de{' '}
                              <span className="font-bold text-2xl">-75%</span>{' '}
                              sur les{' '}
                              <span className="font-bold">
                                {projectsRemaining} place{projectsRemaining > 1 ? 's' : ''} restante{projectsRemaining > 1 ? 's' : ''}
                              </span>{' '}
                              de cette catégorie
                            </p>
                            <div className="bg-white/10 rounded-xl p-4 mb-6">
                              <p className="text-white font-medium mb-2">
                                Pourquoi cette réduction ?
                              </p>
                              <p className="text-gray-300 text-sm">
                                En tant que nouveau freelance, je cherche à
                                constituer mon portfolio avec des projets de
                                qualité. Votre projet m'aidera à gagner en
                                expérience tout en vous offrant un excellent
                                rapport qualité-prix.
                              </p>
                            </div>
                            <button
                              onClick={() => scrollToSection('contact')}
                              className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300 mx-auto group cursor-pointer"
                            >
                              <MessageCircle className="w-5 h-5" />
                              Réserver ma place maintenant
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <p className="text-xs text-gray-400 mt-4">
                              ✓ Même qualité • ✓ Suivi personnalisé • ✓
                              Révisions incluses
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </m.div>
              );
            })()}
          </div>

          {/* Message de confiance */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="bg-green-500/10 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-3">
                <BadgeCheck className="w-5 h-5 text-green-400" />
                <span className="text-green-300 font-medium">
                  Qualité garantie dès le premier projet
                </span>
              </div>
              <p className="text-gray-300 text-sm">
                Même avec la réduction, vous bénéficiez de la même qualité et du
                même suivi personnalisé. Votre satisfaction reste ma priorité
                absolue.
              </p>
            </div>
          </m.div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-4 bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              className="w-full h-full"
            >
              <path
                fill="url(#gradient)"
                d="M0,128L30,138.7C60,149,120,171,180,186.7C240,203,300,213,360,202.7C420,192,480,160,540,128C600,96,660,64,720,53.3C780,43,840,53,900,64C960,75,1020,85,1080,90.7C1140,96,1200,96,1260,90.7C1320,85,1380,75,1410,70.7L1440,64L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"
              />
              <defs>
                <linearGradient
                  id="gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: 'rgb(37 99 235)', stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: 'rgb(129 140 248)', stopOpacity: 1 }}
                  />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center relative z-10 max-w-3xl mx-auto"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à donner vie à votre projet ?
            </h3>
            <p className="text-gray-300 mb-8">
              Contactez-moi dès maintenant et bénéficiez d'une consultation
              gratuite.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-3 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              Obtenir mon devis gratuit
              <ArrowRight className="w-5 h-5" />
            </button>
          </m.div>
        </div>
      </div>
    </section>
  );
};

Services.displayName = 'Services';

export default Services;
