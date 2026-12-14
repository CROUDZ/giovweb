import { todo } from '@/lib/todo';

// Études de cas. Pour ajouter un projet : copier un bloc, changer le slug,
// remplir chaque champ avec des faits vérifiables (historique Git, site en
// ligne, documents du projet). Ce qui n'est pas connu passe par todo(…).
//
// Sources des faits ci-dessous (vérifiées le 19 novembre 2026) :
// - CNVL : dépôt CROUDZ/piscine (routes, tests, SECURITE.md, design/notes.md)
// - NeuralMint : dépôt CROUDZ/neuralmint (CLAUDE.md, package.json)
// - Atelier Ingrid : dépôt CROUDZ/atelier-ingrid (routes, package.json)
// - BNSSA : dépôt public CROUDZ/BNSSA et le site bnssa.vercel.app

export type ProjectStatus = 'en-ligne' | 'privé' | 'arrêté';

export type ProjectLink = {
  label: string;
  // Vide tant que le lien n'existe pas : un TODO est affiché à la place
  url: string;
};

export type Project = {
  slug: string;
  name: string;
  // Niveau de prix correspondant dans la vitrine (src/lib/showcase.ts)
  tierId: string;
  kind: string;
  tagline: string;
  status: ProjectStatus;
  statusNote: string;
  links: ProjectLink[];
  // Période de développement, d'après l'historique Git
  period: string;
  context: string[];
  needs: string[];
  constraints: string[];
  stack: string[];
  decisions: { title: string; body: string }[];
  results: string[];
  transparency: { summary: string; assisted: string[] };
  // Film de présentation, proposé en complément de l'étude de cas. `base` est
  // le préfixe des fichiers dans /public/videos : <base>-720p.mp4,
  // <base>-1080p.mp4, <base>-1080p.webm et <base>-poster.webp. Le cadrage dit
  // comment le film est posé dans la page ; par défaut il est en portrait
  video?: {
    base: string;
    duration: string;
    cadrage?: 'portrait' | 'paysage';
  };
};

export const projects: Project[] = [
  {
    slug: 'cnvl',
    name: 'Application du club de natation CNVL',
    tierId: 'elabore',
    kind: 'Application web privée',
    tagline:
      'L’outil de suivi des nageurs d’un club : appel, présences, performances, trophées et numéros d’urgence, avec une sécurité pensée pour des données de mineurs.',
    status: 'privé',
    statusNote:
      'En service sur jnc.cnvl.fr, réservé aux membres du club. Une copie de démonstration, sans données réelles, permet de la visiter.',
    links: [{ label: 'Voir la démo', url: '' }],
    period: 'De septembre à novembre 2026 (223 commits)',
    context: [
      'Le CNVL est un club de natation. Ses encadrants, ses nageurs et leurs parents avaient besoin d’un outil commun pour suivre les entraînements et les compétitions.',
      'Tout a commencé par un refus. J’avais d’abord proposé au club de refaire son site, mais il a préféré rester sur WordPress.',
      'Sept mois plus tard, un entraîneur qui avait soutenu ma proposition, et qui a été mon propre entraîneur pendant des années, m’a recontacté. Il voulait une application pour aider le club à mieux s’organiser, et apporter du neuf pour rendre la vie du club plus simple et plus agréable.',
    ],
    needs: [
      'Faire l’appel au bord du bassin, noter les absences et leurs motifs.',
      'Planifier les séances régulières et les événements, avec inscriptions.',
      'Suivre les performances, les records du club et une salle des trophées.',
      'Donner aux encadrants les numéros d’urgence des parents, et à personne d’autre.',
      'Partager des photos de séances et de compétitions entre membres.',
    ],
    constraints: [
      'Des données personnelles de nageurs souvent mineurs : chaque accès doit être justifié.',
      'Quatre rôles (administrateur, encadrant, parent, nageur), et des droits d’encadrant à cocher un par un.',
      'Des utilisateurs non techniciens, souvent sur téléphone.',
      'Un club associatif : les données doivent être hébergées en Europe quand c’est possible, et sauvegardées.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Auth.js (connexion Google)',
      'WebAuthn et TOTP',
      'Cloudflare R2',
      'Upstash Redis',
      'Vercel (région Paris)',
      'Zod',
      'Vitest',
    ],
    decisions: [
      {
        title: 'Les droits vérifiés sur le serveur, à chaque action',
        body: 'Masquer un bouton ne protège rien. Chaque page et chaque action relit en base le compte, son rôle et ses droits. Les contrôles sont regroupés dans quelques fichiers, pour qu’une erreur ne se répète pas partout.',
      },
      {
        title: 'Une application fermée',
        body: 'On ne s’inscrit pas : seules les adresses invitées par un administrateur peuvent se connecter, avec Google. Une double authentification propre au site (application ou clé de sécurité) est proposée en plus.',
      },
      {
        title: 'Les données sensibles chiffrées par l’application',
        body: 'Les numéros d’urgence et les sauvegardes quotidiennes sont chiffrés (AES-256-GCM) avant d’être stockés, avec une clé rangée à part. Chaque consultation d’un numéro est notée dans un journal.',
      },
      {
        title: 'Un hébergement à Paris',
        body: 'Le site et la base de données tournent dans la région Paris de Vercel. Des tâches automatiques s’exécutent chaque nuit : sauvegarde, données de la fédération, compétitions et catégories d’âge.',
      },
    ],
    results: [
      'L’application est en service sur jnc.cnvl.fr.',
      '15 fichiers de tests automatiques couvrent ce qui protège les données : permissions, chiffrement des sauvegardes, double authentification, contrôle d’origine des requêtes.',
      'Un état des lieux de la sécurité est tenu à jour pour le bureau du club, avec chaque faille trouvée, sa conséquence et sa correction.',
      todo(
        'combien de membres l’utilisent ? Un retour du club à citer, avec son accord ?'
      ),
    ],
    transparency: {
      summary: 'Conçue, testée et mise en ligne par moi, accélérée par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot.',
        'Tests : une partie des tests côté serveur et les tests de sécurité.',
        'État des lieux de la sécurité : rédigé avec l’aide de l’IA.',
        'En pratique, l’IA m’a assisté sur presque toutes les étapes du projet.',
      ],
    },
    video: {
      base: '/videos/cnvl',
      duration: '30 secondes',
      cadrage: 'paysage',
    },
  },
  {
    slug: 'neuralmint',
    name: 'NeuralMint',
    tierId: 'complexe',
    kind: 'Plateforme SaaS',
    tagline:
      'Une plateforme Web3 qui générait par IA des smart contracts, des bots de trading et des campagnes d’airdrop, à déployer directement depuis le navigateur.',
    status: 'arrêté',
    statusNote:
      'Le projet n’a pas trouvé son public : il est arrêté et le site n’est plus en ligne. Je le montre comme exemple de projet de type SaaS.',
    links: [
      {
        label: 'Code du bot Discord',
        url: 'https://github.com/CROUDZ/Neuralmint-discord-bot',
      },
      {
        label: 'Code du bot Telegram',
        url: 'https://github.com/CROUDZ/Neuralmint-telegram-bot',
      },
      {
        label: 'Code de l’extension Chrome',
        url: 'https://github.com/CROUDZ/Neuralmint-extention-chrome',
      },
    ],
    period: 'De février à août 2026 (230 commits)',
    context: [
      'Mon projet personnel le plus ambitieux, et celui dont je suis le plus fier techniquement, même s’il n’a jamais décollé.',
      'L’idée est venue de mon intérêt pour le Web3. En explorant cet univers, j’ai été surpris d’y trouver si peu d’outils qui utilisaient l’IA. NeuralMint est né de ce constat.',
      'Le projet s’est arrêté sur un obstacle que je n’avais pas anticipé : la confiance. Les arnaques sont nombreuses dans le Web3, et ses utilisateurs se méfient de tout projet qui n’est pas déjà établi. Pour un nouveau venu, il était extrêmement difficile de se faire une place.',
    ],
    needs: [
      'Générer par IA des smart contracts de jeton (ERC-20, SPL, TRC-20, Sui), les compiler et les déployer depuis le navigateur.',
      'Générer et simuler des bots de trading.',
      'Créer et distribuer des campagnes d’airdrop.',
      'Analyser la sécurité de contrats et repérer les arnaques.',
      'Payer en cryptomonnaie ou par carte, avec un solde interne.',
    ],
    constraints: [
      'Plusieurs blockchains, chacune avec ses outils (EVM, Solana, TRON, Sui).',
      'Du code généré par IA destiné à manipuler de l’argent : il doit être vérifié avant d’être proposé.',
      'Des fournisseurs d’IA qui peuvent tomber en panne ou atteindre leurs quotas.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'next-intl',
      'Wagmi et Viem',
      'Solana web3.js',
      'TronWeb',
      'Solidity et OpenZeppelin',
      'PostgreSQL',
      'Redis (Valkey)',
      'Stripe et NOWPayments',
    ],
    decisions: [
      {
        title: 'Une chaîne de fournisseurs d’IA avec repli',
        body: 'Anthropic, OpenAI, Gemini, Grok et DeepSeek sont essayés tour à tour : si l’un ne répond pas, le suivant prend le relais.',
      },
      {
        title: 'Des contrats audités par des outils dédiés',
        body: 'Les contrats Solidity passent par Slither et Mythril, deux analyseurs de sécurité reconnus, en plus d’une analyse par IA. Les rapports sont générés en PDF.',
      },
      {
        title: 'Un fichier de contexte pour piloter l’IA',
        body: 'Sur un projet de cette taille, l’IA perd vite le fil. Un fichier CLAUDE.md décrit la stack, la carte des dossiers, chaque route d’API et la base de données : l’IA repart toujours de la même référence.',
      },
      {
        title: 'Des tests sur les calculs qui comptent',
        body: 'Le scoring, le classement, les alertes, les simulations et la facturation ont leurs tests automatiques (node:test).',
      },
    ],
    results: [
      'Une plateforme complète : génération, compilation et déploiement de contrats, bots, airdrops, audits et paiements.',
      'Des bots Discord et Telegram et une extension Chrome, publiés sur GitHub.',
      'Le projet n’a pas trouvé d’utilisateurs et a été arrêté.',
    ],
    transparency: {
      summary: 'Conçu et relu par moi, accéléré par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot, guidés par le fichier CLAUDE.md.',
        'Les outils d’IA étaient alors moins avancés qu’aujourd’hui : j’ai écrit moi-même une part bien plus grande du code que sur mes projets récents.',
      ],
    },
  },
  {
    slug: 'atelier-ingrid',
    name: 'Atelier Ingrid',
    tierId: 'e-commerce',
    kind: 'Boutique en ligne',
    tagline:
      'Une boutique en ligne complète : catalogue, paiement, livraison, codes promo et un espace d’administration pour tout gérer.',
    status: 'en-ligne',
    statusNote:
      'En ligne. Une version de démonstration, sans aucune donnée réelle, permet d’en visiter la vitrine : la commande et l’administration y sont désactivées.',
    links: [
      { label: 'Voir le site', url: 'https://atelier-ingrid.fr/' },
      { label: 'Voir la démo', url: 'https://atelier.giovweb.fr' },
    ],
    period: 'De mai à octobre 2026',
    context: [
      'Ingrid est une proche qui fait de la couture et vend ses créations. Elle a toujours voulu se lancer, mais il lui manquait les outils pour le faire.',
      'Pendant plusieurs années, ses proches lui en ont offert pour l’aider à démarrer. De mon côté, j’ai choisi de lui offrir ce site.',
    ],
    needs: [
      'Présenter et vendre des produits, avec leurs photos.',
      'Payer par carte (Stripe) ou par PayPal.',
      'Préparer les expéditions (Boxtal) et gérer les retours.',
      'Codes promo, parrainage et avis clients.',
      'Un espace d’administration : produits, commandes, demandes, e-mails et statistiques.',
    ],
    constraints: [
      'Des paiements et des comptes clients : la sécurité n’est pas négociable.',
      'Ingrid n’est pas du tout à l’aise avec l’informatique : l’administration devait être la plus simple possible.',
      'Automatiser au maximum la gestion des produits, sans lui retirer la liberté qu’elle voulait garder sur sa boutique.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'Auth.js',
      'Stripe',
      'PayPal',
      'Boxtal',
      'Zod',
      'React Hook Form',
    ],
    decisions: [
      {
        title: 'Des comptes clients protégés',
        body: 'Connexion par mot de passe ou avec Google, et double authentification proposée aux clients.',
      },
      {
        title: 'Des formulaires validés des deux côtés',
        body: 'Les données saisies sont vérifiées dans le navigateur pour aider le client, puis de nouveau sur le serveur (Zod), seul endroit qui protège vraiment.',
      },
      {
        title: 'Des données clients chiffrées dans la base',
        body: 'Une commande contient des données sensibles : nom, adresse, téléphone, e-mail. Elles sont chiffrées (AES-256-GCM) avant d’être enregistrées, avec une clé qui reste sur le serveur. Même en cas de fuite de la base, elles restent illisibles.',
      },
    ],
    results: [
      todo('le résultat pour la cliente (ventes, temps gagné, retour).'),
    ],
    transparency: {
      summary: 'Conçue et relue par moi, accélérée par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot.',
        'Tests : une partie des tests côté serveur et les tests de sécurité.',
        'État des lieux de la sécurité : rédigé avec l’aide de l’IA.',
        'Sans IA : le branchement des services tiers (Stripe, PayPal, Boxtal), écrit entièrement par moi.',
      ],
    },
    video: {
      base: '/videos/atelier-ingrid',
      duration: '30 secondes',
      cadrage: 'paysage',
    },
  },
  {
    slug: 'bnssa',
    name: 'Révisions du BNSSA',
    tierId: 'simple',
    kind: 'Petit site',
    tagline:
      'Un site pour réviser le BNSSA avec les QCM officiels de la FNMNS : entraînement, mode examen et suivi de progression.',
    status: 'en-ligne',
    statusNote: 'En ligne et en accès libre.',
    links: [
      { label: 'Voir le site', url: 'https://bnssa.vercel.app' },
      { label: 'Voir le code', url: 'https://github.com/CROUDZ/BNSSA' },
    ],
    period: 'De mai à août 2026 (39 commits)',
    context: [
      'Le BNSSA, brevet national de sécurité et de sauvetage aquatique, permet de surveiller les baignades. Son examen comporte un QCM.',
      'Quand j’ai préparé le BNSSA, le site d’entraînement qu’on m’avait donné ne me convenait pas. J’ai donc créé le mien, d’abord pour mon propre usage.',
    ],
    needs: [
      'S’entraîner sur les questions officielles.',
      'Se mettre en condition avec un mode examen.',
      'Suivre sa progression d’une séance à l’autre, avec un compte.',
    ],
    constraints: [
      'Un usage surtout sur téléphone, entre deux entraînements.',
      'Les questions officielles n’existaient que dans un fichier extrait du site d’entraînement, dans un format inutilisable tel quel, et avec des questions en double, parfois difficiles à repérer.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'Auth.js',
      'Recharts',
      'Vercel',
    ],
    decisions: [
      {
        title: 'La progression enregistrée sur le serveur',
        body: 'Avec un compte, les réponses sont enregistrées en base : on retrouve sa progression sur n’importe quel appareil.',
      },
      {
        title: 'Un import des questions automatisé',
        body: 'Avec l’aide de l’IA, j’ai automatisé la conversion du fichier au format du site et la détection des doublons, même ceux qui ne différaient que par des espaces ou des majuscules. J’y ai gagné énormément de temps par rapport à un tri à la main.',
      },
    ],
    results: [
      'Le site est en ligne et son code est public sur GitHub.',
      'Au-delà de mon usage, il a aussi servi à d’autres nageurs, qui l’ont apprécié.',
    ],
    transparency: {
      summary: 'Conçu et relu par moi, accéléré par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot.',
        'Données : l’extraction des questions officielles et le repérage des doublons.',
        'Tests : une partie des tests côté serveur et la vérification de sécurité.',
      ],
    },
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const projectForTier = (tierId: string) =>
  projects.find((project) => project.tierId === tierId);

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  'en-ligne': 'En ligne',
  privé: 'Privé, démo disponible',
  arrêté: 'Arrêté',
};
