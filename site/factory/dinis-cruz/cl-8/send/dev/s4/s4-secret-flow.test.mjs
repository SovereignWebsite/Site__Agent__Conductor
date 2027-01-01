/* S-4: the secret flow end to end, with the published client api.send.sgit.ai v0.1.1 against its own in-memory
 * SG/Send API (both from SGit-AI/SGit-AI__Website__Send__API at 1c9056b, releases/v0.1.1/). No live API calls: the
 * only host is the in-memory server on 127.0.0.1.
 *
 * Run (Node 22):
 *   git clone https://github.com/SGit-AI/SGit-AI__Website__Send__API /tmp/send-api && git -C /tmp/send-api checkout 1c9056b
 *   SEND_API_RELEASE=/tmp/send-api/releases/v0.1.1 node --test s4-secret-flow.test.mjs
 */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const REL = process.env.SEND_API_RELEASE
if (!REL) throw new Error('set SEND_API_RELEASE to releases/v0.1.1 of a clone of SGit-AI__Website__Send__API at 1c9056b')
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const { startServer } = await imp('tests/server.mjs')
const { SendTransfers, TransferError } = await imp('send/send-transfers.js')
const fr = await imp('send/send-friendly.js')

const SECRET = ['sk', 'test-0123456789abcdef-not-a-real-key'].join('-')       // a stand-in; never a real credential
const NOTE   = 'for the staging database'
const enc    = s => new TextEncoder().encode(s)
const dec    = b => new TextDecoder().decode(b)

let s, sender, recipient
before(async () => {
    s = await startServer()                                                    // per-run random token, 127.0.0.1 only
    sender    = new SendTransfers({ endpoint: s.base, accessToken: s.token })
    recipient = new SendTransfers({ endpoint: s.base })                        // no token: as a person opening a link
})
after(async () => { await s.close() })

const noSecretIn = (what, haystack) => assert.ok(!haystack.includes(SECRET), `${what} must not contain the secret`)

test('H1: send with 1 view and a 24 hour expiry; info does not spend the view; receive; second receive refused', async () => {
    const expiresAt = Date.now() + 24 * 3600 * 1000
    const r = await sender.send({ bytes: enc(SECRET), filename: '', contentTypeHint: 'text/plain', maxDownloads: 1, expiresAt, revocable: true, meta: { kind: 'secret', note: NOTE } })
    assert.ok(r.transferId && r.keyString && r.deleteSecret)
    assert.equal(r.keyString.length, 43)

    // the recipient's holding page: info only, three times, as a previewer, a scanner and the person would
    for (let i = 0; i < 3; i++) {
        const info = await recipient.info(r.transferId)
        assert.equal(info.download_count, 0, 'info is not a view')
        assert.equal(info.max_downloads, 1)
        assert.equal(info.expires_at, expiresAt)
        assert.equal(info.revocable, true)
        assert.equal(info.delete_auth_hash, undefined, 'info does not expose the delete hash')
    }

    // Reveal
    const got = await recipient.receive({ transferId: r.transferId, keyString: r.keyString })
    assert.equal(dec(got.bytes), SECRET)
    assert.equal(got.meta.kind, 'secret')
    assert.equal(got.meta.note, NOTE, 'the note travels inside the encryption')
    assert.equal((await recipient.info(r.transferId)).download_count, 1)

    // second Reveal
    await assert.rejects(recipient.receive({ transferId: r.transferId, keyString: r.keyString }),
        e => e instanceof TransferError && e.code === 'EGONE' && e.status === 410)

    // what the server holds and logs
    const stored = Buffer.from(s.transfers.get(r.transferId).payload)
    noSecretIn('the stored payload', stored.toString('latin1'))
    assert.ok(!stored.includes(Buffer.from(NOTE)), 'the stored payload must not contain the note')
    noSecretIn('the server log', s.log.join('\n'))
    assert.ok(!s.log.join('\n').includes(r.keyString), 'the server log must not contain the key')
    assert.ok(!s.log.join('\n').includes(r.deleteSecret), 'the server log must not contain the delete secret')
})

test('H1 after the last view: info still answers (for "Already viewed"); the payload is still held in memory', async () => {
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: Date.now() + 3600e3 })
    await recipient.receive({ transferId: r.transferId, keyString: r.keyString })
    const info = await recipient.info(r.transferId)
    assert.equal(info.download_count, 1)
    assert.equal(info.max_downloads, 1)
    assert.equal(info.auto_delete, true, 'create() defaults autoDelete to true')
    // Finding F2: the in-memory server keeps the ciphertext after the last allowed view even with auto_delete true.
    assert.ok(s.transfers.get(r.transferId).payload, 'recorded as it is: payload still present in memory')
})

test('H1 expiry: an expired secret is refused and info shows the past expires_at', async () => {
    const past = Date.now() - 1000
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: past })
    const info = await recipient.info(r.transferId)
    assert.equal(info.expires_at, past)
    assert.equal(info.download_count, 0)
    assert.equal(info.is_expired, undefined, 'Finding F3: the in-memory info has no is_expired; the page must compare expires_at itself')
    await assert.rejects(recipient.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'EGONE')
})

test('Kill: remove with the delete secret; a wrong secret is refused; afterwards the link is gone', async () => {
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: Date.now() + 3600e3, revocable: true })
    await assert.rejects(sender.remove(r.transferId, 'wrong-secret'), e => e.code === 'EFORBIDDEN' && e.status === 403)
    assert.equal((await recipient.info(r.transferId)).download_count, 0, 'a failed kill leaves it intact')

    // Finding F1: remove() needs the access token as well as the delete secret.
    await assert.rejects(recipient.remove(r.transferId, r.deleteSecret), e => e.code === 'EAUTH' && e.status === 401)

    const out = await sender.remove(r.transferId, r.deleteSecret)
    assert.deepEqual(out, { transfer_id: r.transferId, deleted: true })
    assert.equal(s.transfers.has(r.transferId), false, 'gone from storage')
    // Finding F4: after a kill, info is 404, the same as an id that never existed.
    await assert.rejects(recipient.info(r.transferId), e => e.code === 'ENOTFOUND' && e.status === 404)
    await assert.rejects(recipient.info('neverexisted00'), e => e.code === 'ENOTFOUND' && e.status === 404)
    await assert.rejects(recipient.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'ENOTFOUND')
    await assert.rejects(sender.remove(r.transferId, r.deleteSecret), e => e.code === 'ENOTFOUND')
})

test('Kill is refused when the secret was not made revocable', async () => {
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1 })
    assert.equal(r.deleteSecret, null)
    assert.equal((await recipient.info(r.transferId)).revocable, false)
    await assert.rejects(sender.remove(r.transferId, 'anything'), e => e.code === 'EFORBIDDEN')
})

test('H2: the key travels separately; receive without it is EKEY; with it, the secret', async () => {
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: Date.now() + 3600e3 })
    await assert.rejects(recipient.receive({ transferId: r.transferId }), e => e.code === 'EKEY')
    assert.equal((await recipient.info(r.transferId)).download_count, 0, 'a missing key spends no view')
    assert.equal(dec((await recipient.receive({ transferId: r.transferId, keyString: r.keyString })).bytes), SECRET)
})

test('H2: a wrong key spends the view and fails to decrypt', async () => {
    const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: Date.now() + 3600e3 })
    const other = await sender.send({ bytes: enc('other'), maxDownloads: 1 })
    await assert.rejects(recipient.receive({ transferId: r.transferId, keyString: other.keyString }))
    // Finding F5: the download happens before decryption, so a mistyped key burns a 1-view secret.
    assert.equal((await recipient.info(r.transferId)).download_count, 1)
    await assert.rejects(recipient.receive({ transferId: r.transferId, keyString: r.keyString }), e => e.code === 'EGONE')
})

test('H3: friendly token, 1 view, 1 hour: the token alone opens it once', async () => {
    const token = fr.newFriendlyToken()
    assert.ok(fr.isFriendlyToken(token))
    const r = await sender.send({ bytes: enc(SECRET), friendlyToken: token, maxDownloads: 1, expiresAt: Date.now() + 3600e3, revocable: true })
    assert.equal(r.keyString, null)
    assert.equal(r.friendlyToken, token)
    assert.equal(r.transferId, await fr.deriveTransferId(token))
    assert.equal((await recipient.info(r.transferId)).download_count, 0)
    const got = await recipient.receive({ friendlyToken: token })
    assert.equal(dec(got.bytes), SECRET)
    await assert.rejects(recipient.receive({ friendlyToken: token }), e => e.code === 'EGONE')
    noSecretIn('the server log', s.log.join('\n'))
    assert.ok(!s.log.join('\n').includes(token), 'the token is not in any request path')
})

test('A1: an agent sends without the secret ever being printed; only the link-shaped values leave', async () => {
    const out = []
    const orig = console.log; console.log = (...a) => out.push(a.join(' '))
    try {
        const r = await sender.send({ bytes: enc(SECRET), maxDownloads: 1, expiresAt: Date.now() + 3600e3, revocable: true })
        console.log(`link: https://send.sgit.ai/open/#${r.transferId}/${r.keyString}`)       // what the agent hands over
    } finally { console.log = orig }
    noSecretIn('what the agent printed', out.join('\n'))
})
