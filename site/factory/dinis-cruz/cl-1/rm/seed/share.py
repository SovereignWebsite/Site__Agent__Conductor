"""Draws share.jpg, 1200 by 630, for the link previews. Usage: python3 share.py <output file>. Needs pillow. Apache 2.0."""
import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.new("RGB", (1200, 630), "#fffdf7"); d = ImageDraw.Draw(im)
def font(n, bold=False):
    for f in ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else ""), "/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf" % ("Bold" if bold else "Regular")):
        try: return ImageFont.truetype(f, n)
        except OSError: pass
    sys.exit("no font found")
d.rectangle((0, 0, 1200, 90), fill="#1c7f5b"); d.text((60, 26), "RISKMANDATE ISSUES", font=font(32, True), fill="white")
d.text((60, 150), "What can your agent do?", font=font(64, True), fill="#1a1a1a")
d.text((60, 240), "What did you ask it to do?", font=font(64, True), fill="#1a1a1a")
d.text((60, 330), "What is in the way?", font=font(64, True), fill="#1a1a1a")
d.text((60, 460), "Behaviour policies, assessed one by one, and sent as pictures.", font=font(30), fill="#444444")
im.save(sys.argv[1], quality=88)
