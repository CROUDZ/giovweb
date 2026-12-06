import { randomUUID } from 'node:crypto';
import {
  appendLine,
  parseJsonLines,
  readLines,
  withLock,
  writeLines,
} from '@/lib/store';
import type { ReviewData } from './validate';

// Les avis clients : une ligne JSON par avis, dans « avis/avis.jsonl » du
// stockage du site (voir src/lib/store.ts : un fichier en développement, un
// Blob privé en production).
//
// Ils ne passent par aucune relecture : un avis déposé est en ligne tout de
// suite, dans son texte exact. Depuis /admin, je peux seulement en reprendre
// certains sur l'accueil, ou retirer un message qui n'est pas un avis. C'est
// écrit sur la page /avis, et il n'y a rien d'autre ici pour les trier.

export type Review = {
  id: string;
  time: string;
  name: string;
  // Activité, entreprise ou projet : null si l'auteur ne l'a pas indiquée
  role: string | null;
  // Adresse du site ou du projet réalisé, publiée avec l'avis
  link: string | null;
  rating: number;
  text: string;
  // Jamais publié : il sert à pouvoir recontacter l'auteur
  email: string | null;
  // Repris dans la bande « Avis clients ? » de l'accueil
  featured?: boolean;
};

// Ce qu'un visiteur reçoit : l'avis sans l'adresse e-mail de son auteur
export type PublicReview = Omit<Review, 'email'>;

export const REVIEWS_KEY = 'avis/avis.jsonl';

// Champ par champ : aucune adresse e-mail ne peut partir vers le navigateur
// par l'ajout d'un champ au type Review.
export const toPublicReview = (review: Review): PublicReview => ({
  id: review.id,
  time: review.time,
  name: review.name,
  role: review.role,
  link: review.link,
  rating: review.rating,
  text: review.text,
  featured: review.featured,
});

// Du plus récent au plus ancien : c'est un ordre d'affichage, pas un tri des
// avis (aucun n'est écarté).
const newestFirst = (reviews: Review[]) =>
  [...reviews].sort((a, b) => b.time.localeCompare(a.time));

export async function readReviews() {
  return newestFirst(parseJsonLines<Review>(await readLines(REVIEWS_KEY)));
}

export async function readPublicReviews() {
  return (await readReviews()).map(toPublicReview);
}

// Les avis repris sur l'accueil, les plus récents d'abord
export async function readFeaturedReviews(limit = 2) {
  const reviews = await readPublicReviews();
  return reviews.filter((review) => review.featured).slice(0, limit);
}

export async function addReview(data: ReviewData) {
  const review: Review = {
    id: randomUUID(),
    time: new Date().toISOString(),
    name: data.name,
    role: data.role || null,
    link: data.link || null,
    rating: data.rating,
    text: data.text,
    email: data.email || null,
  };
  await appendLine(REVIEWS_KEY, JSON.stringify(review));
  return review;
}

// Reprend un avis sur l'accueil, ou l'en retire. Le texte n'est pas touché.
export function setReviewFeatured(id: string, featured: boolean) {
  return withLock(async () => {
    const lines = await readLines(REVIEWS_KEY);
    let changed = false;

    const kept = lines.map((line) => {
      try {
        const review = JSON.parse(line) as Review;
        if (review.id !== id) return line;
        changed = true;
        return JSON.stringify({ ...review, featured });
      } catch {
        return line;
      }
    });

    if (changed) await writeLines(REVIEWS_KEY, kept);
    return changed;
  });
}

// Retire un message déposé dans le formulaire des avis. Réservé à ce qui n'est
// pas un avis (publicité, insulte, hors sujet) : c'est la seule intervention
// annoncée aux visiteurs.
export function deleteReview(id: string) {
  return withLock(async () => {
    const lines = await readLines(REVIEWS_KEY);
    const kept = lines.filter((line) => {
      try {
        return (JSON.parse(line) as Review).id !== id;
      } catch {
        return true;
      }
    });

    if (kept.length !== lines.length) await writeLines(REVIEWS_KEY, kept);
  });
}
