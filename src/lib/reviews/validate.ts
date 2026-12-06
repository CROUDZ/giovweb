// Validation d'un avis déposé par un visiteur, partagée entre le navigateur
// (messages d'aide) et le serveur (seule validation qui protège).
//
// Un avis est publié sans relecture (voir src/app/avis/page.tsx) : ces bornes
// sont donc la seule chose qui sépare le formulaire de la page publique.

import { isValidEmail } from '@/lib/contact';

export const NAME_MIN = 2;
export const NAME_MAX = 60;
export const ROLE_MAX = 80;
export const LINK_MAX = 200;
export const TEXT_MIN = 30;
export const TEXT_MAX = 1000;
export const RATING_MIN = 1;
export const RATING_MAX = 5;

export type ReviewData = {
  name: string;
  // Activité, entreprise ou projet : facultatif, chaîne vide si absent
  role: string;
  // Adresse du site ou du projet réalisé : facultative, publiée avec l'avis
  link: string;
  // Jamais publié : il ne sert qu'à pouvoir recontacter l'auteur. Facultatif.
  email: string;
  rating: number;
  text: string;
};

export type ReviewErrors = Partial<Record<keyof ReviewData, string>>;

// Caractères de contrôle : interdits dans le nom et l'activité, qui finissent
// dans le sujet de l'e-mail de notification
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

const text = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';

// « boulangerie-dupont.fr » vaut « https://boulangerie-dupont.fr » : personne
// ne tape le protocole. Tout ce qui est enregistré finit donc en http(s), et
// jamais en « javascript: » dans un attribut href.
export const normalizeLink = (value: string) =>
  value === '' || /^https?:\/\//i.test(value) ? value : `https://${value}`;

function isValidLink(value: string) {
  if (value.length > LINK_MAX) return false;
  try {
    const url = new URL(value);
    return (
      (url.protocol === 'http:' || url.protocol === 'https:') &&
      url.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function validateReview(
  input: unknown
):
  | { data: ReviewData; errors?: never }
  | { data?: never; errors: ReviewErrors } {
  const body = (input && typeof input === 'object' ? input : {}) as Record<
    string,
    unknown
  >;
  const name = text(body.name);
  const role = text(body.role);
  const link = normalizeLink(text(body.link));
  const email = text(body.email);
  const message = text(body.text);
  const rating = Number(body.rating);

  const errors: ReviewErrors = {};
  if (
    name.length < NAME_MIN ||
    name.length > NAME_MAX ||
    CONTROL_CHARS.test(name)
  ) {
    errors.name = `Indiquez un nom de ${NAME_MIN} à ${NAME_MAX} caractères.`;
  }
  if (role.length > ROLE_MAX || CONTROL_CHARS.test(role)) {
    errors.role = `Restez sous ${ROLE_MAX} caractères.`;
  }
  if (link !== '' && !isValidLink(link)) {
    errors.link =
      'Indiquez une adresse de site valide, par exemple exemple.fr, ou laissez le champ vide.';
  }
  if (email !== '' && !isValidEmail(email)) {
    errors.email =
      'Indiquez une adresse e-mail valide, ou laissez le champ vide.';
  }
  if (!Number.isInteger(rating) || rating < RATING_MIN || rating > RATING_MAX) {
    errors.rating = `Donnez une note de ${RATING_MIN} à ${RATING_MAX}.`;
  }
  if (message.length < TEXT_MIN || message.length > TEXT_MAX) {
    errors.text = `Écrivez votre avis en ${TEXT_MIN} à ${TEXT_MAX} caractères.`;
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, role, link, email, rating, text: message } };
}
