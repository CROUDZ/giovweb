// Liens de la navigation principale. Les ancres pointent vers l'accueil
// (« /#… ») pour fonctionner depuis toutes les pages.
export const navItems = [
  { href: '/#vitrine', label: 'Prix' },
  { href: '/projets', label: 'Projets' },
  { href: '/comment-je-travaille', label: 'Méthode' },
  { href: '/#parcours', label: 'Parcours' },
  { href: '/#assistant', label: 'Assistant' },
];

export const CONTACT_HREF = '/#contact';

// Lien de la page courante (les ancres ne comptent pas comme une page)
export const isCurrent = (href: string, pathname: string) =>
  !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));
