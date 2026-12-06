// Preuves affichées sur la page « Comment je travaille ».
// Uniquement des chiffres mesurés : mettre à jour après chaque mesure.

export type LighthouseScores = {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
};

// Mesures du 5 décembre 2026 sur https://www.giovweb.fr/, Lighthouse 12.8.2
// (Chrome 139, sans extension), médiane de trois passes par appareil.
// Le 92 en SEO venait d'un seul point : le validateur de Lighthouse comptait la
// directive « Content-Signal » du robots.txt comme une erreur. Le signal est
// depuis servi dans l'en-tête HTTP (voir src/lib/content-signal.ts) et le score
// mesuré en local est de 100 : à remesurer en ligne au prochain déploiement.
export const lighthouse: {
  measuredOn: string;
  conditions: string;
  mobile: LighthouseScores;
  desktop: LighthouseScores;
} | null = {
  measuredOn: '5 décembre 2026',
  conditions:
    'Lighthouse 12.8.2 sur la version en ligne, médiane de trois mesures. Mobile : réseau 4G bridé et processeur ralenti quatre fois, comme sur un téléphone d’entrée de gamme.',
  mobile: { performance: 95, accessibility: 100, bestPractices: 100, seo: 92 },
  desktop: {
    performance: 100,
    accessibility: 100,
    bestPractices: 100,
    seo: 92,
  },
};

// Dépôts publics où l'on peut lire du code de Giovanni
export const publicRepos = [
  {
    name: 'Ce site, avec sa CI et ses tests',
    url: 'https://github.com/CROUDZ/giovweb',
  },
  {
    name: 'Révisions du BNSSA',
    url: 'https://github.com/CROUDZ/BNSSA',
  },
  {
    name: 'Bot Discord de NeuralMint',
    url: 'https://github.com/CROUDZ/Neuralmint-discord-bot',
  },
  {
    name: 'Extension Chrome de NeuralMint',
    url: 'https://github.com/CROUDZ/Neuralmint-extention-chrome',
  },
];

// Le modèle utilisé pour écrire le code. Chiffres publiés par Anthropic
// (annonce et system card du 22 septembre 2026), relevés le 22 novembre 2026.
// Les comparaisons avec des humains viennent de METR (rapport du
// 20 novembre 2026), qui nomme explicitement Opus 5.5.
export const modelSources = {
  announcement: {
    label: 'Anthropic, « Introducing Claude Opus 5.5 »',
    url: 'https://www.anthropic.com/claude-opus-5-5',
    date: '22 septembre 2026',
  },
  systemCard: {
    label: 'Anthropic, System Card: Claude Opus 5.5, section 8',
    url: 'https://www-cdn.anthropic.com/fc1b44717c85dc068bc6ba5024219938094694bd/Claude%20Opus%205.5%20System%20Card.pdf',
    date: '22 septembre 2026',
  },
  metr: {
    label:
      'METR, « AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure »',
    url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
    date: '20 novembre 2026',
  },
  metrHumans: {
    label: 'METR, « Task-Completion Time Horizons », profil des humains',
    url: 'https://metr.org/time-horizons/',
    date: 'mis à jour le 8 septembre 2026',
  },
  sweBenchPro: {
    label:
      'Deng et al., « SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks? », arXiv:2509.16941',
    url: 'https://arxiv.org/abs/2509.16941',
    date: '21 septembre 2025',
  },
} as const;

export type ModelBenchmark = {
  name: string;
  score: string;
  what: string;
  note: string;
};

export const modelBenchmarks: ModelBenchmark[] = [
  {
    name: 'SWE-bench Pro',
    score: '89,9 %',
    what: 'Corriger de vrais tickets dans des logiciels open source activement maintenus. D’après les auteurs du test, une tâche peut demander des heures, voire des jours, à un développeur professionnel.',
    note: 'Moyenne sur cinq essais, effort maximal.',
  },
  {
    name: 'SWE-bench Multilingual',
    score: '93,9 %',
    what: '300 problèmes répartis sur neuf langages de programmation.',
    note: 'Moyenne sur cinq essais.',
  },
  {
    name: 'SWE-bench Multimodal',
    score: '61,4 %',
    what: 'Des tickets accompagnés de captures d’écran et de maquettes, comme pour un travail d’interface.',
    note: 'Moyenne sur cinq essais.',
  },
  {
    name: 'Terminal-Bench 4.0',
    score: '66,4 %',
    what: '66 tâches réelles en ligne de commande, dans des conteneurs, mesurées avec Claude Code.',
    note: 'Meilleur score publié à cette date. Marge d’erreur de ±2,6 points.',
  },
  {
    name: 'DeepSWE v1.1',
    score: '74,2 %',
    what: '113 tâches de développement longues, écrites spécialement pour ne pas figurer dans les données d’entraînement.',
    note: 'Moyenne sur cinq essais.',
  },
  {
    name: 'CursorBench 4.0',
    score: '57,8 %',
    what: 'Des tâches ambiguës, sur plusieurs fichiers, tirées de vraies sessions de l’éditeur Cursor.',
    note: 'Mesuré par Cursor, effort maximal : meilleur score de son classement public.',
  },
  {
    name: 'FrontierCode v1.1',
    score: '54,6 %',
    what: '150 tâches tirées de vraies pull requests, écrites par les mainteneurs des projets et notées sur les tests et sur la qualité du code : un patch hors sujet est pénalisé.',
    note: 'Mesuré par Cognition avec Claude Code, premier du classement à cette date.',
  },
];

// L'IA face à des humains, mesuré par METR sur les mêmes tâches
export const modelVsHumans = [
  {
    value: '97,5 %',
    lead: 'des programmeurs humains font moins bien que lui',
    label:
      'Sur 15 concours de programmation (Al Zimmermann’s Programming Contests), entre 97 et 413 participants humains chacun. Les humains avaient trois mois, l’IA 48 heures.',
    caveat:
      'Classement médian d’Opus 5.5 sur les 15 concours, d’après les données publiées par METR. Le meilleur humain reste devant lui dans 14 concours sur 15.',
  },
  {
    value: '77 %',
    lead: 'de programmes réécrits avec succès',
    label:
      'Des programmes de taille moyenne à grande, qu’un expert humain mettrait des semaines à des mois à écrire seul.',
    caveat:
      'Test MirrorCode : le programme doit passer toute sa suite de tests.',
  },
  {
    value: '39 heures',
    lead: 'de travail d’expert, réussies une fois sur deux',
    label:
      'Pour une tâche qui prend 39 heures à un professionnel qualifié, Opus 5.5 a une chance sur deux de la réussir.',
    caveat:
      'Estimation très incertaine : la fourchette va de 12 à 1 253 heures.',
  },
] as const;

// Qui sont les humains comparés
export const humanBaseline = [
  'Des professionnels du développement, du machine learning ou de la cybersécurité, avec environ 5 ans d’expérience en moyenne.',
  'Des diplômés de filières scientifiques, en majorité passés par l’une des 100 meilleures universités du monde.',
  'Une épreuve de qualification à réussir avant de participer.',
  'Pour les tâches les plus dures, des spécialistes payés 200 à 350 $ de l’heure, dont un ancien International Grandmaster de Codeforces, un des plus hauts rangs en programmation compétitive.',
] as const;

// Les mêmes chiffres, dits pour quelqu'un qui ne connaît pas l'IA
export const modelHighlights = [
  {
    value: '9 sur 10',
    label:
      'Des corrections qui peuvent prendre des heures, voire des jours, à un développeur professionnel : il en réussit 9 sur 10.',
    detail: 'SWE-bench Pro : 89,9 %',
  },
  {
    value: '18 heures',
    label:
      'Chez Clio, un éditeur de logiciels, il a travaillé plus de 18 heures d’affilée, une nuit entière, sur six dépôts de code à la fois.',
    detail: 'Témoignage d’un développeur de Clio',
  },
  {
    value: '72 sur 100',
    label:
      'Chez Deloitte, en relecture de code, il repère 72 bugs connus sur 100, même avec le réglage le plus économe.',
    detail: 'Témoignage du directeur informatique de Deloitte Consulting',
  },
  {
    value: '9 langages',
    label:
      'Le même niveau quel que soit le langage du projet : 94 % des problèmes résolus, sur neuf langages de programmation.',
    detail: 'SWE-bench Multilingual : 93,9 %',
  },
] as const;
