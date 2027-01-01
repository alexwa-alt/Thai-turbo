"""The 1A2 page-1 pieces (calf, blink, Mum, mud pool, palm, grass, first background), from raw pictures in $RAW.
Run before cut.py. Writes into $OUT (default art/). Needs Pillow and numpy."""
from PIL import Image
import numpy as np,os,glob
H=os.path.dirname(os.path.abspath(__file__));RAW=os.path.abspath(os.environ.get('RAW','raw'));O=os.path.abspath(os.environ.get('OUT',os.path.join(H,'art')));os.makedirs(O,exist_ok=True)
src=lambda n:Image.open(glob.glob(f'{RAW}/{n}.[jp][pn]g')[0]).convert('RGB')
def key(n):
    a=np.array(src(n)).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    al=np.clip((170-m)/110,0,1);spill=np.where((al<1)|(m>60),np.clip(m-25,0,None),0);a[...,0]-=spill;a[...,2]-=spill
    return Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8),'RGBA')
box=lambda im:im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
def save(im,n,w):
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(f'{O}/{n}.webp',quality=88,method=6)
a,b=key('calf-stand'),key('calf-stand-blink');q=box(a);save(a.crop(q),'calf',1000);save(b.crop(q),'calf-blink',1000)
for n,w in [('palm',600)]: k=key(n);save(k.crop(box(k)),n,w)
# Mum: fade her straight left side
k=key('mother-in-mud');k=k.crop(box(k));m=np.array(k).astype(float);w=m.shape[1];m[...,3]*=np.clip((np.arange(w)/w-.02)/.3,0,1)[None,:]
save(Image.fromarray(m.astype(np.uint8),'RGBA'),'mother-in-mud',800)
# mud pool: drop the stray strip above it
k=key('mud-pool');k=k.crop(box(k));al=np.array(k)[...,3];gap=next((y for y in range(10,k.height//2) if not (al[y]>40).any()),0)
k=k.crop((0,gap,k.width,k.height));save(k.crop(box(k)),'mud-pool',1100)
# grass: split four tufts, then warm the brown leaves towards green (flowers kept)
g=key('grass-tufts');g=g.crop(box(g));cols=(np.array(g)[...,3]>60).sum(0)
cuts=[0]+[min(range(int(g.width*(i/4-.08)),int(g.width*(i/4+.08))),key=lambda x:cols[x]) for i in (1,2,3)]+[g.width]
for i in range(4):
    t=g.crop((cuts[i],0,cuts[i+1],g.height));a=np.array(t.crop(box(t))).astype(float)
    a[...,:3]=np.where((a[...,0]>200)[...,None],a[...,:3],a[...,:3]*np.array([.98,1.18,.92])+np.array([14,18,8]))
    save(Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA'),f'grass{i+1}',350)
save(src('plate-1-morning'),'plate-morning',2200)
