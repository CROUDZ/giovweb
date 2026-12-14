// Ce que Giovanni réalise. Affiché sur la page « Prix » (src/sections/Services.tsx)
// et repris dans la version Markdown du site (src/lib/markdown.ts).

export type Service = {
  title: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: 'Site vitrine',
    description:
      'Un site clair et rapide pour présenter votre activité et être trouvé sur Google. Pensé d’abord pour le mobile, facile à faire évoluer.',
    includes: [
      'Design sur mesure',
      'Formulaire de contact',
      'Référencement technique',
      'Nom de domaine, e-mail pro et fiche Google',
    ],
  },
  {
    title: 'Boutique en ligne',
    description:
      'Vendre vos produits sur internet : un catalogue clair, un panier, le paiement en ligne et le suivi des commandes.',
    includes: [
      'Catalogue produits',
      'Paiement en ligne',
      'Gestion des commandes',
      'Version multilingue en option',
    ],
  },
  {
    title: 'Application web',
    description:
      'Un outil complet, de la base de données à l’interface : espace client, tableau de bord, réservation en ligne, back-office.',
    includes: [
      'Comptes et connexion',
      'Base de données PostgreSQL',
      'API sur mesure',
      'Interface d’administration',
    ],
  },
  {
    title: 'Intégration d’IA',
    description:
      'Ajouter de l’intelligence artificielle là où elle sert vraiment : assistant conversationnel, génération de contenu, transcription, analyse de documents.',
    includes: [
      'Choix du modèle adapté',
      'Connexion à vos données',
      'Maîtrise des coûts d’usage',
    ],
  },
  {
    title: 'Refonte et optimisation',
    description:
      'Votre site est lent, daté ou difficile à modifier ? Je le reprends, je le rends plus rapide et je le remets à niveau.',
    includes: [
      'Audit de performance',
      'Accessibilité',
      'Migration vers Next.js',
      'Maintenance',
    ],
  },
];
