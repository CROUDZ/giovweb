const services = [
  {
    title: 'Site vitrine',
    description:
      "Un site clair et rapide pour présenter votre activité et être trouvé sur Google. Pensé d'abord pour le mobile, facile à faire évoluer.",
    includes: [
      'Design sur mesure',
      'Formulaire de contact',
      'Référencement technique',
      'Hébergement et nom de domaine en option',
    ],
  },
  {
    title: 'Boutique en ligne',
    description:
      'Vendre vos produits sur internet : un catalogue clair, un panier, le paiement en ligne et le suivi des commandes.',
    includes: [
      'Catalogue produits',
      'Paiement en ligne',
      'Gestion des commandes',
      'Version multilingue en option',
    ],
  },
  {
    title: 'Application web',
    description:
      "Un outil complet, de la base de données à l'interface : espace client, tableau de bord, réservation en ligne, back-office.",
    includes: [
      'Comptes et connexion',
      'Base de données PostgreSQL',
      'API sur mesure',
      "Interface d'administration",
    ],
  },
  {
    title: "Intégration d'IA",
    description:
      "Ajouter de l'intelligence artificielle là où elle sert vraiment : assistant conversationnel, génération de contenu, transcription, analyse de documents.",
    includes: [
      'Choix du modèle adapté',
      'Connexion à vos données',
      "Maîtrise des coûts d'usage",
    ],
  },
  {
    title: 'Refonte et optimisation',
    description:
      'Votre site est lent, daté ou difficile à modifier ? Je le reprends, je le rends plus rapide et je le remets à niveau.',
    includes: [
      'Audit de performance',
      'Accessibilité',
      'Migration vers Next.js',
      'Maintenance',
    ],
  },
];

const Services = () => (
  <section
    id="services"
    className="mx-auto max-w-6xl px-4 sm:px-6 py-20 md:py-28"
    aria-labelledby="services-title"
  >
    <h2
      id="services-title"
      className="heading text-[clamp(2.25rem,5vw,3.75rem)] max-w-[18ch]"
    >
      Ce que je réalise pour vous
    </h2>

    <ul className="mt-12 md:mt-16">
      {services.map((service) => (
        <li
          key={service.title}
          className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-10 border-t border-line py-8 md:py-10"
        >
          <h3 className="heading text-3xl md:text-[2.25rem] text-violette">
            {service.title}
          </h3>
          <p className="max-w-[60ch] leading-relaxed">{service.description}</p>
          <ul className="text-base text-muted space-y-1">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;
