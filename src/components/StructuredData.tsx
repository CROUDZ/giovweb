export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Giovanni Dev',
          url: 'https://giovweb.com',
          image: 'https://giovweb.com/favicon.webp',
          jobTitle: 'Développeur Web Freelance',
          worksFor: {
            '@type': 'Organization',
            name: 'Giovanni Dev',
            url: 'https://giovweb.com',
          },
          sameAs: [
            'https://twitter.com/giovannidvia',
            'https://github.com/CROUDZ',
          ],
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'FR',
          },
          description:
            'Développeur web freelance spécialisé Next.js et React, créateur de sites web, applications IA et solutions digitales sur mesure. Basé en France.',
        }),
      }}
    />
  );
}
