'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LazyMotion, domAnimation } from 'framer-motion';
import { StructuredData } from '@/components/StructuredData';
import { useState } from 'react';
import Script from 'next/script';
import Head from 'next/head';
import { metadata } from '@/lib/seo.config';

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="fr">
      <Head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXX');
          `}
        </Script>
        <link
          rel="preload"
          href="/fonts/Inter-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <LazyMotion features={domAnimation}>
          <QueryClientProvider client={queryClient}>
            <StructuredData />
            {children}
          </QueryClientProvider>
        </LazyMotion>
      </body>
    </html>
  );
}
