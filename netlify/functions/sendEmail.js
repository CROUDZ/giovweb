/* eslint-disable @typescript-eslint/no-require-imports */
const nodemailer = require('nodemailer');

// Fonction d'échappement HTML pour prévenir les XSS
function escapeHtml(text) {
  const htmlEntities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return String(text).replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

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

// Adaptation Netlify Function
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

    // Échapper les données utilisateur
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: 'giov.di.via@gmail.com',
      subject: `🔔 Nouveau message de ${safeName}`,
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
              <span style="color: #6b7280; margin-left: 10px;">${safeName}</span>
            </div>
            <div style="margin-bottom: 15px;">
              <strong style="color: #374151;">📧 Email :</strong>
              <a href="mailto:${safeEmail}" style="color: #2563eb; margin-left: 10px; text-decoration: none;">${safeEmail}</a>
            </div>
            <div style="margin-bottom: 20px;">
              <strong style="color: #374151;">💬 Message :</strong>
              <div style="background-color: #f3f4f6; padding: 15px; border-radius: 6px; margin-top: 10px; line-height: 1.6;">
                ${safeMessage.replace(/\n/g, '<br>')}
              </div>
            </div>
            <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <a href="mailto:${safeEmail}" style="background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block;">
                Répondre à ${safeName}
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

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Email envoyé avec succès',
        messageId: info.messageId,
      }),
    };
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      typeof error.code === 'string'
    ) {
      const code = error.code;
      if (code === 'EAUTH') {
        return {
          statusCode: 401,
          body: JSON.stringify({
            error: "Erreur d'authentification SMTP. Vérifiez vos identifiants.",
          }),
        };
      } else if (code === 'ECONNECTION') {
        return {
          statusCode: 503,
          body: JSON.stringify({
            error: 'Impossible de se connecter au serveur SMTP.',
          }),
        };
      } else if (code === 'ETIMEDOUT') {
        return {
          statusCode: 504,
          body: JSON.stringify({ error: 'Timeout de connexion SMTP.' }),
        };
      }
    }
    const message =
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message
        : 'Erreur inconnue';
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: `Échec de l'envoi de l'email: ${message}`,
      }),
    };
  }
};
