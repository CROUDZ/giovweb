import type { Metadata } from 'next';
import { SITE_URL, profile } from '@/lib/profile';
import { markdownPath } from '@/lib/markdown';
import { tiers } from '@/lib/showcase';

// Le prix d'entrée, repris de la vitrine
const FROM = Math.min(...tiers.map((tier) => tier.price));

export const SITE_NAME = 'Giovanni, développeur web';

const DEFAULT_DESCRIPTION = `Giovanni, développeur web indépendant à Toulouse. Votre site, votre e-mail pro et votre fiche Google prêts en quelques jours, dès ${FROM} €. Devis gratuit, réponse dans la journée, rien à payer avant la livraison.`;

// Next remplace (sans fusionner) l'objet openGraph ou twitter d'un parent :
// chaque page reprend donc ces champs communs
const openGraphBase = {
  type: 'website',
  locale: 'fr_FR',
  siteName: SITE_NAME,
} as const;

const twitterBase = {
  card: 'summary_large_image',
  site: profile.twitter,
  creator: profile.twitter,
} as const;

// Métadonnées communes, posées par le layout racine
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} | Développeur web à Toulouse, sites dès ${FROM} €`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  // La version Markdown de la page, annoncée aux agents (l'en-tête Link
  // équivalent est posé par src/proxy.ts)
  alternates: {
    canonical: '/',
    types: { 'text/markdown': markdownPath('/') },
  },
  openGraph: { ...openGraphBase, url: '/' },
  twitter: twitterBase,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // La violette sur un mur de briques : générée par scripts/identite/generate.js
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
};

// Titre, description et adresse propres à une page. Les images Open Graph
// viennent des fichiers opengraph-image.tsx de chaque route.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'text/markdown': markdownPath(path) },
    },
    openGraph: { ...openGraphBase, title, description, url: path },
    twitter: { ...twitterBase, title, description },
  };
}
