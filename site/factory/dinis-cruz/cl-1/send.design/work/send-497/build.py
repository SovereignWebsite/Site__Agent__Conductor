"""Puts the look and the icons of #606, and one example picture, into one page: python3 build.py <Issues__Send> <monarch.webp> <out.html>"""
import base64, io, pathlib, sys
from PIL import Image
other = pathlib.Path(sys.argv[1]) / 'issues/send-606/work/cl-2.send.conductor'
s = (pathlib.Path(__file__).parent / 'first.src.html.txt').read_text()
im = Image.open(sys.argv[2]).convert('RGB').resize((380, 475)); b = io.BytesIO(); im.save(b, 'WEBP', quality=72)
for mark, text in (('/*LOOK*/', (other / 'look.css').read_text()), ('/*ICONS*/', (other / 'icons.js').read_text()), ('/*COMMON*/', (other / 'common.js').read_text()), ('/*PICTURE*/', 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode())):
    assert s.count(mark) == 1, mark; s = s.replace(mark, text)
pathlib.Path(sys.argv[3]).write_text(s)
