import Link from 'next/link';
import PageShell, { PageIntro } from '@/components/PageShell';
import WorkflowDiagram from '@/components/WorkflowDiagram';
import OnThisPage from '@/components/OnThisPage';
import { Text } from '@/components/Todo';
import {
  lighthouse,
  modelBenchmarks,
  humanBaseline,
  modelHighlights,
  modelSources,
  modelVsHumans,
  publicRepos,
} from '@/content/preuves';
import { pageMetadata } from '@/lib/seo';
import { todo } from '@/lib/todo';

export const metadata = pageMetadata({
  title: 'Comment je travaille avec l’IA',
  description:
    'Ingénierie assistée par IA, pas vibe coding : ce que je confie à l’IA, ce que je ne délègue jamais, comment je relis, teste et sécurise chaque projet avant la mise en ligne.',
  path: '/comment-je-travaille',
});

const delegated = [
  'L’écriture de la plus grande partie du code, à partir de mes demandes.',
];

const doneWithAi = [
  'Explorer un sujet : l’IA défriche la documentation à ma place et me suggère des pistes que je n’aurais pas envisagées seul.',
  'Relire avec un second regard : après ma propre relecture, un modèle puissant briefé pour cette tâche repère ce qui m’a échappé.',
  'Chercher les failles : un autre prompt, dédié à la sécurité, passe le code au crible avant chaque mise en ligne.',
];

const neverDelegated = [
  'La décision de ce qu’il faut construire, et dans quel ordre.',
  'Le choix de la technique, de l’hébergement et des services utilisés.',
  'La validation : rien n’est livré sans que je l’aie testé moi-même.',
  'La décision de mettre en ligne.',
  'La relation avec vous : les devis, les délais et les engagements, c’est moi.',
];

const aiRisks = [
  {
    title: 'Des failles classiques',
    body: 'Un contrôle d’accès oublié, une donnée affichée sans être échappée, une clé d’API laissée dans le code : l’IA reproduit volontiers ces erreurs si personne ne vérifie.',
  },
  {
    title: 'Des dépendances douteuses',
    body: 'Une bibliothèque obsolète, vulnérable, voire inexistante, ajoutée parce qu’elle « avait l’air » de convenir.',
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

const securityPractices = [
  {
    title: 'Relecture des points sensibles',
    body: 'Droits d’accès, données personnelles, paiements, formulaires : je relis ces parties avant de les accepter.',
  },
  {
    title: 'Un audit avant chaque mise en production',
    body: 'Je fais passer le projet par un audit centré sur les failles typiques du code généré par IA (injections, XSS, contrôle d’accès, secrets, dépendances), puis je vérifie chaque constat avant de le corriger.',
  },
  {
    title: 'La validation côté serveur',
    body: 'Le navigateur aide le visiteur, mais seul le serveur protège : chaque donnée reçue est revérifiée, chaque action contrôle les droits de celui qui la demande.',
  },
  {
    title: 'Aucun secret côté navigateur',
    body: 'Les clés d’API et les mots de passe restent dans des variables d’environnement du serveur, jamais dans le code envoyé au navigateur ni dans le dépôt Git.',
  },
];

const securityTools = [
  {
    name: 'Tests automatiques de sécurité',
    where:
      'Vitest sur l’application du club (droits, chiffrement, double authentification, origine des requêtes) et sur ce site (validation, limites de débit, sessions).',
  },
  {
    name: 'npm audit et Dependabot',
    where:
      'Sur ce site : la CI refuse toute dépendance de production avec une alerte haute ou critique, et Dependabot propose les mises à jour chaque semaine.',
  },
  {
    name: 'Slither et Mythril',
    where:
      'Deux analyseurs de sécurité pour les smart contracts, utilisés sur NeuralMint.',
  },
  {
    name: 'En-têtes HTTP de sécurité',
    where:
      'Politique de sécurité du contenu (CSP), HSTS, protection contre l’affichage dans un cadre : en place sur l’application du club et sur ce site.',
  },
  {
    name: 'Protection des formulaires',
    where:
      'Validation serveur, limite de débit par adresse IP, Cloudflare Turnstile et champ piège contre les robots.',
  },
];

const clubMeasures = [
  'Accès sur invitation uniquement, connexion avec Google, double authentification proposée (application ou clé de sécurité).',
  'Droits revérifiés en base de données à chaque page et à chaque action.',
  'Numéros d’urgence et sauvegardes chiffrés par l’application (AES-256-GCM), chaque consultation notée dans un journal.',
  'Politique de sécurité du contenu bloquante, HTTPS imposé, hébergement en région Paris.',
  'Un état des lieux daté, revérifié à chaque évolution, remis au bureau du club.',
];

const SectionTitle = ({ id, children }: { id: string; children: string }) => (
  <h2
    id={id}
    className="heading text-[clamp(2rem,4.5vw,3.25rem)] max-w-[22ch] scroll-mt-36"
  >
    {children}
  </h2>
);

export default function CommentJeTravaille() {
  return (
    <PageShell ctaTitle={'On en parle\u00a0?'}>
      <PageIntro
        eyebrow="Comment je travaille"
        title={'Ingénierie assistée par IA, pas «\u00a0vibe coding\u00a0»'}
      >
        <p>
          J’écris mes sites avec l’IA, et je le dis. Mais elle ne décide de
          rien&nbsp;: je conçois, je choisis, je relis et je teste. Elle
          accélère l’exécution&nbsp;; la responsabilité du résultat reste la
          mienne.
        </p>
        <p className="text-base">
          Cette page explique concrètement ce que je lui confie, ce que je garde
          pour moi, et comment je traite les risques bien réels du code généré
          par IA.
        </p>
      </PageIntro>

      <OnThisPage
        items={[
          { id: 'workflow', label: 'Le workflow' },
          { id: 'delegation', label: 'Ce que je délègue' },
          { id: 'modele', label: 'Le modèle' },
          { id: 'projets-complexes', label: 'Projets complexes' },
          { id: 'securite', label: 'Sécurité' },
          { id: 'qualite', label: 'Qualité' },
          { id: 'vitesse', label: 'Vitesse' },
          { id: 'dependance', label: 'Sans l’IA' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-24 space-y-16 md:space-y-28">
        <section aria-labelledby="workflow">
          <SectionTitle id="workflow">
            Le chemin d’une fonctionnalité
          </SectionTitle>
          <p className="mt-6 max-w-[62ch] leading-relaxed">
            Six étapes, toujours dans le même ordre. L’IA écrit le code, et
            m’aide à chercher, relire et tester&nbsp;; les décisions restent les
            miennes.
          </p>
          <div className="mt-10">
            <WorkflowDiagram />
          </div>
        </section>

        <section aria-labelledby="delegation">
          <SectionTitle id="delegation">
            Ce que je confie à l’IA, ce que je fais avec elle, ce que je ne
            délègue jamais
          </SectionTitle>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border-2 border-dashed border-violette p-6">
              <h3 className="heading text-2xl">Je confie à l’IA</h3>
              <ul className="mt-4 space-y-3 leading-relaxed">
                {delegated.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6 text-base text-muted">
                Mes outils&nbsp;: Claude Code avec le modèle Claude Opus 5.5, et
                GitHub Copilot.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-violette bg-white p-6">
              <h3 className="heading text-2xl">Je fais, avec l’IA</h3>
              <ul className="mt-4 space-y-3 leading-relaxed">
                {doneWithAi.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6 text-base text-muted">
                Elle propose, je vérifie et je tranche.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-ink bg-white p-6">
              <h3 className="heading text-2xl">Je ne délègue jamais</h3>
              <ul className="mt-4 space-y-3 leading-relaxed">
                {neverDelegated.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="modele">
          <SectionTitle id="modele">
            Le modèle&nbsp;: Claude Opus 5.5
          </SectionTitle>
          <p className="mt-6 max-w-[62ch] leading-relaxed">
            Le code est écrit par Claude Opus 5.5, un modèle d’Anthropic sorti
            le 22&nbsp;septembre 2026. Je l’utilise dans Claude Code, l’outil en
            ligne de commande d’Anthropic.
          </p>

          <div className="mt-10 rounded-2xl bg-ink text-paper p-6 sm:p-10 on-dark">
            <h3 className="heading text-[clamp(1.75rem,3.5vw,2.5rem)]">
              Face à des développeurs humains
            </h3>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-paper/80">
              Mesuré par METR, un laboratoire indépendant qui fait passer les
              mêmes tâches à l’IA et à des professionnels.
            </p>

            <ul className="mt-10 grid gap-10 md:grid-cols-2">
              {modelVsHumans.map((item, index) => (
                <li
                  key={item.value}
                  className={`border-t-2 border-brique pt-5 ${
                    index === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <p
                    className={`heading leading-none text-brique tabular-nums ${
                      index === 0
                        ? 'text-[clamp(3.5rem,10vw,7rem)]'
                        : 'text-[clamp(2.75rem,6vw,4rem)]'
                    }`}
                  >
                    {item.value}
                  </p>
                  <p
                    className={`mt-3 font-semibold ${
                      index === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                    }`}
                  >
                    {item.lead}
                  </p>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-paper/90">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-paper/60">{item.caveat}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-2xl border border-paper/20 p-5 sm:p-6">
              <p className="heading text-xl text-brique">
                Qui sont ces humains&nbsp;?
              </p>
              <ul className="mt-4 space-y-2 leading-relaxed text-paper/90 list-disc pl-5 marker:text-brique">
                {humanBaseline.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-paper/60">
                Autrement dit&nbsp;: pas des développeurs moyens, mais des
                profils plus qualifiés que la moyenne.
              </p>
            </div>
          </div>

          <blockquote className="mt-12 max-w-[62ch] border-l-4 border-violette pl-5 sm:pl-6">
            <p className="heading text-[clamp(1.5rem,3vw,2rem)] leading-snug">
              En voyant ces chiffres, et la puissance de ces outils au
              quotidien, j’ai compris une chose&nbsp;: sur l’écriture du code,
              les développeurs sont «&nbsp;dépassés&nbsp;».
            </p>
            <p className="mt-4 leading-relaxed">
              Ce que je conclus de ces statistiques&nbsp;: aujourd’hui, et
              encore plus demain, si je veux être développeur, je dois
              travailler avec l’IA. Mon rôle se déplace&nbsp;: concevoir,
              décider, relire et tester ce qu’elle écrit.
            </p>
          </blockquote>

          <h3 className="heading text-2xl mt-14">Sur les tests du métier</h3>
          <ul className="mt-6 grid gap-8 sm:grid-cols-2">
            {modelHighlights.map((item) => (
              <li key={item.value} className="border-t-2 border-violette pt-4">
                <p className="heading text-[clamp(2rem,4vw,2.75rem)] leading-none text-violette tabular-nums">
                  {item.value}
                </p>
                <p className="mt-3 leading-relaxed">{item.label}</p>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>

          {/* Replié par défaut : le détail reste dans la page (recherche,
              moteurs) sans l'allonger de plusieurs écrans sur mobile */}
          <details className="group mt-14 border-y border-line">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-5">
              <span>
                <h3 className="heading text-2xl">
                  Le détail des tests, pour les curieux
                </h3>
                <span className="mt-2 block max-w-[62ch] text-base leading-relaxed text-muted">
                  {modelBenchmarks.length} tests de référence du métier&nbsp;:
                  de vraies tâches de développement, vérifiées par des tests
                  automatiques. Avec toutes les sources.
                </span>
              </span>
              <svg
                viewBox="0 0 16 16"
                className="chevron size-5 shrink-0 text-violette transition-transform motion-reduce:transition-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 6l4.5 4.5L12.5 6" />
              </svg>
            </summary>
            <div className="pb-8">
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {modelBenchmarks.map((bench) => (
                  <li
                    key={bench.name}
                    className="rounded-2xl border border-line bg-white p-5"
                  >
                    <p className="font-semibold">{bench.name}</p>
                    <p className="mt-2 flex items-baseline gap-3">
                      <span className="heading text-4xl text-violette tabular-nums">
                        {bench.score}
                      </span>
                    </p>
                    <p className="mt-3 text-base leading-relaxed">
                      {bench.what}
                    </p>
                    <p className="mt-2 text-sm text-muted">{bench.note}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-10 max-w-[62ch] space-y-3 text-sm leading-relaxed text-muted">
                <p>
                  Sources&nbsp;: les comparaisons avec des humains viennent de
                  METR. Les scores des tests sont publiés par Anthropic, sauf
                  CursorBench et FrontierCode, mesurés par Cursor et Cognition
                  et repris dans la system card. Les chiffres de Clio et de
                  Deloitte sont des témoignages de clients cités dans l’annonce.
                  La durée des tâches de SWE-bench Pro vient de l’article qui
                  décrit ce test. Relevés le 22&nbsp;novembre 2026.
                </p>
                <ul className="space-y-1">
                  {Object.values(modelSources).map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violette underline underline-offset-4 hover:text-ink"
                      >
                        {source.label}
                        <span className="sr-only"> (nouvel onglet)</span>
                      </a>
                      , {source.date}.
                    </li>
                  ))}
                </ul>
                <p>
                  METR précise lui-même ses limites&nbsp;: certaines de ses
                  tâches sont, par leur format, plus faciles pour une IA que
                  pour un humain, et les modèles les plus récents deviennent
                  difficiles à mesurer.
                </p>
                <p>
                  Un test de référence mesure le modèle seul, sur des tâches
                  choisies. Il ne dit rien de la qualité d’un projet&nbsp;:
                  c’est pour ça que je conçois, relis et teste moi-même tout ce
                  qu’il écrit.
                </p>
              </div>
            </div>
          </details>
        </section>

        <section aria-labelledby="projets-complexes">
          <SectionTitle id="projets-complexes">
            Tenir la route sur un projet complexe
          </SectionTitle>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="space-y-5 max-w-[62ch] leading-relaxed">
              <p>
                Sur un petit site, l’IA fait rarement fausse route. Sur une
                application de plusieurs centaines de fichiers, elle perd vite
                le fil&nbsp;: elle oublie une règle, duplique une fonction,
                contredit un choix fait la semaine précédente. Ce qui m’aide à
                garder le contrôle&nbsp;:
              </p>
              <ul className="space-y-4">
                <li>
                  <strong>Un fichier de contexte.</strong> Sur NeuralMint, un
                  fichier CLAUDE.md décrit la stack, la carte des dossiers,
                  chaque route d’API et la base de données. L’IA repart toujours
                  de la même référence, et moi aussi.
                </li>
                <li>
                  <strong>Les règles sensibles au même endroit.</strong> Sur
                  l’application du club, tous les contrôles de droits passent
                  par quelques fichiers. Une erreur ne se recopie pas dans
                  chaque page.
                </li>
                <li>
                  <strong>Des notes de travail écrites.</strong> Diagnostic d’un
                  bug, essais successifs, ce qu’il faut retenir pour la
                  suite&nbsp;: je garde une trace dans le dépôt, pour ne pas
                  refaire deux fois la même erreur.
                </li>
                <li>
                  <strong>Des tests sur ce qui compte.</strong> Droits d’accès,
                  chiffrement, calculs, facturation&nbsp;: ce qui ne doit jamais
                  casser est vérifié automatiquement à chaque modification.
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-violette bg-white p-6">
                <h3 className="heading text-2xl">
                  Découper les grosses fonctionnalités
                </h3>
                <p className="mt-4 leading-relaxed">
                  Une grosse fonctionnalité ne tient pas dans une seule demande.
                  Je la découpe d’abord en sous-fonctionnalités, chacune avec un
                  rôle bien délimité.
                </p>
                <p className="mt-3 leading-relaxed">
                  Je fais ensuite travailler plusieurs agents d’IA en parallèle,
                  chacun spécialisé sur une de ces parties. Ils coopèrent pour
                  que les morceaux s’assemblent en une seule fonctionnalité, que
                  je relis et teste dans son ensemble.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-violette bg-white p-6">
                <h3 className="heading text-2xl">Rédiger une demande</h3>
                <p className="mt-4 leading-relaxed">
                  Je suis les principes de prompt engineering documentés par
                  Anthropic. Chaque demande suit le même ordre&nbsp;:
                </p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                  <li>le contexte et l’objectif&nbsp;;</li>
                  <li>
                    la demande elle-même, parfois sous la forme d’un plan&nbsp;;
                  </li>
                  <li>les outils à utiliser et les contraintes à respecter.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="securite">
          <SectionTitle id="securite">
            Sécurité&nbsp;: les risques sont réels, je les traite
          </SectionTitle>

          <h3 className="heading text-2xl mt-10">
            Ce qui peut mal tourner avec du code généré
          </h3>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {aiRisks.map((risk) => (
              <li key={risk.title} className="border-t border-line pt-4">
                <p className="font-semibold">{risk.title}</p>
                <p className="mt-1 text-base leading-relaxed text-muted">
                  {risk.body}
                </p>
              </li>
            ))}
          </ul>

          <h3 className="heading text-2xl mt-14">Ce que je fais</h3>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {securityPractices.map((practice) => (
              <li
                key={practice.title}
                className="rounded-2xl bg-white border border-line p-5"
              >
                <p className="font-semibold text-violette">{practice.title}</p>
                <p className="mt-2 text-base leading-relaxed">
                  {practice.body}
                </p>
              </li>
            ))}
          </ul>

          <h3 className="heading text-2xl mt-14">
            Les outils réellement en place
          </h3>
          <dl className="mt-6">
            {securityTools.map((tool) => (
              <div
                key={tool.name}
                className="grid gap-2 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8 border-t border-line py-4"
              >
                <dt className="font-semibold">{tool.name}</dt>
                <dd className="text-base leading-relaxed text-muted">
                  {tool.where}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 rounded-2xl bg-ink text-paper p-6 sm:p-8 on-dark">
            <h3 className="heading text-2xl text-brique">
              Un exemple&nbsp;: l’application du club de natation
            </h3>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-paper/90">
              Elle contient des données de nageurs souvent mineurs. Ce qui est
              en place&nbsp;:
            </p>
            <ul className="mt-5 space-y-2 leading-relaxed text-paper/90 list-disc pl-5 marker:text-brique">
              {clubMeasures.map((measure) => (
                <li key={measure}>{measure}</li>
              ))}
            </ul>
            <Link
              href="/projets/cnvl"
              className="mt-6 inline-block font-semibold text-brique underline underline-offset-4 hover:text-paper"
            >
              Lire l’étude de cas
            </Link>
          </div>

          <p className="mt-10 max-w-[62ch] text-base leading-relaxed text-muted">
            Une limite, honnêtement&nbsp;: un audit que je mène moi-même n’est
            pas un audit indépendant. Je ne vends pas de prestation de
            cybersécurité&nbsp;; si votre projet demande un audit externe, je
            vous le dirai.
          </p>
        </section>

        <section aria-labelledby="qualite">
          <SectionTitle id="qualite">
            Qualité&nbsp;: des preuves que vous pouvez vérifier
          </SectionTitle>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div className="space-y-5 leading-relaxed max-w-[60ch]">
              <p>
                <strong>Ce site est lui-même la preuve.</strong> TypeScript en
                mode strict, ESLint et Prettier, des tests automatiques, et une
                intégration continue qui vérifie tout à chaque
                modification&nbsp;: lint, types, format, tests, audit des
                dépendances, build et Lighthouse.
              </p>
              <p>
                <strong>Du code lisible.</strong> Des noms clairs, des
                commentaires qui expliquent pourquoi, pas quoi. Un autre
                développeur doit pouvoir reprendre le projet.
              </p>
              <div>
                <p className="font-semibold">Du code public à lire</p>
                <ul className="mt-2 space-y-1">
                  {publicRepos.map((repo) => (
                    <li key={repo.url}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violette underline underline-offset-4 hover:text-ink"
                      >
                        {repo.name}
                        <span className="sr-only"> (nouvel onglet)</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <Text className="mt-3">
                  {todo(
                    'rendre public le dépôt de ce site (CROUDZ/portfolio) pour que la CI et les tests soient vérifiables ?'
                  )}
                </Text>
              </div>
            </div>
            <LighthouseCard />
          </div>
        </section>

        <section aria-labelledby="vitesse">
          <SectionTitle id="vitesse">
            Vitesse&nbsp;: pas de miracle
          </SectionTitle>
          <div className="mt-8 space-y-5 max-w-[62ch] leading-relaxed">
            <p>
              L’IA me fait gagner du temps sur l’écriture du code. La
              conception, la relecture, les tests et les échanges avec vous
              prennent le temps qu’il faut. Je ne promets aucun multiplicateur.
            </p>
            <p>
              Les durées réelles de mes projets, tirées de leur historique Git,
              sont indiquées dans chaque{' '}
              <Link
                href="/projets"
                className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
              >
                étude de cas
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="dependance">
          <SectionTitle id="dependance">Et sans l’IA&nbsp;?</SectionTitle>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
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
            ].map((item) => (
              <div key={item.title} className="border-t-2 border-violette pt-4">
                <h3 className="heading text-xl">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

function LighthouseCard() {
  const rows = lighthouse
    ? [
        [
          'Performance',
          lighthouse.mobile.performance,
          lighthouse.desktop.performance,
        ],
        [
          'Accessibilité',
          lighthouse.mobile.accessibility,
          lighthouse.desktop.accessibility,
        ],
        [
          'Bonnes pratiques',
          lighthouse.mobile.bestPractices,
          lighthouse.desktop.bestPractices,
        ],
        ['SEO', lighthouse.mobile.seo, lighthouse.desktop.seo],
      ]
    : [];

  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <h3 className="heading text-2xl">Scores Lighthouse de ce site</h3>
      {lighthouse ? (
        <>
          <table className="mt-5 w-full text-base">
            <caption className="sr-only">
              Scores Lighthouse sur mobile et sur ordinateur, sur 100
            </caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="font-medium pb-2">
                  Catégorie
                </th>
                <th scope="col" className="font-medium pb-2 text-right">
                  Mobile
                </th>
                <th scope="col" className="font-medium pb-2 text-right">
                  Ordinateur
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, mobile, desktop]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="py-2 text-left font-medium">
                    {label}
                  </th>
                  <td className="py-2 text-right tabular-nums font-semibold">
                    {mobile}
                  </td>
                  <td className="py-2 text-right tabular-nums font-semibold">
                    {desktop}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-muted">
            Mesurés le {lighthouse.measuredOn}. {lighthouse.conditions}
          </p>
        </>
      ) : (
        <Text className="mt-4">
          {todo('scores Lighthouse à mesurer sur la version en ligne.')}
        </Text>
      )}
    </div>
  );
}
