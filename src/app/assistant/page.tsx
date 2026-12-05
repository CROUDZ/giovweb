import PageShell, { PageIntro } from '@/components/PageShell';
import Assistant from '@/sections/Assistant';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Assistant',
  description:
    'Posez vos questions à l’assistant IA de Giovanni : services, prix de départ, délais, parcours. Une réponse tout de suite, à toute heure.',
  path: '/assistant',
});

export default function AssistantPage() {
  return (
    <PageShell breadcrumb={[{ name: 'Assistant', path: '/assistant' }]}>
      <PageIntro
        eyebrow="Assistant"
        title={'Une question ? Demandez à mon assistant'}
      >
        <p>
          Il connaît mon parcours, mes services, mes prix de départ et mes
          délais, et vous répond tout de suite, à toute heure.
        </p>
        <p className="text-base">
          Il peut se tromper et ne fait pas de devis&nbsp;: pour un prix précis,
          écrivez-moi. Vos questions sont transmises à un fournisseur d’IA et
          conservées pour améliorer l’assistant&nbsp;; n’y écrivez pas
          d’informations personnelles.{' '}
          <a
            href="/mentions-legales#confidentialite"
            className="underline underline-offset-4 hover:text-violette"
          >
            Confidentialité
          </a>
        </p>
      </PageIntro>
      <Assistant />
    </PageShell>
  );
}
