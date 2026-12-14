import { createHash, randomBytes } from 'node:crypto';
import { isBot, parseBot } from '@/lib/bots';
import { clientIp } from '@/lib/request';
import { appendLine, listKeys, parseJsonLines, readLines } from '@/lib/store';

// Statistiques de visite maison (remplace Umami) : une ligne JSON par
// événement, rangée par jour sous « analytics/AAAA-MM-JJ.jsonl » (voir
// src/lib/store.ts pour le stockage).
// Aucun cookie : un visiteur est une empreinte IP + navigateur hachée avec un
// sel qui change chaque jour, donc impossible à suivre d'un jour à l'autre.
//
// Humains et robots sont comptés séparément, et pas au même endroit :
// - un humain charge la page, donc le script, qui envoie la page vue à
//   /api/track (recordEvent) ;
// - un robot demande la page et s'arrête là : c'est le proxy qui l'enregistre
//   (recordBotView), avec le nom du robot dans le champ « bot ».
// Un événement sans champ « bot » est donc une visite humaine.
//
// Un clic sur un élément marqué data-track (bouton de devis, choix d'un
// niveau, assistant, film) est un événement « action » : c'est ce qui montre
// le chemin vers un message de contact.

export type AnalyticsEvent = {
  time: string;
  type: 'pageview' | 'contact' | 'action';
  visitor: string;
  path: string;
  referrer: string | null;
  source: string | null;
  // Inconnus pour un robot : il ne déclare ni écran, ni langue, et son
  // user-agent n'est pas celui d'un navigateur
  device: 'mobile' | 'tablette' | 'ordinateur' | null;
  browser: string | null;
  os: string | null;
  language: string | null;
  country: string | null;
  bot?: string;
  // Le nom de l'action, pour un événement « action »
  action?: string;
};

// Nom d'une action : lettres, chiffres, deux-points et tirets, assez court
// pour un classement
export const ACTION_PATTERN = /^[a-z0-9:-]{1,40}$/;

export function isValidAction(action: unknown): action is string {
  return typeof action === 'string' && ACTION_PATTERN.test(action);
}

const PREFIX = 'analytics/';

// Jour UTC : sert de clé de rangement, pas d'affichage (le tableau de bord
// regroupe les événements à l'heure de Paris à partir de leur horodatage).
function dayOf(date: Date) {
  return date.toISOString().slice(0, 10);
}

function keyOf(date: Date) {
  return `${PREFIX}${dayOf(date)}.jsonl`;
}

// Sel secret : sans lui, l'empreinte d'une IP connue se recalculerait.
// À défaut de variable, un sel aléatoire propre à ce démarrage du serveur :
// en production, chaque instance compterait alors ses propres visiteurs, d'où
// l'avertissement.
const SALT =
  process.env.ANALYTICS_SALT || process.env.ADMIN_KEY || randomSalt();

function randomSalt() {
  if (process.env.NODE_ENV === 'production') {
    console.warn(
      'Statistiques : ANALYTICS_SALT manquant, les visiteurs uniques seront surcomptés'
    );
  }
  return randomBytes(32).toString('hex');
}

function visitorId(ip: string, userAgent: string) {
  const day = new Date().toISOString().slice(0, 10);
  const salt = SALT;
  return createHash('sha256')
    .update(`${salt}|${day}|${ip}|${userAgent}`)
    .digest('hex')
    .slice(0, 16);
}

export function parseBrowser(ua: string) {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/opr\/|opera/i.test(ua)) return 'Opera';
  if (/samsungbrowser/i.test(ua)) return 'Samsung Internet';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Autre';
}

export function parseOs(ua: string) {
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/windows/i.test(ua)) return 'Windows';
  if (/mac os/i.test(ua)) return 'macOS';
  if (/cros/i.test(ua)) return 'ChromeOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Autre';
}

export function parseDevice(
  ua: string,
  width: unknown
): AnalyticsEvent['device'] {
  if (typeof width === 'number' && width > 0) {
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablette';
    return 'ordinateur';
  }
  if (/ipad|tablet/i.test(ua)) return 'tablette';
  if (/mobi|android|iphone/i.test(ua)) return 'mobile';
  return 'ordinateur';
}

// Garde seulement le domaine d'origine, et ignore les navigations internes
export function referrerHost(referrer: unknown, ownHost: string | null) {
  if (typeof referrer !== 'string' || !referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    return host && host !== ownHost?.replace(/^www\./, '') ? host : null;
  } catch {
    return null;
  }
}

function shortText(value: unknown, max: number) {
  return typeof value === 'string' && value.trim()
    ? value.trim().slice(0, max)
    : null;
}

// Ce que tout événement porte, quel que soit son auteur
function common(
  request: Request,
  userAgent: string,
  type: AnalyticsEvent['type'],
  data: Record<string, unknown>
) {
  const ownHost = request.headers.get('host')?.split(':')[0] ?? null;
  return {
    time: new Date().toISOString(),
    type,
    visitor: visitorId(clientIp(request.headers), userAgent),
    path: shortText(data.path, 200) ?? '/',
    referrer: referrerHost(data.referrer, ownHost),
    source: shortText(data.source, 60)?.toLowerCase() ?? null,
    country:
      request.headers.get('cf-ipcountry') ||
      request.headers.get('x-vercel-ip-country') ||
      request.headers.get('x-country-code') ||
      null,
  };
}

async function write(event: AnalyticsEvent) {
  try {
    await appendLine(keyOf(new Date(event.time)), JSON.stringify(event));
  } catch (error) {
    console.error('Statistiques : écriture du journal impossible :', error);
  }
}

// Page vue, action ou message de contact d'un visiteur humain
export async function recordEvent(
  request: Request,
  type: AnalyticsEvent['type'],
  data: Record<string, unknown> = {}
) {
  const userAgent = request.headers.get('user-agent') || '';
  // Un robot qui exécute quand même le script est déjà compté par le proxy :
  // l'enregistrer ici le compterait deux fois.
  if (isBot(userAgent)) return;

  await write({
    ...common(request, userAgent, type, data),
    device: parseDevice(userAgent, data.width),
    browser: parseBrowser(userAgent),
    os: parseOs(userAgent),
    language: shortText(data.language, 10)?.split('-')[0] ?? null,
    ...(type === 'action' && isValidAction(data.action)
      ? { action: data.action }
      : {}),
  });
}

// Page lue par un robot, enregistrée côté serveur par le proxy
export async function recordBotView(request: Request, path: string) {
  const userAgent = request.headers.get('user-agent') || '';
  const bot = parseBot(userAgent);
  if (!bot) return;

  await write({
    ...common(request, userAgent, 'pageview', {
      path,
      referrer: request.headers.get('referer'),
    }),
    device: null,
    browser: null,
    os: null,
    language: null,
    bot,
  });
}

export async function readEvents(since: Date) {
  // Un jour de marge : les clés sont découpées en jours UTC, et un événement
  // d'après « since » peut se trouver dans le fichier de la veille.
  const from = dayOf(new Date(since.getTime() - 24 * 60 * 60 * 1000));
  const keys = (await listKeys(PREFIX)).filter(
    (key) => key.slice(PREFIX.length, PREFIX.length + 10) >= from
  );

  const days = await Promise.all(
    keys
      .sort()
      .map(async (key) => parseJsonLines<AnalyticsEvent>(await readLines(key)))
  );

  return days.flat().filter((event) => new Date(event.time) >= since);
}
