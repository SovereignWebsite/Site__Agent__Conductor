import struct, io, sys
from PIL import Image, ImageDraw, ImageCms
import colorsys
# a Display P3 profile, v2 matrix with an sRGB-like curve, made here
def s15(x): return struct.pack('>i', round(x*65536))
def xyz(*v): return b'XYZ \0\0\0\0'+b''.join(map(s15,v))
curve=b'curv\0\0\0\0'+struct.pack('>I',1024)+b''.join(struct.pack('>H',round(65535*((x/12.92) if x<=.04045 else ((x+.055)/1.055)**2.4))) for x in [i/1023 for i in range(1024)])
d=b'Display P3\0'; desc=b'desc\0\0\0\0'+struct.pack('>I',len(d))+d+b'\0'*(4+4+2+1+67)
tags=[(b'desc',desc),(b'cprt',b'text\0\0\0\0own\0'),(b'wtpt',xyz(.9642,1,.8249)),(b'rXYZ',xyz(.51512,.24120,-.00105)),(b'gXYZ',xyz(.29198,.69225,.04189)),(b'bXYZ',xyz(.15710,.06657,.78407)),(b'rTRC',curve),(b'gTRC',curve),(b'bTRC',curve)]
off=128+4+12*len(tags); tab=b''; body=b''
for n,v in tags:
    v+=b'\0'*(-len(v)%4); tab+=n+struct.pack('>II',off+len(body),len(v)); body+=v
size=off+len(body); head=struct.pack('>I4sI4s4s4s',size,b'none',0x02100000,b'mntr',b'RGB ',b'XYZ ')+struct.pack('>6H',2026,1,1,0,0,0)+b'acsp'+b'\0'*28+s15(.9642)+s15(1)+s15(.8249)+b'\0'*48
p3=head+struct.pack('>I',len(tags))+tab+body; assert len(p3)==size; ImageCms.ImageCmsProfile(io.BytesIO(p3))
W,H=2400,1800; im=Image.new('RGB',(W,H),(90,120,150)); dr=ImageDraw.Draw(im)
cols=[(230,60,50),(40,200,80),(50,80,220),(240,200,40),(128,128,128),(200,150,120)]
for i,c in enumerate(cols): dr.rectangle([i*400,0,i*400+399,900],fill=c)
for y in range(900,1800,3): dr.line([0,y,W,y],fill=(y%256,(y*3)%256,90))
im.save('p3.jpg',quality=92,icc_profile=p3); ex=Image.Exif(); ex[0x0112]=6; im.transpose(Image.ROTATE_90).save('p3-turned.jpg',quality=92,icc_profile=p3,exif=ex)
a=Image.new('RGBA',(1600,1200),(0,0,0,0)); ImageDraw.Draw(a).ellipse([200,200,1400,1000],fill=(230,60,50,255)); a.save('clear.png')
g=Image.effect_noise((3000,2000),90).convert('L'); g.save('grey.jpg',quality=95); im.convert('CMYK').save('cmyk.jpg',quality=92)
