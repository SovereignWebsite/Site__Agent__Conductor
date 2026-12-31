// makes one vault, and for the lane its two keys, and gives them on standard output, which is a pipe to seal.py. Nothing else is written there. Errors say a status and no more.
import { randomBytes, createHash } from 'node:crypto'
const [kind, endpoint] = process.argv.slice(2), token = process.env.SG_SEND_ACCESS_TOKEN, sha = t => createHash('sha256').update(t).digest('hex')
try {
    if (process.stdout.isTTY || !process.env.INTO_A_SEAL) throw new Error('only into a seal'); if (!['answers', 'lane'].includes(kind) || !token) throw new Error('answers or lane, and the access')
    const API = process.env.SEND_API + '/releases/v0.1.3/', send = await import(API + 'send/send-api.js'); (await import(API + 'tests/_lib.mjs')).loadVaultLibrary()
    const made = await send.vault.createVault(send.vault.client({ endpoint, accessToken: token }), { name: kind === 'lane' ? 'The feedback lane of Send' : 'The answers of Send' }), out = { kind, endpoint, vault: made.vaultId, vault_key: made.vaultKey, vault_read_key: made.readKey, made: new Date().toISOString() }
    if (kind === 'lane') {
        const bare = made.vaultKey.replace(/^sgit_private_vault_/, ''), i = bare.lastIndexOf(':'), { writeKey } = await globalThis.SGVaultCrypto.deriveKeys(bare.slice(0, i), bare.slice(i + 1)); out.append_token = randomBytes(32).toString('hex'); out.read_key = randomBytes(32).toString('hex')
        const r = await fetch(`${endpoint}/api/vault/append/configure/${made.vaultId}`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-sgraph-access-token': token, 'x-sgraph-vault-write-key': writeKey }, body: JSON.stringify({ append_anchors: [sha(out.append_token)], enum_key_hash: sha(out.read_key) }) }).catch(() => ({ ok: false, status: 0 }))
        const said = r.ok ? await r.json().catch(() => ({})) : {}; out.configured = said.status === 'configured' && said.vault_id === made.vaultId; out.http = r.status
    }
    process.stdout.write(JSON.stringify(out))
} catch (e) { process.stderr.write(`not made: ${e.status ?? e.code ?? (e.message ?? '').replace(/[A-Za-z0-9_-]{20,}/g, '...').slice(0, 120)}\n`); process.exitCode = 1 }
