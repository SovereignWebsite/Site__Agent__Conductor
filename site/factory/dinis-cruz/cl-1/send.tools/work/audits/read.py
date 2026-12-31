import glob, io
from PIL import Image, ImageCms, ImageOps
S=ImageCms.createProfile('sRGB')
def srgb(im):
    icc=im.info.get('icc_profile'); im=ImageOps.exif_transpose(im); mode=im.mode
    if icc: im=ImageCms.profileToProfile(im.convert('RGB'),ImageCms.ImageCmsProfile(io.BytesIO(icc)),S)
    return im.convert('RGB') if im.mode!='RGBA' else im
def at(im): return [tuple(im.getpixel((int(im.width*x),int(im.height*.25)))) for x in (.09,.25,.42,.58,.75,.92)]
print('want', at(srgb(Image.open('p3.jpg'))))
for f in sorted(glob.glob('out-*.bin')):
    o=Image.open(f); print(f,o.format,o.mode,o.size,'icc' if o.info.get('icc_profile') else 'no icc',dict(o.getexif())); print('    ',at(srgb(o)))
