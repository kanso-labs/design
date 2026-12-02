# Sets LABS for the Kanso Labs logo, in the frame of source/kanso.svg:
# Roboto Serif 400, opsz 144, cap height 180 (half KANSO's), its cap line 180
# units under KANSO's baseline, letters spaced by their centres so L's left edge
# meets K's and S's right edge meets O's. Writes brand/source/labs.svg.
#
# Run it with Python 3 and fontTools, brotli and skia-pathops
# (pip install fonttools brotli skia-pathops):
#
#   python brand/scripts/labs.py
#
# then `npm run brand:compose` and `npm run brand:render`.
import os, re
from setword import setword, font, cap, glyph_path
from fontTools.svgLib.path import parse_path
from fontTools.pens.recordingPen import RecordingPen
import pathops

source = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'source')
src = open(os.path.join(source, 'kanso.svg')).read()
d = re.search(r' d="([^"]+)"', src).group(1)
p = pathops.Path(); parse_path(d, p.getPen())
# Contours of K: the ones left of KANSO's first letter gap. K has no overshoot,
# so its bounds are the cap line and the baseline.
cs = list(p.contours)
xmin = min(c.bounds[0] for c in cs)
k = [c for c in cs if c.bounds[0] < xmin + 50]
kt = min(c.bounds[1] for c in k); kb = max(c.bounds[3] for c in k)
left = xmin; right = max(c.bounds[2] for c in cs)
print('K cap line', kt, 'baseline', kb, 'cap', kb - kt, 'x', left, right)
capref = cap(font(400))
f = font(400)
def half(ch, h):
    g,_ = glyph_path(f, ch); b = g.bounds; return (b[2]-b[0])/2*(h/capref)
lc = (kb - kt) / 2
gap = lc
span = (right - left) - half('L', lc) - half('S', lc)
pitch = span / 3 / lc
dd, b = setword('LABS', 400, pitch=pitch, capref=capref, capheight=lc,
                x0=left + half('L', lc), baseline=kb + gap + lc)
r = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
w, h = b[2]-b[0], b[3]-b[1]
open(os.path.join(source, 'labs.svg'), 'w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{r(b[0])} {r(b[1])} {r(w)} {r(h)}" width="{r(w/10)}" height="{r(h/10)}">
  <title>LABS</title>
  <path fill="#1a1a1a" fill-rule="evenodd" d="{dd}"/>
</svg>
''')
print('LABS bbox', [round(v,1) for v in b], 'pitch', round(pitch,3))
