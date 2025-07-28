/* eslint-disable @typescript-eslint/no-require-imports */
const nodemailer = require('nodemailer');

// Validation manuelle des champs
function validateEmailData(data) {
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
  secure: false, // TLS
  auth: {
    user: process.env.BREVO_SMTP_USER,    // ex: '9352b1002@smtp-brevo.com'
    pass: process.env.BREVO_SMTP_PASS,    // mot de passe SMTP généré Brevo
  },
});

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Méthode non autorisée' }),
    };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Body JSON invalide' }),
    };
  }

  const validationError = validateEmailData(body);
  if (validationError) {
    return {
      statusCode: 400,
      body: JSON.stringify(validationError),
    };
  }

  const { name, email, message } = body;

  if (!process.env.BREVO_SMTP_USER || !process.env.BREVO_SMTP_PASS) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Configuration SMTP Brevo manquante' }),
    };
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
      replyTo: email, // permet de répondre directement à l'expéditeur
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Email envoyé avec succès',
        messageId: info.messageId,
      }),
    };
  } catch (error) {
    console.error('Erreur Nodemailer:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: `Échec de l'envoi: ${error.message}` }),
    };
  }
};
