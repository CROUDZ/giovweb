export const metadata = {
  title: 'Giovanni Dev | Développeur Web & IA',
  description:
    'Giovanni, développeur web indépendant à Toulouse. Sites vitrines, boutiques, applications et IA : un travail soigné, livré en quelques jours. Un site comme celui-ci : 30 €. Devis gratuit, réponse dans la journée.',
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
  metadataBase: new URL('https://giovweb.com'),
  alternates: {
    canonical: 'https://giovweb.com',
    languages: {
      'fr-FR': 'https://giovweb.com',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://giovweb.com',
    title: 'Giovanni Dev | Développeur Web & IA',
    description:
      'Giovanni, développeur web indépendant à Toulouse. Sites vitrines, boutiques, applications et IA : un travail soigné, livré en quelques jours. Un site comme celui-ci : 30 €. Devis gratuit, réponse dans la journée.',
    siteName: 'Giovanni Dev | Développeur Web & IA',
    images: [
      {
        url: 'https://giovweb.com/og-image.webp',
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
      'Développeur web freelance Next.js/React, créateur de sites web et applications IA. Basé en France.',
    images: ['https://giovweb.com/og-image.webp'],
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
    icon: [{ url: '/favicon.webp' }],
    shortcut: ['/favicon.webp'],
  },
  appleWebApp: {
    title: 'Giovanni Dev | Développeur Web & IA',
    statusBarStyle: 'default',
    capable: true,
  },
  manifest: '/site.webmanifest',
};
