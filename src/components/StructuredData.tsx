import { SITE_URL, missionTypes, profile } from '@/lib/profile';
import { tiers } from '@/lib/showcase';
import { SITE_NAME } from '@/lib/seo';

// Données structurées schema.org : qui est derrière le site, ce qu'il vend et
// à quels prix. Lues par les moteurs de recherche et par les assistants pour
// décrire et recommander Giovanni.

const PERSON_ID = `${SITE_URL}/#giovanni`;
const BUSINESS_ID = `${SITE_URL}/#activite`;
const WEBSITE_ID = `${SITE_URL}/#site`;

const DESCRIPTION =
  'Développeur web indépendant à Toulouse, étudiant en MP2I. Ingénierie assistée par IA : sites vitrines, boutiques en ligne et applications web.';

// JSON statique, sans donnée venant des visiteurs ; « < » est échappé pour
// qu'aucun texte ne puisse fermer la balise script
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/icon-512.png`,
  jobTitle: profile.jobTitle,
  email: profile.email,
  description: DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.city,
    addressCountry: 'FR',
  },
  knowsLanguage: ['fr', 'en'],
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
  affiliation: {
    '@type': 'EducationalOrganization',
    name: 'Lycée Pierre-de-Fermat, classe préparatoire MP2I',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Toulouse',
      addressCountry: 'FR',
    },
  },
  sameAs: [profile.github, `https://x.com/${profile.twitter.slice(1)}`],
};

// Les niveaux de prix de la vitrine, en offres lisibles par une machine
const offers = {
  '@type': 'OfferCatalog',
  name: 'Prix types',
  itemListElement: tiers.map((tier) => ({
    '@type': 'Offer',
    name: tier.level,
    description: tier.summary,
    price: tier.price,
    priceCurrency: 'EUR',
    // Un prix d'entrée : le devis dépend du projet
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: tier.price,
      priceCurrency: 'EUR',
    },
    url: `${SITE_URL}/tarifs`,
    itemOffered: {
      '@type': 'Service',
      name: tier.level,
      description: tier.summary,
      provider: { '@id': BUSINESS_ID },
    },
  })),
};

const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/icon-512.png`,
  logo: `${SITE_URL}/logo.png`,
  email: profile.email,
  description: DESCRIPTION,
  founder: { '@id': PERSON_ID },
  employee: { '@id': PERSON_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.city,
    addressCountry: 'FR',
  },
  areaServed: [
    { '@type': 'Country', name: 'France' },
    { '@type': 'City', name: profile.city },
  ],
  availableLanguage: ['fr', 'en'],
  serviceType: missionTypes,
  priceRange: `${Math.min(...tiers.map((tier) => tier.price))}–${Math.max(...tiers.map((tier) => tier.price))} €`,
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Carte bancaire, PayPal, cryptomonnaie',
  hasOfferCatalog: offers,
  sameAs: [profile.github],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'fr-FR',
  publisher: { '@id': PERSON_ID },
  about: { '@id': BUSINESS_ID },
};

export function StructuredData() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [person, business, website],
      }}
    />
  );
}

// Fil d'Ariane d'une page intérieure, pour les moteurs de recherche
export function Breadcrumb({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const trail = [{ name: 'Accueil', path: '/' }, ...items];
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      }}
    />
  );
}

// Une étude de cas : la page, et le logiciel qu'elle décrit
export function ProjectStructuredData({
  name,
  description,
  path,
  stack,
}: {
  name: string;
  description: string;
  path: string;
  stack: string[];
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_URL}${path}`,
        name: `${name}, étude de cas`,
        description,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        about: {
          '@type': 'SoftwareApplication',
          name,
          description,
          applicationCategory: 'WebApplication',
          operatingSystem: 'Web',
          author: { '@id': PERSON_ID },
          keywords: stack.join(', '),
        },
      }}
    />
  );
}
