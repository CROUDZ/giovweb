'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { tiers, chooseTier } from '@/lib/showcase';

// Tout le détail, placé après le formulaire de contact pour garder
// un chemin court jusqu'à la prise de contact.

const links = [
  { href: '#prix-detail', label: 'Les prix en détail' },
  { href: '#services', label: 'Services' },
  { href: '#methode', label: 'Méthode' },
  { href: '#parcours', label: 'Parcours et avis' },
  { href: '/projets', label: 'Études de cas' },
  { href: '#assistant', label: 'Poser une question' },
];

const MoreInfo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const detailsRef = useRef<HTMLUListElement>(null);
  const current = tiers.find((tier) => tier.current);

  // Les prix en détail sont repliés sur mobile (la liste est longue), et
  // tous dépliés dès qu'il y a la place de les afficher en grille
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
      id="en-savoir-plus"
      className="on-dark bg-ink text-paper"
      aria-labelledby="en-savoir-plus-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28">
        <h2
          id="en-savoir-plus-title"
          className="heading text-[clamp(2.25rem,5vw,3.75rem)]"
        >
          En savoir plus
        </h2>
        <nav aria-label="Sections détaillées" className="mt-6">
          {/* Une seule ligne qui défile sur mobile, plusieurs lignes ensuite */}
          <ul className="no-scrollbar -mx-4 px-4 flex gap-2 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block whitespace-nowrap rounded-full border border-white/25 px-4 py-2 text-base hover:border-brique hover:text-brique transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ce site, en vidéo */}
        <div className="mt-10 md:mt-20 grid grid-cols-[minmax(0,1fr)] gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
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
              Une page comme{' '}
              <span className="whitespace-nowrap">celle-ci&nbsp;:</span>{' '}
              {current?.price ?? 30}&nbsp;€
            </h3>
            <p className="mt-6 leading-relaxed text-paper/90 max-w-[44ch]">
              Le design sur mesure, la version mobile, le formulaire de contact
              et la mise en ligne, comme l’accueil de ce site. Livré en deux
              jours environ.
            </p>
            <p className="mt-4 text-base text-paper/85 max-w-[44ch]">
              En option, comme ici&nbsp;: un assistant IA qui répond à vos
              clients, des statistiques de visite sans cookies et un tableau de
              bord privé.
            </p>
            {current && (
              <button
                type="button"
                onClick={() => chooseTier(current)}
                className="btn btn-brique mt-8 w-full sm:w-auto"
              >
                Je veux le même
              </button>
            )}
          </div>
        </div>

        {/* Les prix en détail */}
        <div
          id="prix-detail"
          className="mt-14 md:mt-28 scroll-mt-[4.5rem] border-t border-white/10 pt-10 md:pt-12"
        >
          <h3 className="heading text-3xl md:text-4xl">Les prix en détail</h3>

          <ul
            ref={detailsRef}
            className="mt-6 sm:mt-10 grid sm:gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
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
                        {tier.price}&nbsp;€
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
                  </div>
                </details>
              </li>
            ))}
          </ul>

          <div className="mt-10 sm:mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h4 className="heading text-2xl text-brique">Des prix types</h4>
              <p className="mt-3 leading-relaxed text-paper/90 max-w-[52ch]">
                Le prix dépend de la quantité de travail, pas de votre domaine.
                Un site de restaurant et un site d’association peuvent coûter
                exactement pareil, et deux sites du même secteur peuvent avoir
                des prix très différents. Votre devis est gratuit et précis.
              </p>
            </div>
            <div>
              <h4 className="heading text-2xl text-brique">
                Pourquoi si peu cher&nbsp;?
              </h4>
              <p className="mt-3 leading-relaxed text-paper/90 max-w-[52ch]">
                Je lance mon activité&nbsp;: les premiers clients profitent de
                tarifs de lancement. Je travaille seul, sans intermédiaire ni
                locaux à payer. L’IA me fait gagner du temps sur l’écriture du
                code, mais elle ne décide de rien&nbsp;: la conception, les
                tests et la mise en ligne restent mon travail.{' '}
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
      </div>
    </section>
  );
};

export default MoreInfo;
