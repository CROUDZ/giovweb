// Variables d'environnement, passables en paramètre pour les tests
type Env = Record<string, string | undefined>;
// Outils communs aux routes API : adresse IP du visiteur, limite de débit et
// lecture d'un corps JSON de taille bornée.

// Adresse IP du visiteur, sans faire confiance à ce qu'il peut écrire lui-même.
// - CLIENT_IP_HEADER (facultatif) : en-tête posé par le proxy de confiance,
//   par exemple « cf-connecting-ip » derrière Cloudflare.
// - Sur Vercel, « x-real-ip » est écrit par la plateforme.
// - Sur un VPS derrière nginx (proxy_add_x_forwarded_for), la dernière valeur
//   de X-Forwarded-For est celle que nginx a vue : les précédentes peuvent
//   être inventées par le visiteur.
export function clientIp(headers: Headers, env: Env = process.env) {
  const custom = env.CLIENT_IP_HEADER?.trim().toLowerCase();
  if (custom) return headers.get(custom)?.trim() || 'inconnue';

  if (env.VERCEL) {
    return headers.get('x-real-ip')?.trim() || 'inconnue';
  }

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const last = forwarded.split(',').at(-1)?.trim();
    if (last) return last;
  }
  return 'inconnue';
}

// Limite par clé (une IP en général) sur une fenêtre glissante, en mémoire.
// Sur un VPS, une seule instance : la limite est exacte. Sur Vercel, chaque
// instance a sa propre mémoire : c'est un frein, pas une garantie.
export function createRateLimiter({
  max,
  windowMs,
  maxKeys = 10_000,
}: {
  max: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const hits = new Map<string, number[]>();

  return function isLimited(key: string, now = Date.now()) {
    const recent = (hits.get(key) ?? []).filter(
      (time) => now - time < windowMs
    );
    recent.push(now);
    // Une Map réinsérée passe en dernier : les plus anciennes clés sortent en premier
    hits.delete(key);
    hits.set(key, recent);
    if (hits.size > maxKeys) {
      const oldest = hits.keys().next().value;
      if (oldest !== undefined) hits.delete(oldest);
    }
    return recent.length > max;
  };
}

export class BodyTooLargeError extends Error {}

// Lit le corps en texte en refusant au-delà de maxBytes, puis le parse en JSON.
// Renvoie undefined si le JSON est invalide.
export async function readJsonBody(
  request: Request,
  maxBytes: number
): Promise<unknown> {
  const declared = Number(request.headers.get('content-length'));
  if (declared > maxBytes) throw new BodyTooLargeError();

  const text = await request.text();
  if (new TextEncoder().encode(text).length > maxBytes) {
    throw new BodyTooLargeError();
  }
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
