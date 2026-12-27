src=open('/tmp/claude-0/s/247866029654/scratchpad/touch/step.py').read();exec(src[:src.index("by=collections.defaultdict(list)")])
devs=[l.split() for l in g('for-each-ref').decode().splitlines()]
mbof=lambda s:(open(T+f'mb-{s}.txt').read().strip() if os.path.exists(T+f'mb-{s}.txt') else None)
by=collections.defaultdict(list)
for w,b,s,c in A: by[b].append((s,c))
jobs=[]
for b,L in by.items():
    base=None
    for s,c in L:
        if base and base!=s: jobs.append(('green on the branch',base,s))
        elif not base and mbof(s): jobs.append(('dev',mbof(s),s))
        if c=='success': base=s
NOTEST=re.compile(r'^(tests/.*\.md|taken/|tools/(budget|limits|hashes)\.json|tools/good\.py)$|^taken/')
def one(j):
    k,x,y=j;ch={f for f in changed(x,y) if not IGNORE.match(f)};sel={p for p,v in reads.items() if v&ch};unk={f for f in ch if f not in known and not NOTEST.match(f)}
    return k,sum(secs.get(p,10) for p in sel)/tot,unk
with ThreadPoolExecutor(4) as e: S=list(e.map(one,jobs))
for k in ('green on the branch','dev'):
    v=sorted(round(100*x[1]) for x in S if x[0]==k);u=[x for x in S if x[0]==k and x[2]]
    al=sorted(100 if x[2] else round(100*x[1]) for x in S if x[0]==k)
    print(k,len(v),'median',st.median(v),'under 25%',sum(a<25 for a in v),'| unknown runs all: median',st.median(al),'under 25%',sum(a<25 for a in al),'with unknown',len(u))
print(collections.Counter(f if f.startswith(('.github','tools','tests')) else re.sub('[^/]+$','*',f) for x in S if x[0]!='dev' for f in x[2]).most_common(16))
