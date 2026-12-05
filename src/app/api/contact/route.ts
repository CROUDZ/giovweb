import nodemailer from 'nodemailer';
import { recordEvent } from '@/lib/analytics';
import { escapeHtml, validateContact } from '@/lib/contact';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from '@/lib/request';

const MAX_BODY_BYTES = 16 * 1024;
// 5 messages par IP et par heure : largement assez pour un vrai visiteur
const isRateLimited = createRateLimiter({ max: 5, windowMs: 60 * 60 * 1000 });

const CONTACT_TO = process.env.CONTACT_TO || 'giov.di.via@gmail.com';

async function verifyTurnstile(token: unknown, ip: string) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    // En production, pas de clé = pas d'envoi : on ne laisse jamais passer
    // les robots par oubli de configuration
    if (process.env.NODE_ENV === 'production') {
      console.error('Contact : TURNSTILE_SECRET manquant, envoi refusé');
      return false;
    }
    return true;
  }
  if (typeof token !== 'string' || !token || token.length > 2048) return false;

  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret,
          response: token,
          ...(ip !== 'inconnue' && { remoteip: ip }),
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    const data = await res.json();
    return data.success === true;
  } catch (error) {
    console.error('Contact : vérification Turnstile impossible :', error);
    return false;
  }
}

function createTransport() {
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    // 465 : TLS dès la connexion ; 587 : STARTTLS imposé
    secure: port === 465,
    requireTLS: port !== 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (isRateLimited(ip)) {
    return Response.json(
      { error: 'Trop de messages envoyés. Réessayez plus tard.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await readJsonBody(request, MAX_BODY_BYTES);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return Response.json({ error: 'Message trop long' }, { status: 413 });
    }
    throw error;
  }
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Requête invalide' }, { status: 400 });
  }

  // Honeypot : un champ caché que seuls les robots remplissent. On répond
  // comme si tout allait bien, sans rien envoyer.
  const fields = body as Record<string, unknown>;
  if (typeof fields.website === 'string' && fields.website !== '') {
    return Response.json({ success: true });
  }

  const result = validateContact(body);
  if (result.errors) {
    return Response.json(
      { error: 'Champs invalides', fields: result.errors },
      { status: 400 }
    );
  }

  if (!(await verifyTurnstile(fields.turnstileToken, ip))) {
    return Response.json(
      { error: 'Vérification anti-robot échouée' },
      { status: 403 }
    );
  }

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS
  ) {
    console.error('Contact : variables SMTP manquantes');
    return Response.json(
      { error: 'Envoi impossible pour le moment' },
      { status: 500 }
    );
  }

  const { name, email, message } = result.data;
  try {
    await createTransport().sendMail({
      from: `"Formulaire du site" <${process.env.SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: name ? { name, address: email } : email,
      subject: `Nouveau message de ${name || email}`,
      text: `Nom : ${name || '(non indiqué)'}\nE-mail : ${email}\n\n${message}\n`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2>Nouveau message</h2>
          <p><b>Nom :</b> ${escapeHtml(name || '(non indiqué)')}</p>
          <p><b>E-mail :</b> ${escapeHtml(email)}</p>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        </div>
      `,
    });
  } catch (error) {
    // Le détail reste dans les logs du serveur, jamais dans la réponse
    console.error('Contact : envoi de l’e-mail impossible :', error);
    return Response.json(
      { error: 'Envoi impossible pour le moment' },
      { status: 500 }
    );
  }

  await recordEvent(request, 'contact', { path: '/' });
  return Response.json({ success: true });
}
