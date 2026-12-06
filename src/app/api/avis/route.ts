import { revalidatePath } from 'next/cache';
import { escapeHtml } from '@/lib/contact';
import { SITE_FROM, SITE_TO, sendEmail } from '@/lib/mailer';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from '@/lib/request';
import { addReview } from '@/lib/reviews/store';
import { validateReview } from '@/lib/reviews/validate';
import { verifyTurnstile } from '@/lib/turnstile';

// Dépôt d'un avis. Il est publié sans relecture : la validation, le honeypot,
// Turnstile et la limite de débit sont tout ce qui le filtre.

const MAX_BODY_BYTES = 16 * 1024;
// 3 avis par IP et par heure : un client n'en laisse qu'un
const isRateLimited = createRateLimiter({ max: 3, windowMs: 60 * 60 * 1000 });

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (isRateLimited(ip)) {
    return Response.json(
      { error: 'Trop d’avis envoyés. Réessayez plus tard.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await readJsonBody(request, MAX_BODY_BYTES);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return Response.json({ error: 'Avis trop long' }, { status: 413 });
    }
    throw error;
  }
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Requête invalide' }, { status: 400 });
  }

  // Honeypot : un champ caché que seuls les robots remplissent. On répond
  // comme si tout allait bien, sans rien enregistrer.
  const fields = body as Record<string, unknown>;
  if (typeof fields.website === 'string' && fields.website !== '') {
    return Response.json({ success: true });
  }

  const result = validateReview(body);
  if (result.errors) {
    return Response.json(
      { error: 'Champs invalides', fields: result.errors },
      { status: 400 }
    );
  }

  if (!(await verifyTurnstile(fields.turnstileToken, ip, 'Avis'))) {
    return Response.json(
      { error: 'Vérification anti-robot échouée' },
      { status: 403 }
    );
  }

  const review = await addReview(result.data);

  // Les pages qui montrent les avis sont servies depuis le cache : elles sont
  // reconstruites maintenant, sinon le nouvel avis attendrait son tour.
  revalidatePath('/avis');
  revalidatePath('/');

  // L'avis est déjà en ligne : l'e-mail sert à ce que je le découvre vite,
  // pas à l'autoriser. Un envoi raté ne doit donc pas faire échouer le dépôt.
  try {
    await sendEmail({
      from: { address: SITE_FROM, name: 'Avis du site' },
      to: SITE_TO,
      ...(review.email ? { replyTo: review.email } : {}),
      subject: `Nouvel avis de ${review.name} (${review.rating}/5)`,
      text: [
        `Nom : ${review.name}`,
        `Activité : ${review.role || '(non indiquée)'}`,
        `Site ou projet : ${review.link || '(non indiqué)'}`,
        `E-mail : ${review.email || '(non indiqué)'}`,
        `Note : ${review.rating}/5`,
        '',
        review.text,
        '',
        'Il est déjà en ligne sur /avis.',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2>Nouvel avis (${review.rating}/5)</h2>
          <p><b>Nom :</b> ${escapeHtml(review.name)}</p>
          <p><b>Activité :</b> ${escapeHtml(review.role || '(non indiquée)')}</p>
          <p><b>Site ou projet :</b> ${escapeHtml(review.link || '(non indiqué)')}</p>
          <p><b>E-mail :</b> ${escapeHtml(review.email || '(non indiqué)')}</p>
          <p>${escapeHtml(review.text).replace(/\n/g, '<br>')}</p>
          <p>Il est déjà en ligne sur /avis.</p>
        </div>
      `,
    });
  } catch (error) {
    console.error('Avis : envoi de la notification impossible :', error);
  }

  return Response.json({ success: true });
}
