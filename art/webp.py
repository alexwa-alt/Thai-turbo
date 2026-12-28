import os.path;A=os.path.dirname(os.path.abspath(__file__))
from PIL import Image;import glob,os
O=A+'/work/out/';n=0
for f in [x for x in glob.glob(O+'*.png') if not os.path.basename(x).startswith('t-')]:
    k=os.path.basename(f)[:-4];i=Image.open(f);i=i.convert('RGB') if k in('day','night','tile') or '-' in k else i.convert('RGBA')
    if k in('storm','fair'): i=i.resize((1000,560))
    o=A+f'/../game/art/{k}.webp';i.save(o,quality=84,method=6);n+=os.path.getsize(o)
print(len([x for x in glob.glob(O+'*.png') if not os.path.basename(x).startswith('t-')]),'files',n//1024,'KB')
