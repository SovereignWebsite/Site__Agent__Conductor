#!/usr/bin/env node
/* check-api.mjs: says what in a repository does not follow the guide for APIs and modules (Issues__Send #1067). A draft by cl-1.send.tools@dinis. Apache 2.0.
 *
 *   node check-api.mjs [folder of the repository] [--live https://api.example.org --root site] [--json]
 *
 * It looks for folders with the name of a version, v0.1.0, and reads. It changes nothing, and without --live it asks nothing of any address.
 * FAULT: against the guide, and the program ends with 1. LOOK: a person has to look. NOT KNOWN: it could not be checked here, which is not the same as good.
 * An API at an older layout, /v0.1.5/ or /api/v0.5.0/, stays where it is: that is said once and is no fault. A NEW API at one is a fault. */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'

export const SINCE = '2026-12-31T12:54:45Z'          // the word of Dinis on the layout
const FULL = /^v(\d+)\.(\d+)\.(\d+)$/, SKIP = new Set(['node_modules', '.git', '_site', '__pycache__']), CODE = /\.(mjs|js)$/, LISTS = ['manifest.json', 'files.json']
const sha = b => createHash('sha256').update(b).digest('hex'), numbers = v => FULL.exec(v).slice(1).map(Number), order = (a, b) => { const [x, y] = [numbers(a), numbers(b)]; return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }

/** Every file under a folder, as paths from it. A link is not followed. */
function walk(dir, base = dir, out = []) { for (const e of readdirSync(dir, { withFileTypes: true })) if (!SKIP.has(e.name)) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p, base, out); else out.push(path.relative(base, p)) } return out }
/** Every folder with the name of a whole version. One inside another is a part of it, and not a version. */
function versionFolders(dir, base = dir, out = []) { for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory() && !SKIP.has(e.name)) { const p = path.join(dir, e.name); if (FULL.test(e.name)) out.push(path.relative(base, p)); else versionFolders(p, base, out) } return out }

/** The layout of one version folder: { kind: 'whole' | 'component' | 'named' | 'older' | 'broken', home, name }. home: where the versions of the same thing stand. */
export function layout(folder) {
    const p = folder.split('/'), v = p.at(-1), [a, b] = numbers(v), one = `v${a}`, two = `v${a}.${b}`, up = p.at(-2), high = p.at(-3), at = n => p.slice(0, n).join('/')
    if (up === two && high === one) { const before = p.at(-4); return before === undefined || /^(api|site|www|website|releases|public|docs)$/.test(before) ? { kind: 'whole', home: at(-3), name: at(-3) || '.' } : { kind: 'named', home: at(-3), name: before } }          // components/<name>/v0/v0.1/v0.1.0, as the SGraph tools have it
    if (high === two && p.at(-4) === one) return { kind: 'component', home: at(-1), name: up }          // api/v0/v0.1/<component>/v0.1.0
    if (/^v\d+(\.\d+)?$/.test(up ?? '')) return { kind: 'broken', home: at(-1), name: folder }
    return { kind: 'older', home: at(-1), name: at(-1) || '.' }
}
/** The hashes that a manifest names, in each of the three forms that are in use: { file: sha256 }. null: a form that is not known. */
export function named(list) {
    if (list?.entries && !Array.isArray(list.entries)) return Object.fromEntries(Object.entries(list.entries).map(([f, e]) => [f, e?.sha256]))
    if (Array.isArray(list?.files)) return Object.fromEntries(list.files.map(e => [e?.path, e?.sha256]))
    return list?.sha256 && typeof list.sha256 === 'object' ? { ...list.sha256 } : null
}
/** What a module loads: the addresses in import and export ... from, import() and new URL(..., import.meta.url). Comments are left out first; it reads text and does not run it, so an address that is put together from parts is not found. */
export function loads(code) {
    const text = code.replace(/\/\*[^]*?\*\//g, '').replace(/(^|\s)\/\/[^\n]*/g, '$1'), out = []
    for (const r of [/(?:^|[;}\n])\s*(?:import|export)\b[^'"`;()<>]*?\bfrom\s*['"]([^'"\s<>]+)['"]/g, /(?:^|[;}\n])\s*import\s*['"]([^'"\s<>]+)['"]/g, /\bimport\s*\(\s*['"`]([^'"`\s<>]+)['"`]/g, /\bnew URL\(\s*['"`]([^'"`\s<>]+)['"`]\s*,\s*import\.meta\.url/g]) for (const m of text.matchAll(r)) out.push(m[1])
    return [...new Set(out)]
}

export function check(root, { since = SINCE } = {}) {
    root = path.resolve(root); const said = [], say = (kind, where, what) => said.push({ kind, where, what }), git = (...a) => execFileSync('git', ['-C', root, ...a], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).toString().trim()
    let history = null; try { git('rev-parse', 'HEAD'); history = git('rev-parse', '--is-shallow-repository') === 'true' ? 'cut' : 'whole' } catch { /* no git here, or no commit */ }
    if (history !== 'whole') say('NOT KNOWN', '.', history ? 'the history of git is cut short here, so nobody can say if a version has changed. In CI: fetch the whole history (fetch-depth: 0)' : 'no history of git here, so nobody can say if a version has changed')
    const folders = versionFolders(root), groups = new Map(), older = new Set()
    if (!folders.length) say('NOT KNOWN', '.', 'no folder with the name of a version, such as v0.1.0, so nothing was checked')
    for (const folder of folders) {
        const l = layout(folder), v = path.basename(folder), dir = path.join(root, folder), files = walk(dir), list = LISTS.find(f => files.includes(f)); if (l.kind !== 'broken') groups.set(l.home, [...groups.get(l.home) ?? [], v])
        // when it first came into the history: the first commit that has its list, or else any file of it
        let first = null, born = null; if (history === 'whole') { first = git('log', '--diff-filter=A', '--reverse', '--format=%H', '--', list ? `${folder}/${list}` : folder).split('\n')[0] || null; born = first && git('log', '-1', '--format=%cI', first) }
        if (l.kind === 'broken') say('FAULT', folder, 'the folders do not fit each other: v0, then v0.1, then v0.1.0')
        if (l.kind === 'older') older.add(l.home)

        // the list and its hashes
        const old = born && Date.parse(born) <= Date.parse(since); if (!list) say(l.kind === 'older' || old ? 'LOOK' : 'FAULT', folder, 'no manifest.json with the SHA-256 of each file')
        else {
            let m = null; try { m = named(JSON.parse(readFileSync(path.join(dir, list), 'utf8'))) } catch { /* said below */ }
            if (!m) say('FAULT', `${folder}/${list}`, 'it does not read as a list of hashes')
            else {
                const have = files.filter(f => f !== list); for (const f of have) if (!Object.hasOwn(m, f)) say('FAULT', `${folder}/${f}`, `it is not in ${list}`); else if (sha(readFileSync(path.join(dir, f))) !== m[f]) say('FAULT', `${folder}/${f}`, `its hash is not the one in ${list}`)
                for (const f of Object.keys(m)) if (!have.includes(f)) say('FAULT', `${folder}/${f}`, `${list} names it, and it is not there`)
            }
        }
        if (l.kind === 'named' && born && !old) say('FAULT', folder, 'a new component at the layout of the SGraph tools. New ones stand at api/v0/v0.1/<component>/v0.1.0/')
        if (first) { const now = git('diff', '--name-only', first, '--', folder).split('\n').filter(Boolean); for (const f of now) say('FAULT', f, `it changed after the first commit of this version (${first.slice(0, 8)}). A change is the next version`) }
        if (!files.some(f => f === 'README.md' || f === 'SKILL.md')) say('LOOK', folder, 'no README.md or SKILL.md: what goes in, what comes out, what can go wrong, what was not tried')

        // what the code loads, and what it does with words
        for (const f of files.filter(f => CODE.test(f) && !/(^|\/)(tests?|vendor)\//.test(f) && !/\.test\./.test(f))) {
            const code = readFileSync(path.join(dir, f), 'utf8'), where = `${folder}/${f}`
            for (const a of loads(code)) {
                if (/^\.\.?\//.test(a)) { if (path.relative(dir, path.resolve(dir, path.dirname(f), a)).startsWith('..')) say(l.kind === 'component' || l.kind === 'named' ? 'LOOK' : 'FAULT', where, `it loads ${a}, which is outside this version`) }
                else if (/^node:/.test(a)) say('LOOK', where, `it loads ${a}, so it does not run in a browser`)
                else if (/^(https?:)?\/\//.test(a) || a.startsWith('/')) say(/\/latest\//.test(a) ? 'FAULT' : 'LOOK', where, /\/latest\//.test(a) ? `it loads ${a}: a version may not follow latest, because then it changes` : `it loads ${a}, which is outside this version. Is that a fixed version, and does the browser hold it to a hash?`)
                else say('FAULT', where, `it loads "${a}", a name that no browser finds by itself`)
            }
            const text = code.replace(/\/\*[^]*?\*\//g, '').replace(/(^|\s)\/\/[^\n]*/g, '$1'), risky = [[/\.(inner|outer)HTML\s*[+]?=(?!=)|insertAdjacentHTML\s*\(|document\.write\s*\(/, 'it writes markup from text. Words of a file, a person or a model go on the page with textContent'], [/\beval\s*\(|\bnew Function\s*\(/, 'it runs text as code']]
            for (const [r, what] of risky) if (r.test(text)) say('LOOK', where, what)
        }
    }
    for (const home of older) {
        const all = groups.get(home); let born = null; if (history === 'whole') born = git('log', '--diff-filter=A', '--reverse', '--format=%cI', '--', home || '.').split('\n')[0]
        if (born && Date.parse(born) > Date.parse(since)) say('FAULT', home || '.', 'a new API at an older layout. New ones stand at api/v0/v0.1/v0.1.0/'); else say('LOOK', home || '.', `an older layout, from before 31 December 2026 (${all.length} version${all.length > 1 ? 's' : ''}). What is out stays there. Nothing to do`)
    }

    // beside the versions: latest, releases.json, and files that are in no version
    for (const [home, all] of groups) {
        const kind = layout(`${home ? home + '/' : ''}${kindOf(home, all[0])}`).kind; if (kind !== 'whole') continue
        const newest = all.sort(order).at(-1), base = path.join(root, home), at = v => { const [a, b] = numbers(v); return `v${a}/v${a}.${b}/${v}` }
        const beside = f => /^(latest\/|(releases\.json|index\.html|README\.md)$)/.test(f), isApi = path.basename(home) === 'api'
        if (isApi) for (const f of walk(base)) if (!beside(f) && !all.some(v => f.startsWith(at(v) + '/')) && !folders.some(d => path.join(home, f).startsWith(d + '/'))) say('FAULT', path.join(home, f), 'a file under api/ that is in no version')
        const latest = path.join(base, 'latest'); if (existsSync(latest) && statSync(latest).isDirectory()) for (const f of walk(latest).filter(f => CODE.test(f))) {
            const to = loads(readFileSync(path.join(latest, f), 'utf8')); if (!to.length) say('FAULT', path.join(home, 'latest', f), 'a copy. In latest each file hands on the module of the newest version, in one line'); else if (!to.every(a => a.includes(`/${newest}/`))) say('FAULT', path.join(home, 'latest', f), `it does not hand on ${newest}, the newest version`)
        }
        const rel = path.join(base, 'releases.json'); if (existsSync(rel)) { let r = null; try { r = JSON.parse(readFileSync(rel, 'utf8')) } catch { /* said below */ } const cur = r?.current ?? r?.newest; if (!cur) say('FAULT', path.join(home, 'releases.json'), 'it does not name the current version'); else if (cur !== newest) say('FAULT', path.join(home, 'releases.json'), `it says ${cur}, and the newest is ${newest}`) }
    }
    return { root, versions: folders, said }
}
/** The path from a home of whole versions to one of them. */
function kindOf(home, v) { const [a, b] = numbers(v); return `v${a}/v${a}.${b}/${v}` }

/** After a release: each file of the newest version of each API at its live address, and its hash. root: the folder that is served as /. */
export async function live(repo, host, served, get = fetch) {
    const said = [], homes = new Map(); for (const f of versionFolders(path.join(repo, served))) { const l = layout(f), v = path.basename(f), old = homes.get(l.home); if (!old || order(path.basename(old), v) < 0) homes.set(l.home, f) }
    let count = 0
    for (const folder of homes.values()) for (const f of walk(path.join(repo, served, folder))) {
        const address = `${host.replace(/\/$/, '')}/${folder}/${f}`; count++
        try { const r = await get(address, { cache: 'no-store' }); if (!r.ok) { said.push({ kind: 'FAULT', where: address, what: `the answer is ${r.status}` }); continue } if (sha(Buffer.from(await r.arrayBuffer())) !== sha(readFileSync(path.join(repo, served, folder, f)))) said.push({ kind: 'FAULT', where: address, what: 'another file than here' }); if (r.headers.get('access-control-allow-origin') !== '*' && CODE.test(f)) said.push({ kind: 'LOOK', where: address, what: 'no access-control-allow-origin: *, so a page of another site cannot load it' }) } catch { said.push({ kind: 'NOT KNOWN', where: address, what: 'no answer' }) }
    }
    return { count, said }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    const args = process.argv.slice(2), take = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1] }, host = take('--live'), served = take('--root') ?? 'site', json = args.includes('--json'), repo = args.find(a => !a.startsWith('--')) ?? '.'
    const r = check(repo); if (host) { const l = await live(repo, host, served); r.live = l.count; r.said.push(...l.said) }
    if (json) console.log(JSON.stringify(r, null, 1)); else { for (const kind of ['FAULT', 'NOT KNOWN', 'LOOK']) for (const s of r.said.filter(s => s.kind === kind)) console.log(`${kind}  ${s.where}: ${s.what}`); const n = k => r.said.filter(s => s.kind === k).length; console.log(`${r.versions.length} versions${host ? `, ${r.live} files asked at ${host}` : ''}. Faults: ${n('FAULT')}. Not known: ${n('NOT KNOWN')}. To look at: ${n('LOOK')}.`) }
    process.exitCode = r.said.some(s => s.kind === 'FAULT') ? 1 : 0
}
