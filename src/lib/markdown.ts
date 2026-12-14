// Version Markdown du site, servie aux agents et aux robots d'IA :
// - /index.md, /tarifs.md, /projets/cnvl.md… (une par page)
// - la même chose à l'adresse de la page HTML quand la requête demande
//   « Accept: text/markdown » (voir src/proxy.ts)
// - /llms.txt (sommaire) et /llms-full.txt (tout le site en un fichier)
//
// Les faits viennent des mêmes sources que les pages (src/content, src/lib) :
// une seule chose à mettre à jour. Les informations manquantes (todo) sont
// retirées : on ne sert pas une question interne comme si c'était du contenu.

import { SITE_URL, availability, profile } from '@/lib/profile';
import { launchPack, maintenance, tiers } from '@/lib/showcase';
import { STATUS_LABELS, projects, type Project } from '@/content/projets';
import { services } from '@/content/services';
import { practicalInfo, steps } from '@/content/methode';
import { reviewRules } from '@/content/avis';
import { fundamentals, story, tools } from '@/content/parcours';
import {
  aiRisks,
  clubMeasures,
  complexProjectHabits,
  delegated,
  doneWithAi,
  neverDelegated,
  securityPractices,
  securityTools,
  withoutAi,
  withoutAiOnRequest,
} from '@/content/ia';
import {
  humanBaseline,
  modelHighlights,
  modelSources,
  modelVsHumans,
  publicRepos,
} from '@/content/preuves';
import { isTodo } from '@/lib/todo';

export type MarkdownDoc = {
  // Adresse de la page HTML correspondante
  path: string;
  title: string;
  description: string;
  body: string;
};

// Adresse de la version Markdown d'une page : /tarifs → /tarifs.md
export const markdownPath = (path: string) =>
  path === '/' ? '/index.md' : `${path}.md`;

export const absolute = (path: string) => `${SITE_URL}${path}`;

const clean = (items: readonly string[]) => items.filter((i) => !isTodo(i));

const bullets = (items: readonly string[]) =>
  clean(items)
    .map((item) => `- ${item}`)
    .join('\n');

const defined = (items: readonly { title: string; body: string }[]) =>
  items
    .filter((item) => !isTodo(item.title))
    .map((item) => `- **${item.title.replace(/\.$/, '')}** : ${item.body}`)
    .join('\n');

const section = (heading: string, ...blocks: string[]) =>
  [`## ${heading}`, ...blocks.filter(Boolean)].join('\n\n');

const CONTACT = `Pour un devis gratuit et sans engagement : formulaire de contact sur ${absolute('/#contact')}, ou directement par e-mail à ${profile.email}. Réponse dans la journée. Le formulaire n’est pas réservé aux devis : une simple question sur les prix, les délais, sa façon de travailler ou son parcours reçoit aussi une réponse.`;

// --- Accueil ---------------------------------------------------------------

const tierRows = tiers
  .map(
    (tier) =>
      `| ${tier.level} | ${tier.from ? 'à partir de' : 'environ'} ${tier.price} € | ${tier.delay} | ${tier.summary} |`
  )
  .join('\n');

const home = (): MarkdownDoc => ({
  path: '/',
  title: 'Giovanni, développeur web à Toulouse',
  description:
    'Développeur web indépendant à Toulouse. Un site qui vous amène des clients : site, e-mail pro et fiche Google prêts en quelques jours, à partir de 30 €.',
  body: [
    'Giovanni, développeur web indépendant à Toulouse. Votre site, votre adresse e-mail pro et votre fiche Google, prêts en quelques jours : vous n’avez rien à gérer.',
    bullets([
      'Réponse dans la journée',
      'Devis gratuit, sans engagement',
      'Rien à payer avant la livraison',
      'Date de livraison écrite dans le devis',
    ]),
    section(
      'Combien coûte un site ?',
      'Cinq niveaux types, classés par quantité de travail (et non par secteur d’activité). Ce sont des exemples, pas des devis : le prix réel dépend du projet.',
      [
        '| Niveau | Prix indicatif | Délai | Ce que c’est |',
        '| --- | --- | --- | --- |',
        tierRows,
      ].join('\n'),
      `Le détail de chaque niveau est sur ${absolute('/tarifs')}.`
    ),
    section(
      'Compris avec chaque site',
      bullets(launchPack),
      `Ensuite, au choix : le client paie lui-même l’hébergement et le nom de domaine, ou Giovanni s’en occupe pour ${maintenance.price} € par mois, mises à jour et petites retouches comprises.`
    ),
    section(
      'Ce que je réalise',
      bullets(
        services.map((service) => `${service.title} : ${service.description}`)
      )
    ),
    section(
      'Comment je travaille',
      'Ingénierie assistée par IA, pas « vibe coding » : je conçois, je décide, je relis et je teste ; l’IA accélère l’écriture du code.',
      `En détail : ${absolute('/comment-je-travaille')}`
    ),
    section(
      'Parlons de votre projet',
      CONTACT,
      'À côté du formulaire, un bouton ouvre un assistant IA qui répond tout de suite aux questions sur les services, les prix de départ, les délais et le parcours de Giovanni. Il peut se tromper et ne fait pas de devis : pour un prix précis, il faut écrire à Giovanni. Les questions sont transmises à un fournisseur d’IA et conservées pour améliorer l’assistant ; mieux vaut ne pas y écrire d’informations personnelles.',
      'Cet assistant est aussi un exemple de ce que Giovanni sait intégrer dans un site : assistant conversationnel, génération de contenu, transcription, analyse de documents.'
    ),
  ].join('\n\n'),
});

// --- Prix ------------------------------------------------------------------

const tierDetail = tiers
  .map((tier) =>
    [
      `### ${tier.level}, ${tier.from ? 'à partir de' : 'environ'} ${tier.price} €`,
      tier.summary,
      bullets(tier.includes),
      `Délai : ${tier.delay}.`,
    ].join('\n\n')
  )
  .join('\n\n');

const prices = (): MarkdownDoc => ({
  path: '/tarifs',
  title: 'Prix et déroulé d’un projet',
  description:
    'Les cinq niveaux de prix, ce qu’ils comprennent, les services proposés et le déroulé d’un projet.',
  body: [
    'Cinq niveaux types, du site d’une page à l’application sur mesure. Votre devis précis est gratuit et sans engagement. Les prix sont volontairement bas : Giovanni lance son activité et travaille seul, sans intermédiaire.',
    section('Les cinq niveaux', tierDetail),
    section('Compris avec chaque site', bullets(launchPack)),
    section(
      'Après la livraison',
      `Au choix : le client paie lui-même l’hébergement et le nom de domaine, qui restent à son nom, ou Giovanni s’en occupe pour ${maintenance.price} € par mois, sans engagement.`,
      bullets(maintenance.includes)
    ),
    section(
      'Ce que je réalise',
      services
        .map((service) =>
          [
            `### ${service.title}`,
            service.description,
            bullets(service.includes),
          ].join('\n\n')
        )
        .join('\n\n')
    ),
    section(
      'Comment se déroule un projet',
      steps
        .map(
          (step, index) =>
            `${index + 1}. **${step.title}** : ${step.description}`
        )
        .join('\n')
    ),
    section(
      'Bon à savoir',
      practicalInfo
        .map((info) => `- **${info.title}** : ${info.description}`)
        .join('\n')
    ),
    CONTACT,
  ].join('\n\n'),
});

// --- Projets ---------------------------------------------------------------

const tierOf = (project: Project) =>
  tiers.find((tier) => tier.id === project.tierId);

const projectsIndex = (): MarkdownDoc => ({
  path: '/projets',
  title: 'Projets et études de cas',
  description:
    'Pour chaque projet : le besoin, les contraintes, les choix techniques, ce que l’IA a fait et ce que Giovanni a fait, et le résultat.',
  body: [
    'Des études de cas, pas des vitrines. Les durées viennent de l’historique Git.',
    projects
      .map((project) => {
        const tier = tierOf(project);
        return [
          `### ${project.name}`,
          project.tagline,
          bullets(
            [
              `Type : ${project.kind}`,
              tier ? `Niveau « ${tier.level} », environ ${tier.price} €` : '',
              `État : ${STATUS_LABELS[project.status]}`,
              `Période : ${project.period}`,
              `Rôle de l’IA : ${project.transparency.summary}`,
              `Étude de cas : ${absolute(`/projets/${project.slug}`)}`,
            ].filter(Boolean)
          ),
        ].join('\n\n');
      })
      .join('\n\n'),
    CONTACT,
  ].join('\n\n'),
});

const projectDoc = (project: Project): MarkdownDoc => {
  const tier = tierOf(project);
  const links = project.links.filter((link) => link.url);
  return {
    path: `/projets/${project.slug}`,
    title: `${project.name}, étude de cas`,
    description: project.tagline,
    body: [
      bullets(
        [
          `Type : ${project.kind}`,
          tier
            ? `Niveau de prix « ${tier.level} », environ ${tier.price} €`
            : '',
          `État : ${STATUS_LABELS[project.status]}${project.statusNote ? ` — ${project.statusNote}` : ''}`,
          `Période de développement : ${project.period}`,
          ...links.map((link) => `${link.label} : ${link.url}`),
        ].filter(Boolean)
      ),
      section('Contexte', clean(project.context).join('\n\n')),
      section('Le besoin', bullets(project.needs)),
      section('Les contraintes', bullets(project.constraints)),
      section('Les choix techniques', defined(project.decisions)),
      section('Technologies', clean(project.stack).join(', ') + '.'),
      section('Résultats', bullets(project.results)),
      section(
        'Ce que l’IA a fait, ce que j’ai fait',
        project.transparency.summary,
        bullets(project.transparency.assisted)
      ),
      CONTACT,
    ].join('\n\n'),
  };
};

// --- Comment je travaille --------------------------------------------------

const method = (): MarkdownDoc => ({
  path: '/comment-je-travaille',
  title: 'Comment je travaille avec l’IA',
  description:
    'Ingénierie assistée par IA, pas « vibe coding » : ce que Giovanni confie à l’IA, ce qu’il ne délègue jamais, et comment il relit, teste et sécurise chaque projet.',
  body: [
    'J’écris mes sites avec l’IA, et je le dis. Mais elle ne décide de rien : je conçois, je choisis, je relis et je teste. Elle accélère l’exécution ; la responsabilité du résultat reste la mienne.',
    section(
      'Ce que je confie à l’IA',
      bullets(delegated),
      'Mes outils : Claude Code avec le modèle Claude Opus 5.5, et GitHub Copilot.'
    ),
    section(
      'Ce que je fais avec elle',
      bullets(doneWithAi),
      'Elle propose, je vérifie et je tranche.'
    ),
    section('Ce que je ne délègue jamais', bullets(neverDelegated)),
    section(
      'Le modèle : Claude Opus 5.5',
      `Le code est écrit par Claude Opus 5.5, un modèle d’Anthropic sorti le ${modelSources.announcement.date}, utilisé dans Claude Code.`,
      '### Face à des développeurs humains, mesuré par METR',
      modelVsHumans
        .map(
          (item) =>
            `- **${item.value}** ${item.lead}. ${item.label} (${item.caveat})`
        )
        .join('\n'),
      '### Qui sont ces humains ?',
      bullets(humanBaseline),
      '### Sur les tests du métier',
      modelHighlights
        .map((item) => `- **${item.value}** — ${item.label} (${item.detail})`)
        .join('\n'),
      `Sources : ${modelSources.announcement.label} (${modelSources.announcement.url}), ${modelSources.metr.label} (${modelSources.metr.url}).`
    ),
    section(
      'Tenir la route sur un projet complexe',
      'Sur une application de plusieurs centaines de fichiers, l’IA perd vite le fil. Ce qui me permet de garder le contrôle :',
      defined(complexProjectHabits),
      'Je découpe aussi les grosses fonctionnalités en sous-parties, confiées à plusieurs agents spécialisés, puis je relis et teste l’ensemble. Mes demandes suivent toujours le même ordre : le contexte et l’objectif, la demande (parfois sous forme de plan), les outils et les contraintes.'
    ),
    section(
      'Sécurité : les risques sont réels, je les traite',
      '### Ce qui peut mal tourner avec du code généré',
      defined(aiRisks),
      '### Ce que je fais',
      defined(securityPractices),
      '### Les outils réellement en place',
      securityTools
        .map((tool) => `- **${tool.name}** : ${tool.where}`)
        .join('\n'),
      '### Exemple : l’application du club de natation',
      bullets(clubMeasures)
    ),
    section(
      'Qualité : des preuves vérifiables',
      'Ce site est lui-même la preuve : TypeScript en mode strict, ESLint et Prettier, des tests automatiques, et une intégration continue qui vérifie tout à chaque modification (lint, types, format, tests, audit des dépendances, build et Lighthouse).',
      'Du code public à lire :',
      publicRepos.map((repo) => `- ${repo.name} : ${repo.url}`).join('\n')
    ),
    section(
      'Vitesse : pas de miracle',
      'L’IA fait gagner du temps sur l’écriture du code. La conception, la relecture, les tests et les échanges prennent le temps qu’il faut. Aucun multiplicateur promis : les durées réelles sont dans chaque étude de cas.'
    ),
    section(
      'Et sans l’IA ?',
      defined(withoutAi),
      '### Et si vous n’en voulez pas du tout ?',
      withoutAiOnRequest.join('\n\n')
    ),
    CONTACT,
  ].join('\n\n'),
});

// --- Avis ------------------------------------------------------------------

// Les avis eux-mêmes ne sont pas ici : ils sont déposés par les visiteurs et
// changent, alors que cette version Markdown est construite avec le site. Ce
// qui ne change pas, c'est la règle.
const reviews = (): MarkdownDoc => ({
  path: '/avis',
  title: 'Avis clients',
  description:
    'Tous les avis reçus sur le travail de Giovanni, dans leur ordre d’arrivée, sans relecture, sans retouche et sans tri. Et la règle : aucun avis obtenu contre un service gratuit.',
  body: [
    `Les avis sont affichés sur la page HTML : ${absolute('/avis')}. Cette version Markdown n’en contient aucun, parce que la liste change ; la page, elle, est toujours complète. Si elle est vide, c’est qu’aucun client n’a encore laissé d’avis : Giovanni débute.`,
    section('La règle', defined(reviewRules)),
    `Déposer un avis : formulaire en bas de ${absolute('/avis')}. Il est publié aussitôt, sans relecture.`,
    CONTACT,
  ].join('\n\n'),
});

// --- Parcours, mentions légales --------------------------------------------

const about = (): MarkdownDoc => ({
  path: '/parcours',
  title: 'Parcours',
  description:
    'Giovanni, 18 ans, développeur web à Toulouse : ses débuts à 14 ans, ses études en MP2I et ses outils.',
  body: [
    story.join('\n\n'),
    section('Mes fondamentaux', defined(fundamentals)),
    section(
      'Mes outils',
      tools.map((tool) => `- **${tool.label}** : ${tool.items}`).join('\n')
    ),
    section('Disponibilité', availability.long),
    CONTACT,
  ].join('\n\n'),
});

const legal = (): MarkdownDoc => ({
  path: '/mentions-legales',
  title: 'Mentions légales et confidentialité',
  description:
    'Éditeur du site, hébergement et traitement des données : formulaire de contact, assistant, statistiques de visite.',
  body: [
    `Éditeur : Giovanni, étudiant et développeur web, Toulouse. Contact : ${profile.email}. J’ai notamment réalisé l’application du club de natation CNVL (jnc.cnvl.fr). J’officialise ma micro-entreprise pour ce type de mission : vous aurez un devis et une facture en règle, et vous ne payez rien avant que ce soit fait.`,
    section(
      'Vos données',
      'Ce site ne dépose aucun cookie de suivi ni de publicité, et n’utilise aucun outil d’analyse tiers.',
      '- **Formulaire de contact** : nom, adresse e-mail et message sont envoyés par e-mail à Giovanni pour qu’il réponde, sans être enregistrés sur le site. Protection anti-robots par Cloudflare Turnstile.',
      '- **Assistant** : les questions et les réponses sont transmises à un fournisseur d’IA et conservées dans un journal privé pour améliorer l’assistant.',
      '- **Avis clients** : le nom, l’activité, le lien vers le site réalisé, la note et le texte d’un avis sont enregistrés par le site et publiés aussitôt, sans relecture. L’adresse e-mail, facultative, n’est jamais affichée. Un avis est corrigé ou retiré à la demande de son auteur.',
      '- **Statistiques de visite** : page vue, provenance, type d’appareil, navigateur, système, langue et pays. L’adresse IP n’est pas conservée : elle sert à calculer une empreinte anonyme qui change chaque jour, sans cookie.',
      '- **Vos droits** : accès, correction ou suppression sur demande via le formulaire de contact ; réclamation possible auprès de la CNIL (cnil.fr).'
    ),
  ].join('\n\n'),
});

// --- Assemblage ------------------------------------------------------------

export const markdownDocs: MarkdownDoc[] = [
  home(),
  prices(),
  projectsIndex(),
  ...projects.map(projectDoc),
  method(),
  reviews(),
  about(),
  legal(),
];

export const getMarkdownDoc = (path: string) =>
  markdownDocs.find((doc) => doc.path === path);

// Le document complet : titre, résumé, adresse de la page HTML, contenu
export function renderMarkdown(doc: MarkdownDoc) {
  return [
    `# ${doc.title}`,
    `> ${doc.description}`,
    `Page HTML : ${absolute(doc.path)}  \nSite : ${profile.name}, ${profile.jobTitle.toLowerCase()} à ${profile.city} (${SITE_URL})`,
    doc.body,
    '---',
    `Toutes les pages en Markdown : ${absolute('/llms.txt')}`,
  ].join('\n\n');
}
