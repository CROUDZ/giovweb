import Link from 'next/link';
import PageShell, { PageIntro } from '@/components/PageShell';
import OnThisPage from '@/components/OnThisPage';
import FirstClient from '@/components/FirstClient';
import ReviewCard from '@/components/ReviewCard';
import ReviewForm from '@/sections/ReviewForm';
import { reviewRules } from '@/content/avis';
import { CONTACT_HREF } from '@/lib/navigation';
import { readPublicReviews } from '@/lib/reviews/store';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Avis clients',
  description:
    'Tous les avis reçus sur le travail de Giovanni, dans leur ordre d’arrivée, sans relecture, sans retouche et sans tri. Et la règle : aucun avis obtenu contre un service gratuit.',
  path: '/avis',
});

// La liste vient du stockage du site : la page reste servie depuis le cache,
// reconstruite une fois par heure. Un avis déposé n'attend pas ce délai,
// /api/avis demande tout de suite sa reconstruction.
export const revalidate = 3600;

export default async function Avis() {
  const reviews = await readPublicReviews();

  return (
    <PageShell breadcrumb={[{ name: 'Avis', path: '/avis' }]}>
      <PageIntro eyebrow="Avis" title="Les avis, tels quels">
        <p>
          Tous les avis que je reçois sont sur cette page, dans leur ordre
          d’arrivée. Je ne les relis pas avant, je ne les retouche pas et je
          n’en écarte aucun.
        </p>
      </PageIntro>

      <OnThisPage
        items={[
          { id: 'avis', label: 'Les avis' },
          { id: 'regle', label: 'Ma règle' },
          { id: 'deposer', label: 'Laisser un avis' },
        ]}
      />

      <div className="[&_section[id]]:scroll-mt-32">
        <section id="avis" className="bg-paper">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20">
            <h2 className="heading text-[clamp(1.75rem,4.5vw,2.75rem)]">
              {reviews.length > 1
                ? `Les ${reviews.length} avis reçus`
                : reviews.length === 1
                  ? 'L’avis reçu'
                  : 'Aucun avis, et je le dis'}
            </h2>

            {reviews.length > 0 ? (
              <>
                <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">
                  {reviews.length > 1
                    ? 'Du plus récent au plus ancien. Aucun n’a été retouché, aucun n’a été écarté.'
                    : 'Le voici tel qu’il a été écrit. Il n’a pas été retouché.'}
                </p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {reviews.map((review) => (
                    <li key={review.id}>
                      <ReviewCard review={review} />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                <div className="space-y-4 max-w-[50ch] leading-relaxed text-ink-soft">
                  <p>
                    Je commence, j’ai 18 ans, et mes premiers chantiers se
                    comptent sur une main. Personne n’a encore laissé d’avis
                    ici.
                  </p>
                  <p>
                    J’ai bien eu des retours, très bons, mais après avoir
                    travaillé gratuitement. Je préfère cette page vide à une
                    page remplie de compliments payés en nature.
                  </p>
                  <p>
                    Le travail, lui, est visible&nbsp;:{' '}
                    <Link
                      href="/projets"
                      className="text-violette underline underline-offset-4 hover:text-ink"
                    >
                      les études de cas
                    </Link>{' '}
                    racontent chaque projet, et le code de ce site est public.
                  </p>
                </div>
                <FirstClient />
              </div>
            )}
          </div>
        </section>

        <section id="regle" className="on-dark bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20">
            <h2 className="display text-[clamp(2.25rem,6vw,4rem)] text-brique max-w-[16ch]">
              Ce que je fais des avis
            </h2>
            <p className="mt-6 max-w-[56ch] leading-relaxed text-paper/90">
              Un avis me sert à m’améliorer, et c’est bien pour ça que je les
              demande. Ce qui ne m’arrange pas, c’est de les publier tous, sans
              en écarter un seul : ça, c’est pour vous. Voilà donc exactement ce
              que je peux faire d’un avis, et ce que je ne peux pas.
            </p>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {reviewRules.map((rule) => (
                <div key={rule.title}>
                  <dt className="heading text-xl text-brique">{rule.title}</dt>
                  <dd className="mt-2 max-w-[46ch] leading-relaxed text-paper/90">
                    {rule.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="deposer" className="bg-paper">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <h2 className="heading text-[clamp(1.75rem,4.5vw,2.75rem)]">
                Laisser un avis
              </h2>
              <p className="mt-4 max-w-[42ch] leading-relaxed text-ink-soft">
                Nous avons travaillé ensemble&nbsp;? Dites-le comme vous le
                pensez. Votre avis paraît aussitôt sur cette page, sans passer
                par moi.
              </p>
              <p className="mt-4 max-w-[42ch] leading-relaxed text-ink-soft">
                Si vous n’avez pas encore été client, le formulaire des avis
                n’est pas le bon endroit&nbsp;:{' '}
                <Link
                  href={CONTACT_HREF}
                  className="text-violette underline underline-offset-4 hover:text-ink"
                >
                  écrivez-moi
                </Link>{' '}
                plutôt.
              </p>
            </div>
            <ReviewForm />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
