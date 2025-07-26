import { StructuredData } from '@/components/StructuredData';
import Script from 'next/script';
import { metadata } from '@/lib/seo.config';
import { ClientProviders } from '@/components/ClientProviders';
import Head from 'next/head';

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <Head>
        <link
          rel="preload"
          href="/fonts/Inter-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/styles/globals.css" as="style" />
      </Head>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXX');
          `}
      </Script>
      <body>
        <ClientProviders>
          <StructuredData />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
