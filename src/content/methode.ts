// Le déroulé d'un projet et les conditions pratiques. Affichés sur la page
// « Prix » (src/sections/Method.tsx) et repris dans la version Markdown du
// site (src/lib/markdown.ts).

import { maintenance } from '@/lib/showcase';

export const steps = [
  {
    title: 'On en parle',
    description:
      'Vous m’expliquez votre projet, vos objectifs et votre budget. Je vous envoie ensuite un devis détaillé, gratuit et sans engagement.',
  },
  {
    title: 'Maquette',
    description:
      'Je propose une première version de l’interface. On l’ajuste ensemble avant d’écrire la moindre ligne de code.',
  },
  {
    title: 'Développement',
    description:
      'Je construis le site ou l’application. Vous suivez l’avancement sur une version en ligne, mise à jour au fil du travail.',
  },
  {
    title: 'Mise en ligne',
    description:
      'Je déploie, je vérifie la vitesse et le référencement, puis je reste disponible pour les évolutions.',
  },
];

export const practicalInfo = [
  {
    title: 'Devis gratuit',
    description: 'Sans engagement et sans budget minimum.',
  },
  {
    title: 'Réponse dans la journée',
    description: 'Les projets urgents sont acceptés.',
  },
  {
    title: 'Date de livraison',
    description: 'Écrite dans le devis, avant de commencer.',
  },
  {
    title: 'Paiement à la livraison',
    description: 'Rien à payer avant d’avoir votre site en ligne.',
  },
  {
    title: 'Garantie d’un mois',
    description: 'Après la livraison de votre site.',
  },
  {
    title: 'Maintenance au choix',
    description: `Vous payez vous-même l’hébergement et le nom de domaine, ou je m’en occupe pour ${maintenance.price} € par mois, mises à jour comprises.`,
  },
  {
    title: 'Moyens de paiement',
    description: 'Carte bancaire, PayPal, cryptomonnaie…',
  },
  {
    title: 'Votre code',
    description: 'Accès au code source sur simple demande.',
  },
];
