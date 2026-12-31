/* review.mjs: somebody presses Start in Review for the first time, on each of the reviews. For a twin: node review.mjs anna | finn */
import { meet, go, shots } from './people.mjs'
const who = process.argv[2] ?? 'anna', { c, leave } = await meet(who), t = async p => (await p.innerText('body')).replace(/\n+/g, ' / ')
const button = p => p.locator('#fb-button').innerText({ timeout: 4000 }).catch(() => null), band = async p => { for (const f of p.frames()) if (/\/feedback\//.test(f.url())) return (await f.innerText('body')).replace(/\n+/g, ' / ').match(/Review: [^✕]*✕ \/ [^/]*/)?.[0] ?? 'no step'; return 'no panel' }
for (const review of ['password', 'file', 'persona']) {
    const p = await c.newPage(); p.setDefaultTimeout(7000); const out = [], bad = []; p.on('pageerror', e => bad.push(String(e).slice(0, 140)))
    try {
        await go(p, '/admin/review/'); await p.waitForTimeout(900); await p.locator(`main a[data-step^="${review}/1"]`).first().click(); await p.waitForTimeout(3000); out.push(['start', new URL(p.url()).pathname, await button(p), await band(p)]); await p.screenshot({ path: `${shots}/review-${who}-${review}.png` })
        let m = p; if (await band(p) === 'no panel') { const came = c.waitForEvent('page', { timeout: 5000 }).catch(() => null); await p.locator('#fb-button').click(); m = await came; if (!m) { await p.waitForTimeout(2500); m = p } else { await m.waitForSelector('#fb-text'); await m.waitForTimeout(700) } out.push(['pressed', m === p ? 'same page' : 'a window', await band(m)]) }
        const f = m.frames().find(f => /\/feedback\//.test(f.url())); if (f) { await f.locator('button', { hasText: /^Next step/ }).click(); await p.waitForTimeout(3000); out.push(['next', new URL(p.url()).pathname, await button(p), await band(m).catch(() => 'the window went')], c.pages().slice(-2).map(x => new URL(x.url()).pathname)) }
    } catch (e) { out.push('STOPPED ' + e.message.split('\n')[0]) }
    console.log(review, JSON.stringify(out), 'errors:', bad.join() || 'none'); for (const x of c.pages().slice(1)) await x.close({ runBeforeUnload: false })
}
// afterwards: is a page that is no part of it quiet again, and does it say so for ever?
const p = await c.newPage(); await go(p, '/prices/'.replace('prices', 'answers')); await p.waitForTimeout(1500); console.log('another page says', await button(p)); await p.close(); await leave()
