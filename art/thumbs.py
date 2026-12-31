import os.path;A=os.path.dirname(os.path.abspath(__file__))
from PIL import Image;import glob,os,sys
n=0
for f in (x for x in glob.glob(A+'/work/out/t-*.png') if len(sys.argv)<2 or os.path.basename(x).split('-')[1] in sys.argv[1:]):
    o=A+'/../game/art/'+os.path.basename(f)[:-3]+'webp';i=Image.open(f).convert('RGB');w=round(i.height*480/269);x=max(0,(i.width-w)//2);i=i.crop((x,0,x+min(w,i.width),i.height));i.resize((480,269),Image.LANCZOS).save(o,quality=80,method=6);n+=os.path.getsize(o)
print(i.size,n//1024,'KB')
