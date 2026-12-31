/* renewed.mjs: Send was renewed. node renewed.mjs   (HOME_OF/version says to what, before this). First the pages that stood open, without loading them again; then what was kept. */
import { readFileSync, existsSync } from 'node:fs'; import path from 'node:path'
import { meet, go, WAIT, PEOPLE } from './people.mjs'; import * as D from './does.mjs'
const HOME = process.env.HOME_OF, picture = { name: 'shot.png', mimeType: 'image/png', buffer: readFileSync(path.join(process.env.SITE, 'www/assets/app-icon-192.png')) }
const say = (who, what, ok, more = '') => console.log(`${ok ? 'ok  ' : 'FAIL'} ${who}: ${what}${more ? ` | ${typeof more === 'string' ? more : JSON.stringify(more)}` : ''}`)
const step = async (who, what, f) => { try { const [ok, more] = await f(); say(who, what, ok, more) } catch (e) { say(who, what, false, e.message.split('\n')[0]) } }
const version = p => p.locator('[data-version]').first().getAttribute('data-version').catch(() => '?'), has = (got, want) => want.every(w => got.some(g => g.includes(w)))
const WORK = {
    async edda({ c }) {
        const one = c.pages().find(p => /examples/.test(p.url())), two = c.pages().find(p => /\/send\//.test(p.url())), old = one.frameLocator('#fb-pane iframe')
        await step('edda', 'the draft of tab one stands there', async () => [await old.locator('#fb-text').inputValue() === 'Quince, begun in tab one', `page of ${await version(one)}`])
        await step('edda', 'old page: a picture goes into the message', async () => { await old.locator('#fb-picture').setInputFiles(picture); await old.locator('#fb-pictures img').waitFor({ timeout: WAIT }).catch(() => {}); return [await old.locator('#fb-pictures img').count() === 1, await old.locator('#fb-says').innerText()] })
        await step('edda', 'old page: the message is sent', async () => { await old.locator('#fb-send').click(); await old.locator('.fb-message', { hasText: 'begun in tab one' }).waitFor(); await one.waitForTimeout(1500); return [await old.locator('.fb-message', { hasText: 'begun in tab one' }).getAttribute('data-state') === 'server', (await old.locator('.fb-why').allInnerTexts()).join()] })
        await step('edda', 'old page /send/: a file is sent', async () => { await two.setInputFiles('#file', { name: 'jam.txt', mimeType: 'text/plain', buffer: Buffer.from('Made-up jam.') }); await two.waitForTimeout(500); await two.click('#go'); await two.waitForSelector('#sent-note', { timeout: WAIT }); return [true, `page of ${await version(two)}`] })
        await step('edda', 'new page: both messages and both files', async () => { const p = await c.newPage(), a = await D.all(p); await p.close(); return [has(a.messages.words, ['Quince one', 'begun in tab one']) && has(a.sent, ['scones', 'jam']), a] })
    },
    async bruno({ c }) {
        const old = c.pages().find(p => /\/feedback\//.test(p.url())); let p
        await step('bruno', 'new tab: the history is there again, with two keys', async () => { p = await c.newPage(); const m = await D.messages(p); return [has(m.words, ['Plum one', 'Plum two']), { ...m, version: await version(p) }] })
        await step('bruno', 'the tab from before the release, still open: one letter typed in it takes nothing away', async () => { await old.locator('#fb-text').pressSequentially('x'); await old.waitForTimeout(900); const m = await D.messages(p); return [has(m.words, ['Plum one', 'Plum two']), { ...m, oldTab: await version(old) }] })
        await p?.close()
    },
    async anna({ page }) { await step('anna', 'all that was kept', async () => { const a = await D.all(page); return [has(a.messages.words, ['one', 'two']) && a.contactsShown.length === 2 && a.sent.length >= 2 && a.keysShown === 1, a] }) },
    async cleo({ page }) { await step('cleo', 'after the key for one exchange has ended', async () => { const k = await D.keys(page).catch(() => []), m = await D.messages(page); await D.write(page, 'Fig three'); const n = await D.messages(page); return [m.words.length > 0 && has(n.words, ['Fig three']), { before: m, after: n.words, keys: k.length }] }) },
    async finn({ page }) { await step('finn', 'all that was kept, on a phone', async () => { const a = await D.all(page); return [has(a.messages.words, ['Sloe one', 'Sloe two']) && a.contactsShown.length === 2 && a.sent.length >= 2, a] }) },
    async gil({ page }) { await step('gil', 'all that was kept, and in Portuguese', async () => { const a = await D.all(page); await go(page, '/pt/keys/'); await page.waitForSelector('.my-key'); const pt = await page.locator('h1').innerText(); return [has(a.messages.words, ['Medlar one', 'Medlar two']) && a.contactsShown.length === 2 && a.sent.length >= 2, { ...a, pt }] }) },
    async dario({ page }) { await step('dario', 'the persona from its file', async () => { const a = await D.all(page); return [has(a.messages.words, ['Damson one']) && a.contactsShown.length === 2 && a.sent.length >= 2, a] }) },
}
const who = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(JSON.parse(readFileSync(path.join(HOME, 'born.json'), 'utf8')))
const each = async (list, f) => { if (readFileSync(path.join(HOME, 'version'), 'utf8').trim() !== 'live') return Promise.all(list.map(f)); for (const x of list) await f(x) }          // on the live site one after another, at the pace of a person
await each(who, async w => { const m = await meet(w); try { await WORK[w](m) } finally { await m.leave() } })
if (existsSync(path.join(HOME, 'log.jsonl'))) { const miss = readFileSync(path.join(HOME, 'log.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(l => l.missing && !/settings/.test(l.page ?? '')); for (const x of new Set(miss.map(l => `${l.version}: ${l.who} asked for ${l.missing}`))) console.log('missing', x) }
