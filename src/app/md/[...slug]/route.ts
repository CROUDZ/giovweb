import {
  absolute,
  getMarkdownDoc,
  markdownDocs,
  renderMarkdown,
} from '@/lib/markdown';

// Les pages en Markdown : /md/index, /md/tarifs, /md/projets/cnvl…
// Elles sont servies sous deux adresses, via src/proxy.ts :
// - /index.md, /tarifs.md, /projets/cnvl.md
// - l'adresse de la page HTML, si la requête demande « Accept: text/markdown »
// L'en-tête Link « canonical » renvoie vers la page HTML : les moteurs de
// recherche n'indexent pas deux fois le même contenu.

export const dynamicParams = false;

export function generateStaticParams() {
  return markdownDocs.map((doc) => ({
    slug: doc.path === '/' ? ['index'] : doc.path.slice(1).split('/'),
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const slug = (await params).slug.join('/');
  const doc = getMarkdownDoc(slug === 'index' ? '/' : `/${slug}`);
  if (!doc) return new Response('Introuvable\n', { status: 404 });

  return new Response(renderMarkdown(doc), {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      link: `<${absolute(doc.path)}>; rel="canonical"`,
      vary: 'Accept',
    },
  });
}
