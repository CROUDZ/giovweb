'use client';

import { useFormStatus } from 'react-dom';
import { cn } from '@/lib/utils';
import Stars from '@/components/Stars';
import type { Review } from '@/lib/reviews/store';
import { highlightReview, removeReview } from './actions';
import { card } from './styles';

// Les avis déposés par les visiteurs. Ils sont déjà en ligne sur /avis : on ne
// les publie pas d'ici. Les deux seules actions sont celles annoncées aux
// visiteurs : reprendre un avis sur l'accueil, ou retirer un message qui n'est
// pas un avis.

const dateTime = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  dateStyle: 'medium',
  timeStyle: 'short',
});

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="mt-6 grid gap-4 md:grid-cols-2">
      {reviews.map((review) => (
        <li key={review.id}>
          {/* Un formulaire par avis : chaque bouton porte son action */}
          <form
            className={cn(
              card,
              'h-full',
              review.featured && 'border-violette bg-violette/5'
            )}
          >
            <input type="hidden" name="id" value={review.id} />

            <div className="flex items-center justify-between gap-3">
              <Stars rating={review.rating} />
              <span className="text-sm text-muted">
                {dateTime.format(new Date(review.time))}
              </span>
            </div>

            <p className="mt-3 font-semibold">
              {review.name}
              {review.role && (
                <span className="font-normal text-muted"> · {review.role}</span>
              )}
            </p>
            {review.link && (
              <p className="text-sm text-muted">
                <a
                  href={review.link}
                  target="_blank"
                  rel="ugc nofollow noopener noreferrer"
                  className="break-all underline underline-offset-4 hover:text-ink"
                >
                  {review.link}
                </a>
              </p>
            )}
            {review.email && (
              <p className="text-sm text-muted">
                <a
                  href={`mailto:${review.email}`}
                  className="underline underline-offset-4 hover:text-ink"
                >
                  {review.email}
                </a>
              </p>
            )}

            <p className="mt-3 whitespace-pre-wrap text-base text-ink-soft">
              {review.text}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <HighlightButton featured={Boolean(review.featured)} />
              <RemoveButton name={review.name} />
            </div>
            <p className="mt-3 text-sm text-muted">
              {review.featured
                ? 'Repris dans la bande « Avis clients ? » de l’accueil.'
                : 'En ligne sur /avis, comme tous les avis.'}
            </p>
          </form>
        </li>
      ))}
    </ul>
  );
}

function HighlightButton({ featured }: { featured: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      formAction={highlightReview}
      name="featured"
      value={featured ? 'non' : 'oui'}
      disabled={pending}
      className={cn(
        'btn py-2! px-4! disabled:opacity-50',
        featured ? 'btn-outline' : 'btn-ink'
      )}
    >
      {featured ? 'Retirer de l’accueil' : 'Mettre sur l’accueil'}
    </button>
  );
}

function RemoveButton({ name }: { name: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      formAction={removeReview}
      disabled={pending}
      onClick={(event) => {
        const message = `Supprimer l’avis de ${name} ? C’est définitif, et réservé à ce qui n’est pas un avis.`;
        if (!window.confirm(message)) event.preventDefault();
      }}
      className="btn btn-outline py-2! px-4! disabled:opacity-50"
    >
      {pending ? 'Enregistrement…' : 'Supprimer'}
    </button>
  );
}
