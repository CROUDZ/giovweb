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
  metadataBase: new URL('https://portfolio-giov.fr'),
  alternates: {
    canonical: 'https://portfolio-giov.fr',
    languages: {
      'fr-FR': 'https://portfolio-giov.fr',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://portfolio-giov.fr',
    title: 'Giovanni Dev | Développeur Web & IA',
    description:
      "Développeur web freelance spécialisé Next.js et React, créateur de sites web modernes, applications IA et solutions digitales sur mesure. Basé en France, disponible pour vos projets.",
    siteName: 'Giovanni Dev | Développeur Web & IA',
    images: [
      {
        url: 'https://portfolio-giov.fr/og-image.jpg',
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
    images: ['https://portfolio-giov.fr/og-image.jpg'],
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
      { url: '/favicon.webp' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
    shortcut: ['/favicon.webp'],
  },
  appleWebApp: {
    title: 'Giovanni Dev | Développeur Web & IA',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
  manifest: '/site.webmanifest',
};
