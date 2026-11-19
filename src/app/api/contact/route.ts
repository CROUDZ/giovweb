import nodemailer from 'nodemailer';
import { recordEvent } from '@/lib/analytics';

type ContactData = { name: string; email: string; message: string };

async function verifyTurnstile(token: unknown, ip: string | null) {
  if (!process.env.TURNSTILE_SECRET) return true; // optionnel désactivé

  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET,
        response: typeof token === 'string' ? token : '',
        remoteip: ip || '',
      }),
    }
  );

  const data = await res.json();
  return data.success === true;
}

function escapeHtml(text: string) {
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

function validateEmailData(data: Record<string, unknown>): string | null {
  if (
    typeof data.name !== 'string' ||
    data.name.length < 2 ||
    data.name.length > 100
  ) {
    return 'Nom invalide';
  }
  if (
    typeof data.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    return 'Email invalide';
  }
  if (
    typeof data.message !== 'string' ||
    data.message.length < 10 ||
    data.message.length > 1000
  ) {
    return 'Message invalide';
  }
  return null;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Body JSON invalide' }, { status: 400 });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    request.headers.get('x-real-ip');

  if (!(await verifyTurnstile(body?.turnstileToken, ip))) {
    return Response.json({ error: 'Bot détecté (Turnstile)' }, { status: 403 });
  }

  const validationError = validateEmailData(body ?? {});
  if (validationError) {
    return Response.json({ error: validationError }, { status: 400 });
  }

  const { name, email, message } = body as ContactData;

  try {
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      throw new Error("Variables d'environnement SMTP manquantes");
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const info = await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: 'giov.di.via@gmail.com',
      replyTo: email,
      subject: `🔔 Nouveau message de ${name}`,
      text: `
Nom : ${name}
Email : ${email}
Message :
${message}
      `,
      html: `
        <div style="font-family: Arial; max-width: 600px;">
          <h2>Nouveau message</h2>
          <p><b>Nom :</b> ${safeName}</p>
          <p><b>Email :</b> ${safeEmail}</p>
          <p><b>Message :</b><br>${safeMessage.replace(/\n/g, '<br>')}</p>
        </div>
      `,
    });

    await recordEvent(request, 'contact', { path: '/' });
    return Response.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error('Contact error:', error);
    return Response.json(
      { error: error instanceof Error ? error.message : 'Erreur inconnue' },
      { status: 500 }
    );
  }
}
