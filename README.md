# giovweb.fr

Le site de **Giovanni Di Via**, développeur web indépendant : vitrine, tarifs,
études de cas, assistant qui répond aux questions des visiteurs.

En ligne sur **[www.giovweb.fr](https://www.giovweb.fr)**.

Le dépôt est public pour une raison simple : le site affirme que le code est
testé et mesuré. Autant pouvoir le vérifier.

## Ce qu'il y a dedans

|                           |                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------- |
| Cadre                     | Next.js 16 (App Router), React 19, TypeScript                                      |
| Styles                    | Tailwind CSS 4, une feuille maison dans `src/styles`                               |
| Tests                     | Vitest                                                                             |
| Hébergement               | Vercel, derrière Cloudflare                                                        |
| Dépendances de production | 6 paquets (`@vercel/blob`, `clsx`, `tailwind-merge`, `next`, `react`, `react-dom`) |

Pas de base de données : les textes et les études de cas sont du TypeScript
dans `src/content`, relus comme du code.

- **Formulaire de contact** — Cloudflare Email Service, protégé par Turnstile,
  sans serveur SMTP.
- **Assistant** — une chaîne de repli entre fournisseurs gratuits (Groq, Gemini,
  Mistral, Cloudflare Workers AI, OpenRouter, NVIDIA, Z.ai) : un service sans clé
  est simplement sauté.
- **Avis clients** : déposés par les visiteurs et publiés aussitôt, sans
  relecture ni tri : `/avis` montre tout ce qui arrive, dans l'ordre d'arrivée.
  `/admin` ne permet que deux gestes, annoncés sur la page : reprendre un avis
  sur l'accueil, ou retirer un message qui n'est pas un avis.
- **Statistiques** — maison, sans cookie ni service tiers, visiteurs hachés avec
  un sel ; en production elles sont écrites dans un stockage Blob privé. Les
  humains sont comptés par le script de la page, les robots à la réception de
  la page côté serveur : `/admin` montre les deux publics séparément, et nomme
  les robots qui passent (moteurs de recherche, robots d'IA, aperçus de lien).
- **Pour les agents** — chaque page existe en Markdown (`/llms.txt`,
  `/llms-full.txt`, l'adresse d'une page suivie de `.md`, ou l'en-tête
  `Accept: text/markdown`). Les signaux de contenu sont servis dans l'en-tête
  HTTP `Content-Signal` : ici tout est autorisé, y compris l'entraînement.

## Faire tourner le site

```bash
npm install
cp .env.example .env   # puis remplir ce dont on a besoin
npm run dev
```

Aucune clé n'est obligatoire pour voir le site : sans clé d'IA l'assistant
répond qu'il est indisponible, sans jeton Cloudflare le formulaire ne part pas.
`.env.example` décrit chaque variable et où l'obtenir.

| Commande                      | Effet                                               |
| ----------------------------- | --------------------------------------------------- |
| `npm run dev`                 | serveur de développement                            |
| `npm run build` / `npm start` | construction et service de la version de production |
| `npm run check`               | lint, types, tests et format — ce que la CI exige   |
| `npm test`                    | les tests seuls                                     |
| `npm run format`              | met le code au format Prettier                      |

## Ce que la CI vérifie

À chaque poussée sur `main` et à chaque pull request
([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) :

1. ESLint, `tsc --noEmit`, Prettier, les tests Vitest ;
2. `npm audit --omit=dev --audit-level=high` — aucune alerte haute ou critique
   tolérée dans les dépendances livrées ;
3. la construction de production ;
4. Lighthouse CI sur quatre pages ([`lighthouserc.json`](lighthouserc.json)),
   rapports conservés en artefacts.

Dernière mesure Lighthouse de la version en ligne (médiane de trois passes) :
performance **95** sur mobile et **100** sur ordinateur, accessibilité **100**,
bonnes pratiques **100**.

## Structure

```
src/app        les pages et les routes (App Router)
src/sections   les grandes bandes d'une page (accroche, vitrine, contact…)
src/components les briques réutilisables
src/content    les textes, tarifs et études de cas
src/lib        l'assistant, les statistiques, l'accès /admin, le Markdown
scripts        les outils d'à-côté (identité visuelle, films, publications)
```

## Licence

Code lisible, pas réutilisable : voir [LICENCE](LICENCE).
