/* node --test cost.test.mjs */
import test from 'node:test'
import assert from 'node:assert/strict'
import { answer, total, money } from './cost.mjs'
const said = (usd, i, o) => ({ cost: { usd }, usage: { prompt_tokens: i, completion_tokens: o } })
test('a chat adds up its answers', () => {
    assert.deepEqual(total([said(0.25, 1000, 20), said(0.5, 2000, 30)].map(answer)), { answers: 2, usd: 0.75, in: 3000, out: 50, atLeast: false })
})
test('an empty chat has used nothing, and that is known', () => assert.deepEqual(total([]), { answers: 0, usd: 0, in: 0, out: 0, atLeast: false }))
test('an answer whose cost or tokens were not said makes the sum "at least"', () => {
    for (const bad of [{ cost: null }, { cost: { usd: 0.1 } }, { ...said(1, 1, 1), cost: { usd: 1, estimated: true } }, {}, null, undefined, said(NaN, 1, 1), said(-1, 1, 1), said('1', 1, 1), said(1, Infinity, 1)]) {
        const t = total([said(0.25, 10, 5), bad].map(answer)), name = JSON.stringify(bad)
        assert.equal(t.atLeast, true, name)
        assert.ok(t.usd >= 0.25 && Number.isFinite(t.usd) && Number.isFinite(t.in) && t.in >= 10 && t.answers === 2, name)
    }
    assert.equal(answer(said(0, 1, 1)).known, true, 'free and known is not the same as not known')
})
test('money: small sums stay visible', () => assert.deepEqual([0, 0.00005, 0.0001, 0.0123, 0.1, 1.5].map(money), ['$0.0000', '< $0.0001', '$0.0001', '$0.0123', '$0.10', '$1.50']))
