/* service.mjs: the only way from this area to the admin service of SG/Send, and the place where every limit is kept. The programs beside it cannot get round it: they get
 * five pieces of work from here (read, metrics, raise, make, end), and never the call itself.
 *
 * - Dinis's yes is in yes.json, with the event of his words. A write that is not in it is refused.
 * - A write starts with a line in writes.jsonl that is committed and pushed. Only then the service is called. So a restart, or a new machine, knows what was done.
 * - The name of an access key IS the key. It is never printed, logged, or put in an error. In a request it is only where the service asks for it: in the body of create, in the
 *   answer of list-details, and in the path of update-limit and revoke, because the service has no other way to do these.
 * - A batch of keys ends when its days are over. To keep it longer needs a yes of its own, and as long as a batch is overdue no new one is made.
 * - A limit of 0 means no limit on the service, so it is never written. */
import path from 'node:path'
import { appendFile, readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const ALLOW = [/^GET \/tokens\/list-details$/, /^GET \/metrics\/(snapshot|cache-status|health)$/, /^POST \/tokens\/create$/, /^POST \/tokens\/(update-limit|revoke)\/[\w-]{1,200}$/]
const FREE = 'free-transfers', MOST = { daily: 1000, count: 10, uses: 20, days: 30 }, EVENT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const AGENT = 'cl-1.send.usage@dinis', SESSION = JSON.parse(await readFile(path.join(import.meta.dirname, '..', 'agent.json'), 'utf8')).session
const whole = (n, most) => Number.isInteger(n) && n >= 1 && n <= most, day = at => at.slice(0, 10)
export const stop = why => { throw Object.assign(new Error(why), { ours: true }) }
/** Only our own words come out. Anything else could hold a key. */
export const main = async work => { try { await work() } catch (e) { console.error('STOP: ' + (e.ours ? e.message : 'something failed that this program did not expect. Its text is not shown, because it could hold a key')); process.exitCode = 1 } }

/** The service at an address. On another machine than this one: only admin.send.sgraph.ai, and only with live. For a try on this machine TRY_AREA is a folder in a Git clone, with its own yes.json and writes.jsonl. */
export function service(address, live) {
    let at; try { at = new URL(address) } catch { stop('the address of the service is not right') }
    const here = ['127.0.0.1', 'localhost'].includes(at.hostname)
    if (here === live) stop(here ? '--live is not for a server on this machine' : 'this is not a server on this machine: --live is needed')
    if (!here && at.origin !== 'https://admin.send.sgraph.ai') stop('this is not the admin service of SG/Send')
    if (live && process.env.NODE_USE_ENV_PROXY !== '1') stop('set NODE_USE_ENV_PROXY=1, so that the call goes through the network that adds the control key')
    const made = here && process.env.ADMIN_HEADER ? { [process.env.ADMIN_HEADER]: process.env.ADMIN_VALUE } : {}, area = live ? path.join(import.meta.dirname, '..') : process.env.TRY_AREA

    async function call(method, where, body) {
        if (!ALLOW.some(a => a.test(`${method} ${where}`))) stop('this call is not on the list of allowed calls')
        const shown = `${method} ${where.replace(/((update-limit|revoke)\/).*/, '$1(a key)')}`
        const r = await fetch(new URL(where, at), { method, redirect: 'error', headers: { 'content-type': 'application/json', ...made }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(60000) }).catch(() => null)
        if (!r?.ok) stop(`the service answered ${r?.status ?? 'nothing'} to ${shown}`)
        return r.json().catch(() => stop(`the answer to ${shown} is not JSON`))
    }
    const list = async () => { const { tokens } = await call('GET', '/tokens/list-details'); return Array.isArray(tokens) ? tokens : stop('the list has another form than we know') }

    // ---------- the record, in Git ----------
    const git = (...a) => { try { return execFileSync('git', ['-C', area, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() } catch { stop(`git ${a[0]} did not work, so nothing more is written`) } }
    /** yes.json, now.md and writes.jsonl, and only when they are the same here and on origin/dev. */
    async function record() {
        if (!area) stop('a try that writes needs TRY_AREA')
        if (git('rev-parse', '--abbrev-ref', 'HEAD') !== 'dev') stop('this clone is not on dev')
        git('fetch', '-q', 'origin', 'dev')
        for (const f of ['yes.json', 'now.md', 'writes.jsonl']) if (git('status', '--porcelain', '--', f) || git('diff', '--name-only', 'origin/dev', 'HEAD', '--', f)) stop(`${f} is not the same here and on origin/dev. Commit, pull and push first`)
        const lines = (await readFile(path.join(area, 'writes.jsonl'), 'utf8').catch(() => '')).split('\n').filter(Boolean).map(l => JSON.parse(l))
        words = (await readFile(path.join(area, 'now.md'), 'utf8')).split('\n')
        return { yes: JSON.parse(await readFile(path.join(area, 'yes.json'), 'utf8')), lines }
    }
    /** One line, on origin/dev when this returns. */
    async function keep(line) {
        await appendFile(path.join(area, 'writes.jsonl'), JSON.stringify({ at: new Date().toISOString(), ...line }) + '\n')
        git('add', '--', 'writes.jsonl'); git('commit', '-q', '-m', `send.usage: a write on the service, ${line.write}, ${line.step}\n\nAgent: ${AGENT}\nClaude-Session: ${SESSION}`, '--', 'writes.jsonl')
        // Others push to this branch too. Then their work is merged in, and the push is tried again.
        for (let i = 1; ; i++) try { return void git('push', '-q', 'origin', 'dev') } catch (e) { if (i === 4) throw e; git('fetch', '-q', 'origin', 'dev'); git('merge', '-q', '--no-edit', '-m', `Merge dev into dev\n\nAgent: ${AGENT}\nClaude-Session: ${SESSION}`, 'FETCH_HEAD') }
    }
    /** The event of a yes. now.md has to have it, in a line of its own: Dinis said, event ID: "his words". */
    let words = []
    const said = event => !EVENT.test(event ?? '') ? stop('the yes has no event of Dinis\'s words') : words.some(l => l.includes(`Dinis said, event ${event}: "`)) ? event : stop('now.md does not have Dinis\'s words with this event')
    /** The day on which a batch ends: from the record, or later when Dinis said yes to keep it, by at most the days of one more batch. */
    const endOf = (made, yes) => {
        const first = Date.parse(made.until); if (Number.isNaN(first)) stop('the record of this batch has no end')
        const kept = (yes.keeps ?? []).filter(k => k.batch === made.batch).map(k => { const to = Date.parse(k.until); return said(k.event) === made.batch || Number.isNaN(to) || to > first + MOST.days * 86400e3 ? stop(`a yes to keep a batch needs an event of its own, and a day at most ${MOST.days} days later`) : to })
        return Math.max(first, ...kept)
    }
    const madeOnes = lines => lines.filter(l => l.write === 'make' && l.step === 'before')
    /** Batches that are over, with keys that are still open. */
    const overdue = (all, yes, lines) => madeOnes(lines).filter(m => Date.now() > endOf(m, yes) && batchOf(all, m.batch).some(t => t.status !== 'revoked')).map(m => m.batch)
    const batchOf = (all, event) => all.filter(t => t.metadata?.batch === event)

    // ---------- the work ----------
    return { here, live,
        /** Totals, and no name. */
        async read() {
            const all = await list(), sum = (a, f) => a.reduce((n, t) => n + (Number(t[f]) || 0), 0), by = {}
            for (const t of all) { const s = ['active', 'exhausted', 'revoked'].includes(t.status) ? t.status : 'other'; by[s] = (by[s] ?? 0) + 1 }
            const active = all.filter(t => t.status === 'active'), limited = active.filter(t => t.usage_limit > 0)
            return { at: new Date().toISOString(), keys: all.length, by_state: by, uses_so_far: sum(all, 'usage_count'), active_without_a_limit: active.length - limited.length,
                uses_left_with_a_limit: sum(limited, 'usage_limit') - sum(limited, 'usage_count'), close_to_the_limit: limited.filter(t => t.usage_count >= .8 * t.usage_limit).length }
        },
        /** The numbers in the metrics, with the path to each. */
        async metrics() {
            const numbers = (x, to = '') => typeof x === 'number' ? [`${to}: ${x}`] : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => { const w = /^\w{1,40}$/.test(k) ? k : '(a name)'; return numbers(v, to ? `${to}.${w}` : w) }) : []
            return numbers(await call('GET', '/metrics/snapshot')).slice(0, 200)
        },
        /** The daily raise: the limit of the one free-transfer key becomes its count so far plus Dinis's number. Once a day (UTC), read back, and put back when it is wrong. */
        async raise() {
            const { yes, lines } = await record(), number = yes.daily?.number, today = day(new Date().toISOString())
            if (!yes.daily) stop('there is no number from Dinis yet')
            if (!whole(number, MOST.daily)) stop(`the number is a whole number from 1 to ${MOST.daily}`)
            const basis = said(yes.daily.event)
            if (lines.some(l => l.write === 'raise' && day(l.at) === today)) stop('there was a raise today already')
            const free = async () => { const f = (await list()).filter(t => t.metadata?.label === FREE); return f.length === 1 ? f[0] : stop(`${f.length} keys have the label ${FREE}, and there has to be one`) }
            const t = await free(), count = t.usage_count, old = t.usage_limit, to = count + number
            if (!Number.isInteger(count) || count < 0 || !Number.isInteger(old) || old < 1) stop('the key has no whole count, or no limit. Nothing was changed')
            if (t.status === 'revoked') stop('the key is ended. Only Dinis brings it back')
            const line = { write: 'raise', key: 'the free-transfer key', old_limit: old, new_limit: to, count, basis }, set = usage_limit => call('POST', `/tokens/update-limit/${t.token_name}`, { usage_limit })
            await keep({ ...line, step: 'before' })
            const failed = await set(to).then(() => false, () => true), now = await free(), good = !failed && now.usage_limit === to && now.status !== 'revoked'
            if (!good) {
                if (now.usage_limit !== old) await set(old).catch(() => {})
                const last = (await free()).usage_limit; await keep({ ...line, step: 'put back', read_back: last }); stop(`the limit was not what it should be. It is ${last} now, and it was ${old}. Tell Dinis and the conductor`)
            }
            await keep({ ...line, step: 'after', read_back: now.usage_limit }); return { count, old, to, number }
        },
        /** What Dinis said yes to for a batch, checked, and not used before. */
        async batch(event) {
            const { yes, lines } = await record(), b = yes.batches.find(b => b.event === said(event)) ?? stop('there is no yes from Dinis for this batch')
            if (!whole(b.count, MOST.count) || !whole(b.uses, MOST.uses) || !whole(b.days, MOST.days)) stop(`a batch has at most ${MOST.count} keys, ${MOST.uses} uses each and ${MOST.days} days, and never 0`)
            if (!b.vault || !Array.isArray(b.holders) || !b.holders.length) stop('the yes does not say which vault, and who can open it')
            if (lines.some(l => l.write === 'make' && l.batch === event)) stop('this batch was made already, or it was started')
            const late = overdue(await list(), yes, lines); if (late.length) stop(`end this first, its days are over: batch ${late.join(', ')}`)
            return b
        },
        /** Makes the keys of a batch. keys: the names, in the order of their numbers. */
        async make(event, keys) {
            const b = await this.batch(event), until = new Date(Date.now() + b.days * 86400e3).toISOString(), line = { write: 'make', batch: event, keys: b.count, uses: b.uses, until, could_add: b.count * b.uses, basis: event }
            if (keys.length !== b.count || new Set(keys).size !== b.count || !keys.every(k => /^free-[a-z2-9]{32}$/.test(k))) stop('the keys are not what the yes says')
            await keep({ ...line, step: 'before' }); let done = 0
            try { for (const key of keys) { await call('POST', '/tokens/create', { token_name: key, usage_limit: b.uses, created_by: 'cl-1-send-usage', metadata: { batch: event, number: done + 1, until } }); done++ } }
            catch (e) { await keep({ ...line, step: 'stopped', made_for_certain: done }); stop(`${e.ours ? e.message : 'a call failed'}. Made for certain: ${done} of ${b.count}, and guest ${done + 1} has to be checked`) }
            const there = new Map((await list()).map(t => [t.token_name, t])), good = keys.filter(k => { const t = there.get(k); return t?.status === 'active' && t.usage_limit === b.uses && t.usage_count === 0 }).length
            await keep({ ...line, step: 'after', read_back: good }); if (good !== b.count) stop(`only ${good} of ${b.count} are there as they should be`)
            return b
        },
        /** The batches whose days are over, with keys that are still open. */
        async late() { const { yes, lines } = await record(); return overdue(await list(), yes, lines) },
        /** Ends keys of a batch, for good: all of them when its days are over, with no other yes; before that, on Dinis's yes for it. */
        async end(event, batch) {
            const { yes, lines } = await record(), mine = batchOf(await list(), batch), over = event === batch
            if (!mine.length) stop('there are no keys of this batch')
            const made = madeOnes(lines).find(l => l.batch === batch) ?? stop('this batch is not in the record')
            if (over && Date.now() <= endOf(made, yes)) stop('the days of this batch are not over')
            const e = over ? { numbers: 'all' } : yes.ends.find(e => e.event === said(event) && e.batch === batch) ?? stop('there is no yes from Dinis to end these keys')
            const which = mine.filter(t => t.status !== 'revoked' && (e.numbers === 'all' || (Array.isArray(e.numbers) && e.numbers.includes(t.metadata.number)))), numbers = which.map(t => t.metadata.number).sort((a, b) => a - b)
            if (!which.length) stop('none of these keys is still open')
            const line = { write: 'end', batch, guests: numbers, basis: event }; await keep({ ...line, step: 'before' })
            for (const t of which) await call('POST', `/tokens/revoke/${t.token_name}`).catch(() => {})
            const left = batchOf(await list(), batch).filter(t => numbers.includes(t.metadata.number) && t.status !== 'revoked').map(t => t.metadata.number)
            await keep({ ...line, step: 'after', still_open: left }); if (left.length) stop(`guest ${left.join(', ')} could not be ended. Tell Dinis and the conductor`)
            return numbers
        } }
}
