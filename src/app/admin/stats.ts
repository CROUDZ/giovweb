import { readEvents, type AnalyticsEvent } from '@/lib/analytics';
import { botFamily } from '@/lib/bots';
import { readChatLog, type ChatLogEntry } from '@/lib/chat/log';

export const PERIODS = [
  { value: '1', label: '24 h', days: 1 },
  { value: '7', label: '7 jours', days: 7 },
  { value: '30', label: '30 jours', days: 30 },
  { value: '90', label: '90 jours', days: 90 },
] as const;

export type Period = (typeof PERIODS)[number];

// Les visites humaines et les passages de robots sont comptés séparément :
// mélangés, les deux ne veulent plus rien dire. Le tableau de bord montre l'un
// ou l'autre (voir le champ « bot » dans src/lib/analytics.ts).
export const AUDIENCES = [
  { value: 'humains', label: 'Humains' },
  { value: 'robots', label: 'Robots' },
] as const;

export type Audience = (typeof AUDIENCES)[number];

const TIME_ZONE = 'Europe/Paris';
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
// Une visite se termine après 30 minutes sans page vue
const VISIT_GAP_MS = 30 * 60 * 1000;

const dayKey = new Intl.DateTimeFormat('fr-CA', { timeZone: TIME_ZONE });
const hourKey = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  day: '2-digit',
  hour: '2-digit',
});
const dayLabel = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});
const hourLabel = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
});

export type Bucket = {
  label: string;
  visitors: number;
  pageviews: number;
};

export type Ranking = { label: string; count: number }[];

export type ChatEntry = ChatLogEntry & { time: string };

export type Conversation = {
  id: string;
  start: string;
  turns: ChatEntry[];
};

function countVisits(pageviews: AnalyticsEvent[]) {
  const lastSeen = new Map<string, number>();
  let visits = 0;
  for (const event of pageviews) {
    const time = new Date(event.time).getTime();
    const previous = lastSeen.get(event.visitor);
    if (previous === undefined || time - previous > VISIT_GAP_MS) visits++;
    lastSeen.set(event.visitor, time);
  }
  return visits;
}

// Classement par visiteurs uniques (ou par occurrences si byVisitor = false)
function rank(
  events: AnalyticsEvent[],
  labelOf: (event: AnalyticsEvent) => string | null,
  byVisitor = true,
  limit = 8
): Ranking {
  const groups = new Map<string, Set<string> | number>();
  for (const event of events) {
    const label = labelOf(event);
    if (!label) continue;
    if (byVisitor) {
      const set = (groups.get(label) as Set<string>) || new Set<string>();
      set.add(event.visitor);
      groups.set(label, set);
    } else {
      groups.set(label, ((groups.get(label) as number) || 0) + 1);
    }
  }
  return [...groups]
    .map(([label, value]) => ({
      label,
      count: typeof value === 'number' ? value : value.size,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// D'où venaient les visiteurs qui ont écrit : la source de leur première page
// vue du jour. Le visiteur d'un message est calculé comme celui d'une page vue
// (empreinte du jour), les deux se retrouvent donc le même jour.
function contactOrigins(
  pageviews: AnalyticsEvent[],
  contacts: AnalyticsEvent[]
) {
  const firstSource = new Map<string, string>();
  for (const event of [...pageviews].sort((a, b) =>
    a.time.localeCompare(b.time)
  )) {
    if (firstSource.has(event.visitor)) continue;
    firstSource.set(
      event.visitor,
      event.source || event.referrer || 'Accès direct'
    );
  }
  return rank(
    contacts,
    (event) => firstSource.get(event.visitor) ?? 'Inconnue',
    false
  );
}

// « devis:accueil » devient « Devis · accueil »
const actionLabel = (action: string) => {
  const [name, ...detail] = action.split(':');
  const label = name.charAt(0).toUpperCase() + name.slice(1);
  return detail.length > 0 ? `${label} · ${detail.join(':')}` : label;
};

function buildBuckets(pageviews: AnalyticsEvent[], period: Period, now: Date) {
  const hourly = period.days === 1;
  const keyOf = (date: Date) =>
    hourly ? hourKey.format(date) : dayKey.format(date);

  const buckets = new Map<string, Bucket & { ids: Set<string> }>();
  const steps = hourly ? 24 : period.days;
  for (let i = steps - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * (hourly ? HOUR_MS : DAY_MS));
    const key = keyOf(date);
    if (buckets.has(key)) continue;
    buckets.set(key, {
      label: hourly ? hourLabel.format(date) : dayLabel.format(date),
      visitors: 0,
      pageviews: 0,
      ids: new Set(),
    });
  }

  for (const event of pageviews) {
    const bucket = buckets.get(keyOf(new Date(event.time)));
    if (!bucket) continue;
    bucket.pageviews++;
    bucket.ids.add(event.visitor);
  }

  return [...buckets.values()].map(({ ids, ...bucket }) => ({
    ...bucket,
    visitors: ids.size,
  }));
}

export async function getStats(period: Period, audience: Audience) {
  const now = new Date();
  const since = new Date(now.getTime() - period.days * DAY_MS);
  const robots = audience.value === 'robots';

  const events = await readEvents(since);
  const seen = events.filter((event) => event.type === 'pageview');
  const human = seen.filter((event) => !event.bot);
  const pageviews = robots ? seen.filter((event) => event.bot) : human;
  const contacts = events.filter((event) => event.type === 'contact');
  const actions = events.filter(
    (event) => event.type === 'action' && event.action && !event.bot
  );
  const visitors = new Set(pageviews.map((event) => event.visitor)).size;
  const chat = (await readChatLog<ChatEntry>()).filter(
    (entry) => new Date(entry.time) >= since
  );

  const conversations = new Map<string, Conversation>();
  for (const entry of chat) {
    const conversation = conversations.get(entry.conversationId) || {
      id: entry.conversationId,
      start: entry.time,
      turns: [],
    };
    conversation.turns.push(entry);
    conversations.set(entry.conversationId, conversation);
  }

  return {
    audience,
    // Sur les pastilles de choix : ce que l'autre vue contient
    seen: { humains: human.length, robots: seen.length - human.length },
    totals: {
      visitors,
      visits: countVisits(pageviews),
      pageviews: pageviews.length,
      conversations: conversations.size,
      contacts: contacts.length,
      // Part des visiteurs humains qui ont envoyé un message
      contactRate: robots || visitors === 0 ? 0 : contacts.length / visitors,
      // Un robot change souvent d'adresse IP : son nom compte mieux que son
      // empreinte de visiteur
      bots: new Set(pageviews.map((event) => event.bot).filter(Boolean)).size,
      aiPageviews: pageviews.filter(
        (event) => event.bot && botFamily(event.bot) === 'IA'
      ).length,
    },
    buckets: buildBuckets(pageviews, period, now),
    pages: rank(pageviews, (event) => event.path, false),
    actions: rank(
      actions,
      (event) => (event.action ? actionLabel(event.action) : null),
      true,
      12
    ),
    contactOrigins: contactOrigins(human, contacts),
    sources: rank(
      pageviews,
      (event) => event.source || event.referrer || 'Accès direct'
    ),
    devices: rank(pageviews, (event) => event.device),
    browsers: rank(pageviews, (event) => event.browser),
    systems: rank(pageviews, (event) => event.os),
    countries: rank(pageviews, (event) => event.country),
    languages: rank(pageviews, (event) => event.language),
    bots: rank(pageviews, (event) => event.bot ?? null, false),
    families: rank(
      pageviews,
      (event) => (event.bot ? botFamily(event.bot) : null),
      false
    ),
    conversations: [...conversations.values()]
      .sort((a, b) => b.start.localeCompare(a.start))
      .slice(0, 50),
  };
}

export type Stats = Awaited<ReturnType<typeof getStats>>;
