import { SITE_URL } from '@/lib/profile';
import { absolute } from '@/lib/markdown';
import { CONTENT_SIGNAL } from '@/lib/content-signal';

// robots.txt écrit à la main (et non via app/robots.ts) : le fichier porte le
// préambule de la Content Signals Policy (contentsignals.org), un commentaire
// que l'API Metadata de Next ne sait pas produire.
//
// Préambule de la Content Signals Policy, en anglais et au mot près : c'est ce
// texte qui donne leur portée aux signaux servis dans l'en-tête HTTP
// « Content-Signal » (voir src/lib/content-signal.ts).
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
  // Les signaux eux-mêmes voyagent dans l'en-tête HTTP de chaque réponse ; on
  // les rappelle ici en commentaire pour qui lit ce fichier.
  const signals = [
    `# Content signals for this website: ${CONTENT_SIGNAL}`,
    '# Served on every response in the "Content-Signal" HTTP header.',
  ].join('\n');

  const body = [
    POLICY,
    signals,
    ['User-Agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /admin'].join(
      '\n'
    ),
    AI_AGENTS.map(
      (agent) =>
        `User-Agent: ${agent}\nAllow: /\nDisallow: /api/\nDisallow: /admin`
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
