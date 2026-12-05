/* secret-v012.test.mjs: QA's tests of the client v0.1.2 candidate's secret module (send/send-secret.js), board S-15,
 * by cl-8.send.qa@dinis. Candidate: cl-8.send.dev's patch dev/s9/v0.1.2/ on SGit-AI__Website__Send__API 1c9056b,
 * applied in a local clone only. Runs against that release's own in-memory server (matched to the real API 522192c).
 * Skips everything when SEND_API points at a release without send-secret.js.
 *
 *   SEND_API=<clone with the patch>/releases/v0.1.2 node --test tests/secret-v012.test.mjs
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const REL = process.env.SEND_API
if (!REL) throw new Error('set SEND_API to a release folder')
const has = fs.existsSync(path.join(REL, 'send/send-secret.js'))
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const HOUR = 3600 * 1000, DAY = 24 * HOUR
const T = has ? test : test.skip

let S, startServer, SendTransfers, link
if (has) {
    S = await imp('send/send-secret.js');
    ({ startServer } = await imp('tests/server.mjs'));
    ({ SendTransfers } = await imp('send/send-transfers.js'))
    link = await imp('send/send-link.js')
}
async function srv() { const token = 'qa-' + Date.now(); const s = await startServer({ token }); return { s, api: new SendTransfers({ endpoint: s.base, accessToken: token }), token } }
const send = (api, o = {}) => S.sendSecret({ transfers: api, text: 'pa55 wörd\n🔑', note: 'for QA', maxDownloads: 1, expiresAt: Date.now() + DAY, ...o })
const flip = k => k.slice(0, 20) + (k[20] === 'A' ? 'B' : 'A') + k.slice(21)

T('E-01 sizes: the server sees a bucket size and application/octet-stream; different secrets and notes in one bucket store the same size (QA F11 fixed)', async () => {
    const { s, api } = await srv()
    try {
        const a = await send(api, { text: 'a', note: '' })
        const b = await send(api, { text: 'a much longer password 123!', note: 'x'.repeat(300) })
        const ia = await api.info(a.transferId), ib = await api.info(b.transferId)
        assert.equal(ia.file_size_bytes, 1024); assert.equal(ib.file_size_bytes, 1024)
        assert.equal(ia.content_type_hint, 'application/octet-stream')
        assert.equal(s.transfers.get(a.transferId).payload.length, s.transfers.get(b.transferId).payload.length)
    } finally { await s.close() }
})

T('E-02 round trip: text with new lines, Unicode and emoji, and the note, come back exactly', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        const o = await S.openSecret({ transfers: api, transferId: r.transferId, keyString: r.keyString })
        assert.equal(o.kind, 'secret'); assert.equal(o.text, 'pa55 wörd\n🔑'); assert.equal(o.note, 'for QA')
    } finally { await s.close() }
})

T('E-03 H2 key check (security S-10): right key with spaces and line breaks passes; one character changed, another secret\'s key, short and empty keys refused; no request made; download_count 0', async () => {
    const { s, api } = await srv()
    try {
        const a = await send(api), b = await send(api)
        assert.match(a.transferId, /^[a-f0-9]{12}$/)
        assert.equal(await S.checkKey(a.transferId, ' ' + a.keyString.slice(0, 20) + '\n' + a.keyString.slice(20) + ' '), a.keyString)
        const before = s.log.length
        for (const [k, code] of [[flip(a.keyString), 'EKEYMISMATCH'], [b.keyString, 'EKEYMISMATCH'], [a.keyString.slice(0, 42), 'EKEYSHAPE'], ['', 'EKEYSHAPE']])
            await assert.rejects(S.checkKey(a.transferId, k), e => e.code === code, k)
        assert.equal(s.log.length, before)
        await assert.rejects(S.openSecret({ transfers: api, transferId: a.transferId, keyString: flip(a.keyString), keyTyped: true }), e => e.code === 'EKEYMISMATCH')
        assert.equal((await api.info(a.transferId)).download_count, 0)
    } finally { await s.close() }
})

T('E-04 V1 fixed (dev 1e95643): a key from the link is checked against the id too; a damaged link (one key or id character changed) is EKEYMISMATCH with no request made and download_count 0', async () => {
    const { s, api } = await srv()
    try {
        const a = await send(api)
        const id2 = (a.transferId[0] === 'a' ? 'b' : 'a') + a.transferId.slice(1)
        const before = s.log.length
        await assert.rejects(S.openSecret({ transfers: api, transferId: a.transferId, keyString: flip(a.keyString) }), e => e.code === 'EKEYMISMATCH' && /nothing was spent/.test(e.message))
        await assert.rejects(S.openSecret({ transfers: api, transferId: id2, keyString: a.keyString }), e => e.code === 'EKEYMISMATCH')
        assert.equal(s.log.length, before, 'no request')
        assert.equal(await S.isSecretLink(a.transferId, a.keyString), true)
        assert.equal(await S.isSecretLink(a.transferId, flip(a.keyString)), false)
        assert.equal((await api.info(a.transferId)).download_count, 0)
    } finally { await s.close() }
})

T('E-05 readState never downloads: ten reads leave download_count 0 (previewer safety)', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        for (let i = 0; i < 10; i++) assert.equal((await S.readState(api, r.transferId)).state, 'ready')
        assert.equal((await api.info(r.transferId)).download_count, 0)
    } finally { await s.close() }
})

T('E-06 state table on the matched server: ready, viewed, deleted, expired, not found, offline', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        await S.openSecret({ transfers: api, transferId: r.transferId, keyString: r.keyString })
        assert.equal((await S.readState(api, r.transferId)).state, 'viewed')
        const k = await send(api)
        await S.killSecret({ transfers: api, transferId: k.transferId, deleteSecret: k.deleteSecret })
        assert.equal((await S.readState(api, k.transferId)).state, 'deleted')
        const e = await send(api, { expiresAt: Date.now() + 200 })
        await new Promise(ok => setTimeout(ok, 350))
        assert.equal((await S.readState(api, e.transferId)).state, 'expired')
        assert.equal((await S.readState(api, 'abcdefabcdef')).state, 'not-found')
        assert.equal((await S.readState(new SendTransfers({ endpoint: 'http://127.0.0.1:9' }), r.transferId)).state, 'offline')
    } finally { await s.close() }
})

T('E-07 viewed then expired reads as viewed, not expired (QA F12 fixed)', () => {
    const info = { status: 'exhausted', download_count: 1, max_downloads: 1, downloads_remaining: 0, is_expired: true, expires_at: Date.now() - 1 }
    assert.equal(S.stateOf(info).state, 'viewed')
    assert.equal(S.stateOf({ ...info, status: 'deleted' }).state, 'deleted')
    assert.equal(S.stateOf({ status: 'completed', max_downloads: 3, download_count: 1, downloads_remaining: 2, is_expired: false }).viewsLeft, 2)
})

T('E-08 kill outcomes: killed, then already-gone; wrong kill secret; not found; and the kill works with no access token', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        const noToken = new SendTransfers({ endpoint: s.base })
        assert.equal((await S.killSecret({ transfers: noToken, transferId: r.transferId, deleteSecret: 'x'.repeat(32) })).outcome, 'wrong-kill-secret')
        assert.equal((await S.killSecret({ transfers: noToken, transferId: r.transferId, deleteSecret: r.deleteSecret })).outcome, 'killed')
        assert.equal((await S.killSecret({ transfers: noToken, transferId: r.transferId, deleteSecret: r.deleteSecret })).outcome, 'already-gone')
        assert.equal((await S.killSecret({ transfers: noToken, transferId: 'abcdefabcdef', deleteSecret: r.deleteSecret })).outcome, 'not-found')
    } finally { await s.close() }
})

T('E-09 kill of a transfer made without a delete secret maps to not-revocable (409 on the real API)', async () => {
    const { s, api } = await srv()
    try {
        const f = await api.send({ bytes: new Uint8Array(10), maxDownloads: 1 })
        assert.equal((await S.killSecret({ transfers: api, transferId: f.transferId, deleteSecret: 'x'.repeat(32) })).outcome, 'not-revocable')
    } finally { await s.close() }
})

T('E-10 links (security test 4): the share link has no delete secret, the kill link has no key; neither parses as the other', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        const L = S.secretLinks({ openUrl: 'https://send.example/open/', killUrl: 'https://send.example/kill/', transferId: r.transferId, keyString: r.keyString, deleteSecret: r.deleteSecret })
        assert.ok(!L.share.includes(r.deleteSecret)); assert.ok(!L.kill.includes(r.keyString))
        assert.equal(S.parseKillFragment(L.share), null)
        assert.notEqual(link.parseFragment(L.kill).kind, 'transfer')
        const H2 = S.secretLinks({ openUrl: 'https://send.example/open/', killUrl: 'https://send.example/kill/', transferId: r.transferId, keyString: r.keyString, deleteSecret: r.deleteSecret, keySeparate: true })
        assert.ok(!H2.share.includes(r.keyString)); assert.equal(H2.key, r.keyString)
    } finally { await s.close() }
})

T('E-11 sendSecret refuses unlimited views, no expiry, and an empty secret; a secret too long for 64 KiB is ETOOLARGE', async () => {
    const { s, api } = await srv()
    try {
        await assert.rejects(send(api, { maxDownloads: 0 }), e => e.code === 'EVIEWS')
        await assert.rejects(send(api, { expiresAt: 0 }), e => e.code === 'EEXPIRY')
        await assert.rejects(send(api, { text: '' }), e => e.code === 'EEMPTY')
        await assert.rejects(send(api, { text: 'x'.repeat(64 * 1024) }), e => e.code === 'ETOOLARGE')
    } finally { await s.close() }
})

T('E-12 V2 fixed (dev 1e95643): a past expiry, one beyond MAX_LIFETIME_MS (7 days) and more than MAX_VIEWS (10) views are refused; the limits themselves are accepted', async () => {
    const { s, api } = await srv()
    try {
        assert.equal(S.MAX_VIEWS, 10); assert.equal(S.MAX_LIFETIME_MS, 7 * DAY)
        await assert.rejects(send(api, { expiresAt: Date.now() - 1000 }), e => e.code === 'EEXPIRY')
        await assert.rejects(send(api, { expiresAt: Date.now() + 8 * DAY }), e => e.code === 'EEXPIRY')
        await assert.rejects(send(api, { maxDownloads: 11 }), e => e.code === 'EVIEWS')
        const r = await send(api, { maxDownloads: 10, expiresAt: Date.now() + 7 * DAY - 60000 })
        assert.equal((await S.readState(api, r.transferId)).viewsLeft, 10)
        assert.equal(s.transfers.size, 1, 'refused ones made nothing on the server')
    } finally { await s.close() }
})

T('E-15 V3 fixed (dev 1e95643): a kill with an empty secret reaches the server\'s 400 and maps to wrong-kill-secret; the secret is untouched', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        assert.equal((await S.killSecret({ transfers: api, transferId: r.transferId, deleteSecret: '' })).outcome, 'wrong-kill-secret')
        assert.ok(s.log.some(l => /DELETE .* -> 400/.test(l)), 'the 400 came from the server')
        assert.equal((await S.readState(api, r.transferId)).state, 'ready')
    } finally { await s.close() }
})

T('E-13 nothing secret in the server log: no key, delete secret, access token, secret text or note', async () => {
    const { s, api, token } = await srv()
    try {
        const r = await send(api)
        await S.readState(api, r.transferId)
        await S.openSecret({ transfers: api, transferId: r.transferId, keyString: r.keyString })
        await S.killSecret({ transfers: api, transferId: r.transferId, deleteSecret: r.deleteSecret })
        const log = s.log.join('\n')
        for (const bad of [r.keyString, r.deleteSecret, token, 'pa55', 'for QA']) assert.ok(!log.includes(bad))
    } finally { await s.close() }
})

T('E-14 the module\'s id equals an independent derivation (Node crypto, label then the 32 raw key bytes), for 20 secrets', async () => {
    const crypto = await import('node:crypto')
    const { s, api } = await srv()
    try {
        for (let i = 0; i < 20; i++) {
            const r = await send(api, { text: 'k' + i })
            const want = crypto.createHash('sha256').update(Buffer.concat([Buffer.from('send.sgit.ai/h2-id/v1', 'utf8'), Buffer.from(r.keyString, 'base64url')])).digest('hex').slice(0, 12)
            assert.equal(r.transferId, want)
        }
    } finally { await s.close() }
})

// --- G: the secret link mark (#s1/<id>/<key>, #s1/<id>), plan 2.5a, dev 0004 -----------------------------------------

const hasMark = has && typeof link.parseSecretLink === 'function'
const G = hasMark ? test : test.skip

G('G-01 round trip: secretLinks makes #s1/<id>/<key> (H1) and #s1/<id> (H2); parseSecretLink gives back the id and the key or null; works after a query string', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        const base = { openUrl: 'https://send.example/open/', killUrl: 'https://send.example/kill/', transferId: r.transferId, keyString: r.keyString, deleteSecret: r.deleteSecret }
        const h1 = S.secretLinks(base).share, h2 = S.secretLinks({ ...base, keySeparate: true }).share
        assert.equal(h1, `https://send.example/open/#s1/${r.transferId}/${r.keyString}`)
        assert.equal(h2, `https://send.example/open/#s1/${r.transferId}`)
        assert.deepEqual(link.parseSecretLink(h1), { transferId: r.transferId, keyString: r.keyString })
        assert.deepEqual(link.parseSecretLink(h2), { transferId: r.transferId, keyString: null })
        assert.deepEqual(link.parseSecretLink('https://send.example/open/?utm=x' + h1.slice(h1.indexOf('#'))), { transferId: r.transferId, keyString: r.keyString })
        const o = await S.openSecret({ transfers: api, ...link.parseSecretLink(h1) })
        assert.equal(o.text, 'pa55 wörd\n🔑')
    } finally { await s.close() }
})

G('G-02 damaged: every near miss that starts with s1/ is { damaged: true }, never the file path (my own list, beside dev\'s)', () => {
    const id = 'a1b2c3d4e5f6', key = 'A'.repeat(43)
    const near = [`s1/${id}/${key.slice(1)}`, `s1/${id}/${key}A`, `s1/${id.slice(1)}/${key}`, `s1/${id}0/${key}`, `s1/${id.toUpperCase()}/${key}`,
                  `s1/${id}/`, `s1/${id}/${key}/`, `s1/${id}/${key}|note`, `s1//${id}/${key}`, 's1/', `s1/${id}/${key.slice(1)}=`,
                  `s1/${id}/${key.slice(1)}+`, `s1/${id}/${key.slice(2)}/A`, `s1/${id}/${key} `, `s1/${id}/${key}\n`, `s1/${id}/${key}#`, `s1/${id}%2F${key}`]
    for (const f of near) assert.deepEqual(link.parseSecretLink('#' + f), { damaged: true }, JSON.stringify(f))
})

G('G-03 unmarked and foreign shapes are null (file path): a file link, a friendly token, a vault key, empty', () => {
    for (const f of ['#a1b2c3d4e5f6/' + 'A'.repeat(43), '#river-cloud-3847', '#sgit_public_read_' + 'a'.repeat(64) + ':vault1', '', '#', 'https://send.example/open/'])
        assert.equal(link.parseSecretLink(f), null, f)
})

G('G-04 FINDING M1 (minor): a mark whose "/" was percent-encoded by a chat app or mail gateway (#s1%2F...) is not seen as marked; it falls to the file path, where v0.1.1\'s parseFragment reads it as unknown, so nothing is spent but the page says "not a link this page knows", not "damaged link"', async () => {
    const id = 'a1b2c3d4e5f6', key = 'A'.repeat(43)
    for (const f of [`#s1%2F${id}%2F${key}`, `#s1%2f${id}/${key}`, `#S1/${id}/${key}`]) {
        assert.equal(link.parseSecretLink(f), null, f)
        assert.equal(link.parseFragment(f).kind, 'unknown', f)
    }
})

G('G-05 kill and secret links never parse as each other (security condition 3)', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        const L = S.secretLinks({ openUrl: 'https://send.example/open/', killUrl: 'https://send.example/kill/', transferId: r.transferId, keyString: r.keyString, deleteSecret: r.deleteSecret })
        const L2 = S.secretLinks({ openUrl: 'https://send.example/open/', killUrl: 'https://send.example/kill/', transferId: r.transferId, keyString: r.keyString, deleteSecret: r.deleteSecret, keySeparate: true })
        assert.equal(link.parseSecretLink(L.kill), null)
        assert.equal(link.parseKillFragment(L.share), null); assert.equal(link.parseKillFragment(L2.share), null)
        assert.notEqual(link.parseFragment(L.kill).kind, 'transfer')
    } finally { await s.close() }
})

G('G-06 the mark is never trusted: a marked link carrying another secret\'s key, or a forged id, is refused with no request (security condition 2)', async () => {
    const { s, api } = await srv()
    try {
        const a = await send(api), b = await send(api)
        const forged = link.parseSecretLink(`#s1/${a.transferId}/${b.keyString}`)
        const before = s.log.length
        await assert.rejects(S.openSecret({ transfers: api, ...forged }), e => e.code === 'EKEYMISMATCH')
        assert.equal(s.log.length, before)
    } finally { await s.close() }
})

G('G-07 old pages: v0.1.1\'s parseFragment reads both marked forms as unknown; send.sgraph.ai\'s open page logic (v0.4.0 send-download.js _parseUrl, split on the first "/") takes "s1" as the id, and the matched server answers info("s1") with 404, so it shows "not found" and never downloads', async () => {
    const { s, api } = await srv()
    try {
        const r = await send(api)
        for (const f of [`#s1/${r.transferId}/${r.keyString}`, `#s1/${r.transferId}`]) {
            assert.equal(link.parseFragment(f).kind, 'unknown')
            const h = f.slice(1), i = h.indexOf('/')                                     // send-download.js lines 128 to 133 (522192c)
            const transferId = i >= 0 ? h.substring(0, i) : h
            assert.equal(transferId, 's1')
            await assert.rejects(api.info(transferId), e => e.code === 'ENOTFOUND')
        }
        assert.equal((await api.info(r.transferId)).download_count, 0)
    } finally { await s.close() }
})
