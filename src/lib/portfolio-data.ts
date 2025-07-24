export const PORTFOLIO_DATA = {
  // Informations personnelles
  name: 'Giovanni',
  title: 'Développeur Full-Stack',
  email: 'giovanni@exemple.com',
  phone: '+33 1 23 45 67 89',

  // Réseaux sociaux
  social: {
    github: 'https://github.com/giovanni',
    linkedin: 'https://linkedin.com/in/giovanni',
    discord: 'https://discord.com/users/giovanni',
  },

  // Compétences techniques
  technologies: [
    { icon: 'FaReact', name: 'React', color: 'text-cyan-500' },
    { icon: 'SiNextdotjs', name: 'Next.js', color: 'text-gray-900' },
    { icon: 'SiTypescript', name: 'TypeScript', color: 'text-blue-600' },
    { icon: 'FaNodeJs', name: 'Node.js', color: 'text-green-600' },
    { icon: 'SiPostgresql', name: 'PostgreSQL', color: 'text-blue-700' },
    { icon: 'FaDiscord', name: 'Discord Bots', color: 'text-indigo-600' },
  ],

  // Projets
  projects: [
    {
      id: 1,
      title: 'Application E-commerce',
      description:
        'Plateforme de vente en ligne complète avec React, Next.js et Stripe. Interface moderne et responsive avec gestion des commandes.',
      image: 'E-commerce App',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      github: 'https://github.com/giovanni/ecommerce-app',
      demo: 'https://ecommerce-demo.giovanni.com',
      featured: true,
    },
    {
      id: 2,
      title: 'Bot Discord Multifonctions',
      description:
        "Bot Discord avancé avec modération automatique, système de niveaux et intégration d'APIs externes pour une communauté de 5000+ membres.",
      image: 'Discord Bot',
      technologies: ['Node.js', 'Discord.js', 'MongoDB', 'APIs'],
      github: 'https://github.com/giovanni/discord-bot',
      demo: null,
      featured: true,
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      description:
        "Interface d'administration avec graphiques interactifs et rapports en temps réel pour analyser les données utilisateurs.",
      image: 'Analytics Dashboard',
      technologies: ['React', 'Chart.js', 'Node.js', 'Socket.io'],
      github: 'https://github.com/giovanni/analytics-dashboard',
      demo: 'https://analytics-demo.giovanni.com',
      featured: true,
    },
  ],

  // Textes de présentation
  intro: {
    tagline:
      "Je crée des applications web modernes et performantes avec React, Next.js et Node.js. Passionné par l'innovation et la qualité du code.",
    about: `Développeur full-stack passionné par les technologies web modernes et les nouvelles tendances numériques, 
    je conçois des applications performantes et évolutives. Avec une forte capacité d'apprentissage et un souci 
    constant de qualité, je cherche toujours à innover et à créer des solutions adaptées aux besoins réels.`,
    expertise: `Mon expertise couvre React, Next.js, Node.js, ainsi que le développement de bots Discord et l'intégration d'API. 
    Je privilégie les bonnes pratiques de développement et l'architecture clean code pour garantir la maintenabilité 
    et l'évolutivité des projets.`,
  },

  // Animation de typing
  typingTexts: ['Full-Stack', 'React/Next.js', 'Node.js', 'TypeScript'],

  // Configuration
  config: {
    typingSpeed: 120,
    deleteSpeed: 80,
    delayBetweenTexts: 2000,
  },
};

export default PORTFOLIO_DATA;
