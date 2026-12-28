import os.path;A=os.path.dirname(os.path.abspath(__file__))
from PIL import Image;import glob,os,sys
n=0
for f in (x for x in glob.glob(A+'/work/out/t-*.png') if len(sys.argv)<2 or os.path.basename(x).split('-')[1] in sys.argv[1:]):
    o=A+'/../game/art/'+os.path.basename(f)[:-3]+'webp';i=Image.open(f).convert('RGB');i.resize((480,269),Image.LANCZOS).save(o,quality=80,method=6);n+=os.path.getsize(o)
print(i.size,n//1024,'KB')
