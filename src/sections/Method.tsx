import Link from 'next/link';
import { steps, practicalInfo } from '@/content/methode';

const Method = () => (
  <section
    id="methode"
    className="bg-white/60 border-y border-line"
    aria-labelledby="methode-title"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28">
      <h2
        id="methode-title"
        className="heading text-[clamp(2.25rem,5vw,3.75rem)] max-w-[18ch]"
      >
        Comment se déroule un projet
      </h2>

      {/* Mobile : le numéro en marge, à côté du texte ; ensuite en grand au-dessus */}
      <ol className="mt-8 md:mt-16 grid gap-7 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 sm:block"
          >
            <span
              className="display row-span-2 block text-5xl text-violette sm:text-7xl"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <h3 className="heading text-2xl sm:mt-4">{step.title}</h3>
            <p className="mt-2 sm:mt-3 text-base leading-relaxed text-muted">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-10 md:mt-12 max-w-[60ch] leading-relaxed">
        Pendant le développement, l’IA m’aide à écrire le code. Ce que je lui
        confie, ce que je garde pour moi et comment je vérifie son
        travail&nbsp;:{' '}
        <Link
          href="/comment-je-travaille"
          className="font-semibold text-violette underline underline-offset-4 hover:text-ink"
        >
          tout est expliqué ici
        </Link>
        .
      </p>

      <h3 className="heading text-2xl mt-12 md:mt-20">Bon à savoir</h3>
      <dl className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {practicalInfo.map((info) => (
          <div key={info.title} className="border-t border-line py-3 md:py-4">
            <dt className="font-semibold text-violette">{info.title}</dt>
            <dd className="mt-1 text-base leading-relaxed text-muted">
              {info.description}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Method;
