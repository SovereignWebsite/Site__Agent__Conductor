# lane_read.py: for the agent that reads the feedback lane of Send (Issues__Send #228). Made by cl-1.send.conductor.
# Set SITE (a checkout of SGit-AI__Website__Send with feedback-files.patch or v0.2.39), API (a checkout of the API) and FP (your fingerprint).
# Empty the feedback lane with the site's own tool. Key and tokens go through pipes only: never to a file, an argument or the screen.
# lane_read.py [--mark]   messages go to ~/.sw-secret/lane/ (private: they can hold his screenshots)
import json,os,subprocess,sys,threading
from sgit_ai.crypto.pki.PKI__Key_Store import PKI__Key_Store
from sgit_ai.crypto.PKI__Crypto import PKI__Crypto
from cryptography.hazmat.primitives import serialization as s
H=os.path.expanduser('~/.sw-secret/');SITE=os.environ['SITE'];API=os.environ['API'];FP=os.environ['FP'];O=H+'lane/'
c=PKI__Crypto();ks=PKI__Key_Store(keys_dir=os.path.expanduser('~/.sg-send/keys'),crypto=c)
k=ks.load_key_pair(FP,open(H+'sgit-pass').read().rstrip('\n'))['encryption_private']
pem=k.private_bytes(s.Encoding.PEM,s.PrivateFormat.PKCS8,s.NoEncryption());l=json.load(open(H+'feedback-lane.json'))
fds=[]
def pipe(b):
    r,w=os.pipe();fds.append(r);threading.Thread(target=lambda:(os.write(w,b),os.close(w)),daemon=True).start();return f'/dev/fd/{r}'
cmd=['node',SITE+'/tools/feedback.mjs','empty','--endpoint',l['endpoint'],'--vault',l['vault'],'--token-file',pipe(l['append_token'].encode()),'--read-key-file',pipe(l['read_key'].encode()),'--key-file',pipe(pem),'--bundle',H+'lane-bundle.json','--signers',O+'signers.json','--seen',O+'seen.json','--out',O]+(['--mark'] if '--mark' in sys.argv else [])
os.umask(0o077);r=subprocess.run(cmd,pass_fds=fds,capture_output=True,text=True,timeout=60,env={**os.environ,'SEND_API':API});print(r.stdout[-1500:],r.stderr[-600:])
