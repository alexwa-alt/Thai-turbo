"""Paints light into the Grammar Quest pictures, then saves them in game/art. quests.js runs it: python3 questlight.py q-name.png ...
They stay still on purpose, as they are behind what the player is reading. Indoors: sun through the window on to the floor, softer corners, a little shine. Outdoors: rays from the sun."""
import sys,os
import numpy as np
from PIL import Image,ImageFilter
W,H=2000,900;Y,X=np.mgrid[0:H,0:W].astype(np.float32);FLOOR=592
SUN=dict(beach=(960,170),lobby=(1240,130),gate=(1480,145),ice=(250,145),market=(708,125),pairs=(1596,118),pier=(960,160),temple=(380,150));SUN.update(pool=(1240,130),rooms=(1240,-200),van=(960,130),fair=(720,120));SUN['van-here']=SUN['van'];SUN['van-rain']=(960,-400);SUN['cat-taxi']=SUN['cat-up']=SUN['lobby']
WIN={'flat':(690,500),'meeting':(690,500),'office':(690,500),'party':(690,500),'lunch':(1230,450),**{k:(690,500) for k in 'bag lost lost2 hat shop gym stairs stairs2 room taste gone'.split()}} # the window's left edge and width; the grey room's for the rest
s=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
rng=np.random.default_rng(4);small=rng.random((8,18));blot=np.asarray(Image.fromarray((small*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)/255
def indoors(a,k):
    x,w=WIN.get(k,(1460,430));wall=(Y<FLOOR)
    L=np.ones((H,W,1),np.float32)-.2*np.exp(-np.minimum(X,W-X)/130)[...,None]-(.13*np.exp(-Y/110)+.12*np.where(wall,np.exp(-(FLOOR-Y)/50),0)+.2*np.where(wall,0,np.exp(-(Y-FLOOR)/45)))[...,None]
    v=(Y-655)/215;u=(X-(x-60-70*v))/(w*1.08);m=s(0,.05,u)*s(1,.95,u)*s(0,.09,v)*s(1,.9,v);f=np.mod(u*2,1);m*=.4+.6*s(0,.07,np.minimum(f,1-f));m*=.45+.55*s(.02,.07,np.abs(v-.5));m*=.82+.3*blot
    b=np.clip((Y-250)/(870-250),0,1);bx=(X-(x+(-60-70)*b))/w;beam=s(0,.2,bx)*s(1,.8,bx)*s(0,.12,b)*s(1,.55,b)*(.75+.25*np.sin(bx*22))*(Y>250)
    im=Image.fromarray(np.uint8(np.clip(a,0,1)*255));mir=np.asarray(im.transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(14)),np.float32)/255;sh=int(2*FLOOR-H);mir=np.roll(mir,sh,0)
    shine=np.where(wall,0,.13*np.exp(-(Y-FLOOR)/130))[...,None];a=a*(1-shine)+mir*shine
    return a*(L+m[...,None]*np.array([.62,.5,.3]))+(m*.05+beam*.09)[...,None]*np.array([1,.86,.58])
def outdoors(a,k):
    x,y=SUN[k];dx,dy=X-x,Y-y;r=np.hypot(dx,dy);t=np.arctan2(dy,dx);ray=np.clip(np.sin(t*11+1)*.5+np.sin(t*17+2.2)*.35+np.sin(t*29)*.2,0,1)
    g=(ray*.24*np.exp(-r/560)+.1*np.exp(-r/300))*s(60,130,r)*s(720,420,Y);low=s(560,900,Y)
    return a*(1+low[...,None]*(np.array([.08,.05,0])*(blot-.35)[...,None]*2)-(.1*np.exp(-np.minimum(X,W-X)/170))[...,None])+g[...,None]*np.array([1,.9,.6])*(1.15-a)
for f in sys.argv[1:]:
    k=os.path.basename(f)[2:-4];a=np.asarray(Image.open(f).convert('RGB'),np.float32)/255;a=a if k=='roof' else (outdoors if k in SUN else indoors)(a,k);hot=np.maximum(a.max(2,keepdims=True),1);a=a/hot**.6
    Image.fromarray(np.uint8(np.clip(a,0,1)*255)).resize((1200,540),Image.LANCZOS).save(f'{os.path.dirname(os.path.abspath(__file__))}/../game/art/q-{k}.webp',quality=80,method=6)
