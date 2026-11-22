/* eslint-disable @next/next/no-img-element -- Satori (next/og) n'accepte que <img> */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Image Open Graph commune : logo, un surtitre, un titre, et à droite le mur
// de briques avec la violette (décor généré par scripts/identite/generate.js)
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const ASSETS = join(process.cwd(), 'src/assets');

// Satori ne lit pas les polices variables : on embarque des instances fixes
const assets = Promise.all([
  readFile(join(ASSETS, 'fonts/bricolage-display-700.ttf')),
  readFile(join(ASSETS, 'fonts/bricolage-text-500.ttf')),
  readFile(join(ASSETS, 'fonts/bricolage-text-600.ttf')),
  readFile(join(ASSETS, 'og/logo-clair.svg')),
  readFile(join(ASSETS, 'og/og-decor.svg')),
]);

const svgSrc = (svg: Buffer) =>
  `data:image/svg+xml;base64,${svg.toString('base64')}`;

export async function ogImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const [display, text500, text600, logo, decor] = await assets;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#221733',
        color: '#f6f3f8',
        fontFamily: 'Bricolage',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '58px 0 54px 72px',
          width: 760,
        }}
      >
        <img src={svgSrc(logo)} width={226} height={74} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 25,
              fontWeight: 600,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#efa48f',
              marginBottom: 18,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Bricolage Display',
              fontSize: title.length > 40 ? 76 : 92,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -0.5,
              maxWidth: 640,
              textWrap: 'balance',
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 25,
            fontWeight: 500,
            color: 'rgba(246, 243, 248, 0.72)',
          }}
        >
          Développeur web à Toulouse · giovweb.com
        </div>
      </div>
      <img
        src={svgSrc(decor)}
        width={470}
        height={630}
        alt=""
        style={{ position: 'absolute', right: 0, top: 0 }}
      />
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Bricolage Display', data: display, weight: 700 },
        { name: 'Bricolage', data: text500, weight: 500 },
        { name: 'Bricolage', data: text600, weight: 600 },
      ],
    }
  );
}
