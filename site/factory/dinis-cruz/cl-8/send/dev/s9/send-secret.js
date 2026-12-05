/* send-secret.js: the S-9 prototype of api.send.sgit.ai v0.1.2's secret module, by cl-8.send.dev@dinis, 5 Dec 2026.
 * Not a release. Follows the architect's plan, Site__Agent__Conductor site/factory/dinis-cruz/cl-8/send/cell/specs/
 * 2026-12-05__client-v0-1-2.md (sections in brackets below), on spec v0.2 (2026-12-05__secret-sharing.md).
 *
 * Built only on what v0.1.1 already exports (SGit-AI/SGit-AI__Website__Send__API 1c9056b, releases/v0.1.1/send/), so
 * it drops into releases/v0.1.2/send/ unchanged. killLink and parseKillFragment are here for the prototype; the plan
 * puts them in send-link.js (2.5).
 */
import { TransferError } from './send-transfers.js'
import { generateKey, exportKey, importKey, encryptBytes, decryptBytes, sha256Hex, bytesToBase64url, base64urlToBytes, bytesToHex, isKeyString, toBytes } from './send-crypto.js'
import { wrap, unwrap } from './send-envelope.js'
import { transferLink, RE_TRANSFER_ID } from './send-link.js'

export const SECRET_KIND  = 'secret'
export const SECRET_V     = 1
export const BUCKETS      = [1, 2, 4, 8, 16, 32, 64].map(k => k * 1024)              // (2.2)
export const CONTENT_TYPE = 'application/octet-stream'
const ID_LABEL            = new TextEncoder().encode('send.sgit.ai/h2-id/v1')          // (2.1) 21 bytes, used for nothing else
const RE_SECRET_ID        = /^[a-f0-9]{12}$/                                          // Transfer__Service.TRANSFER_ID_PATTERN, 522192c
const RE_DELETE_SECRET    = /^[A-Za-z0-9_-]{32}$/

export class SecretError extends Error {
    constructor(code, message) { super(message); this.code = code }
}

// (2.1) Not exported: only sendSecret and checkKey call it, on 32 raw bytes.
async function idForKey(keyBytes) {
    if (!(keyBytes instanceof Uint8Array) || keyBytes.length !== 32) throw new SecretError('EKEYSHAPE', 'a key is 32 bytes')
    const buf = new Uint8Array(ID_LABEL.length + 32); buf.set(ID_LABEL, 0); buf.set(keyBytes, ID_LABEL.length)
    const id = bytesToHex(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', buf))).slice(0, 12)
    buf.fill(0)
    return id
}

export function bucketFor(n) {
    const b = BUCKETS.find(b => b >= n)
    if (!b) throw new SecretError('ETOOLARGE', 'too long for a secret; use File')
    return b
}

// (2.2) The plaintext: SGMETA envelope { kind, v, len, note? }, the secret, zero bytes to the bucket.
export function padSecret(secretBytes, note = '') {
    const meta = { kind: SECRET_KIND, v: SECRET_V, len: secretBytes.length }
    if (note) meta.note = String(note)
    const unpadded = wrap(meta, secretBytes)
    const out = new Uint8Array(bucketFor(unpadded.length)); out.set(unpadded, 0)
    unpadded.fill(0)
    return out
}

// (2.3) sendSecret. Always revocable; never sends allow_recreate; a 409 means a new key and a new id, at most 3 times.
export async function sendSecret({ transfers, text, bytes, note = '', maxDownloads = 1, expiresAt, onProgress = () => {} } = {}) {
    if (!transfers) throw new TypeError('sendSecret: transfers (a SendTransfers) is required')
    if (!Number.isInteger(maxDownloads) || maxDownloads < 1) throw new SecretError('EVIEWS', 'a secret has at least one view and never unlimited')
    if (!Number.isFinite(expiresAt) || expiresAt <= 0) throw new SecretError('EEXPIRY', 'a secret must expire')
    const secretBytes = text !== undefined ? new TextEncoder().encode(String(text)) : toBytes(bytes)
    onProgress('pad')
    const plain = padSecret(secretBytes, note)
    const deleteSecret = bytesToBase64url(globalThis.crypto.getRandomValues(new Uint8Array(24)))
    const deleteAuthHash = await sha256Hex(deleteSecret)
    try {
        for (let attempt = 0; attempt < 3; attempt++) {
            const key = await generateKey(), keyString = await exportKey(key)
            const transferId = await idForKey(base64urlToBytes(keyString))
            onProgress('encrypt')
            const encrypted = await encryptBytes(key, plain)
            onProgress('create')
            try { await transfers.create({ fileSizeBytes: plain.length, contentTypeHint: CONTENT_TYPE, transferId, maxDownloads, autoDelete: true, expiresAt, deleteAuthHash }) }
            catch (e) { if (e instanceof TransferError && e.status === 409) continue; throw e }
            onProgress('upload');   await transfers.upload(transferId, encrypted)
            onProgress('complete'); await transfers.complete(transferId)
            return { transferId, keyString, deleteSecret, bucket: plain.length }
        }
        throw new SecretError('EIDTAKEN', 'no free id after 3 keys')
    } finally { plain.fill(0); if (text !== undefined) secretBytes.fill(0) }
}

// (2.3) checkKey: no network. Spaces and line breaks removed (Sy-V3).
export async function checkKey(transferId, keyString) {
    const k = String(keyString || '').replace(/\s+/g, '')
    if (!isKeyString(k)) throw new SecretError('EKEYSHAPE', 'a key is 43 letters, digits, - and _')
    if (await idForKey(base64urlToBytes(k)) !== String(transferId)) throw new SecretError('EKEYMISMATCH', 'this key does not match this secret; nothing was spent')
    return k
}

// (2.4) The state table, on the real info fields only.
export function stateOf(info) {
    const max = info.max_downloads || 0
    const out = { downloadCount: info.download_count || 0, viewsLeft: max ? (info.downloads_remaining ?? 0) : null, expiresAt: info.expires_at || 0 }
    if (info.status === 'pending')                                           return { state: 'not-ready', ...out }
    if (info.status === 'deleted')                                           return { state: 'deleted',   ...out }
    if (info.status === 'exhausted' || (max > 0 && info.downloads_remaining === 0)) return { state: 'viewed', ...out }   // before expired (plan 2.4, qa F12)
    if (info.is_expired === true)                                            return { state: 'expired',   ...out }
    return { state: 'ready', ...out }
}

// (2.3) readState: info only; never downloads; always returns a state.
export async function readState(transfers, transferId) {
    try { return stateOf(await transfers.info(transferId)) }
    catch (e) {
        if (e instanceof TransferError && e.code === 'ENOTFOUND') return { state: 'not-found' }
        if (e instanceof TransferError && (e.code === 'ENETWORK' || e.code === 'EEDGE')) return { state: 'offline' }
        throw e
    }
}

// (2.3) openSecret: a typed key (H2) is checked before anything is downloaded; a key from the link is not.
export async function openSecret({ transfers, transferId, keyString, keyTyped = false, onProgress = () => {} } = {}) {
    const k = keyTyped ? await checkKey(transferId, keyString) : String(keyString || '')
    if (!isKeyString(k)) throw new SecretError('EKEYSHAPE', 'a key is 43 letters, digits, - and _')
    const key = await importKey(k, ['decrypt'])
    onProgress('download')
    const payload = await transfers.download(transferId)
    onProgress('decrypt')
    const plain = await decryptBytes(key, payload)
    const { meta, bytes } = unwrap(plain)
    if (meta.kind !== SECRET_KIND) return { kind: 'file', filename: meta.filename || '', bytes }
    if (!Number.isInteger(meta.len) || meta.len < 0 || meta.len > bytes.length) throw new SecretError('EENVELOPE', 'the secret is damaged')
    const secret = bytes.slice(0, meta.len); plain.fill(0)
    return { kind: 'secret', text: new TextDecoder().decode(secret), bytes: secret, note: meta.note || '' }
}

// (2.5) Kill link: #<id>/<delete secret>. 32 characters, so the open page's parseFragment reads it as unknown, not a share link.
export function killLink({ killUrl, transferId, deleteSecret }) {
    if (!RE_SECRET_ID.test(transferId) || !RE_DELETE_SECRET.test(deleteSecret)) throw new TypeError('killLink')
    return `${String(killUrl).replace(/[#?].*$/, '').replace(/\/?$/, '/')}#${transferId}/${deleteSecret}`
}
export function parseKillFragment(input) {
    let h = String(input || ''); const at = h.indexOf('#'); if (at >= 0) h = h.slice(at + 1)
    const m = /^([a-f0-9]{12})\/([A-Za-z0-9_-]{32})$/.exec(h.trim())
    return m ? { transferId: m[1], deleteSecret: m[2] } : null
}

// (2.3) secretLinks
export function secretLinks({ openUrl, killUrl, transferId, keyString, deleteSecret, keySeparate = false }) {
    return { share: transferLink({ openUrl, transferId, key: keySeparate ? null : keyString }), key: keySeparate ? keyString : null,
             kill: killLink({ killUrl, transferId, deleteSecret }) }
}

// Kill, for the kill page: every answer the real API gives (522192c) as one outcome.
export async function killSecret(transfers, transferId, deleteSecret) {
    try { const r = await transfers.remove(transferId, deleteSecret); return { outcome: r.status === 'already_deleted' ? 'already-gone' : 'killed' } }
    catch (e) {
        if (!(e instanceof TransferError)) throw e
        const o = { 403: 'wrong-kill-secret', 404: 'not-found', 409: 'not-revocable' }[e.status]
        if (o) return { outcome: o }
        throw e
    }
}

export { RE_TRANSFER_ID }
