'use client';

import React from 'react';
import { withTRPC } from '@trpc/next';
import { httpBatchLink } from '@trpc/client';
import type { AppRouter } from '@/server/appRouter';
import dynamic from 'next/dynamic';

const Header = dynamic(() => import('@/sections/Header'), {
  ssr: false,
});
const HeroSection = dynamic(() => import('@/sections/HeroSection'), {
  ssr: false,
});
const About = dynamic(() => import('@/sections/About'), {
  ssr: false,
});
const Skill = dynamic(() => import('@/sections/Skill'), {
  ssr: false,
});
const Project = dynamic(() => import('@/sections/Service'), {
  ssr: false,
});
const Contact = dynamic(() => import('@/sections/Contact'), {
  ssr: false,
});
const Footer = dynamic(() => import('@/sections/Footer'), {
  ssr: false,
});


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

export default withTRPCWrapper(Portfolio);

function getBaseUrl() {
  if (typeof window !== 'undefined') return '';
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export function withTRPCWrapper<TProps>(
  Component: React.ComponentType<TProps>
) {
  return withTRPC<AppRouter>({
    config() {
      return {
        links: [
          httpBatchLink({
            url: `${getBaseUrl()}/api/trpc`,
          }),
        ],
      };
    },
    ssr: false,
  })(Component);
}
