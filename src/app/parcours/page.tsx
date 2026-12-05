import PageShell, { PageIntro } from '@/components/PageShell';
import About from '@/sections/About';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Parcours',
  description:
    'Giovanni, 18 ans, développeur web à Toulouse : ses débuts à 14 ans, ses études en MP2I et ses outils.',
  path: '/parcours',
});

export default function Parcours() {
  return (
    <PageShell breadcrumb={[{ name: 'Parcours', path: '/parcours' }]}>
      <PageIntro eyebrow="Parcours" title="Je code depuis mes 14 ans">
        <p>
          Étudiant en MP2I à Toulouse, développeur indépendant depuis mes
          17&nbsp;ans.
        </p>
      </PageIntro>
      <About />
    </PageShell>
  );
}
