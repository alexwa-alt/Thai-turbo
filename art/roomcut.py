"""Makes game/art/roomcut-0.webp to -2.webp and src/64b-room-data.js from split.js's pictures: node split.js <folder> && python3 roomcut.py <folder>
Eight rooms to a picture, two across, each 1000 by 560. Red: furniture. Green: window glass. Blue, on the floor: how far below a piece of furniture you are, for its reflection."""
import json,sys
import numpy as np
from PIL import Image
D=sys.argv[1];info=json.load(open(D+'/info.json'));R=sorted(info);out={}
sheets=[np.zeros((2240,2000,3),np.uint8) for _ in range((len(R)+7)//8)]
for n,r in enumerate(R):
    a=np.asarray(Image.open(f'{D}/{r}-rest.png').convert('RGBA'));al=a[...,3].astype(float);s=info[r]
    black=(a[...,:3].max(2)<14)&(al>240);glass=np.zeros(black.shape,bool)
    wins=s.get('win') or ([[540,90,1420,716]] if r=='hlaundry' else [])
    for x,y,w,h in wins: glass[y:y+h,x:x+w]=black[y:y+h,x:x+w]
    solid=np.where(al>150,al,0)
    if r=='family': solid[:812]=0
    for x,y,w,h in wins: # the frame stands out from the wall, the glass does not
        if r=='family': solid[y-12:y+h+24,x-26:x+w+26]=al[y-12:y+h+24,x-26:x+w+26]
    red=np.where(glass,0,solid)
    base=np.zeros(al.shape);foot=np.full(2000,-1)
    for x in range(2000):
        ys=np.nonzero(solid[822:1112,x]>150)[0]
        if len(ys) and not (822+ys[0]>880 and len(ys)<112): foot[x]=822+ys[-1];y=np.arange(foot[x]+1,1120);base[y,x]=np.clip(y-foot[x],1,250)
    im=np.dstack([red,glass*255.,base]).astype(np.uint8);S=sheets[n//8];i=n%8
    small=np.asarray(Image.fromarray(im).resize((1000,560),Image.BOX));S[i//2*560:i//2*560+560,i%2*1000:i%2*1000+1000]=small
    # a strip of bare wall, for the side walls. It is used twice, the second time mirrored, as few rooms have a wide one
    cover=(solid>60)|glass;
    for x_,y_,k,_ in s.get('lamp',[]): cover[:int(y_+100*k),max(0,int(x_-50*k)):int(x_+50*k)]=True
    cost=cover[80 if r[0]=='h' and r!='hospital' else 0:822].sum(0);c=np.convolve(cost,np.ones(56),'valid');x=int(c.argmin())
    # and a strip of bare floor, for where the floor runs on past the edge
    fc=np.convolve((al[830:1110]>12).sum(0) if r not in('hdoor','hlaundry') else (al[830:1110]>0).sum(0),np.ones(110),'valid');fx=int(fc.argmin())
    out[r]=dict(at=[n//8,i%2*1000,i//2*560],win=wins,lamp=[[x_,y_,round(k,2),0 if col=='yel' else 1] for x_,y_,k,col in s.get('lamp',[])],bare=[x,fx])
    if c.min()>9000: print(r,'no bare wall',int(c.min()))
    if fc.min()>200: print(r,'no bare floor',int(fc.min()))
for i,s in enumerate(sheets): Image.fromarray(s).save(f'../game/art/roomcut-{i}.webp',quality=90,method=6)
open('../src/64b-room-data.js','w').write('// Where the windows and lamps are in each room, and where its outlines are in game/art/roomcut-*.webp. MADE BY art/roomcut.py: change it there.\nconst ROOMCUT='+json.dumps(out,separators=(',',':'))+';\n')
import os;print([os.path.getsize(f'../game/art/roomcut-{i}.webp')//1024 for i in range(len(sheets))],'KB')
