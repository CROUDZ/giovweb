import { cn } from '@/lib/utils';
import { StarIcon } from '@/components/icons';
import { RATING_MAX } from '@/lib/reviews/validate';

// La note d'un avis : des étoiles pleines, les autres en creux. Une seule
// image pour les lecteurs d'écran, qui n'ont pas à compter cinq icônes.
export default function Stars({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${rating} sur ${RATING_MAX}`}
      className={cn('inline-flex gap-0.5 text-violette', className)}
    >
      {Array.from({ length: RATING_MAX }, (_, index) => (
        <StarIcon
          key={index}
          aria-hidden="true"
          className={cn(
            'size-5',
            index < rating ? 'opacity-100' : 'opacity-20'
          )}
        />
      ))}
    </span>
  );
}
