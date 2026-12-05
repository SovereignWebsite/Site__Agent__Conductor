/* secret-api.test.mjs: API-level acceptance tests for the secret-sharing spec (cell/specs/2026-12-05__secret-sharing.md),
 * by cl-8.send.qa@dinis. They run the published client (api.send.sgit.ai v0.1.1) unchanged against its own in-memory
 * SG/Send API, so no network and no live data. Ids (A-..) match test-plan-secret-sharing.md.
 *
 *   SEND_API=<clone of SGit-AI/SGit-AI__Website__Send__API>/releases/v0.1.1 node --test tests/secret-api.test.mjs
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const REL = process.env.SEND_API
if (!REL) throw new Error('set SEND_API to releases/v0.1.1 of a clone of SGit-AI__Website__Send__API')
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const { startServer }      = await imp('tests/server.mjs')
const { SendTransfers }    = await imp('send/send-transfers.js')
const link                 = await imp('send/send-link.js')
const friendly             = await imp('send/send-friendly.js')

// The in-memory server of v0.1.1 differs from the real API (522192c); v0.1.2's is matched to it. Tests that depend on
// the difference ask the server which it is: the real info carries downloads_remaining.
async function realLike(api, id) { return 'downloads_remaining' in (await api.info(id)) }

const SECRET = 'correct horse battery staple ' + Math.random().toString(36).slice(2)
const enc = s => new TextEncoder().encode(s)
const dec = b => new TextDecoder().decode(b)
const HOUR = 3600 * 1000

async function setupWithToken() {
    const token = 'qa-run-' + Date.now()
    const s = await startServer({ token })
    return { s, api: new SendTransfers({ endpoint: s.base, accessToken: token }), token }
}
const secretDefaults = () => ({ bytes: enc(SECRET), filename: '', maxDownloads: 1, expiresAt: Date.now() + 24 * HOUR, revocable: true, meta: { kind: 'secret', note: 'for QA' } })

test('A-01 info never counts as a view: ten info calls leave download_count 0 (previewer safety, spec 6.1)', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        for (let i = 0; i < 10; i++) await api.info(r.transferId)
        const i = await api.info(r.transferId)
        assert.equal(i.download_count, 0)
        assert.equal(i.max_downloads, 1)
    } finally { await s.close() }
})

test('A-02 defaults: 1 view, about 24 hours, auto_delete on (spec 3.3); real-like servers show it as status exhausted after the view', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const i = await api.info(r.transferId)
        assert.equal(i.max_downloads, 1)
        assert.ok(Math.abs(i.expires_at - (Date.now() + 24 * HOUR)) < 60 * 1000)
        if (await realLike(api, r.transferId)) {                      // real info has neither field; auto_delete shows as status exhausted after the view
            assert.equal(i.auto_delete, undefined); assert.equal(i.revocable, undefined)
            await api.receive({ transferId: r.transferId, keyString: r.keyString })
            assert.equal((await api.info(r.transferId)).status, 'exhausted')
        } else { assert.equal(i.auto_delete, true); assert.equal(i.revocable, true) }
    } finally { await s.close() }
})

test('A-03 reveal returns the secret and the note from inside the envelope; the note never reached the server', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const got = await api.receive({ transferId: r.transferId, keyString: r.keyString })
        assert.equal(dec(got.bytes), SECRET)
        assert.equal(got.meta.note, 'for QA')
        const i = await api.info(r.transferId)
        assert.ok(!JSON.stringify(i).includes('for QA'))
    } finally { await s.close() }
})

test('A-04 one view: the second reveal is refused (EGONE, 410) and info says download_count 1 of 1', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        await api.receive({ transferId: r.transferId, keyString: r.keyString })
        await assert.rejects(api.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'EGONE' && e.status === 410)
        const i = await api.info(r.transferId)
        assert.equal(i.download_count, 1)
    } finally { await s.close() }
})

test('A-05 three views: the fourth is refused; info gives the count the page shows as "N views left"', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send({ ...secretDefaults(), maxDownloads: 3 })
        for (let n = 1; n <= 3; n++) {
            await api.receive({ transferId: r.transferId, keyString: r.keyString })
            const i = await api.info(r.transferId)
            assert.equal(i.max_downloads - i.download_count, 3 - n)
        }
        await assert.rejects(api.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'EGONE')
    } finally { await s.close() }
})

test('A-06 expiry: after expires_at, info still answers (so the page can say "Expired") and reveal is EGONE', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send({ ...secretDefaults(), expiresAt: Date.now() + 300 })
        await new Promise(ok => setTimeout(ok, 450))
        const i = await api.info(r.transferId)
        assert.ok(i.expires_at < Date.now())
        assert.equal(i.download_count, 0)
        await assert.rejects(api.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'EGONE')
    } finally { await s.close() }
})

test('A-07 kill: with the delete secret the transfer goes; reveal is ENOTFOUND (404); info is a tombstone "deleted" on real-like servers, 404 on the v0.1.1 in-memory one', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        assert.ok(r.deleteSecret && r.deleteSecret.length >= 32)
        const real = await realLike(api, r.transferId)
        await api.remove(r.transferId, r.deleteSecret)
        if (real) assert.equal((await api.info(r.transferId)).status, 'deleted')        // tombstone (522192c)
        else await assert.rejects(api.info(r.transferId), e => e.code === 'ENOTFOUND')
        await assert.rejects(api.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'ENOTFOUND')
    } finally { await s.close() }
})

test('A-08 IN-MEMORY ONLY: after a kill, info gives the same 404 as an id that never existed (the real API 522192c keeps a tombstone, status "deleted")', async (t) => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        if (await realLike(api, r.transferId)) return t.skip('real-like server: a kill leaves a tombstone, covered by A-07')
        await api.remove(r.transferId, r.deleteSecret)
        const killed = await api.info(r.transferId).catch(e => [e.code, e.status])
        const never  = await api.info('neverexisted1').catch(e => [e.code, e.status])
        assert.deepEqual(killed, never)
    } finally { await s.close() }
})

test('A-09 kill with a wrong secret is refused (403) and the secret still opens', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        await assert.rejects(api.remove(r.transferId, 'not-the-secret'), e => e.code === 'EFORBIDDEN')
        const got = await api.receive({ transferId: r.transferId, keyString: r.keyString })
        assert.equal(dec(got.bytes), SECRET)
    } finally { await s.close() }
})

test('A-10 kill without the access token: refused (EAUTH) on the v0.1.1 in-memory server; works on real-like servers, as 522192c checks only the delete secret', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const noToken = new SendTransfers({ endpoint: s.base })
        if (await realLike(api, r.transferId)) {                      // real: the delete secret alone is enough
            const out = await noToken.remove(r.transferId, r.deleteSecret)
            assert.equal(out.status, 'deleted')
        } else await assert.rejects(noToken.remove(r.transferId, r.deleteSecret), e => e.code === 'EAUTH')
    } finally { await s.close() }
})

test('A-11 two channels (H2): the link without its key parses as link-only, and receive without the key asks for it (EKEY) before any download', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const l = link.transferLink({ openUrl: 'https://send.example/open/', transferId: r.transferId })
        const p = link.parseFragment(l)
        assert.equal(p.kind, 'transfer'); assert.equal(p.key, null)
        await assert.rejects(api.receive({ transferId: r.transferId }), e => e.code === 'EKEY')
        assert.equal((await api.info(r.transferId)).download_count, 0)
    } finally { await s.close() }
})

test('A-12 wrong key: the view is spent and decryption fails (EDECRYPT); the page must warn before Reveal in H2', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const other = await api.send(secretDefaults())
        await assert.rejects(api.receive({ transferId: r.transferId, keyString: other.keyString }), e => e.code === 'EDECRYPT' || /decrypt/i.test(e.message))
        assert.equal((await api.info(r.transferId)).download_count, 1)
    } finally { await s.close() }
})

test('A-13 friendly token (H3): the token alone opens it; reuse of the same token is refused at create', async () => {
    const { s, api } = await setupWithToken()
    try {
        const token = friendly.newFriendlyToken()
        const r = await api.send({ ...secretDefaults(), friendlyToken: token, expiresAt: Date.now() + HOUR })
        assert.equal(r.keyString, null)
        const got = await api.receive({ friendlyToken: token })
        assert.equal(dec(got.bytes), SECRET)
        await assert.rejects(api.send({ ...secretDefaults(), friendlyToken: token }), e => e.status === 409)
    } finally { await s.close() }
})

test('A-14 FINDING: a friendly token\'s transfer id is public arithmetic, so anyone can poll info for a guessed token without the ciphertext (online enumeration; for security S-6)', async () => {
    const { s, api } = await setupWithToken()
    try {
        const token = 'river-cloud-3847'
        await api.send({ ...secretDefaults(), friendlyToken: token, expiresAt: Date.now() + HOUR })
        const id = await friendly.deriveTransferId(token)
        const i = await new SendTransfers({ endpoint: s.base }).info(id)
        assert.equal(i.max_downloads, 1)
    } finally { await s.close() }
})

test('A-15 nothing secret in any request: the server log has methods, paths and statuses only; no key, token, delete secret or plaintext', async () => {
    const { s, api, token } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        await api.info(r.transferId)
        await api.receive({ transferId: r.transferId, keyString: r.keyString })
        const log = s.log.join('\n')
        for (const bad of [r.keyString, token, r.deleteSecret, SECRET, 'for QA']) assert.ok(!log.includes(bad), 'log holds a secret value')
    } finally { await s.close() }
})

test('A-16 the payload on the server is ciphertext: it does not contain the secret or the note', async () => {
    const { s, api } = await setupWithToken()
    try {
        const r = await api.send(secretDefaults())
        const t = s.transfers.get(r.transferId)
        const raw = Buffer.from(t.payload).toString('latin1')
        assert.ok(!raw.includes(SECRET) && !raw.includes('for QA'))
    } finally { await s.close() }
})

test('A-17 a link with a malformed fragment parses as unknown and never throws (S4 error state)', () => {
    for (const f of ['', '#', '#../../etc', '#abc/notakey', '#<script>', '#' + 'x'.repeat(500)]) {
        const p = link.parseFragment(f)
        assert.ok(['empty', 'unknown'].includes(p.kind), f + ' -> ' + p.kind)
    }
})
