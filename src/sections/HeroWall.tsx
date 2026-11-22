'use client';

import { useEffect, useRef } from 'react';
import { BRICK_TONES } from './BrickWall';

// Le mur de l'accueil, dessiné dans un canvas : posé rang par rang au
// chargement, il se soulève sous le curseur et une onde le traverse au clic.
// Les briques sont des ressorts amortis : chacune a une hauteur `z` qui suit
// sa cible (la proximité du curseur) et une vitesse `v` que l'onde relance.

const BRICK_W = 64;
const BRICK_H = 22;
const MORTAR = 5;
const STEP_X = BRICK_W + MORTAR;
const STEP_Y = BRICK_H + MORTAR;

const MORTAR_COLOR = '#f7c6b8';
const LIGHT = [255, 214, 196];
// Hauteur maximale d'une brique soulevée, en pixels CSS
const LIFT = 9;
const SHADOW = 'rgba(122, 44, 30, ';

// Rayon d'influence du curseur, en pixels CSS
const HOVER_RADIUS = 190;
// Ressort : raideur et amortissement
const STIFFNESS = 170;
const DAMPING = 15;
// Onde de choc : vitesse (px/ms), épaisseur du front et portée
const WAVE_SPEED = 1.15;
const WAVE_BAND = 34;
const WAVE_REACH = 900;
// Pose du mur : durée totale de la vague et durée de chute d'une brique
const BUILD_SPREAD = 850;
const DROP = 520;

type Brick = {
  x: number;
  y: number;
  rgb: number[];
  delay: number;
  z: number;
  v: number;
};

type Wave = { x: number; y: number; start: number; radius: number };

const hexToRgb = (hex: string) => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const TONES = BRICK_TONES.map(hexToRgb);

// Petit dépassement en fin de chute, comme une brique qui se tasse
const easeOutBack = (t: number) => {
  const c = 1.6;
  return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};

const HeroWall = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const section = canvas?.parentElement;
    if (!canvas || !ctx || !section) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let bricks: Brick[] = [];
    let width = 0;
    let height = 0;
    let built = reduceMotion;
    const buildStart = performance.now();
    let pointer: { x: number; y: number } | null = null;
    let waves: Wave[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    // Le mur est ancré en bas à droite, comme l'ancien SVG
    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rows = Math.ceil(height / STEP_Y) + 1;
      const cols = Math.ceil(width / STEP_X) + 2;
      bricks = [];
      for (let row = 0; row < rows; row++) {
        const y = height - (row + 1) * STEP_Y + MORTAR;
        const offset = row % 2 === 0 ? 0 : STEP_X / 2;
        for (let col = 0; col < cols; col++) {
          const x = width - (col + 1) * STEP_X + MORTAR + offset;
          // Pseudo-aléatoire stable : le même mur à chaque visite
          const seed = (row * 7 + col * 13 + row * col) % 97;
          bricks.push({
            x,
            y,
            rgb: TONES[(row * 7 + col * 13 + row * col) % TONES.length],
            delay: (row / rows) * BUILD_SPREAD + (seed / 97) * 160,
            z: 0,
            v: 0,
          });
        }
      }
    };

    const fill = (rgb: number[], k: number) =>
      `rgb(${rgb[0] + (LIGHT[0] - rgb[0]) * k}, ${rgb[1] + (LIGHT[1] - rgb[1]) * k}, ${rgb[2] + (LIGHT[2] - rgb[2]) * k})`;

    const lifted: { b: Brick; z: number; dropY: number; alpha: number }[] = [];

    // Deux passes : les briques au repos, puis les briques soulevées par-dessus,
    // de la plus basse à la plus haute, pour que rien ne les recouvre
    const draw = (now: number) => {
      const elapsed = now - buildStart;
      ctx.fillStyle = MORTAR_COLOR;
      ctx.fillRect(0, 0, width, height);
      lifted.length = 0;

      for (const b of bricks) {
        let dropY = 0;
        let alpha = 1;
        if (!built) {
          const t = Math.min(Math.max((elapsed - b.delay) / DROP, 0), 1);
          if (t === 0) continue;
          dropY = (1 - easeOutBack(t)) * -BRICK_H * 2.2;
          alpha = Math.min(t * 2.5, 1);
        }
        const z = Math.min(Math.max(b.z, 0), 1.6);
        if (z > 0.02) {
          lifted.push({ b, z, dropY, alpha });
          continue;
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill(b.rgb, 0);
        ctx.beginPath();
        ctx.roundRect(b.x, b.y + dropY, BRICK_W, BRICK_H, 2);
        ctx.fill();
      }

      lifted.sort((p, q) => p.z - q.z);
      const geometry = lifted.map(({ b, z, dropY, alpha }) => {
        const scale = 1 + 0.07 * z;
        const w = BRICK_W * scale;
        const h = BRICK_H * scale;
        return {
          b,
          z,
          e: Math.min(z, 1),
          alpha,
          slotY: b.y + dropY,
          x: b.x + (BRICK_W - w) / 2 - z * 1.5,
          y: b.y + dropY + (BRICK_H - h) / 2 - z * LIFT,
          w,
          h,
        };
      });

      // Les alvéoles laissées dans le mur et les ombres portées d'abord…
      for (const { b, z, e, alpha, slotY, x, y, w, h } of geometry) {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `${SHADOW}${0.3 * e})`;
        ctx.beginPath();
        ctx.roundRect(b.x, slotY, BRICK_W, BRICK_H, 2);
        ctx.fill();
        ctx.fillStyle = `${SHADOW}${0.1 * e})`;
        ctx.beginPath();
        ctx.roundRect(x + z * 2, y + z * LIFT * 0.9, w, h, 4);
        ctx.fill();
      }

      // …puis les faces, un peu plus claires quand elles prennent la lumière
      for (const { b, z, e, alpha, x, y, w, h } of geometry) {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill(b.rgb, Math.min(z * 0.2, 0.28));
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 2.5);
        ctx.fill();
        // Arête supérieure éclairée, flanc inférieur dans l'ombre
        ctx.fillStyle = `rgba(255, 240, 232, ${0.75 * e})`;
        ctx.fillRect(x + 2, y, w - 4, 2);
        ctx.fillStyle = `rgba(140, 52, 36, ${0.28 * e})`;
        ctx.fillRect(x + 2, y + h - 3, w - 4, 3);
      }
      ctx.globalAlpha = 1;
    };

    // Avance la physique d'un pas ; renvoie vrai tant que quelque chose bouge
    const step = (now: number, dt: number) => {
      let moving = false;

      const fronts = waves.map((wave) => {
        const prev = wave.radius;
        wave.radius = (now - wave.start) * WAVE_SPEED;
        return { wave, prev };
      });
      waves = waves.filter((wave) => wave.radius < WAVE_REACH + WAVE_BAND);
      if (waves.length) moving = true;

      for (const b of bricks) {
        const cx = b.x + BRICK_W / 2;
        const cy = b.y + BRICK_H / 2;

        let target = 0;
        if (pointer) {
          const d = Math.hypot(cx - pointer.x, cy - pointer.y);
          if (d < HOVER_RADIUS) target = (1 - d / HOVER_RADIUS) ** 1.6;
        }

        // Le front de l'onde donne une impulsion aux briques qu'il franchit
        for (const { wave, prev } of fronts) {
          const d = Math.hypot(cx - wave.x, cy - wave.y);
          if (d >= prev && d < wave.radius) {
            const fade = 1 - Math.min(d / WAVE_REACH, 1);
            b.v += 26 * fade * fade;
          }
        }

        const accel = STIFFNESS * (target - b.z) - DAMPING * b.v;
        b.v += accel * dt;
        b.z += b.v * dt;

        if (Math.abs(b.v) > 0.004 || Math.abs(b.z - target) > 0.004) {
          moving = true;
        } else {
          b.v = 0;
          b.z = target;
        }
      }
      return moving;
    };

    const tick = (now: number) => {
      frame = 0;
      // Pas de temps borné : un onglet en arrière-plan ne fait pas exploser les ressorts
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;

      if (!built && now - buildStart > BUILD_SPREAD + 160 + DROP) built = true;
      const moving = step(now, dt);
      draw(now);

      if (visible && (moving || !built)) {
        frame = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const toLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer = toLocal(e);
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      // Les liens et boutons gardent leur clic pour eux
      if ((e.target as Element).closest('a, button')) return;
      waves.push({ ...toLocal(e), start: performance.now(), radius: 0 });
      if (waves.length > 4) waves.shift();
      wake();
    };

    layout();
    if (reduceMotion) {
      draw(performance.now());
    } else {
      wake();
      section.addEventListener('pointermove', onMove);
      section.addEventListener('pointerleave', onLeave);
      section.addEventListener('pointerdown', onDown);
    }

    const resize = new ResizeObserver(() => {
      layout();
      draw(performance.now());
      if (!reduceMotion) wake();
    });
    resize.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduceMotion) wake();
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      section.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default HeroWall;
