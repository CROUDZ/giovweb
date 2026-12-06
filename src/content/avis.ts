// La règle sur les avis clients. Affichée sur la page « Avis »
// (src/app/avis/page.tsx) et reprise dans la version Markdown du site
// (src/lib/markdown.ts).
//
// Elle décrit exactement ce que /admin permet de faire d'un avis : le
// reprendre sur l'accueil, ou retirer un message qui n'est pas un avis (voir
// src/lib/reviews/store.ts). Rien de plus n'existe côté code.

export const reviewRules = [
  {
    title: 'Je n’en modifie aucun',
    body: 'Ni le texte, ni la note, ni le nom, ni le lien vers le site. Ce que vous écrivez est ce qui s’affiche.',
  },
  {
    title: 'Je n’en trie aucun',
    body: 'Tous les avis reçus sont sur cette page, dans leur ordre d’arrivée. Un avis à une étoile reste à côté des autres.',
  },
  {
    title: 'Je ne les relis pas avant',
    body: 'Il n’y a pas de file d’attente : un avis déposé est en ligne aussitôt. Je le découvre en même temps que vous.',
  },
  {
    title: 'Les avis offerts restent dehors',
    body: 'J’ai eu de très bons retours, mais après avoir travaillé gratuitement. Un remerciement pour un service offert ne dit rien de sérieux sur mon travail : il n’est pas ici, même s’il m’arrangerait.',
  },
  {
    title: 'Les deux seules choses que je peux faire',
    body: 'Reprendre un avis sur la page d’accueil, et retirer un message qui n’est pas un avis (publicité, insulte, hors sujet). Rien d’autre, et c’est écrit.',
  },
  {
    title: 'Votre e-mail ne paraît pas',
    body: 'Si vous le laissez, il me sert seulement à pouvoir vous recontacter.',
  },
];
