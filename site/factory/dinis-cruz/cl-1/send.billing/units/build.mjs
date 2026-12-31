/* build.mjs: checks catalogue.json and makes units.json (what a site reads), graph.json (what it means) and index.html (to look at it). node build.mjs, or node build.mjs --check */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { wrong, isJob } from '../work/tree/tree.mjs'
const at = f => new URL(f, import.meta.url), read = f => JSON.parse(readFileSync(at(f), 'utf8')), c = read('catalogue.json'), o = read('ontology.json'), t = read('taxonomy.json'), axes = t.axes, bad = []
const need = (ok, says) => { if (!ok) bad.push(says) }, word = /^[a-z0-9_.-]{1,24}$/, ids = new Set(), counted = w => typeof w === 'string' && (w === 'page view' || /^no: ./.test(w) || word.test(w) || /^\/count\/job-[a-z-]{1,24}\.htm$/.test(w))
const charge = j => j.charge ?? 'steps', every = (x, f, up = null, deep = 0) => { f(x, up, deep); (x.steps ?? []).forEach(s => every(s, f, x, deep + 1)) }
for (const j of c.jobs) {
    bad.push(...wrong(j)); need(j.area in axes.area, `${j.id}: no such area`); need(j.state in axes.state, `${j.id}: no such state`); need(j.proof?.what && j.proof.sure in axes.sure, `${j.id}: how do we know that it worked?`); need(j.count && j.count.begun && Object.values(j.count).every(w => word.test(w) || /^\/count\/job-[a-z-]{1,24}\.htm$/.test(w)) && (j.count.finished || j.count_note), `${j.id}: a word for the counting is at most 24 of a-z 0-9 _ . -, or the frame of a closed page; with no end, a note says why`)
    every(j, x => need(isJob(x) || counted(x.count), `${x.id}: under which name is it counted, or "no: " and why?`))          // one list for the bill and the count (cl-1.send.dev-ops)
    every(j, (x, up) => { need(!ids.has(x.id), `${x.id}: twice in the catalogue`); ids.add(x.id); need(x.name, `${x.id}: no name`); if (isJob(x)) need(charge(x) in axes.charge, `${x.id}: no such way to charge`); if (!up || x.value) need(x.value in c.values, `${x.id}: what does the person get?`) })
}
for (const u of c.around) { need(counted(u.count), `${u.id}: under which name is it counted, or "no: " and why?`); need(!ids.has(u.id), `${u.id}: twice`); ids.add(u.id); need(u.state in axes.state, `${u.id}: no such state`); need(Number.isInteger(u.price) && u.price >= 0, `${u.id}: no price`) }
for (const v of Object.keys(c.values)) { let used = false; c.jobs.forEach(j => every(j, x => { used ||= x.value === v })); need(used, `${v}: no job gives it`) }

/* what a site reads: only what is live or approved may be charged. The rest is there to be seen, with on: false */
const on = s => s === 'live' || s === 'approved', slim = x => ({ id: x.id, name: x.name, price: x.price, ...typeof x.count === 'string' && { count: x.count }, ...isJob(x) && { charge: charge(x), rest: x.price - x.steps.reduce((a, s) => a + s.price, 0), steps: x.steps.map(slim) } })
const units = { schema: 'billing.units/1', version: c.version, site: c.site, currency: c.currency, prices_in: 'tenths of a penny', start: c.start, jobs: c.jobs.map(j => ({ ...slim(j), on: on(j.state), state: j.state, area: j.area, value: c.values[j.value], page: j.page, ...j.closed && { closed: true }, ...'live' in j && { today: j.live }, ...j.price_by && { price_by: j.price_by }, proof: j.proof, count: j.count, ...j.count_note && { count_note: j.count_note } })), around: c.around.map(u => ({ id: u.id, name: u.name, price: u.price, count: u.count, on: on(u.state), state: u.state, ...'live' in u && { today: u.live }, note: u.note })) }

/* what it means */
const nodes = new Map(), links = [], node = (type, id, name, more = {}) => { const k = `${type}:${id}`; if (!nodes.has(k)) nodes.set(k, { id: k, type, name, ...more }); return k }, link = (from, verb, to) => links.push({ from, verb, to })
const site = node('site', c.site, c.site)
for (const j of c.jobs) every(j, (x, up) => {
    const me = node(isJob(x) ? 'job' : 'step', x.id, x.name, { price: x.price, ...isJob(x) && { charge: charge(x) }, ...x.state && { state: x.state } })
    if (up) link(node('job', up.id, up.name), 'made-of', me); else { link(site, 'offers', me); link(me, 'in', node('area', x.area, axes.area[x.area])); link(me, 'proven-by', node('proof', x.id, x.proof.what, { sure: x.proof.sure })); link(me, 'begins-as', node('count', `begun ${x.count.begun}`, `job.begun ${x.count.begun}`)); const f = x.count.finished; if (f) link(me, 'finishes-as', node('count', f, f.startsWith('/') ? `a view of ${f}` : `${f}, which is counted today`)) }
    if (x.value) link(me, 'gives', node('value', x.value, c.values[x.value])); if (x.page) link(me, 'happens-on', node('page', x.page, x.page, x.closed ? { closed: true } : {}))
    x.steps?.forEach((s, i, all) => { if (i) link(node(isJob(all[i - 1]) ? 'job' : 'step', all[i - 1].id, all[i - 1].name, { price: all[i - 1].price }), 'then', node(isJob(s) ? 'job' : 'step', s.id, s.name, { price: s.price })) })
})
for (const u of c.around) link(site, 'offers', node('unit', u.id, u.name, { price: u.price, state: u.state }))
for (const l of links) { const k = o.link_types[l.verb]; need(k, `${l.verb}: not in the ontology`); if (k) need(k.source_types.includes(nodes.get(l.from).type) && k.target_types.includes(nodes.get(l.to).type), `${l.from} ${l.verb} ${l.to}: the ontology does not allow it`) }
for (const n of nodes.values()) need(o.node_types[n.type], `${n.type}: not in the ontology`)
if (bad.length) { console.error('The catalogue is not right:\n  ' + [...new Set(bad)].join('\n  ')); process.exit(1) }
const graph = { schema: 'billing.graph/1', version: c.version, ontology: 'ontology.json', taxonomy: 'taxonomy.json', nodes: [...nodes.values()], links }
const out = { 'units.json': JSON.stringify(units, null, 1) + '\n', 'graph.json': JSON.stringify(graph, null, 1) + '\n', 'index.html': readFileSync(at('page.html'), 'utf8') }
if (process.argv.includes('--check')) { const old = Object.keys(out).filter(f => !existsSync(at(f)) || readFileSync(at(f), 'utf8') !== out[f]); if (old.length) { console.error('Not what the catalogue makes: ' + old.join(', ')); process.exit(1) } console.log('right') }
else { for (const [f, s] of Object.entries(out)) writeFileSync(at(f), s); let deep = 0, n = 0; c.jobs.forEach(j => every(j, (x, u, d) => { deep = Math.max(deep, d + 1); n++ })); console.log(`${c.jobs.length} jobs, ${n} parts, ${deep} deep; ${nodes.size} nodes and ${links.length} links; ${units.jobs.filter(j => j.on).length} jobs on`) }
