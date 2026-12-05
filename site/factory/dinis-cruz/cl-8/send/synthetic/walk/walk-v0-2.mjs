/* S-12: H1 and H2 walked as spec v0.2 (cell/specs/2026-12-05__secret-sharing.md, 6c9a566) says a Phase 1 page does
 * them, on the unchanged client api.send.sgit.ai v0.1.1 and its in-memory API (SGit-AI__Website__Send__API 1c9056b).
 * By cl-8.send.synthetic@dinis (gen 1), 5 Dec 2026. No live calls: in-memory servers on 127.0.0.1 only. Placeholders only.
 * The page conventions below (padding, H2 id, state table) are my reading of v0.2; where v0.2 is ambiguous, it says so.
 *   SEND_API_RELEASE=<clone>/releases/v0.1.1 node walk-v0-2.mjs */
import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url'
const REL = process.env.SEND_API_RELEASE; if (!REL) throw new Error('set SEND_API_RELEASE')
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const { startServer } = await imp('tests/server.mjs')
const { SendTransfers } = await imp('send/send-transfers.js')
const C = await imp('send/send-crypto.js'); const E = await imp('send/send-envelope.js'); const L = await imp('send/send-link.js')
const enc = s => new TextEncoder().encode(s), dec = b => new TextDecoder().decode(b)
const out = []; const say = (j, who, what) => { const l = `${j.padEnd(3)} ${who.padEnd(3)} ${what}`; out.push(l); console.log(l) }
const err = async p => { try { await p; return 'ok' } catch (e) { return `${e.code} ${e.status ?? ''}`.trim() } }
const sleep = ms => new Promise(r => setTimeout(r, ms))

// v0.2 section 7: pad to 1 KiB, then powers of two; real length inside the encryption
const bucket = n => { let b = 1024; while (b < n) b *= 2; return b }
// v0.2 section 4 H2: transfer id = first 12 hex of SHA-256("send.sgit.ai/h2-id/v1" || key). Read here as the 43-character key string.
const h2id = async ks => (await C.sha256Hex('send.sgit.ai/h2-id/v1' + ks)).slice(0, 12)
const h2idRaw = async ks => { const k = C.base64urlToBytes(ks), p = enc('send.sgit.ai/h2-id/v1'), b = new Uint8Array(p.length + k.length); b.set(p); b.set(k, p.length); return (await C.sha256Hex(b)).slice(0, 12) }
// v0.2 section 5 state table, applied to whatever info returns
async function screen(api, id) {
    let i; try { i = await api.info(id) } catch (e) { return e.status === 404 ? 'not found' : `error ${e.code}` }
    if (i.status === 'pending') return 'not ready'
    if (i.status === 'deleted') return 'S9 deleted'
    if (i.is_expired) return 'S8 expired'
    if (i.status === 'exhausted' || (i.max_downloads > 0 && i.downloads_remaining === 0)) return 'S7 already viewed'
    return 'S4 holding'
}
// a Phase 1 page on v0.1.1's low-level calls: wrap, pad the whole envelope, encrypt, create, upload, complete
async function sendSecret(api, { secret, note = '', maxDownloads = 1, expiresAt, revocable = true, h2 = false }) {
    const key = await C.generateKey(), ks = await C.exportKey(key)
    const body = enc(secret), env = E.wrap({ kind: 'secret', note, len: body.length }, body)
    const padded = new Uint8Array(bucket(env.length)); padded.set(env)
    const ct = await C.encryptBytes(key, padded)
    let del = null, hash = null
    if (revocable) { del = C.bytesToBase64url(C.randomBytes(24)); hash = await C.sha256Hex(del) }
    const c = await api.create({ fileSizeBytes: padded.length, contentTypeHint: 'application/octet-stream', transferId: h2 ? await h2id(ks) : null, maxDownloads, expiresAt, deleteAuthHash: hash })
    await api.upload(c.transfer_id, ct); await api.complete(c.transfer_id)
    return { id: c.transfer_id, ks, del, ct: ct.length }
}
async function openSecret(api, id, ks) {
    const got = E.unwrap(await C.decryptBytes(await C.importKey(ks, ['decrypt']), await api.download(id)))
    return { secret: dec(got.bytes.slice(0, got.meta.len)), meta: got.meta }
}
// the key check before Reveal (H2): shape, then the id it derives
const keyCheck = async (typed, id) => !C.isKeyString(typed) ? 'refused: not a key' : (await h2id(typed)) !== id ? 'refused: wrong key' : 'accepted'

const s = await startServer()
const P1 = new SendTransfers({ endpoint: s.base, accessToken: s.token }), P2 = new SendTransfers({ endpoint: s.base })
const day = () => Date.now() + 24 * 3600e3

say('H1', '--', `spec v0.2 walk, ${new Date().toISOString()}, node ${process.version}, client v0.1.1 at 1c9056b, in-memory API`)
// H1 step 4: padding. With v0.1.1's send() the page can pad only the bytes; the note sits in the envelope beside them
for (const note of ['', 'n'.repeat(200)]) {
    const r = await P1.send({ bytes: new Uint8Array(1024), maxDownloads: 1, expiresAt: day(), meta: { kind: 'secret', note, len: 13 } })
    say('H1', 'P1', `send() with the bytes padded to 1024, note of ${String(note.length).padStart(3)} chars: ciphertext ${s.transfers.get(r.transferId).payload.length} bytes`)
}
for (const [secret, note] of [['PLACEHOLDER-a', ''], ['PLACEHOLDER-printer-pass-much-longer-one', 'n'.repeat(200)]]) {
    const r = await sendSecret(P1, { secret, note, expiresAt: day() })
    const i = await P2.info(r.id)
    say('H1', 'P1', `low-level, whole envelope padded: secret ${secret.length} chars, note ${note.length}: ciphertext ${r.ct}, info.file_size_bytes ${i.file_size_bytes}, content_type_hint ${i.content_type_hint}`)
}

// H1 steps 6 to 8
{
    const r = await sendSecret(P1, { secret: 'PLACEHOLDER-printer-pass', note: 'for the printer', expiresAt: day() })
    say('H1', 'P2', `opens link, before Reveal: ${await screen(P2, r.id)}, download_count ${(await P2.info(r.id)).download_count}`)
    const got = await openSecret(P2, r.id, r.ks)
    say('H1', 'P2', `Reveal: ${got.secret === 'PLACEHOLDER-printer-pass' ? 'secret back, padding removed' : 'WRONG'}, note "${got.meta.note}"`)
    say('H1', 'P2', `opens again: state table says ${await screen(P2, r.id)}; Reveal pressed: ${await err(openSecret(P2, r.id, r.ks))}`)
    say('H1', 'P1', `kill page "was it read?": info.download_count ${(await P2.info(r.id)).download_count} of ${(await P2.info(r.id)).max_downloads}`)
    say('H1', 'P1', `kill without an access token (as the real API allows): ${await err(new SendTransfers({ endpoint: s.base }).remove(r.id, r.del))}`)
    say('H1', 'P1', `kill with the token: ${await err(P1.remove(r.id, r.del))}; then P2 sees: ${await screen(P2, r.id)}`)
}
// expiry while the holding page is open
{
    const r = await sendSecret(P1, { secret: 'PLACEHOLDER-printer-pass', expiresAt: Date.now() + 1500 })
    say('H1', 'P2', `holding page open: ${await screen(P2, r.id)}`); await sleep(2000)
    say('H1', 'P2', `2 s later, past expires_at: state table says ${await screen(P2, r.id)}; Reveal pressed: ${await err(openSecret(P2, r.id, r.ks))}`)
}
// someone else reveals while P2's holding page is open
{
    const r = await sendSecret(P1, { secret: 'PLACEHOLDER-printer-pass', expiresAt: day() })
    say('H1', 'P2', `holding page open: ${await screen(P2, r.id)}`); await openSecret(new SendTransfers({ endpoint: s.base }), r.id, r.ks)
    say('H1', 'P2', `someone else revealed meanwhile; P2 presses Reveal: ${await err(openSecret(P2, r.id, r.ks))}`)
}

// H2
{
    const r = await sendSecret(P1, { secret: 'PLACEHOLDER-sk_test_0000', expiresAt: day(), h2: true })
    const link = L.transferLink({ openUrl: 'https://send.sgit.ai/open/', transferId: r.id })
    say('H2', 'P1', `link carries only the id: ${link.replace(r.id, '<id>')}; id derived from the key: ${r.id === await h2id(r.ks)}`)
    const i = r.ks.search(/[a-z]/), wrongCase = r.ks.slice(0, i) + r.ks[i].toUpperCase() + r.ks.slice(i + 1)
    for (const [what, typed] of [['one letter in the wrong case', wrongCase], ['last character missing', r.ks.slice(0, 42)], ['pasted from SMS with a trailing newline', r.ks + '\n'], ['pasted with spaces around it', ' ' + r.ks + ' '], ['"Key: " before it', 'Key: ' + r.ks]])
        say('H2', 'P2', `types the key, ${what}: ${await keyCheck(typed, r.id)}`)
    say('H2', 'P2', `after those tries: download_count ${(await P2.info(r.id)).download_count}`)
    say('H2', 'P2', `the right key: ${await keyCheck(r.ks, r.id)}; Reveal: ${(await openSecret(P2, r.id, r.ks)).secret === 'PLACEHOLDER-sk_test_0000' ? 'secret back' : 'WRONG'}`)
    say('H2', '--', `"|| key" read as the key string gives ${await h2id(r.ks)}; read as the 32 raw key bytes gives ${await h2idRaw(r.ks)}: two builders could disagree`)
}
await s.close()
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), 'walk-v0-2-results-2026-12-05.txt'), out.join('\n') + '\n')
