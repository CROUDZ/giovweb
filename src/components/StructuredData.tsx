import { SITE_URL, profile } from '@/lib/profile';

// Données structurées schema.org : qui est derrière le site
export function StructuredData() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}/icon-512.png`,
    jobTitle: profile.jobTitle,
    description:
      'Développeur web indépendant à Toulouse, étudiant en MP2I. Ingénierie assistée par IA : sites vitrines, boutiques en ligne et applications web.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressCountry: 'FR',
    },
    knowsAbout: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Sécurité des applications web',
      'Intégration d’IA',
      'C',
      'OCaml',
    ],
    sameAs: [profile.github, 'https://x.com/giovannidvia'],
  };

  return (
    <script
      type="application/ld+json"
      // JSON statique, sans donnée venant des visiteurs ; « < » est échappé
      // pour qu'aucun texte ne puisse fermer la balise script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }}
    />
  );
}
