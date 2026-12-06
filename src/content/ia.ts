// Ce que Giovanni confie à l'IA, ce qu'il garde pour lui, et comment il
// traite les risques du code généré. Affiché sur la page « Comment je
// travaille » (src/app/comment-je-travaille/page.tsx) et repris dans la
// version Markdown du site (src/lib/markdown.ts).

export const delegated = [
  'L’écriture de la plus grande partie du code, à partir de mes demandes.',
];

export const doneWithAi = [
  'Explorer un sujet : l’IA défriche la documentation à ma place et me suggère des pistes que je n’aurais pas envisagées seul.',
  'Relire avec un second regard : après ma propre relecture, un modèle puissant briefé pour cette tâche repère ce qui m’a échappé.',
  'Chercher les failles : un autre prompt, dédié à la sécurité, passe le code au crible avant chaque mise en ligne.',
];

export const neverDelegated = [
  'La décision de ce qu’il faut construire, et dans quel ordre.',
  'Le choix de la technique, de l’hébergement et des services utilisés.',
  'La validation : rien n’est livré sans que je l’aie testé moi-même.',
  'La décision de mettre en ligne.',
  'La relation avec vous : les devis, les délais et les engagements, c’est moi.',
];

export const aiRisks = [
  {
    title: 'Des failles classiques',
    body: 'Un contrôle d’accès oublié, une donnée affichée sans être échappée, une clé d’API laissée dans le code : l’IA reproduit volontiers ces erreurs si personne ne vérifie.',
  },
  {
    title: 'Des dépendances douteuses',
    body: 'Une bibliothèque obsolète, vulnérable, voire inexistante, ajoutée parce qu’elle « avait l’air » de convenir.',
  },
  {
    title: 'Du code qui marche, mais que personne ne comprend',
    body: 'Le jour où il faut le corriger ou le faire évoluer, tout devient lent et risqué.',
  },
  {
    title: 'La dépendance à l’outil',
    body: 'Un développeur incapable de travailler sans son assistant, ou un site qui ne fonctionne plus quand un service d’IA tombe.',
  },
];

export const securityPractices = [
  {
    title: 'Relecture des points sensibles',
    body: 'Droits d’accès, données personnelles, paiements, formulaires : je relis ces parties avant de les accepter.',
  },
  {
    title: 'Un audit avant chaque mise en production',
    body: 'Je fais passer le projet par un audit centré sur les failles typiques du code généré par IA (injections, XSS, contrôle d’accès, secrets, dépendances), puis je vérifie chaque constat avant de le corriger.',
  },
  {
    title: 'La validation côté serveur',
    body: 'Le navigateur aide le visiteur, mais seul le serveur protège : chaque donnée reçue est revérifiée, chaque action contrôle les droits de celui qui la demande.',
  },
  {
    title: 'Aucun secret côté navigateur',
    body: 'Les clés d’API et les mots de passe restent dans des variables d’environnement du serveur, jamais dans le code envoyé au navigateur ni dans le dépôt Git.',
  },
];

export const securityTools = [
  {
    name: 'Tests automatiques de sécurité',
    where:
      'Vitest sur l’application du club (droits, chiffrement, double authentification, origine des requêtes) et sur ce site (validation, limites de débit, sessions).',
  },
  {
    name: 'npm audit et Dependabot',
    where:
      'Sur ce site : la CI refuse toute dépendance de production avec une alerte haute ou critique, et Dependabot propose les mises à jour chaque semaine.',
  },
  {
    name: 'Slither et Mythril',
    where:
      'Deux analyseurs de sécurité pour les smart contracts, utilisés sur NeuralMint.',
  },
  {
    name: 'En-têtes HTTP de sécurité',
    where:
      'Politique de sécurité du contenu (CSP), HSTS, protection contre l’affichage dans un cadre : en place sur l’application du club et sur ce site.',
  },
  {
    name: 'Protection des formulaires',
    where:
      'Validation serveur, limite de débit par adresse IP, Cloudflare Turnstile et champ piège contre les robots.',
  },
];

export const clubMeasures = [
  'Accès sur invitation uniquement, connexion avec Google, double authentification proposée (application ou clé de sécurité).',
  'Droits revérifiés en base de données à chaque page et à chaque action.',
  'Numéros d’urgence et sauvegardes chiffrés par l’application (AES-256-GCM), chaque consultation notée dans un journal.',
  'Politique de sécurité du contenu bloquante, HTTPS imposé, hébergement en région Paris.',
  'Un état des lieux daté, revérifié à chaque évolution, remis au bureau du club.',
];

// Ce qui permet de garder le contrôle sur une grosse application
export const complexProjectHabits = [
  {
    title: 'Un fichier de contexte.',
    body: 'Sur NeuralMint, un fichier CLAUDE.md décrit la stack, la carte des dossiers, chaque route d’API et la base de données. L’IA repart toujours de la même référence, et moi aussi.',
  },
  {
    title: 'Les règles sensibles au même endroit.',
    body: 'Sur l’application du club, tous les contrôles de droits passent par quelques fichiers. Une erreur ne se recopie pas dans chaque page.',
  },
  {
    title: 'Des notes de travail écrites.',
    body: 'Diagnostic d’un bug, essais successifs, ce qu’il faut retenir pour la suite : je garde une trace dans le dépôt, pour ne pas refaire deux fois la même erreur.',
  },
  {
    title: 'Des tests sur ce qui compte.',
    body: 'Droits d’accès, chiffrement, calculs, facturation : ce qui ne doit jamais casser est vérifié automatiquement à chaque modification.',
  },
];

export const withoutAi = [
  {
    title: 'Pour vous',
    body: 'Le site livré est du code standard (Next.js, TypeScript) qui fonctionne sans aucun outil d’IA. Vous avez accès au code source sur simple demande, et un autre développeur peut le reprendre.',
  },
  {
    title: 'Pour les fonctions d’IA',
    body: 'Quand un site intègre de l’IA, il ne dépend pas d’un seul fournisseur. L’assistant de ce site, par exemple, passe automatiquement au service suivant si l’un d’eux ne répond plus.',
  },
  {
    title: 'Pour moi',
    body: 'En MP2I, j’apprends le C et OCaml, avec beaucoup de théorie proche de la machine. Ces bases me permettent de comprendre le code que l’IA écrit, et de le corriger.',
  },
];

// Le cas où le client demande un projet écrit sans IA : c'est accepté, mais
// le devis en tient compte.
export const withoutAiOnRequest = [
  'Vous pouvez aussi me demander de ne pas utiliser d’IA du tout sur votre projet. C’est votre décision, je la respecte sans discuter et je m’y tiens : le code est alors écrit entièrement à la main.',
  'Dites-le simplement avant le devis. Sans l’IA pour écrire le code, j’avance beaucoup moins vite dans une journée de travail : le prix est plus élevé et le délai plus long, proportionnellement au temps que ça me demande. Si vous hésitez, je vous chiffre les deux versions et vous choisissez en connaissance de cause.',
];
