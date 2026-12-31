#!/usr/bin/env node
/* cut-api.mjs: closes a version of an API: its manifest.json, and latest/ and releases.json beside it (Issues__Send #1067). A draft by cl-1.send.tools@dinis, after tools/release.mjs of cl-1.send.openrouter and tools/release.py of cl-1.send.dev. Apache 2.0.
 *
 *   node cut-api.mjs site/api v0.1.0                  a whole version, api/v0/v0.1/v0.1.0/
 *   node cut-api.mjs site/api core/zip v0.1.0         one part, api/core/zip/v0/v0.1/v0.1.0/. What it loads of other parts is written under "dependencies"
 *   ... [--base /api/]                                where the folder is served: / on a host that is only an API
 *
 * It needs check-api.mjs beside it. latest/ is made anew each time: of each part the newest version that is closed. A version that is in the history of git with its manifest is closed for good: it is refused, and a change is the next version. Before that, cut it as often as you like. */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync, lstatSync } from 'node:fs'
import path from 'node:path'
import { AREAS, loads } from './check-api.mjs'

const sha = b => createHash('sha256').update(b).digest('hex'), json = x => JSON.stringify(x, null, 2) + '\n'
export const at = v => { const [a, b] = v.split('.'); return `${a}/${a}.${b}/${v}` }
const inside = (dir, r) => readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory() && r.test(e.name)).map(e => e.name)
/** The whole versions, the newest first. */
export const versions = api => inside(api, /^v\d+$/).flatMap(a => inside(path.join(api, a), /^v\d+\.\d+$/).flatMap(b => inside(path.join(api, a, b), /^v\d+\.\d+\.\d+$/))).sort((x, y) => { const [a, b] = [x, y].map(v => v.slice(1).split('.').map(Number)); return b[0] - a[0] || b[1] - a[1] || b[2] - a[2] })
const files = dir => readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => { if (!e.isFile() && !e.isDirectory()) throw new Error(`${path.join(e.parentPath, e.name)} is a link, and a version may not have one`); return e.isFile() }).filter(e => e.name !== 'manifest.json').map(e => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join('/')).sort()

/** The parts of an API with many of them: ['core/zip', 'components/image/viewer']. */
export function parts(api) { const out = [], go = (dir, name) => { for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) { if (/^v\d+$/.test(e.name)) { if (name.includes('/')) out.push(name); return } go(path.join(dir, e.name), `${name}/${e.name}`) } }; for (const a of AREAS) if (existsSync(path.join(api, a))) go(path.join(api, a), a); return out.sort() }
const closed = (home, also) => versions(home).filter(v => v === also || existsSync(path.join(home, at(v), 'manifest.json')))          // a version that nobody has closed yet is in no list
const served = f => /\.m?js$/.test(f) && !/(^|\/)(tests?|vendor)\//.test(f) && !/\.test\./.test(f)

/** What latest/ and releases.json must be: { files: { path: text }, list }. It reads, and writes nothing. now: { part, v }, the one that is being closed. */
export function merged(api, base, now = {}) {
    const files_ = {}, list = {}, hand = (home, name, all) => { const n = all[0], dir = path.join(home, at(n)); for (const f of files(dir).filter(served)) { const t = readFileSync(path.join(dir, f), 'utf8'); if (/^\s*export\s+default\b|\bas\s+default\b/m.test(t)) throw new Error(`${name}${f} has a default export, and latest cannot hand that on. Give it a name`); files_[`${name}${f}`] = `/* ${name}${f}, the newest version: now ${n}. A page that touches a key takes the address of one version. */\nexport * from '${base}${name}${at(n)}/${f}'\n` } }
    const whole = closed(api, now.part ? null : now.v); if (whole.length) { hand(api, '', whole); Object.assign(list, { current: whole[0], releases: whole.map(v => ({ release: v, base: `${base}${at(v)}/` })) }) }
    for (const p of parts(api)) { const all = closed(path.join(api, p), now.part === p ? now.v : null); if (all.length) { hand(path.join(api, p), p + '/', all); (list.parts ??= {})[p] = { current: all[0], base: `${base}${p}/${at(all[0])}/`, releases: all } } }
    return { files: files_, list }
}

export function cut(api, v, { part = '', base = '/api/', date = new Date().toISOString().slice(0, 10) } = {}) {
    const home = path.join(api, part), dir = path.join(home, at(v)); if (!/^v\d+\.\d+\.\d+$/.test(v) || part && !parts(api).includes(part) || !existsSync(dir)) throw new Error(`there is no ${dir}`)
    if (/(^|\/)latest$/.test(path.resolve(api)) || lstatSync(path.join(api, 'latest'), { throwIfNoEntry: false })?.isSymbolicLink()) throw new Error('latest has to be a folder of this API, and no link')
    let out = ''; try { out = execFileSync('git', ['-C', dir, 'log', '--format=%h', '-1', '--', 'manifest.json'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() } catch { /* no git, or no commit yet */ }
    if (out) throw new Error(`${part ? part + ' ' : ''}${v} is in the history (${out}), so it is closed. A change is the next version`)
    const entries = {}, dependencies = {}; for (const f of files(dir)) { const b = readFileSync(path.join(dir, f)); entries[f] = { bytes: b.length, sha256: sha(b) } }
    if (part) for (const f of files(dir).filter(served)) for (const a of loads(readFileSync(path.join(dir, f), 'utf8'))) {
        const full = a.startsWith('.') ? path.posix.join('/', part, at(v), path.posix.dirname(f), a) : a.startsWith(base) ? '/' + a.slice(base.length) : ''; if (!full || full.startsWith(`/${part}/${at(v)}/`)) continue
        const p = parts(api).filter(p => full.startsWith(`/${p}/`)).sort((x, y) => y.length - x.length)[0], w = /\/(v\d+\.\d+\.\d+)\//.exec(full)?.[1]; if (!p || !w || p === part) throw new Error(`${f} loads ${a}, which is no fixed version of another part`)
        if (!existsSync(path.join(api, p, at(w), 'manifest.json'))) throw new Error(`${f} loads ${p} ${w}, which is not closed. Close that one first`); if (dependencies[p] && dependencies[p] !== w) throw new Error(`${p} is loaded in two versions, ${dependencies[p]} and ${w}`); dependencies[p] = w
    }
    const all = merged(api, base, { part, v }), list = path.join(dir, 'manifest.json')          // latest is made in memory first: with a fault in a module nothing is written
    writeFileSync(list, json({ ...part && { name: part }, release: v, date, note: 'Never changed after it is published: a change is the next version.', ...part && { dependencies }, entries }))
    const latest = path.join(api, 'latest'); rmSync(latest, { recursive: true, force: true }); for (const [f, t] of Object.entries(all.files)) { mkdirSync(path.dirname(path.join(latest, f)), { recursive: true }); writeFileSync(path.join(latest, f), t) }
    writeFileSync(path.join(api, 'releases.json'), json(all.list)); return { files: Object.keys(entries).length, dependencies, manifest: sha(readFileSync(list)), newest: part ? all.list.parts[part].current : all.list.current }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    const args = process.argv.slice(2), i = args.indexOf('--base'), base = i < 0 ? '/api/' : args.splice(i, 2)[1], [api, x, y] = args, part = y ? x : '', v = y ?? x
    if (!api || !v || !/^\/([\w.-]+\/)*$/.test(base ?? '')) { console.error('node cut-api.mjs site/api [core/zip] v0.1.0 [--base /api/]'); process.exitCode = 2 } else try { const r = cut(api, v, { part, base }); console.log(`${part ? part + ' ' : ''}${v}: ${r.files} files.${Object.entries(r.dependencies).map(([p, w]) => ` It loads ${p} ${w}.`).join('')} manifest.json ${r.manifest}. latest is ${r.newest}`) } catch (e) { console.error(e.message); process.exitCode = 1 }
}
