import re,subprocess,glob,json,collections,sys,os
T='/tmp/claude-0/s/247866029654/scratchpad/touch/';REC='f900a4838d'
g=lambda *a:subprocess.run(['git','-C',T+'hist',*a],capture_output=True,check=True).stdout
def norm(p,rid,kept=()):
    m=re.match(r'www/r/([0-9a-f]{10})/(.*)',p)
    if m: return 'code/'+m[2] if m[1]==rid else 'kept/'+m[2]
    return p
# what each part reads
key=lambda n:re.sub(r'[^\w-]+','_',n)
reads=collections.defaultdict(set)
for f in glob.glob(T+'out/*.txt'):
    for l in open(f):
        how,p=l.rstrip('\n').split(' ',1); reads[os.path.basename(f)[:-4]].add(('dir:' if how=='dir' else '')+norm(p,REC))
known=set().union(*reads.values())
VER=re.compile(rb'v0\.\d+\.\d+|20\d\d-\d\d-\d\d')
def tree(s):
    o={}
    for l in g('ls-tree','-r',s).decode().splitlines():
        a,p=l.split('\t',1);o[p]=a.split()[2]
    return o
def rid(s,t):
    m=re.search(rb'/r/([0-9a-f]{10})/assets/',g('show',f'{s}:www/index.html'));return m and m[1].decode()
def body(h,r):
    b=g('cat-file','blob',h)
    if r: b=b.replace(r.encode(),b'RID')
    b=re.sub(rb'/r/RID/assets/',b'/assets/',b); b=re.sub(rb'integrity="[^"]*"|sha256-[A-Za-z0-9+/=]{44}',b'',b)
    return VER.sub(b'V',b)
def changed(base,head):
    A,B=tree(base),tree(head);ra,rb=rid(base,A),rid(head,B);out=set()
    def view(t,r):
        o={}
        for p,h in t.items():
            if p.startswith('website/'): continue           # its effect is what the build writes to www/, and the gate checks that
            n=norm(p,r)
            if n.startswith('kept/'): continue
            if not r and re.match(r'www/assets/.*\.(m?js|css)$',p): n='code/'+p[4:]
            elif r and re.match(r'www/assets/.*\.(m?js|css)$',p): continue   # frozen
            o[n]=h
        return o
    a,b=view(A,ra),view(B,rb)
    for p in set(a)|set(b):
        if a.get(p)==b.get(p): continue
        if p in a and p in b:
            if re.search(r'\.(html|md|txt|json|js|mjs|css|xml)$',p) and p.startswith(('www/','code/')) and body(a[p],ra)==body(b[p],rb): continue
        out.add(p)
    return out
IGNORE=re.compile(r'^(README\.md|LICENSE|briefs/|team/|review/|releases/|tools/version\.json|tools/release\.json|\.gitignore|BRIEF-CORRECTIONS\.md)')
