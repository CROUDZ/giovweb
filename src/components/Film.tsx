'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { CloseIcon, PlayIcon } from '@/components/icons';
import type { Project } from '@/content/projets';

// Les films de présentation : les mêmes fichiers partout (la vitrine de
// l'accueil et les études de cas), et un lecteur qui prend tout l'écran.

export type Film = NonNullable<Project['video']>;

// Les sources d'un film, de la plus lourde à la plus légère : le navigateur
// prend la première qu'il sait lire et qui correspond à la taille de l'écran
export const FilmSources = ({ base }: { base: string }) => (
  <>
    <source
      src={`${base}-1080p.webm`}
      type="video/webm"
      media="(min-width: 1024px)"
    />
    <source
      src={`${base}-1080p.mp4`}
      type="video/mp4"
      media="(min-width: 1024px)"
    />
    <source src={`${base}-720p.mp4`} type="video/mp4" />
  </>
);

// Un bouton — son contenu est libre : une étiquette ou une vignette — qui
// ouvre le film par-dessus la page. Le vrai plein écran du navigateur est
// demandé quand il existe ; sinon la boîte occupe déjà l'écran entier.
export const FilmFullscreen = ({
  film,
  name,
  className,
  track,
  children,
}: {
  film: Film;
  name: string;
  className?: string;
  // Nom de l'action comptée dans les statistiques à l'ouverture
  track?: string;
  children: ReactNode;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ouvert, setOuvert] = useState(false);

  // Le film n'est monté qu'une fois la boîte ouverte : tant qu'on n'a pas
  // cliqué, rien n'est téléchargé. La lecture part toute seule, puisque c'est
  // ce qu'on vient de demander.
  useEffect(() => {
    if (!ouvert) return;
    videoRef.current?.play().catch(() => {});
  }, [ouvert]);

  const ouvrir = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    setOuvert(true);
    dialog.requestFullscreen?.().catch(() => {});
  };

  // Fermeture par le bouton, par la touche Échap ou par un clic sur le fond
  const fermer = () => dialogRef.current?.close();

  const auRevoir = () => {
    setOuvert(false);
    if (document.fullscreenElement === dialogRef.current) {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={ouvrir}
        className={className}
        data-track={track}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        onClose={auRevoir}
        onClick={(e) => {
          if (e.target === dialogRef.current) fermer();
        }}
        aria-label={`Film de présentation : ${name}`}
        className="on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/90"
      >
        {ouvert && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
              <p className="heading text-lg sm:text-2xl">
                {name}
                <span className="text-paper/60"> · {film.duration}</span>
              </p>
              <button
                type="button"
                onClick={fermer}
                className="btn btn-ghost-light shrink-0 px-4 py-2"
              >
                Fermer
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Un clic à côté du film le ferme, comme sur le fond */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) fermer();
              }}
              className="flex min-h-0 flex-1 items-center justify-center p-4 pt-0 sm:p-6 sm:pt-0"
            >
              <video
                ref={videoRef}
                controls
                playsInline
                preload="auto"
                poster={`${film.base}-poster.webp`}
                className="max-h-full max-w-full rounded-lg"
                aria-label={`Film de présentation : ${name}`}
              >
                <FilmSources base={film.base} />
              </video>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};

// La vignette : l'image d'attente du film, avec le bouton de lecture posé
// dessus. Elle vit dans un bouton, donc tout est en `span`.
export const FilmPoster = ({ film, sizes }: { film: Film; sizes: string }) => (
  <span
    className={cn(
      'relative block overflow-hidden rounded-xl border border-white/15 bg-ink-soft',
      film.cadrage === 'paysage' ? 'aspect-video' : 'aspect-[3/4]'
    )}
  >
    <Image
      src={`${film.base}-poster.webp`}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-[scale] duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
    />
    <span className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/5" />
    <span className="absolute inset-0 grid place-items-center">
      <span className="grid size-14 place-items-center rounded-full bg-brique text-ink shadow-[0_10px_30px_-10px_rgba(34,23,51,0.8)] transition-[scale] group-hover:scale-110 motion-reduce:transition-none sm:size-16">
        {/* Le triangle, décalé d'un cheveu pour paraître centré */}
        <PlayIcon className="ml-0.5 size-6 sm:size-7" aria-hidden="true" />
      </span>
    </span>
  </span>
);
