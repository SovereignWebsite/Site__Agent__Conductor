/* begun.mjs: a message begun before a release, and one sent from an old tab beside a new one. For twins anna and dario: node begun.mjs before, then the new version, then node begun.mjs after. */
import { readFileSync } from 'node:fs'; import path from 'node:path'
import { meet, go } from './people.mjs'
const A = await meet('anna'), D = await meet('dario'), a = A.page, d = D.page, open = async p => { await go(p, '/feedback/'); await p.waitForSelector('#fb-text'); await p.waitForTimeout(800) }, state = p => p.locator('.fb-message').evaluateAll(l => l.map(e => `${e.querySelector('.fb-words').textContent} = ${e.dataset.state}`))
if (process.argv[2] === 'before') {
    await open(a); await a.fill('#fb-text', 'A long message, begun yesterday'); await a.setInputFiles('#fb-picture', { name: 's.png', mimeType: 'image/png', buffer: readFileSync(path.join(process.env.SITE, 'www/assets/app-icon-192.png')) }); await a.waitForSelector('#fb-pictures img'); await a.waitForTimeout(800); await go(a, '/'); await open(d)
} else {
    await open(a); const words = await a.inputValue('#fb-text'), pictures = await a.locator('#fb-pictures img').count(); console.log(words === 'A long message, begun yesterday' && pictures === 1 ? 'ok  ' : 'FAIL', 'anna: the message that was begun', JSON.stringify({ words, pictures }))
    const p = await D.c.newPage(); p.setDefaultTimeout(8000); await open(p); await d.fill('#fb-text', 'From the old tab'); await d.click('#fb-send'); await d.waitForTimeout(2000); const now = await state(p); await open(p); const later = await state(p); await p.close()
    console.log([now, later].every(l => l.includes('From the old tab = server')) ? 'ok  ' : 'FAIL', 'dario: sent from the old tab, seen in the new one', JSON.stringify({ now, later }))
}
await A.leave(); await D.leave()
