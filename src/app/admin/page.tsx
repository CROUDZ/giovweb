import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAdmin, isAdminEnabled } from '@/lib/admin';
import { readReviews } from '@/lib/reviews/store';
import { AUDIENCES, PERIODS, getStats } from './stats';
import Dashboard from './Dashboard';
import Login from './Login';

export const metadata: Metadata = {
  title: 'Admin | Giovanni Dev',
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{
    periode?: string;
    public?: string;
    erreur?: string;
  }>;
}) {
  // Sans clé configurée, la page n'existe pas
  if (!isAdminEnabled()) notFound();

  const { periode, public: qui, erreur } = await searchParams;
  if (!(await isAdmin())) return <Login error={erreur} />;

  const period = PERIODS.find((item) => item.value === periode) ?? PERIODS[1];
  const audience = AUDIENCES.find((item) => item.value === qui) ?? AUDIENCES[0];
  const [stats, reviews] = await Promise.all([
    getStats(period, audience),
    readReviews(),
  ]);
  return (
    <Dashboard
      period={period}
      audience={audience}
      stats={stats}
      reviews={reviews}
    />
  );
}
