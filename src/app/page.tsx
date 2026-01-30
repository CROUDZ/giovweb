'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import Loader from '@/components/Loader';
import CustomCursor from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/AnimatedElements';
import { SectionIndicator } from '@/components/SectionFlow';
import { scrollToSection } from '@/lib/utils';
import BackgroundParticles from '@/components/BackgroundParticles';
// Pour tester les composants, décommente les lignes souhaitées :
//import ErrorPage from './error';
//import Loading from './loading';
//import NotFound from './not-found';
import '@/styles/globals.css';

const Header = dynamic(() => import('@/sections/Header'), {
  loading: () => <Loader />,
  ssr: false,
});
const HeroSection = dynamic(() => import('@/sections/HeroSection'), {
  loading: () => <Loader />,
  ssr: false,
});
const About = dynamic(() => import('@/sections/About'), {
  loading: () => <Loader />,
  ssr: false,
});
const Skill = dynamic(() => import('@/sections/Skill'), {
  loading: () => <Loader />,
  ssr: false,
});
const Project = dynamic(() => import('@/sections/Project'), {
  loading: () => <Loader />,
  ssr: false,
});
const TestimonialsSection = dynamic(() => import('@/sections/TestimonialsSection'), {
  loading: () => <Loader />,
  ssr: false,
});
const Contact = dynamic(() => import('@/sections/Contact'), {
  loading: () => <Loader />,
  ssr: false,
});
const Footer = dynamic(() => import('@/sections/Footer'), {
  loading: () => <Loader />,
  ssr: false,
});

const sections = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'avis-clients', label: 'Avis' },
  { id: 'contact', label: 'Contact' },
];

export default function PortfolioClient() {
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pour tester les composants, décommente la ligne souhaitée :
  // return <Loading />;
  // return <NotFound />;
  // return <ErrorPage error={new Error('Test erreur')} reset={() => window.location.reload()} />;

  return (
    <div 
      className="min-h-screen cursor-none relative"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      
      {/* Particules d'arrière-plan */}
      <BackgroundParticles />
      
      {/* Curseur personnalisé */}
      <CustomCursor />
      
      {/* Barre de progression */}
      <ScrollProgress />

      {/* Indicateur de section (points à droite) */}
      <SectionIndicator 
        sections={sections}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />
      
      {/* Texture grain */}
      <div className="grain" />
      
      {/* Contenu */}
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <About />
        <Skill />
        <Project />
        <TestimonialsSection />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
