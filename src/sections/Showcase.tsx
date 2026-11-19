'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { tiers, chooseTier, type ShowcaseTier } from '@/lib/showcase';
import { projectForTier, type Project } from '@/content/projets';
import { Text } from '@/components/Todo';
import { todo } from '@/lib/todo';
import { BRICK_TONES } from './BrickWall';

// Une rangée de briques pour 20 € de travail : la hauteur de chaque tour
// est proportionnelle au prix.
const EUROS_PER_ROW = 20;
const BRICKS_PER_ROW = 4;
const BRICK_W = 64;
const BRICK_H = 20;
const MORTAR = 5;
const ROW_DELAY = 45;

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

  // Les tours se construisent quand le graphique arrive à l'écran
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    chart.classList.add('is-waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        chart.classList.add('is-built');
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="vitrine"
      className="on-dark bg-ink text-paper overflow-hidden"
      aria-labelledby="vitrine-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <h2
            id="vitrine-title"
            className="display text-[clamp(2.75rem,7vw,5.5rem)] text-brique max-w-[11ch]"
          >
            Combien coûte un site ?
          </h2>
          <p className="max-w-[44ch] leading-relaxed text-paper/90">
            Des prix types, chacun illustré par un projet réel. Ils suivent la
            quantité de travail, pas votre domaine. Une rangée de briques, c’est
            environ {EUROS_PER_ROW} €.
          </p>
        </div>

        {/* Graphique : une tour de briques par niveau */}
        <div
          ref={chartRef}
          className="towers mt-10 md:mt-20 grid grid-cols-5 gap-2 sm:gap-6 items-end border-b-2 border-brique/60"
          role="img"
          aria-label={`Comparaison des prix types : ${tiers
            .map((tier) => `${tier.level}, ${tier.price} €`)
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
    <div className="flex flex-col items-center">
      <p
        className="tower-price display text-[clamp(1.2rem,4.5vw,3rem)] text-paper whitespace-nowrap"
        style={{ animationDelay: `${rows * ROW_DELAY}ms` }}
      >
        {tier.price} €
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
              style={{ animationDelay: `${i * ROW_DELAY}ms` }}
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
        'relative flex flex-col rounded-2xl border p-5 sm:p-6 lg:p-5 w-[82%] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none',
        tier.current
          ? 'border-brique/70 bg-brique/10'
          : 'border-white/15 bg-ink-soft'
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="heading text-2xl whitespace-nowrap">{tier.level}</h3>
        {/* Sur grand écran, le prix est déjà affiché au-dessus de la tour */}
        <p className="heading text-2xl text-brique whitespace-nowrap lg:hidden">
          {tier.price} €
        </p>
      </div>
      <p className="mt-1 text-base text-paper/80">
        {tier.current ? 'L’accueil de ce site' : `Exemple : ${project?.name}`}
      </p>

      <p className="mt-3 text-base leading-relaxed text-paper/90">
        {tier.short}
      </p>

      <dl className="mt-5 space-y-1 text-base">
        <div className="flex flex-wrap justify-between gap-x-3">
          <dt className="text-paper/80">Délai</dt>
          <dd className="whitespace-nowrap">{tier.delay}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-6 flex flex-col gap-3">
        <TierLinks tier={tier} project={project} />
        <button
          type="button"
          onClick={() => chooseTier(tier)}
          className="btn btn-brique w-full whitespace-nowrap lg:px-3"
        >
          Je veux ce niveau
        </button>
      </div>
    </li>
  );
};

const TierLinks = ({
  tier,
  project,
}: {
  tier: ShowcaseTier;
  project?: Project;
}) => {
  if (tier.current) {
    return (
      <a
        href="#accueil"
        className="py-2 text-base font-medium text-center text-brique underline underline-offset-4 hover:text-paper"
      >
        Vous êtes dessus
      </a>
    );
  }
  if (!project) return null;

  // Le premier lien vers le site (réel ou démo), s'il existe déjà
  const siteLink = project.links.find((link) => link.label.startsWith('Voir'));

  return (
    <>
      {siteLink?.url ? (
        <a
          href={siteLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost-light w-full"
        >
          {siteLink.label}
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      ) : siteLink ? (
        <Text className="text-left">
          {todo(`lien « ${siteLink.label} » de ${project.name}`)}
        </Text>
      ) : (
        <p className="text-base text-center text-paper/80">
          {project.status === 'arrêté' ? 'Site arrêté' : ''}
        </p>
      )}
      <Link
        href={`/projets/${project.slug}`}
        className="py-2 text-base font-medium text-center text-brique underline underline-offset-4 hover:text-paper"
      >
        Lire l’étude de cas
        <span className="sr-only"> : {project.name}</span>
      </Link>
    </>
  );
};

export default Showcase;
