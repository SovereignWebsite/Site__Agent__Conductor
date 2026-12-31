# opens the two sealed files in memory and asks the server two questions, both only to read: is the new lane empty, and does the reading key of the answers open an empty vault. Says yes or no.
import json, os, subprocess
from sgit_ai.crypto.pki.PKI__Key_Store import PKI__Key_Store
from sgit_ai.crypto.PKI__Crypto import PKI__Crypto
H = os.path.expanduser('~/.sw-secret/'); c = PKI__Crypto(); k = PKI__Key_Store(keys_dir=os.path.expanduser('~/.sg-send/keys'), crypto=c).load_key_pair('sha256:74720a0e2247c9f0', open(H + 'sgit-pass').read().strip())
d = {f: json.loads(c.hybrid_decrypt(k['encryption_private'], open(f'{H}vaults/sealed/{f}__for-cl-1.send.feedback.enc').read().strip())['plaintext']) for f in ('answers', 'lane')}
r = subprocess.run(['node', '--input-type=module', '-e', '''
let t = ""; for await (const x of process.stdin) t += x; const { answers: a, lane: l } = JSON.parse(t), API = process.env.SEND_API + "/releases/v0.1.3/", send = await import(API + "send/send-api.js"); (await import(API + "tests/_lib.mjs")).loadVaultLibrary()
const ask = async key => { const r = await fetch(`${l.endpoint}/api/vault/append/list/${l.vault}`, { method: "POST", headers: { "content-type": "application/json", "x-sgraph-vault-enum-key": key }, body: JSON.stringify({ inbox: l.append_token, limit: 10, folder: "pending" }) }); return [r.status, r.ok ? (await r.json()).entries?.length : null] }
console.log("lane, with its key:", JSON.stringify(await ask(l.read_key)), "| with another key:", JSON.stringify(await ask("made-up-key-that-does-not-fit-000")))
try { const v = await send.vault.openReadOnly(send.vault.client({ endpoint: a.endpoint }), a.vault_read_key); console.log("answers open to read:", !!v, "| files:", (await send.vault.listFolder(v, "/")).length) } catch (e) { console.log("answers:", e.code ?? e.status ?? "no") }
'''], input=json.dumps(d), capture_output=True, text=True, env={**os.environ, 'NODE_USE_ENV_PROXY': '1'})
print(r.stdout.strip()); print('error' if r.returncode else 'done')
