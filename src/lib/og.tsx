import { ImageResponse } from 'next/og';

// Image Open Graph commune : les couleurs du site, un titre et une ligne
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const BRICKS = [
  '#e8937d',
  '#f2ae9b',
  '#e2876f',
  '#f5bba9',
  '#eb9b86',
  '#dd7f69',
];

export function ogImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#221733',
        color: '#f6f3f8',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          width: 860,
        }}
      >
        <div style={{ fontSize: 30, color: '#efa48f', display: 'flex' }}>
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: title.length > 40 ? 64 : 80,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            display: 'flex',
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 28, opacity: 0.85, display: 'flex' }}>
          Giovanni · développeur web à Toulouse · giovweb.com
        </div>
      </div>
      {/* Une colonne de briques, rappel du mur de l'accueil */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          padding: '8px 0',
          width: 340,
          background: '#f7c6b8',
        }}
      >
        {Array.from({ length: 21 }, (_, row) => (
          <div
            key={row}
            style={{ display: 'flex', gap: 8, marginLeft: row % 2 ? -40 : 0 }}
          >
            {Array.from({ length: 5 }, (_, col) => (
              <div
                key={col}
                style={{
                  width: 80,
                  height: 22,
                  borderRadius: 2,
                  background:
                    BRICKS[(row * 7 + col * 13 + row * col) % BRICKS.length],
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>,
    ogSize
  );
}
