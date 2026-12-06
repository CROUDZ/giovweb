import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from 'next/server';
import { recordBotView } from '@/lib/analytics';
import { isBot } from '@/lib/bots';
import { absolute, getMarkdownDoc, markdownPath } from '@/lib/markdown';

// Négociation du Markdown (« Markdown for agents »).
// Une même page existe en deux formats :
// - HTML pour les navigateurs et les moteurs de recherche ;
// - Markdown pour les agents et les robots d'IA, qui le lisent pour une
//   fraction des jetons que coûte la page HTML.
//
// Trois cas :
// 1. /tarifs.md         → la version Markdown, à une adresse à part ;
// 2. /tarifs avec l'en-tête « Accept: text/markdown » → la même, à l'adresse
//    de la page (c'est ce que demandent Claude Code ou OpenCode, par exemple) ;
// 3. /tarifs normal     → la page HTML, avec un en-tête Link qui annonce la
//    version Markdown.
// La réponse Markdown porte « Vary: Accept », qui prévient les caches qu'elle
// dépend de cet en-tête. Next réécrit le Vary des pages HTML (il y met ses
// propres en-têtes RSC) : au pire, un cache sert la page HTML à un agent qui
// demandait du Markdown, qui garde /tarifs.md pour l'obtenir.

const wantsMarkdown = (accept: string | null) =>
  (accept ?? '')
    .split(',')
    .some((type) => type.trim().split(';')[0] === 'text/markdown');

const toMarkdownRoute = (path: string) =>
  path === '/' ? '/md/index' : `/md${path}`;

function rewriteToMarkdown(request: NextRequest, path: string) {
  const url = request.nextUrl.clone();
  url.pathname = toMarkdownRoute(path);
  const response = NextResponse.rewrite(url);
  response.headers.append('Vary', 'Accept');
  return response;
}

// Les robots ne sont pas comptés par /api/track : ils ne chargent pas le
// script du site, ils demandent la page et s'arrêtent là. Le proxy est le seul
// endroit où on les voit passer. L'écriture part en arrière-plan (waitUntil),
// elle ne retarde pas la réponse.
function countBot(request: NextRequest, event: NextFetchEvent, path: string) {
  if (request.method !== 'GET' || path.startsWith('/admin')) return;
  // Requête de navigation interne de Next, pas une page lue
  if (request.headers.get('rsc') || request.nextUrl.searchParams.has('_rsc')) {
    return;
  }
  if (!isBot(request.headers.get('user-agent') || '')) return;
  event.waitUntil(recordBotView(request, path));
}

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname.replace(/(.)\/$/, '$1');
  countBot(request, event, pathname || '/');

  if (pathname.endsWith('.md')) {
    const path = pathname.slice(0, -'.md'.length);
    const doc = getMarkdownDoc(path === '/index' ? '/' : path);
    return doc ? rewriteToMarkdown(request, doc.path) : NextResponse.next();
  }

  const doc = getMarkdownDoc(pathname || '/');
  if (!doc) return NextResponse.next();

  if (wantsMarkdown(request.headers.get('accept'))) {
    return rewriteToMarkdown(request, doc.path);
  }

  const response = NextResponse.next();
  response.headers.set(
    'Link',
    `<${absolute(markdownPath(doc.path))}>; rel="alternate"; type="text/markdown"`
  );
  response.headers.append('Vary', 'Accept');
  return response;
}

export const config = {
  // Ni les fichiers internes de Next, ni les API, ni les versions Markdown
  // elles-mêmes, ni les fichiers servis tels quels (images, robots.txt…)
  matcher: [
    '/((?!_next/|api/|md/|.*\\.(?:ico|png|jpg|jpeg|svg|webp|avif|gif|mp4|webm|txt|xml|webmanifest)$).*)',
  ],
};
