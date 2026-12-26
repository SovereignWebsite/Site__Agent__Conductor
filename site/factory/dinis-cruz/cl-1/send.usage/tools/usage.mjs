#!/usr/bin/env node
/* usage.mjs: what is used, and the daily limit of free transfers.
 *
 *   NODE_USE_ENV_PROXY=1 node usage.mjs read    --live      totals of the access keys: how many, their states, their uses. Never a name
 *   NODE_USE_ENV_PROXY=1 node usage.mjs metrics --live      the numbers in the metrics of the service
 *   NODE_USE_ENV_PROXY=1 node usage.mjs raise   --live      the one daily write: the limit of the free-transfer key becomes its count so far plus the number in daily.json
 *   --admin http://127.0.0.1:PORT in place of --live is for a try on this machine, and --daily FILE for its own number.
 *
 * raise does nothing without a number and the event of Dinis's words in daily.json. It never sets 0, which the service reads as no limit; it writes at most once a day (UTC);
 * it reads back, and puts the old limit back when the answer is not what it should be. The key is found by the label in its metadata. */
import path from 'node:path'
import { readFile } from 'node:fs/promises'
import { service, note, notes, stop, main } from './service.mjs'

const arg = name => { const i = process.argv.indexOf('--' + name); return i < 0 ? undefined : process.argv[i + 1] }, LABEL = 'free-transfers', MOST = 1000
await main(async () => {
    const what = process.argv[2], live = process.argv.includes('--live'), on = service(arg('admin') ?? 'https://admin.send.sgraph.ai', live)
    const list = async () => { const { tokens } = await on.call('GET', '/tokens/list-details'); return Array.isArray(tokens) ? tokens : stop('the list has another form than we know') }
    const free = all => { const f = all.filter(t => t.metadata?.label === LABEL); return f.length === 1 ? f[0] : stop(`${f.length} keys have the label ${LABEL}, and there has to be one`) }
    if (what === 'read') {
        const all = await list(), sum = (a, f) => a.reduce((n, t) => n + (Number(t[f]) || 0), 0), by = {}
        for (const t of all) { const s = ['active', 'exhausted', 'revoked'].includes(t.status) ? t.status : 'other'; by[s] = (by[s] ?? 0) + 1 }
        const active = all.filter(t => t.status === 'active'), limited = active.filter(t => t.usage_limit > 0)
        console.log(JSON.stringify({ at: new Date().toISOString(), keys: all.length, by_state: by, uses_so_far: sum(all, 'usage_count'), active_without_a_limit: active.length - limited.length,
            uses_left_with_a_limit: sum(limited, 'usage_limit') - sum(limited, 'usage_count'), close_to_the_limit: limited.filter(t => t.usage_count >= .8 * t.usage_limit).length }, null, 1))
    } else if (what === 'metrics') {
        const numbers = (x, at = '') => typeof x === 'number' ? [`${at}: ${x}`] : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => numbers(v, at ? `${at}.${/^\w{1,40}$/.test(k) ? k : '(a name)'}` : k)) : []
        const lines = numbers(await on.call('GET', '/metrics/snapshot')); console.log(lines.slice(0, 200).join('\n') || 'no numbers in the answer')
    } else if (what === 'raise') {
        const { daily, basis } = JSON.parse(await readFile(arg('daily') ?? path.join(import.meta.dirname, '..', 'daily.json'), 'utf8')), today = new Date().toISOString().slice(0, 10)
        if (!Number.isInteger(daily) || daily < 1 || daily > MOST || !basis) stop('there is no number from Dinis yet, with the event of his words')
        if (on.live && (await notes()).some(n => n.write === 'raise' && n.at.startsWith(today))) stop('there was a raise today already')
        const t = free(await list()), count = t.usage_count, old = t.usage_limit, to = count + daily
        if (!Number.isInteger(count) || count < 0 || !Number.isInteger(old) || old < 1) stop('the key has no whole count, or no limit. Nothing was changed')
        if (t.status === 'revoked') stop('the key is revoked. Only Dinis brings it back')
        const line = { write: 'raise', key: 'the free-transfer key', old_limit: old, new_limit: to, count, basis }
        await note(on, { ...line, step: 'before' })
        const failed = await on.call('POST', `/tokens/update-limit/${t.token_name}`, { usage_limit: to }).then(() => null, e => e)
        const now = free(await list()), good = !failed && now.usage_limit === to && now.status !== 'revoked'
        await note(on, { ...line, step: 'after', read_back: now.usage_limit, state: now.status, good })
        if (!good) {
            if (now.usage_limit !== old) await on.call('POST', `/tokens/update-limit/${t.token_name}`, { usage_limit: old })
            const last = free(await list()).usage_limit; await note(on, { ...line, step: 'put back', read_back: last }); stop(`the limit was not what it should be. It is ${last} now, and it was ${old}. Tell Dinis and the conductor`)
        }
        console.log(`The free-transfer key: ${count} uses so far, limit ${old} to ${to}, which is ${daily} for today. Read back: right.`)
    } else stop('say read, metrics or raise')
})
