// pack.mjs: puts a debrief into its cover. node pack.mjs <cover.png> <folder with debrief.json> <out.png>, and the private key (JWK, P-256) on stdin.
// The picture is a parcel of the newsroom (../parcel.js): it is a PNG and a ZIP, and every file in it is signed. The key is read from stdin only, and never printed.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pack, open } from '../parcel.js'
const [cover, folder, out] = process.argv.slice(2), jwk = JSON.parse(readFileSync(0, 'utf8')), ALG = { name: 'ECDSA', namedCurve: 'P-256' }
for (const k of ['kty', 'crv', 'x', 'y', 'd']) if (typeof jwk?.[k] !== 'string') { console.error(`The key on stdin has no "${k}". It has to be a private P-256 key, as a JWK.`); process.exit(1) }          // the name of the field, and never what is in it
// only these five: a browser and Node also write key_ops and ext, and those do not fit the public half
const { kty, crv, x, y, d } = jwk, open_ = { kty, crv, x, y }, key = { privateKey: await crypto.subtle.importKey('jwk', { ...open_, d }, ALG, false, ['sign']), publicKey: await crypto.subtle.importKey('jwk', open_, ALG, true, ['verify']) }
const walk = (dir, at = '') => readdirSync(dir).sort().flatMap(n => statSync(path.join(dir, n)).isDirectory() ? walk(path.join(dir, n), at + n + '/') : [{ name: at + n, data: new Uint8Array(readFileSync(path.join(dir, n))) }])
const D = JSON.parse(readFileSync(path.join(folder, 'debrief.json'), 'utf8'))
const missing = ['format', 'number', 'from', 'to', 'at', 'headline'].filter(k => D[k] === undefined || D[k] === ''); if (missing.length || D.format !== 'debrief/1' || Number.isNaN(Date.parse(D.at))) { console.error(missing.length ? `debrief.json has no ${missing.join(', ')}.` : 'debrief.json needs "format": "debrief/1", and in "at" a time like 2026-12-29T16:00:00Z.'); process.exit(1) }
// notes, links and references of a slide, and the slide of a question (Issues__Send 931): what the page would leave as words, or cut off, is told here, before it is signed
const names = new Set(walk(folder).map(f => f.name)), wrong = [], text = (x, most, at) => { if (x !== undefined && (typeof x !== 'string' || !x.trim() || x.length > most)) wrong.push(`${at}: a text of 1 to ${most} letters`) }
const good = u => { try { const x = new URL(u); return u.length <= 300 && /^https:\/\//i.test(u) && !/[\s\\\p{Cc}\p{Cf}]/u.test(u) && !/^https:\/\/[^/?#]*@/i.test(u) && !x.port && x.hostname.includes('.') } catch { return false } }
const rows = (x, at, file) => { if (x === undefined) return; if (!Array.isArray(x) || x.length > 6) return wrong.push(`${at}: a list of at most 6`); x.forEach((l, i) => { const w = `${at}[${i}]`; if (!l || typeof l !== 'object') return wrong.push(`${w}: { "title", "url" }`); text(l.title ?? '', 90, `${w}.title`); if (l.url !== undefined ? typeof l.url !== 'string' || !good(l.url) : !file) wrong.push(`${w}.url: a whole https address, at most 300 letters, with no name, password or port`); else if (l.url === undefined && !names.has(l.file)) wrong.push(`${w}.file: there is no such file in the folder`) }) }
const slides = Array.isArray(D.slides) ? D.slides : []
slides.forEach((s, i) => { const at = `slides[${i}]`; if (!names.has(s?.file)) wrong.push(`${at}.file: there is no such file in the folder`); text(s?.notes, 2000, `${at}.notes`); rows(s?.links, `${at}.links`, false); rows(s?.refs, `${at}.refs`, true) });
(Array.isArray(D.needs) ? D.needs : []).forEach((n, i) => { if (n?.slide !== undefined && !slides.some(s => s?.file === n.slide)) wrong.push(`needs[${i}].slide: the file name of a slide`) })
if (wrong.length) { console.error(`debrief.json:\n- ${wrong.join('\n- ')}`); process.exit(1) }
const files = walk(folder).sort((a, b) => (b.name === 'debrief.json') - (a.name === 'debrief.json')), png = new Uint8Array(readFileSync(cover))
const bytes = await pack({ files, title: `Debrief ${D.number}, for ${D.to}`, message: D.headline, by: D.from, at: D.at }, async () => png, key), back = await open(bytes)
if (!back.whole) throw Error(back.problems.join(' ')); writeFileSync(out, bytes); console.log(`${files.length} files, ${(bytes.length / 1e6).toFixed(2)} MB, signed by ${back.steps[0].fingerprint}`)
