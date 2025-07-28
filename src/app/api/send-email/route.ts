import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

interface EmailData {
  name: string;
  email: string;
  message: string;
}

interface ValidationError {
  error: string;
}

function validateEmailData(data: EmailData): ValidationError | null {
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

const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false, // TLS via STARTTLS
  auth: {
    user: process.env.BREVO_SMTP_USER, // ex: '9352b1002@smtp-brevo.com'
    pass: process.env.BREVO_SMTP_PASS, // mot de passe SMTP généré dans Brevo
  },
});

interface SendEmailResponse {
  success?: boolean;
  message?: string;
  id?: string;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SendEmailResponse>
): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Méthode non autorisée' });
    return;
  }

  const data = req.body as EmailData;
  const validationError = validateEmailData(data);
  if (validationError) {
    res.status(400).json(validationError);
    return;
  }

  const { name, email, message } = data;

  if (!process.env.BREVO_SMTP_USER || !process.env.BREVO_SMTP_PASS) {
    res.status(500).json({ error: 'Configuration SMTP Brevo manquante' });
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: `"Portfolio Contact" <contact@giovweb.com>`,
      to: 'giov.di.via@gmail.com',
      subject: `🔔 Nouveau message de ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">🔔 Nouveau message depuis votre portfolio</h2>
          <div style="background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="margin-bottom: 15px;"><strong style="color: #374151;">👤 Nom :</strong> <span style="color: #6b7280; margin-left: 10px;">${name}</span></div>
            <div style="margin-bottom: 15px;"><strong style="color: #374151;">📧 Email :</strong> <a href="mailto:${email}" style="color: #2563eb; margin-left: 10px; text-decoration: none;">${email}</a></div>
            <div style="margin-bottom: 20px;"><strong style="color: #374151;">💬 Message :</strong>
              <div style="background-color: #f3f4f6; padding: 15px; border-radius: 6px; margin-top: 10px; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</div>
            </div>
            <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <a href="mailto:${email}" style="background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block;">Répondre à ${name}</a>
            </div>
          </div>
          <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 20px;">
            Envoyé depuis votre portfolio • ${new Date().toLocaleString('fr-FR')}
          </p>
        </div>
      `,
      replyTo: email,
    });

    res.status(200).json({
      success: true,
      message: 'Email envoyé avec succès',
      id: info.messageId,
    });
  } catch (error) {
    console.error('Erreur Nodemailer:', error);
    res.status(500).json({ error: `Échec de l'envoi: ${(error as Error).message}` });
  }
}
