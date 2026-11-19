import Link from 'next/link';
import BrickWall from './BrickWall';
import { CONTACT_HREF } from '@/lib/navigation';

const promises = [
  'Réponse dans la journée',
  'Devis gratuit, sans engagement',
  'Garantie d’un mois',
];

const Hero = () => (
  <section
    id="accueil"
    className="relative overflow-hidden bg-brique"
    aria-labelledby="hero-title"
  >
    <BrickWall className="absolute inset-y-0 right-0 h-full w-full md:w-[62%] opacity-60 md:opacity-100 [mask-image:linear-gradient(to_left,black_45%,transparent)]" />

    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 md:pt-28 md:pb-32">
      <p className="inline-flex items-center gap-2 text-base font-medium mb-8">
        <span
          className="size-2.5 rounded-full bg-violette animate-pulse motion-reduce:animate-none"
          aria-hidden="true"
        />
        Disponible pour de nouveaux projets
      </p>

      <h1
        id="hero-title"
        className="display text-[clamp(3rem,8vw,6.75rem)] max-w-[10ch] md:max-w-[12ch]"
      >
        L’IA accélère, je garde le volant.
      </h1>

      <p className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed">
        Giovanni, développeur web à Toulouse. Je conçois, je décide et je
        teste&nbsp;; l’IA accélère l’écriture du code. Votre site peut être prêt
        en quelques jours, à des prix de lancement.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={CONTACT_HREF} className="btn btn-ink">
          Recevoir mon devis gratuit
        </Link>
        <Link href="/comment-je-travaille" className="btn btn-outline">
          Comment je travaille
        </Link>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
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

// Étiquette accrochée au mur : le prix d'une page comme celle-ci, en accroche
// vers la vitrine
const PriceTag = () => (
  <a
    href="#vitrine"
    className="price-tag group mt-12 inline-block md:absolute md:mt-0 md:right-10 md:top-24 lg:right-16"
  >
    <span className="price-tag-body relative block w-44 rounded-2xl bg-paper px-5 pt-9 pb-5 text-center shadow-[0_18px_40px_-18px_rgba(34,23,51,0.55)] transition-colors group-hover:bg-ink group-hover:text-paper">
      <span
        className="absolute left-1/2 top-3.5 size-3.5 -translate-x-1/2 rounded-full border-2 border-ink/70 bg-brique group-hover:border-paper/70"
        aria-hidden="true"
      />
      <span className="block text-base font-medium">Cette page</span>
      <span className="display block text-6xl mt-1">30&nbsp;€</span>
      <span className="mt-3 block text-base font-semibold text-violette underline underline-offset-4 group-hover:text-brique">
        Voir les prix
      </span>
    </span>
  </a>
);

export default Hero;
