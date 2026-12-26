/* service.mjs: the only way from this area to the admin service of SG/Send. Every call that is not in ALLOW is refused here, whatever the control key could open.
 * The name of an access key IS the key. So it is never printed, logged, or put in an error. In a request it is only where the service asks for it: in the body of create,
 * in the answer of list-details, and in the path of update-limit, because the service has no other way to change a limit. */
import path from 'node:path'
import { appendFile, readFile } from 'node:fs/promises'

const ALLOW = [/^GET \/tokens\/list-details$/, /^GET \/metrics\/(snapshot|cache-status|health)$/, /^POST \/tokens\/create$/, /^POST \/tokens\/update-limit\/[\w-]{1,200}$/]
export const LOG = path.join(import.meta.dirname, '..', 'writes.jsonl')
export const stop = why => { throw Object.assign(new Error(why), { ours: true }) }
/** Only our own words come out. Anything else could hold a key. */
export const main = async work => { try { await work() } catch (e) { console.error('STOP: ' + (e.ours ? e.message : 'something failed that this program did not expect. Its text is not shown, because it could hold a key')); process.exitCode = 1 } }

/** The service at an address. On another machine than this one: only admin.send.sgraph.ai, and only with live. */
export function service(address, live) {
    const at = new URL(address), here = ['127.0.0.1', 'localhost'].includes(at.hostname)
    if (here === live) stop(here ? '--live is not for a server on this machine' : 'this is not a server on this machine: --live is needed')
    if (!here && at.origin !== 'https://admin.send.sgraph.ai') stop('this is not the admin service of SG/Send')
    if (live && process.env.NODE_USE_ENV_PROXY !== '1') stop('set NODE_USE_ENV_PROXY=1, so that the call goes through the network that adds the control key')
    const made = here && process.env.ADMIN_HEADER ? { [process.env.ADMIN_HEADER]: process.env.ADMIN_VALUE } : {}
    return { here, live, async call(method, where, body) {
        if (!ALLOW.some(a => a.test(`${method} ${where}`))) stop('this call is not on the list of allowed calls')
        const shown = `${method} ${where.replace(/(update-limit\/).*/, '$1(a key)')}`
        const r = await fetch(new URL(where, at), { method, redirect: 'error', headers: { 'content-type': 'application/json', ...made }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(60000) }).catch(() => null)
        if (!r?.ok) stop(`the service answered ${r?.status ?? 'nothing'} to ${shown}`)
        return r.json().catch(() => stop(`the answer to ${shown} is not JSON`))
    } }
}
/** One line for each step of a write on the real service, and never a name. */
export const note = (on, line) => on.live ? appendFile(LOG, JSON.stringify({ at: new Date().toISOString(), ...line }) + '\n') : undefined
export const notes = async () => (await readFile(LOG, 'utf8').catch(() => '')).split('\n').filter(Boolean).map(l => JSON.parse(l))
