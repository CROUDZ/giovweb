import type { NextConfig } from 'next';
import { CONTENT_SIGNAL } from './src/lib/content-signal';

const isDev = process.env.NODE_ENV !== 'production';

// Politique de sécurité du contenu.
// - 'unsafe-inline' reste nécessaire pour les scripts : Next.js injecte ses
//   données de page en ligne. Le remplacer par un nonce obligerait à rendre
//   chaque page à la demande (plus de pages statiques), pour un gain faible :
//   le seul contenu que les visiteurs fournissent (les avis) n'est affiché
//   qu'en texte, échappé par React.
// - 'unsafe-eval' n'est autorisé qu'en développement (rechargement à chaud).
// - Cloudflare Turnstile (anti-robot du formulaire) charge un script et une iframe.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // HTTPS imposé pendant 2 ans (ignoré par les navigateurs en HTTP local)
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  // Ce que les moteurs et les assistants peuvent faire du contenu : tout est
  // autorisé ici (voir src/lib/content-signal.ts)
  { key: 'Content-Signal', value: CONTENT_SIGNAL },
];

const nextConfig: NextConfig = {
  // Pas d'en-tête « X-Powered-By: Next.js »
  poweredByHeader: false,

  compiler: {
    // Garde les erreurs, avertissements et le journal du chat dans les logs du serveur
    removeConsole: isDev ? false : { exclude: ['error', 'warn', 'info'] },
  },

  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },

  async redirects() {
    return [
      // L'assistant n'a plus de page : il est dans la bande de contact de
      // l'accueil. Les liens déjà indexés y mènent.
      { source: '/assistant', destination: '/#contact', permanent: true },
      { source: '/assistant.md', destination: '/index.md', permanent: true },
    ];
  },
};

export default nextConfig;
