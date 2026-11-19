import { SYSTEM_PROMPT } from '@/lib/chat/prompt';
import { logChat } from '@/lib/chat/log';
import { PROVIDERS, type Provider } from '@/lib/chat/providers';
import { validateMessages, type ChatMessage } from '@/lib/chat/validate';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from '@/lib/request';

const MAX_BODY_BYTES = 64 * 1024;

// Temps maximal avant le premier mot, toute la chaîne comprise. On ne change
// de fournisseur que tant que rien n'a été envoyé au visiteur.
const TOTAL_BUDGET_MS = 20000;
const ATTEMPT_TIMEOUT_MS = 8000;
const MIN_ATTEMPT_MS = 1500;
// Durée maximale de la réponse une fois commencée
const STREAM_TIMEOUT_MS = 60000;

// Un fournisseur épuisé ou mal configuré est sauté pendant un moment
// (en mémoire du serveur, comme la limite par IP).
const RATE_LIMIT_COOLDOWN_MS = 60 * 1000;
const LONG_COOLDOWN_MS = 60 * 60 * 1000;
const cooldowns = new Map<string, number>();

// Limite par IP (exacte sur un VPS, par instance sur Vercel)
const isRateLimited = createRateLimiter({ max: 30, windowMs: 10 * 60 * 1000 });

class ProviderError extends Error {
  constructor(
    message: string,
    public cooldownMs = 0
  ) {
    super(message);
  }
}

function cooldownFor(status: number, headers: Headers, text: string) {
  if (status === 401 || status === 403 || status === 404) {
    return LONG_COOLDOWN_MS;
  }
  if (status !== 429) return 0;
  // Quota journalier atteint : inutile de réessayer avant longtemps
  if (/per.?day|daily/i.test(text)) return LONG_COOLDOWN_MS;
  const retryAfter = Number(headers.get('retry-after'));
  return retryAfter > 0 ? retryAfter * 1000 : RATE_LIMIT_COOLDOWN_MS;
}

type ReplyStream = {
  provider: Provider;
  first: string;
  rest: AsyncGenerator<string>;
  finish: () => void;
};

// Lit le flux SSE (format OpenAI) et renvoie les morceaux de texte
async function* readDeltas(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) return;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') return;

      let event;
      try {
        event = JSON.parse(data);
      } catch {
        continue;
      }
      if (event.error) {
        throw new ProviderError(JSON.stringify(event.error).slice(0, 200));
      }
      const delta: unknown = event.choices?.[0]?.delta?.content;
      if (typeof delta === 'string' && delta) yield delta;
    }
  }
}

// Ouvre le flux et attend le premier morceau de texte
async function startStream(
  provider: Provider,
  messages: ChatMessage[],
  timeoutMs: number
): Promise<ReplyStream> {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new ProviderError('Délai dépassé')),
    timeoutMs
  );

  try {
    const response = await fetch(`${provider.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${provider.apiKey}`,
      },
      body: JSON.stringify({
        model: provider.model,
        // Réponses courtes ; une limite basse ménage aussi le quota par minute
        // de Groq, qui compte max_tokens dans chaque requête
        max_tokens: 800,
        stream: true,
        ...provider.params,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      }),
      signal: controller.signal,
    });

    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => '');
      throw new ProviderError(
        `HTTP ${response.status} ${text.slice(0, 200)}`,
        cooldownFor(response.status, response.headers, text)
      );
    }

    const rest = readDeltas(response.body);
    let first = '';
    while (!first) {
      const { done, value } = await rest.next();
      if (done) throw new ProviderError('Réponse vide');
      first = value.trimStart();
    }

    clearTimeout(timer);
    const streamTimer = setTimeout(() => controller.abort(), STREAM_TIMEOUT_MS);
    return {
      provider,
      first,
      rest,
      finish: () => {
        clearTimeout(streamTimer);
        controller.abort();
      },
    };
  } catch (error) {
    clearTimeout(timer);
    controller.abort();
    throw error;
  }
}

// Essaie chaque fournisseur disponible jusqu'à ce que l'un commence à répondre
async function startReply(messages: ChatMessage[]) {
  const deadline = Date.now() + TOTAL_BUDGET_MS;

  for (const provider of PROVIDERS) {
    if (!provider.apiKey) continue;
    if ((cooldowns.get(provider.id) || 0) > Date.now()) continue;

    const remaining = deadline - Date.now();
    if (remaining < MIN_ATTEMPT_MS) break;

    try {
      return await startStream(
        provider,
        messages,
        Math.min(remaining, ATTEMPT_TIMEOUT_MS)
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`Fournisseur ${provider.id} en échec :`, message);
      if (error instanceof ProviderError && error.cooldownMs) {
        cooldowns.set(provider.id, Date.now() + error.cooldownMs);
      }
    }
  }

  return null;
}

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request.headers))) {
    return Response.json({ error: 'Trop de messages' }, { status: 429 });
  }

  let body: { messages?: unknown; conversationId?: unknown } | undefined;
  try {
    body = (await readJsonBody(request, MAX_BODY_BYTES)) as typeof body;
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return Response.json(
        { error: 'Conversation trop longue' },
        { status: 413 }
      );
    }
    throw error;
  }

  const messages = body?.messages;
  if (!validateMessages(messages)) {
    return Response.json({ error: 'Conversation invalide' }, { status: 400 });
  }

  const startedAt = Date.now();
  const conversationId =
    typeof body?.conversationId === 'string' &&
    /^[\w-]{1,64}$/.test(body.conversationId)
      ? body.conversationId
      : 'inconnue';
  const logBase = {
    conversationId,
    turn: (messages.length + 1) / 2,
    question: messages[messages.length - 1].content,
  };

  const reply = await startReply(
    messages.map(({ role, content }) => ({ role, content }))
  );

  if (!reply) {
    console.error('Chat : aucun fournisseur disponible');
    await logChat({
      ...logBase,
      reply: '',
      status: 'indisponible',
      provider: null,
      model: null,
      durationMs: Date.now() - startedAt,
    });
    return Response.json(
      { error: 'Assistant très sollicité' },
      { status: 503 }
    );
  }

  let fullReply = reply.first;
  let logged = false;
  const finish = (status: 'ok' | 'interrompu' | 'abandonné') => {
    reply.finish();
    if (logged) return;
    logged = true;
    void logChat({
      ...logBase,
      reply: fullReply.trim(),
      status,
      provider: reply.provider.id,
      model: reply.provider.model,
      durationMs: Date.now() - startedAt,
    });
  };

  // Le visiteur est parti avant le premier mot
  if (request.signal.aborted) {
    finish('abandonné');
    return new Response(null, { status: 499 });
  }

  // Texte brut envoyé au fil de l'eau ; une coupure en cours de route
  // laisse au visiteur la partie déjà reçue.
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(reply.first));
    },
    async pull(controller) {
      try {
        const { done, value } = await reply.rest.next();
        if (!done) {
          fullReply += value;
          controller.enqueue(encoder.encode(value));
          return;
        }
        finish('ok');
      } catch (error) {
        // Après un abandon, l'arrêt du flux est voulu : rien à signaler
        if (!logged) {
          const message =
            error instanceof Error ? error.message : String(error);
          console.warn('Chat : flux interrompu :', message);
        }
        finish('interrompu');
      }
      controller.close();
    },
    cancel() {
      finish('abandonné');
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
