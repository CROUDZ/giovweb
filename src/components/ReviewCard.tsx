import Stars from '@/components/Stars';
import type { PublicReview } from '@/lib/reviews/store';

// Le lien tel qu'on le lit : « boulangerie-dupont.fr » plutôt que l'adresse
// complète avec son protocole
const linkLabel = (link: string) => {
  try {
    const { hostname, pathname } = new URL(link);
    return `${hostname.replace(/^www\./, '')}${pathname === '/' ? '' : pathname}`;
  } catch {
    return link;
  }
};

const month = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  month: 'long',
  year: 'numeric',
});

// Un avis, tel qu'il a été déposé : la note, le texte, le nom. Rien n'est
// coupé ni raccourci (voir src/lib/reviews/store.ts).
export default function ReviewCard({ review }: { review: PublicReview }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-white/70 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        <span className="text-sm text-muted">
          {month.format(new Date(review.time))}
        </span>
      </div>
      <blockquote className="mt-4 whitespace-pre-wrap leading-relaxed">
        {review.text}
      </blockquote>
      <figcaption className="mt-5 pt-4 border-t border-line text-base font-semibold">
        {review.name}
        {review.role && (
          <span className="block font-normal text-muted">{review.role}</span>
        )}
        {review.link && (
          <a
            href={review.link}
            target="_blank"
            /* « ugc nofollow » : un lien déposé par un visiteur ne transmet
               aucune recommandation de ma part aux moteurs de recherche */
            rel="ugc nofollow noopener noreferrer"
            className="mt-1 block font-normal break-all text-violette underline underline-offset-4 hover:text-ink"
          >
            {linkLabel(review.link)}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        )}
      </figcaption>
    </figure>
  );
}
