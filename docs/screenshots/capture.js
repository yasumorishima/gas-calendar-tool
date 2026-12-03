const { chromium } = require('playwright');
const fs = require('fs');
const OUT = __dirname + '/frames';
const IMG = __dirname + '/../images';
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
(async () => {
  const browser = await chromium.launch({ args: ['--lang=ja-JP'] });
  const W = 430, H = 860;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: false, locale: 'ja-JP' });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-12-03T10:00:00+09:00'));
  await page.goto('file://' + __dirname + '/mock.html');
  await page.waitForTimeout(400);
  await page.addStyleTag({ content: `
    #cap{position:fixed;left:10px;right:10px;top:10px;z-index:99999;background:rgba(20,20,40,.88);color:#fff;
      font:bold 21px/1.35 sans-serif;padding:12px 16px;border-radius:14px;text-align:center;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,.3)}
    #cap.hide{display:none}
    #tap{position:fixed;z-index:99998;border-radius:50%;background:rgba(255,71,87,.35);border:4px solid #ff4757;pointer-events:none;transform:translate(-50%,-50%)}
    html{scroll-behavior:auto!important}` });
  await page.evaluate(() => { const c = document.createElement('div'); c.id = 'cap'; c.className = 'hide'; document.body.appendChild(c);
    const t = document.createElement('div'); t.id = 'tap'; t.style.display = 'none'; document.body.appendChild(t); });

  const frames = []; let n = 0;
  async function shot(dur) { const f = `${OUT}/f${String(n++).padStart(4, '0')}.png`; await page.screenshot({ path: f }); frames.push([f, dur]); }
  async function hideToast(){ await page.evaluate(()=>{const m=document.getElementById('messageArea'); m.classList.add('hidden');}); }
  async function caption(text) { await page.evaluate(t => { const c = document.getElementById('cap'); if (t) { c.textContent = t; c.className = ''; } else c.className = 'hide'; }, text); }
  async function scrollTo(y, steps = 8) {
    const y0 = await page.evaluate(() => document.body.scrollTop);
    for (let i = 1; i <= steps; i++) { const e = 0.5 - Math.cos(Math.PI * i / steps) / 2; await page.evaluate(v => { document.body.scrollTop = v; }, y0 + (y - y0) * e); await shot(0.05); }
  }
  async function scrollToEl(sel, offset = 90) { const y = await page.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + document.body.scrollTop - o, [sel, offset]); await scrollTo(Math.max(0, y)); }
  async function tap(sel, hold = 0.5) {
    const b = await page.locator(sel).first().boundingBox();
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    for (const s of [70, 56, 46]) { await page.evaluate(([x, y, s]) => { const t = document.getElementById('tap'); Object.assign(t.style, { display: 'block', left: x + 'px', top: y + 'px', width: s + 'px', height: s + 'px' }); }, [x, y, s]); await shot(0.06); }
    await page.locator(sel).first().click();
    await page.waitForTimeout(60);
    await shot(0.18);
    await page.evaluate(() => document.getElementById('tap').style.display = 'none');
    await shot(hold);
  }

  // Scene 0: intro
  await caption('スマホで開くとこの画面です');
  await shot(2.0);
  // Scene 1
  await caption('① 「よく使う予定」をタップ');
  await shot(1.2);
  await tap('#templateChips .chip >> text=早番', 0.4);
  await caption('名前・時間・色が自動で入ります');
  await scrollToEl('#eventTitle', 150);
  await shot(2.0);
  // Scene 2
  await hideToast();
  await caption('② 登録したい日をタップ（何日でもOK）');
  await scrollToEl('#dayGrid', 60);
  await shot(1.0);
  for (const d of ['3', '4', '10', '11', '17']) await tap(`#dayGrid button[data-day="${d}"]`, 0.15);
  await shot(1.2);
  // Scene 3
  await hideToast();
  await caption('③ 確認文を見て「登録する」を押す');
  await scrollToEl('#summary', 120);
  await shot(2.2);
  await tap('#addEventButton', 0.1);
  await shot(0.6);
  await page.waitForTimeout(1000);
  await caption('');
  await shot(0.4);
  await caption('✅ Googleカレンダーに5日分登録されました');
  await shot(3.0);

  fs.writeFileSync(OUT + '/list.txt', frames.map(([f, d]) => `file '${f}'\nduration ${d}`).join('\n') + `\nfile '${frames[frames.length - 1][0]}'\n`);

  // ---- static screenshots (DSF 2) ----
  const ctx2 = await browser.newContext({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 2, locale: 'ja-JP' });
  const p2 = await ctx2.newPage();
  await p2.clock.setFixedTime(new Date('2026-12-03T10:00:00+09:00'));
  await p2.goto('file://' + __dirname + '/mock.html'); await p2.waitForTimeout(400);
  await p2.locator('#templateChips .chip >> text=早番').click();
  for (const d of ['3','4','10','11','17']) await p2.click(`#dayGrid button[data-day="${d}"]`);
  await p2.evaluate(()=>document.getElementById('messageArea').classList.add('hidden'));
  const cards = p2.locator('.step-card');
  for (let i = 0; i < 3; i++) await cards.nth(i).screenshot({ path: `${IMG}/step${i+1}.png` });
  // 保存ボタン部分（テンプレ保存）
  await p2.locator('#saveTemplateButton').evaluate(e=>e.parentElement.scrollIntoView({block:'center'}));
  await p2.locator('#saveTemplateButton').locator('..').screenshot({ path: `${IMG}/save.png` });
  await p2.locator('details.manage-section').evaluate(e=>e.open=true);
  await p2.locator('details.manage-section').screenshot({ path: `${IMG}/manage.png` });
  await browser.close();
  console.log('frames', frames.length);
})();
