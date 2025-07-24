'use client';

import React from 'react';
import { scrollToSection } from '@/lib/utils';

import Header from '@/sections/Header';
import HeroSection from '@/sections/HeroSection';
import About from '@/sections/About';
import Skill from '@/sections/Skill';
import Project from '@/sections/Service';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

const Portfolio = () => {
  return (
 <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header />
      <HeroSection />
      <About />
      <Skill />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
};

export default Portfolio;
  