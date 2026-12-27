exec(open('/tmp/claude-0/s/247866029654/scratchpad/touch/back.py').read())
import pickle,statistics as st
from concurrent.futures import ThreadPoolExecutor
res,fails,secs=pickle.load(open(T+'res.pkl','rb'));tot=sum(secs.get(k,10) for k in reads)
A=[l.rstrip('\n').split('\t') for l in open(T+'all.tsv')];by=collections.defaultdict(list)
for w,b,s,c in A:
    if not by[b] or by[b][-1]!=s: by[b].append(s)
pairs=[(b,x,y) for b,L in by.items() for x,y in zip(L,L[1:])]
def one(p):
    b,x,y=p
    try: ch={f for f in changed(x,y) if not IGNORE.match(f)}
    except subprocess.CalledProcessError: return None
    sel={k for k,v in reads.items() if v&ch};return b,ch,sel,sum(secs.get(k,10) for k in sel)/tot
with ThreadPoolExecutor(4) as e: S=[r for r in e.map(one,pairs) if r]
v=sorted(round(100*r[3]) for r in S);print('pushes after the first on a branch',len(v),'median %',st.median(v),'under 25%:',sum(x<25 for x in v),'under 50%:',sum(x<50 for x in v),'over 90%:',sum(x>90 for x in v));print(v)
cnt=collections.Counter(p for r in reads.values() for p in r)
print('which common files are behind the pushes over 80%:');c=collections.Counter(f for r in S if r[3]>.8 for f in r[1] if cnt[f]>70);print(c.most_common(14))
c=collections.Counter(f for r in res for f in r[3] if cnt[f]>70);print('and against dev, of',len(res),':',c.most_common(14))
