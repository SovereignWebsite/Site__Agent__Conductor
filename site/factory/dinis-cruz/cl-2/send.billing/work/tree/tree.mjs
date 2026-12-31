/* tree.mjs: what a whole job costs, made of steps (Dinis Cruz, 31 December 2026). By cl-1.send.billing, kept by cl-2.send.billing. The same rule as in assets/usage/log.mjs of Send.
 *
 * A job is { id, name, price, steps }. A step is { id, name, price }, or a job of its own. All prices are in tenths of a penny.
 *   - Each step is charged when it is done, once, however often somebody goes back.
 *   - When the job is finished, the rest is charged: its price, less what its steps have cost. So a finished job costs its price, and never more.
 *   - A job that is not finished costs only the steps that were done.
 *   - A job that fails because of us costs nothing: its steps are given back.
 *   - A job with charge: 'whole' costs nothing until it is finished, and then all of it. So whoever stops half way pays nothing.
 * A tree can be as deep as one likes: jobs of jobs of jobs. */
export const isJob = x => Array.isArray(x.steps)
/** What is wrong with a tree: an empty list when it is right. The steps together may not cost more than the job, or finishing would cost less than nothing. */
export function wrong(x, seen = new Set()) {
    const out = []; if (!x.id || seen.has(x.id)) out.push(`${x.id || '(no id)'}: an id is missing, or there twice`); seen.add(x.id)
    if (!Number.isInteger(x.price) || x.price < 0) out.push(`${x.id}: a price is a whole number of tenths of a penny`)
    if (!isJob(x)) return out
    if (!x.steps.length) out.push(`${x.id}: a job has steps`); const sum = x.steps.reduce((a, s) => a + s.price, 0); if (sum > x.price) out.push(`${x.id}: its steps cost ${sum}, more than the job, ${x.price}`)
    return [...out, ...x.steps.flatMap(s => wrong(s, seen))]
}
/** One run of a job. Each call gives what is charged now, in tenths of a penny: 0 when there is nothing new, less than 0 when something is given back. */
export function run(job) {
    const inner = new Map(job.steps.filter(isJob).map(s => [s.id, run(s)])), done = new Set(); let paid = 0, over = false
    const whole = job.charge === 'whole', take = n => { paid += n; return n }, holds = id => job.steps.find(s => s.id === id) ?? job.steps.find(s => isJob(s) && inner.get(s.id).holds(id))
    const me = {
        holds: id => !!holds(id), get paid() { return paid }, get over() { return over }, get missing() { return job.steps.filter(s => !done.has(s.id)).map(s => s.id) },
        /** A step is done. A step that is a job of its own is finished by this. */
        step(id) {
            const s = holds(id); if (!s || over || done.has(id)) return 0
            if (s.id !== id) { const n = inner.get(s.id).step(id); return whole ? 0 : take(n) }
            done.add(id); const n = isJob(s) ? inner.get(id).finish(true) : s.price; return whole ? 0 : take(n)
        },
        /** It worked: what is left of the price. Not before every step is done, unless known says that the job above knows it. */
        finish(known = false) { if (over || !known && me.missing.length) return 0; over = true; return take(job.price - paid) },
        /** Somebody stopped. Nothing more is charged, and the steps stay. */
        stop() { over = true; return 0 },
        /** It failed because of us. */
        failed() { if (over) return 0; over = true; return take(-paid) }
    }
    return me
}
