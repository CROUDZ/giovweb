import { isValidAction, recordEvent } from '@/lib/analytics';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from '@/lib/request';

const MAX_BODY_BYTES = 4 * 1024;
const isRateLimited = createRateLimiter({ max: 60, windowMs: 10 * 60 * 1000 });

// Reçoit les pages vues et les actions envoyées par navigator.sendBeacon
// (corps en texte brut)
export async function POST(request: Request) {
  if (isRateLimited(clientIp(request.headers))) {
    return new Response(null, { status: 429 });
  }

  let data: unknown;
  try {
    data = await readJsonBody(request, MAX_BODY_BYTES);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return new Response(null, { status: 413 });
    }
    throw error;
  }

  if (!data || typeof data !== 'object') {
    return new Response(null, { status: 400 });
  }
  const event = data as Record<string, unknown>;
  if (
    typeof event.path !== 'string' ||
    !event.path.startsWith('/') ||
    event.path.startsWith('/admin')
  ) {
    return new Response(null, { status: 400 });
  }

  if (event.type === 'action') {
    if (!isValidAction(event.action)) {
      return new Response(null, { status: 400 });
    }
    await recordEvent(request, 'action', event);
  } else {
    await recordEvent(request, 'pageview', event);
  }
  return new Response(null, { status: 204 });
}
