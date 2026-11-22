// Bande-son de la pub, synthétisée et calée sur l'image (120 BPM).
// node music.js -> music.wav (48 kHz, stéréo, 16 bits)
const fs = require('fs');

const SR = 48000, DUR = 20, N = SR * DUR;
const TAU = Math.PI * 2;
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

let seed = 1234;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const noise = () => rnd() * 2 - 1;

const bus = () => ({ L: new Float32Array(N), R: new Float32Array(N) });
const drums = bus(), bass = bus(), pad = bus(), arp = bus(), fx = bus();
const send = new Float32Array(N); // vers la réverb

function add(b, i, v, pan = 0, rev = 0) {
  if (i < 0 || i >= N) return;
  const l = Math.cos((pan + 1) * Math.PI / 4), r = Math.sin((pan + 1) * Math.PI / 4);
  b.L[i] += v * l * 1.414; b.R[i] += v * r * 1.414;
  if (rev) send[i] += v * rev;
}

// Filtre biquad (RBJ)
class Biquad {
  constructor(type, f, q = 0.707) { this.type = type; this.x1 = this.x2 = this.y1 = this.y2 = 0; this.set(f, q); }
  set(f, q = this.q) {
    this.q = q;
    f = Math.min(f, SR * 0.45);
    const w = TAU * f / SR, c = Math.cos(w), s = Math.sin(w), a = s / (2 * q);
    let b0, b1, b2;
    if (this.type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else if (this.type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = a; b1 = 0; b2 = -a; }
    const a0 = 1 + a;
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = -2 * c / a0; this.a2 = (1 - a) / a0;
  }
  run(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}

// ---------- grille ----------
const CHORDS = [
  [57, 60, 64], // Am
  [53, 57, 60, 64], // Fmaj7
  [55, 60, 64], // C
  [55, 59, 62], // G
  [57, 60, 64],
  [53, 57, 60, 64],
  [55, 60, 64],
  [55, 59, 62],
  [53, 57, 60, 64],
  [55, 60, 64, 67],
];
const ROOTS = [33, 29, 36, 31, 33, 29, 36, 31, 29, 36];
const chordAt = t => Math.min(9, Math.floor(t / 2));
const inDrop = t => t >= 7.86 && t < 8.0; // silence juste avant le drop

// ---------- instruments ----------
const kicks = [];
function kick(t0, g = 0.9) {
  kicks.push(t0);
  let ph = 0;
  const s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 0.45; n++) {
    const k = n / SR;
    const f = 46 + 130 * Math.exp(-k * 32);
    ph += TAU * f / SR;
    const env = Math.exp(-k * 7.5) * Math.min(1, k / 0.002);
    const v = Math.tanh(1.6 * Math.sin(ph)) * env * g + noise() * Math.exp(-k * 500) * 0.25 * g;
    add(drums, s0 + n, v);
  }
}
function clap(t0, g = 0.32) {
  const bp = new Biquad('bp', 1400, 0.9), s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 0.35; n++) {
    const k = n / SR;
    let env = Math.exp(-k * 16);
    for (const o of [0, 0.011, 0.022]) if (k >= o && k < o + 0.008) env = Math.max(env, 1 - (k - o) / 0.008);
    const v = bp.run(noise()) * env * g * 2.2 + Math.sin(TAU * 190 * k) * Math.exp(-k * 30) * g * 0.4;
    add(drums, s0 + n, v, 0, 0.35);
  }
}
function hat(t0, g = 0.1, open = false, pan = 0.2) {
  const hp = new Biquad('hp', 7500, 0.8), s0 = Math.round(t0 * SR);
  const dec = open ? 11 : 60;
  for (let n = 0; n < SR * (open ? 0.4 : 0.08); n++) {
    const k = n / SR;
    add(drums, s0 + n, hp.run(noise()) * Math.exp(-k * dec) * g, pan);
  }
}
function crash(t0, g = 0.22) {
  const hp = new Biquad('hp', 4000, 0.7), s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 1.6; n++) {
    const k = n / SR;
    const v = hp.run(noise()) * Math.exp(-k * 2.6) * g;
    add(fx, s0 + n, v, (rnd() - .5) * 0.6, 0.25);
  }
}
function impact(t0, g = 0.8) {
  const lp = new Biquad('lp', 900, 0.7), s0 = Math.round(t0 * SR);
  let ph = 0;
  for (let n = 0; n < SR * 1.4; n++) {
    const k = n / SR;
    const f = 34 + 60 * Math.exp(-k * 9);
    ph += TAU * f / SR;
    const v = Math.sin(ph) * Math.exp(-k * 2.8) * g * 0.8 + lp.run(noise()) * Math.exp(-k * 9) * g * 0.6;
    add(fx, s0 + n, v, 0, 0.3);
  }
}
function tom(t0, g = 0.5) {
  let ph = 0;
  const s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 0.5; n++) {
    const k = n / SR;
    ph += TAU * (70 + 90 * Math.exp(-k * 18)) / SR;
    add(fx, s0 + n, Math.sin(ph) * Math.exp(-k * 7) * g, 0, 0.4);
  }
}
function whoosh(t0, dur, g = 0.22, rising = true, p0 = -0.7, p1 = 0.7) {
  const bp = new Biquad('bp', 500, 1.2), s0 = Math.round(t0 * SR), M = Math.round(dur * SR);
  for (let n = 0; n < M; n++) {
    const u = n / M;
    if (n % 32 === 0) bp.set(rising ? 300 * Math.pow(18, u) : 5000 * Math.pow(1 / 18, u), 1.2);
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u, rising ? 1.6 : 0.6)), 2);
    add(fx, s0 + n, bp.run(noise()) * env * g * 3, p0 + (p1 - p0) * u, 0.3);
  }
}
function riser(t0, t1, g = 0.22) {
  const bp = new Biquad('bp', 300, 2), s0 = Math.round(t0 * SR), M = Math.round((t1 - t0) * SR);
  let ph = 0;
  for (let n = 0; n < M; n++) {
    const u = n / M;
    if (n % 32 === 0) bp.set(300 * Math.pow(25, u), 2);
    ph += TAU * (180 * Math.pow(9, u)) / SR;
    const env = Math.pow(u, 2.2);
    add(fx, s0 + n, (bp.run(noise()) * 3 + Math.sin(ph) * 0.35) * env * g, Math.sin(u * 20) * 0.3, 0.2);
  }
}
function bell(t0, midi, g = 0.12, pan = 0, dec = 3) {
  const f = mtof(midi), s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 1.6; n++) {
    const k = n / SR;
    const v = (Math.sin(TAU * f * k) + 0.4 * Math.sin(TAU * f * 2.76 * k) * Math.exp(-k * 6) + 0.2 * Math.sin(TAU * f * 5.4 * k) * Math.exp(-k * 12)) * Math.exp(-k * dec) * Math.min(1, k / 0.002);
    add(fx, s0 + n, v * g, pan, 0.4);
  }
}
function pop(t0, g = 0.25, f0 = 380, f1 = 950) {
  let ph = 0;
  const s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 0.12; n++) {
    const k = n / SR;
    ph += TAU * (f0 + (f1 - f0) * Math.min(1, k / 0.05)) / SR;
    add(fx, s0 + n, Math.sin(ph) * Math.exp(-k * 38) * g, 0, 0.15);
  }
}
function tick(t0, g = 0.18, pan = 0) {
  const hp = new Biquad('hp', 2500, 0.9), s0 = Math.round(t0 * SR);
  for (let n = 0; n < SR * 0.03; n++) {
    const k = n / SR;
    add(fx, s0 + n, hp.run(noise()) * Math.exp(-k * 260) * g, pan);
  }
}
function tok(t0, g = 0.3, pan = 0) {
  const bp = new Biquad('bp', 1100, 3), s0 = Math.round(t0 * SR);
  const f = 190 + rnd() * 50;
  for (let n = 0; n < SR * 0.12; n++) {
    const k = n / SR;
    const v = (Math.sin(TAU * f * k) * 0.8 + Math.sin(TAU * f * 1.6 * k) * 0.3) * Math.exp(-k * 45) + bp.run(noise()) * Math.exp(-k * 120) * 1.5;
    add(fx, s0 + n, v * g, pan, 0.15);
  }
}

// ---------- séquence ----------
// Accroche : coups secs sur chaque mot
[0, 0.5, 1.0, 1.5].forEach((t, i) => { kick(t, 0.85); tom(t, i === 0 ? 0.5 : 0.35); hat(t, 0.08, true); });
impact(0, 0.5);
riser(1.0, 1.98, 0.14);
whoosh(1.9, 0.5, 0.18, false, 0.3, -0.3);

// Mur : un "tok" par rang de briques posé
for (let r = 0; r < 14; r++) tok(2.0 + 0.3 + r * 0.075 + 0.04, 0.22 + r * 0.01, (rnd() - .5) * 0.8);
whoosh(3.45, 0.45, 0.2);
whoosh(4.05, 0.4, 0.12, true, 0.5, -0.5);

// Batterie
for (let t = 2.0; t < 19.5; t += 0.5) {
  if (t >= 7.5 && t < 8.0) continue;
  kick(t, t < 4 ? 0.75 : 0.9);
}
for (let t = 4.5; t < 19.5; t += 1.0) { if (t > 7.4 && t < 8.0) continue; clap(t); }
for (let t = 2.25; t < 19.5; t += 0.5) { if (t > 7.4 && t < 8.0) continue; hat(t, t < 4 ? 0.07 : 0.1, false, 0.25); }
for (let t = 8.0; t < 19.4; t += 0.125) {
  if (Math.abs((t * 4) % 2 - 1) < 0.01) continue;
  if (t >= 14 && t < 16 && ((t * 8) % 2) > 0.5) continue;
  hat(t, 0.035, false, -0.3);
}
// roulement de caisse claire avant le drop
for (let t = 7.0; t < 7.86; ) {
  const u = (t - 7.0) / 0.86;
  clap(t, 0.08 + 0.2 * u);
  t += u < 0.5 ? 0.125 : 0.0625;
}
riser(6.0, 7.86, 0.24);

// Drop + transitions
[8.0, 16.0].forEach(t => { impact(t, 0.85); crash(t); });
[10.0, 12.0, 14.0].forEach(t => { impact(t, 0.45); crash(t, 0.12); });
whoosh(9.68, 0.36, 0.22, true, -0.8, 0.8);
whoosh(11.68, 0.36, 0.22, true, 0.8, -0.8);
whoosh(13.68, 0.36, 0.22, true, 0, 0);
whoosh(15.62, 0.42, 0.2, false, 0, 0);
whoosh(5.45, 0.9, 0.08, true, -0.4, 0.4);
whoosh(6.75, 0.4, 0.08, false, 0.4, -0.4);

// Téléphone : tap
tick(7.3, 0.35); pop(7.31, 0.2, 500, 900);
whoosh(7.45, 0.5, 0.16, true, 0, 0);

// Rapide : ding à 100
bell(9.05, 84, 0.13, -0.2); bell(9.05, 88, 0.1, 0.2); bell(9.12, 91, 0.08, 0.4);

// Référencé : frappe au clavier, résultats, n°1
for (let i = 0; i < 24; i++) tick(10.3 + i * 0.028 + (rnd() - .5) * 0.006, 0.14, (rnd() - .5) * 0.4);
[11.0, 11.08, 11.16].forEach((t, i) => pop(t, 0.14, 300 + i * 80, 700 + i * 120));
bell(11.32, 88, 0.12, 0.3); bell(11.32, 93, 0.06, 0.3);

// IA : bulles
pop(12.27, 0.2, 420, 980);
for (let i = 0; i < 6; i++) tick(12.7 + i * 0.07, 0.05);
pop(13.0, 0.18, 350, 800);
for (let i = 0; i < 20; i++) tick(13.2 + i * 0.03, 0.08, (rnd() - .5) * 0.4);

// Offre : pop + confettis
pop(14.02, 0.3, 300, 1100);
for (let i = 0; i < 9; i++) bell(14.05 + i * 0.06 + rnd() * 0.03, [79, 81, 84, 86, 88, 91][(rnd() * 6) | 0], 0.05, (rnd() - .5) * 1.4, 6);

// Signature
[0, 1, 2, 3, 4].forEach(i => bell(16.0 + i * 0.07, [72, 76, 79, 84, 88][i], 0.07, -0.6 + i * 0.3, 4));
tok(17.23, 0.35);
pop(16.75 + 0.5, 0.1, 500, 1000);
pop(17.57, 0.25, 300, 900);
tick(18.6, 0.35); pop(18.61, 0.22, 500, 950);
// final
kick(19.5, 1.0); crash(19.5, 0.2); impact(19.5, 0.5);
[72, 76, 79, 84].forEach((m, i) => bell(19.5 + i * 0.02, m, 0.08, -0.4 + i * 0.25, 2));

// ---------- basse ----------
for (let t = 2.0; t < 19.5; t += 0.25) {
  if (t >= 7.5 && t < 8.0) continue;
  const c = chordAt(t);
  const off = Math.round(t * 4) % 2 === 1;
  const midi = ROOTS[c] + (off && t >= 8 && t < 16 ? 12 : 0);
  const f = mtof(midi), s0 = Math.round(t * SR), len = t < 4 ? 0.2 : 0.22;
  let ph = 0;
  for (let n = 0; n < SR * len; n++) {
    const k = n / SR;
    ph += TAU * f / SR;
    const env = Math.min(1, k / 0.004) * Math.exp(-k * 4) * Math.min(1, (len - k) / 0.02);
    const v = Math.tanh(2.2 * Math.sin(ph) + 0.6 * Math.sin(2 * ph)) * env * 0.32;
    add(bass, s0 + n, v);
  }
}
// note finale tenue
{
  const f = mtof(36), s0 = Math.round(19.5 * SR);
  let ph = 0;
  for (let n = 0; s0 + n < N; n++) { const k = n / SR; ph += TAU * f / SR; add(bass, s0 + n, Math.tanh(2 * Math.sin(ph)) * Math.exp(-k * 2) * 0.3); }
}

// ---------- nappe (scies désaccordées, filtrées) ----------
function polyblep(t, dt) {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
}
for (let c = 0; c < 10; c++) {
  const t0 = c * 2, t1 = c === 9 ? DUR : t0 + 2;
  CHORDS[c].forEach((m, vi) => {
    [-1, 1].forEach(side => {
      const f = mtof(m) * Math.pow(2, side * 8 / 1200);
      const dt = f / SR;
      let ph = rnd();
      const s0 = Math.round(Math.max(0, t0 - 0.03) * SR), s1 = Math.min(N, Math.round((t1 + 0.15) * SR));
      for (let n = s0; n < s1; n++) {
        const t = n / SR;
        ph += dt; if (ph >= 1) ph -= 1;
        const saw = 2 * ph - 1 - polyblep(ph, dt);
        const env = Math.min(1, (t - t0 + 0.03) / 0.08) * Math.min(1, (t1 + 0.15 - t) / 0.15);
        add(pad, n, saw * env * 0.05, side * 0.6 * (vi % 2 ? 1 : 0.6));
      }
    });
  });
}
// filtre de la nappe qui s'ouvre sur les montées
function padCut(t) {
  if (t < 2) return 350 + 500 * (t / 2);
  if (t < 6) return 900;
  if (t < 7.86) return 900 + 3500 * Math.pow((t - 6) / 1.86, 2);
  if (t < 16) return 2600;
  return 1800;
}
{
  const fl = new Biquad('lp', 800, 0.9), fr = new Biquad('lp', 800, 0.9);
  for (let n = 0; n < N; n++) {
    if (n % 64 === 0) { const f = padCut(n / SR); fl.set(f, 0.9); fr.set(f, 0.9); }
    pad.L[n] = fl.run(pad.L[n]); pad.R[n] = fr.run(pad.R[n]);
    send[n] += (pad.L[n] + pad.R[n]) * 0.2;
  }
}

// ---------- arpège ----------
const PAT = [0, 1, 2, 3, 2, 1, 2, 3];
let step = 0;
for (let t = 4.0; t < 19.4; t += 0.125, step++) {
  if (t >= 7.5 && t < 8.0) continue;
  const c = chordAt(t), ch = CHORDS[c];
  const tones = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24];
  const m = tones[PAT[step % 8]];
  const f = mtof(m), s0 = Math.round(t * SR);
  const g = t < 8 ? 0.045 : t < 16 ? 0.07 : 0.055;
  const pan = step % 2 ? 0.45 : -0.45;
  for (let n = 0; n < SR * 0.3; n++) {
    const k = n / SR;
    const v = (Math.sin(TAU * f * k) + 0.3 * Math.sin(TAU * 2 * f * k) * Math.exp(-k * 20)) * Math.exp(-k * 13) * Math.min(1, k / 0.002);
    add(arp, s0 + n, v * g, pan, 0.35);
  }
}

// ---------- réverb (Schroeder) ----------
function reverb(input, delaysMs, fb = 0.8, damp = 0.35) {
  const out = new Float32Array(N);
  for (const ms of delaysMs) {
    const D = Math.round(ms * SR / 1000), buf = new Float32Array(D);
    let idx = 0, lp = 0;
    for (let n = 0; n < N; n++) {
      const y = buf[idx];
      lp = y * (1 - damp) + lp * damp;
      buf[idx] = input[n] + lp * fb;
      idx = (idx + 1) % D;
      out[n] += y / delaysMs.length;
    }
  }
  for (const [ms, g] of [[5.0, 0.7], [1.7, 0.7]]) {
    const D = Math.round(ms * SR / 1000), buf = new Float32Array(D);
    let idx = 0;
    for (let n = 0; n < N; n++) {
      const b = buf[idx], x = out[n];
      const y = -g * x + b;
      buf[idx] = x + g * y;
      idx = (idx + 1) % D;
      out[n] = y;
    }
  }
  return out;
}
const revL = reverb(send, [29.7, 37.1, 41.1, 43.7]);
const revR = reverb(send, [31.3, 35.9, 42.7, 45.1]);

// ---------- mixage ----------
const kickT = kicks.slice().sort((a, b) => a - b);
let ki = 0;
const L = new Float32Array(N), Rr = new Float32Array(N);
const hpL = new Biquad('hp', 28), hpR = new Biquad('hp', 28);
for (let n = 0; n < N; n++) {
  const t = n / SR;
  while (ki + 1 < kickT.length && kickT[ki + 1] <= t) ki++;
  const lk = kickT[ki] <= t ? kickT[ki] : -10;
  const duck = 1 - 0.65 * Math.exp(-(t - lk) * 9);
  const gate = inDrop(t) ? 0 : 1;
  const music = gate;
  let l = drums.L[n] * gate + (bass.L[n] * duck + pad.L[n] * duck + arp.L[n] * duck) * music + fx.L[n] + revL[n] * 0.9;
  let r = drums.R[n] * gate + (bass.R[n] * duck + pad.R[n] * duck + arp.R[n] * duck) * music + fx.R[n] + revR[n] * 0.9;
  // fondu de fin
  const fade = t > 19.6 ? Math.max(0, 1 - (t - 19.6) / 0.4) : 1;
  L[n] = hpL.run(l) * fade; Rr[n] = hpR.run(r) * fade;
}
let peak = 0;
for (let n = 0; n < N; n++) { L[n] = Math.tanh(L[n] * 1.2); Rr[n] = Math.tanh(Rr[n] * 1.2); peak = Math.max(peak, Math.abs(L[n]), Math.abs(Rr[n])); }
const norm = 0.89 / peak;

// ---------- WAV ----------
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let n = 0; n < N; n++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[n] * norm)) * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Rr[n] * norm)) * 32767), 46 + n * 4);
}
fs.writeFileSync(__dirname + '/music.wav', buf);
console.log('ok peak', peak.toFixed(3));
