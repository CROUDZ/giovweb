'use client';

import dynamic from 'next/dynamic';
import Loader from '@/components/Loader';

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
const Project = dynamic(() => import('@/sections/Service'), {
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

// Métadonnées SEO natives Next.js 14+
export const metadata = {
  title: 'Giovanni Dev | Développeur Web & IA',
  description:
    "Développeur web freelance spécialisé Next.js et React, créateur de sites web modernes, applications IA et solutions digitales sur mesure. Basé en France, disponible pour vos projets.",
  keywords: [
    'développeur web freelance',
    'créateur de site web',
    'développeur Next.js',
    'développeur React',
    'développement web',
    'application IA',
    'freelance France',
    'Giovanni Dev',
    'portfolio développeur',
    'site vitrine',
    'consultant web',
    'développement sur mesure',
  ],
  metadataBase: new URL('https://giovanni-dev.fr'),
  alternates: {
    canonical: 'https://giovanni-dev.fr',
    languages: {
      'fr-FR': 'https://giovanni-dev.fr',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://giovanni-dev.fr',
    title: 'Giovanni Dev | Développeur Web & IA',
    description:
      "Développeur web freelance spécialisé Next.js et React, créateur de sites web modernes, applications IA et solutions digitales sur mesure. Basé en France, disponible pour vos projets.",
    siteName: 'Giovanni Dev | Développeur Web & IA',
    images: [
      {
        url: 'https://giovanni-dev.fr/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Giovanni Dev - Développeur Web & IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@giovannidvia',
    creator: '@giovannidvia',
    title: 'Giovanni Dev | Développeur Web & IA',
    description:
      "Développeur web freelance Next.js/React, créateur de sites web et applications IA. Basé en France.",
    images: ['https://giovanni-dev.fr/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      maxSnippet: -1,
      maxImagePreview: 'large',
      maxVideoPreview: -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
    shortcut: ['/favicon.ico'],
  },
  appleWebApp: {
    title: 'Giovanni Dev | Développeur Web & IA',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
  manifest: '/site.webmanifest',
  themeColor: '#111827',
};

// Composant React pour injecter le JSON-LD schema.org Person
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Giovanni Dev',
          url: 'https://giovanni-dev.fr',
          image: 'https://giovanni-dev.fr/profile.jpg',
          jobTitle: 'Développeur Web Freelance',
          worksFor: {
            '@type': 'Organization',
            name: 'Giovanni Dev',
            url: 'https://giovanni-dev.fr',
          },
          sameAs: [
            'https://twitter.com/giovannidvia',
            'https://github.com/giovanni-dev',
            'https://www.linkedin.com/in/giovanni-dev/',
          ],
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'FR',
          },
          description:
            "Développeur web freelance spécialisé Next.js et React, créateur de sites web, applications IA et solutions digitales sur mesure. Basé en France.",
        }),
      }}
    />
  );
}

export default function PortfolioClient() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 transition-colors duration-300">
      {/* Injecte le structured data JSON-LD */}
      <StructuredData />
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
