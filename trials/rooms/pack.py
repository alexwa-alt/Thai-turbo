"""Packs each scene's layers into one picture and lists where each went: python3 -I pack.py <out folder> [scene ...]"""
import json,os,sys
from PIL import Image
O=sys.argv[1];X,Y,PAD,W=600,300,36,2560
for k in sys.argv[2:] or sorted(os.listdir(O+'/raw')):
    d=f'{O}/raw/{k}';items=[]
    for l in json.load(open(d+'/list.json')):
        i=Image.open(f"{d}/{l['n']}.png").convert('RGBA')
        if l.get('hole'):
            x,y,w,h=l['hole'];i.paste((0,0,0,0),(x+X,y+Y,x+X+w,y+Y+h))
        if l['n']=='shell':
            items.append(('wall',i.crop((X,Y,X+2000,Y+822)),0,0));items.append(('floor',i.crop((X,Y+822,X+2000,Y+1120)),0,822));continue
        b=i.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox()
        if not b: print(k,l['n'],'EMPTY');continue
        b=(max(0,b[0]-PAD),max(0,b[1]-PAD),min(i.width,b[2]+PAD),min(i.height,b[3]+PAD));c=i.crop(b)
        if c.width>W-4: c=c.crop(((c.width-W+4)//2,0,(c.width-W+4)//2+W-4,c.height));b=(b[0]+((b[2]-b[0])-W+4)//2,)+b[1:]
        items.append((l['n'],c,b[0]-X,b[1]-Y))
    items.sort(key=lambda t:-t[1].height);x=y=row=0;at={}
    for n,c,sx,sy in items:
        if x+c.width>W: x=0;y+=row+2;row=0
        at[n]=[x,y,c.width,c.height,sx,sy];x+=c.width+2;row=max(row,c.height)
    A=Image.new('RGBA',(W,y+row))
    for n,c,_,_ in items: A.paste(c,tuple(at[n][:2]))
    os.makedirs(O+'/site/art',exist_ok=True);A.save(f'{O}/site/art/{k}.webp',quality=84,method=5);json.dump(at,open(f'{O}/site/art/{k}.json','w'));print(k,A.size,os.path.getsize(f'{O}/site/art/{k}.webp')//1024,'KB',len(at))
