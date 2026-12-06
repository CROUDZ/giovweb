'use server';

import { cookies, headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { deleteConversations } from '@/lib/chat/log';
import { deleteReview, setReviewFeatured } from '@/lib/reviews/store';
import { clientIp } from '@/lib/request';
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAdmin,
  isValidKey,
} from '@/lib/admin';

const MAX_FAILURES = 5;
// Plafond tous visiteurs confondus, contre des essais répartis sur plusieurs IP
const MAX_GLOBAL_FAILURES = 50;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;

// Essais ratés par IP, par instance (freine les attaques par force brute)
const failures = new Map<string, number[]>();
let globalFailures: number[] = [];

export async function login(formData: FormData) {
  const ip = clientIp(await headers());
  const now = Date.now();
  const recent = (failures.get(ip) || []).filter(
    (time) => now - time < FAILURE_WINDOW_MS
  );
  globalFailures = globalFailures.filter(
    (time) => now - time < FAILURE_WINDOW_MS
  );
  if (
    recent.length >= MAX_FAILURES ||
    globalFailures.length >= MAX_GLOBAL_FAILURES
  ) {
    redirect('/admin?erreur=trop');
  }

  const key = formData.get('key');
  if (typeof key !== 'string' || key.length > 512 || !isValidKey(key)) {
    failures.set(ip, [...recent, now]);
    globalFailures.push(now);
    redirect('/admin?erreur=cle');
  }

  failures.delete(ip);
  (await cookies()).set(ADMIN_COOKIE, createSessionToken(), {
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

// Les avis repris sur l'accueil, et le retrait d'un message qui n'est pas un
// avis : les deux seules interventions annoncées aux visiteurs sur /avis.
// Les pages publiques qui les affichent sont reconstruites tout de suite.
function revalidateReviews() {
  revalidatePath('/admin');
  revalidatePath('/avis');
  revalidatePath('/');
}

export async function highlightReview(formData: FormData) {
  if (!(await isAdmin())) redirect('/admin');

  const id = formData.get('id');
  if (typeof id !== 'string' || !id) return;
  await setReviewFeatured(id, formData.get('featured') === 'oui');
  revalidateReviews();
}

export async function removeReview(formData: FormData) {
  if (!(await isAdmin())) redirect('/admin');

  const id = formData.get('id');
  if (typeof id !== 'string' || !id) return;
  await deleteReview(id);
  revalidateReviews();
}
