import { recordEvent } from '@/lib/analytics';
import { escapeHtml, validateContact } from '@/lib/contact';
import { SITE_FROM, SITE_TO, sendEmail } from '@/lib/mailer';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from '@/lib/request';
import { verifyTurnstile } from '@/lib/turnstile';

const MAX_BODY_BYTES = 16 * 1024;
// 5 messages par IP et par heure : largement assez pour un vrai visiteur
const isRateLimited = createRateLimiter({ max: 5, windowMs: 60 * 60 * 1000 });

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

  if (!(await verifyTurnstile(fields.turnstileToken, ip, 'Contact'))) {
    return Response.json(
      { error: 'Vérification anti-robot échouée' },
      { status: 403 }
    );
  }

  const { name, email, phone, message } = result.data;
  try {
    await sendEmail({
      from: { address: SITE_FROM, name: 'Formulaire du site' },
      to: SITE_TO,
      // Adresse seule : la doc de Cloudflare ne documente reply_to qu'en
      // chaîne, et le nom du visiteur figure déjà dans le corps du message
      replyTo: email,
      // Un visiteur qui laisse son numéro attend un appel : ça se voit dès
      // l'objet du message
      subject: `${phone ? 'À rappeler' : 'Nouveau message'} : ${name || email}`,
      text: `Nom : ${name || '(non indiqué)'}\nE-mail : ${email}\n${phone ? `Téléphone : ${phone} (souhaite être rappelé)\n` : ''}\n${message}\n`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2>Nouveau message</h2>
          <p><b>Nom :</b> ${escapeHtml(name || '(non indiqué)')}</p>
          <p><b>E-mail :</b> ${escapeHtml(email)}</p>
          ${phone ? `<p><b>Téléphone :</b> ${escapeHtml(phone)} (souhaite être rappelé)</p>` : ''}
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
