"""python3 build.py [out.html] : cut out the magenta, shrink the art and put it all into one page."""
import sys,os,io,json,base64
from PIL import Image,ImageFilter
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));A=os.path.join(H,'art-src')
def key(im):
    a=np.array(im.convert('RGB')).astype(float);m=np.minimum(a[...,0],a[...,2])-a[...,1]
    bg=np.percentile(m,99) if False else max(np.median(m[:12,:12]),np.median(m[-12:,-12:]),np.percentile(m,97))  # the magenta is never quite #FF00FF
    al=np.clip((bg-18-m)/(bg-18-45),0,1);spill=np.where((al<1)|(m>60),np.clip(m-25,0,None),0);a[...,0]-=spill;a[...,2]-=spill
    return Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8),'RGBA')
ART={}
def add(name,width,cut=False,src=None):
    p=os.path.join(A,(src or name)+'.webp')
    if not os.path.exists(p): return
    im=Image.open(p)
    if cut:
        im=key(im);box=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
        if name!='deck': im=im.crop(box)
    else: im=im.convert('RGB')
    if im.width>width: im=im.resize((width,round(im.height*width/im.width)),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6);ART[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
add('river',1700,src='ferry-river');add('deck',1600,True,'ferry-deck')
add('sit',600,True,'commuter-sit');add('kneel',650,True,'commuter-kneel');add('collector',500,True)
add('open',1600,src='p2-close');add('shut',1600,src='p2-shut')
add('read',1600,src='scene-now-b');add('blink',1600,src='p3-blink');add('memory',1600,src='p3-memory')
import glob
BOOK=os.environ.get('BOOK','book')
if BOOK in ('book','demo'):
    for n in ['p4-sweet','scene-then-b','p6-home','p7-pier','p7b-meet','p8-collector','p9-lane','p10-shop','p11-tin','p12-wait','p13-sweets','p14-early','p15-door','p16-give','p16-read','p17-wrap','p18-now']: add(n,1500)
    for p in sorted(glob.glob(os.path.join(A,'e-*.webp'))): add(os.path.basename(p)[:-5],1500)
# the painted title on the envelope and the order the brush writes it in (cut_title.py)
for n in ('title-th-ink','title-th-time','title-ink','title-time','end-th-ink','end-th-time','end-ink','end-time'):   # both covers ship; the book picks one
    ART[n]='data:image/webp;base64,'+base64.b64encode(open(os.path.join(A,n+'.webp'),'rb').read()).decode()
# page 13's boat, lifted out of its painting (lift_boat.py)
add('p12-empty',1500)
im=Image.open(os.path.join(A,'p12-boat.webp'));im=im.resize((round(im.width*1500/3061),round(im.height*1500/3061)),Image.LANCZOS);b=io.BytesIO();im.save(b,'WEBP',quality=90,method=6);ART['p12-boat']='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
# the empty sweet wrapper, made from the painted sweet (make_wrapper.py)
ART['wrapper']='data:image/webp;base64,'+base64.b64encode(open(os.path.join(A,'wrapper.webp'),'rb').read()).decode()
# the last page's basket, drawn in pen and wash (make_basket.py)
BASKET='data:image/webp;base64,'+base64.b64encode(open(os.path.join(A,'basket-paint.webp'),'rb').read()).decode()
# paper objects for the speech boxes, cover and last page: cut from sheets laid out in a grid
def cells(sheet,names,cols,rows,width):
    p=os.path.join(A,sheet+'.webp')
    if not os.path.exists(p): return
    im=key(Image.open(p));al=np.array(im)[...,3]>60
    # split the sheet at the emptiest line near each grid division, then trim every cell to its object
    def cuts(count,parts):
        L=len(count);out=[0]
        for k in range(1,parts):
            a,z=int(L*(k/parts-.12)),int(L*(k/parts+.12));low=count[a:z].min();at=np.where(count[a:z]==low)[0]
            out.append(a+int(at[len(at)//2]))
        return out+[L]
    ys=cuts(al.sum(1),rows)
    for r in range(rows):
        xs=cuts(al[ys[r]:ys[r+1]].sum(0),cols)
        for k in range(cols):
            c=im.crop((xs[k],ys[r],xs[k+1],ys[r+1]));c=c.crop(c.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
            # shave the outline and take the last of the magenta out of it
            al2=c.getchannel('A').filter(ImageFilter.MinFilter(7));q=np.array(c).astype(int);edge=np.array(al2.filter(ImageFilter.MinFilter(15)))<250
            spill=np.where(edge,np.clip(np.minimum(q[...,0],q[...,2])-q[...,1]+4,0,None),0);q[...,0]-=spill;q[...,2]-=spill;q[...,3]=np.array(al2);c=Image.fromarray(np.clip(q,0,255).astype(np.uint8))
            if c.width>width: c=c.resize((width,round(c.height*width/c.width)),Image.LANCZOS)
            o=io.BytesIO();c.save(o,'WEBP',quality=88,method=6);ART[names[r*cols+k]]='data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
cells('boxes',['bx-letter','bx-ticket','bx-note','bx-bag','bx-left','bx-right'],3,2,760)
cells('props',['env-shut','env-open','basket','sweet'],2,2,900)
ART['basket']=BASKET
# ...and its sweets, cut from page 14's painting (make_sweet.py)
ART['sweet']='data:image/webp;base64,'+base64.b64encode(open(os.path.join(A,'sweet-paint.webp'),'rb').read()).decode()
add('e1-dusk',1600)
fonts=''
for fam,wt,f in [('Mali',400,'mali-400'),('Mali',700,'mali-700'),('Charm',700,'charm-700')]:
    d=base64.b64encode(open(os.path.join(H,'../../../game/fonts',f+'.woff2'),'rb').read()).decode()
    fonts+=f"@font-face{{font-family:{fam};font-weight:{wt};src:url(data:font/woff2;base64,{d}) format('woff2')}}\n"
# stand-ins drawn here for any picture the batch has not sent yet; real art replaces them
from PIL import ImageDraw
def put(name,im):
    o=io.BytesIO();im.save(o,'WEBP',quality=86);ART[name]='data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
def shape(name,w,h,pts,fill,lines=()):
    im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);P=[(x*w,y*h) for x,y in pts];d.polygon(P,fill=fill)
    for y in lines: d.line([(w*.05,h*y),(w*.95,h*y)],fill=(190,170,125,255),width=3)
    put(name,im)
def placeholders():
    rect=[(0,0),(1,0),(1,1),(0,1)];cream=(247,238,214,255)
    zig=[(0,.07)]+[(i/20,0 if i%2 else .07) for i in range(1,20)]+[(1,.07),(.97,1),(.03,1)]
    for n,pts,fill,ln in [('bx-letter',[(0,.02),(.99,0),(1,.98),(.01,1)],cream,(.34,.66)),
        ('bx-ticket',[(.03,0),(1,0),(1,.4),(.96,.5),(1,.6),(1,1),(.03,1)]+[(0 if i%2 else .03,1-i/10) for i in range(1,10)],(233,223,192,255),()),
        ('bx-note',[(i/16,.06 if i%2 else 0) for i in range(17)]+[(1,1),(0,1)],(250,246,232,255),(.4,.62,.84)),
        ('bx-bag',zig,(214,178,125,255),()),
        ('bx-left',[(0,0),(.93,0),(1,.14),(.92,.3),(.99,.46),(.91,.63),(.98,.8),(.92,1),(0,1)],(246,239,220,255),()),
        ('bx-right',[(.07,0),(1,0),(1,1),(.06,1),(.12,.8),(.05,.63),(.13,.46),(.06,.3),(.14,.14)],(246,239,220,255),())]:
        if n not in ART: shape(n,760,330,pts,fill,ln)
    for n,flap in [('env-shut',False),('env-open',True)]:
        if n in ART: continue
        im=Image.new('RGBA',(900,800 if flap else 520));d=ImageDraw.Draw(im);t=280 if flap else 0
        if flap: d.polygon([(10,t),(450,10),(890,t)],fill=(222,205,165,255))
        d.rectangle([10,t,890,t+510],fill=(238,224,188,255),outline=(150,126,88,255),width=5)
        d.line([(10,t+510),(450,t+250),(890,t+510)],fill=(170,146,104,255),width=5)
        if not flap: d.polygon([(10,0),(450,300),(890,0)],fill=(228,211,170,255),outline=(150,126,88,255));d.ellipse([412,262,488,338],fill=(122,78,48,255))
        put(n,im)
    if 'basket' not in ART:
        im=Image.new('RGBA',(900,420));d=ImageDraw.Draw(im);d.ellipse([0,0,899,419],fill=(176,128,74,255));d.ellipse([60,40,840,340],fill=(130,90,52,255))
        for x in range(30,880,34): d.line([(x,330),(x+30,400)],fill=(140,98,56,255),width=8)
        a=np.array(im);m=Image.new('L',im.size);ImageDraw.Draw(m).ellipse([0,0,899,419],fill=255);a[...,3]=np.minimum(a[...,3],np.array(m));put('basket',Image.fromarray(a))
    if 'sweet' not in ART:
        im=Image.new('RGBA',(380,200));d=ImageDraw.Draw(im);r=(200,56,42,255)
        d.polygon([(0,20),(110,100),(0,180),(30,100)],fill=r);d.polygon([(380,20),(270,100),(380,180),(350,100)],fill=r);d.ellipse([85,40,295,160],fill=r);d.ellipse([130,60,190,90],fill=(236,130,110,255));put('sweet',im)
    if 'e1-dusk' not in ART:
        w,h=1600,686;r=Image.open(os.path.join(A,'ferry-river.webp')).convert('RGB');r=r.resize((w,round(r.height*w/r.width)))
        im=r.crop((0,(r.height-h)//2,w,(r.height-h)//2+h));im=Image.blend(im,Image.new('RGB',(w,h),(96,70,120)),.42);d=ImageDraw.Draw(im)
        x,y=820,470;d.polygon([(x-190,y),(x+190,y-8),(x+140,y+36),(x-150,y+36)],fill=(70,46,38));d.rectangle([x-150,y-92,x+150,y-78],fill=(82,56,44))
        for i in range(-140,141,56): d.rectangle([x+i,y-80,x+i+8,y],fill=(82,56,44))
        for i in (-112,-40,40,112): d.ellipse([x+i-7,y-72,x+i+7,y-58],fill=(255,214,140))
        for i in (-176,-140): d.ellipse([x+i-9,y-46,x+i+9,y-28],fill=(42,30,34));d.rectangle([x+i-11,y-28,x+i+11,y-2],fill=(42,30,34))
        put('e1-dusk',im)
placeholders()
# the speakers' faces, cut from their anchor pictures: name -> middle of the face, as parts of the picture
for n,(fx_,fy_) in {'collector':(.507,.14),'commuter':(.522,.14),'grandchild':(.507,.17),'other-old':(.513,.138),'writer-old':(.52,.163)}.items():
    im=key(Image.open(os.path.join(A,n+'.webp')));W_=im.width;r=.085*W_;cx,cy=fx_*W_,fy_*im.height
    face=Image.new('RGBA',im.size,(251,247,236,255));face.alpha_composite(im);face=face.crop((round(cx-r),round(cy-r),round(cx+r),round(cy+r))).resize((144,144),Image.LANCZOS).convert('RGB')
    s=io.BytesIO();face.save(s,'WEBP',quality=88);ART['face-'+n]='data:image/webp;base64,'+base64.b64encode(s.getvalue()).decode()
words=open(os.path.join(H,'words.json')).read()
fx=open(os.path.join(H,'fx.json')).read() if os.path.exists(os.path.join(H,'fx.json')) else '{}'
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,BOOK+'.html')
open(out,'w').write(open(os.path.join(H,BOOK+'.src.html')).read().replace('/*FONTS*/',fonts).replace('/*ART*/{}',json.dumps(ART)).replace('/*FX*/{}',fx).replace('/*WORDS*/{}',words))
print(out,os.path.getsize(out)//1024,'KB',len(ART),'pictures')
