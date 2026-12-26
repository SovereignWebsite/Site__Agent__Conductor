// node build.cjs <folder>: makes the cards for a test, 8 that open and 2 that must not, and expected.json. The pictures are not in Git: about 5 MB.
// Needs playwright and ffmpeg. The keys are new each time, so the pictures differ from run to run.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const out = process.argv[2], root = path.join(__dirname, '..'); fs.mkdirSync(out, { recursive: true });
const server = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8"><script type="module">window.t = await import("/tests/cards.mjs"); window.ok = 1;</script>'); } const f = path.join(root, path.normalize(u)); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(fs.readFileSync(f)); });
server.listen(0, async () => {
  const b = await chromium.launch(), expected = {};
  try {
    const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.goto(`http://localhost:${server.address().port}/`); await p.waitForFunction(() => window.ok, null, { timeout: 30000 });
    const save = (n, url) => fs.writeFileSync(path.join(out, `${n}.png`), Buffer.from(url.split(',')[1], 'base64')), ff = (n, to, vf) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, `${n}.png`), '-vf', vf, '-q:v', '6', path.join(out, to)]);
    const list = await p.evaluate(() => t.GOOD.map(({ name, message }) => ({ name, message })));
    for (const [i, { name, message }] of list.entries()) { save(name, await p.evaluate((n) => t.good(t.GOOD[n]), i)); expected[`${name}.png`] = message; for (const w of [1200, 800, 600]) { ff(name, `${name}-${w}.jpg`, `scale=${w}:-2`); expected[`${name}-${w}.jpg`] = message; } }
    ff('3-lines', '3-lines-screenshot.jpg', 'scale=1170:-1,pad=1170:2532:0:500:black'); expected['3-lines-screenshot.jpg'] = expected['3-lines.png'];
    for (const n of await p.evaluate(() => Object.keys(t.BAD))) { save(n, await p.evaluate((k) => t.BAD[k](), n)); expected[`${n}.png`] = null; }
    fs.writeFileSync(path.join(out, 'expected.json'), JSON.stringify(expected, null, 1)); console.log(Object.keys(expected).length, 'pictures in', out);
  } finally { await b.close(); server.close(); }
});
