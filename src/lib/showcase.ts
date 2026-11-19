// Vitrine des prix types. Pour ajouter un site d'exemple, remplir `url`
// (et éventuellement `name`). Tant que `url` est vide, la carte affiche
// « Lien bientôt en ligne ».
// Les contenus « typiquement » et les délais sont indicatifs : à ajuster
// selon les sites réellement montrés.

export type ShowcaseTier = {
  id: string;
  price: number;
  level: string;
  name: string;
  url: string;
  // Le site actuel : la carte affiche « Vous êtes dessus » au lieu d'un lien
  current?: boolean;
  // Une ligne pour la carte de la vitrine ; `summary` et `includes` sont
  // affichés dans la partie « En savoir plus »
  short: string;
  summary: string;
  includes: string[];
  delay: string;
  // Ordre de prix courant en agence, pour comparaison. Mettre '' pour le masquer.
  agency: string;
};

export const tiers: ShowcaseTier[] = [
  {
    id: 'ce-site',
    price: 30,
    level: 'Une page',
    name: 'Le site que vous visitez',
    url: '',
    current: true,
    short: 'Une page sur mesure, comme celle-ci.',
    summary:
      'Une seule page, au design sur mesure, qui présente une activité et donne envie de prendre contact.',
    includes: [
      'Design sur mesure',
      'Adapté au mobile',
      'Formulaire de contact',
      'Mise en ligne',
    ],
    delay: 'Environ 2 jours',
    agency: '500 à 1 500 €',
  },
  {
    id: 'simple',
    price: 50,
    level: 'Site simple',
    name: '',
    url: '',
    short: 'Quelques pages pour présenter votre activité.',
    summary:
      'Quelques pages claires pour présenter votre activité, vos services et vos coordonnées.',
    includes: [
      'Plusieurs pages',
      'Vos textes et vos photos',
      'Référencement de base',
      'Formulaire de contact',
    ],
    delay: '4 à 6 jours',
    agency: '1 000 à 2 500 €',
  },
  {
    id: 'e-commerce',
    price: 100,
    level: 'E-commerce',
    name: '',
    url: '',
    short: 'Une boutique pour vendre vos produits en ligne.',
    summary:
      'Une boutique en ligne pour vendre vos produits : catalogue, panier et paiement sécurisé.',
    includes: [
      'Catalogue de produits',
      'Panier et paiement en ligne',
      'Suivi des commandes',
      'Adapté au mobile',
    ],
    delay: '1 à 2 semaines',
    agency: '2 000 à 5 000 €',
  },
  {
    id: 'elabore',
    price: 200,
    level: 'Site élaboré',
    name: '',
    url: '',
    short: 'Un site riche et animé, avec du contenu à jour.',
    summary:
      'Un site plus riche, avec des animations soignées et du contenu qui se met à jour.',
    includes: [
      'Animations travaillées',
      'Contenu dynamique (actualités, galerie…)',
      'Connexion à des services externes',
      'Optimisé pour la vitesse',
    ],
    delay: 'Environ 2 semaines',
    agency: '3 000 à 6 000 €',
  },
  {
    id: 'complexe',
    price: 400,
    level: 'Type SaaS',
    name: '',
    url: '',
    short: 'Une application en ligne type SaaS : comptes, données, administration.',
    summary:
      'Une application web type SaaS, comme un logiciel en ligne : comptes, base de données, administration, données en temps réel.',
    includes: [
      'Comptes utilisateurs',
      'Base de données',
      'Espace d’administration',
      'Fonctionnalités sur mesure',
    ],
    delay: '4 à 6 semaines',
    agency: '8 000 € et plus',
  },
];

export const tierLabel = (tier: ShowcaseTier) =>
  `${tier.level} (environ ${tier.price} €)`;

// Événement envoyé par la vitrine pour présélectionner un niveau dans le formulaire
export const SELECT_TIER_EVENT = 'showcase:select-tier';

// Présélectionne un niveau dans le formulaire et y emmène le visiteur
export const chooseTier = (tier: ShowcaseTier) => {
  window.dispatchEvent(
    new CustomEvent(SELECT_TIER_EVENT, { detail: tier.id })
  );
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};
