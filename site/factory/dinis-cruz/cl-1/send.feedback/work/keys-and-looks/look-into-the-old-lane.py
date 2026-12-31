# starts tools/lane-watch.mjs with the lane in memory only: it is opened here from the sealed file and goes through a pipe. Nothing of it is written or printed.
import os, subprocess, sys
from sgit_ai.crypto.pki.PKI__Key_Store import PKI__Key_Store
from sgit_ai.crypto.PKI__Crypto import PKI__Crypto
H = os.path.expanduser('~/.sw-secret/'); c = PKI__Crypto(); k = PKI__Key_Store(keys_dir=os.path.expanduser('~/.sg-send/keys'), crypto=c).load_key_pair('sha256:74720a0e2247c9f0', open(H + 'sgit-pass').read().rstrip('\n'))
lane = c.hybrid_decrypt(k['encryption_private'], open('/home/user/Site__Agent__Conductor/site/factory/dinis-cruz/cl-1/send/feedback-lane/feedback-lane__for-cl-1.send.feedback.enc').read().strip())['plaintext_bytes']
r = subprocess.run(['node', '/home/user/sgit-ai/check-2/tools/lane-watch.mjs', '--state', H + 'watch/state.json', '--log', H + 'watch/log', *sys.argv[1:]], input=lane); sys.exit(r.returncode)
