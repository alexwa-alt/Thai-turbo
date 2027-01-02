# Turns what kids.js painted into web pictures, all cropped to one box so that the three stand on the same floor
from PIL import Image;import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));paper=[v/255 for v in(247,245,239)]
ims=[Image.open(f'work/live/kid{k}.png').convert('RGBA') for k in range(3)]
boxes=[i.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox() for i in ims]
box=(min(b[0] for b in boxes),min(b[1] for b in boxes),max(b[2] for b in boxes),max(b[3] for b in boxes))
for k,i in enumerate(ims):
    r,g,b,a=i.crop(box).split();o=Image.merge('RGBA',[x.point(lambda v,q=q:int(v*q)) for x,q in zip((r,g,b),paper)]+[a]);o.thumbnail((220,300));o.save(f'../game/art/kid{k}.webp',quality=84,method=6)
print(o.size)
