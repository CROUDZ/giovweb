import type { CSSProperties } from 'react';
import Link from 'next/link';
import HeroWall from './HeroWall';
import { CONTACT_HREF } from '@/lib/navigation';

// Les trois craintes d'un client qui n'a jamais fait faire de site : attendre,
// s'engager, payer pour rien
const promises = [
  'Réponse dans la journée',
  'Devis gratuit, sans engagement',
  'Rien à payer avant la livraison',
];

const TITLE = 'Un site qui vous amène des clients.';

// Le titre arrive fin et large, puis chaque lettre se resserre jusqu'au gras
// condensé, l'une après l'autre. Rien n'est masqué au départ : le texte est
// lisible dès le premier affichage. La lettre fine est un calque (data-l) qui
// s'efface pendant que la grasse apparaît : on n'anime ni la graisse ni la
// largeur de la police, ce qui obligerait à recalculer la page à chaque image.
const TightenedText = ({ text }: { text: string }) => {
  let index = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="whitespace-nowrap">
              {[...word].map((letter) => (
                <span
                  key={index}
                  className="tighten"
                  data-l={letter}
                  style={{ '--i': index++ } as CSSProperties}
                >
                  <span className="tighten-ink">{letter}</span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
};

const Hero = () => (
  <section
    id="accueil"
    className="relative overflow-hidden bg-brique"
    aria-labelledby="hero-title"
  >
    {/* Sur mobile, le mur reste dans le coin supérieur droit : le texte garde
        un fond uni et lisible */}
    <HeroWall className="absolute inset-y-0 right-0 h-full w-full md:w-[62%] opacity-50 md:opacity-100 [mask-image:linear-gradient(to_bottom_left,black_8%,transparent_45%)] md:[mask-image:linear-gradient(to_left,black_45%,transparent)]" />

    <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-14 md:pt-28 md:pb-32">
      <p className="inline-flex items-center gap-2 text-base font-medium mb-6 md:mb-8">
        <span
          className="size-2.5 rounded-full bg-violette animate-pulse motion-reduce:animate-none"
          aria-hidden="true"
        />
        Disponible pour de nouveaux projets
      </p>

      <h1
        id="hero-title"
        className="display text-[clamp(3rem,13vw,6.75rem)] max-w-[11ch] md:max-w-[12ch]"
      >
        <TightenedText text={TITLE} />
      </h1>

      <p className="mt-6 md:mt-8 max-w-[38ch] text-lg md:text-xl leading-relaxed">
        Giovanni, développeur web à Toulouse. Votre site, votre adresse e-mail
        pro et votre fiche Google, prêts en quelques jours&nbsp;: vous n’avez
        rien à gérer.
      </p>

      <div className="mt-8 md:mt-10 grid gap-3 sm:flex sm:flex-wrap">
        <Link
          href={CONTACT_HREF}
          className="btn btn-ink"
          data-track="devis:accueil"
        >
          Recevoir mon devis gratuit
        </Link>
        <Link
          href="/projets"
          className="btn btn-outline"
          data-track="projets:accueil"
        >
          Voir mes projets
        </Link>
      </div>

      <ul className="mt-6 md:mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6 text-base font-medium">
        {promises.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-2">
            <svg
              viewBox="0 0 16 16"
              className="size-4 text-violette"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8.5l3 3 7-7" />
            </svg>
            {promise}
          </li>
        ))}
      </ul>

      <PriceTag />
    </div>
  </section>
);

// Étiquette du prix d'une page comme celle-ci, en accroche vers la vitrine.
// Sur mobile, une étiquette horizontale compacte ; à partir de la tablette,
// elle pend à un clou sur le mur de briques.
const PriceTag = () => (
  <a
    href="#vitrine"
    data-track="prix:etiquette"
    className="price-tag group mt-8 inline-block md:absolute md:mt-0 md:right-10 md:top-24 lg:right-16"
  >
    <span className="price-tag-body relative flex items-center gap-4 rounded-2xl bg-paper px-5 py-3 shadow-[0_18px_40px_-18px_rgba(34,23,51,0.55)] transition-colors group-hover:bg-ink group-hover:text-paper md:block md:w-44 md:px-5 md:pt-9 md:pb-5 md:text-center">
      <span
        className="absolute left-1/2 top-3.5 hidden size-3.5 -translate-x-1/2 rounded-full border-2 border-ink/70 bg-brique group-hover:border-paper/70 md:block"
        aria-hidden="true"
      />
      <span className="block text-base font-medium">Cette page</span>
      <span className="display block text-4xl md:text-6xl md:mt-1">
        30&nbsp;€
      </span>
      <span className="block text-base font-semibold text-violette underline underline-offset-4 group-hover:text-brique md:mt-3">
        Voir les prix
      </span>
    </span>
  </a>
);

export default Hero;
