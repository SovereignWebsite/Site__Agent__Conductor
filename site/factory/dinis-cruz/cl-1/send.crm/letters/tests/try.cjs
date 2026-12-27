// node try.cjs <folder of build.cjs> [address]: gives every card to a page as a person does, and compares the message. For send.sgit.ai/open/ by default, or the trial page.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), dir = process.argv[2], url = (process.argv[3] || 'https://send.sgit.ai/open/').replace(/^(https:\/\/send\.sgit\.ai\/[^?]*)$/, '$1?via=synthetic-checks');
(async () => {
  const want = Object.entries(JSON.parse(fs.readFileSync(path.join(dir, 'expected.json'), 'utf8'))), b = await chromium.launch(), bad = [], times = []; let next = 0;
  const work = async () => { while (next < want.length) { const [f, message] = want[next++], c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); let ok = false, note = '';
    try { await p.goto(url); await p.waitForLoadState('networkidle'); const input = p.locator('#open-picture, #file').first(), t = Date.now(); await input.setInputFiles(path.join(dir, f)); const flat = (s) => s.replace(/\s+/g, ' ').trim();
      const seen = await p.waitForFunction((m) => { const x = (document.querySelector('main')?.innerText || '').replace(/\s+/g, ' '); return m ? x.includes(m) : false; }, message === null ? 'This must not be shown.' : flat(message), { timeout: message === null ? 7000 : 15000 }).then(() => true, () => false); ok = message === null ? !seen : seen; if (ok && message !== null) times.push(Date.now() - t); if (!ok) note = flat(await p.innerText('main')).slice(0, 160);
    } catch (e) { note = e.message.slice(0, 120); } if (!ok) bad.push(`${f}: ${note}`); await c.close(); } };
  await Promise.all([1, 2, 3, 4, 5].map(work)); await b.close(); times.sort((a, z) => a - z); console.log(`${want.length - bad.length} of ${want.length} right at ${url}. Half opened in ${times[times.length >> 1] ?? '-'} ms or less, the slowest in ${times.at(-1) ?? '-'} ms.`); bad.forEach((x) => console.log('  WRONG', x)); process.exit(bad.length ? 1 : 0);
})();
