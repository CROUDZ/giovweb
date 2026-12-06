// Liens de la navigation principale : une page chacun. L'accueil reste
// court (accroche, prix, assistant, contact), le détail est dans ces pages.
export const navItems = [
  { href: '/tarifs', label: 'Prix' },
  { href: '/projets', label: 'Projets' },
  { href: '/comment-je-travaille', label: 'Méthode' },
  { href: '/parcours', label: 'Parcours' },
];

export const CONTACT_HREF = '/#contact';

// Lien de la page courante (les ancres ne comptent pas comme une page)
export const isCurrent = (href: string, pathname: string) =>
  !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));
