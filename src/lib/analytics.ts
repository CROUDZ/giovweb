import { createHash, randomBytes } from 'node:crypto';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { clientIp } from '@/lib/request';

// Statistiques de visite maison (remplace Umami) : une ligne JSON par
// événement dans ANALYTICS_LOG_FILE (par défaut logs/analytics.jsonl).
// Aucun cookie : un visiteur est une empreinte IP + navigateur hachée avec un
// sel qui change chaque jour, donc impossible à suivre d'un jour à l'autre.

export type AnalyticsEvent = {
  time: string;
  type: 'pageview' | 'contact';
  visitor: string;
  path: string;
  referrer: string | null;
  source: string | null;
  device: 'mobile' | 'tablette' | 'ordinateur';
  browser: string;
  os: string;
  language: string | null;
  country: string | null;
};

const LOG_FILE = path.resolve(
  /*turbopackIgnore: true*/
  process.cwd(),
  process.env.ANALYTICS_LOG_FILE || 'logs/analytics.jsonl'
);

const BOT_PATTERN =
  /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python|axios|node-fetch/i;

export function isBot(userAgent: string) {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

// Sel secret : sans lui, l'empreinte d'une IP connue se recalculerait.
// À défaut de variable, un sel aléatoire propre à ce démarrage du serveur.
const SALT =
  process.env.ANALYTICS_SALT ||
  process.env.ADMIN_KEY ||
  randomBytes(32).toString('hex');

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

export async function recordEvent(
  request: Request,
  type: AnalyticsEvent['type'],
  data: Record<string, unknown> = {}
) {
  const userAgent = request.headers.get('user-agent') || '';
  if (isBot(userAgent)) return;

  const ownHost = request.headers.get('host')?.split(':')[0] ?? null;
  const event: AnalyticsEvent = {
    time: new Date().toISOString(),
    type,
    visitor: visitorId(clientIp(request.headers), userAgent),
    path: shortText(data.path, 200) ?? '/',
    referrer: referrerHost(data.referrer, ownHost),
    source: shortText(data.source, 60)?.toLowerCase() ?? null,
    device: parseDevice(userAgent, data.width),
    browser: parseBrowser(userAgent),
    os: parseOs(userAgent),
    language: shortText(data.language, 10)?.split('-')[0] ?? null,
    country:
      request.headers.get('cf-ipcountry') ||
      request.headers.get('x-vercel-ip-country') ||
      request.headers.get('x-country-code') ||
      null,
  };

  try {
    await mkdir(path.dirname(LOG_FILE), { recursive: true });
    await appendFile(LOG_FILE, `${JSON.stringify(event)}\n`);
  } catch (error) {
    console.error('Statistiques : écriture du journal impossible :', error);
  }
}

// Lit un fichier JSONL en ignorant les lignes abîmées (fichier absent = vide)
export async function readJsonLines<T>(file: string): Promise<T[]> {
  let content: string;
  try {
    content = await readFile(file, 'utf8');
  } catch {
    return [];
  }
  return content.split('\n').flatMap((line) => {
    if (!line.trim()) return [];
    try {
      return [JSON.parse(line) as T];
    } catch {
      return [];
    }
  });
}

export async function readEvents(since: Date) {
  const events = await readJsonLines<AnalyticsEvent>(LOG_FILE);
  return events.filter((event) => new Date(event.time) >= since);
}
