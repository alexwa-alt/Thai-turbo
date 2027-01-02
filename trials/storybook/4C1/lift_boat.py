"""python3 lift_boat.py : takes the boat out of the page 13 painting so it can sail away.
Makes art-src/p12-empty.webp (the river without it) and art-src/p12-boat.webp (the boat, its wake and reflection)."""
import os
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));A=os.path.join(H,'art-src')
im=Image.open(os.path.join(A,'p12-wait.webp')).convert('RGB');w,h=im.size
# points are read off a close-up that starts 20% across and 15% down, at .98 of full size
at=lambda s:[(.2*w+x/.98,.15*h+y/.98) for x,y in (map(float,p.split(',')) for p in s.split())]
HULL=at('370,268 395,254 470,248 600,238 652,258 655,278 643,286 643,300 662,294 695,276 712,288 695,330 668,366 610,390 500,402 392,402 345,384 328,352 368,340 364,326 386,322 398,336 408,330 398,282 378,286')
AROUND=at('300,225 560,205 730,260 730,340 715,375 700,420 670,520 420,530 330,500 120,560 60,530 120,470 240,420 300,395 310,340 350,320 350,260')
def mask(poly,blur):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(poly,fill=255);return np.array(m.filter(ImageFilter.GaussianBlur(blur))).astype(float)/255
a=np.array(im).astype(float)
# the water and mist behind: for each row, carried across the gap from clean paint either side, softly blurred
hole=mask(AROUND,2)>.02;bg=a.copy()
for y in np.where(hole.any(1))[0]:
    xs=np.where(hole[y])[0];l,r=xs[0],xs[-1]+1
    left=a[y,max(0,l-140):l].mean(0);right=a[y,r:r+140].mean(0);u=np.linspace(0,1,r-l)[:,None];bg[y,l:r]=left*(1-u)+right*u
bg=np.array(Image.fromarray(bg.astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(float)
rs=np.random.RandomState(2);paint=np.array(Image.fromarray((rs.rand(h//6,w//6)*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
bg+= (paint*7+(rs.rand(h,w)-.5)*8)[...,None]          # paper grain, so the patch isn't smoother than the rest
soft=mask(AROUND,14)[...,None];empty=a*(1-soft)+bg*soft
Image.fromarray(np.clip(empty,0,255).astype(np.uint8)).save(os.path.join(A,'p12-empty.webp'),quality=90,method=6)
dark=np.clip((empty.mean(2)-a.mean(2)-6)/55,0,1)*mask(AROUND,22)
al=np.maximum(dark,mask(HULL,2))
rgba=np.dstack([a,al*255]).astype(np.uint8);ys,xs=np.where(al>.03);box=(int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1)
Image.fromarray(rgba,'RGBA').crop(box).save(os.path.join(A,'p12-boat.webp'),quality=90,method=6)
print('boat box',box,'painting',w,h)
