import { markdownDocs, renderMarkdown } from '@/lib/markdown';

// Tout le site en un seul fichier Markdown, pour les agents qui préfèrent
// une seule requête au parcours page par page.

export const dynamic = 'force-static';

export function GET() {
  const body = markdownDocs.map(renderMarkdown).join('\n\n');

  return new Response(`${body}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
