// Parcours et outils de Giovanni. Affichés sur la page « Parcours »
// (src/sections/About.tsx) et repris dans la version Markdown du site
// (src/lib/markdown.ts).

export const tools = [
  { label: 'Interface', items: 'React, Next.js, TypeScript, Tailwind CSS' },
  { label: 'Serveur', items: 'Node.js, NestJS, Express, Prisma' },
  { label: 'Données', items: 'PostgreSQL, MySQL, MongoDB, SQLite' },
  { label: 'IA intégrée', items: 'OpenAI, Claude, Groq, Whisper, ElevenLabs' },
  { label: 'IA pour coder', items: 'Claude Code, GitHub Copilot' },
  { label: 'Mise en ligne', items: 'Vercel, Netlify, serveurs Linux, GitHub' },
];

export const fundamentals = [
  {
    title: 'MP2I au lycée Pierre-de-Fermat',
    body: 'Classe préparatoire mathématiques, physique, ingénierie et informatique, à Toulouse. L’informatique y est enseignée par la théorie : algorithmique, preuves, complexité.',
  },
  {
    title: 'Ce que j’apprends en ce moment',
    body: 'Le C et OCaml, avec beaucoup de théorie proche de la machine. C’est ce qui me permet de comprendre ce que l’IA écrit, au lieu de lui faire confiance les yeux fermés.',
  },
  {
    title: 'Des débuts sans IA',
    body: 'Mes tout premiers projets, quand j’ai commencé à coder, ont été écrits sans IA. Ils ne sont pas publiables en l’état.',
  },
];

// Le récit du parcours, en texte simple (la page le met en forme avec des
// liens ; la version Markdown reprend ces paragraphes tels quels)
export const story = [
  'J’ai commencé à coder à 14 ans pour une raison simple : je voulais une application pour gérer une économie sur un serveur communautaire, et aucune n’existait gratuitement. Alors je l’ai écrite moi-même. Depuis, chaque projet m’a donné l’idée du suivant, et dès qu’une tâche se répète, je l’automatise.',
  'J’ai aujourd’hui 18 ans et je suis étudiant en MP2I au lycée Pierre-de-Fermat. J’ai créé ma micro-entreprise à 17 ans pour travailler sur de vrais projets, et je veux en faire mon métier à plein temps.',
  'Je travaille avec l’IA et je ne m’en cache pas. Elle écrit une grande partie du code ; je décide de ce qu’il faut construire, je relis ce qu’elle propose et je teste tout avant de livrer. Je travaille aussi au quotidien sous Linux et je configure moi-même les serveurs qui hébergent mes projets.',
  'Je lance mon activité de freelance : les premiers projets bénéficient de tarifs préférentiels.',
];
