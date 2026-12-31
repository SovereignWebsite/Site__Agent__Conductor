/* cost.mjs: what a chat has used, from what OpenRouter says about each answer. One file: no page, no storage, no address, and no words that a person reads.
 *
 * An answer is { usd, known, tokens }. usd: dollars, as far as they are known. known: false when it was not said, or is only our estimate: a stopped or broken answer can have cost more. tokens: { in, out }, or null when not said.
 * What is not known is never shown as nothing: `atLeast` is true as soon as one answer of the chat is not fully known. */
const number = x => typeof x === 'number' && Number.isFinite(x) && x >= 0
/** An answer from the result of chat() in openrouter.mjs, or from its Fault: both have `cost` ({ usd } or null), and an answer has `usage`. */
export const answer = r => ({ usd: number(r?.cost?.usd) ? r.cost.usd : 0, known: number(r?.cost?.usd) && r.cost.estimated !== true, tokens: number(r?.usage?.prompt_tokens) && number(r?.usage?.completion_tokens) ? { in: r.usage.prompt_tokens, out: r.usage.completion_tokens } : null })
/** The whole chat: { answers, usd, in, out, atLeast }. */
export function total(answers) {
    const sum = { answers: answers.length, usd: 0, in: 0, out: 0, atLeast: false }
    for (const a of answers) {
        sum.usd += a.usd; sum.in += a.tokens?.in ?? 0; sum.out += a.tokens?.out ?? 0
        if (!a.known || !a.tokens) sum.atLeast = true
    }
    return sum
}
/** Dollars as a person reads them: four places below ten cents, two from there on, and never "$0.0000" for something that cost. */
export const money = usd => usd > 0 && usd < 0.0001 ? '< $0.0001' : '$' + usd.toFixed(usd < 0.1 ? 4 : 2)
