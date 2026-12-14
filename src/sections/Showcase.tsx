'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  tiers,
  chooseTier,
  launchPack,
  maintenance,
  priceLabel,
  type ShowcaseTier,
} from '@/lib/showcase';
import { projectForTier, projects } from '@/content/projets';
import { FilmFullscreen, FilmPoster } from '@/components/Film';
import { BRICK_TONES } from './BrickWall';

// Les projets qui ont un film, avec le niveau de prix qu'ils illustrent
const films = projects.flatMap((project) =>
  project.video
    ? [
        {
          project,
          film: project.video,
          tier: tiers.find((tier) => tier.id === project.tierId),
        },
      ]
    : []
);

// Une rangée de briques pour 20 € de travail : la hauteur de chaque tour
// est proportionnelle au prix.
const EUROS_PER_ROW = 20;
const BRICKS_PER_ROW = 4;
const BRICK_W = 64;
const BRICK_H = 20;
const MORTAR = 5;

const rowsFor = (price: number) =>
  Math.max(2, Math.round(price / EUROS_PER_ROW));

const Showcase = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  // Carrousel mobile : repère la carte visible pour les points de position
  useEffect(() => {
    const list = cardsRef.current;
    if (!list) return;
    const cards = [...list.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveCard(cards.indexOf(entry.target));
          }
        }
      },
      { root: list, threshold: 0.6 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const showCard = (index: number) => {
    const card = cardsRef.current?.children[index] as HTMLElement | undefined;
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    card?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
  };

  // Les tours se construisent au fil du défilement : `--r` est le nombre de
  // rangées posées, et chaque prix compte 20 € par rangée jusqu'au sien.
  // La valeur suit le défilement avec un peu d'inertie, dans les deux sens.
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const prices = [...chart.querySelectorAll<HTMLElement>('[data-price]')];
    const maxRows = Math.max(...tiers.map((tier) => rowsFor(tier.price)));
    let shown = 0;
    let target = 0;
    let frame = 0;

    const render = () => {
      chart.style.setProperty('--r', shown.toFixed(3));
      for (const el of prices) {
        const price = Number(el.dataset.price);
        const euros = Math.min(price, Math.round(shown * EUROS_PER_ROW));
        el.textContent = `${euros}\u00a0€`;
        el.dataset.done = euros === price ? 'true' : 'false';
      }
    };

    const measure = () => {
      const rect = chart.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 quand le haut du graphique entre à l'écran, 1 quand son bas
      // atteint les trois quarts de la hauteur
      const progress = (vh * 0.95 - rect.top) / (vh * 0.2 + rect.height);
      target = Math.min(Math.max(progress, 0), 1) * maxRows;
    };

    const tick = () => {
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.01) shown = target;
      render();
      frame = shown === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    measure();
    render();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="vitrine"
      className="on-dark bg-ink text-paper overflow-hidden"
      aria-labelledby="vitrine-title"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <h2
            id="vitrine-title"
            className="display text-[clamp(2.75rem,7vw,5.5rem)] text-brique max-w-[11ch]"
          >
            Combien coûte un site ?
          </h2>
          <p className="max-w-[40ch] leading-relaxed text-paper/90">
            Une rangée de briques, c’est environ {EUROS_PER_ROW} € de travail.
            Chaque niveau est illustré par un vrai projet. Au-delà du site
            simple, le prix affiché est un minimum&nbsp;: le devis gratuit fixe
            le montant.
          </p>
        </div>

        {/* Graphique : une tour de briques par niveau */}
        <div
          ref={chartRef}
          className="towers mt-10 md:mt-20 grid grid-cols-5 gap-2 sm:gap-6 items-end border-b-2 border-brique/60"
          role="img"
          aria-label={`Comparaison des prix types : ${tiers
            .map((tier) => `${tier.level}, ${priceLabel(tier)}`)
            .join(' ; ')}.`}
        >
          {tiers.map((tier) => (
            <Tower key={tier.id} tier={tier} />
          ))}
        </div>

        {/* Détail de chaque niveau, aligné sous sa tour */}
        {/* Sur mobile : carrousel horizontal, pour ne pas rallonger la page.
            « relative » contient les textes sr-only (positionnés en absolu),
            qui sinon élargissent toute la page. */}
        <ul
          ref={cardsRef}
          aria-label="Les cinq niveaux de prix"
          className="no-scrollbar relative mt-6 -mx-4 px-4 flex gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible lg:grid-cols-5 lg:gap-4"
        >
          {tiers.map((tier) => (
            <TierCard key={tier.id} tier={tier} />
          ))}
        </ul>

        {/* Position dans le carrousel (mobile seulement) */}
        <div className="mt-4 flex items-center justify-between gap-4 sm:hidden">
          <p className="text-sm text-paper/80" aria-hidden="true">
            Glissez pour voir les {tiers.length} niveaux
          </p>
          <div className="flex">
            {tiers.map((tier, index) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => showCard(index)}
                aria-label={`Voir le niveau ${tier.level}`}
                aria-current={index === activeCard ? 'true' : undefined}
                className="group grid size-8 place-items-center"
              >
                <span
                  className={cn(
                    'block h-2 rounded-full transition-all motion-reduce:transition-none',
                    index === activeCard
                      ? 'w-5 bg-brique'
                      : 'w-2 bg-paper/40 group-hover:bg-paper/70'
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 sm:mt-8">
          <Link
            href="/tarifs"
            className="font-semibold text-brique underline underline-offset-4 hover:text-paper"
          >
            Ce que comprend chaque niveau
          </Link>
        </p>

        {/* Ce qui est compris avec chaque site, quel que soit le niveau : ce
            qu'un créateur de site à faire soi-même laisse au client */}
        <div className="mt-14 md:mt-20 grid gap-8 border-t border-white/10 pt-10 md:pt-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <h3 className="display text-[clamp(2.25rem,5vw,3.5rem)] text-brique max-w-[10ch]">
              Compris avec chaque site
            </h3>
            <p className="mt-5 max-w-[36ch] leading-relaxed text-paper/90">
              Un site seul ne suffit pas à être trouvé. Je m’occupe aussi du
              reste, pour que vous n’ayez rien à configurer.
            </p>
          </div>
          <div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {launchPack.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <svg
                    viewBox="0 0 16 16"
                    className="mt-1 size-4 shrink-0 text-brique"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-white/10 pt-6 text-base leading-relaxed text-paper/85 max-w-[60ch]">
              Ensuite, au choix&nbsp;: vous payez vous-même l’hébergement et le
              nom de domaine, ou je m’en occupe pour{' '}
              <span className="font-semibold text-paper">
                {maintenance.price}&nbsp;€ par mois
              </span>
              , mises à jour et petites retouches comprises.
            </p>
          </div>
        </div>

        {/* Les films : à ce prix-là, voilà ce que ça donne. Ils s'ouvrent en
            plein écran, par-dessus la page. */}
        <div className="mt-14 md:mt-24 border-t border-white/10 pt-10 md:pt-16">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <h3 className="display text-[clamp(2.25rem,5vw,3.5rem)] text-brique max-w-[9ch]">
                Les projets en film
              </h3>
              <p className="mt-5 max-w-[34ch] leading-relaxed text-paper/90">
                Le résultat en images, avec le son. La lecture s’ouvre en plein
                écran, sur toute la place qu’il faut.
              </p>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2">
              {films.map(({ project, film, tier }) => (
                <li key={project.slug}>
                  <FilmFullscreen
                    film={film}
                    name={project.name}
                    className="group block w-full text-left"
                    track={`film:${project.slug}`}
                  >
                    <FilmPoster
                      film={film}
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
                    />
                    {/* Deux lignes réservées au nom : les légendes des
                        vignettes restent alignées entre elles */}
                    <span className="heading mt-3 block text-xl sm:min-h-[2.7rem]">
                      <span className="sr-only">Voir le film&nbsp;: </span>
                      {project.name}
                    </span>
                  </FilmFullscreen>
                  <p className="mt-1 text-base text-paper/70">
                    {film.duration}
                    {tier && (
                      <>
                        {' '}
                        · Niveau «&nbsp;{tier.level}&nbsp;», {priceLabel(tier)}
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-base">
                    <Link
                      href={`/projets/${project.slug}`}
                      className="text-brique underline underline-offset-4 hover:text-paper"
                    >
                      L’étude de cas
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Tower = ({ tier }: { tier: ShowcaseTier }) => {
  const rows = rowsFor(tier.price);
  const width = BRICKS_PER_ROW * (BRICK_W + MORTAR) - MORTAR;
  const height = rows * (BRICK_H + MORTAR);
  const step = BRICK_W + MORTAR;

  return (
    <div className="tower flex flex-col items-center">
      {/* « dès » au-dessus du montant : sur mobile, les cinq prix tiennent
          côte à côte sans s'élargir */}
      <p
        className="tower-price display text-[clamp(1.2rem,4.5vw,3rem)] text-paper whitespace-nowrap tabular-nums text-center"
        style={{ '--n': rows } as CSSProperties}
      >
        {tier.from && (
          <span className="block font-sans text-sm font-semibold text-brique md:text-base">
            dès
          </span>
        )}
        <span data-price={tier.price}>{tier.price} €</span>
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-3 w-full max-w-[11rem]"
        style={{ aspectRatio: `${width} / ${height}` }}
        aria-hidden="true"
      >
        {Array.from({ length: rows }, (_, i) => {
          // i = 0 est la rangée du bas : elle est posée en premier
          const y = height - (i + 1) * (BRICK_H + MORTAR) + MORTAR;
          const offset = i % 2 === 0 ? 0 : -step / 2;
          return (
            <g
              key={i}
              className="tower-row"
              style={{ '--i': i } as CSSProperties}
            >
              {Array.from({ length: BRICKS_PER_ROW + 1 }, (_, col) => {
                const x = offset + col * step;
                const left = Math.max(0, x);
                const right = Math.min(width, x + BRICK_W);
                if (right - left < 4) return null;
                return (
                  <rect
                    key={col}
                    x={left}
                    y={y}
                    width={right - left}
                    height={BRICK_H}
                    rx={1.5}
                    fill={
                      BRICK_TONES[
                        (i * 7 + col * 13 + tier.price) % BRICK_TONES.length
                      ]
                    }
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const TierCard = ({ tier }: { tier: ShowcaseTier }) => {
  const project = projectForTier(tier.id);

  return (
    <li
      className={cn(
        'relative flex flex-col rounded-2xl border p-5 sm:p-6 lg:p-5 w-[78%] max-w-[18rem] shrink-0 snap-start sm:w-auto sm:max-w-none',
        tier.current
          ? 'border-brique/70 bg-brique/10'
          : 'border-white/15 bg-ink-soft'
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="heading text-2xl whitespace-nowrap">{tier.level}</h3>
        {/* Sur grand écran, le prix est déjà affiché au-dessus de la tour */}
        <p className="heading text-2xl text-brique whitespace-nowrap lg:hidden">
          {priceLabel(tier)}
        </p>
      </div>
      <p className="mt-2 text-base text-paper/80">{tier.delay}</p>

      <p className="mt-4 text-base">
        {tier.current ? (
          <a
            href="#accueil"
            className="text-brique underline underline-offset-4 hover:text-paper"
          >
            Comme cette page
          </a>
        ) : project ? (
          <Link
            href={`/projets/${project.slug}`}
            className="text-brique underline underline-offset-4 hover:text-paper"
          >
            Ex.&nbsp;: {project.name}
          </Link>
        ) : null}
      </p>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={() => chooseTier(tier)}
          data-track={`niveau:${tier.id}`}
          className="btn btn-brique w-full whitespace-nowrap lg:px-3"
        >
          Je veux ce niveau
        </button>
      </div>
    </li>
  );
};

export default Showcase;
