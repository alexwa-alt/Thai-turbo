"""python3 cut_book.py ART_DIR ANCHOR_DIR : cut the page 1 and title card pictures into art.js (WebP data URIs)."""
import sys,io,json,base64
import numpy as np
from PIL import Image
from scipy import ndimage as nd
art,anchors=sys.argv[1:]
def load(p):
    import os
    if not os.path.exists(p): p=p[:-4]+'.webp'   # the copies kept in story-assets/T-papercard/_sheets
    return np.array(Image.open(p).convert('RGB')).astype(float)
def keyed(im):
    """RGBA with the magenta removed and the pink rim taken off."""
    m=(np.minimum(im[...,0],im[...,2])-im[...,1])<90
    m=nd.binary_erosion(nd.binary_opening(m,iterations=2),iterations=1,border_value=1)
    rim=~nd.binary_erosion(m,iterations=5,border_value=1)
    rgb=im.copy(); spill=np.clip(np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1]-25,0,None)*rim
    rgb[...,0]-=spill; rgb[...,2]-=spill
    return np.dstack([rgb.clip(0,255),nd.gaussian_filter(m.astype(float),0.8)*255]).astype(np.uint8),m
def uri(a,scale=1,q=86):
    p=Image.fromarray(a)
    if scale!=1: p=p.resize((round(p.width*scale),round(p.height*scale)),Image.LANCZOS)
    b=io.BytesIO(); p.save(b,'WEBP',quality=q)
    return {'w':p.width,'h':p.height,'src':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()}
out={}
def sheet(file,cols,rows,names,scale,by_order=False):
    im=load(file); rgba,m=keyed(im); H,W=m.shape
    lab,n=nd.label(m); size=nd.sum(m,lab,range(1,n+1)); cells={}
    for i,sl in enumerate(nd.find_objects(lab)):
        if size[i]<300: continue
        cy=(sl[0].start+sl[0].stop)/2; cx=(sl[1].start+sl[1].stop)/2
        cells.setdefault(int(cy/(H/rows))*cols+int(cx/(W/cols)),[]).append(i+1)
    if by_order:  # pieces not on an even grid: take each row's largest pieces, left to right
        got=[]
        for row in range(rows):
            ids=[i for v in cells.values() for i in v if int(np.mean(np.where(lab==i)[0])/(H/rows))==row]
            got+=sorted(sorted(ids,key=lambda i:-size[i-1])[:cols],key=lambda i:np.mean(np.where(lab==i)[1]))
        cells={c:[i] for c,i in enumerate(got)}
    assert sorted(cells)==list(range(cols*rows)),(file,sorted(cells))
    for c,ids in cells.items():
        ys,xs=np.where(np.isin(lab,ids)); y0,y1,x0,x1=max(0,ys.min()-3),ys.max()+4,max(0,xs.min()-3),xs.max()+4
        piece=rgba[y0:y1,x0:x1].copy()
        keep=nd.binary_dilation(np.isin(lab[y0:y1,x0:x1],ids),iterations=3); piece[...,3]*=keep
        out[names[c]]=uri(piece,scale); out[names[c]].update(f=W/2000*scale,ox=int(x0)*scale,oy=int(y0)*scale)
sheet(f'{art}/2B2-frame-parts.jpg',3,2,'childHead childBody childArm granHead granBody granArm'.split(),0.6)
def mirror(n):
    """The child's body was drawn turned away from Grandma, so flip it."""
    p=Image.open(io.BytesIO(base64.b64decode(out[n]['src'].split(',')[1]))).transpose(Image.FLIP_LEFT_RIGHT); out[n]=uri(np.array(p.convert('RGBA')))
mirror('childBody')
sheet(f'{art}/2B2-village-props.jpg',4,2,'house banana bamboo jar riceTall riceShort fence spire'.split(),0.65)
sheet(f'{art}/2B2-sea-props.jpg',4,2,'waveTall waveLow spray rockTall rockSmall boat palm shrub'.split(),0.65)
book=art.replace('page1','book')
sheet(f'{book}/2B2-ramasun-parts2.jpg',4,3,['r_'+n for n in 'head torso hips axe upperA foreA upperB foreB thighA shinA thighB shinB'.split()],0.72,by_order=True)
sheet(f'{book}/2B2-farmer-parts.jpg',3,2,'manHead manBody manArm womanHead womanBody womanArm'.split(),0.6)
wonder=art.replace('page1','wonder')
sheet(f'{wonder}/2B2-rice-parts.jpg',4,2,'rice0 rice1 rice2 rice3 frogSit frogLeap frogFront lily'.split(),0.4)
sheet(f'{wonder}/2B2-box-parts.jpg',2,3,'bx_ms bx_fan bx_scroll bx_slab bx_paper bx_plane'.split(),0.5)
sheet(f'{wonder}/2B2-box-scroll.jpg',1,1,['bx_scroll'],0.3)   # clouds only on the rolls, so the words have a clear middle
sheet(f'{wonder}/2B2-book-parts.jpg',2,2,'mbCover mbOpen lamp smoke'.split(),0.45)
rgba,m=keyed(load(f'{art}/2B2-strip-sea.jpg')); out['sea']=uri(rgba[:,:,:],0.6,82)
out['sky']=uri(load(f'{art}/2B2-strip-sky.jpg').astype(np.uint8),0.75,80)
rgba,m=keyed(load(f'{art}/2B2-theatre.jpg')); out['theatre']=uri(rgba,0.6,82)
rgba,m=keyed(load(f'{anchors}/2B2-ramasun.jpg')); ys,xs=np.where(m)
sh=rgba[ys.min():ys.max()+1,xs.min():xs.max()+1].copy(); sh[...,:3]=(24,18,14); out['shadow']=uri(sh,0.6,80)
open('art.js','w').write('const ART='+json.dumps(out)+';\n')
print({k:(v['w'],v['h']) for k,v in out.items()}); print(len(open('art.js').read())//1024,'KB')
