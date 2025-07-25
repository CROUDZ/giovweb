// server/routers/email.ts
import { router, publicProcedure } from '../trpc';
import { z } from 'zod';
import nodemailer from 'nodemailer';

// Configuration du transporteur avec plus d'options
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // smtp.gmail.com
  port: Number(process.env.SMTP_PORT), // 465
  secure: true, // true pour port 465
  auth: {
    user: process.env.SMTP_USER, // giov.di.via@gmail.com
    pass: process.env.SMTP_PASS, // mot de passe d'application
  },
  // Options additionnelles pour Gmail
  tls: {
    rejectUnauthorized: false,
  },
  debug: true, // Pour voir les logs détaillés
  logger: true,
});

// Fonction pour vérifier la connexion SMTP
const verifyConnection = async () => {
  try {
    await transporter.verify();
    console.log('✅ Serveur SMTP prêt pour envoyer des emails');
    return true;
  } catch (error) {
    console.error('❌ Erreur de connexion SMTP:', error);
    return false;
  }
};

export const emailRouter = router({
  send: publicProcedure
    .input(
      z.object({
        name: z.string().min(2).max(100),
        email: z.string().email('Email invalide'),
        message: z.string().min(10).max(1000),
      })
    )
    .mutation(async ({ input }) => {
      const { name, email, message } = input;

      try {
        console.log("🚀 Début de l'envoi d'email...");
        console.log('📧 Données:', {
          name,
          email,
          messageLength: message.length,
        });

        // Vérifier les variables d'environnement
        if (
          !process.env.SMTP_HOST ||
          !process.env.SMTP_USER ||
          !process.env.SMTP_PASS
        ) {
          throw new Error("Variables d'environnement SMTP manquantes");
        }

        console.log('🔧 Configuration SMTP:', {
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT,
          user: process.env.SMTP_USER,
          secure: true,
        });

        // Vérifier la connexion avant l'envoi
        const isConnected = await verifyConnection();
        if (!isConnected) {
          throw new Error('Impossible de se connecter au serveur SMTP');
        }

        // Configuration de l'email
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
          // Ajouter des headers pour éviter le spam
          headers: {
            'X-Priority': '1',
            'X-MSMail-Priority': 'High',
            Importance: 'high',
          },
        };

        console.log('📤 Envoi en cours vers:', mailOptions.to);

        // Envoyer l'email
        const info = await transporter.sendMail(mailOptions);

        console.log('✅ Email envoyé avec succès!');
        console.log('📨 Message ID:', info.messageId);
        console.log('📋 Réponse:', info.response);

        return {
          success: true,
          message: 'Email envoyé avec succès',
          messageId: info.messageId,
        };
      } catch (error: any) {
        console.error('❌ Erreur complète:', error);
        console.error('🔍 Stack trace:', error.stack);

        // Messages d'erreur plus spécifiques
        if (error.code === 'EAUTH') {
          throw new Error(
            "Erreur d'authentification SMTP. Vérifiez vos identifiants."
          );
        } else if (error.code === 'ECONNECTION') {
          throw new Error('Impossible de se connecter au serveur SMTP.');
        } else if (error.code === 'ETIMEDOUT') {
          throw new Error('Timeout de connexion SMTP.');
        } else {
          throw new Error(`Échec de l'envoi de l'email: ${error.message}`);
        }
      }
    }),
});

export type EmailRouter = typeof emailRouter;
