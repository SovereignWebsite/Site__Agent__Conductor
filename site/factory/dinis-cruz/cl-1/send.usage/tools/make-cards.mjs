#!/usr/bin/env node
/* make-cards.mjs: the access keys of one batch, each as a locked picture, in a folder that is ready to go into a private vault.
 *
 *   NODE_USE_ENV_PROXY=1 node make-cards.mjs --live --yes EVENT --out FOLDER
 *   SEND_SITE=<checkout of SGit-AI__Website__Send>  SEND_API=<checkout of SGit-AI__Website__Send__API>
 *
 * EVENT is Dinis's yes for the batch, in yes.json: how many keys, how many uses, for how many days. service.mjs checks it, and makes nothing else.
 * The order: every picture is made, read back and opened first, and only then the keys are made on the service. So nothing that fails early leaves a key there.
 * No access key and no passphrase is printed, put in an address, or in an error. The folder holds both: it is deleted here as soon as it is in the vault.
 * For a try: --admin http://127.0.0.1:PORT in place of --live, with TRY_AREA, ADMIN_HEADER and ADMIN_VALUE. */
import http from 'node:http'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

import { service } from './service.mjs'

const stop = why => { console.error('STOP: ' + why); process.exit(1) }
const arg = (name, or) => { const i = process.argv.indexOf('--' + name); return i < 0 ? or : process.argv[i + 1] }
const live = process.argv.includes('--live'), event = arg('yes')
let on, batch; try { on = service(arg('admin') ?? 'https://admin.send.sgraph.ai', live); batch = await on.batch(event) } catch (e) { stop(e.ours ? e.message : 'the yes could not be read') }
const { count, uses, days } = batch, { here } = on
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
    await writeFile(path.join(out, 'README.md'), `# Access keys for SG/Send, as pictures\n\nTo give one away: send the picture, and tell the person its words another way, on a call or in person. They choose the picture at https://send.sgit.ai/send/ and type the words.\n\nThe words are in words/words.md. Do not forward that folder with the pictures.\n\nThe end date is for the picture. The access key itself works until its uses are gone, or until it is ended on the service.\n\nWho can open this vault: ${batch.holders.join(', ')}. Batch: ${event}.\n\n`
        + row(['Picture', 'For whom', 'Uses', 'Made', 'The picture opens until', 'Given to']) + row(Array(6).fill('---')) + cards.map(c => row([`[${c.file}](pictures/${c.file})`, c.name, uses, date, until.replace(/^.*until /, ''), ''])).join(''), { mode: 0o600 })
    await writeFile(path.join(out, 'words', 'words.md'), '# The words for each picture\n\nKeep this apart from the pictures.\n\n' + row(['Picture', 'Words']) + row(['---', '---']) + cards.map(c => row([c.file, c.words])).join(''), { mode: 0o600 })
    step = 'making the keys on the service'
    await on.make(event, cards.map(c => c.key))
    console.log(`${count} keys with ${uses} uses each: made, and found on the service. ${count} pictures read back and opened. ${here ? 'A TRY: the server was on this machine.' : 'LIVE.'}`)
} catch (e) { console.error(`STOP while ${step}: ${step === 'making the keys on the service' ? e.ours ? e.message : 'a step failed. See writes.jsonl' : 'no key was made on the service'}`); process.exitCode = 1 } finally { await browser.close(); local.closeAllConnections(); local.close() }
