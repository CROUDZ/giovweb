// Vitrine des prix types. Chaque niveau est illustré par un projet réel :
// celui dont le `tierId` correspond dans src/content/projets.ts (nom, liens
// et étude de cas viennent de là).
// Les contenus « typiquement » et les délais sont indicatifs.

export type ShowcaseTier = {
  id: string;
  price: number;
  level: string;
  // Le site actuel : la carte affiche « Vous êtes dessus » au lieu d'un lien
  current?: boolean;
  // Une ligne pour la carte de la vitrine ; `summary` et `includes` sont
  // affichés dans la partie « En savoir plus »
  short: string;
  summary: string;
  includes: string[];
  delay: string;
};

export const tiers: ShowcaseTier[] = [
  {
    id: 'ce-site',
    price: 30,
    level: 'Une page',
    current: true,
    short: 'Une page sur mesure, comme l’accueil de ce site.',
    summary:
      'Une seule page, au design sur mesure, qui présente une activité et donne envie de prendre contact.',
    includes: [
      'Design sur mesure',
      'Adapté au mobile',
      'Formulaire de contact',
      'Mise en ligne',
    ],
    delay: 'Environ 2 jours',
  },
  {
    id: 'simple',
    price: 50,
    level: 'Site simple',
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
  },
  {
    id: 'e-commerce',
    price: 100,
    level: 'E-commerce',
    short: 'Une boutique pour vendre vos produits en ligne.',
    summary:
      'Une boutique en ligne pour vendre vos produits : catalogue, panier et paiement sécurisé.',
    includes: [
      'Catalogue de produits',
      'Panier et paiement en ligne',
      'Suivi des commandes',
      'Adapté au mobile',
    ],
    delay: '1 à 2 semaines',
  },
  {
    id: 'elabore',
    price: 200,
    level: 'Site élaboré',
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
  },
  {
    id: 'complexe',
    price: 400,
    level: 'Type SaaS',
    short:
      'Une application en ligne type SaaS : comptes, données, administration.',
    summary:
      'Une application web type SaaS, comme un logiciel en ligne : comptes, base de données, administration, données en temps réel.',
    includes: [
      'Comptes utilisateurs',
      'Base de données',
      'Espace d’administration',
      'Fonctionnalités sur mesure',
    ],
    delay: '4 à 6 semaines',
  },
];

// Phrase déposée dans le formulaire quand le visiteur choisit un niveau :
// il la voit, la complète ou l'efface
export const tierMessage = (tier: ShowcaseTier) =>
  `Je voudrais un site du niveau « ${tier.level} » (environ ${tier.price} €).`;

// Événement envoyé par la vitrine pour remplir le message du formulaire
export const SELECT_TIER_EVENT = 'showcase:select-tier';

// Lien vers le formulaire de l'accueil, niveau choisi : utilisé depuis les
// autres pages (le formulaire lit le paramètre `niveau`)
export const TIER_PARAM = 'niveau';
export const tierContactHref = (tier: ShowcaseTier) =>
  `/?${TIER_PARAM}=${tier.id}#contact`;

// Écrit le niveau dans le formulaire et y emmène le visiteur
// (sur l'accueil, où se trouve le formulaire)
export const chooseTier = (tier: ShowcaseTier) => {
  window.dispatchEvent(new CustomEvent(SELECT_TIER_EVENT, { detail: tier.id }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};
