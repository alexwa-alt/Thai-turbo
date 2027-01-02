"""python3 build.py [out.html] : cut out the magenta, shrink the art and put it all into one page."""
import sys,os,io,json,base64
from PIL import Image
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));A=os.path.join(H,'art-src')
def key(im):
    a=np.array(im.convert('RGB')).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    bg=np.percentile(m,99) if False else max(np.median(m[:12,:12]),np.median(m[-12:,-12:]),np.percentile(m,97))  # the magenta is never quite #FF00FF
    al=np.clip((bg-18-m)/(bg-18-45),0,1);spill=np.where((al<1)|(m>60),np.clip(m-25,0,None),0);a[...,0]-=spill;a[...,2]-=spill
    return Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8),'RGBA')
ART={}
def add(name,width,cut=False,src=None):
    p=os.path.join(A,(src or name)+'.webp')
    if not os.path.exists(p): return
    im=Image.open(p)
    if cut:
        im=key(im);box=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
        if name!='deck': im=im.crop(box)
    else: im=im.convert('RGB')
    if im.width>width: im=im.resize((width,round(im.height*width/im.width)),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6);ART[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
add('river',1700,src='ferry-river');add('deck',1600,True,'ferry-deck')
add('sit',600,True,'commuter-sit');add('kneel',650,True,'commuter-kneel');add('collector',500,True)
add('open',1600,src='p2-close');add('shut',1600,src='p2-shut')
add('read',1600,src='scene-now-b');add('blink',1600,src='p3-blink');add('memory',1600,src='p3-memory')
import glob
BOOK=os.environ.get('BOOK','book')
if BOOK=='book':
    for n in ['p4-sweet','scene-then-b','p6-home','p7-pier','p8-collector','p9-lane','p10-shop','p11-tin','p12-wait','p13-sweets','p14-early','p15-door','p16-give','p16-read','p17-wrap','p18-now']: add(n,1500)
    for p in sorted(glob.glob(os.path.join(A,'e-*.webp'))): add(os.path.basename(p)[:-5],1500)
# the speakers' faces, cut from their anchor pictures: name -> middle of the face, as parts of the picture
for n,(fx_,fy_) in {'collector':(.507,.14),'commuter':(.522,.14),'grandchild':(.507,.17),'other-old':(.513,.138),'writer-old':(.52,.163)}.items():
    im=key(Image.open(os.path.join(A,n+'.webp')));W_=im.width;r=.085*W_;cx,cy=fx_*W_,fy_*im.height
    face=Image.new('RGBA',im.size,(251,247,236,255));face.alpha_composite(im);face=face.crop((round(cx-r),round(cy-r),round(cx+r),round(cy+r))).resize((144,144),Image.LANCZOS).convert('RGB')
    s=io.BytesIO();face.save(s,'WEBP',quality=88);ART['face-'+n]='data:image/webp;base64,'+base64.b64encode(s.getvalue()).decode()
words=open(os.path.join(H,'words.json')).read()
fx=open(os.path.join(H,'fx.json')).read() if os.path.exists(os.path.join(H,'fx.json')) else '{}'
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,BOOK+'.html')
open(out,'w').write(open(os.path.join(H,BOOK+'.src.html')).read().replace('/*ART*/{}',json.dumps(ART)).replace('/*FX*/{}',fx).replace('/*WORDS*/{}',words))
print(out,os.path.getsize(out)//1024,'KB',len(ART),'pictures')
