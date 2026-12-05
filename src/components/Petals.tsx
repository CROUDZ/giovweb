import type { CSSProperties } from 'react';

// Des pétales de violette tombent en fond de l'accueil. Même silhouette que
// la fleur du logo. Tout est en CSS : pas de JS, pas d'image, pas de canevas.
// Le composant ne rend qu'une poignée de <use> sur une forme déclarée une fois.

const PETAL =
  'M0 0C-16.14 -6.96 -15.33 -27.27 0 -27.83C15.33 -27.27 16.14 -6.96 0 0Z';

const VIEW_BOX = '-17 -28.5 34 29.5';

// Du plus sombre au plus clair : les clairs restent visibles sur les bandes
// sombres (vitrine, pied de page), les sombres sur la brique de l'accueil.
const TINTS = [
  { from: '#8a5fd0', to: '#5b2e91' },
  { from: '#a07ee0', to: '#6b3aa3' },
  { from: '#c6abf0', to: '#8a5fd0' },
];

// Un pétale : [position horizontale en %, hauteur de départ en % de la page,
// taille en px, décalage de départ en s, durée de la chute en s, amplitude de
// la dérive en px, angle de départ en deg, opacité, nuance].
//
// Les hauteurs de départ sont échelonnées du haut au bas de la page : chaque
// pétale tombe sur un peu moins d'un écran, s'efface et repart de son point
// d'ancrage, si bien que la pluie accompagne le défilement de bout en bout.
// Les décalages sont négatifs : elle est déjà en cours au premier affichage,
// personne n'attend que le premier pétale arrive.
type Petal = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

const PETALS: Petal[] = [
  [56.4, 0, 24, -14, 25, 40, 12, 0.49, 0],
  [63.7, 4.4, 18, -8, 25, 28, 40, 0.55, 1],
  [49.8, 7.8, 18, -17, 20, 40, 40, 0.44, 2],
  [34, 13.9, 15, -4, 21, 44, -40, 0.54, 0],
  [26.8, 17.1, 22, -14, 13, 24, 55, 0.48, 1],
  [84.7, 23.5, 20, -11, 24, 40, 25, 0.46, 2],
  [1, 28, 15, -3, 17, 48, 40, 0.51, 0],
  [24.1, 30.3, 30, -10, 23, 56, 33, 0.56, 1],
  [75.9, 35.5, 21, -22, 18, 20, 12, 0.41, 2],
  [68.9, 41, 22, -2, 16, 36, -40, 0.54, 0],
  [4.5, 44.9, 22, -3, 15, 48, 8, 0.48, 1],
  [12, 50.9, 21, -18, 17, 44, -8, 0.52, 2],
  [45.1, 53.9, 17, -5, 14, 28, -40, 0.37, 0],
  [88.2, 58, 22, -19, 15, 36, -20, 0.3, 1],
  [35.8, 63.1, 20, -20, 22, 40, -40, 0.52, 2],
  [96.3, 67.9, 26, -21, 23, 20, 12, 0.59, 0],
  [13.1, 73.2, 28, -18, 19, 44, 8, 0.43, 1],
  [82.4, 76.8, 21, -2, 16, 24, -28, 0.44, 2],
  [95.3, 80.3, 26, -2, 14, 20, 25, 0.35, 0],
  [63.4, 84.8, 20, -20, 13, 24, 70, 0.37, 1],
  [42.7, 90.1, 28, -9, 18, 56, -8, 0.45, 2],
  [20.5, 93.8, 22, -15, 20, 48, -20, 0.33, 0],
];

const Petals = () => (
  <div className="petals" aria-hidden="true">
    <svg className="petals-shape" viewBox={VIEW_BOX}>
      <defs>
        {TINTS.map((tint, i) => (
          // Repère de la boîte englobante : clair à la base, sombre à la pointe
          <linearGradient
            key={i}
            id={`petal-tint-${i}`}
            x1="0"
            y1="1"
            x2="0"
            y2="0"
          >
            <stop offset="0" stopColor={tint.from} />
            <stop offset="1" stopColor={tint.to} />
          </linearGradient>
        ))}
        <path id="petal" d={PETAL} />
      </defs>
    </svg>

    {PETALS.map(
      ([x, y, size, delay, duration, sway, rotate, opacity, tint], i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              '--x': `${x}%`,
              '--y': `${y}%`,
              '--s': `${size}px`,
              '--delay': `${delay}s`,
              '--d': `${duration}s`,
              '--sway': `${sway}px`,
              '--r': `${rotate}deg`,
              '--o': opacity,
            } as CSSProperties
          }
        >
          <svg className="petal-blade" viewBox={VIEW_BOX}>
            <use href="#petal" fill={`url(#petal-tint-${tint})`} />
          </svg>
        </span>
      )
    )}
  </div>
);

export default Petals;
