/* stage.mjs: one visit to https://send.sgit.ai on this machine, for a walk by hand before a release. Nothing leaves: the pages come from a www/, our server is the made-up one of the API's tests,
 * notes and lanes are answered here, everything else is refused and written down. human: the browser looks like a person's, so that the lines for people alone are there.
 *   const s = await stage({ www, phone: true, human: true, readers: [...] });  s.page, s.context, s.noted, s.lane, s.use(www), s.shot(name), s.end() */
import { readFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
const { chromium, devices } = createRequire(import.meta.url)('playwright'), SITE = process.env.SITE
const { page: published } = await import(path.join(SITE, 'tools/serve.mjs')), { release } = JSON.parse(readFileSync(path.join(SITE, 'tools/api.json')))
const { startServer } = await import(path.join(process.env.SEND_API, 'releases', release, 'tests/server.mjs'))
/** The browser has no network of its own: every answer comes from context.route below. */
export const NOWHERE = ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=<-loopback>']
export const TOKEN = 'made-up-access-key-of-the-qa-people', AT = 'https://send.sgit.ai', WAIT = 15000, SHOTS = path.join(process.env.HOME_OF, 'shots'); mkdirSync(SHOTS, { recursive: true, mode: 0o700 })
const LINE = /^const READERS = \[.*\]$/m, cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' }
export const whole = pem => `sha256:${createHash('sha256').update(Buffer.from(pem.replace(/-----[^-]+-----|\s/g, ''), 'base64')).digest('hex')}`
let server
export async function stage({ www, phone = false, human = true, readers, lang = 'en-GB', profile } = {}) {
    server ??= await startServer({ token: TOKEN }); let from = www, down = false
    const pixel = { ...devices['Pixel 7'], defaultBrowserType: undefined }, look = phone ? pixel : { viewport: { width: 1280, height: 900 } }
    if (human && !phone) look.userAgent = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'
    const how = { ...look, locale: lang, timezoneId: 'Europe/London', acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'], args: [...human ? ['--disable-blink-features=AutomationControlled'] : [], ...NOWHERE] }
    const browser = profile ? null : await chromium.launch({ args: how.args }), context = profile ? await chromium.launchPersistentContext(profile, how) : await browser.newContext(how), noted = [], lane = []
    context.setDefaultTimeout(WAIT)
    await context.route('**/*', async r => { const q = r.request(), u = new URL(q.url()); try {
        if (/^(data|blob):/.test(u.protocol)) return r.continue()
        if (down) return r.abort('internetdisconnected')
        if (u.host === 'send.sgit.ai') { const p = await published(from, u.pathname, true); if (!p) { noted.push(`missing ${u.pathname}`); return r.fulfill({ status: 404, contentType: 'text/html', body: readFileSync(path.join(from, '404.html')) }) }
            let body = p.body; if (readers && u.pathname.endsWith('/assets/feedback/page.mjs')) { body = String(body); if (!LINE.test(body)) throw new Error('page.mjs names its readers in another way now'); body = body.replace(LINE, () => `const READERS = ${JSON.stringify(readers)}`) }
            return r.fulfill({ contentType: p.type, headers: { 'access-control-allow-origin': '*' }, body }) }
        if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors })
        if (u.host === 'send.sgraph.ai') { const got = await fetch(server.base + u.pathname + u.search, { method: q.method(), headers: Object.fromEntries(Object.entries(q.headers()).filter(([k]) => /^(content-type|x-sgraph)/.test(k))), body: ['GET', 'HEAD'].includes(q.method()) ? undefined : q.postDataBuffer() ?? undefined }); if (got.status >= 400 && !u.pathname.endsWith('/access-key-check')) noted.push(`made-up server: ${got.status} for ${q.method()} ${u.pathname}`); return r.fulfill({ status: got.status, headers: { ...cors, 'content-type': got.headers.get('content-type') ?? 'application/json' }, body: Buffer.from(await got.arrayBuffer()) }) }
        const w = /^\/api\/vault\/append\/write\/([a-z0-9]+)/.exec(u.pathname); if (w) { lane.push({ to: w[1], size: q.postData()?.length }); return r.fulfill({ headers: cors, contentType: 'application/json', body: '{"ok":true}' }) }
        if (u.pathname.startsWith('/api/vault/')) { noted.push(`404 for ${u.pathname.slice(0, 60)}`); return r.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' }) }
        noted.push(`refused ${q.method()} ${u.host}${u.pathname.slice(0, 80)}`); return r.abort()
    } catch (e) { noted.push(`fault ${e.message.split('\n')[0]}`); return r.abort().catch(() => {}) } })
    const watch = p => { p.on('pageerror', e => noted.push(`ERROR ${String(e).slice(0, 200)}`)); p.on('console', m => m.type() === 'error' && noted.push(`console ${m.text().slice(0, 200)}`)) }; context.on('page', watch); context.pages().forEach(watch)
    const page = context.pages()[0] ?? await context.newPage()
    return { context, page, noted, lane, use: w => { from = w }, offline: x => { down = x }, go: (p, on = page) => on.goto(AT + p, { waitUntil: 'load' }), shot: (name, on = page, full = false) => on.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: full }), end: async () => { await context.close(); await browser?.close() } }
}
export const file = (name, body, type = 'image/png') => ({ name, mimeType: type, buffer: Buffer.isBuffer(body) ? body : Buffer.from(body) })
export const taken = async (page, press) => { const [d] = await Promise.all([page.waitForEvent('download'), press()]); return { name: d.suggestedFilename(), body: readFileSync(await d.path()) } }
export const check = (what, ok, more = '') => console.log(ok ? 'ok  ' : 'FAIL', what, more === '' ? '' : `| ${typeof more === 'string' ? more : JSON.stringify(more)}`)
/** A persona, kept in this browser, as a person makes it: on /login/ a person sees the one of the first visit, with "keep it". */
export async function persona(s) { const p = s.page; await s.go('/login/'); await p.waitForSelector('#sign-out:visible, #start:visible, #new-identity:visible, #keep-it:visible'); if (!await p.isVisible('#sign-out')) { await p.locator('#keep-it:visible, #start:visible, #new-identity:visible').first().click(); await p.waitForSelector('#sign-out') } }
/** What the console says of the 404 of the check of an access key is no fault. */
export const faults = s => s.noted.filter(x => /ERROR|refused|fault|missing/.test(x))
