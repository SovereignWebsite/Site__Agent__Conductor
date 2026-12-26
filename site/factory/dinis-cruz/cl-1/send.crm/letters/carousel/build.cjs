// node build.cjs <folder for the pictures>. Needs playwright, and a server for the folder letters/ at the address in BASE.
const { chromium } = require('playwright'), fs = require('fs'), out = process.argv[2], BASE = process.env.BASE || 'http://localhost:8798/';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 300)));
  await p.route('**/carousel/page', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0}h2,p{margin:0}</style><script type="module">window.m = await import("./slides.mjs"); window.ok = 1;</script>' }));
  await p.goto(BASE + 'carousel/page'); await p.waitForFunction(() => window.ok, null, { timeout: 40000 }); await p.evaluate(() => document.fonts.ready);
  const n = await p.evaluate(() => m.count), over = await p.$$eval('section', (x) => x.map((s) => { const q = s.querySelector('p'); return q ? Math.round(1350 - 60 - (q.getBoundingClientRect().bottom - s.getBoundingClientRect().top)) : 99; }));
  for (let i = 1; i <= n; i++) await p.locator(`#s${i}`).screenshot({ path: `${out}/${String(i).padStart(2, '0')}.png` });
  console.log(JSON.stringify(await p.evaluate(() => ({ ...m.facts, words: undefined })))); console.log('room under the text, px:', over.join(' '));
  for (const i of [1, n]) console.log(`page ${i} is itself a card that opens:`, await p.evaluate((s) => m.readBack(s).catch((e) => e.code || e.message), fs.readFileSync(`${out}/${String(i).padStart(2, '0')}.png`).toString('base64')));
  { const { execFileSync } = require('child_process'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${out}/${n}.png`, '-vf', 'scale=800:-2', '-q:v', '6', `${out}/small.jpg`]); console.log(`page ${n} as a JPEG of 800 pixels opens:`, await p.evaluate((s) => m.readBack(s).catch((e) => e.code || e.message), fs.readFileSync(`${out}/small.jpg`).toString('base64'))); fs.unlinkSync(`${out}/small.jpg`); }
  fs.writeFileSync(`${out}/descriptions.txt`, (await p.evaluate(() => m.facts.words)).map((w, i) => `${i + 1}. ${w.join('. ').replace(/\.\./g, '.')}`).join('\n') + '\n');
  fs.writeFileSync(`${out}/alice-card.png`, Buffer.from((await p.evaluate(() => m.aliceCard())).split(',')[1], 'base64'));
  await p.pdf({ path: `${out}/all.pdf`, width: '1080px', height: '1350px', printBackground: true }); await b.close();
})().catch((e) => { console.log('NO', e.message.slice(0, 400)); process.exit(1); });
