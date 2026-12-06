// Côté navigateur : chargement du script Turnstile et obtention d'un jeton.
// Partagé par le formulaire de contact et celui des avis.

type Turnstile = {
  render: (
    element: string | HTMLElement,
    options: {
      sitekey?: string;
      callback: (token: string) => void;
      'error-callback': () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
};

type TurnstileWindow = Window & { turnstile?: Turnstile };

const TURNSTILE_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Le script anti-robot n'est chargé qu'à l'approche du formulaire : les
// visiteurs qui ne l'utilisent pas ne le téléchargent jamais.
export function loadTurnstile() {
  if (document.querySelector(`script[src="${TURNSTILE_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = TURNSTILE_SRC;
  script.async = true;
  document.head.appendChild(script);
}

function waitForTurnstile(timeoutMs = 10000): Promise<Turnstile> {
  loadTurnstile();
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      const turnstile = (window as TurnstileWindow).turnstile;
      if (turnstile) return resolve(turnstile);
      if (Date.now() - started > timeoutMs) {
        return reject(new Error('Turnstile non chargé'));
      }
      window.setTimeout(check, 100);
    };
    check();
  });
}

// Le widget se dessine dans `container` et rend un jeton à usage unique, que
// le serveur fait vérifier par Cloudflare.
export async function getTurnstileToken(
  container: HTMLElement | null
): Promise<string> {
  const turnstile = await waitForTurnstile();
  if (!container) throw new Error('Turnstile sans conteneur');
  container.replaceChildren();

  return new Promise((resolve, reject) => {
    turnstile.render(container, {
      sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY,
      callback: resolve,
      'error-callback': () => reject(new Error('Turnstile en erreur')),
    });
  });
}
