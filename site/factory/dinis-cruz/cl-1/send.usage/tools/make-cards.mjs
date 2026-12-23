#!/usr/bin/env node
/* make-cards.mjs: N access keys for SG/Send, each as a locked picture, in a folder that is ready to go into a private vault.
 *
 *   node make-cards.mjs --count 10 --uses 20 --days 30 --admin http://127.0.0.1:PORT --out FOLDER
 *   SEND_SITE=<checkout of SGit-AI__Website__Send>  SEND_API=<checkout of SGit-AI__Website__Send__API>
 *
 * An admin address that is not on this machine is refused without --live. --live needs Dinis's yes in the session, for that count and those uses.
 * The order: every picture is made, read back and opened first, and only then the keys are made on the service. So nothing that fails early leaves a key there.
 * No access key and no passphrase is printed, put in an address, or in an error. The control key comes from the network of the session, and is not known here.
 * On the real service run it with NODE_USE_ENV_PROXY=1, so that the call goes through the network that adds the control key.
 * For a server on this machine only, ADMIN_HEADER and ADMIN_VALUE give its made-up control key. */
import http from 'node:http'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const stop = why => { console.error('STOP: ' + why); process.exit(1) }
const arg = (name, or) => { const i = process.argv.indexOf('--' + name); return i < 0 ? or : process.argv[i + 1] }
const whole = (name, or, most) => { const n = Number(arg(name, or)); return Number.isInteger(n) && n >= 1 && n <= most ? n : stop(`--${name} is a whole number from 1 to ${most}`) }
const count = whole('count', 10, 50), uses = whole('uses', 20, 100), days = whole('days', 30, 30)          // uses 0 means no limit on the service, so it is refused
const admin = new URL(arg('admin') ?? stop('--admin is missing')), here = ['127.0.0.1', 'localhost'].includes(admin.hostname), live = process.argv.includes('--live')
if (here === live) stop(here ? '--live is not for a server on this machine' : 'this is not a server on this machine: --live is needed, and Dinis\'s yes')
const SERVER = 'https://send.sgraph.ai', out = path.resolve(arg('out') ?? stop('--out is missing'))
if (existsSync(out)) stop('the folder is there already')
try { execFileSync('git', ['-C', path.dirname(out), 'rev-parse', '--is-inside-work-tree'], { stdio: 'ignore' }); stop('the folder would be inside a Git repository') } catch { /* good: it is not */ }

const SITE = path.join(process.env.SEND_SITE ?? stop('SEND_SITE is missing'), 'www'), pin = JSON.parse(await readFile(path.join(SITE, '../tools/api.json'), 'utf8'))
const API = path.join(process.env.SEND_API ?? stop('SEND_API is missing'), 'releases', pin.release, 'send')
const { page: serve } = await import(path.join(SITE, '../tools/serve.mjs')), secret = await import(path.join(API, 'send-secret.js')), { randomWords } = await import(path.join(API, 'send-friendly.js'))
const { TEMPLATE, pack, unpack, toCard } = await import(path.join(SITE, 'assets/secret/access-card.mjs')), { untilLine, whatIs } = await import(path.join(SITE, 'assets/secret/carry.mjs'))

/** One of n, all equally likely. */
const pick = n => { const top = 2 ** 32 - 2 ** 32 % n; for (;;) { const x = randomBytes(4).readUInt32BE(); if (x < top) return x % n } }
const LETTERS = 'abcdefghijkmnpqrstuvwxyz23456789', newKey = () => 'free-' + Array.from({ length: 32 }, () => LETTERS[pick(LETTERS.length)]).join('')

async function call(method, where, body) {
    const r = await fetch(new URL(where, admin), { method, redirect: 'error', headers: { 'content-type': 'application/json', ...(here && process.env.ADMIN_HEADER ? { [process.env.ADMIN_HEADER]: process.env.ADMIN_VALUE } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(60000) }).catch(() => null)
    if (!r?.ok) throw new Error(`the service answered ${r?.status ?? 'nothing'} to ${method} ${where}`)          // no body: it can hold a key
    return r.json()
}

const made = new Date(), endsAt = new Date(made.getTime() + days * 86400e3), until = untilLine(endsAt), pad = n => String(n).padStart(2, '0')
const cards = Array.from({ length: count }, (_, i) => ({ number: i + 1, name: `guest ${pad(i + 1)}`, file: `guest-${pad(i + 1)}.png`, key: newKey(), words: randomWords(6).join(' ') }))

const { chromium } = await import('playwright').catch(() => import(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright/index.mjs')))
const local = http.createServer(async (q, r) => { const p = await serve(SITE, q.url); r.writeHead(p ? 200 : 404, { 'content-type': p?.type ?? 'text/plain' }); r.end(p?.body) })
await new Promise(ok => local.listen(0, '127.0.0.1', ok))
const browser = await chromium.launch(), context = await browser.newContext(), origin = `http://127.0.0.1:${local.address().port}`
await context.route(u => u.origin !== origin, async r => {          // the browser talks to this machine and to nothing else: the pinned release of the API comes from its checkout
    const u = new URL(r.request().url()), f = path.join(API, '..', u.pathname.replace(`/${pin.release}/`, ''))
    return u.origin === pin.host && f.startsWith(path.join(API, '..') + path.sep) && existsSync(f) ? r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: await readFile(f) }) : r.abort()
})
let step = 'making the pictures'
try {
    const page = await context.newPage(); await page.goto(origin + '/404.html')
    for (const c of cards) {
        const sealed = await secret.seal({ text: pack({ server: SERVER, key: c.key }), template: TEMPLATE, endsAt, opens: 'passphrase', passphrase: c.words })
        const back = await page.evaluate(async ([bytes, name, until]) => {
            const [{ drawAccess }, { toPng }, { inPicture }] = await Promise.all([import('/assets/secret/access-card.mjs'), import('/assets/secret/drawn/png.mjs'), import('/assets/app/picture.js')]), canvas = document.createElement('canvas')
            drawAccess(canvas, { bytes: Uint8Array.from(bytes), name, line: '', opens: 'passphrase', until })
            const file = new File([await toPng(canvas)], 'x.png', { type: 'image/png' }), read = await inPicture(file); let s = ''
            for (const x of new Uint8Array(await file.arrayBuffer())) s += String.fromCharCode(x)
            return { png: btoa(s), bytes: [...read.bytes] }
        }, [[...toCard(sealed)], c.name, until])
        const opened = unpack(await secret.open(whatIs(Uint8Array.from(back.bytes)).sealed, { passphrase: c.words }))
        if (opened.key !== c.key || opened.server !== SERVER) throw new Error('a picture does not open to its key')
        c.png = Buffer.from(back.png, 'base64')
    }
    // Written before the service knows the keys, so that a key that exists there is never lost here.
    step = 'writing the folder'
    await mkdir(path.join(out, 'pictures'), { recursive: true, mode: 0o700 }); await mkdir(path.join(out, 'words'), { mode: 0o700 }); await chmod(out, 0o700)
    const date = made.toISOString().slice(0, 10), row = cells => `| ${cells.join(' | ')} |\n`
    for (const c of cards) await writeFile(path.join(out, 'pictures', c.file), c.png, { mode: 0o600 })
    await writeFile(path.join(out, 'README.md'), `# Access keys for SG/Send, as pictures\n\nTo give one away: send the picture, and tell the person its words another way, on a call or in person. They choose the picture at https://send.sgit.ai/send/ and type the words.\n\nThe words are in words/words.md. Do not forward that folder with the pictures.\n\nThe end date is for the picture. The access key itself works until its uses are gone, or until it is ended on the service.\n\n`
        + row(['Picture', 'For whom', 'Uses', 'Made', 'The picture opens until', 'Given to']) + row(Array(6).fill('---')) + cards.map(c => row([`[${c.file}](pictures/${c.file})`, c.name, uses, date, until.replace(/^.*until /, ''), ''])).join(''), { mode: 0o600 })
    await writeFile(path.join(out, 'words', 'words.md'), '# The words for each picture\n\nKeep this apart from the pictures.\n\n' + row(['Picture', 'Words']) + row(['---', '---']) + cards.map(c => row([c.file, c.words])).join(''), { mode: 0o600 })
    step = 'making the keys on the service'
    let done = 0
    try { for (const c of cards) { await call('POST', '/tokens/create', { token_name: c.key, usage_limit: uses, created_by: 'cl-1-send-usage', metadata: { batch: date, number: c.number } }); done++ } }
    catch (e) { throw new Error(`${e.message}. Made on the service for certain: ${done} of ${count}. The folder is kept, and number ${done + 1} has to be checked`) }
    step = 'checking the keys on the service'
    const list = new Map((await call('GET', '/tokens/list-details')).tokens.map(t => [t.token_name, t]))
    const good = cards.filter(c => { const t = list.get(c.key); return t?.status === 'active' && t.usage_limit === uses && t.usage_count === 0 }).length
    if (good !== count) throw new Error(`only ${good} of ${count} are there as they should be`)
    console.log(`${count} keys with ${uses} uses each: made, and found on the service. ${count} pictures read back and opened. ${here ? 'A TRY: the server was on this machine.' : 'LIVE.'}`)
} catch (e) { console.error(`STOP while ${step}: ${step === 'making the pictures' ? 'no key was made on the service' : e.message}`); process.exitCode = 1 } finally { await browser.close(); local.closeAllConnections(); local.close() }
