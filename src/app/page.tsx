'use client';

import dynamic from 'next/dynamic';
import Loader from '@/components/Loader';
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

export default function PortfolioClient() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 transition-colors duration-300">
      <Header />
      <HeroSection />
      <About />
      <Skill />
      <Project />
      <TestimonialsSection />
      <Contact />
      <Footer />
    </div>
  );
}
