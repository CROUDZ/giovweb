// Envoi des e-mails par Cloudflare Email Service (API REST).
// Remplace l'envoi SMTP par Gmail : plus de connexion SMTP à ouvrir depuis une
// fonction serverless, une simple requête HTTPS, et une réponse qui dit si le
// message a été remis, mis en file ou rejeté.
//
// Il faut : CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_EMAIL_TOKEN (jeton avec la seule
// permission « Email Sending: Edit ») et un domaine d'envoi intégré côté
// Cloudflare, dont dépend l'adresse d'expédition.

// Les adresses du site : l'expéditeur est une adresse du domaine intégré à
// Cloudflare Email Sending, le destinataire est ma boîte. Les formulaires du
// site (contact, avis) écrivent tous à ce couple d'adresses.
export const SITE_FROM = process.env.CONTACT_FROM || 'contact@giovweb.fr';
export const SITE_TO = process.env.CONTACT_TO || 'giov.di.via@gmail.com';

// Une adresse seule, ou une adresse avec un nom affiché
export type Address = string | { address: string; name?: string };

export type Email = {
  to: Address | Address[];
  from: Address;
  // Adresse seule : c'est la seule forme que la doc de Cloudflare documente
  // pour reply_to, alors que to et from acceptent aussi { address, name }.
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
};

export class EmailNotConfiguredError extends Error {
  constructor(missing: string[]) {
    super(`variables manquantes : ${missing.join(', ')}`);
    this.name = 'EmailNotConfiguredError';
  }
}

export class EmailRejectedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailRejectedError';
  }
}

// L'API attend reply_to ; le reste des champs porte déjà le bon nom.
export function emailPayload({ replyTo, ...email }: Email) {
  return { ...email, ...(replyTo ? { reply_to: replyTo } : {}) };
}

type SendResult = {
  message_id?: string;
  delivered?: unknown[];
  queued?: unknown[];
  permanent_bounces?: unknown[];
  suppressed_recipients?: unknown[];
};

type ApiResponse = {
  success?: boolean;
  errors?: { code?: number; message?: string }[];
  result?: SendResult | null;
};

// Message lisible dans les logs du serveur : le visiteur, lui, ne voit jamais
// que « Envoi impossible pour le moment ».
function describe(status: number, body: ApiResponse | null) {
  const errors = body?.errors
    ?.map((error) => `${error.code ?? '?'} ${error.message ?? ''}`.trim())
    .filter(Boolean);
  return errors?.length
    ? `Cloudflare a refusé l'envoi (HTTP ${status}) : ${errors.join(' ; ')}`
    : `Cloudflare a refusé l'envoi (HTTP ${status})`;
}

export async function sendEmail(email: Email) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_EMAIL_TOKEN;
  const missing = [
    !accountId && 'CLOUDFLARE_ACCOUNT_ID',
    !token && 'CLOUDFLARE_EMAIL_TOKEN',
  ].filter((name): name is string => Boolean(name));
  if (missing.length) throw new EmailNotConfiguredError(missing);

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload(email)),
      signal: AbortSignal.timeout(15000),
    }
  );

  const body: ApiResponse | null = await response.json().catch(() => null);
  if (!response.ok || body?.success === false) {
    throw new EmailRejectedError(describe(response.status, body));
  }

  const result = body?.result ?? {};
  // Remis, ou mis en file d'attente : utile pour relire un envoi dans les logs
  console.info(
    `[email] ${result.message_id ?? 'sans identifiant'} remis=${result.delivered?.length ?? 0} en file=${result.queued?.length ?? 0}`
  );
  return result;
}
