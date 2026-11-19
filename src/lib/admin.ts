import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

// Accès à /admin : la clé ADMIN_KEY (.env) est demandée une fois, puis un
// cookie httpOnly garde la session. Le cookie contient un HMAC de la clé,
// jamais la clé elle-même : changer ADMIN_KEY déconnecte toutes les sessions.

export const ADMIN_COOKIE = 'admin_session';
export const SESSION_MAX_AGE = 30 * 24 * 60 * 60;

function safeEqual(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest();
  const hashB = createHash('sha256').update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function isAdminEnabled() {
  return Boolean(process.env.ADMIN_KEY);
}

export function isValidKey(key: string) {
  const adminKey = process.env.ADMIN_KEY;
  return Boolean(adminKey) && safeEqual(key, adminKey!);
}

export function sessionToken() {
  return createHmac('sha256', process.env.ADMIN_KEY!)
    .update('admin-session')
    .digest('hex');
}

export async function isAdmin() {
  if (!isAdminEnabled()) return false;
  const session = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(session) && safeEqual(session!, sessionToken());
}
