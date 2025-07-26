// src/pages/index.tsx - TEST VERSION without dynamic imports
import React from 'react';
import Header from '@/sections/Header';
import HeroSection from '@/sections/HeroSection';
import About from '@/sections/About';
import Skill from '@/sections/Skill';
import Project from '@/sections/Service';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 transition-colors duration-300">
      <Header />
      <HeroSection />
      <About />
      <Skill />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
}
