// Chaîne de fournisseurs d'IA gratuits, essayés dans l'ordre.
// Un fournisseur n'est utilisé que si sa clé est définie : pour en retirer un,
// supprimer sa variable d'environnement. Chaque modèle peut être remplacé par
// sa variable *_MODEL sans toucher au code.
// Tous exposent une API compatible OpenAI (POST {baseURL}/chat/completions).
// Offres vérifiées en novembre 2026 ; elles changent souvent.

export type Provider = {
  id: string;
  baseURL: string;
  apiKey: string | undefined;
  model: string;
  params?: Record<string, unknown>;
};

export const PROVIDERS: Provider[] = [
  {
    // Très rapide, 1 000 requêtes / jour
    id: 'groq',
    baseURL: 'https://api.groq.com/openai/v1',
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
    params: { reasoning_effort: 'low' },
  },
  {
    // Meilleur français, mais lent (il réfléchit avant d'écrire)
    // et 20 requêtes / jour seulement
    id: 'gemini-flash',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai',
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_FLASH_MODEL || 'gemini-flash-latest',
    params: { reasoning_effort: 'low' },
  },
  {
    // Même clé que gemini-flash, 500 requêtes / jour
    id: 'gemini-flash-lite',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai',
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_LITE_MODEL || 'gemini-flash-lite-latest',
  },
  {
    // Offre « Experiment », limites propres au compte
    id: 'mistral',
    baseURL: 'https://api.mistral.ai/v1',
    apiKey: process.env.MISTRAL_API_KEY,
    model: process.env.MISTRAL_MODEL || 'mistral-small-latest',
  },
  {
    // 10 000 neurones / jour
    id: 'cloudflare',
    baseURL: `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`,
    apiKey:
      process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN,
    model:
      process.env.CLOUDFLARE_MODEL ||
      '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  },
  {
    // Routeur vers les modèles gratuits du moment, 50 requêtes / jour
    id: 'openrouter',
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    model: process.env.OPENROUTER_MODEL || 'openrouter/free',
  },
  {
    // Gratuit pour les développeurs, souvent plus lent
    id: 'nvidia',
    baseURL: 'https://integrate.api.nvidia.com/v1',
    apiKey: process.env.NVIDIA_API_KEY,
    model: process.env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-lightning-30b-a3b',
  },
  {
    // Gratuit sans quota journalier : dernier recours
    id: 'zai',
    baseURL: 'https://api.z.ai/api/paas/v4',
    apiKey: process.env.ZAI_API_KEY,
    model: process.env.ZAI_MODEL || 'glm-4.7-flash',
    params: { thinking: { type: 'disabled' } },
  },
];
