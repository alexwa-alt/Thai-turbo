"""Turn the raw Gemini pictures (in $RAW) into the small cut-out files the book uses, with outlines and painting order.
Run after gen.py:  RAW=raw python3 cut.py   (needs Pillow and numpy; no API calls)"""
from PIL import Image,ImageFilter
import numpy as np,json,random,os,glob
RAW=os.environ.get('RAW','raw');H=os.path.dirname(os.path.abspath(__file__));os.chdir(H)
src=lambda n:Image.open(glob.glob(f'{RAW}/{n}.[jp][pn]g')[0]).convert('RGB')
def key(im):
    a=np.array(im).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    al=np.clip((170-m)/110,0,1);spill=np.where((al<1)|(m>60),np.clip(m-25,0,None),0);a[...,0]-=spill;a[...,2]-=spill
    return Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8),'RGBA')
box=lambda im:im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
def save(im,n,w):
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(f'art/{n}.webp',quality=88,method=6);return im
# name: (width, top crop, bottom crop) - crops remove leftovers of the reference picture
C={'calf-lie':(900,0,1),'calf-call':(850,0,1),'calf-mud':(800,0,.80),'calf-walk':(850,0,1),'calf-walk2':(850,0,1),'mum-happy':(900,0,1),
   'duck':(650,0,1),'frog':(600,0,.915),'dog':(800,.215,1),'hen':(700,0,1),'house':(800,0,1)}
for n,(w,t,b) in C.items():
    im=src(n);im=im.crop((0,int(im.height*t),im.width,int(im.height*b)));k=key(im);save(k.crop(box(k)),n,w)
m=np.array(Image.open('art/mum-happy.webp').convert('RGBA')).astype(float);h,w=m.shape[:2]
m[...,3]*=np.clip((np.arange(w)/w-.01)/.24,0,1)[None,:]*np.clip((1-np.arange(h)/h)/.12,0,1)[:,None]
Image.fromarray(m.astype(np.uint8),'RGBA').save('art/mum-happy.webp',quality=88)
for n in ['pond','road','dusk','evening']: save(src('plate-'+n),'plate-'+n,2200)
random.seed(4);seeds={}
def outline(n,start,step):
    im=Image.open(f'art/{n}.webp').convert('RGBA');a=np.array(im).astype(float)
    lum=im.convert('L');l=np.array(lum).astype(float);bl=np.array(lum.filter(ImageFilter.GaussianBlur(5))).astype(float)
    edge=np.array(im.getchannel('A').filter(ImageFilter.MinFilter(7))).astype(float)
    al=np.maximum(np.clip((bl-l-9)/22,0,1)*(a[...,3]/255),np.clip((a[...,3]-edge)/255,0,1)*.9)
    o=np.zeros(a.shape);o[...,:3]=(74,55,43);o[...,3]=al*255;Image.fromarray(o.astype(np.uint8),'RGBA').save(f'art/{n}-line.webp',quality=82)
    h,w=a.shape[:2];sx,sy=start[0]*w,start[1]*h;pts=[]
    for y in range(step//2,h,step):
        for x in range(step//2,w,step):
            if a[max(0,y-step//2):y+step//2,max(0,x-step//2):x+step//2,3].max()>60:
                px,py=x+random.uniform(-.3,.3)*step,y+random.uniform(-.3,.3)*step
                pts.append((((px-sx)**2+(py-sy)**2)**.5+random.uniform(0,step*1.6),round(px/w,4),round(py/h,4)))
    seeds[n]={'r':step/w,'p':[[x,y] for _,x,y in sorted(pts)]}
for n,s,st in [('calf',(.2,.22),48),('mother-in-mud',(.65,.3),52),('duck',(.8,.2),40),('frog',(.45,.15),38),('dog',(.25,.2),46),('hen',(.25,.12),42),('house',(.5,.05),50),('mum-happy',(.7,.3),54)]: outline(n,s,st)
open('art/seeds.js','w').write('const SEEDS='+json.dumps(seeds,separators=(',',':'))+';\n')
