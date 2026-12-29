// pack.mjs: puts a debrief into its cover. node pack.mjs <cover.png> <folder with debrief.json> <out.png>, and the private key (JWK, P-256) on stdin.
// The picture is a parcel of the newsroom (../parcel.js): it is a PNG and a ZIP, and every file in it is signed. The key is read from stdin only, and never printed.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pack, open } from '../parcel.js'
const [cover, folder, out] = process.argv.slice(2), jwk = JSON.parse(readFileSync(0, 'utf8')), ALG = { name: 'ECDSA', namedCurve: 'P-256' }
const { d, ...open_ } = jwk, key = { privateKey: await crypto.subtle.importKey('jwk', { ...open_, d }, ALG, false, ['sign']), publicKey: await crypto.subtle.importKey('jwk', open_, ALG, true, ['verify']) }
const walk = (dir, at = '') => readdirSync(dir).sort().flatMap(n => statSync(path.join(dir, n)).isDirectory() ? walk(path.join(dir, n), at + n + '/') : [{ name: at + n, data: new Uint8Array(readFileSync(path.join(dir, n))) }])
const D = JSON.parse(readFileSync(path.join(folder, 'debrief.json'), 'utf8')), files = walk(folder).sort((a, b) => (b.name === 'debrief.json') - (a.name === 'debrief.json')), png = new Uint8Array(readFileSync(cover))
const bytes = await pack({ files, title: `Debrief ${D.number}, for ${D.to}`, message: D.headline, by: D.from, at: D.at }, async () => png, key), back = await open(bytes)
if (!back.whole) throw Error(back.problems.join(' ')); writeFileSync(out, bytes); console.log(`${files.length} files, ${(bytes.length / 1e6).toFixed(2)} MB, signed by ${back.steps[0].fingerprint}`)
