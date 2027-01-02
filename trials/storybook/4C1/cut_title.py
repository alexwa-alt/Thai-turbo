"""python3 cut_title.py picture.jpg : ink on white becomes two see-through lines of lettering, art-src/title-1.webp and title-2.webp."""
import sys,os
from PIL import Image
import numpy as np
H=os.path.dirname(os.path.abspath(__file__))
L=np.array(Image.open(sys.argv[1]).convert('L')).astype(float)
al=np.clip((240-L)/(240-45),0,1)
ys,xs=np.where(al>.25);al=al[ys.min()-20:ys.max()+20,xs.min()-20:xs.max()+20];h,w=al.shape
# the line break: the left-to-right path through the middle that crosses the least ink, so no tail or loop is cut off
a,z=int(h*.28),int(h*.72);cost=al[a:z]*100+np.abs(np.linspace(-1,1,z-a))[:,None]*.05
acc=cost.copy();back=np.zeros(acc.shape,int)
for x in range(1,w):
    for y in range(z-a):
        lo=max(0,y-2);k=lo+int(np.argmin(acc[lo:y+3,x-1]));acc[y,x]+=acc[k,x-1];back[y,x]=k
y=int(np.argmin(acc[:,-1]));seam=np.zeros(w,int)
for x in range(w-1,-1,-1): seam[x]=y+a;y=back[y,x]
top=np.arange(h)[:,None]<seam
for n,mask in ((1,top),(2,~top)):
    rgba=np.zeros((h,w,4),np.uint8);rgba[...,:3]=(36,30,58);rgba[...,3]=(al*mask*255).astype(np.uint8)
    Image.fromarray(rgba,'RGBA').resize((1000,round(h*1000/w)),Image.LANCZOS).save(os.path.join(H,'art-src',f'title-{n}.webp'),quality=90,method=6)
