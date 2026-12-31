/* letter.mjs: anna and finn swap keys, one writes a letter, the other answers. Said at each step: what stands on the page. W: a folder outside every repository for the pictures of the screen; they show keys and never go into Git. */
import { writeFileSync } from 'node:fs'
import { meet, go, WAIT } from './people.mjs'
const W = process.env.W, t0 = Date.now(), A = await meet('anna'), F = await meet('finn'), one = await A.c.newPage(), two = await F.c.newPage(); for (const p of [one, two]) p.setDefaultTimeout(WAIT)
const see = async (p, n) => { await p.waitForTimeout(500); await p.screenshot({ path: `${W}/letter-${n}.png` }); console.log(`== ${n} (${Math.round((Date.now() - t0) / 1000)} s) ${new URL(p.url()).pathname}\n${(await p.innerText('main')).replace(/\n+/g, ' / ').slice(0, 800)}`) }
const pic = (buffer, name) => ({ name, mimeType: 'image/png', buffer }), save = async (p, press) => { const [d] = await Promise.all([p.waitForEvent('download'), press()]); const f = `${W}/${Date.now()}.png`; await d.saveAs(f); return (await import('node:fs')).readFileSync(f) }
const home = async p => { await go(p, '/'); await p.waitForSelector('#paste-button:not(.waits)', { state: 'attached' }) }
const card = async p => { await go(p, '/keys/'); await p.waitForSelector('#named-picture img'); return save(p, () => p.locator('#named-picture button', { hasText: /^Save/ }).first().click()) }
const keep = async (p, buffer, name) => { await go(p, '/contacts/'); await p.locator('main input[type=file]').first().setInputFiles(pic(buffer, 'card.png')); await p.waitForSelector('#keep'); await see(p, name); await p.click('#keep'); await p.waitForSelector('#saved-all') }
const write = async (p, words, name) => { await p.waitForSelector('#letter-write'); await p.fill('#letter-write', words); await p.click('#letter-make'); await p.waitForSelector('#letter-picture'); await see(p, name); return save(p, () => p.click('#letter-save')) }
const read = async (p, buffer, name) => { await go(p, '/open/'); await p.waitForTimeout(600); await p.setInputFiles('#open-picture', pic(buffer, 'letter.png')); await p.waitForSelector('#letter-text, #letter-wrong'); await see(p, name) }
try {
    const a = await card(one), f = await card(two); await keep(two, a, '1-finn-keeps-anna'); await see(two, '2-finn-has-her'); await keep(one, f, '3-anna-keeps-finn')
    await one.click('#saved-all'); await one.locator('.person', { hasText: 'Wren' }).locator('button:text-is("Write a letter")').click(); const l = await write(one, 'Dear Finn, made-up news.', '4-anna-writes')
    await read(two, l, '5-finn-reads'); await two.locator('#letter-text').innerText(); const back = two.locator('button', { hasText: /Write back|Answer/ }).first(); if (!await two.locator('#letter-write').isVisible().catch(() => false)) await back.click(); const r = await write(two, 'Dear Anna, thank you.', '6-finn-answers')
    await read(one, r, '7-anna-reads'); await go(one, '/sent/'); console.log('What you sent has the letter:', /letter|Finn|Wren/i.test(await one.innerText('#sent').catch(() => '')))
} catch (e) { console.log('STOPPED', e.message.split('\n').slice(0, 4).join(' ')); for (const [p, n] of [[one, 'one'], [two, 'two']]) await see(p, 'stop-' + n).catch(() => {}) }
await one.close(); await two.close(); await A.leave(); await F.leave()
