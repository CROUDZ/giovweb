import { StructuredData } from '@/components/StructuredData';
import Analytics from '@/components/Analytics';
import Script from 'next/script';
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
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="fr" className={bricolage.variable}>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
      />
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
      <body className="font-sans">
        <StructuredData />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
