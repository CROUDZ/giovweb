import Link from 'next/link';
import { CONTACT_HREF, navItems } from '@/lib/navigation';
import { profile } from '@/lib/profile';

const Footer = () => (
  <footer className="on-dark bg-ink text-paper/85">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-white/10">
      <p className="heading text-3xl md:text-4xl text-paper">
        Votre site peut être en ligne la semaine prochaine.
      </p>
      <Link href={CONTACT_HREF} className="btn btn-brique shrink-0">
        Recevoir mon devis gratuit
      </Link>
    </div>
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-base">
      <p>© {new Date().getFullYear()} Giovanni, développeur web à Toulouse</p>
      <nav aria-label="Pied de page">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-paper">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/mentions-legales" className="hover:text-paper">
              Mentions légales
            </Link>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper"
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
