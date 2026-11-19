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
  const current = tiers.find((tier) => tier.current);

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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 md:py-28">
        <h2
          id="en-savoir-plus-title"
          className="heading text-[clamp(2.25rem,5vw,3.75rem)]"
        >
          En savoir plus
        </h2>
        <nav aria-label="Sections détaillées" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block rounded-full border border-white/20 px-4 py-2 text-base hover:border-brique hover:text-brique transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ce site, en vidéo */}
        <div className="mt-16 md:mt-20 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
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
              Une page comme celle-ci&nbsp;: {current?.price ?? 30}&nbsp;€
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
                className="btn btn-brique mt-8"
              >
                Je veux le même
              </button>
            )}
          </div>
        </div>

        {/* Les prix en détail */}
        <div
          id="prix-detail"
          className="mt-20 md:mt-28 scroll-mt-[4.5rem] border-t border-white/10 pt-12"
        >
          <h3 className="heading text-3xl md:text-4xl">Les prix en détail</h3>

          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {tiers.map((tier) => (
              <li key={tier.id}>
                <p className="flex items-baseline justify-between gap-3 border-b border-brique/50 pb-3">
                  <span className="heading text-2xl">{tier.level}</span>
                  <span className="heading text-2xl text-brique">
                    {tier.price}&nbsp;€
                  </span>
                </p>
                <p className="mt-4 text-base leading-relaxed text-paper/85">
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
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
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
