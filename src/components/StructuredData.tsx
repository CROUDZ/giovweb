export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Giovanni Dev',
          url: 'https://giovanni-dev.fr',
          image: 'https://giovanni-dev.fr/profile.jpg',
          jobTitle: 'Développeur Web Freelance',
          worksFor: {
            '@type': 'Organization',
            name: 'Giovanni Dev',
            url: 'https://giovanni-dev.fr',
          },
          sameAs: [
            'https://twitter.com/giovannidvia',
            'https://github.com/giovanni-dev',
            'https://www.linkedin.com/in/giovanni-dev/',
          ],
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'FR',
          },
          description:
            "Développeur web freelance spécialisé Next.js et React, créateur de sites web, applications IA et solutions digitales sur mesure. Basé en France.",
        }),
      }}
    />
  );
}
