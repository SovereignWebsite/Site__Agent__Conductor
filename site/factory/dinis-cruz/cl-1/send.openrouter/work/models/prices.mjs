// The models that we choose, and what OpenRouter's public lists say of them today. No key, no cost.
//   node prices.mjs           writes models.json and prints the table
//   node prices.mjs --check   exits 1 when a price or a model is not what models.json says
import { readFileSync, writeFileSync } from 'node:fs'
const HOST = 'https://openrouter.ai/api/v1/', FILE = new URL('models.json', import.meta.url), check = process.argv.includes('--check')
// for one use: what a person makes once. text: 1,500 tokens in, 700 out. voice: 500 characters. song: one. picture: measured or reckoned, see README
const OURS = [
  ['text', 'anthropic/claude-sonnet-5.6', 'The large one, and our default'], ['text', 'anthropic/claude-haiku-5.5', 'Small and quick'], ['text', 'mistralai/mistral-5-flash', 'The cheapest of ours'],
  ['picture', 'google/gemini-nano-banana-2.1', 'Quick and cheap', 0.04], ['picture', 'google/gemini-nano-banana-3', 'The newest of the three', 0.04], ['picture', 'openai/gpt-5.4-image-2', 'Best with a whole text and exact words', 0.18],
  ['song', 'google/lyria-4', 'The newest: a whole song, with a voice'], ['song', 'google/lyria-3-clip-preview', 'A piece of 30 seconds'],
  ['voice', 'mistralai/voxtral-mini-tts-3-1', 'The newest of the two'], ['voice', 'elevenlabs/eleven-v4', 'Its maker calls it its most expressive']]
const get = async at => { const r = await fetch(HOST + at, { signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(`${at}: ${r.status}`); return (await r.json()).data }
const [all, zdr] = await Promise.all([get('models?output_modalities=all'), get('endpoints/zdr')])
const cost = (kind, p, usd) => usd ?? (kind === 'text' ? 1500 * p.prompt + 700 * p.completion : kind === 'voice' ? 500 * p.prompt : +p.request)
const keeps = id => { const routes = zdr.filter(z => z.model_id === id); return !routes.length ? 'not on the list of those that keep nothing' : routes.some(z => z.safety_retention === false) ? 'has a route that keeps nothing' : 'may keep it to look for abuse' }
const now = OURS.map(([kind, id, why, usd]) => { const m = all.find(m => m.id === id); if (!m) return { kind, id, gone: true }
  const c = cost(kind, m.pricing, usd); if (!(c > 0)) throw new Error('no price: ' + id)
  return { kind, id, name: m.name, since: new Date(m.created * 1000).toISOString().slice(0, 10), why, usd_for_one: +c.toPrecision(2), keeps: keeps(id), pricing: m.pricing } })
if (check) {
  const old = JSON.parse(readFileSync(FILE)), was = Object.fromEntries(old.models.map(m => [m.id, m]))
  const differs = now.filter(m => m.gone || JSON.stringify([m.pricing, m.keeps]) !== JSON.stringify([was[m.id]?.pricing, was[m.id]?.keeps])).map(m => m.id)
  console.log(differs.length ? `Not as on ${old.read}: ${differs.join(', ')}` : `As on ${old.read}`); process.exitCode = differs.length ? 1 : 0
} else {
  if (now.some(m => m.gone)) throw new Error('gone: ' + now.filter(m => m.gone).map(m => m.id)); writeFileSync(FILE, JSON.stringify({ read: new Date().toISOString().slice(0, 16) + 'Z', source: [HOST + 'models?output_modalities=all', HOST + 'endpoints/zdr'], models: now }, null, 1) + '\n')
  for (const m of now) console.log(`| ${m.kind} | ${m.name} | ${m.since} | ${m.why} | ${m.usd_for_one < 0.01 ? (m.usd_for_one * 100).toPrecision(2) + ' cents' : Math.round(m.usd_for_one * 100) + ' cents'} | ${m.keeps} |`)
}
