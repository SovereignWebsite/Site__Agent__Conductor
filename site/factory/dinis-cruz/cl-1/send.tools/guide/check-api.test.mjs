/* The tests of check-api.mjs, on small repositories that they make themselves.  node --test check-api.test.mjs */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { check, layout, named, loads, live } from './check-api.mjs'
import { cut } from './cut-api.mjs'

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
test('components with versions of their own: nothing is said', t => { assert.deepEqual(check(repo(t, [AFTER, { ...at('site/api/v0/v0.1/reader/v0.1.0', { 'r.mjs': 'export const r = 1' }), ...at('site/api/v0/v0.1/reader/v0.1.1', { 'r.mjs': 'export const r = 2' }), ...at('site/api/v0/v0.1/writer/v0.1.0', { 'w.mjs': 'export const w = 1' }) }])).said, []) })
test('the layouts, by the path alone', () => {
    for (const [p, k] of [['v0/v0.1/v0.1.0', 'whole'], ['site/api/v0/v0.2/v0.2.7', 'whole'], ['api/v0/v0.1/x/v0.1.0', 'component'], ['components/x/v0/v0.1/v0.1.0', 'named'], ['releases/v0.1.3', 'older'], ['site/v0.1.0', 'older'], ['api/v0/v0.1/v0.2.0', 'broken'], ['api/v0/v0.1.0', 'broken'], ['api/v1/v0.1/v0.1.0', 'broken']]) assert.equal(layout(p).kind, k, p)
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
    const full = repo(t, [AFTER, GOOD], [AFTER, { x: '1' }]), cut = path.join(dir, 'cut'); execFileSync('git', ['clone', '-q', '--depth', '1', `file://${full}`, cut], { stdio: 'ignore' }); assert.match(check(cut).said[0].what, /cut short/); assert.match(check(repo(t, [AFTER, { x: '1' }])).said[0].what, /nothing was checked/)
})
test('the live address: another file, no file, no access from other sites; only the newest version is asked for', async t => {
    const dir = repo(t, [AFTER, { ...GOOD, ...at('site/api/v0/v0.1/v0.1.1', { 'a.mjs': '1', 'b.mjs': '2', 'c.mjs': '3' }) }]), asked = [], answer = (text, status = 200, open = '*') => new Response(text, { status, headers: open ? { 'access-control-allow-origin': open } : {} })
    const r = await live(dir, 'https://api.example.org/', 'site', async a => { asked.push(a); const f = a.split('/').at(-1); return f === 'a.mjs' ? answer('other') : f === 'b.mjs' ? answer('', 404) : f === 'c.mjs' ? answer('3', 200, null) : answer(f === 'README.md' ? 'What it does' : at('x', { 'a.mjs': '1', 'b.mjs': '2', 'c.mjs': '3' })['x/manifest.json']) })
    assert.ok(asked.every(a => a.startsWith('https://api.example.org/api/v0/v0.1/v0.1.1/'))); assert.equal(r.count, 5); assert.deepEqual(r.said.map(s => [s.kind, s.where.split('/').at(-1)]).sort(), [['FAULT', 'a.mjs'], ['FAULT', 'b.mjs'], ['LOOK', 'c.mjs']])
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
