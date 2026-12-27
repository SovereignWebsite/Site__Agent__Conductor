src=open('/tmp/claude-0/s/247866029654/scratchpad/touch/step.py').read();exec(src[:src.index("with ThreadPoolExecutor(4) as e: S=")])
run={}  # sha -> (conclusion, failed part keys)
RUNID={l.split('\t')[2]:l.split('\t')[0] for l in open(T+'red.tsv')}
skip=set(open(T+'skip.txt').read().split())
for w,b,s,c in A:
    if c=='success': run[s]=('success',set())
    elif c=='failure' and s in RUNID and RUNID[s] not in skip: run[s]=('failure',{key(n) for j,n in fails.get(RUNID[s],[])})
# a part "passed at x" is only sure when x was green, or x was a full red run in which it is not among the failed (before fail-fast)
early=[]
for w,b,s,c in A:
    if w<'2026-12-26T16:30' : early.append(s)
early=set(early);T0=[];missed=[];n=0;new=0
for b,L in by.items():
    last=None
    for s in L:
        if s not in run: continue
        c,f=run[s]
        if last:
            x,fx=last;bad={k for k in f-fx if k in reads}
            if bad:
                ch={q for q in changed(x,s) if not IGNORE.match(q)};sel={k for k,v in reads.items() if v&ch};unk={q for q in ch if q not in known}
                for k in bad:
                    n+=1
                    if k not in sel: missed.append((b,x[:7],s[:7],k,len(ch),sorted(ch)[:6],sorted(unk)[:5]))
        if c=='success' or s in early: last=(s,f)
print('passed before and red now:',n,' not selected:',len(missed))
for m in missed: print(m)
