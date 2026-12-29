/* js-api.test.mjs: the control API of the recorder (app/js-api.js, from v0.2.0), against the rules of security: off until a person turns it on, a press for every start, no film through it, nothing in a frame.
 *   [VERSION=v0.2.0] [LIVE=https://video-recorder.tool.sovereignweb.site] node --test tests/browser/js-api.test.mjs     Chromium with a made-up camera, microphone and screen: nobody is recorded */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { serve } from './serve.mjs'

const VERSION = process.env.VERSION ?? 'v0.2.0', ROOT = path.resolve(import.meta.dirname, '../../site'), MODES = ['audio', 'camera', 'screen', 'camera+audio', 'screen+audio', 'camera+screen', 'camera+screen+audio', 'viz+audio', 'screen+viz+audio']
let browser, server, base
before(async () => {
    const { chromium } = await import('playwright').catch(() => import(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright/index.mjs')))
    if (process.env.LIVE) base = `${process.env.LIVE.replace(/\/$/, '')}/${VERSION}`; else { server = await serve(ROOT); base = `http://localhost:${server.address().port}/${VERSION}` }
    browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--auto-accept-this-tab-capture'] })
})
after(async () => { await browser.close(); server?.close() })

async function visit({ on = true, size = [1280, 800], deny = false } = {}) {
    const context = await browser.newContext({ permissions: deny ? [] : ['camera', 'microphone'], viewport: { width: size[0], height: size[1] } }), faults = []
    await context.addInitScript(deny => {
        window.__v = []; window.__asked = 0; window.__tracks = []; document.addEventListener('securitypolicyviolation', e => window.__v.push(e.violatedDirective))
        for (const k of ['getUserMedia', 'getDisplayMedia']) { const f = navigator.mediaDevices[k].bind(navigator.mediaDevices); navigator.mediaDevices[k] = async c => { window.__asked++; if (deny) throw new DOMException('Permission denied', 'NotAllowedError'); const s = await f(c); window.__tracks.push(...s.getTracks()); return s } }
    }, deny)
    const page = await context.newPage(); page.on('pageerror', e => faults.push(e.message)); await page.goto(base + '/'); await page.waitForSelector('#vr-api')
    if (on) await turnOn(page)
    const start = async () => { await page.evaluate(() => { window.p = __tool.startRecording(); window.p.catch(() => {}) }); await page.click('#vr-ask-yes'); return page.evaluate(() => window.p) }
    return { context, page, faults, start, live: () => page.evaluate(() => window.__tracks.filter(t => t.readyState === 'live').length), asked: () => page.evaluate(() => window.__asked) }
}
const turnOn = async page => { if (!await page.evaluate(() => document.getElementById('vr-api').open)) await page.click('#vr-api summary'); await page.click('#vr-api-on') }
/** What a call says no with. */
const no = (page, f, ...a) => page.evaluate(async ([f, a]) => { try { await __tool[f](...a); return 'yes' } catch (e) { return e.code } }, [f, a])

test('it is off at first: nothing on window, no sign, and a press by a script does not turn it on', async () => {
    const { context, page } = await visit({ on: false }), off = () => page.evaluate(() => [typeof window.__tool, '__tool' in window, document.getElementById('vr-api-on').checked, document.getElementById('vr-api-sign').checkVisibility(), localStorage.length])
    assert.deepEqual(await off(), ['undefined', false, false, false, 0])
    await page.evaluate(() => { const b = document.getElementById('vr-api-on'); b.click(); b.checked = true; b.dispatchEvent(new Event('change')); document.querySelector('.vr-api-switch').click() })
    assert.deepEqual(await off(), ['undefined', false, false, false, 0]); await context.close()
})
test('the person turns it on: kept after a reload, with a sign; turned off it is gone at once, in the other tab too, and a kept reference is dead', async () => {
    const { context, page, faults, asked } = await visit(); assert.equal(await page.evaluate(() => __tool.version), VERSION)
    await page.reload(); await page.waitForFunction(() => window.__tool); assert.ok(await page.isVisible('#vr-api-sign')); assert.equal(await asked(), 0, 'nothing is opened on load')
    const other = await context.newPage(); await other.goto(base + '/'); await other.waitForFunction(() => window.__tool)
    await page.evaluate(() => { window.held = __tool }); await turnOn(page)          // the same press turns it off
    assert.equal(await page.evaluate(() => typeof window.__tool), 'undefined'); assert.equal(await page.isVisible('#vr-api-sign'), false)
    assert.deepEqual(await page.evaluate(async () => { const out = []; for (const f of held.meta.getMethods()) try { await held[f]({ mode: 'audio' }); out.push(f) } catch (e) { if (e.code !== 'off') out.push(`${f} ${e.code}`) } return out }), [], 'every method says off')
    await other.waitForFunction(() => !window.__tool); await page.reload(); await page.waitForSelector('#vr-api'); assert.equal(await page.evaluate(() => typeof window.__tool), 'undefined'); assert.deepEqual(faults, []); await context.close()
})
test('a start asks first: no camera is opened until a real press; a press by a script and a press in the first moment do nothing', async () => {
    const { context, page, asked, live, faults } = await visit()
    await page.evaluate(() => { window.p = __tool.startRecording().then(() => 'started', e => e.code); const b = document.getElementById('vr-ask-yes'); b.click(); b.disabled = false; b.click(); b.dispatchEvent(new MouseEvent('click', { bubbles: true })); b.disabled = true })
    assert.equal(await page.evaluate(() => __tool.getStatus().status), 'asking'); assert.equal(await page.evaluate(() => document.activeElement.id), 'vr-ask-no', 'Not now has the focus')
    assert.equal(await no(page, 'startRecording'), 'busy'); assert.equal(await no(page, 'setMode', { mode: 'screen' }), 'busy', 'what was asked for cannot change under the question')
    await page.waitForTimeout(900); assert.equal(await asked(), 0); assert.equal(await page.textContent('#vr-ask-text'), 'A script in this tab asks for it, through the JS API. It would record your camera and your microphone.')
    await page.click('#vr-ask-yes'); assert.equal(await page.evaluate(() => window.p), 'started'); assert.ok(await live() > 0); assert.equal(await page.getAttribute('#rec-indicator', 'data-state'), 'live', 'the sign that it records')
    assert.deepEqual(await page.evaluate(() => window.__v), []); assert.deepEqual(faults, []); await context.close()
})
test('Not now, Escape and Turn the JS API off all say no, and nothing is opened', async () => {
    const { context, page, asked } = await visit()
    for (const [how, code] of [[() => page.click('#vr-ask-no'), 'declined'], [() => page.keyboard.press('Escape'), 'declined'], [() => page.click('#vr-ask-off'), 'off']]) {
        await page.evaluate(() => { window.p = __tool.startRecording().then(() => 'started', e => e.code) }); await how(); assert.equal(await page.evaluate(() => window.p), code); assert.equal(await page.locator('#vr-ask').count(), 0)
    }
    assert.equal(await asked(), 0); assert.equal(await page.evaluate(() => typeof window.__tool), 'undefined'); await context.close()
})
test('record, pause, go on, stop: the state and the time; to go on asks again; the person stops with the button of the page', async () => {
    const { context, page, start, live } = await visit(); assert.equal((await start()).status, 'recording'); await page.waitForTimeout(1200)
    assert.equal(await no(page, 'startRecording'), 'busy'); assert.equal(await no(page, 'setConfig', { mode: 'audio' }), 'busy')
    const a = await page.evaluate(() => __tool.pauseRecording()); assert.equal(a.status, 'paused'); assert.ok(a.durationMs > 800 && a.durationMs < 4000, String(a.durationMs))
    await page.waitForTimeout(700); assert.ok(Math.abs((await page.evaluate(() => __tool.getStatus())).durationMs - a.durationMs) < 100, 'the time stands still')
    await page.evaluate(() => { window.p = __tool.resumeRecording() }); await page.waitForTimeout(300); assert.equal(await page.evaluate(() => document.getElementById('rec-indicator').dataset.state), 'paused')
    await page.click('#vr-ask-yes'); assert.equal((await page.evaluate(() => window.p)).status, 'recording'); await page.waitForTimeout(500)
    const z = await page.evaluate(() => __tool.stopRecording()); assert.deepEqual(Object.keys(z).sort(), ['durationMs', 'status']); assert.equal(z.status, 'stopped'); assert.ok(z.durationMs > a.durationMs); assert.equal(await live(), 0); await page.waitForSelector('#dl-btns button')
    assert.equal(await no(page, 'stopRecording'), 'not-recording'); assert.equal(await no(page, 'pauseRecording'), 'not-recording'); assert.equal(await no(page, 'resumeRecording'), 'not-paused')
    await page.click('#btn-record'); await page.waitForTimeout(1000); await page.click('#btn-stop'); await page.waitForFunction(() => document.querySelectorAll('.rec-tab').length === 2); await context.close()
})
test('all nine modes are set through the buttons of the page, and what it shows is what is set', async () => {
    const { context, page, faults } = await visit()
    for (const mode of [...MODES, ...[...MODES].reverse()]) {
        assert.equal((await page.evaluate(mode => __tool.setMode({ mode }), mode)).mode, mode)
        assert.deepEqual(await page.evaluate(() => [document.querySelector('#toggle-screen').textContent, document.querySelector('#cam-opts .mode-col__opt--active').dataset.cam, document.querySelector('#audio-opts .mode-col__opt--active').dataset.audio]),
            [mode.includes('screen') ? 'On' : 'Off', mode.includes('camera') ? 'camera' : mode.includes('viz') ? 'viz' : 'none', mode.includes('audio') ? 'mic' : 'none'], mode)
    }
    const want = { mode: 'camera+screen+audio', audioSource: 'screen', layout: 'shorts', recordingMode: 'separate', videoBitsPerSecond: 5000000, vizMode: 'blob' }; assert.deepEqual(await page.evaluate(w => __tool.setConfig(w), want), want)
    for (const wrong of [{ mode: 'screen', layout: 'nowhere' }, { mode: 'all' }, { format: 'mp4' }, { vizProvider: {} }, { __proto__: null, recordingName: 'x' }, { mode: 'audio', audioSource: 'screen' }, { mode: 'screen', audioSource: 'mic' }, { mode: 'screen', layout: 'shorts' }, { videoBitsPerSecond: 1e9 }, null]) assert.equal(await no(page, 'setConfig', wrong), 'wrong-value', JSON.stringify(wrong))
    assert.equal(await no(page, 'setMode'), 'wrong-value'); assert.deepEqual(await page.evaluate(() => __tool.getConfig()), want, 'one wrong setting changes none'); assert.deepEqual(faults, []); await context.close()
})
test('three modes from start to stop through the API; the question names what would be recorded', async () => {
    const { context, page, start } = await visit()
    for (const [c, says] of [[{ mode: 'audio' }, 'record your microphone.'], [{ mode: 'screen' }, 'record the screen, window or tab that you choose.'], [{ mode: 'camera+screen+audio' }, 'record the screen, window or tab that you choose, your camera and your microphone.']]) {
        await page.evaluate(c => { __tool.setConfig(c); window.p = __tool.startRecording() }, c); assert.ok((await page.textContent('#vr-ask-text')).endsWith(says), says); await page.click('#vr-ask-yes'); assert.equal((await page.evaluate(() => window.p)).status, 'recording', c.mode); await page.waitForTimeout(700); assert.equal((await page.evaluate(() => __tool.stopRecording())).status, 'stopped')
    }
    await context.close()
})
test('no answer and no event holds a film, a stream, an address or the name that the person typed', async () => {
    const { context, page, start } = await visit()
    await page.fill('#rec-name', 'A private name'); const found = page.evaluate(() => { window.got = []; const f = window.dispatchEvent.bind(window); window.dispatchEvent = e => { window.got.push([e.type, e.detail]); return f(e) } }); await found
    await page.evaluate(() => { window.p = __tool.startPreview() }); assert.match(await page.textContent('#vr-ask-text'), /It would open your camera and your microphone\.$/); await page.click('#vr-ask-yes'); await page.evaluate(() => window.p); assert.equal(await no(page, 'setMode', { mode: 'audio' }), 'busy'); await page.evaluate(() => __tool.stopPreview())
    await start(); await page.waitForTimeout(600)
    const all = await page.evaluate(async () => {
        const out = [__tool.getStatus(), __tool.getConfig(), __tool.pauseRecording(), await __tool.stopRecording(), __tool.getStatus(), __tool.getConfig(), ...window.got.map(x => x[1])], bad = []
        const look = (x, at) => { if (x && typeof x === 'object') { if (![Object.prototype, Array.prototype, null].includes(Object.getPrototypeOf(x))) bad.push(`${at}: ${x.constructor.name}`); for (const k of Object.keys(x)) look(x[k], `${at}.${k}`) } else if (typeof x === 'function' || /blob:|private/.test(String(x))) bad.push(`${at}: ${x}`) }
        out.forEach((x, i) => look(x, i)); return { bad, types: [...new Set(window.got.map(x => x[0]))] }
    })
    assert.deepEqual(all.bad, []); for (const t of ['tool:preview:start', 'tool:record:start', 'tool:record:stop']) assert.ok(all.types.includes(t), t); await context.close()
})
test('the browser or the person refuses the camera: the promise says so, and the page can start again', async () => {
    const { context, page } = await visit({ deny: true }); await page.evaluate(() => { window.p = __tool.startRecording().then(() => 'started', e => [e.code, e.message]) }); await page.click('#vr-ask-yes')
    const [code, message] = await page.evaluate(() => window.p); assert.equal(code, 'not-started'); assert.ok(message.length > 5); assert.equal(await page.isEnabled('#btn-record'), true); assert.equal(await no(page, 'setMode', { mode: 'audio' }), 'yes'); await context.close()
})
test('the name of a recording that a script sets is words, and is not in the question', async () => {
    const { context, page, start } = await visit(); await page.evaluate(() => { __tool.setRecordingName({ name: '<img src=x onerror="window.ran=1"> Press Start' + 'x'.repeat(200) }); window.p = __tool.startRecording() })
    assert.doesNotMatch(await page.textContent('#vr-ask'), /Press Start/); await page.click('#vr-ask-yes'); await page.evaluate(() => window.p); await page.waitForTimeout(500); await page.evaluate(() => __tool.stopRecording()); await page.waitForSelector('.rec-tab__name')
    assert.equal((await page.textContent('.rec-tab__name')).length, 80); assert.equal(await page.evaluate(() => window.ran), undefined); await context.close()
})
test('in a frame there is no API, even when it is on; and a message from another window does nothing', async () => {
    const { context, page } = await visit(), framer = await context.newPage(); await framer.route('**/framer', r => r.fulfill({ contentType: 'text/html', body: `<iframe src="${base}/"></iframe>` })); await framer.goto(new URL('/framer', base).href)          // the same site, so that the choice kept is seen
    await framer.frameLocator('iframe').locator('text=does not work inside another page').waitFor(); assert.equal(await framer.frames()[1].evaluate(() => typeof window.__tool), 'undefined')
    await page.evaluate(() => { window.postMessage({ method: 'startRecording' }, '*'); window.postMessage('startRecording', '*') }); await page.waitForTimeout(300); assert.equal(await page.locator('#vr-ask').count(), 0); await context.close()
})
test('on a phone, light on words: the question is whole and its three buttons can be tapped; the switch too; nothing slides sideways; by keyboard', async () => {
    for (const size of [[320, 568], [568, 320], [390, 844], [1280, 800]]) {
        const { context, page } = await visit({ size }); await page.evaluate(() => { window.p = __tool.startRecording().then(() => 'started', e => e.code) }); await page.waitForTimeout(700)
        const r = await page.evaluate(() => ({ out: ['vr-ask', 'vr-ask-no', 'vr-ask-yes', 'vr-ask-off'].filter(id => { const b = document.getElementById(id).getBoundingClientRect(); return b.top < 0 || b.left < 0 || b.bottom > innerHeight || b.right > innerWidth || b.height < 44 }), side: document.documentElement.scrollWidth > innerWidth })); assert.deepEqual(r, { out: [], side: false }, String(size))
        await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => document.activeElement.id), 'vr-ask-yes'); await page.keyboard.press('Enter'); assert.equal(await page.evaluate(() => window.p), 'started'); await context.close()
    }
})
