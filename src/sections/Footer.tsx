import Link from 'next/link';
import { CONTACT_HREF, navItems } from '@/lib/navigation';
import { profile } from '@/lib/profile';

const Footer = () => (
  <footer className="on-dark bg-ink text-paper/85">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-white/10">
      <p className="heading text-3xl md:text-4xl text-paper">
        Votre site peut être en ligne la semaine prochaine.
      </p>
      <Link
        href={CONTACT_HREF}
        className="btn btn-brique shrink-0 w-full md:w-auto"
      >
        Recevoir mon devis gratuit
      </Link>
    </div>
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-28 md:py-8 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between text-base">
      <p>© {new Date().getFullYear()} Giovanni, développeur web à Toulouse</p>
      <nav aria-label="Pied de page">
        <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block py-2.5 hover:text-paper"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/mentions-legales"
              className="inline-block py-2.5 hover:text-paper"
            >
              Mentions légales
            </Link>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2.5 hover:text-paper"
            >
              GitHub<span className="sr-only"> (nouvel onglet)</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;
