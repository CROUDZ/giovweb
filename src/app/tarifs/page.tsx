import PageShell, { PageIntro } from '@/components/PageShell';
import OnThisPage from '@/components/OnThisPage';
import PriceDetails from '@/sections/PriceDetails';
import Services from '@/sections/Services';
import Method from '@/sections/Method';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Prix et déroulé d’un projet',
  description:
    'Les prix types de Giovanni, du site d’une page à l’application sur mesure, ce qu’ils comprennent, les services proposés et le déroulé d’un projet.',
  path: '/tarifs',
});

export default function Tarifs() {
  return (
    <PageShell breadcrumb={[{ name: 'Prix', path: '/tarifs' }]}>
      <PageIntro eyebrow="Prix" title="Des prix clairs, un devis gratuit">
        <p>
          Cinq niveaux types, du site d’une page à l’application sur mesure.
          Votre devis précis est gratuit et sans engagement.
        </p>
      </PageIntro>

      <OnThisPage
        items={[
          { id: 'prix', label: 'Les niveaux' },
          { id: 'services', label: 'Ce que je réalise' },
          { id: 'methode', label: 'Déroulé d’un projet' },
        ]}
      />

      {/* Le sommaire collant s'ajoute à l'en-tête au-dessus des ancres */}
      <div className="[&_section[id]]:scroll-mt-32">
        <PriceDetails />
        <Services />
        <Method />
      </div>
    </PageShell>
  );
}
