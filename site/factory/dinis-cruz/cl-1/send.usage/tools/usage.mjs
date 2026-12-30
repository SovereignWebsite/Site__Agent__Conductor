#!/usr/bin/env node
/* usage.mjs: what is used, the daily limit of free transfers, and the end of a key. All limits are in service.mjs, and Dinis's yes is in yes.json.
 *
 *   NODE_USE_ENV_PROXY=1 node usage.mjs read    --live                        totals of the access keys. Never a name
 *   NODE_USE_ENV_PROXY=1 node usage.mjs metrics --live                        the numbers in the metrics of the service
 *   NODE_USE_ENV_PROXY=1 node usage.mjs raise   --live                        the daily raise
 *   NODE_USE_ENV_PROXY=1 node usage.mjs end     --live --batch EVENT --yes EVENT      ends keys of a batch. When its days are over: --yes is the event of the batch itself
 *   NODE_USE_ENV_PROXY=1 node usage.mjs late    --live                        batches whose days are over, and that have to be ended now
 *   In place of --live, for a try: --admin http://127.0.0.1:PORT, with TRY_AREA. */
import { service, stop, main } from './service.mjs'

const arg = name => { const i = process.argv.indexOf('--' + name); return i < 0 ? undefined : process.argv[i + 1] }
await main(async () => {
    const on = service(arg('admin') ?? 'https://admin.send.sgraph.ai', process.argv.includes('--live')), what = process.argv[2]
    if (what === 'read') console.log(JSON.stringify(await on.read(), null, 1))
    else if (what === 'metrics') console.log((await on.metrics()).join('\n') || 'no numbers in the answer')
    else if (what === 'raise') { const r = await on.raise(); console.log(`The free-transfer key: ${r.count} uses so far, limit ${r.old} to ${r.to}, which is ${r.number} for today. Read back: right.`) }
    else if (what === 'end') console.log(`Ended, and read back: guest ${(await on.end(arg('yes'), arg('batch') ?? stop('--batch is missing'))).join(', ')}.`)
    else if (what === 'late') console.log((await on.late()).map(b => `Over, end it now: ${b}`).join('\n') || 'no batch is overdue')
    else stop('say read, metrics, raise, late or end')
})
