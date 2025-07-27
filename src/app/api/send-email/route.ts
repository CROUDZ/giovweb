// pas utlisé avec netlify
import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

// Validation manuelle des champs
type EmailData = {
  name: string;
  email: string;
  message: string;
};

function validateEmailData(data: EmailData) {
  if (
    typeof data.name !== 'string' ||
    data.name.length < 2 ||
    data.name.length > 100
  ) {
    return { error: 'Nom invalide' };
  }
  if (
    typeof data.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    return { error: 'Email invalide' };
  }
  if (
    typeof data.message !== 'string' ||
    data.message.length < 10 ||
    data.message.length > 1000
  ) {
    return { error: 'Message invalide' };
  }
  return null;
}

// Transporteur SMTP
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
  debug: false,
  logger: true,
});

// Vérifie la connexion SMTP
const verifyConnection = async () => {
  try {
    await transporter.verify();
    return true;
  } catch {
    return false;
  }
};

// Handler POST pour l'API route
export async function POST(req: NextRequest) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Méthode non autorisée' }), {
      status: 405,
    });
  }

  const body = await req.json();
  const validationError = validateEmailData(body);
  if (validationError) {
    return new Response(JSON.stringify(validationError), { status: 400 });
  }

  const { name, email, message } = body;

  try {
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      throw new Error("Variables d'environnement SMTP manquantes");
    }

    const isConnected = await verifyConnection();
    if (!isConnected) {
      throw new Error('Impossible de se connecter au serveur SMTP');
    }

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: 'giov.di.via@gmail.com',
      subject: `🔔 Nouveau message de ${name}`,
      text: `
Nouveau message depuis votre portfolio :

👤 Nom : ${name}
📧 Email : ${email}
💬 Message :
${message}

---
Envoyé depuis votre portfolio
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">🔔 Nouveau message depuis votre portfolio</h2>
          <div style="background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="margin-bottom: 15px;">
              <strong style="color: #374151;">👤 Nom :</strong>
              <span style="color: #6b7280; margin-left: 10px;">${name}</span>
            </div>
            <div style="margin-bottom: 15px;">
              <strong style="color: #374151;">📧 Email :</strong>
              <a href="mailto:${email}" style="color: #2563eb; margin-left: 10px; text-decoration: none;">${email}</a>
            </div>
            <div style="margin-bottom: 20px;">
              <strong style="color: #374151;">💬 Message :</strong>
              <div style="background-color: #f3f4f6; padding: 15px; border-radius: 6px; margin-top: 10px; line-height: 1.6;">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>
            <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <a href="mailto:${email}" style="background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block;">
                Répondre à ${name}
              </a>
            </div>
          </div>
          <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 20px;">
            Envoyé depuis votre portfolio • ${new Date().toLocaleString('fr-FR')}
          </p>
        </div>
      `,
      headers: {
        'X-Priority': '1',
        'X-MSMail-Priority': 'High',
        Importance: 'high',
      },
    };

    const info = await transporter.sendMail(mailOptions);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Email envoyé avec succès',
        messageId: info.messageId,
      }),
      { status: 200 }
    );
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      typeof (error as { code: unknown }).code === 'string'
    ) {
      const code = (error as { code: string }).code;
      if (code === 'EAUTH') {
        return new Response(
          JSON.stringify({
            error: "Erreur d'authentification SMTP. Vérifiez vos identifiants.",
          }),
          { status: 401 }
        );
      } else if (code === 'ECONNECTION') {
        return new Response(
          JSON.stringify({
            error: 'Impossible de se connecter au serveur SMTP.',
          }),
          { status: 503 }
        );
      } else if (code === 'ETIMEDOUT') {
        return new Response(
          JSON.stringify({ error: 'Timeout de connexion SMTP.' }),
          { status: 504 }
        );
      }
    }
    const message =
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      typeof (error as { message: unknown }).message === 'string'
        ? (error as { message: string }).message
        : 'Erreur inconnue';
    return new Response(
      JSON.stringify({
        error: `Échec de l'envoi de l'email: ${message}`,
      }),
      { status: 500 }
    );
  }
}
