# makes one vault with make.mjs and seals its keys at once, for each public key that is named. Only the name, the time and what worked are said.
import json, os, re, subprocess, sys, hashlib, base64
from sgit_ai.crypto.PKI__Crypto import PKI__Crypto
kind, endpoint, out, *people = sys.argv[1:]; c = PKI__Crypto(); assert people
r = subprocess.run(['node', os.path.dirname(os.path.abspath(__file__)) + '/make.mjs', kind, endpoint], capture_output=True, text=True, env={**os.environ, 'INTO_A_SEAL': '1', 'NODE_USE_ENV_PROXY': '1'})
if not r.stdout: sys.exit(r.stderr.strip()[:200] or 'nothing came')
d = json.loads(r.stdout); os.makedirs(out, exist_ok=True)
for f in people:                       # <name>=<public key file>
    name, path = f.split('=', 1); b = json.load(open(path))['bundle']; pub = c.import_public_key_pem(b['encrypt']);
    der = base64.b64decode(re.sub(r'-----[^-]+-----|\s', '', b['encrypt'])); assert 'sha256:' + hashlib.sha256(der).hexdigest()[:16] == b['fingerprint'], name
    open(f'{out}/{kind}__for-{name}.enc', 'w').write(c.hybrid_encrypt(pub, json.dumps(d)) + '\n')
print(json.dumps({k: d[k] for k in ('kind', 'vault', 'made', 'configured', 'http') if k in d}), 'sealed for', ', '.join(p.split('=')[0] for p in people))
