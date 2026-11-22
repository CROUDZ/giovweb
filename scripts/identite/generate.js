// Génère l'identité visuelle : logo (SVG), icône (SVG + PNG + ICO) et décor de l'image Open Graph.
// node generate.js  -> out/
// Dépendances (non installées dans le projet) : opentype.js, playwright-core + Chrome.
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

const C = {
  paper: '#f6f3f8', ink: '#221733', violette: '#5b2e91', violetteLight: '#8a5fd0',
  brique: '#efa48f', briqueDark: '#e2876f',
};
const TONES = ['#e8937d', '#f2ae9b', '#e2876f', '#f5bba9', '#eb9b86', '#dd7f69'];
const f2 = n => +n.toFixed(2);

// ---------------------------------------------------------------
//  La violette (même dessin que dans les vidéos)
// ---------------------------------------------------------------
const PETALS = [
  { a: -0.42, L: 1.0, Wd: 0.58, c0: '#4a2378', c1: C.violette },
  { a: 0.42, L: 1.0, Wd: 0.58, c0: '#4a2378', c1: C.violette },
  { a: -1.62, L: 0.86, Wd: 0.5, c0: C.violette, c1: C.violetteLight },
  { a: 1.62, L: 0.86, Wd: 0.5, c0: C.violette, c1: C.violetteLight },
  { a: Math.PI, L: 0.92, Wd: 0.64, c0: C.violette, c1: '#a07ee0' },
];
const petalD = (L, Wd) =>
  `M0 0C${f2(-Wd)} ${f2(-L * 0.25)} ${f2(-Wd * 0.95)} ${f2(-L * 0.98)} 0 ${f2(-L)}` +
  `C${f2(Wd * 0.95)} ${f2(-L * 0.98)} ${f2(Wd)} ${f2(-L * 0.25)} 0 0Z`;

// Boîte englobante de la fleur (en unités de "size"), pour la centrer
function flowerBox() {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const p of PETALS) {
    const pts = [];
    const bez = (P0, P1, P2, P3) => { for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; pts.push([u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0], u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1]]); } };
    bez([0, 0], [-p.Wd, -p.L * 0.25], [-p.Wd * 0.95, -p.L * 0.98], [0, -p.L]);
    bez([0, -p.L], [p.Wd * 0.95, -p.L * 0.98], [p.Wd, -p.L * 0.25], [0, 0]);
    const c = Math.cos(p.a), s = Math.sin(p.a);
    for (const [x, y] of pts) { const X = x * c - y * s, Y = x * s + y * c; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
}
const FB = flowerBox();

// cx, cy : centre visuel ; size : longueur d'un grand pétale ; veins : nervures
function flowerSVG(id, cx, cy, size, { veins = true, glow = 0 } = {}) {
  const ox = cx - FB.cx * size, oy = cy - FB.cy * size;
  let defs = '', body = '';
  if (glow) {
    defs += `<radialGradient id="${id}g"><stop offset="0" stop-color="${C.violetteLight}" stop-opacity="${glow}"/><stop offset=".45" stop-color="${C.violetteLight}" stop-opacity="${f2(glow * 0.3)}"/><stop offset="1" stop-color="${C.violetteLight}" stop-opacity="0"/></radialGradient>`;
    body += `<circle cx="${f2(ox)}" cy="${f2(oy)}" r="${f2(size * 2.4)}" fill="url(#${id}g)"/>`;
  }
  PETALS.forEach((p, i) => {
    const L = size * p.L, Wd = size * p.Wd;
    defs += `<linearGradient id="${id}p${i}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${f2(-L)}"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c0}"/></linearGradient>`;
    let g = `<path d="${petalD(L, Wd)}" fill="url(#${id}p${i})"/>`;
    if (veins) {
      for (const s of [-1, 0, 1]) {
        g += `<path d="M${f2(s * Wd * 0.08)} ${f2(-L * 0.16)}Q${f2(s * Wd * 0.22)} ${f2(-L * 0.3)} ${f2(s * Wd * 0.28)} ${f2(-L * 0.42)}" fill="none" stroke="${C.ink}" stroke-opacity=".35" stroke-width="${f2(Math.max(1, size * 0.012))}" stroke-linecap="round"/>`;
      }
    }
    body += `<g transform="translate(${f2(ox)} ${f2(oy)}) rotate(${f2(p.a * 180 / Math.PI)})">${g}</g>`;
  });
  body += `<circle cx="${f2(ox)}" cy="${f2(oy)}" r="${f2(size * 0.17)}" fill="${C.brique}"/>`;
  body += `<circle cx="${f2(ox)}" cy="${f2(oy - size * 0.03)}" r="${f2(size * 0.07)}" fill="${C.paper}"/>`;
  return { defs, body };
}

// ---------------------------------------------------------------
//  Logo : « Gıovannı », point-brique sur le premier i, violette sur le dernier
// ---------------------------------------------------------------
const font = opentype.parse(fs.readFileSync(path.join(__dirname, 'bricolage-display-700.ttf')).buffer.slice(0));
function wordmark(color, id) {
  const S = 200;           // corps du texte (unités du SVG)
  const text = 'Gıovannı';
  const glyphs = [...text].map(c => font.charToGlyph(c));
  const scale = S / font.unitsPerEm;
  // positions des glyphes (crénage compris)
  const xs = [];
  let x = 0;
  glyphs.forEach((g, i) => {
    xs.push(x);
    x += g.advanceWidth * scale;
    if (i < glyphs.length - 1) x += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  const baseline = 0;
  const p = new opentype.Path();
  glyphs.forEach((g, i) => p.extend(g.getPath(xs[i], baseline, S)));
  const bb = p.getBoundingBox();
  const ib = glyphs[1].getBoundingBox();
  const stem = i => xs[i] + ((ib.x1 + ib.x2) / 2) * scale;
  const xh = ib.y2 * scale;
  // brique : mêmes proportions que dans les vidéos (54x28 pour un corps de 230)
  const bw = S * 54 / 230, bh = S * 28 / 230;
  const brickCy = baseline - xh - S * 34 / 230;
  const flowerSize = S * 32 / 230;
  const flowerCy = baseline - xh - S * 42 / 230;
  const fl = flowerSVG(id, stem(7), flowerCy, flowerSize, { veins: false });
  // cadrage
  const top = Math.min(bb.y1, brickCy - bh / 2, flowerCy - FB.h * flowerSize / 2) - 6;
  const left = bb.x1 - 4, right = Math.max(bb.x2, stem(7) + FB.w * flowerSize / 2) + 4;
  const bottom = bb.y2 + 4;
  const w = right - left, h = bottom - top;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f2(left)} ${f2(top)} ${f2(w)} ${f2(h)}" width="${f2(w)}" height="${f2(h)}" role="img" aria-label="Giovanni">` +
    `<defs>${fl.defs}</defs>` +
    `<path d="${p.toPathData(2)}" fill="${color}"/>` +
    `<rect x="${f2(stem(1) - bw / 2)}" y="${f2(brickCy - bh / 2)}" width="${f2(bw)}" height="${f2(bh)}" rx="${f2(S * 4 / 230)}" fill="${C.brique}"/>` +
    fl.body + `</svg>`;
  return { svg, w, h };
}

// ---------------------------------------------------------------
//  Icône : la violette sur un mur de briques roses (Toulouse)
// ---------------------------------------------------------------
function iconSVG({ size = 512, radius = 0.22, flowerScale = 0.27, mortar = true, id = 'i' } = {}) {
  const r = size * radius;
  let wall = '';
  if (mortar) {
    // joints de briques à peine plus foncés : visibles en grand, invisibles en petit
    const bh = size / 7, bw = size / 3.2;
    for (let row = 0; row < 8; row++) {
      const y = row * bh;
      wall += `<rect x="0" y="${f2(y - 1.2)}" width="${size}" height="2.4" fill="${C.briqueDark}" opacity=".45"/>`;
      const off = row % 2 ? bw / 2 : 0;
      for (let x = off; x < size; x += bw) wall += `<rect x="${f2(x - 1.2)}" y="${f2(y)}" width="2.4" height="${f2(bh)}" fill="${C.briqueDark}" opacity=".45"/>`;
    }
  }
  const fl = flowerSVG(id, size / 2, size / 2, size * flowerScale, { veins: size >= 128 });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">` +
    `<defs><clipPath id="${id}c"><rect width="${size}" height="${size}" rx="${f2(r)}"/></clipPath>${fl.defs}</defs>` +
    `<g clip-path="url(#${id}c)"><rect width="${size}" height="${size}" fill="${C.brique}"/>${wall}</g>` +
    fl.body + `</svg>`;
}

// ---------------------------------------------------------------
//  Décor de l'image Open Graph : mur de briques + grande violette
// ---------------------------------------------------------------
function ogDecorSVG() {
  const W = 470, H = 630;
  const BW = 84, BH = 26, G = 7;
  let wall = '';
  for (let row = 0; row * (BH + G) < H + BH; row++) {
    const off = row % 2 ? -(BW + G) / 2 : 0;
    for (let col = 0; col * (BW + G) + off < W; col++) {
      const x = off + col * (BW + G), y = row * (BH + G) + 3;
      wall += `<rect x="${f2(x)}" y="${y}" width="${BW}" height="${BH}" rx="2" fill="${TONES[(row * 7 + col * 13 + row * col) % TONES.length]}"/>`;
    }
  }
  const fl = flowerSVG('og', W * 0.56, H / 2, 112, { veins: true, glow: 0 });
  // fondu vers l'encre sur la gauche, comme le mur de l'accueil
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<defs><linearGradient id="fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${C.ink}"/><stop offset=".38" stop-color="${C.ink}" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="halo"><stop offset="0" stop-color="${C.paper}" stop-opacity=".55"/><stop offset="1" stop-color="${C.paper}" stop-opacity="0"/></radialGradient>${fl.defs}</defs>` +
    `<rect width="${W}" height="${H}" fill="#f7c6b8"/>${wall}` +
    `<rect width="${W}" height="${H}" fill="url(#fade)"/>` +
    `<circle cx="${f2(W * 0.56)}" cy="${H / 2}" r="230" fill="url(#halo)"/>` +
    fl.body + `</svg>`;
}

// ---------------------------------------------------------------
//  Écriture des fichiers
// ---------------------------------------------------------------
const logoDark = wordmark(C.ink, 'ld');
const logoLight = wordmark(C.paper, 'll');
fs.writeFileSync(path.join(OUT, 'logo.svg'), logoDark.svg);
fs.writeFileSync(path.join(OUT, 'logo-clair.svg'), logoLight.svg);
fs.writeFileSync(path.join(OUT, 'icon.svg'), iconSVG({ size: 512 }));
fs.writeFileSync(path.join(OUT, 'icon-small.svg'), iconSVG({ size: 64, flowerScale: 0.3, mortar: false, id: 's' }));
fs.writeFileSync(path.join(OUT, 'icon-maskable.svg'), iconSVG({ size: 512, radius: 0, flowerScale: 0.2, id: 'm' }));
fs.writeFileSync(path.join(OUT, 'icon-apple.svg'), iconSVG({ size: 512, radius: 0, flowerScale: 0.25, id: 'a' }));
fs.writeFileSync(path.join(OUT, 'og-decor.svg'), ogDecorSVG());
console.log('logo', f2(logoDark.w), 'x', f2(logoDark.h));

// PNG via Chrome, puis favicon.ico (PNG embarqués)
(async () => {
  const { chromium } = require('playwright-core');
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  async function png(svgFile, size, out, bg = 'transparent') {
    const svg = fs.readFileSync(path.join(OUT, svgFile), 'utf8');
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:${bg}"><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" style="width:${size}px;height:${size}px;display:block"></body></html>`);
    await page.screenshot({ path: path.join(OUT, out), omitBackground: bg === 'transparent' });
  }
  for (const s of [16, 32, 48]) await png('icon-small.svg', s, `ico-${s}.png`);
  await png('icon.svg', 192, 'icon-192.png');
  await png('icon.svg', 512, 'icon-512.png');
  await png('icon-maskable.svg', 512, 'icon-maskable-512.png');
  await png('icon-apple.svg', 180, 'apple-touch-icon.png');
  // logo en PNG (pour les réseaux / documents)
  for (const [file, out, bg] of [['logo.svg', 'logo.png', 'transparent'], ['logo-clair.svg', 'logo-clair.png', 'transparent']]) {
    const svg = fs.readFileSync(path.join(OUT, file), 'utf8');
    const w = 1600, h = Math.round(1600 * logoDark.h / logoDark.w);
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><body style="margin:0;background:${bg}"><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" style="width:${w}px;height:${h}px;display:block"></body></html>`);
    await page.screenshot({ path: path.join(OUT, out), omitBackground: true });
  }
  await browser.close();

  // ICO multi-tailles (PNG embarqués, format accepté par tous les navigateurs)
  const imgs = [16, 32, 48].map(s => ({ s, d: fs.readFileSync(path.join(OUT, `ico-${s}.png`)) }));
  const head = Buffer.alloc(6 + 16 * imgs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let off = head.length;
  imgs.forEach(({ s, d }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt8(0, o + 2); head.writeUInt8(0, o + 3);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(d.length, o + 8); head.writeUInt32LE(off, o + 12);
    off += d.length;
  });
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), Buffer.concat([head, ...imgs.map(i => i.d)]));
  console.log('ok');
})();
