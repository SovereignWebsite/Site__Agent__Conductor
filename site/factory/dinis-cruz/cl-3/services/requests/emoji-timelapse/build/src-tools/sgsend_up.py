import os,sys,json,hashlib,secrets,urllib.request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
B="https://send.sgraph.ai"; T=os.environ["SG_SEND_ACCESS_TOKEN"]
f=sys.argv[1]; ct=sys.argv[2]
tok=f"hawk-honey-{secrets.randbelow(9000)+1000}"
tid=hashlib.sha256(tok.encode()).hexdigest()[:12]
k=hashlib.pbkdf2_hmac('sha256',tok.encode(),b'sgraph-send-v1',600000,32)
iv=secrets.token_bytes(12); enc=iv+AESGCM(k).encrypt(iv,open(f,'rb').read(),None)
def call(path,data=None,ctype='application/json',method='POST',url=None):
    h={'x-sgraph-access-token':T} if url is None else {}
    if ctype: h['Content-Type']=ctype
    r=urllib.request.Request(url or B+path,data=data,headers=h,method=method)
    with urllib.request.urlopen(r,timeout=300) as x: return x.headers, x.read()
call('/api/transfers/create',json.dumps({"file_size_bytes":len(enc),"content_type_hint":ct,"transfer_id":tid}).encode())
cap=json.loads(call('/api/presigned/capabilities',None,None,'GET')[1])
ps=cap.get('max_part_size') or 10*1024*1024; n=-(-len(enc)//ps)
init=json.loads(call('/api/presigned/initiate',json.dumps({"transfer_id":tid,"file_size_bytes":len(enc),"num_parts":n}).encode())[1])
parts=[]
for i,p in enumerate(init['part_urls']):
    h,_=call(None,enc[i*ps:(i+1)*ps],None,'PUT',url=p['upload_url']); parts.append({"part_number":p['part_number'],"etag":h.get('ETag')})
call('/api/presigned/complete',json.dumps({"transfer_id":tid,"upload_id":init['upload_id'],"parts":parts}).encode())
call(f'/api/transfers/complete/{tid}',b'',None)
info=json.loads(urllib.request.urlopen(B+f'/api/transfers/info/{tid}').read())
print(tok, tid, info.get('status'), info.get('file_size_bytes'))
