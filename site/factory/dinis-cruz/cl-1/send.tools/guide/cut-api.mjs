#!/usr/bin/env node
/* cut-api.mjs: closes a version of an API: its manifest.json, and latest/ and releases.json beside it (Issues__Send #1067). A draft by cl-1.send.tools@dinis, after tools/release.mjs of cl-1.send.openrouter and tools/release.py of cl-1.send.dev. Apache 2.0.
 *
 *   node cut-api.mjs site/api v0.1.0 [--base /api/]        --base: where the folder is served, / on a host that is only an API
 *
 * For whole versions, api/v0/v0.1/v0.1.0/. A version that is in the history of git with its manifest is closed for good: it is refused, and a change is the next version. Before that, cut it as often as you like. */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import path from 'node:path'

const sha = b => createHash('sha256').update(b).digest('hex'), json = x => JSON.stringify(x, null, 2) + '\n'
export const at = v => { const [a, b] = v.split('.'); return `${a}/${a}.${b}/${v}` }
const inside = (dir, r) => readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory() && r.test(e.name)).map(e => e.name)
/** The whole versions, the newest first. */
export const versions = api => inside(api, /^v\d+$/).flatMap(a => inside(path.join(api, a), /^v\d+\.\d+$/).flatMap(b => inside(path.join(api, a, b), /^v\d+\.\d+\.\d+$/))).sort((x, y) => { const [a, b] = [x, y].map(v => v.slice(1).split('.').map(Number)); return b[0] - a[0] || b[1] - a[1] || b[2] - a[2] })
const files = dir => readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => e.isFile() && e.name !== 'manifest.json').map(e => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join('/')).sort()

export function cut(api, v, { base = '/api/', date = new Date().toISOString().slice(0, 10) } = {}) {
    if (!/^v\d+\.\d+\.\d+$/.test(v) || !existsSync(path.join(api, at(v)))) throw new Error(`there is no ${path.join(api, at(v))}`)
    const dir = path.join(api, at(v)), list = path.join(dir, 'manifest.json'); let out = ''; try { out = execFileSync('git', ['-C', dir, 'log', '--format=%h', '-1', '--', 'manifest.json'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() } catch { /* no git, or no commit yet */ }
    if (out) throw new Error(`${v} is in the history (${out}), so it is closed. A change is the next version`)
    const entries = {}; for (const f of files(dir)) { const b = readFileSync(path.join(dir, f)); entries[f] = { bytes: b.length, sha256: sha(b) } }
    const newest = versions(api)[0], hand = {}, from = path.join(api, at(newest))          // latest is made first in memory: with a fault in a module nothing is written
    for (const f of files(from).filter(f => /\.m?js$/.test(f) && !/(^|\/)(tests?|vendor)\//.test(f) && !/\.test\./.test(f))) { const t = readFileSync(path.join(from, f), 'utf8'); if (/^\s*export\s+default\b|\bas\s+default\b/m.test(t)) throw new Error(`${f} has a default export, and latest cannot hand that on. Give it a name`); hand[f] = `/* ${f}, the newest version: now ${newest}. A page that touches a key takes the address of one version. */\nexport * from '${base}${at(newest)}/${f}'\n` }
    writeFileSync(list, json({ release: v, date, note: 'Never changed after it is published: a change is the next version.', entries }))
    const latest = path.join(api, 'latest'); rmSync(latest, { recursive: true, force: true }); for (const [f, t] of Object.entries(hand)) { mkdirSync(path.dirname(path.join(latest, f)), { recursive: true }); writeFileSync(path.join(latest, f), t) }
    writeFileSync(path.join(api, 'releases.json'), json({ current: newest, releases: versions(api).map(v => ({ release: v, base: `${base}${at(v)}/` })) })); return { files: Object.keys(entries).length, manifest: sha(readFileSync(list)), newest }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    const args = process.argv.slice(2), i = args.indexOf('--base'), base = i < 0 ? '/api/' : args.splice(i, 2)[1], [api, v] = args
    if (!api || !v || !/^\/([\w.-]+\/)*$/.test(base ?? '')) { console.error('node cut-api.mjs site/api v0.1.0 [--base /api/]'); process.exitCode = 2 } else try { const r = cut(api, v, { base }); console.log(`${v}: ${r.files} files. manifest.json ${r.manifest}. latest is ${r.newest}`) } catch (e) { console.error(e.message); process.exitCode = 1 }
}
