/* S-7: how long a friendly token's key takes in a browser (600,000 PBKDF2 rounds, send-friendly.js), with Chromium's
 * CPU throttling as a rough stand-in for slower phones. An emulation, not a phone: the real figure needs a real device.
 *   SEND_API_RELEASE=<clone>/releases/v0.1.1 node timing.mjs     (serves that directory on 127.0.0.1; no other host) */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')     // run with NODE_PATH=$(npm root -g) where Playwright is global
const REL = process.env.SEND_API_RELEASE
const srv = http.createServer((q, r) => { const f = path.join(REL, decodeURIComponent(q.url.split('?')[0]))
  if (q.url === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><title>t</title>') }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(b) }) })
await new Promise(ok => srv.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${srv.address().port}`
const b = await chromium.launch(); const page = await b.newPage(); await page.goto(base + '/')
const cdp = await page.context().newCDPSession(page)
const lines = []
for (const rate of [1, 4, 6]) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate })
  const ms = await page.evaluate(async u => { const fr = await import(u); const t = performance.now(); await fr.deriveKey('river-cloud-3847'); return Math.round(performance.now() - t) }, base + '/send/send-friendly.js')
  const l = `CPU throttle ${rate}x: deriveKey took ${ms} ms`; lines.push(l); console.log(l)
}
await b.close(); srv.close()
fs.appendFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), `walk-results-${new Date().toISOString().slice(0, 10)}.txt`), `\nFriendly-token key derivation in headless Chromium (${new Date().toISOString()}), CPU throttling as a phone stand-in:\n` + lines.join('\n') + '\n')
