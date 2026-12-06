import Link from 'next/link';
import { navItems } from '@/lib/navigation';
import { profile } from '@/lib/profile';

// Pas d'appel à l'action ici : chaque page en a déjà un juste au-dessus
// (formulaire de l'accueil, bandeau des pages intérieures)
const Footer = () => (
  <footer className="on-dark bg-ink text-paper/85">
    <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-28 md:py-8 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between text-base">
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
            <Link href="/avis" className="inline-block py-2.5 hover:text-paper">
              Avis
            </Link>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block py-2.5 hover:text-paper"
            >
              {profile.email}
            </a>
          </li>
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
