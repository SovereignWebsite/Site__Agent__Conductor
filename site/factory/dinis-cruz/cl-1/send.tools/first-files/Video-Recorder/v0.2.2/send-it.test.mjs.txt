/* send-it.test.mjs: "Send it" (app/send-it.js, from v0.2.2), with a page of ours that stands in for https://send.sgit.ai/take/. Nothing goes to Send: every request to it is answered here.
 *   [VERSION=v0.2.2] [LIVE=https://video-recorder.tool.sovereignweb.site] node --test tests/browser/send-it.test.mjs */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { serve } from './serve.mjs'

const VERSION = process.env.VERSION ?? 'v0.2.2', ROOT = path.resolve(import.meta.dirname, '../../site')
let browser, server, base
before(async () => {
    const { chromium } = await import('playwright').catch(() => import(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright/index.mjs')))
    if (process.env.LIVE) base = `${process.env.LIVE.replace(/\/$/, '')}/${VERSION}`; else { server = await serve(ROOT); base = `http://localhost:${server.address().port}/${VERSION}` }
    browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] })
})
after(async () => { await browser.close(); server?.close() })

/** The stand-in: says ready to its opener until a file comes, keeps every message, and answers over the port when the test says so. */
const TAKE = `<title>take</title><script>window.got=[];addEventListener('message',e=>{if(e.data?.is==='file'){got.push({origin:e.origin,keys:Object.keys(e.data),v:e.data.v,ports:e.ports.length,name:e.data.file.name,type:e.data.file.type,size:e.data.file.size});window.file=e.data.file;window.port=e.ports[0];clearInterval(t)}});const load=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');const say=()=>opener?.postMessage({is:'ready',v:1,load},'*');const t=setInterval(say,50);say()</script>`
async function film({ take = TAKE, name = 'My trip', parts = 'combined', send = true } = {}) {
    const context = await browser.newContext({ permissions: ['camera', 'microphone'] }), page = await context.newPage(), out = [], faults = []
    await context.route(u => u.origin !== new URL(base).origin && u.protocol.startsWith('http'), r => { out.push(r.request().url()); return r.request().url() === 'https://send.sgit.ai/take/' ? r.fulfill({ contentType: 'text/html', body: take }) : r.abort() })
    page.on('pageerror', e => faults.push(e.message)); await page.goto(base + '/'); await page.waitForSelector('#vr-api'); await page.fill('#rec-name', name)
    await page.click(`#rec-mode-group [data-value="${parts}"]`); await page.click('#btn-record'); await page.waitForTimeout(1300); await page.click('#btn-stop'); await page.waitForSelector(send ? '.vr-send' : '#dl-btns button')
    const says = () => page.evaluate(() => document.querySelector('.vr-send-says').dataset.state), until = s => page.waitForFunction(s => document.querySelector('.vr-send-says').dataset.state === s, s, { timeout: 8000 })
    const press = async () => { const [w] = await Promise.all([context.waitForEvent('page'), page.click('.vr-send')]); return w }
    const asked = async () => { let n = 0; page.on('dialog', d => { n++; d.dismiss() }); await page.close({ runBeforeUnload: true }); await new Promise(r => setTimeout(r, 500)); return n }
    return { context, page, out, faults, says, until, press, asked, text: () => page.textContent('.vr-send-says') }
}

test('a press opens Send, and the whole film arrives once, byte for byte, with a clean name; "taken" is not "sent"; after "sent" the page can be left', async () => {
    const f = await film({ name: '<b>My</b> trip' }), w = await f.press(); await f.until('given')
    const [d] = await Promise.all([f.page.waitForEvent('download'), f.page.click('#dl-btns button')]), hash = await w.evaluate(async () => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join(''))
    assert.equal(hash, execFileSync('sha256sum', [await d.path()]).toString().slice(0, 64), 'the film of Save')
    const got = await w.evaluate(() => got); assert.equal(got.length, 1); assert.deepEqual({ ...got[0], size: 0 }, { origin: new URL(base).origin, keys: ['is', 'v', 'file'], v: 1, ports: 1, name: d.suggestedFilename().replace('-combined', ''), type: got[0].type, size: 0 }); assert.match(got[0].name, /^bmyb-trip\.(mp4|webm)$/); assert.match(got[0].type, /^video\/(mp4|webm)$/)
    await w.evaluate(() => port.postMessage({ is: 'taken' })); await f.until('taken'); assert.equal(await f.page.textContent('.vr-send'), 'Back to Send')
    await w.evaluate(() => port.postMessage({ is: 'sent' })); await f.until('sent'); assert.equal(await f.page.textContent('.vr-send'), 'Send it')
    assert.deepEqual(f.out, ['https://send.sgit.ai/take/'], 'one window, and no other request'); assert.deepEqual(f.faults, []); await f.context.close()
})
test('not saved and only taken: the page asks before it is left. Once sent, it does not', async () => {
    for (const [words, asks] of [[['taken'], 1], [['taken', 'sent'], 0]]) { const f = await film(), w = await f.press(); await f.until('given'); for (const is of words) { await w.evaluate(is => port.postMessage({ is }), is); await f.until(is) } assert.equal(await f.asked(), asks, words.join()); await f.context.close() }
})
test('the page of Send loads again, as when the persona is changed: the film comes again, once for each load, and only the newest port counts', async () => {
    const f = await film(), w = await f.press(); await f.until('given'); await w.evaluate(() => port.postMessage({ is: 'taken' })); await f.until('taken')
    await w.evaluate(() => { for (let i = 0; i < 5; i++) say() }); await f.page.waitForTimeout(300); assert.equal(await w.evaluate(() => got.length), 1, 'once for one load')
    const size = await w.evaluate(() => got[0].size); await w.reload(); await f.until('given'); await w.waitForFunction(() => got.length === 1); assert.equal(await w.evaluate(() => got[0].size), size)
    await w.evaluate(() => { for (const load of ['', 'x', 7, null, {}, 'A'.repeat(32), '0'.repeat(33)]) opener.postMessage({ is: 'ready', v: 1, load }, '*') }); await f.page.waitForTimeout(400)
    assert.ok(await w.evaluate(() => got.length) <= 2, 'no word, or an empty one, counts as one load of its own; a wrong one is not answered')
    await w.evaluate(() => port.postMessage({ is: 'taken' })); await f.until('taken'); await w.evaluate(() => port.postMessage({ is: 'sent' })); await f.until('sent')
    await w.reload(); await f.page.waitForTimeout(500); assert.deepEqual(await w.evaluate(() => got), [], 'after "sent" nothing more is given'); assert.equal(await f.asked(), 0); await f.context.close()
})
test('an older page of Send, whose ready has no load, gets the film once', async () => {
    const f = await film({ take: TAKE.replace('v:1,load}', 'v:1}') }), w = await f.press(); await f.until('given'); await w.evaluate(() => say()); await f.page.waitForTimeout(300); assert.equal(await w.evaluate(() => got.length), 1); await f.context.close()
})
test('not sent: too large, stopped, closed, and a word that nobody knows; each is said, the film stays, and it can be sent again', async () => {
    const f = await film()
    for (const [does, says] of [[w => w.evaluate(() => port.postMessage({ is: 'not-sent', why: 'large' })), /too large/], [w => w.evaluate(() => port.postMessage({ is: 'not-sent', why: '<img src=x>' })), /was not sent/], [w => w.close(), /was closed/]]) {
        const w = await f.press(); await f.until('given'); await does(w); await f.until('not-sent'); assert.match(await f.text(), says); assert.equal(await f.page.locator('#dl-btns button').count(), 1); if (!w.isClosed()) await w.close()
    }
    const w = await f.press(); await f.until('given'); assert.equal(await w.evaluate(() => got.length), 1); await f.context.close()
})
test('nobody else gets the film: not a window that went to another address, not another window, not a wrong word', async () => {
    const f = await film({ take: '<title>quiet</title>' }), w = await f.press(); await w.waitForLoadState()
    await f.context.unroute(() => true).catch(() => {}); await f.context.route('https://other.example/**', r => r.fulfill({ contentType: 'text/html', body: TAKE }))
    await f.page.evaluate(() => window.postMessage({ is: 'ready', v: 1 }, '*'))          // from the page itself
    await w.evaluate(() => { opener.postMessage({ is: 'ready', v: 2 }, '*'); opener.postMessage('ready', '*'); opener.postMessage(null, '*') })
    await w.goto('https://other.example/'); await f.page.waitForTimeout(600); assert.deepEqual(await w.evaluate(() => got), [], 'the same window, at another address'); assert.equal(await f.says(), 'opening'); await f.context.close()
})
test('a second press brings the same window to the front, and a browser that opens none says so', async () => {
    const f = await film(); await f.press(); await f.until('given'); await f.page.click('.vr-send'); await f.page.waitForTimeout(400); assert.equal(f.context.pages().length, 2); await f.context.close()
    const g = await film(); await g.page.evaluate(() => { window.open = () => null }); await g.page.click('.vr-send'); await g.until('blocked'); assert.match(await g.text(), /Allow new tabs/); await g.context.close()
})
test('a recording in parts, with no whole film, has Save for each part and no "Send it"; all streams together send the whole one', async () => {
    const f = await film({ parts: 'separate', send: false }); assert.ok(await f.page.locator('#dl-btns button').count() > 1); assert.equal(await f.page.locator('.vr-send').count(), 0); await f.context.close()
    const g = await film({ parts: 'combined+separate' }), w = await g.press(); await g.until('given'); assert.match(await w.evaluate(() => got[0].name), /^my-trip\./); await g.context.close()
})
test('the API of the page cannot send', async () => {
    const f = await film(); await f.page.click('#vr-api summary'); await f.page.click('#vr-api-on'); assert.deepEqual(await f.page.evaluate(() => __tool.meta.getMethods().filter(m => /send|save|film|file|take/i.test(m))), []); await f.context.close()
})
