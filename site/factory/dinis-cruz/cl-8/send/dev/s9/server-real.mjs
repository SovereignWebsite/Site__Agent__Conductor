/* server-real.mjs: S-9 proposal by cl-8.send.dev@dinis, 5 Dec 2026. A copy of api.send.sgit.ai v0.1.1
 * tests/server.mjs (SGit-AI/SGit-AI__Website__Send__API 1c9056b, Apache-2.0) with only the transfer routes changed to
 * behave as SG/Send's User Lambda does at the-cyber-boardroom/SGraph-AI__App__Send 522192c: 12-hex ids, statuses
 * pending/completed/exhausted/deleted, the real info fields, auto_delete wiping the payload after the last view,
 * delete by the delete secret alone (400/403/404/409, already_deleted), tombstones, download-base64 as {data}.
 * The vault and info routes are unchanged. The original header follows.
 *
 * server.mjs: the SG/Send API in memory, for the tests and for local development.
 *
 * A real implementation of the routes this release speaks, in one Node process with a Map for storage: no mocks,
 * the client code runs unchanged against it. It behaves as send.sgraph.ai does on these paths, as sgit.ai's
 * api/transfers.html and api/vault-objects.html describe them and as the vault library and the sgit CLI use them:
 *
 *   transfers   create (token; a client-chosen transfer_id is accepted and refused if taken), upload (raw bytes),
 *               complete, info, download (410 once max_downloads is spent or expires_at has passed), download-base64,
 *               delete (token + the delete secret whose SHA-256 was set at create; 403 when wrong, 404 after)
 *   vault       read, write, delete, batch with compare-and-swap (a miss is {"status":"conflict"} inside a 200 and
 *               nothing after it is applied), list, public-info; presigned answers 400 as a server without S3 does
 *   info        /api/info/health and /api/info/version, as the hosted service serves them; /api/health is a 404 there too
 *
 * CORS as measured on the real host: any origin, the sgraph headers allowed, X-API-Key refused. Keys never appear in
 * its log: it records methods, paths and statuses.
 *
 *   import { startServer } from './server.mjs'
 *   const s = await startServer({ token: 'per-run-token' })     ... s.base, s.transfers, s.vaults(), s.log ...
 *   await s.close()
 *
 *   node tests/server.mjs [port] [token]      runs it on a fixed port for a browser session
 */
import http from 'http'
import crypto from 'crypto'

const sha256 = s => crypto.createHash('sha256').update(s).digest('hex')
const CORS = { 'access-control-allow-origin': '*', 'access-control-expose-headers': '*' }
const ALLOWED_HEADERS = ['content-type', 'x-sgraph-access-token', 'x-sgraph-vault-write-key', 'x-sgraph-vault-enum-key', 'x-sgraph-transfer-delete-auth']
const RE_TRANSFER_ID = /^[a-z0-9]{8,32}$/i
const RE_VAULT_ID    = /^[a-z0-9]{4,24}$/
const RE_TRANSFER_ID_REAL = /^[a-f0-9]{12}$/                                    // Transfer__Service.TRANSFER_ID_PATTERN

export async function startServer(opts = {}) {
    const token     = opts.token || ('local-' + crypto.randomBytes(12).toString('hex'))
    const transfers = new Map()        // id -> { meta, payload }
    const store     = new Map()        // "vid/path" -> Buffer
    const owners    = new Map()        // vid -> sha256(write key hex)
    const log       = []
    const stats     = { reads: 0, writes: 0, batches: 0, conflicts: 0, downloads: 0 }

    const body = req => new Promise((resolve, reject) => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => resolve(Buffer.concat(c))); req.on('error', reject) })
    const tokenOk = req => req.headers['x-sgraph-access-token'] === token
    const vaultAuth = (req, vid) => {
        if (!tokenOk(req)) return [401, { detail: 'access token missing or wrong' }]
        const wk = req.headers['x-sgraph-vault-write-key']
        if (!wk || !/^[0-9a-f]{64}$/.test(String(wk))) return [403, { detail: 'x-sgraph-vault-write-key missing' }]
        const h = sha256(String(wk))
        if (owners.has(vid) && owners.get(vid) !== h) return [403, { detail: 'write key does not match the one that created this vault' }]
        if (!owners.has(vid)) owners.set(vid, h)
        return null
    }

    const handler = async (req, res) => {
        const u = new URL(req.url, 'http://local')
        const m = req.method.toUpperCase()
        const done = (status, obj, extra = {}) => {
            log.push(`${m} ${u.pathname} -> ${status}`)
            if (Buffer.isBuffer(obj)) { res.writeHead(status, { 'content-type': 'application/octet-stream', ...CORS, ...extra }); res.end(obj) }
            else { res.writeHead(status, { 'content-type': 'application/json', ...CORS, ...extra }); res.end(JSON.stringify(obj)) }
        }
        try {
            if (m === 'OPTIONS') {
                const asked = String(req.headers['access-control-request-headers'] || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean)
                const refused = asked.filter(h => !ALLOWED_HEADERS.includes(h))
                if (refused.length) { log.push(`OPTIONS ${u.pathname} -> 403 (${refused.join(',')} not allowed)`); res.writeHead(403, CORS); res.end(); return }
                res.writeHead(204, { ...CORS, 'access-control-allow-methods': 'GET,PUT,POST,DELETE,OPTIONS', 'access-control-allow-headers': ALLOWED_HEADERS.join(', '), 'access-control-max-age': '600' }); res.end(); return
            }
            const parts = u.pathname.split('/').filter(Boolean)
            if (parts[0] !== 'api') return done(404, { detail: 'not found' })
            if (parts[1] === 'info' && m === 'GET') {                                   // the routes the hosted service serves: /api/info/health, /api/info/version
                if (parts[2] === 'health')  return done(200, { status: 'ok', time: new Date().toISOString() })
                if (parts[2] === 'version') return done(200, { version: 'in-memory', release: 'v0.1.1' })
                return done(404, { detail: 'not found' })
            }
            if (parts[1] === 'health' && m === 'GET') return done(404, { detail: 'Not Found' })                 // as production answers: the health route is under /api/info/
            if (parts[1] === 'transfers') return transfer(parts[2], parts[3])
            if (parts[1] === 'vault')     return vault(parts[2], parts[3], parts.slice(4).map(p => decodeURIComponent(p)).join('/'))
            if (parts[1] === 'presigned' && parts[2] === 'capabilities') return done(200, { direct: true, presigned: false, multipart: false })
            return done(404, { detail: 'not found' })
        } catch (e) {
            return done(500, { detail: String(e && e.message || e) })
        }

        // --- transfers, matched to SG/Send's User Lambda at the-cyber-boardroom/SGraph-AI__App__Send 522192c
        //     (lambda__user/service/Transfer__Service.py, fast_api/routes/Routes__Transfers.py), by cl-8.send.dev for S-9.
        async function transfer(verb, id) {
            if (verb === 'create' && m === 'POST') {
                if (!tokenOk(req)) return done(401, { detail: 'Access token required' })
                let b; try { b = JSON.parse((await body(req)).toString('utf8') || '{}') } catch (e) { return done(400, { detail: 'bad json' }) }
                let tid = b.transfer_id
                if (tid !== undefined && tid !== null && tid !== '') {
                    if (!RE_TRANSFER_ID_REAL.test(String(tid))) return done(400, { detail: 'Invalid transfer ID format (must be 12 lowercase hex chars)' })
                    if (transfers.has(tid)) return done(409, { detail: 'Transfer ID already exists' })
                } else { do { tid = crypto.randomBytes(6).toString('hex') } while (transfers.has(tid)) }
                const meta = { transfer_id: tid, status: 'pending', file_size_bytes: Number(b.file_size_bytes) || 0, content_type_hint: String(b.content_type_hint || ''),
                               created_at: new Date().toISOString(), download_count: 0, max_downloads: Number(b.max_downloads) || 0,
                               auto_delete: b.auto_delete === true, expires_at: Number(b.expires_at) || 0,
                               delete_auth_hash: typeof b.delete_auth_hash === 'string' ? b.delete_auth_hash : '', allow_recreate: b.allow_recreate === true }
                transfers.set(tid, { meta, payload: null })
                return done(200, { transfer_id: tid, upload_url: `/api/transfers/upload/${tid}` })
            }
            const t = id && transfers.get(id)
            const isExpired = mt => !!mt.expires_at && Date.now() > mt.expires_at
            if (verb === 'upload' && m === 'POST') {
                if (!tokenOk(req)) return done(401, { detail: 'Access token required' })
                if (!t || t.meta.status !== 'pending') return done(404, { detail: 'Transfer not found or not in pending state' })
                const p = await body(req)
                if (p.length > 6 * 1024 * 1024) return done(413, { detail: 'payload too large' })                      // the Lambda request limit, not in the route
                t.payload = p; stats.writes++
                return done(200, { status: 'uploaded', transfer_id: id, size: p.length })
            }
            if (verb === 'complete' && m === 'POST') {
                if (!tokenOk(req)) return done(401, { detail: 'Access token required' })
                if (!t || !t.payload) return done(404, { detail: 'Transfer not found or payload not uploaded' })
                t.meta.status = 'completed'
                return done(200, { transfer_id: id, download_url: `/d/${id}` })
            }
            if (verb === 'info' && m === 'GET') {
                if (!t) return done(404, { detail: 'Transfer not found' })
                const mt = t.meta, max = mt.max_downloads
                return done(200, { transfer_id: mt.transfer_id, status: mt.status, file_size_bytes: mt.file_size_bytes, content_type_hint: mt.content_type_hint,
                                   created_at: mt.created_at, download_count: mt.download_count, max_downloads: max, expires_at: mt.expires_at,
                                   downloads_remaining: max ? Math.max(0, max - mt.download_count) : 0, is_expired: isExpired(mt) })
            }
            if ((verb === 'download' || verb === 'download-base64') && m === 'GET') {
                if (!t) return done(404, { detail: 'Transfer not found' })
                const mt = t.meta
                if (mt.status !== 'completed' && mt.status !== 'exhausted') return done(404, { detail: 'Transfer not found or not available for download' })
                if (mt.status === 'exhausted') return done(410, { detail: 'exhausted' })
                if (!t.payload) return done(404, { detail: 'Transfer not found or not available for download' })
                if (isExpired(mt)) return done(410, { detail: 'expired' })                                          // the payload is kept: no sweep on the real API either
                if (mt.max_downloads > 0 && mt.download_count >= mt.max_downloads) return done(410, { detail: 'exhausted' })
                mt.download_count++; stats.downloads++
                const payload = t.payload
                if (mt.auto_delete && mt.max_downloads > 0 && mt.download_count >= mt.max_downloads) { t.payload = null; mt.status = 'exhausted' }
                if (verb === 'download') return done(200, payload)
                return done(200, { transfer_id: id, data: payload.toString('base64'), file_size_bytes: mt.file_size_bytes })
            }
            if (verb === 'delete' && m === 'DELETE') {                                                             // no access token: the delete secret is the authority
                const secret = String(req.headers['x-sgraph-transfer-delete-auth'] || '')
                if (!secret) return done(400, { detail: 'Missing x-sgraph-transfer-delete-auth header' })
                if (!t) return done(404, { detail: 'not_found' })
                if (!t.meta.delete_auth_hash) return done(409, { detail: 'delete_not_enabled' })
                if (sha256(secret) !== t.meta.delete_auth_hash) return done(403, { detail: 'auth_mismatch' })
                if (t.meta.status === 'deleted' || t.meta.status === 'exhausted') return done(200, { status: 'already_deleted', transfer_id: id })
                t.payload = null
                if (t.meta.allow_recreate) { transfers.delete(id); return done(200, { status: 'deleted', transfer_id: id, recreatable: true }) }
                t.meta.status = 'deleted'                                                                          // a tombstone: info answers "deleted", the id cannot be reused
                return done(200, { status: 'deleted', transfer_id: id })
            }
            return done(404, { detail: 'not found' })
        }

        async function vault(verb, vid, path) {
            if (!RE_VAULT_ID.test(vid || '')) return done(400, { detail: 'bad vault id' })
            if (verb === 'read' && m === 'GET') {
                stats.reads++
                const b = store.get(`${vid}/${path}`)
                return b ? done(200, b, { 'cache-control': path.includes('-imm-') ? 'public, max-age=31536000, immutable' : 'no-store' }) : done(404, { detail: 'not found' })
            }
            if (verb === 'write' && m === 'PUT') {
                const bad = vaultAuth(req, vid); if (bad) return done(...bad)
                store.set(`${vid}/${path}`, await body(req)); stats.writes++
                return done(200, { status: 'ok', file_id: path })
            }
            if (verb === 'delete' && m === 'DELETE') {
                const bad = vaultAuth(req, vid); if (bad) return done(...bad)
                return done(200, { status: 'ok', deleted: store.delete(`${vid}/${path}`) })
            }
            if (verb === 'batch' && m === 'POST') {
                stats.batches++
                let ops; try { ops = JSON.parse((await body(req)).toString('utf8')).operations || [] } catch (e) { return done(400, { detail: 'bad json' }) }
                if (ops.some(o => o.op !== 'read')) { const bad = vaultAuth(req, vid); if (bad) return done(...bad) }
                const results = []
                for (const o of ops) {
                    const key = `${vid}/${o.file_id}`
                    if (o.op === 'read') { const b = store.get(key); results.push(b ? { status: 'ok', file_id: o.file_id, data: b.toString('base64') } : { status: 'not_found', file_id: o.file_id }) }
                    else if (o.op === 'delete') { store.delete(key); results.push({ status: 'ok', file_id: o.file_id }) }
                    else if (o.op === 'write-if-match') {
                        const current = store.get(key) || null, expected = o.match ? Buffer.from(o.match, 'base64') : null
                        const same = (current === null && expected === null) || (current && expected && current.equals(expected))
                        if (!same) { stats.conflicts++; results.push({ status: 'conflict', file_id: o.file_id, current: current ? current.toString('base64') : null, message: `CAS mismatch on ${o.file_id}` }); return done(200, { status: 'conflict', results }) }
                        store.set(key, Buffer.from(o.data, 'base64')); stats.writes++; results.push({ status: 'ok', file_id: o.file_id })
                    } else { store.set(key, Buffer.from(o.data, 'base64')); stats.writes++; results.push({ status: 'ok', file_id: o.file_id }) }
                }
                return done(200, { status: 'ok', results })
            }
            if (verb === 'list' && m === 'GET') {
                const prefix = u.searchParams.get('prefix') || ''
                const files = [...store.keys()].filter(k => k.startsWith(`${vid}/${prefix}`)).map(k => k.slice(vid.length + 1))
                return done(200, { files, count: files.length })
            }
            if (verb === 'presigned') return done(400, { detail: 'presigned URLs are not available on this server' })
            if ((verb === 'public-info' || verb === 'health') && m === 'GET') {
                const n = [...store.keys()].filter(k => k.startsWith(`${vid}/`)).length
                return n ? done(200, { vault_id: vid, files: n }) : done(404, { detail: 'vault not found' })
            }
            return done(404, { detail: 'not found' })
        }
    }

    const server = http.createServer(handler)
    await new Promise(r => server.listen(opts.port || 0, '127.0.0.1', r))
    const port = server.address().port
    return {
        token, transfers, store, owners, log, stats, port, server,
        base: `http://127.0.0.1:${port}`, baseLocalhost: `http://localhost:${port}`,
        vaults: () => [...new Set([...store.keys()].map(k => k.split('/')[0]))],
        files: vid => [...store.keys()].filter(k => k.startsWith(vid + '/')).map(k => k.slice(vid.length + 1)),
        close: () => new Promise(r => server.close(r)),
    }
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
    const s = await startServer({ port: Number(process.argv[2]) || 8787, token: process.argv[3] || 'local-dev-token' })
    console.log(`in-memory SG/Send API at ${s.baseLocalhost}  (access token: ${s.token})`)
}
