"use client";

import dynamic from 'next/dynamic';

const Header = dynamic(() => import('@/sections/Header'), { ssr: false });
const HeroSection = dynamic(() => import('@/sections/HeroSection'), { ssr: false });
const About = dynamic(() => import('@/sections/About'), { ssr: false });
const Skill = dynamic(() => import('@/sections/Skill'), { ssr: false });
const Project = dynamic(() => import('@/sections/Service'), { ssr: false });
const Contact = dynamic(() => import('@/sections/Contact'), { ssr: false });
const Footer = dynamic(() => import('@/sections/Footer'), { ssr: false });

export default function PortfolioClient() {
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
