import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell, { PageIntro } from '@/components/PageShell';
import { Text } from '@/components/Todo';
import { FilmFullscreen, FilmSources } from '@/components/Film';
import { ProjectStructuredData } from '@/components/StructuredData';
import { ExpandIcon } from '@/components/icons';
import {
  STATUS_LABELS,
  getProject,
  projects,
  type Project,
} from '@/content/projets';
import { tiers } from '@/lib/showcase';
import { pageMetadata } from '@/lib/seo';
import { isTodo, showTodos, todo } from '@/lib/todo';

type Params = { params: Promise<{ slug: string }> };

// Toutes les études de cas sont générées au build ; une adresse inconnue
// donne une page 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}, étude de cas`,
    description: project.tagline,
    path: `/projets/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const tier = tiers.find((t) => t.id === project.tierId);
  // Un lien pas encore connu reste signalé en développement, absent en ligne
  const links = project.links.filter((link) => link.url || showTodos);

  return (
    <PageShell
      ctaTitle={'Un projet du même genre\u00a0?'}
      breadcrumb={[
        { name: 'Projets', path: '/projets' },
        { name: project.name, path: `/projets/${project.slug}` },
      ]}
    >
      <ProjectStructuredData
        name={project.name}
        description={project.tagline}
        path={`/projets/${project.slug}`}
        stack={project.stack}
      />
      <PageIntro
        eyebrow={`Étude de cas · ${project.kind}`}
        title={project.name}
      >
        <p>{project.tagline}</p>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="space-y-12 md:space-y-16 min-w-0">
          <Section title="Contexte">
            <Paragraphs items={project.context} />
          </Section>

          <Section title="Le besoin">
            <Bullets items={project.needs} />
          </Section>

          <Section title="Les contraintes">
            <Bullets items={project.constraints} />
          </Section>

          <Section title="Les choix techniques">
            <ul className="space-y-6">
              {project.decisions.map((decision) => (
                <li
                  key={decision.title}
                  className="border-l-2 border-violette pl-5"
                >
                  {isTodo(decision.title) ? (
                    <Text>{decision.title}</Text>
                  ) : (
                    <h3 className="font-semibold">{decision.title}</h3>
                  )}
                  {decision.body && (
                    <p className="mt-1 leading-relaxed text-muted">
                      {decision.body}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Le résultat">
            <Bullets items={project.results} />
          </Section>

          <Transparency project={project} />
        </div>

        <aside
          aria-label="Fiche du projet"
          className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start"
        >
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-2xl border border-line bg-white p-5 text-base sm:p-6 lg:block lg:space-y-4">
            <Fact label="Statut" wide>
              <span className="font-semibold">
                {STATUS_LABELS[project.status]}
              </span>
              <span className="mt-1 block text-muted">
                {project.statusNote}
              </span>
            </Fact>
            {tier && (
              <Fact label="Niveau de prix équivalent">
                {tier.level}, {tier.from ? 'dès' : 'environ'} {tier.price}
                &nbsp;€
              </Fact>
            )}
            <Fact label="Période">{project.period}</Fact>
            <Fact label="Technique" wide>
              {project.stack.join(', ')}
            </Fact>
            {links.length > 0 && (
              <Fact label="Liens" wide>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.url ? (
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
                        >
                          {link.label}
                          <span className="sr-only"> (nouvel onglet)</span>
                        </a>
                      ) : (
                        <Text as="span" className="block">
                          {todo(`adresse du lien « ${link.label} »`)}
                        </Text>
                      )}
                    </li>
                  ))}
                </ul>
              </Fact>
            )}
          </dl>
        </aside>
      </div>

      {project.video && (
        <ProjectFilm video={project.video} name={project.name} />
      )}

      <nav
        aria-label="Étude de cas suivante"
        className="mx-auto max-w-6xl px-4 sm:px-6 pb-14 md:pb-20 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link
          href="/projets"
          className="py-2 text-center font-semibold text-violette underline underline-offset-4 hover:text-ink sm:text-left"
        >
          Tous les projets
        </Link>
        <Link
          href={`/projets/${next.slug}`}
          className="btn btn-outline w-full sm:w-auto mt-5"
        >
          Projet suivant&nbsp;: {next.name}
        </Link>
      </nav>
    </PageShell>
  );
}

// Le film, en clôture de l'étude de cas : une bande à part, posée après le
// texte, pour qu'on le rencontre sans jamais avoir à le traverser
function ProjectFilm({
  video,
  name,
}: {
  video: NonNullable<Project['video']>;
  name: string;
}) {
  const { base, duration, cadrage = 'portrait' } = video;
  // Un film de téléphone tient dans une colonne étroite posée au ras du texte ;
  // un film d'écran prend la moitié large de la bande et se centre
  const paysage = cadrage === 'paysage';
  return (
    <section className="bg-brique" aria-labelledby="film-title">
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid gap-8 md:gap-10 lg:gap-16 ${
          paysage
            ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center'
            : 'lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-end'
        }`}
      >
        <div>
          <p className="text-base font-semibold text-violette">Le film</p>
          <h2
            id="film-title"
            className="display mt-3 md:mt-4 text-[clamp(2.5rem,6vw,4.5rem)] max-w-[12ch]"
          >
            Le projet en {duration}.
          </h2>
          <p className="mt-6 max-w-[44ch] leading-relaxed">
            Le résultat en images, avec du son. La lecture ne démarre pas toute
            seule.
          </p>
          <FilmFullscreen film={video} name={name} className="btn btn-ink mt-6">
            <ExpandIcon className="size-4" aria-hidden="true" />
            Voir en plein écran
          </FilmFullscreen>
        </div>

        <div
          className={`mx-auto w-full overflow-hidden rounded-xl border border-ink/15 bg-ink-soft shadow-[0_30px_80px_-30px_rgba(34,23,51,0.55)] lg:order-first lg:mx-0 ${
            paysage ? '' : 'max-w-[17rem]'
          }`}
        >
          <video
            controls
            playsInline
            preload="metadata"
            poster={`${base}-poster.webp`}
            width={paysage ? 1920 : 1080}
            height={paysage ? 1080 : 1920}
            className="block w-full h-auto"
            aria-label={`Film de présentation : ${name}`}
          >
            <FilmSources base={base} />
          </video>
        </div>
      </div>
    </section>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="heading text-[clamp(1.75rem,4vw,2.5rem)] mb-4 md:mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4 max-w-[65ch] leading-relaxed">
      {items.map((item) => (
        <Text key={item}>{item}</Text>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 max-w-[65ch] leading-relaxed">
      {items.map((item) =>
        isTodo(item) ? (
          <Text as="li" key={item}>
            {item}
          </Text>
        ) : (
          <li key={item} className="flex gap-3">
            <span
              className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-violette"
              aria-hidden="true"
            />
            {item}
          </li>
        )
      )}
    </ul>
  );
}

function Fact({
  label,
  wide = false,
  children,
}: {
  label: string;
  // Sur toute la largeur de la fiche en mobile (contenu long)
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? 'col-span-2' : undefined}>
      <dt className="text-sm font-semibold text-muted">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

// Encart de transparence : ce qui a été assisté par l'IA sur ce projet
function Transparency({ project }: { project: Project }) {
  return (
    <aside
      aria-labelledby="transparence-title"
      className="rounded-2xl bg-ink text-paper p-6 sm:p-8 on-dark"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brique">
        Transparence
      </p>
      <h2 id="transparence-title" className="heading text-2xl mt-2">
        {project.transparency.summary}
      </h2>
      <ul className="mt-5 space-y-2 text-base leading-relaxed text-paper/90">
        {project.transparency.assisted.map((item) => (
          <Text as="li" key={item}>
            {item}
          </Text>
        ))}
      </ul>
      <Link
        href="/comment-je-travaille"
        className="mt-6 inline-block font-semibold text-brique underline underline-offset-4 hover:text-paper"
      >
        Comment je travaille avec l’IA
      </Link>
    </aside>
  );
}
