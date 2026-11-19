import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAdmin, isAdminEnabled } from '@/lib/admin';
import { PERIODS, getStats } from './stats';
import Dashboard from './Dashboard';
import Login from './Login';

export const metadata: Metadata = {
  title: 'Admin | Giovanni Dev',
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ periode?: string; erreur?: string }>;
}) {
  // Sans clé configurée, la page n'existe pas
  if (!isAdminEnabled()) notFound();

  const { periode, erreur } = await searchParams;
  if (!(await isAdmin())) return <Login error={erreur} />;

  const period = PERIODS.find((item) => item.value === periode) ?? PERIODS[1];
  const stats = await getStats(period);
  return <Dashboard period={period} stats={stats} />;
}
