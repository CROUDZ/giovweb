// Reconnaissance des robots d'après leur « user-agent ».
//
// Deux usages :
// - écarter les robots des statistiques des visiteurs humains ;
// - les compter à part, par nom et par famille, parce que savoir quels robots
//   d'IA lisent le site est une information utile en soi.
//
// Un user-agent se déclare : un robot discret peut se faire passer pour un
// navigateur, et personne ne peut l'en empêcher. Ce qui est reconnu ici, ce
// sont les robots qui s'annoncent — c'est-à-dire la très grande majorité.

export type BotFamily = 'IA' | 'Recherche' | 'Réseau social' | 'Outil';

// Du motif le plus précis au plus général : le premier qui correspond gagne.
// « ChatGPT-User » doit donc passer avant le filet « bot » de la fin.
const BOTS: [RegExp, string, BotFamily][] = [
  // Robots d'IA : ceux qui moissonnent pour entraîner un modèle, et ceux qui
  // lisent une page à la demande de quelqu'un en train de discuter
  [/gptbot/i, 'GPTBot (OpenAI)', 'IA'],
  [/oai-searchbot/i, 'OAI-SearchBot (OpenAI)', 'IA'],
  [/chatgpt/i, 'ChatGPT', 'IA'],
  [/claude-searchbot/i, 'Claude-SearchBot (Anthropic)', 'IA'],
  [/claude-user/i, 'Claude', 'IA'],
  [/claudebot|anthropic/i, 'ClaudeBot (Anthropic)', 'IA'],
  [/perplexity-user/i, 'Perplexity', 'IA'],
  [/perplexitybot/i, 'PerplexityBot', 'IA'],
  [/google-extended|gemini/i, 'Google (IA)', 'IA'],
  [/applebot-extended/i, 'Applebot (IA)', 'IA'],
  [/mistralai/i, 'Mistral AI', 'IA'],
  [/meta-external/i, 'Meta IA', 'IA'],
  [/bytespider/i, 'Bytespider (TikTok)', 'IA'],
  [/amazonbot/i, 'Amazonbot', 'IA'],
  [/cohere/i, 'Cohere', 'IA'],
  [
    /ai2bot|ccbot|diffbot|omgili|timpibot|webzio|youbot/i,
    'Autre robot d’IA',
    'IA',
  ],
  // Moteurs de recherche
  [
    /googlebot|google-inspectiontool|storebot-google|google favicon/i,
    'Googlebot',
    'Recherche',
  ],
  [/bingbot|adidxbot|msnbot/i, 'Bingbot', 'Recherche'],
  [/duckduck/i, 'DuckDuckGo', 'Recherche'],
  [/qwant/i, 'Qwant', 'Recherche'],
  [/yandex/i, 'Yandex', 'Recherche'],
  [/baiduspider/i, 'Baidu', 'Recherche'],
  [/applebot/i, 'Applebot', 'Recherche'],
  [/slurp/i, 'Yahoo', 'Recherche'],
  [
    /ahrefs|semrush|mj12bot|dotbot|dataforseo|petalbot|seznambot|blexbot/i,
    'Robot de référencement',
    'Recherche',
  ],
  // Aperçus de lien dans les messageries et les réseaux
  [/facebookexternalhit|facebookcatalog/i, 'Facebook', 'Réseau social'],
  [/twitterbot/i, 'X (Twitter)', 'Réseau social'],
  [/linkedinbot/i, 'LinkedIn', 'Réseau social'],
  [/slackbot|slack-imgproxy/i, 'Slack', 'Réseau social'],
  [/discordbot/i, 'Discord', 'Réseau social'],
  [/whatsapp/i, 'WhatsApp', 'Réseau social'],
  [/telegrambot/i, 'Telegram', 'Réseau social'],
  [/pinterest/i, 'Pinterest', 'Réseau social'],
  [/redditbot/i, 'Reddit', 'Réseau social'],
  [/mastodon|pleroma|misskey|akkoma/i, 'Fédiverse', 'Réseau social'],
  // Outils : surveillance, mesure de performance, scripts
  [
    /lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|betterstack|statuscake/i,
    'Surveillance',
    'Outil',
  ],
  [
    /headless|playwright|puppeteer|selenium|phantomjs/i,
    'Navigateur sans fenêtre',
    'Outil',
  ],
  [
    /curl|wget|python|axios|node-fetch|go-http-client|java\/|okhttp|httpx|libwww|scrapy|postman|insomnia/i,
    'Script',
    'Outil',
  ],
  [/vercel|screenshot|preview|embedly|iframely|validator/i, 'Service', 'Outil'],
  // Filet : tout ce qui s'annonce comme un robot sans être reconnu
  [/bot|crawl|spider|fetcher|archiver|monitor/i, 'Robot inconnu', 'Outil'],
];

const FAMILIES = new Map(BOTS.map(([, name, family]) => [name, family]));

// Nom du robot, ou null pour un visiteur humain.
// Un user-agent vide est traité comme un robot : aucun navigateur n'en envoie.
export function parseBot(userAgent: string) {
  if (!userAgent.trim()) return 'Robot inconnu';
  return BOTS.find(([pattern]) => pattern.test(userAgent))?.[1] ?? null;
}

export function isBot(userAgent: string) {
  return parseBot(userAgent) !== null;
}

export function botFamily(name: string): BotFamily {
  return FAMILIES.get(name) ?? 'Outil';
}
