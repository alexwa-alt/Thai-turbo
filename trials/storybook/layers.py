"""Outlines and painting order for the pieces that are drawn in front of the reader. No API calls."""
from PIL import Image,ImageFilter
import numpy as np,json,random
random.seed(4);seeds={}
def make(n,start,step,line=True):
    im=Image.open(f'art/{n}.webp').convert('RGBA');a=np.array(im).astype(float)
    if line:
        lum=im.convert('L');l=np.array(lum).astype(float);bl=np.array(lum.filter(ImageFilter.GaussianBlur(5))).astype(float)
        al=np.clip((bl-l-9)/22,0,1)*(a[...,3]/255)
        edge=np.array(im.getchannel('A').filter(ImageFilter.MinFilter(7))).astype(float)
        al=np.maximum(al,np.clip((a[...,3]-edge)/255,0,1)*.9)
        out=np.zeros(a.shape);out[...,:3]=(74,55,43);out[...,3]=al*255
        Image.fromarray(out.astype(np.uint8),'RGBA').save(f'art/{n}-line.webp',quality=85)
    h,w=a.shape[:2];sx,sy=start[0]*w,start[1]*h;pts=[]
    for y in range(step//2,h,step):
        for x in range(step//2,w,step):
            if a[max(0,y-step//2):y+step//2,max(0,x-step//2):x+step//2,3].max()>60:
                px,py=x+random.uniform(-.3,.3)*step,y+random.uniform(-.3,.3)*step
                pts.append((((px-sx)**2+(py-sy)**2)**.5+random.uniform(0,step*1.6),round(px/w,4),round(py/h,4)))
    seeds[n]={'r':step/w,'p':[[x,y] for _,x,y in sorted(pts)]};print(n,len(pts))
make('calf',(.2,.22),48);make('mother-in-mud',(.65,.3),52)
open('art/seeds.js','w').write('const SEEDS='+json.dumps(seeds,separators=(',',':'))+';\n')
