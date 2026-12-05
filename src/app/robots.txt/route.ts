import { SITE_URL } from '@/lib/profile';
import { absolute } from '@/lib/markdown';

// robots.txt écrit à la main (et non via app/robots.ts) : le fichier contient
// la Content Signals Policy (contentsignals.org), qui demande un préambule en
// commentaire que l'API Metadata de Next ne sait pas produire.
//
// Le choix de Giovanni : tout est autorisé, y compris l'entraînement. Le but
// du site est d'être trouvé, cité et recommandé, par les moteurs de recherche
// comme par les assistants. Pour refuser l'entraînement, passer ai-train à
// « no » et use à « reference » dans CONTENT_SIGNAL ci-dessous.
const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=yes, use=full';

// Préambule de la Content Signals Policy, en anglais et au mot près : c'est
// ce texte qui donne leur portée aux signaux ci-dessus.
const POLICY = `# As a condition of accessing this website, you agree to abide by the
# following content signals:
#
# (a)  If a content-signal = yes, you may collect content for the
#      corresponding use.
# (b)  If a content-signal = no, you may not collect content for the
#      corresponding use.
# (c)  If the website operator does not include a content signal for a
#      corresponding use, the website operator neither grants nor restricts
#      permission via content signal with respect to the corresponding use.
#
# The content signals and their meanings are:
#
# search: building a search index and providing search results (e.g., returning
#         hyperlinks and short excerpts from your website's contents). Search
#         does not include providing AI-generated search summaries.
# ai-input: inputting content into one or more AI models (e.g., retrieval
#           augmented generation, grounding, or other real-time taking of
#           content for generative AI search answers).
# ai-train: training or fine-tuning AI models.
# use: what may be kept after a visit (immediate, reference or full).`;

// Les robots d'IA nommés un par un : certains ne lisent que leur propre bloc
// et ignorent « User-Agent: * ».
const AI_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'GoogleOther',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'Bytespider',
  'CCBot',
  'cohere-ai',
  'Diffbot',
  'DuckAssistBot',
  'meta-externalagent',
  'MistralAI-User',
  'Timpibot',
  'YouBot',
];

export const dynamic = 'force-static';

export function GET() {
  const body = [
    POLICY,
    [
      'User-Agent: *',
      `Content-Signal: ${CONTENT_SIGNAL}`,
      'Allow: /',
      'Disallow: /api/',
      'Disallow: /admin',
    ].join('\n'),
    AI_AGENTS.map(
      (agent) =>
        `User-Agent: ${agent}\nContent-Signal: ${CONTENT_SIGNAL}\nAllow: /\nDisallow: /api/\nDisallow: /admin`
    ).join('\n\n'),
    [
      '# Le site existe aussi en Markdown, moins coûteux à lire pour un agent :',
      `# sommaire : ${absolute('/llms.txt')}`,
      `# tout le site : ${absolute('/llms-full.txt')}`,
      '# une page : son adresse suivie de « .md », ou l’en-tête « Accept: text/markdown »',
    ].join('\n'),
    `Sitemap: ${SITE_URL}/sitemap.xml`,
  ].join('\n\n');

  return new Response(`${body}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
