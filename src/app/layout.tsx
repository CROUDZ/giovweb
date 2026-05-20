import { StructuredData } from '@/components/StructuredData';
import Script from 'next/script';
import { metadata } from '@/lib/seo.config';
import { viewport } from '@/app/viewport';
import { ClientProviders } from '@/components/ClientProviders';
import { Inter } from 'next/font/google';

export { metadata, viewport };

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_ID;

  return (
    <html lang="fr" className={inter.variable}>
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
      {umamiId && (
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id={umamiId}
        />
      )}
      <body>
        <ClientProviders>
          <StructuredData />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
