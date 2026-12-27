exec(open('/tmp/claude-0/s/247866029654/scratchpad/touch/back.py').read())
import datetime
secs={key(', '.join(x for x in (p['file'],p['part'],p.get('where')) if x)):p['seconds'] for p in json.load(open('/home/user/sgit-ai/sgit-ai__website__send/tests/parts.json'))['parts']}
fails=collections.defaultdict(list)
for f in glob.glob(T+'j-*.tsv'):
    for l in open(f):
        r,j,n=l.rstrip('\n').split('\t');n=n.replace('gate / ','')
        fails[r].append((j,n))
from concurrent.futures import ThreadPoolExecutor
rows=[l.rstrip('\n').split('\t') for l in open(T+'red.tsv')]
def one(x):
    r,b,s,when=x;mb=open(T+f'mb-{s}.txt').read().strip()
    if len(mb)!=40: return None
    ch=changed(mb,s);dirs={'dir:'+d for p in ch for d in ['/'.join(p.split('/')[:i]) for i in range(1,p.count('/')+1)]+['.']}
    ch={p for p in ch if not IGNORE.match(p)}
    unk={p for p in ch if p not in known}
    sel={k for k,v in reads.items() if v&ch}
    seldir={k for k,v in reads.items() if v&dirs}
    return r,b,s,ch,unk,sel,seldir
with ThreadPoolExecutor(4) as ex: res=[x for x in ex.map(one,rows) if x]
import pickle;pickle.dump((res,dict(fails),secs),open(T+'res.pkl','wb'))
tot=sum(secs.values());miss=[];n=0;U=collections.Counter()
for r,b,s,ch,unk,sel,sd in res:
    for p in unk: U[re.sub(r'[^/]+$','*',p) if not p.startswith(('tests','tools','.github')) else p]+=1
    for j,nme in fails.get(r,[]):
        k=key(nme)
        if k not in reads: continue
        n+=1
        if k not in sel: miss.append((b,nme,'unknown files: %d'%len(unk),len(ch),k in sd))
print('runs',len(res),'failed parts that the map knows',n,'not selected by files alone',len(miss))
for m in miss: print('  ',m)
def share(sel): return sum(secs.get(k,10) for k in sel)/tot
print('share of the test time selected (files alone): ',[round(100*share(x[5])) for x in res][:94])
print('runs with an unknown file',sum(bool(x[4]) for x in res)); print(U.most_common(25))
o=collections.Counter(nme for r in fails for j,nme in fails[r] if key(nme) not in reads);print('failed, not in the map',o.most_common(12))
