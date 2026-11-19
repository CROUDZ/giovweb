import Link from 'next/link';
import { cn } from '@/lib/utils';
import { logout } from './actions';
import ConversationList from './ConversationList';
import { card } from './styles';
import {
  PERIODS,
  type Bucket,
  type Period,
  type Ranking,
  type Stats,
} from './stats';

const number = new Intl.NumberFormat('fr-FR');

const DEVICE_LABELS: Record<string, string> = {
  mobile: 'Mobile',
  tablette: 'Tablette',
  ordinateur: 'Ordinateur',
};

const languageNames = new Intl.DisplayNames(['fr'], { type: 'language' });
const regionNames = new Intl.DisplayNames(['fr'], { type: 'region' });

function displayName(names: Intl.DisplayNames, code: string) {
  try {
    return names.of(code) ?? code;
  } catch {
    return code;
  }
}

export default function Dashboard({
  period,
  stats,
}: {
  period: Period;
  stats: Stats;
}) {
  const { totals } = stats;
  const tiles = [
    { label: 'Visiteurs', value: totals.visitors },
    { label: 'Visites', value: totals.visits },
    { label: 'Pages vues', value: totals.pageviews },
    { label: 'Conversations', value: totals.conversations },
    { label: 'Messages de contact', value: totals.contacts },
  ];

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="heading text-[clamp(2rem,5vw,3rem)]">Statistiques</h1>
          <form action={logout}>
            <button type="submit" className="btn btn-outline py-2! px-4!">
              Se déconnecter
            </button>
          </form>
        </header>

        <nav aria-label="Période" className="mt-6 flex flex-wrap gap-2">
          {PERIODS.map((item) => (
            <Link
              key={item.value}
              href={`/admin?periode=${item.value}`}
              aria-current={item.value === period.value ? 'page' : undefined}
              className={cn(
                'rounded-full border-[1.5px] px-4 py-1.5 text-base font-semibold transition-colors',
                item.value === period.value
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line text-ink hover:border-ink'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <section
          aria-label="Chiffres clés"
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5"
        >
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className={cn(card, 'last:col-span-2 lg:last:col-span-1')}
            >
              <p className="text-sm text-muted">{tile.label}</p>
              <p className="display mt-2 text-[clamp(2.25rem,6vw,3.25rem)] tabular-nums">
                {number.format(tile.value)}
              </p>
            </div>
          ))}
        </section>
        <p className="mt-3 text-sm text-muted">
          Sans cookie&nbsp;: un visiteur qui revient un autre jour compte de
          nouveau.
        </p>

        <section className={cn(card, 'mt-6')}>
          <h2 className="text-lg font-semibold">
            Visiteurs {period.days === 1 ? 'par heure' : 'par jour'}
          </h2>
          <VisitorsChart buckets={stats.buckets} />
        </section>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <RankingCard title="Pages" unit="vues" ranking={stats.pages} />
          <RankingCard title="Sources" ranking={stats.sources} />
          <RankingCard
            title="Appareils"
            ranking={stats.devices.map((row) => ({
              ...row,
              label: DEVICE_LABELS[row.label] ?? row.label,
            }))}
          />
          <RankingCard title="Navigateurs" ranking={stats.browsers} />
          <RankingCard title="Systèmes" ranking={stats.systems} />
          {stats.countries.length > 0 ? (
            <RankingCard
              title="Pays"
              ranking={stats.countries.map((row) => ({
                ...row,
                label: displayName(regionNames, row.label),
              }))}
            />
          ) : (
            <RankingCard
              title="Langues"
              ranking={stats.languages.map((row) => ({
                ...row,
                label: displayName(languageNames, row.label),
              }))}
            />
          )}
        </div>

        <section className="mt-12">
          <h2 className="heading text-[clamp(1.5rem,4vw,2.25rem)]">
            Conversations de l’assistant
          </h2>
          {stats.conversations.length === 0 ? (
            <p className="mt-4 text-muted">
              Aucune conversation sur cette période.
            </p>
          ) : (
            <ConversationList conversations={stats.conversations} />
          )}
        </section>
      </div>
    </main>
  );
}

function VisitorsChart({ buckets }: { buckets: Bucket[] }) {
  const max = Math.max(1, ...buckets.map((bucket) => bucket.visitors));
  const dense = buckets.length > 40;
  const ticks = [0, Math.floor((buckets.length - 1) / 2), buckets.length - 1];

  return (
    <div className="mt-6">
      <div className="relative">
        <span className="absolute -top-5 left-0 text-xs text-muted tabular-nums">
          {number.format(max)}
        </span>
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-line" />
        <div
          className={cn(
            'flex h-48 items-end border-b border-line',
            dense ? 'gap-px' : 'gap-[2px]'
          )}
        >
          {buckets.map((bucket, index) => {
            const align =
              index < buckets.length / 4
                ? 'left-0'
                : index > (buckets.length * 3) / 4
                  ? 'right-0'
                  : 'left-1/2 -translate-x-1/2';
            return (
              <div
                key={index}
                tabIndex={0}
                aria-label={`${bucket.label} : ${bucket.visitors} visiteurs, ${bucket.pageviews} pages vues`}
                className="group relative flex h-full min-w-0 flex-1 items-end outline-none"
              >
                <div
                  className="w-full rounded-t-[4px] bg-violette transition-opacity group-hover:opacity-80 group-focus-visible:opacity-80"
                  style={{ height: `${(bucket.visitors / max) * 100}%` }}
                />
                <div
                  className={cn(
                    'pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-xs text-paper group-hover:block group-focus-visible:block',
                    align
                  )}
                >
                  <p className="font-semibold">{bucket.label}</p>
                  <p className="tabular-nums">
                    {number.format(bucket.visitors)} visiteurs ·{' '}
                    {number.format(bucket.pageviews)} pages vues
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted">
        {[...new Set(ticks)].map((tick) => (
          <span key={tick}>{buckets[tick]?.label}</span>
        ))}
      </div>
    </div>
  );
}

function RankingCard({
  title,
  ranking,
  unit = 'visiteurs',
}: {
  title: string;
  ranking: Ranking;
  unit?: string;
}) {
  const max = Math.max(1, ...ranking.map((row) => row.count));

  return (
    <section className={card}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-xs text-muted">{unit}</span>
      </div>
      {ranking.length === 0 ? (
        <p className="mt-4 text-base text-muted">Pas encore de données.</p>
      ) : (
        <table className="mt-4 w-full text-base">
          <tbody>
            {ranking.map((row) => (
              <tr key={row.label}>
                <td className="relative py-0.5 pr-3">
                  <div
                    aria-hidden
                    className="absolute inset-y-0.5 left-0 rounded-[4px] bg-violette/12"
                    style={{ width: `${(row.count / max) * 100}%` }}
                  />
                  <span className="relative block truncate px-2 py-1">
                    {row.label}
                  </span>
                </td>
                <td className="w-0 py-0.5 text-right tabular-nums font-semibold">
                  {number.format(row.count)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
