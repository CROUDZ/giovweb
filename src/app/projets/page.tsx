import Link from 'next/link';
import PageShell, { PageIntro } from '@/components/PageShell';
import { STATUS_LABELS, projects } from '@/content/projets';
import { tiers } from '@/lib/showcase';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Projets et études de cas',
  description:
    'Les projets de Giovanni en détail : contexte, contraintes, choix techniques, rôle de l’IA et le mien, problèmes rencontrés et résultats.',
  path: '/projets',
});

export default function Projets() {
  return (
    <PageShell breadcrumb={[{ name: 'Projets', path: '/projets' }]}>
      <PageIntro eyebrow="Projets" title="Des études de cas, pas des vitrines">
        <p>
          Pour chaque projet&nbsp;: le besoin, les contraintes, les choix
          techniques, ce que l’IA a fait et ce que j’ai fait, un problème
          rencontré et le résultat. Les durées viennent de l’historique Git.
        </p>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const tier = tiers.find((t) => t.id === project.tierId);
            return (
              <li
                key={project.slug}
                className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-8 transition-colors hover:border-violette focus-within:border-violette"
              >
                <p className="flex flex-wrap gap-2 text-sm font-semibold">
                  <span className="rounded-full bg-ink px-3 py-1 text-paper">
                    {project.kind}
                  </span>
                  {tier && (
                    <span className="rounded-full bg-brique px-3 py-1 text-ink">
                      Niveau «&nbsp;{tier.level}&nbsp;»,{' '}
                      {tier.from ? 'dès' : 'environ'} {tier.price}&nbsp;€
                    </span>
                  )}
                  <span className="rounded-full border border-line px-3 py-1 text-muted">
                    {STATUS_LABELS[project.status]}
                  </span>
                </p>
                <h2 className="heading text-3xl mt-5">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                  >
                    {project.name}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed">{project.tagline}</p>
                <p className="mt-4 text-base text-muted">{project.period}</p>
                <p className="mt-6 pt-4 border-t border-line text-base">
                  <span className="font-semibold text-violette">
                    {project.transparency.summary}
                  </span>
                </p>
                <p
                  className="mt-4 font-semibold text-violette underline underline-offset-4 group-hover:text-ink"
                  aria-hidden="true"
                >
                  Lire l’étude de cas
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </PageShell>
  );
}
