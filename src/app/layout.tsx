import { StructuredData } from '@/components/StructuredData';
import Analytics from '@/components/Analytics';
import PageTransition from '@/components/PageTransition';
import { baseMetadata } from '@/lib/seo';
import { viewport } from '@/app/viewport';
import { Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';

export const metadata = baseMetadata;
export { viewport };

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  // Seul `wdth` est utilisé (titres resserrés, voir globals.css). Chaque axe
  // supplémentaire alourdit le fichier, et la police commande le LCP.
  axes: ['wdth'],
  variable: '--font-bricolage',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body className="font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Aller au contenu
        </a>
        <StructuredData />
        <PageTransition>{children}</PageTransition>
        {/* Statistiques maison, sans cookie : voir src/lib/analytics.ts */}
        <Analytics />
      </body>
    </html>
  );
}
