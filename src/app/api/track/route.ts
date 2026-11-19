import { clientIp, recordEvent } from '@/lib/analytics';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 60;

// Limite par IP, par instance (best effort, comme pour le chat)
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

// Reçoit les pages vues envoyées par navigator.sendBeacon (corps en texte brut)
export async function POST(request: Request) {
  if (isRateLimited(clientIp(request.headers))) {
    return new Response(null, { status: 429 });
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }

  if (
    !data ||
    typeof data.path !== 'string' ||
    !data.path.startsWith('/') ||
    data.path.startsWith('/admin')
  ) {
    return new Response(null, { status: 400 });
  }

  await recordEvent(request, 'pageview', data);
  return new Response(null, { status: 204 });
}
