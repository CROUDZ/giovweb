'use client';

import React from 'react';
import { m } from 'framer-motion';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { StaticImageData } from 'next/image';
import Image from 'next/image';

import EsteImage from '@/assets/project/este.webp';
// Interface pour les témoignages
interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  imageUrl: StaticImageData;
  profileUrl?: string;
  role?: string;
  company?: string;
  date: string;
}

const TestimonialsSection: React.FC = () => {
  // Data des témoignages - facilement extensible
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Este_Ytb',
      content: "J'ai eu un site d'une super qualité pour la modique somme de 0€ !! Franchement, j'ai rarement vu un service aussi bénéfique pour le client ! Le site est parfait et correspond à mes attentes, le design est beau et travaillé, avec en prime des animations qui rendent le tout plus esthétique ! En plus de tout cela, mon site est responsive, ce qui signifie qu'il peut être utilisé sur ordinateur mais aussi sur téléphone (j'imagine que ça fonctionne aussi pour les autres appareils disposant d'un navigateur internet). Je donne la note de 5 étoiles pour le rapport qualité-prix (0€ pour une qualité de fou !) et je recommande vivement ce service !",
      rating: 5,
      imageUrl: EsteImage, // URL de l'image du client (optionnel)
      profileUrl: 'https://www.youtube.com/@Este_17000',
      role: 'Youtuber',
      date: 'Août 2025'
    }
    // Facilement extensible pour ajouter d'autres témoignages
  ];

  // Fonction pour afficher les étoiles
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <m.section
      id="avis-clients"
      className="py-20 bg-gray-800/30 flex justify-center flex-col items-center mx-auto px-8 sm:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16 max-w-3xl mx-auto"
      >
        <span className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium mb-4">
          Témoignages clients
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Ce que disent mes{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            clients
          </span>
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Découvrez les retours de clients satisfaits qui ont fait confiance à mes services
          pour leurs projets web.
        </p>
      </m.div>

      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-1">
        {testimonials.map((testimonial, index) => (
          <m.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
          >
            <div className="bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:bg-gray-800/80 transition-all duration-300 hover:border-blue-500/30 group">
              {/* Icône de citation */}
              <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-30 transition-opacity">
                <Quote className="w-12 h-12 text-blue-400" />
              </div>

              {/* Étoiles */}
              <div className="flex items-center gap-1 mb-6">
                {renderStars(testimonial.rating)}
                <span className="ml-2 text-sm text-gray-400">
                  {testimonial.rating}/5
                </span>
              </div>

              {/* Contenu du témoignage */}
              <blockquote className="text-gray-200 text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.content}"
              </blockquote>

              {/* Informations du client */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {testimonial.imageUrl ? (
                    <Image
                      src={testimonial.imageUrl.src}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                      width={48}
                      height={48}
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-white">
                      {testimonial.name}
                    </h4>
                    {testimonial.role && (
                      <p className="text-sm text-gray-400">
                        {testimonial.role}
                        {testimonial.company && ` - ${testimonial.company}`}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">{testimonial.date}</p>
                  </div>
                </div>

                {/* Lien vers le profil */}
                {testimonial.profileUrl && testimonial.profileUrl !== '#' && (
                  <a
                    href={testimonial.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group/link"
                    aria-label={`Voir le profil de ${testimonial.name}`}
                  >
                    <span className="text-sm">Voir le profil</span>
                    <ExternalLink className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </div>

            {/* Effet de brillance au survol */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </m.div>
        ))}
      </div>

      {/* Call-to-action */}
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-16"
      >
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          Vous aussi, rejoignez mes clients satisfaits et donnez vie à votre projet web !
        </p>
        <button
          onClick={() => {
            const contactSection = document.getElementById('contact');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
        >
          Discutons de votre projet
          <ExternalLink className="w-4 h-4" />
        </button>
      </m.div>
    </m.section>
  );
};

export default TestimonialsSection;
