import Link from 'next/link';
import { Text } from '@/components/Todo';
import { CONTACT_HREF } from '@/lib/navigation';
import { todo } from '@/lib/todo';

const tools = [
  { label: 'Interface', items: 'React, Next.js, TypeScript, Tailwind CSS' },
  { label: 'Serveur', items: 'Node.js, NestJS, Express, Prisma' },
  { label: 'Données', items: 'PostgreSQL, MySQL, MongoDB, SQLite' },
  { label: 'IA intégrée', items: 'OpenAI, Claude, Groq, Whisper, ElevenLabs' },
  { label: 'IA pour coder', items: 'Claude Code, GitHub Copilot' },
  { label: 'Mise en ligne', items: 'Vercel, Netlify, serveurs Linux, GitHub' },
];

const fundamentals = [
  {
    title: 'MP2I au lycée Pierre-de-Fermat',
    body: 'Classe préparatoire mathématiques, physique, ingénierie et informatique, à Toulouse. L’informatique y est enseignée par la théorie : algorithmique, preuves, complexité.',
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

const About = () => (
  <section
    id="parcours"
    className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20"
    aria-labelledby="parcours-title"
  >
    <div>
      <h2
        id="parcours-title"
        className="heading text-[clamp(2.25rem,5vw,3.75rem)]"
      >
        Parcours et fondamentaux
      </h2>

      <div className="mt-8 space-y-5 max-w-[60ch] leading-relaxed">
        <p>
          J’ai commencé à coder à 14&nbsp;ans pour une raison simple&nbsp;: je
          voulais une application pour gérer une économie sur un serveur
          communautaire, et aucune n’existait gratuitement. Alors je l’ai écrite
          moi-même. Depuis, chaque projet m’a donné l’idée du suivant, et dès
          qu’une tâche se répète, je l’automatise.
        </p>
        <p>
          J’ai aujourd’hui 18&nbsp;ans et je suis étudiant en MP2I au lycée
          Pierre-de-Fermat. J’ai créé ma micro-entreprise à 17&nbsp;ans pour
          travailler sur de vrais projets, et je veux en faire mon métier à
          plein temps.
        </p>
        <p>
          Je travaille avec l’IA et je ne m’en cache pas. Elle écrit une grande
          partie du code&nbsp;; je décide de ce qu’il faut construire, je relis
          ce qu’elle propose et je teste tout avant de livrer. Je travaille
          aussi au quotidien sous Linux et je configure moi-même les serveurs
          qui hébergent mes projets.{' '}
          <Link
            href="/comment-je-travaille"
            className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
          >
            Ma méthode en détail
          </Link>
        </p>
        <p>
          Je lance mon activité de freelance&nbsp;: les premiers projets
          bénéficient de tarifs préférentiels.
        </p>
      </div>

      <h3 className="heading text-2xl mt-10 md:mt-14">Mes fondamentaux</h3>
      <ul className="mt-6 space-y-6 max-w-[60ch]">
        {fundamentals.map((item) => (
          <li key={item.title} className="border-l-2 border-violette pl-5">
            <p className="font-semibold">{item.title}</p>
            <p className="mt-1 text-base leading-relaxed text-muted">
              {item.body}
            </p>
          </li>
        ))}
        <li className="border-l-2 border-violette pl-5">
          <p className="font-semibold">Un projet codé sans IA, à montrer</p>
          <Text className="mt-2">
            {todo(
              'publier un exercice ou un petit projet en C ou en OCaml écrit sans IA (par exemple un TP de prépa), et mettre son lien ici.'
            )}
          </Text>
        </li>
      </ul>

      <p className="mt-10">
        <Link
          href={CONTACT_HREF}
          className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
        >
          Me parler de votre projet
        </Link>
      </p>
    </div>

    <div>
      <figure className="rounded-2xl bg-violette text-paper p-6 sm:p-8">
        <p
          className="text-brique text-xl tracking-[0.2em]"
          aria-label="Note de 5 sur 5"
        >
          ★★★★★
        </p>
        <blockquote className="mt-4 text-lg leading-relaxed">
          <p>
            «&nbsp;Le site est parfait et correspond à mes attentes, le design
            est beau et travaillé, avec en prime des animations qui rendent le
            tout plus esthétique&nbsp;! […] Je donne la note de 5&nbsp;étoiles
            pour le rapport qualité-prix et je recommande vivement ce
            service&nbsp;!&nbsp;»
          </p>
        </blockquote>
        <figcaption className="mt-5 text-base text-paper/85">
          <a
            href="https://www.youtube.com/@Este_17000"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-paper underline underline-offset-4 hover:text-brique"
          >
            Este_Ytb<span className="sr-only"> (nouvel onglet)</span>
          </a>
          , créateur de contenu, août 2025
        </figcaption>
      </figure>

      <h3 className="heading text-2xl mt-10 md:mt-14">Mes outils</h3>
      <dl className="mt-6">
        {tools.map((tool) => (
          <div
            key={tool.label}
            className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t border-line py-4 text-base"
          >
            <dt className="font-semibold text-violette">{tool.label}</dt>
            <dd>{tool.items}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
