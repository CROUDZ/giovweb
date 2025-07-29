import { StructuredData } from '@/components/StructuredData';
import Script from 'next/script';
import { metadata } from '@/lib/seo.config';
import { ClientProviders } from '@/components/ClientProviders';
import { Inter } from 'next/font/google';

export { metadata };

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
  return (
    <html lang="fr" className={inter.variable}>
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
      <Script
        defer
        src="https://cloud.umami.is/script.js"
        data-website-id="c564c349-c231-44b1-aa49-dd7281c50197"
      ></Script>
      <body>
        <ClientProviders>
          <StructuredData />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
