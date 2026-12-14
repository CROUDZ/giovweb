import PageShell, { PageIntro } from '@/components/PageShell';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/lib/profile';

export const metadata = pageMetadata({
  title: 'Mentions légales et confidentialité',
  description:
    'Éditeur et hébergeur du site, données collectées par le formulaire de contact, l’assistant, les avis clients et les statistiques de visite, et vos droits.',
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
          <p>Giovanni, étudiant et développeur web, Toulouse.</p>
          <p>
            Contact&nbsp;:{' '}
            <a
              href={`mailto:${profile.email}`}
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              {profile.email}
            </a>
          </p>
          <p>
            J’ai notamment réalisé l’
            <Link
              href="/projets/cnvl"
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              application du club de natation CNVL
            </Link>{' '}
            (jnc.cnvl.fr). J’officialise ma micro-entreprise pour ce type de
            mission&nbsp;: vous aurez un devis et une facture en règle, et vous
            ne payez rien avant que ce soit fait.
          </p>
        </Block>

        <Block title="Hébergement">
          <p>
            Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133,
            Covina, CA 91723, États-Unis&nbsp;:{' '}
            <a
              href="https://vercel.com"
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              vercel.com
            </a>
            . Vercel ne publie pas de numéro de téléphone&nbsp;; ses demandes
            passent par{' '}
            <a
              href="https://vercel.com/contact"
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              vercel.com/contact
            </a>{' '}
            ou par l’adresse postale ci-dessus.
          </p>
          <p>
            Les pages demandées depuis la France sont servies par le site
            parisien de Vercel, et les journaux du site (statistiques de visite,
            conversations de l’assistant et avis clients) sont rangés dans un
            stockage Vercel Blob privé. Vercel étant une société américaine,
            elle peut accéder à ces données depuis les États-Unis.
          </p>
        </Block>

        <Block id="confidentialite" title="Vos données">
          <p>
            Ce site ne dépose aucun cookie de suivi ni de publicité, et
            n’utilise aucun outil d’analyse tiers.
          </p>

          <h3 className="heading text-xl pt-2">Brouillons de formulaire</h3>
          <p>
            Ce que vous écrivez dans un formulaire ou dans l’assistant est gardé
            dans la mémoire de votre navigateur, pour que vous n’ayez rien à
            réécrire si vous actualisez la page ou si vous y revenez. Ce
            brouillon ne m’est pas envoyé&nbsp;: il reste chez vous, et il
            disparaît dès que vous envoyez le formulaire ou que vous fermez
            l’onglet.
          </p>

          <h3 className="heading text-xl pt-2">Formulaire de contact</h3>
          <p>
            Votre nom, votre adresse e-mail et votre message me sont envoyés par
            e-mail pour que je puisse vous répondre. Ils ne sont pas enregistrés
            sur le site. Le formulaire est protégé contre les robots par
            Cloudflare Turnstile, qui analyse des informations techniques de
            votre navigateur.
          </p>

          <h3 className="heading text-xl pt-2">Avis clients</h3>
          <p>
            Si vous déposez un avis, votre nom, votre activité, le lien que vous
            laissez, votre note et votre texte sont enregistrés par le site et
            publiés aussitôt sur la{' '}
            <a
              href="/avis"
              className="text-violette underline underline-offset-4 hover:text-ink"
            >
              page des avis
            </a>
            , sans relecture de ma part. Votre adresse e-mail, si vous la
            laissez, n’est jamais affichée&nbsp;: elle me sert uniquement à
            pouvoir vous recontacter.
          </p>
          <p>
            Un avis reste en ligne sans limite de durée. À votre demande, je le
            corrige ou je le retire&nbsp;: c’est la seule modification que je
            m’autorise sur un avis, et elle vient de vous. Le formulaire est lui
            aussi protégé par Cloudflare Turnstile.
          </p>

          <h3 className="heading text-xl pt-2">Assistant</h3>
          <p>
            Vos questions et les réponses de l’assistant sont transmises à un
            fournisseur d’IA pour générer la réponse (selon la
            disponibilité&nbsp;: Groq, Google, Mistral, Cloudflare, OpenRouter,
            NVIDIA ou Z.ai, dont certains sont situés hors de l’Union
            européenne).
          </p>
          <p>
            Ces échanges sont aussi conservés dans un journal privé&nbsp;: je
            suis le seul à y avoir accès, et il me sert uniquement à vérifier
            que l’assistant ne répond pas n’importe quoi. Ils sont supprimés
            automatiquement au bout de 30 jours. N’y écrivez pas d’informations
            personnelles.
          </p>

          <h3 className="heading text-xl pt-2">Statistiques de visite</h3>
          <p>
            Pour compter les visites, le site enregistre la page vue, le site
            d’où vous venez, le type d’appareil, le navigateur, le système, la
            langue et le pays. Votre adresse IP n’est pas conservée&nbsp;: elle
            sert seulement à calculer une empreinte anonyme qui change chaque
            jour, sans cookie.
          </p>
          <p>
            Ces statistiques sont conservées sans limite de durée, parce
            qu’elles ne disent rien de vous&nbsp;: aucune des informations
            enregistrées ne permet de vous identifier ni de retrouver vos
            visites. C’est aussi pour cette raison qu’une demande de suppression
            ne peut pas y être appliquée&nbsp;: je n’ai aucun moyen de savoir
            quelles lignes seraient les vôtres.
          </p>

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
