/* second.mjs: two personas in one browser, Messages set up in the first; the second writes to an agent from Admin. For a twin of anna. */
import { meet, go } from './people.mjs'
const { c, page, leave } = await meet('anna'), p = await c.newPage(); p.setDefaultTimeout(7000)
await go(p, '/login/'); await p.waitForSelector('#sign-out, #new-identity'); if (await p.isVisible('#sign-out')) { await Promise.all([p.waitForEvent('load'), p.click('#sign-out')]); await p.waitForSelector('#new-identity, #start') } await p.locator('#new-identity, #start').first().click(); await p.waitForSelector('#sign-out'); console.log('second persona:', await p.innerText('#mine'))
for (const at of ['/admin/agents/', '/admin/decisions/', '/send/']) {
    await go(p, at); await p.waitForTimeout(1200); const press = p.locator('button', { hasText: /^(Write to them|Answer)/ }).first(), n = await press.count(), b = await p.locator('#fb-button').count(); console.log(`== ${at} the press: ${n ? await press.innerText() : 'none'}; the button Messages: ${b}`)
    if (n) await press.click(); else if (b) await p.locator('#fb-button').click(); else continue
    await p.waitForTimeout(1800); const f = p.frames().find(x => /\/feedback\//.test(x.url()) && x !== p.mainFrame()), main = /\/feedback\//.test(p.url()); console.log('  lands on', new URL(p.url()).pathname, '| shows:', (f ? await f.innerText('body') : main ? await p.innerText('main') : 'no panel').replace(/\n+/g, ' / ').slice(0, 420), '| box to write in:', await (f ?? p).locator('#fb-text').count())
    await p.screenshot({ path: `${process.env.W}/second${at.replaceAll('/', '-')}.png` }); await p.locator('.fb-x').click({ timeout: 1000 }).catch(() => {})
}
await p.close(); await leave()
