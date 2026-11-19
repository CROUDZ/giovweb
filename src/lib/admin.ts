import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

// Variables d'environnement, passables en paramètre pour les tests
type Env = Record<string, string | undefined>;

// Accès à /admin : la clé ADMIN_KEY (.env) est demandée une fois, puis un
// cookie httpOnly garde la session. Le cookie contient sa date de création et
// un HMAC calculé avec la clé, jamais la clé elle-même. Le serveur refuse un
// cookie trop ancien, et changer ADMIN_KEY déconnecte toutes les sessions.

export const ADMIN_COOKIE = 'admin_session';
export const SESSION_MAX_AGE = 30 * 24 * 60 * 60;

export function safeEqual(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest();
  const hashB = createHash('sha256').update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function isAdminEnabled(env: Env = process.env) {
  return Boolean(env.ADMIN_KEY);
}

export function isValidKey(key: string, env: Env = process.env) {
  const adminKey = env.ADMIN_KEY;
  return Boolean(adminKey) && safeEqual(key, adminKey!);
}

function sign(issuedAt: number, adminKey: string) {
  return createHmac('sha256', adminKey)
    .update(`admin-session:${issuedAt}`)
    .digest('hex');
}

export function createSessionToken(now = Date.now(), env: Env = process.env) {
  const issuedAt = Math.floor(now / 1000);
  return `${issuedAt}.${sign(issuedAt, env.ADMIN_KEY!)}`;
}

export function isValidSessionToken(
  token: string,
  now = Date.now(),
  env: Env = process.env
) {
  const adminKey = env.ADMIN_KEY;
  if (!adminKey) return false;
  const [issued, mac] = token.split('.');
  const issuedAt = Number(issued);
  if (!Number.isInteger(issuedAt) || !mac) return false;
  const age = Math.floor(now / 1000) - issuedAt;
  if (age < 0 || age > SESSION_MAX_AGE) return false;
  return safeEqual(mac, sign(issuedAt, adminKey));
}

export async function isAdmin() {
  if (!isAdminEnabled()) return false;
  const session = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(session) && isValidSessionToken(session!);
}
