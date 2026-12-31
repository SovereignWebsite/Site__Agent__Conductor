# seals what is in my own sealed files again, for one public key. what: comma list of file:field,field or file (all). Prints names only.
import json, os, sys, re, base64, hashlib
from sgit_ai.crypto.pki.PKI__Key_Store import PKI__Key_Store
from sgit_ai.crypto.PKI__Crypto import PKI__Crypto
H = os.path.expanduser('~/.sw-secret/'); src, fields, keyfile, out = sys.argv[1:]; c = PKI__Crypto(); k = PKI__Key_Store(keys_dir=os.path.expanduser('~/.sg-send/keys'), crypto=c).load_key_pair('sha256:74720a0e2247c9f0', open(H + 'sgit-pass').read().strip())
d = json.loads(c.hybrid_decrypt(k['encryption_private'], open(f'{H}vaults/sealed/{src}__for-cl-1.send.feedback.enc').read().strip())['plaintext'])
if fields != 'all': d = {f: d[f] for f in fields.split(',')}
b = json.load(open(keyfile))['bundle']; assert 'sha256:' + hashlib.sha256(base64.b64decode(re.sub(r'-----[^-]+-----|\s', '', b['encrypt']))).hexdigest()[:16] == b['fingerprint']
open(out, 'w').write(c.hybrid_encrypt(c.import_public_key_pem(b['encrypt']), json.dumps(d)) + '\n'); print('sealed for', b['fingerprint'], ':', ', '.join(d))
