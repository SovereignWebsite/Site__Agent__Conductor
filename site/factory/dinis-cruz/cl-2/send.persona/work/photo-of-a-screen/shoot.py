"""A card on a screen, photographed, as arithmetic. Not a real camera. shoot.py <folder with card.png> [seed]"""
import sys, math, random
from PIL import Image, ImageFilter, ImageDraw
d=sys.argv[1]; card=Image.open(f'{d}/card.png').convert('RGB'); W,H=card.size
def coeffs(dst, src):
    # solve 8x8 for PIL PERSPECTIVE (output -> input)
    A=[];B=[]
    for (x,y),(u,v) in zip(dst,src):
        A.append([x,y,1,0,0,0,-u*x,-u*y]);B.append(u);A.append([0,0,0,x,y,1,-v*x,-v*y]);B.append(v)
    n=8
    for i in range(n):
        p=max(range(i,n),key=lambda r:abs(A[r][i]));A[i],A[p]=A[p],A[i];B[i],B[p]=B[p],B[i]
        for r in range(n):
            if r!=i:
                f=A[r][i]/A[i][i];A[r]=[a-f*b for a,b in zip(A[r],A[i])];B[r]-=f*B[i]
    return [B[i]/A[i][i] for i in range(n)]
def shoot(name, shown, fill, angle=0, tilt=0, blur=0, noise=0, grid=False, q=88, size=(3024,4032)):
    s=card.resize((shown,round(H*shown/W)),Image.LANCZOS); up=1
    if grid:   # red, green and blue stripes of each dot of the screen
        up=3; s=s.resize((s.width*3,s.height*3),Image.NEAREST); r,g,b=s.split()
        m=[Image.new('L',(3,1),60) for _ in range(3)]
        for i in range(3): m[i].putpixel((i,0),255)
        from PIL import ImageChops
        def tile(t):
            o=Image.new('L',(s.width,1)); [o.paste(t,(x,0)) for x in range(0,s.width,3)]; return o.resize(s.size,Image.NEAREST)
        s=Image.merge('RGB',[ImageChops.multiply(c,tile(t)) for c,t in zip((r,g,b),m)]).point(lambda v:min(255,int(v*1.9)))
    pw,ph=size; w=pw*fill; h=w*s.height/s.width; cx,cy=pw/2,ph/2; a=math.radians(angle); pts=[]
    for x,y in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)):
        k=1-tilt*(y/h); x*=k   # the top is further away
        pts.append((cx+x*math.cos(a)-y*math.sin(a),cy+x*math.sin(a)+y*math.cos(a)))
    out=s.transform(size,Image.PERSPECTIVE,coeffs(pts,[(0,0),(s.width,0),(s.width,s.height),(0,s.height)]),Image.BICUBIC,fillcolor=(30,30,34))
    if blur: out=out.filter(ImageFilter.GaussianBlur(blur))
    if noise: out=Image.blend(out,Image.merge('RGB',[Image.effect_noise(size,90) for _ in range(3)]),noise)
    out.save(f'{d}/{name}.jpg',quality=q)
random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
n=0
KINDS={'hand, phone 3x':dict(shown=960,blur=2,grid=True),'hand, phone 2x':dict(shown=640,blur=2,grid=True),'hand, laptop 1x':dict(shown=320,blur=2,grid=True),'shaky, phone 3x':dict(shown=960,blur=5,grid=True),'far, phone 3x':dict(shown=960,blur=2,grid=True,far=1),'steep, phone 3x':dict(shown=960,blur=2,grid=True,steep=1),'sharp dots, phone 3x':dict(shown=960,blur=0,grid=True)}
from concurrent.futures import ProcessPoolExecutor
jobs=[]
for k,o in KINDS.items():
    o=dict(o);far=o.pop('far',0);steep=o.pop('steep',0)
    for j in range(6): jobs.append((f'{k}#{j}',dict(fill=random.uniform(.25,.35) if far else random.uniform(.5,.8),angle=random.uniform(-5,5),tilt=random.uniform(.12,.2) if steep else random.uniform(0,.07),noise=.06,**o)))
def go(j): shoot(j[0],**j[1])
if __name__=='__main__':
    with ProcessPoolExecutor(2) as e: list(e.map(go,jobs))
