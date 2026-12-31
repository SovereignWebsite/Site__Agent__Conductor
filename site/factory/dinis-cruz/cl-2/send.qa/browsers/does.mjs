/* does.mjs: what the people do, as presses of a person. Each function begins with a visit and ends with a look at what stands on the page. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { go, WAIT } from './people.mjs'
const HOME = process.env.HOME_OF
/** A persona, kept in this browser. Gives its name. */
export async function persona(page, at = '/login/') { await go(page, at); await page.waitForSelector('#sign-out, #start, #new-identity', { timeout: WAIT }); if (!await page.isVisible('#sign-out')) { await page.locator('#start, #new-identity').first().click(); await page.waitForSelector('#sign-out', { timeout: WAIT }) } return page.innerText('#mine') }
/** Sets Messages up with the made-up picture. */
export async function setUp(page) {
    await go(page, '/secret/'); await page.locator('input[type=file]').first().setInputFiles({ name: 'setup.png', mimeType: 'image/png', buffer: readFileSync(path.join(HOME, 'setup.png')) })
    await page.click('#to-feedback', { timeout: WAIT }); await page.waitForURL('**/feedback/**', { timeout: WAIT }); await page.waitForSelector('#fb-yes, #fb-text', { timeout: WAIT }); if (await page.isVisible('#fb-yes')) await page.click('#fb-yes'); await page.waitForSelector('#fb-text', { timeout: WAIT })
}
/** A message in the whole window. */
export async function write(page, words) { if (!/\/feedback\//.test(page.url())) await go(page, '/feedback/'); await page.waitForSelector('#fb-text', { timeout: WAIT }); await page.fill('#fb-text', words); await page.click('#fb-send'); await page.waitForFunction(w => [...document.querySelectorAll('[data-state=server]')].some(e => e.textContent.includes(w)), words, { timeout: WAIT }) }
/** What Messages shows: the words, and what it says when it shows none. */
export async function messages(page) { await go(page, '/feedback/'); await page.waitForSelector('#fb-text', { timeout: WAIT }); await page.waitForTimeout(500); return { words: await page.locator('.fb-words').allInnerTexts(), says: await page.locator('.fb-empty').allInnerTexts(), draft: await page.inputValue('#fb-text') } }
/** The keys of the persona of this tab, as the store has them: the newest first. */
export const keys = page => page.evaluate(async () => (await (await import('/assets/app/keystore.js')).myKeys.list()).map(k => ({ fingerprint: k.fingerprint, until: k.until ?? null, created: k.created })))
export const contacts = page => page.evaluate(async () => (await (await import('/assets/app/keystore.js')).contacts.list()).map(c => c.name))
export async function contact(page, publicText, name) { await go(page, '/contacts/'); await page.waitForSelector('#people > *', { timeout: WAIT }); if (!await page.isVisible('#key-text')) await page.click('#by-text summary'); await page.fill('#key-text', publicText); await page.waitForSelector('#new-name', { state: 'visible', timeout: WAIT }); await page.fill('#new-name', name); await page.click('#keep'); await page.waitForSelector('#saved-all', { timeout: WAIT }) }
/** A file on /send/, with the free key or one's own. */
export async function sendFile(page, name, body) { await go(page, '/send/'); await page.waitForFunction(() => document.querySelector('#vault-pick')?.options.length > 0, null, { timeout: WAIT }); await page.setInputFiles('#file', { name, mimeType: 'text/plain', buffer: Buffer.from(body) }); await page.click('#go'); await page.waitForSelector('#sent-note', { timeout: WAIT }) }
export async function sent(page) { await go(page, '/sent/'); await page.waitForTimeout(1200); return page.locator('#sent li h3').allInnerTexts() }
/** What is there today, on every page that keeps something. */
export async function all(page) { const m = await messages(page), k = await keys(page), c = await contacts(page); await go(page, '/contacts/'); await page.waitForSelector('#people > *', { timeout: WAIT }); const shown = await page.locator('.person h3').allInnerTexts(), s = await sent(page); await go(page, '/keys/'); await page.waitForSelector('.my-key', { timeout: WAIT }); return { messages: m, keys: k.length, keysShown: await page.locator('.my-key').count(), contacts: c.sort(), contactsShown: shown.sort(), sent: s, version: await page.locator('[data-version]').first().getAttribute('data-version').catch(() => null) } }
/** The access key of the made-up server, as a person gives it on Settings: then /send/ sends through "our server", which here is a list on this disk. */
export async function accessKey(page) { await go(page, '/settings/'); await page.waitForSelector('#token', { state: 'attached', timeout: WAIT }); await page.waitForTimeout(500); if (!await page.isVisible('#token')) return 'there'; await page.fill('#token', 'made-up-access-key-of-the-qa-people'); await page.click('#settings-form button[type=submit]'); await page.waitForSelector('#access-now:not(.hidden)', { timeout: WAIT }) }
/** Another key comes into the persona, on Keys, from a backup that was made elsewhere: "Bring another key back from a backup". */
export async function anotherKey(page, stay = false) {
    const send = await import(path.join(process.env.SEND_API, 'releases/v0.1.3/send/send-api.js')), words = send.friendly.randomWords(8).join(' '), pair = await send.keys.makeKeyPair(), print = await send.keys.fingerprint(pair.publicKey), sealed = await send.keys.backupKey({ privateKey: pair.privateKey, passphrase: words })
    const file = ['A backup of a key for send.sgit.ai. It is encrypted with words that are not in this file.', '', `Key: ${print}`, `Made: ${new Date().toISOString().slice(0, 10)}`, '', 'To bring the key back: open https://send.sgit.ai/keys/ and choose "I have a backup of my key".', 'Then give it this file, and type the words.', '', sealed, ''].join('\n')
    if (!stay) await go(page, '/keys/'); await page.waitForSelector('#backup', { timeout: WAIT }); if (!await page.isVisible('#backup-file')) await page.click('#backup > summary')
    await page.setInputFiles('#backup-file', { name: 'backup.txt', mimeType: 'text/plain', buffer: Buffer.from(file) }); await page.fill('#backup-phrase', words); await page.click('#backup .ask button[type=submit]'); await page.waitForSelector(`.my-key[data-key="${print}"]`, { timeout: WAIT }); return print
}
/** The newest key becomes one for one exchange, which ends in so many milliseconds. In the store, as swap.js writes it: a persona of today asks no question, so there is no press for it. */
export const endsIn = (page, ms) => page.evaluate(async ms => { const { myKeys } = await import('/assets/app/keystore.js'), [k] = await myKeys.list(); await myKeys.put({ ...k, until: Date.now() + ms }); return k.fingerprint }, ms)
