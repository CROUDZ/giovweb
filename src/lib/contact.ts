// Validation des messages du formulaire de contact, partagée entre le
// navigateur (messages d'aide) et le serveur (seule validation qui protège).

export const NAME_MIN = 2;
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const MESSAGE_MIN = 10;
// Marge au-delà des 850 caractères saisissables dans le formulaire
export const MESSAGE_MAX = 1000;
export const PHONE_MAX = 25;

// Le nom et le téléphone sont facultatifs (chaîne vide) : le message et
// l'e-mail suffisent. Le téléphone sert au visiteur qui préfère être rappelé.
export type ContactData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Caractères de contrôle (dont retours à la ligne) : interdits dans le nom et
// l'adresse, qui finissent dans les en-têtes de l'e-mail
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

// Chiffres, espaces simples (pas de retour à la ligne), points, tirets,
// parenthèses et un « + » en tête : de 6 à 15 chiffres, la longueur maximale
// d'un numéro international
const PHONE_PATTERN = /^\+?[\d ().-]+$/;

export function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, '').length;
  return (
    phone.length <= PHONE_MAX &&
    PHONE_PATTERN.test(phone) &&
    digits >= 6 &&
    digits <= 15
  );
}

export function isValidEmail(email: string) {
  return (
    email.length <= EMAIL_MAX &&
    EMAIL_PATTERN.test(email) &&
    !CONTROL_CHARS.test(email)
  );
}

export function validateContact(
  input: unknown
):
  | { data: ContactData; errors?: never }
  | { data?: never; errors: ContactErrors } {
  const body = (input && typeof input === 'object' ? input : {}) as Record<
    string,
    unknown
  >;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const nameIsMistyped =
    body.name !== undefined && typeof body.name !== 'string';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const phoneIsMistyped =
    body.phone !== undefined && typeof body.phone !== 'string';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors: ContactErrors = {};
  if (
    nameIsMistyped ||
    (name !== '' &&
      (name.length < NAME_MIN ||
        name.length > NAME_MAX ||
        CONTROL_CHARS.test(name)))
  ) {
    errors.name = `Indiquez un nom de ${NAME_MIN} à ${NAME_MAX} caractères.`;
  }
  if (!isValidEmail(email)) {
    errors.email =
      'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.';
  }
  if (phoneIsMistyped || (phone !== '' && !isValidPhone(phone))) {
    errors.phone =
      'Indiquez un numéro de téléphone valide, par exemple 06 12 34 56 78.';
  }
  if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
    errors.message = `Écrivez votre message en ${MESSAGE_MIN} à ${MESSAGE_MAX} caractères.`;
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, email, phone, message } };
}

export function escapeHtml(text: string) {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => entities[char]);
}
