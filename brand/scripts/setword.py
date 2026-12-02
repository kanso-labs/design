# Sets a word in Roboto Serif (opsz 144, wdth 100, GRAD 0) at a cap height of
# 360 units, letters spaced by bbox centres `pitch` cap heights apart, outlined.
# labs.py uses it to set LABS. The font is the brand's own copy of Roboto Serif,
# served from public/brand/typography/fonts/.
import os, sys, json
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import pathops

FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'brand', 'typography', 'fonts', 'roboto-serif', 'roboto-serif-latin-opsz-normal.woff2')
_cache = {}
def font(wght):
    if wght not in _cache:
        f = TTFont(FONT)
        _cache[wght] = instancer.instantiateVariableFont(f, {'opsz': 144, 'wght': wght}, overlap=instancer.OverlapMode.REMOVE)
    return _cache[wght]

def glyph_path(f, ch):
    gs = f.getGlyphSet(); name = f.getBestCmap()[ord(ch)]
    p = pathops.Path(); pen = p.getPen(glyphSet=gs); gs[name].draw(pen)
    p.simplify(); return p, gs

def cap(f):
    p,_ = glyph_path(f,'H'); b = p.bounds; return b[3]-b[1]

def setword(word, wght=400, pitch=1.55, capref=None, x0=0.0, baseline=None, capheight=360):
    """Returns (svg path d, bbox) with letter centres pitch*360 apart starting at x0 (centre of first)."""
    f = font(wght); ch_ = capref or cap(f); s = capheight/ch_
    out = []; boxes=[]
    for i, c in enumerate(word):
        p,_ = glyph_path(f, c); b = p.bounds
        cx = (b[0]+b[2])/2
        tx = x0 + i*pitch*capheight - cx*s
        out.append((p, s, tx)); 
    # combine into svg with y flip: y' = baseline - y*s
    bl = baseline if baseline is not None else 360
    d=[]; xs=[]; ys=[]
    for p,s,tx in out:
        sp = SVGPathPen(None, ntos=lambda v: ('%.1f'%v).rstrip('0').rstrip('.'))
        tp = TransformPen(sp, (s,0,0,-s,tx,bl))
        p.draw(tp); d.append(sp.getCommands())
        b=p.bounds; xs += [b[0]*s+tx, b[2]*s+tx]; ys += [bl-b[3]*s, bl-b[1]*s]
    return ' '.join(d), (min(xs),min(ys),max(xs),max(ys))

if __name__=='__main__':
    word = sys.argv[1]; wght=int(sys.argv[2]) if len(sys.argv)>2 else 400
    d,b = setword(word,wght)
    print(json.dumps({'bbox':b,'cap':cap(font(wght))}))
