import { StructuredData } from '@/components/StructuredData';
import Analytics from '@/components/Analytics';
import { metadata } from '@/lib/seo.config';
import { viewport } from '@/app/viewport';
import { Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';

export { metadata, viewport };

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz', 'wdth'],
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
        <StructuredData />
        {children}
        {/* Statistiques maison, sans cookie : voir src/lib/analytics.ts */}
        <Analytics />
      </body>
    </html>
  );
}
