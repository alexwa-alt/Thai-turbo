# Packs the moving parts one area uses into a single picture: sheet.py <parts folder> <scene.js> <stage.js> <out folder>
import sys,json,re
from PIL import Image
D,scene,stage,O=sys.argv[1:];man=json.load(open(D+'/man.json'));src=open(scene).read()
ids={k for k in man if re.search(r"'"+k+r"'",src)}|{'cloud1d','cloud1n','cloud2d','cloud2n','zwing','zbirdb','lant1','lant2'}
for w in ('zmeera','zboy','zauntie'):
    if w in ids: ids|={w+'l',w+'a'}
if 'floats' in src: ids.add('float')
if 'steam' in src: ids.add('zsteam')
if any(x in src for x in("village","home")): ids|={'frond%d'%i for i in range(4)}
ims={k:Image.open(f'{D}/{k}.png') for k in ids};W=2048;x=y=h=0;pos={}
for k in sorted(ids,key=lambda k:(-ims[k].height,k)):
    i=ims[k]
    if x+i.width+6>W: x=0;y+=h;h=0
    pos[k]=(x+3,y+3);x+=i.width+6;h=max(h,i.height+6)
H=y+h+12;s=Image.new('RGBA',(W,H));out={'px':[1,1,0,.5,3/W,(H-7)/H,2/W,2/H]};s.paste((250,240,215,255),(0,H-10,10,H))
for k,p in pos.items():
    i=ims[k];s.paste(i,p);w,hh,ax,ay=man[k][:4];out[k]=[w,hh,ax,ay,p[0]/W,p[1]/H,i.width/W,i.height/H]
s.save(O+'/atlas.webp',quality=90,method=5);json.dump(out,open(O+'/atlas.json','w'));print(len(ids),(W,H))
