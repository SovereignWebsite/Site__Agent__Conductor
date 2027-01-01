/* S-9: tests from the v0.1.2 plan, section 4 (cell/specs/2026-12-05__client-v0-1-2.md), run against both in-memory
 * APIs: the one matched to SG/Send 522192c (SERVER=real, default) and v0.1.1's own (SERVER=v011). No live calls.
 *   bash stage.sh <clone at 1c9056b> <stage>;  STAGE=<stage> SERVER=real node --test s9-secret.test.mjs
 */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import nodeCrypto from 'node:crypto'
import { pathToFileURL } from 'node:url'

const STAGE = process.env.STAGE; if (!STAGE) throw new Error('set STAGE (see stage.sh)')
const REAL  = (process.env.SERVER || 'real') === 'real'
const imp = p => import(pathToFileURL(path.join(STAGE, p)).href)
const { startServer } = await imp(REAL ? 'tests/server-real.mjs' : 'tests/server.mjs')
const { SendTransfers, TransferError } = await imp('send/send-transfers.js')
const { parseFragment } = await imp('send/send-link.js')
const S = await imp('send/send-secret.js')

const SECRET = ['sk', 'test-0123456789abcdef-not-a-real-key'].join('-'), NOTE = 'for staging'
const DAY = 86400e3
let s, sender, anon
before(async () => { s = await startServer(); sender = new SendTransfers({ endpoint: s.base, accessToken: s.token }); anon = new SendTransfers({ endpoint: s.base }) })
after(async () => { await s.close() })
const send = (o = {}) => S.sendSecret({ transfers: sender, text: SECRET, expiresAt: Date.now() + DAY, ...o })
const open = (r, o = {}) => S.openSecret({ transfers: anon, transferId: r.transferId, keyString: r.keyString, ...o })
const count = async id => (await anon.info(id)).download_count
const killer = () => REAL ? anon : sender                                    // v0.1.1's in-memory delete wants the token (D-F1)

test('4.1 round trip: with and without a note, 0 and 1 byte, each bucket edge; over 64 KiB refused', async () => {
    const overhead = n => 7 + 4 + JSON.stringify({ kind: 'secret', v: 1, len: n }).length
    for (const n of [0, 1, 1024 - overhead(1013), 1024 - overhead(1013) + 1, 65536 - overhead(65000)]) {
        const bytes = new Uint8Array(n).map((_, i) => (i * 7) % 256)
        const r = await S.sendSecret({ transfers: sender, bytes, expiresAt: Date.now() + DAY })
        const got = await open(r)
        assert.equal(got.kind, 'secret'); assert.deepEqual(got.bytes, bytes); assert.equal(got.note, '')
    }
    const r = await send({ note: NOTE })
    assert.deepEqual([(await open(r)).text, (await S.readState(anon, r.transferId)).state], [SECRET, REAL ? 'viewed' : 'ready'])
    await assert.rejects(S.sendSecret({ transfers: sender, bytes: new Uint8Array(65536 - overhead(65536) + 1), expiresAt: Date.now() + DAY }), e => e.code === 'ETOOLARGE')
})

test('4.2 the server sees only octet-stream and a bucket: 3 and 900 bytes look the same', async () => {
    const a = await send({ text: 'abc' }), b = await send({ text: 'y'.repeat(900), note: NOTE })
    const [ia, ib] = [await anon.info(a.transferId), await anon.info(b.transferId)]
    assert.deepEqual([ia.file_size_bytes, ib.file_size_bytes, a.bucket, b.bucket], [1024, 1024, 1024, 1024])
    assert.equal(ia.content_type_hint, 'application/octet-stream')
    assert.equal(s.transfers.get(a.transferId).payload.length, s.transfers.get(b.transferId).payload.length)
})

test('4.3 id vectors: 12 hex from SHA-256(label || 32 raw key bytes); matches an independent computation', async () => {
    const vec = keyBytes => nodeCrypto.createHash('sha256').update(Buffer.concat([Buffer.from('send.sgit.ai/h2-id/v1', 'utf8'), Buffer.from(keyBytes)])).digest('hex').slice(0, 12)
    for (const fill of [0x00, 0xff]) {
        const keyString = Buffer.alloc(32, fill).toString('base64url')
        // checkKey passes only for the vector id: the derivation is the one written in the plan
        assert.equal(await S.checkKey(vec(Buffer.alloc(32, fill)), keyString), keyString)
    }
    const r = await send()
    assert.match(r.transferId, /^[a-f0-9]{12}$/)
    assert.equal(r.transferId, vec(Buffer.from(r.keyString, 'base64url')))
    assert.equal(S.idForKey, undefined, 'idForKey is not exported')
})

test('4.4 checkKey refuses a mistyped key and another secret key before download; count stays 0', async () => {
    const r = await send(), other = await send()
    const typo = (r.keyString[0] === 'A' ? 'B' : 'A') + r.keyString.slice(1)
    for (const k of [typo, other.keyString]) await assert.rejects(open(r, { keyString: k, keyTyped: true }), e => e.code === 'EKEYMISMATCH')
    await assert.rejects(open(r, { keyString: r.keyString.slice(0, 40), keyTyped: true }), e => e.code === 'EKEYSHAPE')
    assert.equal(await count(r.transferId), 0, 'D-F5 fixed')
    const spaced = r.keyString.slice(0, 20) + ' \n' + r.keyString.slice(20)
    assert.equal((await open(r, { keyString: spaced, keyTyped: true })).text, SECRET, 'spaces and line breaks removed')
})

test('4.5 one view: second open EGONE, state viewed, payload gone (real)', async () => {
    const r = await send()
    assert.equal((await S.readState(anon, r.transferId)).state, 'ready')
    await open(r)
    await assert.rejects(open(r), e => e.code === 'EGONE')
    const st = await S.readState(anon, r.transferId)
    if (REAL) { assert.equal(st.state, 'viewed'); assert.equal(s.transfers.get(r.transferId).payload, null) }
    else assert.equal(st.state, 'ready', 'v0.1.1 in-memory info has no downloads_remaining or exhausted: the real-only map cannot see it (D-F3)')
})

test('4.6 expiry: state expired without a download (real); v0.1.1 has no is_expired', async () => {
    const r = await send({ expiresAt: Date.now() - 1000 })
    assert.equal((await S.readState(anon, r.transferId)).state, REAL ? 'expired' : 'ready')
    assert.equal(await count(r.transferId), 0)
    await assert.rejects(open(r), e => e.code === 'EGONE')
})

test('4.7 kill without the access token; state deleted; second kill already-gone; wrong secret refused', async () => {
    const r = await send()
    assert.equal((await S.killSecret(killer(), r.transferId, 'x'.repeat(32))).outcome, 'wrong-kill-secret')
    assert.equal((await S.killSecret(killer(), r.transferId, r.deleteSecret)).outcome, 'killed')
    assert.equal((await S.readState(anon, r.transferId)).state, REAL ? 'deleted' : 'not-found')
    assert.equal((await S.killSecret(killer(), r.transferId, r.deleteSecret)).outcome, REAL ? 'already-gone' : 'not-found')
    await assert.rejects(open(r), e => e.code === 'ENOTFOUND')
    if (REAL) { const viewed = await send(); await open(viewed); assert.equal((await S.killSecret(anon, viewed.transferId, viewed.deleteSecret)).outcome, 'already-gone') }
})

test('4.8 each row of the state table from a hand-made info', () => {
    const base = { status: 'completed', download_count: 0, max_downloads: 1, downloads_remaining: 1, is_expired: false, expires_at: 5 }
    const rows = [[{ status: 'pending' }, 'not-ready'], [{ status: 'deleted', is_expired: true }, 'deleted'], [{ is_expired: true }, 'expired'], [{ is_expired: true, status: 'exhausted', downloads_remaining: 0 }, 'viewed'],
                  [{ status: 'exhausted', downloads_remaining: 0 }, 'viewed'], [{ downloads_remaining: 0, download_count: 1 }, 'viewed'],
                  [{}, 'ready'], [{ max_downloads: 0, downloads_remaining: 0 }, 'ready']]
    for (const [o, want] of rows) assert.equal(S.stateOf({ ...base, ...o }).state, want, JSON.stringify(o))
    assert.deepEqual(S.stateOf({ ...base, max_downloads: 3, downloads_remaining: 2, download_count: 1 }), { state: 'ready', downloadCount: 1, viewsLeft: 2, expiresAt: 5 })
    assert.equal(S.stateOf({ ...base, max_downloads: 0 }).viewsLeft, null)
})

test('4.9 a 409 on the id means a new key and a new id; three 409s is EIDTAKEN', async () => {
    const ids = []; let refuse = 1
    const flaky = { create: async o => { ids.push(o.transferId); if (refuse-- > 0) throw new TransferError('EHTTP', '409', 409); return sender.create(o) },
                    upload: (...a) => sender.upload(...a), complete: (...a) => sender.complete(...a) }
    const r = await S.sendSecret({ transfers: flaky, text: SECRET, expiresAt: Date.now() + DAY })
    assert.equal(ids.length, 2); assert.notEqual(ids[0], ids[1]); assert.equal(r.transferId, ids[1])
    assert.equal((await open(r)).text, SECRET)
    const always = { create: async () => { throw new TransferError('EHTTP', '409', 409) } }
    await assert.rejects(S.sendSecret({ transfers: always, text: SECRET, expiresAt: Date.now() + DAY }), e => e.code === 'EIDTAKEN')
})

test('a secret needs at least one view and an expiry; allow_recreate is never sent', async () => {
    await assert.rejects(send({ maxDownloads: 0 }), e => e.code === 'EVIEWS')
    await assert.rejects(send({ expiresAt: 0 }), e => e.code === 'EEXPIRY')
    const seen = []; const spy = { create: async o => { seen.push(o); return sender.create(o) }, upload: (...a) => sender.upload(...a), complete: (...a) => sender.complete(...a) }
    await S.sendSecret({ transfers: spy, text: SECRET, expiresAt: Date.now() + DAY })
    assert.ok(!('allowRecreate' in seen[0]) && seen[0].autoDelete === true && /^[a-f0-9]{64}$/.test(seen[0].deleteAuthHash))
})

test('a file link opened by openSecret comes back as a file; links and kill links', async () => {
    const f = await sender.send({ bytes: 'a file', filename: 'a.txt' })
    const got = await S.openSecret({ transfers: anon, transferId: f.transferId, keyString: f.keyString })
    assert.deepEqual([got.kind, got.filename], ['file', 'a.txt'])
    const r = await send()
    const L = S.secretLinks({ openUrl: 'https://send.sgit.ai/open/', killUrl: 'https://send.sgit.ai/kill/', ...r, keySeparate: true })
    assert.equal(L.share, `https://send.sgit.ai/open/#${r.transferId}`); assert.equal(L.key, r.keyString)
    assert.deepEqual(S.parseKillFragment(L.kill), { transferId: r.transferId, deleteSecret: r.deleteSecret })
    assert.equal(parseFragment(L.kill).kind, 'unknown', 'a kill link pasted into the open page is not a share link')
    assert.equal(S.parseKillFragment(S.secretLinks({ openUrl: 'https://x/', killUrl: 'https://x/k', ...r }).share), null)
})

test('not found and offline', async () => {
    assert.equal((await S.readState(anon, 'abcdefabcdef')).state, 'not-found')
    assert.equal((await S.readState(new SendTransfers({ endpoint: 'http://127.0.0.1:9' }), 'abcdefabcdef')).state, 'offline')
})

test('nothing secret in the server log or storage', async () => {
    const r = await send({ note: NOTE }); await open(r)
    const log = s.log.join('\n')
    for (const v of [SECRET, NOTE, r.keyString, r.deleteSecret]) assert.ok(!log.includes(v))
    for (const [, t] of s.transfers) if (t.payload) { const p = Buffer.from(t.payload); assert.ok(!p.includes(Buffer.from(SECRET)) && !p.includes(Buffer.from(NOTE))) }
})
