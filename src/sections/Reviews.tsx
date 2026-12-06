import Link from 'next/link';
import FirstClient from '@/components/FirstClient';
import ReviewCard from '@/components/ReviewCard';
import { readPublicReviews } from '@/lib/reviews/store';

// La bande « Avis clients ? » de l'accueil : pour l'instant, l'aveu qu'il n'y
// en a aucun, et l'offre faite au premier client. Dès qu'un avis arrive, il
// paraît ici : ceux que j'ai repris depuis /admin d'abord, sinon les plus
// récents. La page /avis, elle, les montre tous.
const Reviews = async () => {
  const reviews = await readPublicReviews();
  const featured = reviews.filter((review) => review.featured);
  const shown = (featured.length > 0 ? featured : reviews).slice(0, 2);

  return (
    <section
      id="avis"
      className="bg-paper text-ink"
      aria-labelledby="avis-title"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2
            id="avis-title"
            className="display text-[clamp(2.75rem,7vw,5.5rem)] text-violette max-w-[9ch]"
          >
            Avis clients&nbsp;?
          </h2>

          <div className="mt-6 md:mt-8 space-y-4 max-w-[46ch] leading-relaxed text-ink-soft">
            <p>
              Je n’en ai aucun à afficher. Je commence, j’ai 18 ans, et mes
              premiers chantiers se comptent sur une main.
            </p>
            <p>
              J’ai bien eu des retours, très bons, mais après avoir travaillé
              gratuitement. Un avis qui remercie un service offert ne prouve
              rien sur mon travail&nbsp;: il n’a rien à faire ici.
            </p>
            <p>
              Les prochains seront publiés tels quels, sans que je les
              relise&nbsp;: je ne corrige rien, je ne choisis rien, je ne trie
              rien. Tous les avis reçus restent visibles, bons ou mauvais.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <Link href="/avis#deposer" className="btn btn-ink">
              Laisser un avis
            </Link>
            <Link href="/avis" className="btn btn-outline">
              {reviews.length > 1
                ? `Voir les ${reviews.length} avis`
                : reviews.length === 1
                  ? 'Voir l’avis'
                  : 'Ma règle sur les avis'}
            </Link>
          </div>
        </div>

        {shown.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:self-center">
            {shown.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        ) : (
          <FirstClient className="lg:self-center" />
        )}
      </div>
    </section>
  );
};

export default Reviews;
