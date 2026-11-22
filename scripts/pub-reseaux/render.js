// node render.js preview 1.0 3.2 ...   -> PNG des instants donnés
// node render.js video                 -> frames brutes vers ffmpeg
const { chromium } = require('playwright-core');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const DIR = __dirname;
const FPS = 60, DUR = 20, SAMPLES = 6;

const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.ttf') ? 'font/ttf' : 'application/octet-stream' });
    res.end(data);
  });
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--disable-gpu-vsync', '--force-device-scale-factor=1'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto(`http://localhost:${port}/ad.html`);
  const info = await page.evaluate(() => window.ready);
  console.log(info);

  const mode = process.argv[2];
  if (mode === 'preview') {
    fs.mkdirSync(path.join(DIR, 'preview'), { recursive: true });
    for (const s of process.argv.slice(3)) {
      const f = Math.round(parseFloat(s) * FPS);
      await page.evaluate(f => window.renderFrame(f, 60, 1), f);
      await page.screenshot({ path: path.join(DIR, 'preview', `t${s}.png`) });
    }
  } else {
    const out = process.argv[3] || path.join(DIR, 'master.mov');
    const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
      '-loglevel', 'error', '-c:v', 'prores_ks', '-profile:v', '3', '-pix_fmt', 'yuv422p10le', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const total = Math.round(FPS * info.dur);
    const f0 = parseInt(process.argv[4] ?? '0'), f1 = parseInt(process.argv[5] ?? String(total));
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) {
      await page.evaluate(([f, fps, s]) => window.renderFrame(f, fps, s), [f, FPS, SAMPLES]);
      const buf = await page.screenshot({ type: 'png' });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 60 === 0) console.log(`[${f0}] frame ${f}/${f1}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
  }
  await browser.close();
  server.close();
})();
