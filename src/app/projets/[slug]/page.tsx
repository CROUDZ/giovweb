import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell, { PageIntro } from '@/components/PageShell';
import { Text } from '@/components/Todo';
import {
  STATUS_LABELS,
  getProject,
  projects,
  type Project,
} from '@/content/projets';
import { tiers } from '@/lib/showcase';
import { pageMetadata } from '@/lib/seo';
import { isTodo, todo } from '@/lib/todo';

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

  return (
    <PageShell ctaTitle={'Un projet du même genre\u00a0?'}>
      <PageIntro
        eyebrow={`Étude de cas · ${project.kind}`}
        title={project.name}
      >
        <p>{project.tagline}</p>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20 grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="space-y-16 min-w-0">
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

          <Section title="Le rôle de l’IA, et le mien">
            <div className="grid gap-6 md:grid-cols-2">
              <RoleCard title="Ce que j’ai fait" items={project.roles.me} />
              <RoleCard
                title="Ce que l’IA a fait"
                items={project.roles.ai}
                ai
              />
            </div>
          </Section>

          <Section title="Un problème rencontré">
            {isTodo(project.problem.title) ? (
              <Text>{project.problem.title}</Text>
            ) : (
              <h3 className="heading text-2xl">{project.problem.title}</h3>
            )}
            <div className="mt-4">
              <Paragraphs items={project.problem.body} />
            </div>
          </Section>

          <Section title="Le résultat">
            <Bullets items={project.results} />
          </Section>

          <Transparency project={project} />
        </div>

        <aside
          aria-label="Fiche du projet"
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <dl className="rounded-2xl border border-line bg-white p-6 space-y-4 text-base">
            <Fact label="Statut">
              <span className="font-semibold">
                {STATUS_LABELS[project.status]}
              </span>
              <span className="mt-1 block text-muted">
                {project.statusNote}
              </span>
            </Fact>
            {tier && (
              <Fact label="Niveau de prix équivalent">
                {tier.level}, environ {tier.price}&nbsp;€
              </Fact>
            )}
            <Fact label="Période">{project.period}</Fact>
            <Fact label="Technique">{project.stack.join(', ')}</Fact>
            {project.links.length > 0 && (
              <Fact label="Liens">
                <ul className="space-y-2">
                  {project.links.map((link) => (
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

      <nav
        aria-label="Étude de cas suivante"
        className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 flex flex-wrap items-center justify-between gap-4"
      >
        <Link
          href="/projets"
          className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
        >
          Tous les projets
        </Link>
        <Link href={`/projets/${next.slug}`} className="btn btn-outline">
          Projet suivant&nbsp;: {next.name}
        </Link>
      </nav>
    </PageShell>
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
      <h2 className="heading text-[clamp(1.75rem,4vw,2.5rem)] mb-6">{title}</h2>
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

function RoleCard({
  title,
  items,
  ai = false,
}: {
  title: string;
  items: string[];
  ai?: boolean;
}) {
  return (
    <div
      className={
        ai
          ? 'rounded-2xl border-2 border-dashed border-violette p-6'
          : 'rounded-2xl border-2 border-ink bg-white p-6'
      }
    >
      <h3 className="heading text-xl">{title}</h3>
      <ul className="mt-4 space-y-3 text-base leading-relaxed">
        {items.map((item) => (
          <Text as="li" key={item}>
            {item}
          </Text>
        ))}
      </ul>
    </div>
  );
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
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
