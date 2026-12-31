// node --test test_tree.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run, wrong } from './tree.mjs'
const step = (id, price = 10) => ({ id, name: id, price }), file = () => ({ id: 'send-a-file', name: 'Send a file', price: 100, steps: ['open', 'choose', 'way', 'make', 'hand-over'].map(x => step(x)) })
test('the example of Dinis: 10p, five steps of 1p, and 5p when it is finished', () => { const r = run(file()), got = file().steps.map(s => r.step(s.id)); assert.deepEqual(got, [10, 10, 10, 10, 10]); assert.equal(r.finish(), 50); assert.equal(r.paid, 100) })
test('nothing is charged twice: a step again, finishing again, a step after the end', () => { const r = run(file()); r.step('open'); assert.equal(r.step('open'), 0); for (const s of file().steps) r.step(s.id); r.finish(); assert.equal(r.finish(), 0); assert.equal(r.step('open'), 0); assert.equal(r.paid, 100) })
test('stopped after two steps costs two steps, and it cannot be finished before every step is done', () => { const r = run(file()); r.step('open'); r.step('choose'); assert.equal(r.finish(), 0); r.stop(); assert.equal(r.paid, 20); assert.equal(r.finish(), 0) })
test('failed because of us: all of it is given back', () => { const r = run(file()); r.step('open'); r.step('choose'); assert.equal(r.failed(), -20); assert.equal(r.paid, 0) })
test('a job in a job costs what the upper one says, whatever the order', () => {
    const quote = { id: 'send-a-quote', name: 'Send a quote', price: 200, steps: [step('write'), file(), step('sign')] }; assert.deepEqual(wrong(quote), [])
    const r = run(quote); r.step('write'); for (const s of file().steps) r.step(s.id); assert.equal(r.paid, 60); assert.equal(r.step('send-a-file'), 50); r.step('sign'); assert.equal(r.finish(), 80); assert.equal(r.paid, 200)
})
test('any path through it: never more than the price, never below nothing, and exactly the price when finished', () => {
    let n = 7; const dice = m => (n = n * 48271 % 2147483647) % m
    for (let i = 0; i < 5000; i++) { const j = file(), r = run(j); let sum = 0; for (let k = dice(14); k--;) sum += r.step(j.steps[dice(5)].id); const end = dice(3); sum += end === 0 ? r.finish() : end === 1 ? r.stop() : r.failed(); assert.equal(sum, r.paid); assert.ok(sum >= 0 && sum <= 100); if (end === 0 && !r.missing.length) assert.equal(sum, 100); if (end === 2) assert.equal(sum, 0) }
})
test('a tree whose steps cost more than the job is refused, and so is an id that is there twice', () => { const j = file(); j.price = 40; assert.match(wrong(j)[0], /more than the job/); assert.match(wrong({ ...file(), steps: [step('a'), step('a')] })[0], /twice/) })
test('all or nothing: nothing until it is finished, and then the price, also with a job inside', () => {
    const j = { ...file(), charge: 'whole' }, r = run(j); for (const s of j.steps) assert.equal(r.step(s.id), 0); assert.equal(r.finish(), 100); const half = run(j); half.step('open'); half.stop(); assert.equal(half.paid, 0)
    const up = { id: 'up', price: 300, charge: 'whole', steps: [file(), step('sign')] }, u = run(up); for (const s of file().steps) assert.equal(u.step(s.id), 0); u.step('send-a-file'); u.step('sign'); assert.equal(u.finish(), 300)
    const low = { id: 'low', price: 300, steps: [j, step('sign')] }, l = run(low); l.step('open'); assert.equal(l.step('send-a-file'), 100); l.step('sign'); assert.equal(l.finish(), 190); assert.equal(l.paid, 300)
})
test('jobs of jobs, eight deep, made by chance: never more than the price of the top, never below nothing, and exactly it when finished', () => {
    let n = 11, id = 0; const dice = m => (n = n * 48271 % 2147483647) % m
    const make = d => { const steps = Array.from({ length: 1 + dice(3) }, (_, i) => d && !i ? make(d - 1) : step(`s${id++}`, dice(9))); return { id: `j${id++}`, price: steps.reduce((a, s) => a + s.price, 0) + dice(20), ...dice(4) ? {} : { charge: 'whole' }, steps } }
    const order = j => j.steps.flatMap(s => s.steps ? [...order(s), s.id] : [s.id])
    for (let i = 0; i < 400; i++) { const j = make(1 + dice(8)); assert.deepEqual(wrong(j), []); const ids = order(j), a = run(j); let sum = 0; for (const x of ids) { sum += a.step(x); assert.ok(sum >= 0 && sum <= j.price) } sum += a.finish(); assert.equal(sum, j.price)
        const b = run(j); let t = 0; for (let k = dice(30); k--;) t += b.step(ids[dice(ids.length)]); assert.equal(t, b.paid); assert.ok(t >= 0 && t <= j.price); t += b.failed(); assert.equal(t, 0) }
})
