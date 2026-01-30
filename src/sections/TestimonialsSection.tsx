'use client';

import React from 'react';
import { m } from 'framer-motion';
import { Star, ArrowUpRight, Quote } from 'lucide-react';
import { StaticImageData } from 'next/image';
import Image from 'next/image';
import { scrollToSection } from '@/lib/utils';

import EsteImage from '@/assets/project/este.webp';

interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  imageUrl: StaticImageData;
  profileUrl?: string;
  role?: string;
  date: string;
}

const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Este_Ytb',
      content: "J'ai eu un site d'une super qualité pour la modique somme de 0€ !! Le site est parfait et correspond à mes attentes, le design est beau et travaillé, avec en prime des animations qui rendent le tout plus esthétique ! En plus de tout cela, mon site est responsive. Je donne la note de 5 étoiles pour le rapport qualité-prix et je recommande vivement ce service !",
      rating: 5,
      imageUrl: EsteImage,
      profileUrl: 'https://www.youtube.com/@Este_17000',
      role: 'Créateur de contenu',
      date: 'Août 2025'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className="w-4 h-4"
        style={{
          color: index < rating ? '#fbbf24' : 'var(--text-muted)',
          fill: index < rating ? '#fbbf24' : 'transparent'
        }}
      />
    ));
  };

  return (
    <section
      id="avis-clients"
      className="py-24 lg:py-32 relative"
    >
      <div className="container-narrow">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-6">Témoignages</span>
          
          <h2 className="section-title mb-6" style={{ color: 'var(--text-primary)' }}>
            Ce que disent mes{' '}
            <span style={{ color: 'var(--accent-primary)' }}>clients</span>
          </h2>
          
          <p className="section-subtitle mx-auto">
            Découvrez les retours de clients satisfaits qui m'ont fait confiance pour leurs projets.
          </p>
        </m.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {testimonials.map((testimonial, index) => (
            <m.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-8 relative"
            >
              <Quote 
                className="absolute top-6 right-6 w-10 h-10 opacity-10"
                style={{ color: 'var(--accent-primary)' }}
              />

              <div className="flex items-center gap-1 mb-6">
                {renderStars(testimonial.rating)}
              </div>

              <blockquote 
                className="text-lg leading-relaxed mb-6"
                style={{ color: 'var(--text-secondary)' }}
              >
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.imageUrl}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 
                      className="font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {testimonial.name}
                    </h4>
                    <p 
                      className="text-sm"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {testimonial.role} • {testimonial.date}
                    </p>
                  </div>
                </div>

                {testimonial.profileUrl && (
                  <a
                    href={testimonial.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm transition-colors group"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Voir le profil
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </m.div>
          ))}
        </div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p 
            className="mb-6"
            style={{ color: 'var(--text-secondary)' }}
          >
            Rejoignez mes clients satisfaits et donnez vie à votre projet !
          </p>
          <m.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection('contact')}
            className="btn-primary cursor-pointer"
          >
            Discuter de votre projet
            <ArrowUpRight className="w-4 h-4" />
          </m.button>
        </m.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
