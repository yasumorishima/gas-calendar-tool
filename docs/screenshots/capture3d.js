// scene3d.html を1コマずつ撮影して frames3d/ に保存する（make3d.sh から呼ばれる）
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const FPS = 15, OUT = path.join(__dirname, 'frames3d');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((q, r) => {
    const f = path.join(__dirname, path.basename(q.url));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' });
    r.end(fs.readFileSync(f));
  }).listen(0, '127.0.0.1');
  await new Promise(r => srv.once('listening', r));
  const b = await chromium.launch({ args: ['--lang=ja-JP', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 800, height: 560 } });
  p.on('pageerror', e => { console.error(e); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/scene3d.html`);
  await p.waitForFunction('window.ready');
  const n = Math.round(await p.evaluate('window.DURATION') * FPS);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.renderAt(t), i / FPS);
    await p.screenshot({ path: path.join(OUT, String(i).padStart(4, '0') + '.png') });
  }
  await b.close(); srv.close();
})();
