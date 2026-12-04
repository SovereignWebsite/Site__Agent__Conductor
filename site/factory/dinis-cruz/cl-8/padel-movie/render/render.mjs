// Render the reel frame by frame in headless Chromium and encode it with ffmpeg.
//   node render.mjs <studio assets dir> <Anton-Regular.ttf> <out dir> [--script script-02.js] [--stills t1,t2,...] [--fps 30]
// <studio assets dir> is Site__Sport__Padel site/studio/assets (padel.js, figures.js, colours.js) at 8d0cdb1, used unchanged.
// Writes <out>/reel-silent.mp4 (no audio: the silent cut for a coach's narration) or PNG stills.
// Output goes outside git (a vault): nothing over 500 KB is committed. cl-8.padel-movie.conductor@dinis, 4 Dec 2026.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const [studio, font, out, ...rest] = process.argv.slice(2);
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
const fps = Number(opt('--fps') || 30), stills = opt('--stills'), script = opt('--script') || 'script-02.js';
const here = dirname(fileURLToPath(import.meta.url)), work = mkdtempSync(join(tmpdir(), 'reel-'));
mkdirSync(join(work, 'studio'));
for (const f of ['padel.js', 'figures.js', 'colours.js']) copyFileSync(join(studio, f), join(work, 'studio', f));
copyFileSync(join(here, 'reel.template'), join(work, 'reel.html')); // a template, not a site page
copyFileSync(join(here, 'reel.js'), join(work, 'reel.js')); copyFileSync(join(here, script), join(work, 'script.js'));
copyFileSync(font, join(work, 'Anton-Regular.ttf'));
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto('file://' + join(work, 'reel.html'));
await page.evaluate(() => window.reelReady);
const canvas = page.locator('#reel');
const frame = async (t) => { await page.evaluate((tt) => window.reelFrame(tt), t); return canvas.screenshot({ type: 'png' }); };

if (stills) {
  for (const t of stills.split(',').map(Number)) writeFileSync(join(out, `still-${String(t).padStart(5, '0')}.png`), await frame(t));
} else {
  const dur = await page.evaluate(() => window.reelDuration()), n = Math.round(dur * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', join(out, 'reel-silent.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    const buf = await frame(i / fps);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log(`wrote ${join(out, 'reel-silent.mp4')}: ${n} frames, ${dur} s`);
}
if (errors.length) console.log('page errors:\n' + errors.join('\n'));
await browser.close();
