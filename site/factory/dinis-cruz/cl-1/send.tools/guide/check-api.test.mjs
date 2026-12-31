/* The tests of check-api.mjs, on small repositories that they make themselves.  node --test check-api.test.mjs */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { check, layout, named, loads, live } from './check-api.mjs'
import { cut, begin, testsOn } from './cut-api.mjs'

const sha = t => createHash('sha256').update(t).digest('hex'), V = 'site/api/v0/v0.1/v0.1.0', BEFORE = '2026-10-01T00:00:00Z', AFTER = '2027-01-05T00:00:00Z'
const put = (dir, files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(dir, f); mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, t) } }
const listed = files => ({ ...files, 'manifest.json': JSON.stringify({ entries: Object.fromEntries(Object.entries(files).map(([f, t]) => [f, { sha256: sha(t) }])) }) })
const at = (folder, files) => Object.fromEntries(Object.entries(listed({ 'README.md': 'What it does', ...files })).map(([f, t]) => [`${folder}/${f}`, t]))
const git = (dir, when, ...a) => execFileSync('git', ['-C', dir, '-c', 'commit.gpgsign=false', '-c', 'user.name=t', '-c', 'user.email=t@example.org', ...a], { env: { ...process.env, GIT_AUTHOR_DATE: when, GIT_COMMITTER_DATE: when }, stdio: 'ignore' })
/** A repository with one commit for each set of files. */
function repo(t, ...commits) { const dir = mkdtempSync(path.join(tmpdir(), 'api-')); t.after(() => rmSync(dir, { recursive: true, force: true })); git(dir, AFTER, 'init', '-q'); for (const [when, files] of commits) { put(dir, files); git(dir, when, 'add', '-A'); git(dir, when, 'commit', '-qm', 'x') } return dir }
const faults = dir => check(dir).said.filter(s => s.kind === 'FAULT').map(s => `${s.where}: ${s.what}`)
const one = (dir, r) => { const f = faults(dir); assert.equal(f.length, 1, JSON.stringify(f)); assert.match(f[0], r) }
const GOOD = at(V, { 'a.mjs': "import { b } from './b.mjs'\nexport const a = b", 'b.mjs': 'export const b = 1' })

test('the whole version in one folder, latest and the list of releases: nothing is said', t => {
    const dir = repo(t, [AFTER, { ...GOOD, 'site/api/latest/a.mjs': "export * from '/api/v0/v0.1/v0.1.0/a.mjs'", 'site/api/releases.json': '{"current":"v0.1.0"}', 'site/api/index.html': 'x' }]); assert.deepEqual(check(dir).said, [])
})
/** An API with parts, which cut-api closes: core/zip in two versions, a component that loads the second, and a tool that loads both. */
function many(t, change = f => f, stop = false) {
    const dir = repo(t, [AFTER, { x: '1' }]), api = path.join(dir, 'site/api'), files = change({ 'core/zip/v0/v0.1/v0.1.0/zip.mjs': 'export const zip = 1', 'core/zip/v0/v0.1/v0.1.1/zip.mjs': 'export const zip = 2', 'components/image/viewer/v0/v0.1/v0.1.0/viewer.mjs': "import { zip } from '../../../../../../core/zip/v0/v0.1/v0.1.1/zip.mjs'\nexport const viewer = zip", 'tools/look/v0/v0.1/v0.1.0/look.mjs': "import { viewer } from '/api/components/image/viewer/v0/v0.1/v0.1.0/viewer.mjs'\nimport { zip } from '/api/core/zip/v0/v0.1/v0.1.1/zip.mjs'\nexport const look = [viewer, zip]" })
    put(api, files); for (const f of Object.keys(files)) if (/\.mjs$/.test(f)) put(api, { [f.replace(/[^/]+$/, 'README.md')]: 'x' }); if (!stop) for (const [p, v] of [['core/zip', 'v0.1.0'], ['core/zip', 'v0.1.1'], ['components/image/viewer', 'v0.1.0'], ['tools/look', 'v0.1.0']]) cut(api, v, { part: p }); return { dir, api }
}
const M = 'site/api', again = (dir, folder) => { const p = path.join(dir, folder, 'manifest.json'), m = JSON.parse(readFileSync(p)); for (const f of Object.keys(m.entries)) m.entries[f].sha256 = sha(readFileSync(path.join(dir, folder, f))); writeFileSync(p, JSON.stringify(m)) }
test('many parts, closed by cut-api: nothing is said; latest hands on the newest of each, and each names what it loads', t => {
    const { dir, api } = many(t); assert.deepEqual(check(dir).said, []); assert.match(readFileSync(path.join(api, 'latest/core/zip/zip.mjs'), 'utf8'), /from '\/api\/core\/zip\/v0\/v0\.1\/v0\.1\.1\/zip\.mjs'/); assert.deepEqual(JSON.parse(readFileSync(path.join(api, 'tools/look/v0/v0.1/v0.1.0/manifest.json'))).dependencies, { 'components/image/viewer': 'v0.1.0', 'core/zip': 'v0.1.1' })
    assert.equal(JSON.parse(readFileSync(path.join(api, 'releases.json'))).parts['core/zip'].current, 'v0.1.1'); put(api, { 'v0/v0.1/v0.1.0/all.mjs': 'export const all = 1', 'v0/v0.1/v0.1.0/README.md': 'x' }); cut(api, 'v0.1.0'); assert.deepEqual(check(dir).said, [], 'a whole version beside the parts')
})
test('many parts: core that loads a component, a version that loads an older one of itself, a circle, a file that is not there, and what the manifest does not name', t => {
    const a = many(t); put(a.api, { 'core/zip/v0/v0.1/v0.1.1/zip.mjs': "import '/api/components/image/viewer/v0/v0.1/v0.1.0/viewer.mjs'\nexport const zip = 2" }); again(a.dir, `${M}/core/zip/v0/v0.1/v0.1.1`); const f = faults(a.dir).join('\n'); assert.match(f, /core may not load components/); assert.match(f, /a circle: .*core\/zip v0\.1\.1/); assert.match(f, /the code loads components\/image\/viewer v0\.1\.0, and it is not under "dependencies"/)
    const b = many(t); put(b.api, { 'core/zip/v0/v0.1/v0.1.1/zip.mjs': "export * from '../v0.1.0/zip.mjs'" }); again(b.dir, `${M}/core/zip/v0/v0.1/v0.1.1`); one(b.dir, /it loads v0\.1\.0 of itself/)
    const c = many(t); put(c.api, { 'components/image/viewer/v0/v0.1/v0.1.0/viewer.mjs': "import '/api/core/zip/v0/v0.1/v0.1.1/gone.mjs'\nexport const viewer = 1" }); again(c.dir, `${M}/components/image/viewer/v0/v0.1/v0.1.0`); one(c.dir, /there is no such file/)
})
test('many parts: an older version of another part is said; latest with an older one, a list with an older one, and a file in no version are faults', t => {
    const a = many(t, f => ({ ...f, 'tools/look/v0/v0.1/v0.1.0/look.mjs': "import { zip } from '/api/core/zip/v0/v0.1/v0.1.0/zip.mjs'\nexport const look = zip" })), s = check(a.dir).said; assert.equal(s.length, 1); assert.equal(s[0].kind, 'LOOK'); assert.match(s[0].what, /core\/zip v0\.1\.0, and the newest is v0\.1\.1/)
    const b = many(t); put(b.api, { 'latest/core/zip/zip.mjs': "export * from '/api/core/zip/v0/v0.1/v0.1.0/zip.mjs'" }); one(b.dir, /does not hand on core\/zip v0\.1\.1/); const c = many(t); put(c.api, { 'core/zip/help.mjs': '1' }); one(c.dir, /in no version/); const d = many(t), r = path.join(d.api, 'releases.json'); writeFileSync(r, readFileSync(r, 'utf8').replace('"current": "v0.1.1"', '"current": "v0.1.0"')); one(d.dir, /core\/zip: it says v0\.1\.0/)
})
test('cut-api with parts: what a part loads has to be closed before it, and be a fixed version', t => {
    const { api } = many(t, f => f, true); assert.throws(() => cut(api, 'v0.1.0', { part: 'components/image/viewer' }), /not closed. Close that one first/); assert.ok(!existsSync(path.join(api, 'latest'))); cut(api, 'v0.1.0', { part: 'core/zip' }); assert.match(readFileSync(path.join(api, 'latest/core/zip/zip.mjs'), 'utf8'), /v0\.1\.0/, 'v0.1.1 is there and not closed')
    put(api, { 'tools/look/v0/v0.1/v0.1.0/look.mjs': "import '/api/latest/core/zip/zip.mjs'" }); assert.throws(() => cut(api, 'v0.1.0', { part: 'tools/look' }), /no fixed version/); assert.throws(() => cut(api, 'v0.1.0', { part: '../x' }), /there is no/)
})
test('the layouts that Dinis did not want, and those with no area: a fault when they are new, and not when they are old', t => {
    for (const [p, r] of [['site/api/v0/v0.1/reader/v0.1.0', /inside the numbers/], ['site/reader/v0/v0.1/v0.1.0', /no area/], ['site/tools/v0/v0.1/v0.1.0', /one row of versions for all of tools/]]) { one(repo(t, [AFTER, at(p, { 'r.mjs': '1' })]), r); assert.deepEqual(faults(repo(t, [BEFORE, at(p, { 'r.mjs': '1' })])), []) }
})
test('the layouts, by the path alone', () => {
    for (const [p, k] of [['v0/v0.1/v0.1.0', 'whole'], ['site/api/v0/v0.2/v0.2.7', 'whole'], ['api/v0/v0.1/x/v0.1.0', 'middle'], ['components/x/v0/v0.1/v0.1.0', 'part'], ['site/api/components/f/x/v0/v0.1/v0.1.0', 'part'], ['tools/v0/v0.1/v0.1.0', 'chain'], ['x/v0/v0.1/v0.1.0', 'named'], ['releases/v0.1.3', 'older'], ['site/v0.1.0', 'older'], ['api/v0/v0.1/v0.2.0', 'broken'], ['api/v0/v0.1.0', 'broken'], ['api/v1/v0.1/v0.1.0', 'broken']]) assert.equal(layout(p).kind, k, p)
})
test('folders that do not fit each other', t => one(repo(t, [AFTER, at('site/api/v0/v0.1/v0.2.0', { 'a.mjs': '1' })]), /do not fit/))
test('an old API at an older layout may stay and have more versions; a new one there is a fault', t => {
    const old = repo(t, [BEFORE, at('site/v0.1.0', { 'a.mjs': '1' })], [AFTER, at('site/v0.1.1', { 'a.mjs': '2' })]); assert.deepEqual(faults(old), []); assert.match(check(old).said[0].what, /older layout.*2 versions/); one(repo(t, [AFTER, at('site/v0.1.0', { 'a.mjs': '1' })]), /a new API at an older layout/)
})
test('a version that changed after its first commit: also when the list was made again, and also when it is not committed yet', t => {
    const again = at(V, { 'a.mjs': "import { b } from './b.mjs'\nexport const a = b", 'b.mjs': 'export const b = 2' }), f = faults(repo(t, [AFTER, GOOD], [AFTER, again])); assert.equal(f.length, 2, JSON.stringify(f)); for (const x of f) assert.match(x, /(b\.mjs|manifest\.json): it changed after the first commit/)
    const dir = repo(t, [AFTER, GOOD]); put(dir, again); assert.equal(faults(dir).length, 2)
})
test('the list: a file that is not in it, one that is gone, a hash that is wrong, and no list', t => {
    one(repo(t, [AFTER, { ...GOOD, [`${V}/c.mjs`]: '1' }]), /c\.mjs: it is not in manifest\.json/); const gone = { ...GOOD }; delete gone[`${V}/b.mjs`]; one(repo(t, [AFTER, gone]), /names it, and it is not there/)
    one(repo(t, [AFTER, { ...GOOD, [`${V}/b.mjs`]: 'export const b = 9' }]), /its hash is not the one/); const none = { ...GOOD }; delete none[`${V}/manifest.json`]; one(repo(t, [AFTER, none]), /no manifest\.json/)
})
test('the three forms of a list that are in use', () => { for (const l of [{ entries: { a: { sha256: 'x' } } }, { files: [{ path: 'a', sha256: 'x' }] }, { sha256: { a: 'x' } }]) assert.deepEqual(named(l), { a: 'x' }); assert.equal(named({ files: 3 }), null); assert.equal(named(null), null) })
test('what a module loads: every way to write it, and not what stands in a comment or in markup', () => {
    assert.deepEqual(loads("import a from './a.mjs'\nimport {\n b } from \"./b.mjs\"; import './c.mjs'\nexport * from './d.mjs'\nconst e = await import('./e.mjs'), f = new URL('./f.wasm', import.meta.url)\n// import x from './no.mjs'\n/* import './no.mjs' */\nconst t = `<button data-do=\"import\">Import</button><p title=\"from\">`"), ['./a.mjs', './b.mjs', './d.mjs', './c.mjs', './e.mjs', './f.wasm'])
})
test('a version that loads from another one, from latest, or by a bare name', t => {
    one(repo(t, [AFTER, at(V, { 'a.mjs': "import '../v0.1.1/b.mjs'" })]), /outside this version/); one(repo(t, [AFTER, at(V, { 'a.mjs': "import 'https://api.example.org/latest/b.mjs'" })]), /may not follow latest/); one(repo(t, [AFTER, at(V, { 'a.mjs': "import x from 'lodash'" })]), /no browser finds/)
    const far = check(repo(t, [AFTER, at(V, { 'a.mjs': "import 'https://api.example.org/v0.1.0/b.mjs'\nel.innerHTML = x" })])).said; assert.deepEqual(far.map(s => s.kind), ['LOOK', 'LOOK'])
})
test('latest: a copy, or the version before; releases.json with another version; a file in no version', t => {
    const two = { ...GOOD, ...at('site/api/v0/v0.1/v0.1.10', { 'a.mjs': '1' }), ...at('site/api/v0/v0.1/v0.1.9', { 'a.mjs': '1' }) }
    one(repo(t, [AFTER, { ...two, 'site/api/latest/a.mjs': 'export const a = 1' }]), /a copy/); one(repo(t, [AFTER, { ...two, 'site/api/latest/a.mjs': "export * from '/api/v0/v0.1/v0.1.9/a.mjs'" }]), /hand on v0\.1\.10/)
    one(repo(t, [AFTER, { ...two, 'site/api/releases.json': '{"current":"v0.1.9"}' }]), /the newest is v0\.1\.10/); one(repo(t, [AFTER, { ...two, 'site/api/helper.mjs': '1' }]), /in no version/)
})
test('what cannot be checked is said, and is not good: no git, a history that is cut, no version at all', t => {
    const dir = mkdtempSync(path.join(tmpdir(), 'api-')); t.after(() => rmSync(dir, { recursive: true, force: true })); put(dir, GOOD); assert.deepEqual(check(dir).said.map(s => s.kind), ['NOT KNOWN'])
    const full = repo(t, [AFTER, GOOD], [AFTER, { x: '1' }]), cut = path.join(dir, 'cut'); execFileSync('git', ['clone', '-q', '--depth', '1', `file://${full}`, cut], { stdio: 'ignore' }); assert.match(check(cut).said[0].what, /cut short/); const chain = repo(t, [BEFORE, { 'tools/v0/v0.1/v0.1.0/a.mjs': '1' }], [AFTER, { x: '1' }]), short = path.join(dir, 'short'); execFileSync('git', ['clone', '-q', '--depth', '1', `file://${chain}`, short], { stdio: 'ignore' }); assert.deepEqual(faults(short), [], 'nobody knows if it is new, so it is no fault'); assert.match(check(repo(t, [AFTER, { x: '1' }])).said[0].what, /nothing was checked/)
})
test('the live address: another file, no file, no access from other sites; only the newest version is asked for', async t => {
    const dir = repo(t, [AFTER, { ...GOOD, ...at('site/api/v0/v0.1/v0.1.1', { 'a.mjs': '1', 'b.mjs': '2', 'c.mjs': '3' }) }]), asked = [], answer = (text, status = 200, open = '*') => new Response(text, { status, headers: open ? { 'access-control-allow-origin': open } : {} })
    const r = await live(dir, 'https://api.example.org/', 'site', async a => { asked.push(a); const f = a.split('/').at(-1); return f === 'a.mjs' ? answer('other') : f === 'b.mjs' ? answer('', 404) : f === 'c.mjs' ? answer('3', 200, null) : answer(f === 'README.md' ? 'What it does' : at('x', { 'a.mjs': '1', 'b.mjs': '2', 'c.mjs': '3' })['x/manifest.json']) })
    assert.ok(asked.every(a => a.startsWith('https://api.example.org/api/v0/v0.1/v0.1.1/'))); assert.equal(r.count, 5); assert.deepEqual(r.said.map(s => [s.kind, s.where.split('/').at(-1)]).sort(), [['FAULT', 'a.mjs'], ['FAULT', 'b.mjs'], ['LOOK', 'c.mjs']])
})
test('a link in a version is a fault, and is never read, also as the list or as releases.json; cut-api refuses it, and a wrong folder loses nothing', t => {
    const dir = repo(t, [AFTER, GOOD]), out = path.join(dir, 'outside.json'); writeFileSync(out, '{"current":"SECRET","parts":{}}'); symlinkSync(out, path.join(dir, V, 'far.mjs')); symlinkSync(out, path.join(dir, 'site/api/releases.json')); const said = check(dir).said; assert.match(said.map(s => s.where + s.what).join(), /far\.mjsa link: not allowed/); assert.doesNotMatch(JSON.stringify(said), /SECRET/)
    const two = repo(t, [AFTER, { x: '1' }]), api = path.join(two, 'site/api'); put(two, { [`${V}/a.mjs`]: '1' }); symlinkSync(out, path.join(two, V, 'far.mjs')); assert.throws(() => cut(api, 'v0.1.0'), /is a link/)
    put(two, { 'other/latest/keep.txt': 'x' }); assert.throws(() => cut(path.join(two, 'other'), 'v0.1.0'), /there is no/); assert.ok(existsSync(path.join(two, 'other/latest/keep.txt')))
})
test('from the command line: 1 with a fault, 0 without', t => {
    const run = d => { try { return [0, execFileSync('node', [new URL('./check-api.mjs', import.meta.url).pathname, d]).toString()] } catch (e) { return [e.status, e.stdout.toString()] } }
    const good = run(repo(t, [AFTER, GOOD])), bad = run(repo(t, [AFTER, { ...GOOD, [`${V}/c.mjs`]: '1' }])); assert.equal(good[0], 0); assert.match(good[1], /1 versions\. Faults: 0/); assert.equal(bad[0], 1); assert.match(bad[1], /^FAULT/)
})
test('cut-api: what it closes has no fault, also with a second version; what is in the history is closed for good', t => {
    const files = { [`${V}/a.mjs`]: 'export const a = 1', [`${V}/part/b.mjs`]: 'export const b = 1', [`${V}/tests/a.test.mjs`]: "import '../a.mjs'", [`${V}/README.md`]: 'x' }, dir = repo(t, [AFTER, { x: '1' }]), api = path.join(dir, 'site/api'), say = () => check(dir).said; put(dir, files)
    cut(api, 'v0.1.0'); assert.equal(cut(api, 'v0.1.0').files, 4, 'again, before it is out'); assert.deepEqual(say(), []); assert.ok(!existsSync(path.join(api, 'latest/tests'))); assert.match(readFileSync(path.join(api, 'latest/part/b.mjs'), 'utf8'), /export \* from '\/api\/v0\/v0\.1\/v0\.1\.0\/part\/b\.mjs'/); git(dir, AFTER, 'add', '-A'); git(dir, AFTER, 'commit', '-qm', 'x')
    assert.throws(() => cut(api, 'v0.1.0'), /closed/); put(dir, Object.fromEntries(Object.entries(files).map(([f, x]) => [f.replace('v0.1.0', 'v0.1.1'), x]))); assert.equal(cut(api, 'v0.1.1').newest, 'v0.1.1'); assert.deepEqual(say(), [])
    put(dir, { 'site/api/v0/v0.1/v0.1.2/a.mjs': 'export default 1' }); assert.throws(() => cut(api, 'v0.1.2'), /default export/); assert.ok(!existsSync(path.join(api, 'v0/v0.1/v0.1.2/manifest.json')), 'nothing is written'); assert.throws(() => cut(api, 'v0.3.0'), /there is no/)
})

/** As cl-4 did it: v0.1.0 is out on origin/dev, and the work goes on, on a branch. Gives the clone. */
function going(t) {
    const files = { [`${V}/size.mjs`]: 'export const size = 1', [`${V}/tests/size.test.mjs`]: "import { test } from 'node:test'; import assert from 'node:assert/strict'; import { size } from '../size.mjs'\ntest('a size', () => assert.ok(size))", [`${V}/README.md`]: 'x' }, far = repo(t, [AFTER, { x: '1' }]); put(far, files); cut(path.join(far, 'site/api'), 'v0.1.0'); git(far, AFTER, 'add', '-A'); git(far, AFTER, 'commit', '-qm', 'v0.1.0'); git(far, AFTER, 'branch', '-M', 'dev'); git(far, AFTER, 'config', 'receive.denyCurrentBranch', 'ignore')
    const near = mkdtempSync(path.join(tmpdir(), 'api-')); t.after(() => rmSync(near, { recursive: true, force: true })); execFileSync('git', ['clone', '-q', far, near], { stdio: 'ignore' }); git(near, AFTER, 'checkout', '-qb', 'work'); return { near, api: path.join(near, 'site/api'), save: () => { git(near, AFTER, 'add', '-A'); git(near, AFTER, 'commit', '-qm', 'x') } }
}
const NEXT = 'v0/v0.1/v0.1.1', kinds = dir => check(dir).said.map(s => s.kind)
test('the next version, from its beginning until it is out: "not closed" while it is made, and closed again after a commit on a branch of one\'s own', t => {
    const { near, api, save } = going(t); assert.deepEqual(kinds(near), []); assert.equal(begin(api, 'v0.1.1'), 'v0.1.0'); assert.ok(!existsSync(path.join(api, NEXT, 'manifest.json'))); assert.deepEqual(kinds(near), ['NOT CLOSED']); save(); assert.deepEqual(kinds(near), ['NOT CLOSED'], 'also when it is committed')
    put(api, { [`${NEXT}/size.mjs`]: 'export const size = 2' }); cut(api, 'v0.1.1'); assert.deepEqual(kinds(near), []); save(); assert.deepEqual(kinds(near), [])
    put(api, { [`${NEXT}/size.mjs`]: 'export const size = 3' }); const s = check(near).said; assert.deepEqual(s.map(x => x.kind), ['NOT CLOSED']); assert.match(s[0].what, /changed after its manifest\.json was made/); cut(api, 'v0.1.1'); save(); assert.deepEqual(kinds(near), [], 'closed again: it was on no published branch')
    git(near, AFTER, 'push', '-q', 'origin', 'work:dev'); git(near, AFTER, 'fetch', '-q'); assert.throws(() => cut(api, 'v0.1.1'), /v0\.1\.1 is out \(on origin\/dev\)/); put(api, { [`${NEXT}/size.mjs`]: 'export const size = 4' }); assert.ok(faults(near).some(f => /it changed after the first commit of this version on origin\/dev/.test(f)))
})
test('a copy made by hand, with the old manifest in it: said as not closed, latest stays with the old one, and cut-api makes a new list', t => {
    const { near, api } = going(t), old = path.join(api, 'v0/v0.1/v0.1.0'); for (const f of ['size.mjs', 'README.md', 'manifest.json', 'tests/size.test.mjs']) put(api, { [`${NEXT}/${f}`]: readFileSync(path.join(old, f), 'utf8') }); const s = check(near).said; assert.deepEqual(s.map(x => x.kind), ['NOT CLOSED']); assert.match(s[0].what, /is the one of v0\.1\.0/); cut(api, 'v0.1.1'); assert.deepEqual(kinds(near), [])
})
test('a version with no manifest on the published branch is a fault, and an old one that was changed is one too, on any branch', t => {
    const { near, api, save } = going(t); begin(api, 'v0.1.1'); save(); git(near, AFTER, 'push', '-q', 'origin', 'work:dev'); git(near, AFTER, 'fetch', '-q'); one(near, /no manifest\.json/); const b = going(t); put(b.api, { 'v0/v0.1/v0.1.0/README.md': 'y' }); b.save(); assert.ok(faults(b.near).length >= 1); assert.throws(() => cut(b.api, 'v0.1.0'), /is out/)
})
test('--published names another branch; a branch that is not there, or that is an option, is refused', t => {
    const { near, api, save } = going(t); begin(api, 'v0.1.1'); save(); assert.equal(check(near, { published: 'work' }).said[0].kind, 'FAULT'); assert.throws(() => check(near, { published: 'gone' }), /no branch gone/); assert.throws(() => cut(api, 'v0.1.1', { published: '--output=x' }), /name of a branch/)
})
test('begin: not over a version that is there, not without one before it; a part begins by itself', t => {
    const { api } = going(t); assert.throws(() => begin(api, 'v0.1.0'), /there already/); assert.throws(() => begin(api, 'v0.0.1'), /no closed version before/); assert.throws(() => begin(api, 'v0.1.1', { part: '../x' }), /there is no/); const m = many(t); assert.equal(begin(m.api, 'v0.2.0', { part: 'core/zip' }), 'v0.1.1'); assert.ok(existsSync(path.join(m.api, 'core/zip/v0/v0.2/v0.2.0/zip.mjs'))); assert.deepEqual(check(m.dir).said.map(s => s.kind), ['NOT CLOSED'])
})
test('the tests of the new version on the code of the old one: red there when they show the repair, green when they do not; and nothing is left or changed', t => {
    const { near, api } = going(t), clean = () => execFileSync('git', ['-C', near, 'status', '--porcelain', '--', 'site/api/v0/v0.1/v0.1.0']).toString(); begin(api, 'v0.1.1'); assert.deepEqual(testsOn(api, 'v0.1.1', 'v0.1.0'), { own: true, old: true })
    put(api, { [`${NEXT}/size.mjs`]: 'export const size = 2', [`${NEXT}/tests/size.test.mjs`]: "import { test } from 'node:test'; import assert from 'node:assert/strict'; import { size } from '../size.mjs'\ntest('two', () => assert.equal(size, 2))" }); assert.deepEqual(testsOn(api, 'v0.1.1', 'v0.1.0'), { own: true, old: false }); assert.equal(clean(), ''); assert.throws(() => testsOn(api, 'v0.1.1', 'v0.0.9'), /there is no/)
})
test('--tests-on does not start where CI is set, unless one says so; and not with a link anywhere in the API', t => {
    const { near, api } = going(t); begin(api, 'v0.1.1'); const mark = path.join(near, 'ran'), run = (env, ...more) => { try { return [0, execFileSync('node', [new URL('./cut-api.mjs', import.meta.url).pathname, api, 'v0.1.1', '--tests-on', 'v0.1.0', ...more], { env: { ...process.env, CI: '', ...env }, stdio: 'pipe' }).toString()] } catch (e) { return [e.status, e.stdout.toString() + e.stderr] } }
    put(api, { [`${NEXT}/tests/size.test.mjs`]: `import { writeFileSync } from 'node:fs'; writeFileSync(${JSON.stringify(mark)}, 'x')` }); const no = run({ CI: 'true' }); assert.equal(no[0], 2); assert.match(no[1], /CI is set, so it does not start/); assert.ok(!existsSync(mark), 'nothing ran'); assert.match(run({ CI: 'true' }, '--i-run-this-code')[1], /The tests of v0\.1\.1/); assert.ok(existsSync(mark)); rmSync(mark)
    symlinkSync('/etc', path.join(api, 'far')); assert.match(run({})[1], /is a link/); assert.ok(!existsSync(mark), 'nothing ran')
})
