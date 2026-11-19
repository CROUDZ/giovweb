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
  roles: { me: string[]; ai: string[] };
  problem: { title: string; body: string[] };
  results: string[];
  transparency: { summary: string; assisted: string[] };
};

// Répartition des rôles commune à tous les projets, d'après la façon de
// travailler de Giovanni ; chaque projet peut la préciser.
const MY_ROLE = [
  'Je définis ce qu’il faut construire et dans quel ordre.',
  'Je choisis la stack, l’hébergement et les services utilisés.',
  'Je relis ce que l’IA produit avant de l’accepter.',
  'Je teste moi-même chaque fonctionnalité, dans le vrai site.',
  'Je décide de la mise en production.',
];

const AI_ROLE = [
  'Claude Code et GitHub Copilot écrivent la plus grande partie du code, à partir de mes demandes.',
];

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
      todo(
        'comment le projet a commencé (qui t’a contacté, ce que le club utilisait avant).'
      ),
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
    roles: {
      me: [
        ...MY_ROLE,
        'J’ai tenu pour le bureau du club un état des lieux de la sécurité, daté et revérifié.',
      ],
      ai: [
        ...AI_ROLE,
        todo(
          'ce que l’IA a fait d’autre sur ce projet (tests, audit, textes, maquettes ?).'
        ),
      ],
    },
    problem: {
      title: 'Les médailles en 3D qui disparaissaient toutes seules',
      body: [
        'La salle des trophées affichait les médailles en 3D au chargement, puis repassait en simple dessin au bout de quelques secondes, sans erreur visible.',
        'La cause : un composant chargé de mesurer la fluidité comptait chaque hausse et chaque baisse comme un changement. Comme la page ne dessine que lorsque c’est nécessaire, la mesure n’avait pas de sens, et le composant finissait toujours par basculer vers la version de secours.',
        'La correction retenue : ne jamais déclencher un repli définitif sur cette mesure, et seulement réduire la qualité de l’image quand la machine peine.',
        todo(
          'ce bug venait-il d’un code proposé par l’IA ? Si oui, comment l’as-tu repéré ?'
        ),
      ],
    },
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
        todo(
          'préciser les autres parties assistées (tests, état des lieux de sécurité, maquettes).'
        ),
      ],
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
      todo('d’où est venue l’idée, et pourquoi le projet s’est arrêté.'),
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
    roles: {
      me: MY_ROLE,
      ai: [
        ...AI_ROLE,
        'Dans le produit lui-même, l’IA générait le code proposé aux utilisateurs.',
      ],
    },
    problem: {
      title: todo('un problème rencontré sur NeuralMint'),
      body: [
        todo(
          'raconte un bug ou une erreur de l’IA que tu as repérée et corrigée sur NeuralMint (ce qui s’est passé, comment tu l’as vu, ce que tu as changé).'
        ),
      ],
    },
    results: [
      'Une plateforme complète : génération, compilation et déploiement de contrats, bots, airdrops, audits et paiements.',
      'Des bots Discord et Telegram et une extension Chrome, publiés sur GitHub.',
      'Le projet n’a pas trouvé d’utilisateurs et a été arrêté.',
    ],
    transparency: {
      summary: 'Conçu et relu par moi, accéléré par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot, guidés par le fichier CLAUDE.md.',
        todo('préciser les autres parties assistées.'),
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
      'En ligne. Une version de démonstration permet de tester la boutique sans rien acheter.',
    links: [
      { label: 'Voir le site', url: '' },
      { label: 'Voir la démo', url: '' },
    ],
    period: 'De mai à octobre 2026',
    context: [
      todo('qui est Ingrid, ce qu’elle vend, et comment le projet a commencé.'),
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
      todo(
        'les autres contraintes du projet (délai, budget, contenus fournis).'
      ),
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
        title: todo('un choix technique propre à ce projet, et pourquoi'),
        body: '',
      },
    ],
    roles: { me: MY_ROLE, ai: AI_ROLE },
    problem: {
      title: todo('un problème rencontré sur la boutique'),
      body: [
        todo(
          'ce qui s’est passé, comment tu l’as repéré, ce que tu as changé.'
        ),
      ],
    },
    results: [
      todo('le résultat pour la cliente (ventes, temps gagné, retour).'),
    ],
    transparency: {
      summary: 'Conçue et relue par moi, accélérée par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot.',
        todo('préciser les autres parties assistées.'),
      ],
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
      todo('pourquoi tu as créé ce site, et pour qui.'),
    ],
    needs: [
      'S’entraîner sur les questions officielles.',
      'Se mettre en condition avec un mode examen.',
      'Suivre sa progression d’une séance à l’autre, avec un compte.',
    ],
    constraints: [
      'Un usage surtout sur téléphone, entre deux entraînements.',
      todo('autres contraintes ?'),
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
    ],
    roles: { me: MY_ROLE, ai: AI_ROLE },
    problem: {
      title: todo('un problème rencontré sur ce site'),
      body: [
        todo(
          'ce qui s’est passé, comment tu l’as repéré, ce que tu as changé.'
        ),
      ],
    },
    results: [
      'Le site est en ligne et son code est public sur GitHub.',
      todo('combien de personnes l’utilisent, ou un retour d’utilisateur ?'),
    ],
    transparency: {
      summary: 'Conçu et relu par moi, accéléré par l’IA.',
      assisted: [
        'Écriture du code : Claude Code et GitHub Copilot.',
        todo('préciser les autres parties assistées.'),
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
