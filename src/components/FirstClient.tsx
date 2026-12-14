import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CONTACT_HREF } from '@/lib/navigation';

// Les trois temps du premier projet : le paiement vient en dernier
const steps = [
  { title: 'Devis gratuit', body: 'sans engagement, réponse dans la journée.' },
  { title: 'Site en ligne', body: 'vous le voyez et l’essayez en vrai.' },
  { title: 'Vous validez', body: 'et seulement là, vous payez.' },
];

// À la place des avis, tant qu'il n'y en a pas : le risque du premier client
// est pour moi. Une remise sur un prix déjà bas ne rassure personne ; ne rien
// payer avant d'avoir validé le site, si.
export default function FirstClient({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'rounded-2xl border-2 border-brique bg-brique/20 p-6 sm:p-8',
        className
      )}
    >
      <p className="text-base font-semibold text-violette">
        La place est libre
      </p>
      <h3 className="heading mt-2 text-[clamp(1.75rem,4vw,2.5rem)]">
        Soyez mon premier client
      </h3>
      <p className="mt-4 leading-relaxed">
        Le premier avis de cette page sera le vôtre. Pour ce premier projet,
        vous ne payez qu’après avoir vu votre site en ligne et l’avoir validé.
      </p>

      <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-baseline gap-3 py-2.5">
            <span
              className="heading w-6 shrink-0 text-xl text-violette"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <span>
              <span className="font-semibold">{step.title}</span>
              <span className="text-ink-soft">&nbsp;: {step.body}</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-base text-ink-soft">
        Une seule fois, pour le premier client. Ensuite, le paiement se fait à
        la livraison.
      </p>

      <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
        <Link
          href={CONTACT_HREF}
          className="btn btn-ink"
          data-track="devis:premier-client"
        >
          Recevoir mon devis gratuit
        </Link>
        <Link href="/tarifs" className="btn btn-outline">
          Voir tous les prix
        </Link>
      </div>
    </div>
  );
}
