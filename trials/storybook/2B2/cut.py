"""python3 cut.py SHEET : cut a magenta parts sheet into pieces, trim the pink rim, write pieces.js.
Cells are a 4 by 3 grid, in the order the prompt asks for."""
import sys,io,json,base64
import numpy as np
from PIL import Image
from scipy import ndimage as nd
NAMES='head torso hips pin upperA foreA upperB foreB thighA shinA thighB shinB'.split()
im=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float)
H,W=im.shape[:2]
r,g,b=im[...,0],im[...,1],im[...,2]
pink=np.minimum(r,b)-g                       # how magenta a pixel is
solid=nd.binary_opening(pink<90,iterations=2)
lab,n=nd.label(solid)
size=nd.sum(solid,lab,range(1,n+1))
cells={}
for i,sl in enumerate(nd.find_objects(lab)):
    if size[i]<500: continue
    cy=(sl[0].start+sl[0].stop)/2; cx=(sl[1].start+sl[1].stop)/2
    c=int(cy/(H/3))*4+int(cx/(W/4))
    cells.setdefault(c,[]).append(i+1)
assert sorted(cells)==list(range(12)),sorted(cells)
out={}
for c,ids in cells.items():
    m=nd.binary_fill_holes(np.isin(lab,ids))
    m=nd.binary_erosion(m,iterations=2)
    ys,xs=np.where(m); y0,y1,x0,x1=ys.min()-3,ys.max()+4,xs.min()-3,xs.max()+4
    rgb=im[y0:y1,x0:x1].copy(); a=nd.gaussian_filter(m[y0:y1,x0:x1].astype(float),0.8)
    spill=np.clip(np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1]-25,0,None)*(~nd.binary_erosion(m[y0:y1,x0:x1],iterations=5))
    rgb[...,0]-=spill; rgb[...,2]-=spill
    p=Image.fromarray(np.dstack([rgb.clip(0,255),a*255]).astype(np.uint8),'RGBA')
    buf=io.BytesIO(); p.save(buf,'WEBP',quality=90)
    out[NAMES[c]]={'x':int(x0),'y':int(y0),'w':p.width,'h':p.height,'src':'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()}
open('pieces.js','w').write(f'const SHEET_W={W};\nconst PIECES={json.dumps(out)};\n')
print({k:(v['w'],v['h']) for k,v in out.items()})
