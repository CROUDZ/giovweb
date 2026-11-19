'use server';

import { cookies, headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { deleteConversations } from '@/lib/chat/log';
import { clientIp } from '@/lib/analytics';
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  isAdmin,
  isValidKey,
  sessionToken,
} from '@/lib/admin';

const MAX_FAILURES = 5;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;

// Essais ratés par IP, par instance (freine les attaques par force brute)
const failures = new Map<string, number[]>();

export async function login(formData: FormData) {
  const ip = clientIp(await headers());
  const now = Date.now();
  const recent = (failures.get(ip) || []).filter(
    (time) => now - time < FAILURE_WINDOW_MS
  );
  if (recent.length >= MAX_FAILURES) redirect('/admin?erreur=trop');

  const key = formData.get('key');
  if (typeof key !== 'string' || !isValidKey(key)) {
    failures.set(ip, [...recent, now]);
    redirect('/admin?erreur=cle');
  }

  failures.delete(ip);
  (await cookies()).set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: SESSION_MAX_AGE,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: '/admin' });
  redirect('/admin');
}

export async function deleteSelectedConversations(formData: FormData) {
  // Une action serveur est appelable par n'importe qui : on revérifie la session
  if (!(await isAdmin())) redirect('/admin');

  const ids = formData
    .getAll('id')
    .filter((id): id is string => typeof id === 'string' && id.length > 0);
  if (ids.length > 0) await deleteConversations(ids);
  revalidatePath('/admin');
}
