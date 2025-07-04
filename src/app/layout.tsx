import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://giovanni-portfolio.com'),
  title: {
    default: 'Giovanni - Développeur Full-Stack | React, Next.js, Node.js',
    template: '%s | Giovanni - Développeur Full-Stack'
  },
  description: 'Développeur full-stack passionné par les technologies web modernes. Spécialisé en React, Next.js, Node.js, TypeScript et développement de bots Discord. Créateur d\'applications web performantes et élégantes.',
  keywords: [
    'développeur full-stack',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'PostgreSQL',
    'Discord bots',
    'développeur web',
    'portfolio',
    'Giovanni',
    'développement web',
    'applications web',
    'API REST',
    'frontend',
    'backend'
  ],
  authors: [{ name: 'Giovanni', url: 'https://giovanni-portfolio.com' }],
  creator: 'Giovanni',
  publisher: 'Giovanni',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://giovanni-portfolio.com',
    title: 'Giovanni - Développeur Full-Stack',
    description: 'Développeur full-stack passionné par les technologies web modernes. Créateur d\'applications web performantes et élégantes.',
    siteName: 'Portfolio Giovanni',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Giovanni - Développeur Full-Stack Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Giovanni - Développeur Full-Stack',
    description: 'Développeur full-stack passionné par les technologies web modernes.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'votre-code-google-search-console',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors`}>
        <ThemeProvider
          defaultTheme="system"
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
