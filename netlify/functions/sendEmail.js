/* eslint-disable @typescript-eslint/no-require-imports */
const nodemailer = require('nodemailer');

// =======================
// TURNSTILE VERIFY (NEW)
// =======================
async function verifyTurnstile(token, ip) {
  if (!process.env.TURNSTILE_SECRET) return true; // optionnel désactivé

  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET,
        response: token,
        remoteip: ip || '',
      }),
    }
  );

  const data = await res.json();
  return data.success === true;
}

// Fonction d'échappement HTML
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

const verifyConnection = async () => {
  try {
    await transporter.verify();
    return true;
  } catch {
    return false;
  }
};

// =======================
// HANDLER
// =======================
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

  // =======================
  // TURNSTILE CHECK (NEW)
  // =======================
  const token = body.turnstileToken;

  const ip =
    event.headers['x-forwarded-for']?.split(',')[0] ||
    event.headers['client-ip'];

  const isHuman = await verifyTurnstile(token, ip);

  if (!isHuman) {
    return {
      statusCode: 403,
      body: JSON.stringify({ error: 'Bot détecté (Turnstile)' }),
    };
  }

  // Validation data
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

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: 'giov.di.via@gmail.com',
      replyTo: safeEmail,
      subject: `🔔 Nouveau message de ${safeName}`,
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
    };

    const info = await transporter.sendMail(mailOptions);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        messageId: info.messageId,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message || 'Erreur inconnue',
      }),
    };
  }
};