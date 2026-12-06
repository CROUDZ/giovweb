import { SITE_URL, availability, profile } from '@/lib/profile';
import { absolute, markdownDocs, markdownPath } from '@/lib/markdown';
import { tiers } from '@/lib/showcase';

// Sommaire du site pour les modèles de langage (format llmstxt.org) :
// une ligne par page, avec le lien vers sa version Markdown.

export const dynamic = 'force-static';

const entry = (path: string) => {
  const doc = markdownDocs.find((item) => item.path === path);
  if (!doc) return '';
  return `- [${doc.title}](${absolute(markdownPath(doc.path))}) : ${doc.description}`;
};

const lines = (paths: string[]) => paths.map(entry).filter(Boolean).join('\n');

export function GET() {
  const projectPaths = markdownDocs
    .map((doc) => doc.path)
    .filter((path) => path.startsWith('/projets/'));

  const body = [
    `# ${profile.name}, ${profile.jobTitle.toLowerCase()} à ${profile.city}`,
    `> Sites vitrines, boutiques en ligne et applications web, à partir de ${Math.min(...tiers.map((tier) => tier.price))} €. Ingénierie assistée par IA : Giovanni conçoit, décide, relit et teste ; l’IA accélère l’écriture du code.`,
    [
      `- Devis gratuit et sans engagement, réponse dans la journée : ${absolute('/#contact')}`,
      `- ${availability.long}`,
      '- Langues : français, un peu d’anglais. Travail à distance, rencontres possibles autour de Toulouse.',
      `- Chaque page du site existe en Markdown : ajoutez « .md » à son adresse, ou envoyez l’en-tête « Accept: text/markdown ».`,
      `- Tout le site en un seul fichier : ${absolute('/llms-full.txt')}`,
    ].join('\n'),
    '## Pages',
    lines([
      '/',
      '/tarifs',
      '/projets',
      '/comment-je-travaille',
      '/avis',
      '/parcours',
    ]),
    '## Études de cas',
    lines(projectPaths),
    '## Optionnel',
    lines(['/mentions-legales']),
    `## Contact\n- E-mail : ${profile.email}\n- Formulaire : ${absolute('/#contact')}\n- GitHub : ${profile.github}\n- Site : ${SITE_URL}`,
  ].join('\n\n');

  return new Response(`${body}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
