import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CONTACT_HREF } from '@/lib/navigation';
import { tiers } from '@/lib/showcase';

// À la place des avis, tant qu'il n'y en a pas : ce que gagne celui qui vient
// avant eux. Les prix viennent de la vitrine (src/lib/showcase.ts), comme
// partout ailleurs sur le site.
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
        Le premier avis de cette page sera le vôtre. Mes prix sont déjà ceux
        d’un début d’activité, bien plus bas que le marché&nbsp;: pour ce
        premier chantier, je les coupe encore en deux.
      </p>

      {/* Le prix affiché partout, barré, et sa moitié à côté. Le prix barré
          est caché aux lecteurs d'écran, qui entendent la phrase entière. */}
      <dl className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
        {tiers.slice(0, 3).map((tier) => {
          const half = Math.round(tier.price / 2);
          return (
            <div key={tier.id} className="flex items-baseline gap-3 py-2.5">
              <dt className="font-semibold">{tier.level}</dt>
              <dd className="heading ml-auto text-xl whitespace-nowrap">
                <span aria-hidden="true">
                  <s className="font-normal text-muted">{tier.price}&nbsp;€</s>{' '}
                  <span className="text-violette">{half}&nbsp;€</span>
                </span>
                <span className="sr-only">
                  {half} € au lieu de {tier.price} €
                </span>
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-4 text-base text-ink-soft">
        Moitié prix pour le premier client, une seule fois. Ensuite, les prix
        reprennent, et ils monteront quand j’aurai des références.
      </p>

      <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
        <Link href={CONTACT_HREF} className="btn btn-ink">
          Recevoir mon devis gratuit
        </Link>
        <Link href="/tarifs" className="btn btn-outline">
          Voir tous les prix
        </Link>
      </div>
    </div>
  );
}
