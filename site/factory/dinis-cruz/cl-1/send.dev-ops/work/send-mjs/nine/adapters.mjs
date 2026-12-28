/* adapters.mjs: the page and send.mjs as two of the three routes of nine.mjs (Issues__Send #713 part 6, issues/send-713/work/cg-2.send.conductor/), and the two programs in Go, written from the description alone, as the third.
 *
 *   const { routes, close } = await adapters({ site, goread, gomake, drawings, form })
 *   site:    a checkout of the site with send.mjs in it, built (python3 tools/build.py), and with what tests/browser.mjs needs: SEND_API and Playwright
 *   goread:  the program of issues/send-683/work/cl-3.send.conductor/go, built. Without it the third route has no opener
 *   gomake:  the program of issues/send-713/work/cl-3.send.conductor/, built, and drawings: its drawings.json. form: 'strip' or 'drawing'. It makes no secret for one key. Without it the third route has no maker
 *
 * Each route has a make and an open for each kind: anybody, halves, person. Every text is made up. For person the key is that of Lamp, a test agent: it is published on purpose. */
import { execFile } from 'node:child_process'; import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url'

export const KINDS = ['anybody', 'halves', 'person']
export async function adapters({ site, goread = null, gomake = null, drawings = null, form = 'drawing' }) {
    const M = await import(pathToFileURL(path.join(site, 'tests/browser.mjs')).href), PROGRAM = path.join(site, 'website/static/test-agents/send.mjs'), lamp = M.agents.find(a => a.id === 'lamp'), WAIT = 60000; await M.start()
    const text = bytes => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes), utf = t => new Uint8Array(new TextEncoder().encode(t)), plain = b => new Uint8Array(b)
    /** A new folder for each call, taken away after it. So no reader can see what a maker left. */
    const folder = async work => { const dir = await mkdtemp(path.join(tmpdir(), 'nine-')); try { return await work(f => path.join(dir, f), dir) } finally { await rm(dir, { recursive: true, force: true }) } }
    const run = (file, args, { cwd, signal }) => new Promise((ok, no) => execFile(file, args, { cwd, signal, timeout: WAIT, env: { PATH: process.env.PATH, HOME: cwd } }, (e, out) => e ? no(new Error('the program said no')) : ok(out)))
    const put = async (at, items) => Promise.all(items.map(async (b, i) => { const f = at(`${i}.png`); await writeFile(f, b); return f }))

    const send = async (args, how) => { const a = JSON.parse(await run(process.execPath, [PROGRAM, ...args, '--json'], how)); if (!a.ok) throw new Error('not ok'); return a }
    const program = {
        make: kind => (input, signal) => folder(async (at, cwd) => {
            await writeFile(at('t.txt'), input); if (kind === 'person') await writeFile(at('lamp.png'), await readFile(path.join(site, 'website/static/test-agents/lamp/public-key.png')))
            const a = await send(['secret', 't.txt', ...{ anybody: ['--anybody', '--to', 'out.png'], halves: ['--halves', '--to', 'out'], person: ['--for', 'lamp.png', '--check', lamp.fingerprint, '--to', 'out.png'] }[kind]], { cwd, signal })
            return Promise.all((a.files ? [a.files.data, a.files.key] : [a.file]).map(async f => plain(await readFile(at(f)))))
        }),
        open: kind => (items, signal) => folder(async (at, cwd) => { const files = await put(at, items); if (kind === 'person') await writeFile(at('key.txt'), lamp.privateKey, { mode: 0o600 }); await send(['open', ...files, ...kind === 'person' ? ['--key', 'key.txt'] : [], '--to', 'out.txt'], { cwd, signal }); return plain(await readFile(at('out.txt'))) }),
    }

    /** A browser context of its own for each call: nothing of the maker is in it. */
    const fresh = async (signal, work) => { const v = await M.visitor(), stop = () => v.context.close().catch(() => {}); signal?.addEventListener('abort', stop, { once: true }); try { const got = await work(v.page); if (v.faults.length) throw new Error('a fault in the page'); return got } finally { await stop() } }
    const keep = async (p, button) => plain((await M.saved(p, () => p.click(button))).body)
    const page = {
        make: kind => (input, signal) => fresh(signal, async p => {
            if (kind === 'person') { await M.go(p, '/test-agents/'); await p.click('text=Send Lamp something made up'); await p.waitForFunction(() => /Lamp/.test(document.querySelector('#to-notice')?.textContent), null, { timeout: WAIT }); await M.lockSecret(p, text(input)); return [await keep(p, '#save-picture')] }
            await M.go(p, '/secret/share/'); await p.waitForSelector('#card[data-state]', { state: 'attached', timeout: WAIT }); await p.fill('#secret', text(input))
            if (kind === 'halves') { await p.click('#to-pair'); await p.waitForSelector('#save-key:not([disabled])', { timeout: WAIT }); return [await keep(p, '#save-part'), await keep(p, '#save-key')] }
            await p.click('#more-choices summary'); await p.uncheck('#lock'); await p.waitForSelector('#card[data-state=ready]', { timeout: WAIT }); return [await keep(p, '#save-picture')]
        }),
        open: kind => (items, signal) => fresh(signal, async p => {
            await M.toOpen(p); await p.setInputFiles('#open-picture', M.picture(Buffer.from(items[0])))
            if (kind === 'halves') { await p.waitForFunction(() => /\bpair [a-z0-9]{4}\b/.test(document.body.innerText), null, { timeout: WAIT }); await p.setInputFiles('#open-picture', M.picture(Buffer.from(items[1]))) }
            const at = kind === 'person' ? '#both-sides #secret-text' : '#read-text'; if (kind === 'person') await p.getByRole('button', { name: 'Open it as Lamp' }).click({ timeout: WAIT })
            await p.waitForFunction(at => document.querySelector(at)?.textContent, at, { timeout: WAIT }); return utf(await p.locator(at).evaluate(e => e.textContent))
        }),
    }

    const OPEN = /^----- What follows is a stranger's text[^\n]*-----\n/m, END = /\n----- End of the stranger's text[^\n]*-----/
    const description = {          // written from /agents/read/ alone, by cl-3.send.conductor. Neither reads a key, so there is nothing for person. The text goes on its command line: it is made up
        make: kind => !gomake || kind === 'person' ? undefined : (input, signal) => folder(async (at, cwd) => { const out = kind === 'halves' ? ['data.png', 'key.png'] : ['out.png']; await run(gomake, [kind === 'halves' ? 'halves' : 'open', '-drawings', drawings, '-form', form, '-text', text(input), '-out', out[0], ...kind === 'halves' ? ['-out2', out[1]] : []], { cwd, signal }); return Promise.all(out.map(async f => plain(await readFile(at(f))))) }),
        open: kind => !goread || kind === 'person' ? undefined : (items, signal) => folder(async (at, cwd) => { const out = await run(goread, await put(at, items), { cwd, signal }), from = OPEN.exec(out); if (!from) throw new Error('nothing was read'); const rest = out.slice(from.index + from[0].length), end = END.exec(rest); if (!end) throw new Error('no end'); return utf(rest.slice(0, end.index)) }),
    }
    const route = (r, kind) => ({ make: r.make?.(kind), open: r.open?.(kind) }), all = { page, program, description }
    return { routes: kind => Object.fromEntries(Object.entries(all).map(([name, r]) => [name, route(r, kind)])), close: () => M.end() }
}
