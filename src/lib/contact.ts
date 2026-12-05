// Validation des messages du formulaire de contact, partagée entre le
// navigateur (messages d'aide) et le serveur (seule validation qui protège).

export const NAME_MIN = 2;
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const MESSAGE_MIN = 10;
// Le niveau choisi est ajouté au message : marge au-delà des 850 caractères saisis
export const MESSAGE_MAX = 1000;

// Le nom est facultatif (chaîne vide) : un niveau et l'e-mail suffisent
export type ContactData = { name: string; email: string; message: string };

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Caractères de contrôle (dont retours à la ligne) : interdits dans le nom et
// l'adresse, qui finissent dans les en-têtes de l'e-mail
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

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
  if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
    errors.message = `Décrivez votre projet en ${MESSAGE_MIN} à ${MESSAGE_MAX} caractères.`;
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, email, message } };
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
