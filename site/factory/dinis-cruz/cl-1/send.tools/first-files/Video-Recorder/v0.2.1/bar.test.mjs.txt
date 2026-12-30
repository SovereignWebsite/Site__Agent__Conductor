/* bar.test.mjs: the bar of the tools at the top, light and dark, and the header of SKILL.md (from v0.2.1).
 *   [VERSION=v0.2.1] [LIVE=https://video-recorder.tool.sovereignweb.site] node --test tests/browser/bar.test.mjs */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { serve } from './serve.mjs'

const VERSION = process.env.VERSION ?? 'v0.2.1', ROOT = path.resolve(import.meta.dirname, '../../site')
let browser, server, base
before(async () => {
    const { chromium } = await import('playwright').catch(() => import(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright/index.mjs')))
    if (process.env.LIVE) base = `${process.env.LIVE.replace(/\/$/, '')}/${VERSION}`; else { server = await serve(ROOT); base = `http://localhost:${server.address().port}/${VERSION}` }
    browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] })
})
after(async () => { await browser.close(); server?.close() })
const visit = async (o = {}) => { const context = await browser.newContext({ permissions: ['camera', 'microphone'], ...o }), page = await context.newPage(); await page.goto(base + '/'); await page.waitForSelector('#vr-api'); return { context, page } }

test('the menu by keyboard: Enter opens it, the arrows go round, Escape closes it and gives the focus back; a press elsewhere closes it', async () => {
    const { context, page } = await visit(), open = () => page.evaluate(() => document.querySelector('.vr-menu').open), at = () => page.evaluate(() => document.activeElement.textContent.trim())
    await page.focus('.vr-menu summary'); await page.keyboard.press('Enter'); assert.equal(await open(), true)
    await page.keyboard.press('ArrowDown'); assert.equal(await at(), 'Video Recorder'); await page.keyboard.press('ArrowDown'); assert.equal(await at(), 'Clean a photo'); await page.keyboard.press('Home'); await page.keyboard.press('ArrowUp'); assert.equal(await at(), 'SGraph-AI__Tools'); await page.keyboard.press('ArrowDown'); assert.equal(await at(), 'Video Recorder')
    await page.keyboard.press('Escape'); assert.equal(await open(), false); assert.equal(await page.evaluate(() => document.activeElement.tagName), 'SUMMARY')
    await page.click('.vr-menu summary'); assert.equal(await open(), true); await page.click('.preview-placeholder'); assert.equal(await open(), false); await context.close()
})
test('each link of the bar has https and goes to one of our own sites or to the source; the bar fits, and what stands under the menu cannot be pressed through it', async () => {
    for (const [width, height] of [[320, 568], [568, 320], [390, 844], [1280, 800]]) {
        const { context, page } = await visit({ viewport: { width, height } }); await page.click('.vr-menu summary')
        const r = await page.evaluate(() => { const n = document.querySelector('.vr-menu nav'), b = n.getBoundingClientRect(), by = document.querySelector('.vr-by').getBoundingClientRect(); return { hosts: [...new Set([...document.querySelectorAll('.vr-bar a')].map(a => new URL(a.href)).filter(u => u.origin !== location.origin).map(u => u.protocol + u.host))].sort(), inside: b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight, top: n.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)), by: by.right <= innerWidth && by.width >= 44 && by.height >= 44, side: document.documentElement.scrollWidth > innerWidth } })
        assert.deepEqual(r, { hosts: ['https:github.com', 'https:send.sgit.ai', 'https:tool.sovereignweb.site'], inside: true, top: true, by: true, side: false }, `${width} x ${height}`); await context.close()
    }
})
test('a link of the menu, with a film that is not saved: the page asks before it is left', async () => {
    const { context, page } = await visit(); let asked = 0; page.on('dialog', d => { asked++; d.dismiss() })
    await page.click('#btn-record'); await page.waitForTimeout(1200); await page.click('#btn-stop'); await page.waitForSelector('#dl-btns button'); await page.click('.vr-menu summary'); await page.click('text=All tools', { noWaitAfter: true }); await page.waitForTimeout(500)
    assert.equal(asked, 1); assert.ok(page.url().startsWith(base)); await context.close()
})
test('light and dark: the page follows the device, and each has colours of its own', async () => {
    const seen = []; for (const colorScheme of ['light', 'dark']) { const { context, page } = await visit({ colorScheme }); seen.push(await page.evaluate(() => [getComputedStyle(document.body).backgroundColor, getComputedStyle(document.querySelector('.ctrl-panel__title')).color])); await context.close() }
    assert.deepEqual(seen.map(s => s[0]), ['rgb(247, 250, 249)', 'rgb(8, 20, 32)']); assert.notEqual(seen[0][1], seen[1][1])
})
test('SKILL.md: a header that a strict reader takes: each value with a colon in it is quoted, and the licence is there', async () => {
    const head = (await readFile(path.join(ROOT, VERSION, 'SKILL.md'), 'utf8')).split('---\n')[1].trim().split('\n'), keys = {}
    for (const l of head) { const [, k, v] = /^([a-z]+): (.+)$/.exec(l); keys[k] = v; assert.ok(/^"[^"\\]*"$/.test(v) || !/: | #|^[[{&*!|>%@`]/.test(v), l) }
    assert.equal(keys.license, 'Apache-2.0'); assert.ok(keys.name && keys.description)
})
