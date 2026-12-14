import Link from 'next/link';
import { CONTACT_HREF } from '@/lib/navigation';
import { missionTypes } from '@/lib/profile';

// Appel à l'action des pages intérieures : contact, disponibilité, missions
export default function CtaBand({
  title = 'Un projet en tête ?',
}: {
  title?: string;
}) {
  return (
    <section
      className="on-dark bg-violette text-paper"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <div>
          <h2
            id="cta-title"
            className="display text-[clamp(2.5rem,6vw,4.5rem)] text-brique max-w-[12ch]"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-[48ch] leading-relaxed text-paper/90">
            Devis gratuit, réponse dans la journée. La date de livraison est
            écrite dans le devis, et vous ne payez rien avant la livraison.
          </p>
          <Link
            href={CONTACT_HREF}
            className="btn btn-brique mt-8 w-full sm:w-auto"
            data-track="devis:bas-de-page"
          >
            Recevoir mon devis gratuit
          </Link>
        </div>
        <div>
          <h3 className="font-semibold">Les missions que j’accepte</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {missionTypes.map((mission) => (
              <li
                key={mission}
                className="rounded-full border border-white/30 px-4 py-1.5 text-base"
              >
                {mission}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
