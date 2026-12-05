import PageShell, { PageIntro } from '@/components/PageShell';
import { Text } from '@/components/Todo';
import { pageMetadata } from '@/lib/seo';
import { todo } from '@/lib/todo';
import { profile } from '@/lib/profile';

export const metadata = pageMetadata({
  title: 'Mentions légales et confidentialité',
  description:
    'Éditeur et hébergeur du site, données collectées par le formulaire de contact, l’assistant et les statistiques de visite, et vos droits.',
  path: '/mentions-legales',
});

const Block = ({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="scroll-mt-24 border-t border-line pt-8">
    <h2 className="heading text-[clamp(1.75rem,4vw,2.5rem)]">{title}</h2>
    <div className="mt-5 space-y-4 max-w-[68ch] leading-relaxed">
      {children}
    </div>
  </section>
);

export default function MentionsLegales() {
  return (
    <PageShell
      cta={false}
      breadcrumb={[{ name: 'Mentions légales', path: '/mentions-legales' }]}
    >
      <PageIntro
        eyebrow="Informations légales"
        title="Mentions légales et confidentialité"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 space-y-14">
        <Block title="Éditeur du site">
          <p>Giovanni, développeur web indépendant, Toulouse.</p>
          <p>
            Contact&nbsp;:{' '}
            <a
              href={`mailto:${profile.email}`}
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              {profile.email}
            </a>
          </p>
          <Text>
            {todo(
              'nom complet, statut (micro-entreprise), numéro SIRET et adresse de domiciliation. Obligatoires dès que tu factures.'
            )}
          </Text>
        </Block>

        <Block title="Hébergement">
          <Text>
            {todo(
              'nom, adresse et téléphone de l’hébergeur (Vercel Inc. ou le fournisseur du VPS), selon l’hébergement choisi.'
            )}
          </Text>
        </Block>

        <Block id="confidentialite" title="Vos données">
          <p>
            Ce site ne dépose aucun cookie de suivi ni de publicité, et
            n’utilise aucun outil d’analyse tiers.
          </p>

          <h3 className="heading text-xl pt-2">Formulaire de contact</h3>
          <p>
            Votre nom, votre adresse e-mail et votre message me sont envoyés par
            e-mail pour que je puisse vous répondre. Ils ne sont pas enregistrés
            sur le site. Le formulaire est protégé contre les robots par
            Cloudflare Turnstile, qui analyse des informations techniques de
            votre navigateur.
          </p>

          <h3 className="heading text-xl pt-2">Assistant</h3>
          <p>
            Vos questions et les réponses de l’assistant sont transmises à un
            fournisseur d’IA pour générer la réponse (selon la
            disponibilité&nbsp;: Groq, Google, Mistral, Cloudflare, OpenRouter,
            NVIDIA ou Z.ai, dont certains sont situés hors de l’Union
            européenne). Elles sont aussi conservées dans un journal que je suis
            seul à consulter, pour améliorer l’assistant. N’y écrivez pas
            d’informations personnelles.
          </p>
          <Text>
            {todo(
              'durée de conservation du journal de l’assistant (par exemple 90 jours).'
            )}
          </Text>

          <h3 className="heading text-xl pt-2">Statistiques de visite</h3>
          <p>
            Pour compter les visites, le site enregistre la page vue, le site
            d’où vous venez, le type d’appareil, le navigateur, le système, la
            langue et le pays. Votre adresse IP n’est pas conservée&nbsp;: elle
            sert seulement à calculer une empreinte anonyme qui change chaque
            jour, sans cookie.
          </p>
          <Text>
            {todo('durée de conservation des statistiques de visite.')}
          </Text>

          <h3 className="heading text-xl pt-2">Vos droits</h3>
          <p>
            Vous pouvez demander l’accès à vos données, leur correction ou leur
            suppression en m’écrivant via le formulaire de contact ou à{' '}
            <a
              href={`mailto:${profile.email}`}
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              {profile.email}
            </a>
            . Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
          </p>
        </Block>
      </div>
    </PageShell>
  );
}
