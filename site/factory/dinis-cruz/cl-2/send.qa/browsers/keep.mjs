/* keep.mjs: browsers that live on, for cl-2.send.qa (written by cl-1.send.qa). One process holds them open, so that a page stays open while Send is renewed.
 *   SITE=<a checkout of the site, for tools/> SEND_API=<a checkout of the API> HOME_OF=<a folder outside every repository> node keep.mjs anna edda ...
 * Every browser is at https://send.sgit.ai, so what it keeps stays where a person's would. What it gets there is in HOME_OF/version:
 *   live            the live site, by the network
 *   <folder>        that www/, as it is published, in the place of the live site
 * The browsers themselves have no network (a dead proxy). The live site is fetched by Node, in route().
 * Nothing else leaves this machine: our server is the made-up one of the API's tests, the lane of Messages is a list on this disk, with a made-up reader, and every other
 * address is refused. HOME_OF/log.jsonl says what each page asked for and did not get. Another program works with a browser by its port: people.mjs. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import { PEOPLE } from './people.mjs'
const SITE = process.env.SITE, HOME = process.env.HOME_OF, API = process.env.SEND_API
const { chromium } = createRequire(import.meta.url)('playwright')
const { page: published } = await import(path.join(SITE, 'tools/serve.mjs')), { release } = JSON.parse(readFileSync(path.join(SITE, 'tools/api.json')))
const { startServer } = await import(path.join(API, 'releases', release, 'tests/server.mjs'))
const at = f => path.join(HOME, f), json = (f, or) => existsSync(at(f)) ? JSON.parse(readFileSync(at(f), 'utf8')) : or
mkdirSync(HOME, { recursive: true, mode: 0o700 }); if (!existsSync(at('version'))) writeFileSync(at('version'), 'live')
const version = () => readFileSync(at('version'), 'utf8').trim(), note = o => appendFileSync(at('log.jsonl'), JSON.stringify({ at: new Date().toISOString(), version: path.basename(path.dirname(version())), ...o }) + '\n')

// the made-up server: what was sent is there tomorrow
const TOKEN = 'made-up-access-key-of-the-qa-people', server = await startServer({ token: TOKEN }), pack = m => [...m].map(([k, v]) => [k, { ...v, payload: v.payload && Buffer.from(v.payload).toString('base64') }])
for (const [k, v] of json('transfers.json', [])) server.transfers.set(k, { ...v, payload: v.payload && Buffer.from(v.payload, 'base64') })
const keepServer = () => writeFileSync(at('transfers.json'), JSON.stringify(pack(server.transfers)))

// the made-up reader of Messages: its key files are made once, and the picture that sets Messages up
const { reader } = await import('./reader.mjs').then(m => m.reader(SITE, HOME))
const LINE = /^const READERS = \[.*\]$/m, whole = pem => `sha256:${createHash('sha256').update(Buffer.from(pem.replace(/-----[^-]+-----|\s/g, ''), 'base64')).digest('hex')}`
const named = code => { if (!LINE.test(code)) throw new Error('page.mjs names its readers in another way now'); return code.replace(LINE, () => `const READERS = ${JSON.stringify([{ name: reader.label, key: whole(reader.encrypt), signs: whole(reader.sign), lane: 'lryfuxhaazw6', answers: 'fiyd2udj', from: 0, agents: false }])}`) }
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' }

const asks = (agent, title) => ({ agent, title, context: ['It is made up.'], why: 'It is made up.', issues: [1] })
const MADE = { 'decisions.json': { v: 1, waiting: [asks('made.up-one', 'Made-up question one?'), asks('made.up-two', 'Made-up question two?')], review: [], done: [] }, 'agents.json': { v: 1, states: {}, accounts: [{ name: 'X', job: 'y', agents: [{ name: 'made.up-one', does: 'z' }] }], helpers: [] } }

async function route(r, who) {
    const q = r.request(), u = new URL(q.url())
    try {
        if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue()
        if (u.host === 'send.sgit.ai') {
            const v = version(), messages = u.pathname.endsWith('/assets/feedback/page.mjs')
            if (v === 'live') { if (q.method() !== 'GET') { note({ who, refused: q.method() + ' ' + u.pathname }); return r.abort() } const got = await r.fetch({ maxRetries: 2 }); if (got.status() >= 400) note({ who, missing: u.pathname, status: got.status() }); return messages && got.ok() ? r.fulfill({ contentType: 'text/javascript', body: named(await got.text()) }) : r.fulfill({ response: got }) }
            const p = await published(v, u.pathname, true); if (!p) { note({ who, missing: u.pathname, page: q.frame()?.url?.().slice(0, 120) }); return r.fulfill({ status: 404, contentType: 'text/html', body: readFileSync(path.join(v, '404.html')) }) }
            return r.fulfill({ contentType: p.type, headers: { 'access-control-allow-origin': '*' }, body: messages ? named(String(p.body)) : p.body })
        }
        if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors })
        if (u.host === 'send.sgraph.ai') {
            const got = await fetch(server.base + u.pathname + u.search, { method: q.method(), headers: Object.fromEntries(Object.entries(q.headers()).filter(([k]) => /^(content-type|x-sgraph)/.test(k))), body: ['GET', 'HEAD'].includes(q.method()) ? undefined : q.postDataBuffer() ?? undefined })
            const body = Buffer.from(await got.arrayBuffer()); keepServer(); return r.fulfill({ status: got.status, headers: { ...cors, 'content-type': got.headers.get('content-type') ?? 'application/json' }, body })
        }
        if (u.pathname.startsWith('/api/vault/append/write/lryfuxhaazw6')) { appendFileSync(at('lane.jsonl'), JSON.stringify({ at: new Date().toISOString(), who, size: q.postData().length }) + '\n'); return r.fulfill({ headers: cors, contentType: 'application/json', body: '{"ok":true}' }) }
        if (u.pathname.startsWith('/api/vault/append/write/')) return r.fulfill({ headers: cors, contentType: 'application/json', body: '{"ok":true}' })          // the counting: answered here, and sent nowhere
        // Admin reads what waits for an answer from another site of ours: here it is made up
        if (u.host === 'conductor.agents.sovereignweb.site' && MADE[path.basename(u.pathname)]) return r.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify(MADE[path.basename(u.pathname)]) })
        const real = at(`real/${u.host}${u.pathname}`); if (q.method() === 'GET' && !real.includes('..') && existsSync(real)) return r.fulfill({ headers: cors, contentType: 'application/json', body: readFileSync(real) })          // a copy of public data, put there before
        note({ who, refused: `${q.method()} ${u.host}${u.pathname.slice(0, 80)}` }); return r.abort()
    } catch (e) { note({ who, fault: String(e.message).split('\n')[0], url: u.pathname }); return r.abort().catch(() => {}) }
}
for (const who of process.argv.slice(2)) {
    const p = PEOPLE[who], folder = at('profiles/' + who), born = !existsSync(folder); mkdirSync(folder, { recursive: true })
    if (born) { const all = json('born.json', {}); all[who] = new Date().toISOString(); writeFileSync(at('born.json'), JSON.stringify(all, null, 1)) }
    const c = await chromium.launchPersistentContext(folder, { args: [`--remote-debugging-port=${p.port}`, '--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=<-loopback>'], locale: 'en-GB', timezoneId: 'Europe/London', viewport: { width: 1280, height: 900 }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'], ...p.browser })
    await c.route('**/*', r => route(r, who))
    c.on('dialog', d => d.accept().catch(() => {}))          // one of the two that hold a page answers, and it is this one
    const watch = page => { page.on('pageerror', e => note({ who, page: page.url().slice(0, 100), error: String(e).slice(0, 300) })); page.on('console', m => { if (m.type() === 'error') note({ who, page: page.url().slice(0, 100), console: m.text().slice(0, 300) }) }) }
    c.pages().forEach(watch); c.on('page', watch); console.log(`${who}: port ${p.port}, since ${json('born.json')[who]}`)
}
console.log('open')
