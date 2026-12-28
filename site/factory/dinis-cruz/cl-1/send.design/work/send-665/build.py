"""Puts the look and the icons of send-606 (Issues__Send) into one page: python3 build.py <a checkout of Issues__Send> <out.html>"""
import pathlib, sys
here, other = pathlib.Path(__file__).parent, pathlib.Path(sys.argv[1]) / 'issues/send-606/work/cl-2.send.conductor'
s = (here / 'who.src.html.txt').read_text()
for mark, name in (('/*LOOK*/', 'look.css'), ('/*ICONS*/', 'icons.js'), ('/*COMMON*/', 'common.js')):
    assert s.count(mark) == 1, mark; s = s.replace(mark, (other / name).read_text())
pathlib.Path(sys.argv[2]).write_text(s)
