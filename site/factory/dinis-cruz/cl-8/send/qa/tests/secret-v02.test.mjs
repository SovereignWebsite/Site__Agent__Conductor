/* secret-v02.test.mjs: acceptance tests for spec v0.2 (cell/specs/2026-12-05__secret-sharing.md, 6c9a566), board S-11,
 * by cl-8.send.qa@dinis. Three groups:
 *   B-  padding (spec 7): what the server can learn from sizes, with client v0.1.1 as published
 *   C-  H2 key check (spec 4 H2): id derived from the key, wrong key refused before any download
 *   D-  the state table (spec 5) run on info objects shaped as the REAL API returns them
 *       (SGraph-AI__App__Send 522192c, Transfer__Service.get_transfer_info), not the in-memory API
 * The page code does not exist yet, so padTo, h2Id and stateFor below are the spec's rules written as reference
 * functions; the page's own functions must pass the same cases.
 *
 *   SEND_API=<clone of SGit-AI__Website__Send__API>/releases/v0.1.1 node --test tests/secret-v02.test.mjs
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import crypto from 'node:crypto'
import { pathToFileURL } from 'node:url'

const REL = process.env.SEND_API
if (!REL) throw new Error('set SEND_API to releases/v0.1.1 of a clone of SGit-AI__Website__Send__API')
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const { startServer }   = await imp('tests/server.mjs')
const { SendTransfers } = await imp('send/send-transfers.js')
const sc                = await imp('send/send-crypto.js')
const { wrap }          = await imp('send/send-envelope.js')

const enc = s => new TextEncoder().encode(s)
const HOUR = 3600 * 1000
async function srv() { const token = 'qa-' + Date.now(); const s = await startServer({ token }); return { s, api: new SendTransfers({ endpoint: s.base, accessToken: token }) } }

// spec 7: buckets of 1 KiB, then powers of two
function bucket(n) { let b = 1024; while (b < n) b *= 2; return b }
function padTo(bytes) { const out = new Uint8Array(bucket(bytes.length)); out.set(bytes); return out }

// --- B: padding --------------------------------------------------------------------------------------------------

test('B-01 v0.1.1 send() reports file_size_bytes as the exact length of the bytes passed: the page must pad before send(), or the server learns the length', async () => {
    const { s, api } = await srv()
    try {
        const r = await api.send({ bytes: enc('hunter2'), maxDownloads: 1, expiresAt: Date.now() + HOUR })
        assert.equal((await api.info(r.transferId)).file_size_bytes, 7)
        const p = await api.send({ bytes: padTo(enc('hunter2')), maxDownloads: 1, expiresAt: Date.now() + HOUR })
        assert.equal((await api.info(p.transferId)).file_size_bytes, 1024)
    } finally { await s.close() }
})

test('B-02 FINDING: padding only the secret leaves the note (and any meta) outside the padding; the stored ciphertext size then reveals the note length', async () => {
    const { s, api } = await srv()
    try {
        const body = padTo(enc('same secret'))
        const a = await api.send({ bytes: body, meta: { kind: 'secret', note: 'hi' }, maxDownloads: 1 })
        const b = await api.send({ bytes: body, meta: { kind: 'secret', note: 'x'.repeat(300) }, maxDownloads: 1 })
        const sa = s.transfers.get(a.transferId).payload.length, sb = s.transfers.get(b.transferId).payload.length
        assert.notEqual(sa, sb, 'sizes differ by the note length')
        assert.equal(sb - sa, 298)
    } finally { await s.close() }
})

test('B-03 the fix: pad the whole envelope (meta and secret) to the bucket; two secrets with different notes and lengths in one bucket store the same size', async () => {
    const { s, api } = await srv()
    try {
        const sizes = []
        for (const [secret, note] of [['a', 'hi'], ['a much longer password 123!', 'x'.repeat(300)]]) {
            const plain = padTo(wrap({ kind: 'secret', note }, enc(secret)))            // real length recoverable from the envelope header
            const key = await sc.generateKey()
            const ct = await sc.encryptBytes(key, plain)
            const c = await api.create({ fileSizeBytes: plain.length, maxDownloads: 1 })
            await api.upload(c.transfer_id, ct); await api.complete(c.transfer_id)
            sizes.push([(await api.info(c.transfer_id)).file_size_bytes, s.transfers.get(c.transfer_id).payload.length])
        }
        assert.deepEqual(sizes[0], sizes[1])
    } finally { await s.close() }
})

test('B-04 content type: send() sends application/octet-stream unless told otherwise, so info does not say "secret"', async () => {
    const { s, api } = await srv()
    try {
        const r = await api.send({ bytes: padTo(enc('x')), meta: { kind: 'secret' }, maxDownloads: 1 })
        const i = await api.info(r.transferId)
        assert.equal(i.content_type_hint, 'application/octet-stream')
        assert.ok(!JSON.stringify(i).toLowerCase().includes('secret'))
    } finally { await s.close() }
})

// --- C: H2 key check ---------------------------------------------------------------------------------------------

// spec v0.2 H2 and client-v0-1-2 plan: the label as UTF-8 (21 bytes), then the 32 raw key bytes (not the base64url string)
const h2Id = key => crypto.createHash('sha256').update(Buffer.concat([Buffer.from('send.sgit.ai/h2-id/v1', 'utf8'), Buffer.from(key, 'base64url')])).digest('hex').slice(0, 12)
async function sendH2(api, secret) {
    const key = await sc.generateKey(), keyString = await sc.exportKey(key)
    const id = h2Id(keyString)
    const ct = await sc.encryptBytes(key, padTo(wrap({ kind: 'secret' }, enc(secret))))
    await api.create({ transferId: id, fileSizeBytes: 1024, maxDownloads: 1, expiresAt: Date.now() + HOUR })
    await api.upload(id, ct); await api.complete(id)
    return { id, keyString }
}
const keyMatches = (linkId, typed) => sc.isKeyString(typed.trim()) && h2Id(typed.trim()) === linkId

test('C-01 H2: the right key matches the link id and opens the secret', async () => {
    const { s, api } = await srv()
    try {
        const { id, keyString } = await sendH2(api, 'pw')
        assert.ok(keyMatches(id, keyString))
        assert.ok(keyMatches(id, '  ' + keyString + '\n'), 'surrounding white space is trimmed')
        await api.receive({ transferId: id, keyString })
    } finally { await s.close() }
})

test('C-02 H2: a wrong well-formed key, a key with one character changed, and a malformed key are all refused before any download (download_count 0)', async () => {
    const { s, api } = await srv()
    try {
        const { id, keyString } = await sendH2(api, 'pw')
        const other = await sc.exportKey(await sc.generateKey())
        const flipped = keyString.slice(0, 10) + (keyString[10] === 'A' ? 'B' : 'A') + keyString.slice(11)
        for (const typed of [other, flipped, keyString.slice(0, 42), 'not a key', '']) assert.equal(keyMatches(id, typed), false, typed)
        assert.equal((await api.info(id)).download_count, 0)
    } finally { await s.close() }
})

test('C-03 H2: a link whose id was altered refuses even the right key ("this key does not match this link"), with no download', async () => {
    const { s, api } = await srv()
    try {
        const { id, keyString } = await sendH2(api, 'pw')
        const altered = (id[0] === 'a' ? 'b' : 'a') + id.slice(1)
        assert.equal(keyMatches(altered, keyString), false)
        assert.equal((await api.info(id)).download_count, 0)
    } finally { await s.close() }
})

test('C-04 H2: the derived id fits the real API\'s client-chosen id rule (^[a-f0-9]{12}$, Routes__Transfers.py create)', async () => {
    for (let i = 0; i < 50; i++) assert.match(h2Id(await sc.exportKey(await sc.generateKey())), /^[a-f0-9]{12}$/)
})

// --- D: state table on real-API info shapes ----------------------------------------------------------------------

// spec v0.2 section 5, in its order. httpStatus 404 means info answered 404.
function stateFor(info, httpStatus = 200) {
    if (httpStatus === 404) return 'not found'
    if (info.status === 'pending') return 'not ready'
    if (info.status === 'deleted') return 'S9 deleted'
    if (info.is_expired) return 'S8 expired'
    if (info.status === 'exhausted' || (info.max_downloads > 0 && info.downloads_remaining === 0)) return 'S7 viewed'
    return 'S4 holding'
}
// shaped as Transfer__Service.get_transfer_info returns (522192c); no auto_delete, no revocable
const real = (o = {}) => ({ transfer_id: 'a1b2c3d4e5f6', status: 'completed', file_size_bytes: 1024, content_type_hint: 'application/octet-stream',
                            created_at: '2026-12-05T01:00:00Z', download_count: 0, max_downloads: 1, expires_at: Date.now() + HOUR,
                            downloads_remaining: 1, is_expired: false, ...o })

test('D-01 each real status maps to its screen', () => {
    assert.equal(stateFor(null, 404), 'not found')
    assert.equal(stateFor(real({ status: 'pending' })), 'not ready')
    assert.equal(stateFor(real({ status: 'deleted' })), 'S9 deleted')
    assert.equal(stateFor(real({ is_expired: true, expires_at: Date.now() - 1 })), 'S8 expired')
    assert.equal(stateFor(real({ status: 'exhausted', download_count: 1, downloads_remaining: 0 })), 'S7 viewed')
    assert.equal(stateFor(real()), 'S4 holding')
})

test('D-02 viewed without auto_delete: status stays "completed" but downloads_remaining 0 means S7', () => {
    assert.equal(stateFor(real({ download_count: 3, max_downloads: 3, downloads_remaining: 0 })), 'S7 viewed')
})

test('D-03 unlimited views: the real API returns downloads_remaining 0 when max_downloads is 0, which must not read as viewed', () => {
    assert.equal(stateFor(real({ max_downloads: 0, downloads_remaining: 0, download_count: 5 })), 'S4 holding')
})

test('D-04 deleted wins over expired and viewed (a kill is the sender\'s act and says so)', () => {
    assert.equal(stateFor(real({ status: 'deleted', is_expired: true })), 'S9 deleted')
})

test('D-05 FINDING (spec order): a secret viewed and then past its expiry shows S8 "expired", not S7 "already viewed", so the person is not told it was read', () => {
    const viewedThenExpired = real({ status: 'exhausted', download_count: 1, downloads_remaining: 0, is_expired: true, expires_at: Date.now() - 1 })
    assert.equal(stateFor(viewedThenExpired), 'S8 expired')     // records the spec as written; QA recommends exhausted before is_expired (review F12)
})

test('D-06 a spent secret: the v0.1.1 in-memory info falls through to S4 (no status exhausted, no downloads_remaining), why L2 needs a real-like double; on a real-like server it is S7', async () => {
    const { s, api } = await srv()
    try {
        const r = await api.send({ bytes: padTo(enc('x')), maxDownloads: 1, expiresAt: Date.now() + HOUR })
        await api.receive({ transferId: r.transferId, keyString: r.keyString })
        const i = await api.info(r.transferId)
        if ('downloads_remaining' in i) { assert.equal(stateFor(i), 'S7 viewed'); return }       // a real-like server (v0.1.2's): the table works
        assert.equal(stateFor(i), 'S4 holding')
    } finally { await s.close() }
})

test('C-05 security S-10 conditions: (1) one character changed is refused with no request at all; (2) a key from another H2 secret is refused; (3) the id the server holds equals the derivation and is 12 lowercase hex', async () => {
    const { s, api } = await srv()
    try {
        const a = await sendH2(api, 'first'), b = await sendH2(api, 'second')
        assert.equal(s.transfers.has(a.id), true)
        assert.equal(a.id, h2Id(a.keyString)); assert.match(a.id, /^[a-f0-9]{12}$/)
        const before = s.log.length
        const flipped = a.keyString.slice(0, 20) + (a.keyString[20] === 'A' ? 'B' : 'A') + a.keyString.slice(21)
        assert.equal(keyMatches(a.id, flipped), false)
        assert.equal(keyMatches(a.id, b.keyString), false)
        assert.equal(s.log.length, before, 'the key check makes no request')
        assert.equal((await api.info(a.id)).download_count, 0)
    } finally { await s.close() }
})
