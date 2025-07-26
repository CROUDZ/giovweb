// src/pages/index.tsx (move this file to pages directory)
import React from 'react';
import dynamic from 'next/dynamic';

// Remove 'use client' - not needed for Pages Router
const Header = dynamic(() => import('@/sections/Header'), { ssr: false });
const HeroSection = dynamic(() => import('@/sections/HeroSection'), { ssr: false });
const About = dynamic(() => import('@/sections/About'), { ssr: false });
const Skill = dynamic(() => import('@/sections/Skill'), { ssr: false });
const Project = dynamic(() => import('@/sections/Service'), { ssr: false });
const Contact = dynamic(() => import('@/sections/Contact'), { ssr: false });
const Footer = dynamic(() => import('@/sections/Footer'), { ssr: false });

// Single default export - no other exports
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