/* release.test.mjs: a release of the Video Recorder, as its site serves it, in Chromium with a made-up camera, microphone and screen: nobody is recorded, and nothing is sent.
 *   [VERSION=v0.1.0] [LIVE=https://video-recorder.tool.sovereignweb.site] node --test tests/browser/release.test.mjs     needs Playwright with Chromium, and ffprobe for the nine modes
 * Most of it is by cl-1.send.dev: taken/test_taken.mjs of SGit-AI__Website__Send, branch send-416-copy at 76b8140 (Issues__Send #416, #478, #480, #483). */
import { describe, test, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { serve } from './serve.mjs'

const VERSION = process.env.VERSION ?? 'v0.1.0', ROOT = path.resolve(process.env.SITE ?? path.join(import.meta.dirname, '../../site'), VERSION)
const served = async () => (await readdir(ROOT, { recursive: true, withFileTypes: true })).filter(e => e.isFile() && e.name !== 'files.json').map(e => path.join(e.parentPath, e.name))
const MODES = { audio: ['audio'], camera: ['video'], screen: ['video'], 'camera+audio': ['audio', 'video'], 'screen+audio': ['audio', 'video'], 'camera+screen': ['video'], 'camera+screen+audio': ['audio', 'video'], 'viz+audio': ['audio', 'video'], 'screen+viz+audio': ['audio', 'video'] }

describe(`the Video Recorder, ${VERSION}, as its site serves it`, () => {
    const FORBIDDEN = /fetch\(|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|sgraph-send-token|send\.sgraph\.ai|clipboard|showDirectoryPicker|window\.__tool|\beval\(|new Function|https?:\/\/(?!\.\.\.)/
    let chromium, server, base
    test('every file is as in files.json, and nothing else is there; the policy lets nothing out and nothing in', async () => {
        const { sha256 } = JSON.parse(await readFile(path.join(ROOT, 'files.json'), 'utf8')); assert.deepEqual((await served()).map(f => path.relative(ROOT, f)).sort(), Object.keys(sha256).sort())
        for (const [f, h] of Object.entries(sha256)) assert.equal(createHash('sha256').update(await readFile(path.join(ROOT, f))).digest('hex'), h, f)
        const html = await readFile(path.join(ROOT, 'index.html'), 'utf8'); assert.match(html, /default-src 'none'; script-src 'self'; /); assert.match(html, /connect-src 'none'/); assert.match(html, /trusted-types recorder(;|")/); assert.doesNotMatch(html, /unsafe-|importmap|<script(?![^>]* src="\.\/)/)
    })
    test('nothing that is served holds their upload, a token, a fetch, storage, the clipboard, a folder picker, eval or another site', async () => {
        for (const f of await served()) { const text = await readFile(f, 'utf8'); const m = FORBIDDEN.exec((f.endsWith('.html') ? text.replace(/<meta [^>]*>/g, '') : text).replace(/\/\*[^]*?\*\/|^\s*\/\/.*$/gm, '')); assert.equal(m, null, `${path.relative(ROOT, f)}: ${m?.[0]}`) }
    })
    describe('in Chromium, with its made-up camera and microphone', () => {
        let browser
        test('start', async () => {
            chromium = (await import('playwright').catch(() => import(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright/index.mjs')))).chromium
            if (process.env.LIVE) base = `${process.env.LIVE.replace(/\/$/, '')}/${VERSION}`          // the same tests on the live site
            else { server = await serve(path.dirname(ROOT)); base = `http://localhost:${server.address().port}/${VERSION}` }
            browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--auto-accept-this-tab-capture'] })
        })
        const visit = async () => {
            const context = await browser.newContext({ permissions: ['camera', 'microphone'], acceptDownloads: true, viewport: { width: 1280, height: 800 } }), page = await context.newPage(), seen = { requests: [], faults: [] }
            await context.addInitScript(() => {
                window.__v = []; window.__tracks = []; document.addEventListener('securitypolicyviolation', e => window.__v.push(`${e.violatedDirective} ${e.blockedURI}`))
                const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async c => { const s = await gum(c); window.__tracks.push(...s.getTracks()); return s }
            })
            page.on('request', r => seen.requests.push(r.url())); page.on('pageerror', e => seen.faults.push(e.message))
            await page.goto(base + '/'); await page.waitForSelector('text=● Start Recording', { timeout: 15000 })
            return { context, page, seen, live: () => page.evaluate(() => window.__tracks.filter(t => t.readyState === 'live').length) }
        }
        test('a recording: a name with markup stays words, Save gives a clean name, no track is left, no request leaves, the policy is never broken', async () => {
            const { context, page, seen, live } = await visit(), t0 = Date.now()
            await page.fill('input[placeholder="e.g. Team Meeting"]', '<img src=x onerror="window.ran=1"> Trip "1"')
            await page.click('text=● Start Recording'); await page.waitForTimeout(3000); assert.ok(await live() > 0, 'the camera records')
            await page.click('text=■ Stop'); await page.waitForSelector('#dl-btns button', { timeout: 15000 }); assert.equal(await live(), 0, 'every track stopped')
            assert.deepEqual(await page.locator('.rec-tab__name').allInnerTexts(), ['<img src=x onerror="window.ran=1"> Trip "1"']); assert.equal(await page.evaluate(() => window.ran), undefined)
            const [d] = await Promise.all([page.waitForEvent('download'), page.locator('#dl-btns button').first().click()])
            assert.match(d.suggestedFilename(), /^img-srcx-onerrorwindowran1-trip-1-combined\.(webm|mp4)$/); assert.ok((await readFile(await d.path())).length > 10_000, 'a file with a film in it')
            assert.equal(await page.evaluate(() => typeof window.__tool), 'undefined', 'no control API on window')
            assert.deepEqual(await page.evaluate(() => window.__v), []); assert.deepEqual(seen.faults, [])
            assert.deepEqual(seen.requests.filter(u => !u.startsWith(base + '/') && !u.startsWith('blob:')), [], 'no request leaves this site')
            assert.ok(Date.now() - t0 < 30_000); await context.close()
        })
        test('pagehide in the middle of a recording stops every track and recorder', async () => {
            const { context, page, live } = await visit()
            await page.click('text=● Start Recording'); await page.waitForTimeout(1500); assert.ok(await live() > 0)
            await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false }))); await page.waitForTimeout(500)
            assert.equal(await live(), 0); await context.close()
        })
        test('the ticker runs in a worker file of this site, and a worker made from a string is refused by the policy', async () => {
            const { context, page } = await visit()
            const ticks = await page.evaluate(async () => {
                const made = []; const W = window.Worker; window.Worker = class extends W { constructor(u, o) { super(u, o); made.push(String(u)) } }          // which worker is made, if any
                const m = await import(new URL('./engines/sg-capture/sg-capture.js', location.href).href); let n = 0; const stop = m.startBackgroundSafeTicker(30, () => n++); await new Promise(r => setTimeout(r, 600)); stop(); window.Worker = W; return { n, made }
            })
            assert.ok(ticks.n >= 8, `${ticks.n} ticks in 0.6 s`); assert.deepEqual(ticks.made, [`${base}/app/ticker-worker.js`], 'the worker file of this site, not their fallback timer')
            const refused = await page.evaluate(() => { try { new Worker(URL.createObjectURL(new Blob(['postMessage(1)'], { type: 'text/javascript' }))); return false } catch { return true } })
            assert.ok(refused, 'a worker made from a string is refused'); assert.ok((await page.evaluate(() => window.__v)).some(v => /trusted-types|worker-src/.test(v))); await context.close()
        })
        test('inside a frame of another page it does not run', async () => {
            const context = await browser.newContext(), page = await context.newPage()
            const { createServer } = await import('node:http'), framer = createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); r.end(`<iframe src="${base}/" width="800" height="400"></iframe>`) })          // another site on this machine (a public one may not frame localhost)
            await new Promise(ok => framer.listen(0, '127.0.0.1', ok)); after(() => framer.close())
            await page.goto(`http://127.0.0.1:${framer.address().port}/`); const frame = page.frameLocator('iframe'); await frame.locator('text=does not work inside another page').waitFor({ timeout: 15000 })
            assert.equal(await frame.locator('text=● Start Recording').count(), 0); assert.equal(await frame.locator('button, input, video').count(), 0, 'nothing to press but the link')
            const link = frame.getByRole('link', { name: 'Open it on its own' }); assert.equal(await link.getAttribute('href'), `${base}/`); assert.equal(await link.getAttribute('rel'), 'noopener noreferrer')
            const [own] = await Promise.all([context.waitForEvent('page'), link.click()]); await own.waitForSelector('text=● Start Recording', { timeout: 15000 }); await context.close()
        })
        for (const [mode, kinds] of Object.entries(MODES)) test(`${mode}: recorded, saved, and ffprobe finds ${kinds.join(' and ')}`, async () => {
            const { context, page, seen, live } = await visit()
            await page.evaluate(async mode => { const { config } = await import(new URL('./engines/sg-recorder/recorder-pipeline.js', location.href).href); config.mode = mode; config.audioSource = mode.includes('audio') ? 'mic' : 'none' }, mode)          // the module that the page has loaded
            await page.click('text=● Start Recording'); await page.waitForTimeout(2000); await page.click('text=■ Stop'); await page.waitForSelector('#dl-btns button', { timeout: 15000 })
            const [d] = await Promise.all([page.waitForEvent('download'), page.locator('#dl-btns button').first().click()]), { streams } = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,nb_read_packets', '-of', 'json', await d.path()]).toString())
            assert.deepEqual(streams.map(s => s.codec_type).sort(), kinds); assert.ok(streams.every(s => Number(s.nb_read_packets) > 10), JSON.stringify(streams)); assert.equal(await live(), 0); assert.deepEqual(await page.evaluate(() => window.__v), []); assert.deepEqual(seen.faults, []); await context.close()
        })
        // #478 (cg-1.send.design): on a phone, Start was not visible at all (320 px) or 7 px of it (390 px), and at 820 px four modes had cut names
        const start = page => page.evaluate(() => {
            const b = document.getElementById('btn-record'); b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(), p = b.closest('[data-panel-id]').getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
            const cut = [...document.querySelectorAll('.mode-col__name, .mode-col__opt, .mode-col__toggle, .ctrl-btn')].filter(e => e.checkVisibility() && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)).map(e => e.textContent.trim())
            return { whole: r.left >= Math.max(0, p.left - 1) && r.right <= Math.min(innerWidth, p.right + 1) && r.top >= Math.max(0, p.top - 1) && r.bottom <= Math.min(innerHeight, p.bottom + 1), tap: hit === b || b.contains(hit), sideways: document.documentElement.scrollWidth > innerWidth, cut }
        })
        test('#478: at 320, 390, 820 and 1280 px, and turned, the whole of Start is seen in its panel, a tap at its middle reaches it, nothing slides sideways, no label is cut', async () => {
            for (const [w, h, turn] of [[320, 568, true], [390, 844, true], [820, 1180, true], [1280, 800, false]]) {
                const context = await browser.newContext({ viewport: { width: w, height: h } }), page = await context.newPage(); await page.goto(base + '/'); await page.waitForSelector('#btn-record')
                const sizes = turn ? [[w, h], [h, w], [w, h]] : [[w, h]]
                for (const [x, y] of sizes) { await page.setViewportSize({ width: x, height: y }); await page.waitForTimeout(300); assert.deepEqual(await start(page), { whole: true, tap: true, sideways: false, cut: [] }, `${x} x ${y}`) }
                await context.close()
            }
        })
        test('#478: while it records on a phone, Pause, Stop and the time are in view in the panel, and Stop is reached by keyboard', async () => {
            for (const [w, h] of [[320, 568], [390, 844], [820, 1180]]) {
                const { context, page } = await visit(); await page.setViewportSize({ width: w, height: h }); await page.click('#btn-record'); await page.waitForTimeout(2000)
                for (const id of ['btn-pause', 'btn-stop', 'rec-timer']) assert.ok(await page.evaluate(id => { const e = document.getElementById(id), b = e.getBoundingClientRect(), p = e.closest('[data-panel-id]').getBoundingClientRect(); return b.width > 0 && b.top >= Math.max(0, p.top) && b.bottom <= Math.min(innerHeight, p.bottom) }, id), `${id} at ${w} x ${h}`)
                await page.focus('#rec-name').catch(() => {}); let on = false; for (let i = 0; i < 30 && !on; i++) { await page.keyboard.press('Tab'); on = await page.evaluate(() => document.activeElement?.id === 'btn-stop') }
                assert.ok(on, `Stop by keyboard at ${w}`); await page.keyboard.press('Enter'); await page.waitForSelector('#dl-btns button', { timeout: 15000 }); await context.close()
            }
        })
        test('#478: on a phone the preview can be made large and given back its place', async () => {
            const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), page = await context.newPage(); await page.goto(base + '/'); await page.waitForSelector('#btn-record')
            const tall = () => page.evaluate(() => Math.round(document.querySelector('[data-panel-id="t-preview"]').getBoundingClientRect().height)), was = await tall()
            await page.locator('sg-layout').locator('.sgl-collapse-btn').first().click(); await page.waitForTimeout(300); const big = await tall(); assert.ok(big > was * 2, `${was} -> ${big}`)
            await page.locator('sg-layout').locator('.sgl-collapse-btn', { hasText: '+' }).click(); await page.waitForTimeout(300); assert.equal(await tall(), was); await context.close()
        })
        // #480 (cg-1.send.design): after Stop at 320 x 568 only 11 px of Save could be seen, and turned sideways neither Save nor the player
        const result = page => page.evaluate(() => {
            const tab = [...document.querySelectorAll('.rec-tab')].at(-1), b = tab.querySelector('#dl-btns button'), r = b.getBoundingClientRect(), p = b.closest('[data-panel-id]').getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
            return { save: r.top >= Math.max(0, p.top) - 1 && r.bottom <= Math.min(innerHeight, p.bottom) + 1 && r.height >= (innerWidth < 1100 ? 40 : 24), tap: hit === b || b.contains(hit), player: tab.querySelector('.rec-tab__player').getBoundingClientRect().height >= 48 }
        })
        const record = async page => { await page.click('#btn-record'); await page.waitForTimeout(1200); await page.click('#btn-pause'); await page.waitForTimeout(300); await page.click('#btn-pause'); await page.waitForTimeout(600); await page.click('#btn-stop') }
        test('#480: after Stop on a phone, and turned, Save is whole and in view before any scroll, the player has room, a tap saves; Save by keyboard; back to Recording keeps the first clip', async () => {
            for (const [w, h] of [[320, 568], [390, 844]]) {
                const { context, page } = await visit(); await page.setViewportSize({ width: w, height: h }); await record(page); await page.waitForSelector('#dl-btns button'); await page.waitForTimeout(400)
                assert.deepEqual(await result(page), { save: true, tap: true, player: true }, `${w} x ${h}`)
                await page.setViewportSize({ width: h, height: w }); await page.waitForTimeout(300); assert.deepEqual(await result(page), { save: true, tap: true, player: true }, `${h} x ${w}`)
                const box = await page.locator('#dl-btns button').last().boundingBox(), [d] = await Promise.all([page.waitForEvent('download'), page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)])
                assert.ok((await readFile(await d.path())).length > 10_000, 'a tap at the middle of Save saves the film')
                await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(300)
                await page.focus('#vr-back'); await page.keyboard.press('Shift+Tab'); assert.equal(await page.evaluate(() => document.activeElement.closest('#dl-btns') !== null), true, 'Save by keyboard')
                await page.click('#vr-back'); await page.waitForTimeout(300); assert.equal(await page.evaluate(() => document.activeElement?.id), 'btn-record', 'back to Recording, at Start')
                await page.click('#btn-record'); await page.waitForTimeout(1000); await page.click('#btn-stop'); await page.waitForFunction(() => document.querySelectorAll('.rec-tab').length === 2, null, { timeout: 15000 })
                assert.equal(await page.evaluate(() => document.querySelectorAll('.rec-tab')[0].querySelectorAll('#dl-btns button').length), 1, 'the first clip is still there'); assert.deepEqual(await result(page), { save: true, tap: true, player: true })
                await context.close()
            }
        })
        test('#480: at 820 and 1280 px nothing is lost; side by side the controls stay and there is no way back to show', async () => {
            for (const [w, h] of [[820, 1180], [1280, 800]]) {
                const { context, page } = await visit(); await page.setViewportSize({ width: w, height: h }); await record(page); await page.waitForSelector('#dl-btns button'); await page.waitForTimeout(400)
                assert.deepEqual(await result(page), { save: true, tap: true, player: true }, `${w} x ${h}`)
                if (w >= 1100) assert.deepEqual(await page.evaluate(() => [document.getElementById('btn-record').checkVisibility(), document.getElementById('vr-back').checkVisibility()]), [true, false])
                await context.close()
            }
        })
        test('who leaves with a recording that is not saved is asked first; once it is saved, not; pagehide still stops every track', async () => {
            for (const saved of [false, true]) {
                const { context, page, live } = await visit(); let asked = 0; page.on('dialog', d => { asked++; d.dismiss() })
                await record(page); await page.waitForSelector('#dl-btns button'); if (saved) await Promise.all([page.waitForEvent('download'), page.locator('#dl-btns button').first().click()])
                await page.close({ runBeforeUnload: true }); await new Promise(r => setTimeout(r, 600))
                assert.equal(asked, saved ? 0 : 1, saved ? 'saved: not asked' : 'not saved: asked'); assert.equal(page.isClosed(), saved); await context.close()
            }
            const { context, page, live } = await visit(); await page.click('#btn-record'); await page.waitForTimeout(1200); await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide'))); await page.waitForTimeout(400); assert.equal(await live(), 0); await context.close()
        })
        // #483 (cg-1.send.design): the small x beside a clip that was not saved removed it without asking, and after the last clip on a phone the controls stayed folded
        const named = async (page, name, save = false) => {
            await page.fill('#rec-name', name); await page.click('#btn-record'); await page.waitForTimeout(1000); await page.click('#btn-stop')
            await page.waitForFunction(n => [...document.querySelectorAll('.rec-tab__name')].some(e => e.textContent === n), name, { timeout: 15000 })
            if (save) await Promise.all([page.waitForEvent('download'), page.locator('.rec-tab').last().locator('#dl-btns button').first().click()])
        }
        const closeX = (page, name) => page.locator('sg-layout').locator('.sgl-tab', { hasText: name }).locator('.sgl-tab-close').click()
        const atStart = page => page.evaluate(() => { const b = document.getElementById('btn-record'), r = b.getBoundingClientRect(), p = b.closest('[data-panel-id]').getBoundingClientRect(); return document.activeElement === b && p.height > 80 && r.height > 0 && r.top >= p.top - 1 && r.bottom <= p.bottom + 1 })
        test('#483: x on a clip that is not saved asks; Keep clip (first, focused) and Escape keep it; Discard by keyboard removes it, and Recording opens at Start: phone, turned, tablet, desktop', async () => {
            for (const [w, h] of [[320, 568], [568, 320], [390, 844], [820, 1180], [1280, 800]]) {
                const { context, page } = await visit(); await page.setViewportSize({ width: w, height: h }); await named(page, 'Sunrise')
                await closeX(page, 'Sunrise'); await page.waitForSelector('#vr-discard-dialog[open]')
                assert.equal(await page.textContent('#vr-discard-title'), 'Discard ‘Sunrise’?'); assert.equal(await page.evaluate(() => document.activeElement.id), 'vr-keep', 'Keep clip has the focus')
                await page.keyboard.press('Escape'); await page.waitForSelector('#vr-discard-dialog', { state: 'detached' }); assert.equal(await page.locator('.rec-tab #dl-btns button').count(), 1, `${w}: Escape keeps it, with Save`)
                await closeX(page, 'Sunrise'); await page.click('#vr-keep'); assert.equal(await page.locator('.rec-tab').count(), 1, 'Keep clip keeps it')
                if (w === 320) { let asked = 0; page.on('dialog', d => { asked++; d.dismiss() }); await page.close({ runBeforeUnload: true }); await new Promise(r => setTimeout(r, 500)); assert.equal(asked, 1, 'still asked before leaving'); await context.close(); continue }
                await closeX(page, 'Sunrise'); await page.waitForSelector('#vr-discard-dialog[open]'); await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => document.activeElement.id), 'vr-discard'); await page.keyboard.press('Enter')
                await page.waitForFunction(() => !document.querySelector('.rec-tab')); await page.waitForTimeout(300); assert.ok(await atStart(page), `${w} x ${h}: Recording open, Start has the focus`)
                await context.close()
            }
        })
        test('#483: with a saved clip and one that is not, Discard removes only the named one; the other still plays and saves, and closes without a question; then Recording opens at Start', async () => {
            for (const [w, h] of [[320, 568], [390, 844]]) {
                const { context, page } = await visit(); await page.setViewportSize({ width: w, height: h }); await named(page, 'Sunrise', true); await page.click('#vr-back'); await named(page, 'Sunset')
                await closeX(page, 'Sunset'); await page.waitForSelector('#vr-discard-dialog[open]'); assert.equal(await page.textContent('#vr-discard-title'), 'Discard ‘Sunset’?')
                const box = await page.locator('#vr-discard').boundingBox(); await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
                await page.waitForFunction(() => document.querySelectorAll('.rec-tab').length === 1); assert.deepEqual(await page.locator('.rec-tab__name').allInnerTexts(), ['Sunrise'])
                assert.ok(await page.evaluate(() => document.querySelector('.rec-tab sg-video-player').shadowRoot.querySelector('video').src.startsWith('blob:')), 'Sunrise still plays')
                const [d] = await Promise.all([page.waitForEvent('download'), page.locator('.rec-tab #dl-btns button').first().click()]); assert.match(d.suggestedFilename(), /^sunrise-/); assert.ok((await readFile(await d.path())).length > 10_000)
                await closeX(page, 'Sunrise'); await page.waitForFunction(() => !document.querySelector('.rec-tab')); assert.equal(await page.locator('#vr-discard-dialog').count(), 0, 'a saved clip closes at once')
                await page.waitForTimeout(300); assert.ok(await atStart(page)); await context.close()
            }
        })
        test('stop', async () => { await browser.close(); server?.close() })
    })
})
