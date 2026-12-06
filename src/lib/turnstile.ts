// Vérification du jeton anti-robot Cloudflare Turnstile, côté serveur.
// Commune au formulaire de contact et au dépôt d'un avis : les deux sont des
// formulaires publics qui écrivent quelque part.

// `where` ne sert qu'aux logs du serveur, pour savoir quel formulaire a
// refusé un envoi.
export async function verifyTurnstile(
  token: unknown,
  ip: string,
  where: string
) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    // En production, pas de clé = pas d'envoi : on ne laisse jamais passer
    // les robots par oubli de configuration
    if (process.env.NODE_ENV === 'production') {
      console.error(`${where} : TURNSTILE_SECRET manquant, envoi refusé`);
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
    console.error(`${where} : vérification Turnstile impossible :`, error);
    return false;
  }
}
