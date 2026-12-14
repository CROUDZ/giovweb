'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  launchPack,
  maintenance,
  priceLabel,
  tiers,
  tierContactHref,
} from '@/lib/showcase';

// Les prix en détail, sur la page /tarifs : chaque niveau, ce qu'il
// comprend, l'accueil du site en vidéo et d'où viennent ces prix.

const PriceDetails = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const detailsRef = useRef<HTMLUListElement>(null);
  const current = tiers.find((tier) => tier.current);

  // Les niveaux sont repliés sur mobile (la liste est longue), et tous
  // dépliés dès qu'il y a la place de les afficher en grille
  useEffect(() => {
    if (!window.matchMedia('(min-width: 640px)').matches) return;
    detailsRef.current
      ?.querySelectorAll('details')
      .forEach((details) => (details.open = true));
  }, []);

  // La vidéo ne se charge et ne tourne que lorsqu'elle est visible
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="prix"
      className="on-dark bg-ink text-paper scroll-mt-32"
      aria-labelledby="prix-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-24">
        <h2
          id="prix-title"
          className="heading text-[clamp(2.25rem,5vw,3.75rem)]"
        >
          Les cinq niveaux
        </h2>

        <ul
          ref={detailsRef}
          className="mt-6 sm:mt-12 grid sm:gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
        >
          {tiers.map((tier) => (
            <li key={tier.id}>
              <details className="group border-b border-white/10 sm:border-0">
                <summary
                  // En grille, tout reste déplié : pas de repli au clic
                  onClick={(e) => {
                    if (window.matchMedia('(min-width: 640px)').matches)
                      e.preventDefault();
                  }}
                  className="flex cursor-pointer items-baseline justify-between gap-3 py-4 sm:cursor-default sm:border-b sm:border-brique/50 sm:pt-0 sm:pb-3"
                >
                  <span className="heading text-2xl">{tier.level}</span>
                  <span className="flex items-baseline gap-3">
                    <span className="heading text-2xl text-brique">
                      {priceLabel(tier)}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      className="chevron size-4 self-center text-paper/80 transition-transform motion-reduce:transition-none sm:hidden"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </span>
                </summary>
                <div className="pb-6 sm:pb-0">
                  <p className="sm:mt-4 text-base leading-relaxed text-paper/85">
                    {tier.summary}
                  </p>
                  <p className="mt-4 text-base font-semibold">Typiquement</p>
                  <ul className="mt-2 space-y-1.5 text-base text-paper/85">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brique"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-base text-paper/85">
                    Délai&nbsp;: {tier.delay.toLowerCase()}
                  </p>
                  <Link
                    href={tierContactHref(tier)}
                    data-track={`niveau:${tier.id}`}
                    className="mt-5 inline-block font-semibold text-brique underline underline-offset-4 hover:text-paper"
                  >
                    Je veux ce niveau
                  </Link>
                </div>
              </details>
            </li>
          ))}
        </ul>

        {/* L'accueil de ce site, en vidéo */}
        <div className="mt-14 md:mt-28 grid grid-cols-[minmax(0,1fr)] gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div className="rounded-xl overflow-hidden border border-white/15 bg-ink-soft shadow-[0_30px_80px_-30px_rgba(239,164,143,0.35)]">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster="/videos/showreel-poster.webp"
              width={1920}
              height={1080}
              className="block w-full h-auto"
              aria-label="Présentation animée de ce site"
            >
              <source
                src="/videos/showreel-1080p.webm"
                type="video/webm"
                media="(min-width: 1024px)"
              />
              <source src="/videos/showreel-720p.mp4" type="video/mp4" />
            </video>
          </div>

          <div>
            <h3 className="display text-[clamp(2.25rem,5vw,4rem)] text-brique max-w-[12ch]">
              L’accueil de ce site&nbsp;: {current?.price ?? 30}&nbsp;€
            </h3>
            <p className="mt-6 leading-relaxed text-paper/90 max-w-[44ch]">
              Le design sur mesure, la version mobile, le formulaire de contact
              et la mise en ligne. Livré en deux jours environ.
            </p>
            <p className="mt-4 text-base text-paper/85 max-w-[44ch]">
              Compris, comme ici&nbsp;: des statistiques de visite sans cookies
              dans un tableau de bord privé. En option&nbsp;: un assistant IA
              qui répond à vos clients.
            </p>
            {current && (
              <Link
                href={tierContactHref(current)}
                data-track={`niveau:${current.id}`}
                className="btn btn-brique mt-8 w-full sm:w-auto"
              >
                Je veux le même
              </Link>
            )}
          </div>
        </div>

        <div className="mt-14 md:mt-28 grid gap-10 border-t border-white/10 pt-10 md:pt-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="heading text-2xl text-brique">
              Compris avec chaque site
            </h3>
            <ul className="mt-3 space-y-1.5 text-paper/90">
              {launchPack.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brique"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="heading text-2xl text-brique">Après la livraison</h3>
            <p className="mt-3 leading-relaxed text-paper/90 max-w-[52ch]">
              Au choix&nbsp;: vous payez vous-même l’hébergement et le nom de
              domaine, qui restent à votre nom, ou je m’en occupe pour{' '}
              {maintenance.price}&nbsp;€ par mois, sans engagement.
            </p>
            <ul className="mt-3 space-y-1.5 text-base text-paper/85">
              {maintenance.includes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brique"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="heading text-2xl text-brique">Des prix types</h3>
            <p className="mt-3 leading-relaxed text-paper/90 max-w-[52ch]">
              Le prix dépend de la quantité de travail, pas de votre domaine. Un
              site de restaurant et un site d’association peuvent coûter
              exactement pareil, et deux sites du même secteur peuvent avoir des
              prix très différents. Au-delà du site simple, le prix affiché est
              un minimum. Votre devis est gratuit et précis.
            </p>
          </div>
          <div>
            <h3 className="heading text-2xl text-brique">
              Pourquoi si peu cher&nbsp;?
            </h3>
            <p className="mt-3 leading-relaxed text-paper/90 max-w-[52ch]">
              Je lance mon activité&nbsp;: les premiers clients profitent de
              tarifs de lancement. Je travaille seul, sans intermédiaire ni
              locaux à payer. L’IA me fait gagner du temps sur l’écriture du
              code, mais elle ne décide de rien&nbsp;: la conception, les tests
              et la mise en ligne restent mon travail.{' '}
              <Link
                href="/comment-je-travaille"
                className="underline underline-offset-4 hover:text-brique"
              >
                Comment je travaille
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceDetails;
