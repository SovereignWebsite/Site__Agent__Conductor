import io,zipfile,hashlib
from PIL import Image
im=Image.open('front.png').convert('RGB');o=io.BytesIO();im.quantize(128).save(o,'PNG',optimize=True);z=io.BytesIO();z.write(o.getvalue())
with zipfile.ZipFile(z,'a',zipfile.ZIP_DEFLATED) as f:
    for n in ['START-HERE.md','LICENCE.txt','templates/cards.md','templates/tool-sets.json','examples/made-up-day.png']:
        zi=zipfile.ZipInfo(n,(2026,12,31,0,0,0));zi.compress_type=zipfile.ZIP_DEFLATED;zi.external_attr=0o644<<16;f.writestr(zi,open('zip/'+n,'rb').read())
b=z.getvalue();open('one-job-v7.png','wb').write(b);print(len(b),hashlib.sha256(b).hexdigest())
