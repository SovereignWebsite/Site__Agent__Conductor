import { createRequire } from 'node:module'; import { serve } from '/home/user/tools-repos/Video-Recorder/tests/browser/serve.mjs'
const { chromium } = createRequire('/x.js')('playwright'); const s = await serve('/home/user/tools-repos/Video-Recorder/site'), base = `http://localhost:${s.address().port}/v0.2.3/`
const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--auto-accept-this-tab-capture'] }), out = import.meta.dirname
await Promise.all([['m-en', 390, 844, 'en-GB', 'light', true], ['m-pt', 320, 568, 'pt-PT', 'dark', true], ['d-en', 1280, 800, 'en-GB', 'light', false], ['side', 844, 390, 'pt-PT', 'light', true]].map(async ([n, width, height, locale, colorScheme, phone]) => {
    const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale, colorScheme, permissions: ['camera', 'microphone'] }), p = await c.newPage(); p.on('pageerror', e => console.log(n, 'ERR', e.message)); p.on('console', m => ['error'].includes(m.type()) && console.log(n, m.text()))
    if (phone) await p.addInitScript(() => { delete MediaDevices.prototype.getDisplayMedia })
    await p.goto(base); await p.waitForSelector('#vr-go'); await p.screenshot({ path: `${out}/${n}-1.png` })
    await p.click('#vr-go'); await p.waitForSelector('#vr-stop'); await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/${n}-2.png` }); await p.click('#vr-stop'); await p.waitForSelector('.vr-easy__made .rec-btn'); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${n}-3.png` })
    await p.click('#vr-again'); await p.waitForSelector('#vr-keep'); await p.click('#vr-discard'); await p.click('#vr-more'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${n}-4.png` })
}))
await b.close(); s.close()
