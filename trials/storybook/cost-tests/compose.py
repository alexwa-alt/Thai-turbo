"""Build page 1 of the buffalo story three ways, to compare. python3 compose.py RAWDIR OUTDIR (no API calls; needs code-grass.png in RAWDIR)."""
import sys,os,glob
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
RAW,OUT=sys.argv[1:3];os.makedirs(OUT,exist_ok=True);ART=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','art')
def key(im):
    a=np.array(im.convert('RGB')).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    al=np.clip((170-m)/110,0,1);spill=np.where((al<1)|(m>60),np.clip(m-25,0,None),0);a[...,0]-=spill;a[...,2]-=spill
    return Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8),'RGBA')
crop=lambda im:im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
raw=lambda n:Image.open(glob.glob(f'{RAW}/{n}.[jp][pn]g')[0])
art=lambda n:Image.open(f'{ART}/{n}.webp').convert('RGBA')
def sheet(n):
    """cut the 4 x 2 prop sheet into its eight pieces, splitting at the emptiest line near each boundary"""
    k=key(raw(n));solid=np.array(k)[...,3]>60
    def cuts(cols,parts):
        L=len(cols);return [0]+[min(range(int(L*(i/parts-.08)),int(L*(i/parts+.08))),key=lambda x:(cols[x],abs(x-L*i/parts))) for i in range(1,parts)]+[L]
    ys=cuts(solid.sum(1),2);out=[]
    for j in range(2):
        xs=cuts(solid[ys[j]:ys[j+1]].sum(0),4)
        out+=[crop(k.crop((xs[i],ys[j],xs[i+1],ys[j+1]))) for i in range(4)]
    return out
def trim(im):
    """shave the pink rim the cheap models leave round a cut-out"""
    a=np.array(im).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    edge=np.array(im.getchannel('A').filter(ImageFilter.MinFilter(9)))<200
    s=np.where(edge,np.clip(m,0,None),0);a[...,0]-=s;a[...,2]-=s
    a[...,3]=np.array(im.getchannel('A').filter(ImageFilter.MinFilter(3)));return Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
def put(s,im,cx,base,h=None,w=None,flip=False):
    if h is None: h=w*im.height/im.width
    w=h*im.width/im.height;i=im.resize((round(w),round(h)),Image.LANCZOS)
    if flip: i=i.transpose(Image.FLIP_LEFT_RIGHT)
    s.alpha_composite(i,(max(0,round(cx-w/2)),max(0,round(base-h))),(max(0,-round(cx-w/2)),max(0,-round(base-h))))
def page(name,plate,calf,mum,pool,palm,tufts):
    s=plate.convert('RGBA').resize((2200,1228),Image.LANCZOS)
    g=Image.new('RGBA',s.size);d=ImageDraw.Draw(g);d.ellipse((1430,250,1730,550),fill=(255,214,140,120));g=g.filter(ImageFilter.GaussianBlur(50));ImageDraw.Draw(g).ellipse((1536,356,1624,444),fill=(244,170,100,205));s.alpha_composite(g)
    for cx,b,h in [(255,665,290),(1885,685,370),(2000,690,400)]: put(s,palm,cx,b,h)
    def clump(k,cx,base,h,flip=False):
        for dk,dx,dh,dy in [(1,-.28,.72,-.05),(2,.3,.8,-.03),(0,0,1,0)]: put(s,tufts[(k+dk)%len(tufts)],cx+dx*h,base+dy*h,h*dh,flip=flip^(dk==1))
    mw=290;pw=mw*2.05;ph=pw*pool.height/pool.width
    put(s,pool,540,822+ph*.44,w=pw);put(s,mum,540,842,w=mw)
    clump(2,430,851,133);clump(1,743,860,96)
    sh=Image.new('RGBA',s.size);ImageDraw.Draw(sh).ellipse((1250,1066,1750,1110),fill=(70,70,40,46));s.alpha_composite(sh)
    put(s,calf,1485,1100,560)
    for k,cx,b,h,f in [(3,150,1195,260,False),(2,330,1210,190,True),(4,2060,1195,250,False),(3,1920,1205,170,True),(1,860,1215,100,False),(2,1150,1222,90,False)]: clump(k,cx,b,h,f)
    s.convert('RGB').save(f'{OUT}/{name}.jpg',quality=88)
grass=[art(f'grass{i}') for i in range(1,5)]
page('scene-a-original',art('plate-morning'),art('calf'),art('mother-in-mud'),art('mud-pool'),art('palm'),grass)
N=[trim(i) for i in sheet('sheet-nb3')];L=[trim(i) for i in sheet('sheet-lite')]
# Mum was not re-made: the same painting is used in B and C
page('scene-b-mix',raw('plate-nb3'),crop(key(raw('calf-nb3'))),art('mother-in-mud'),N[7],N[4],N[:2])
page('scene-c-lite',raw('plate-lite'),crop(key(raw('calf-lite'))),art('mother-in-mud'),L[7],L[4],L[:2])
code=crop(Image.open(f'{RAW}/code-grass.png').convert('RGBA'))
page('scene-d-code-grass',raw('plate-nb3'),crop(key(raw('calf-nb3'))),art('mother-in-mud'),N[7],N[4],[code])
