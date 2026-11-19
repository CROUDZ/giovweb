// Preuves affichées sur la page « Comment je travaille ».
// Uniquement des chiffres mesurés : mettre à jour après chaque mesure.

export type LighthouseScores = {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
};

export const lighthouse: {
  measuredOn: string;
  conditions: string;
  mobile: LighthouseScores;
  desktop: LighthouseScores;
} | null = null;

// Dépôts publics où l'on peut lire du code de Giovanni
export const publicRepos = [
  {
    name: 'Révisions du BNSSA',
    url: 'https://github.com/CROUDZ/BNSSA',
  },
  {
    name: 'Bot Discord de NeuralMint',
    url: 'https://github.com/CROUDZ/Neuralmint-discord-bot',
  },
  {
    name: 'Extension Chrome de NeuralMint',
    url: 'https://github.com/CROUDZ/Neuralmint-extention-chrome',
  },
];
