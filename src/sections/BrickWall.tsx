// Mur de briques foraines toulousaines, posé rang par rang au chargement.

const ROWS = 14;
const COLS = 9;
const BRICK_W = 64;
const BRICK_H = 22;
const MORTAR = 5;

export const BRICK_TONES = [
  '#e8937d',
  '#f2ae9b',
  '#e2876f',
  '#f5bba9',
  '#eb9b86',
  '#dd7f69',
];

const WIDTH = COLS * (BRICK_W + MORTAR);
const HEIGHT = ROWS * (BRICK_H + MORTAR);

const BrickWall = ({ className }: { className?: string }) => (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    preserveAspectRatio="xMaxYMax slice"
    className={className}
    aria-hidden="true"
  >
    <rect width={WIDTH} height={HEIGHT} fill="#f7c6b8" />
    {Array.from({ length: ROWS }, (_, row) => {
      const offset = row % 2 === 0 ? 0 : -(BRICK_W + MORTAR) / 2;
      return (
        <g
          key={row}
          className="brick-row"
          style={{ animationDelay: `${(ROWS - 1 - row) * 70}ms` }}
        >
          {Array.from({ length: COLS + 1 }, (_, col) => (
            <rect
              key={col}
              x={offset + col * (BRICK_W + MORTAR)}
              y={row * (BRICK_H + MORTAR)}
              width={BRICK_W}
              height={BRICK_H}
              rx={1.5}
              fill={
                BRICK_TONES[
                  (row * 7 + col * 13 + row * col) % BRICK_TONES.length
                ]
              }
            />
          ))}
        </g>
      );
    })}
  </svg>
);

export default BrickWall;
