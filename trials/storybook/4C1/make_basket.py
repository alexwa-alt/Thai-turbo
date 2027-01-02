"""python3 make_basket.py : the last page's basket, drawn in code as loose pen and wash (no art request).
Writes art-src/basket-paint.webp."""
import os,math
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np
D=os.path.dirname(os.path.abspath(__file__));W,H,K=620,600,3;r=np.random.RandomState(11)
w,h=W*K,H*K;cx,cy=w/2,h/2;R=286*K
def noise(cell):
    return np.array(Image.fromarray((r.rand(h//cell+3,w//cell+3)*255).astype(np.uint8)).resize((w+3*cell,h+3*cell),Image.BICUBIC)).astype(float)[cell:cell+h,cell:cell+w]/255-.5
def ring(rad,a0=0,a1=6.2832,amp=2.2):
    s=r.uniform(0,9);n=max(8,int(rad*(a1-a0)/14))
    return [(cx+math.cos(a)*(rad+K*amp*math.sin(a*3+s)+K*amp*.6*math.sin(a*7+s*2)),cy+math.sin(a)*(rad*.965+K*amp*math.sin(a*4+s)))for a in np.linspace(a0,a1,n)]
img=np.zeros((h,w,3))+np.array([247,240,224.])
def wash(poly,col,alpha,blur=2,edge=.5,grain=.5):
    """one glaze: uneven inside, pigment gathered at its edge"""
    global img
    m=Image.new('L',(w,h),0);ImageDraw.Draw(m).polygon(poly,fill=255);m=m.filter(ImageFilter.GaussianBlur(blur*K))
    a=np.array(m).astype(float)/255
    rim=np.clip(a-np.array(m.filter(ImageFilter.GaussianBlur(6*K))).astype(float)/255,0,1)
    t=a*np.clip(alpha*(1+noise(46*K)*grain*1.8+noise(11*K)*grain*.8),0,1)+rim*edge*alpha
    img+=(np.array(col,float)-img)*np.clip(t,0,1)[...,None]
wash(ring(R),(196,152,92),.8,1,.9)
wash(ring(R*.86),(150,106,62),.4,5,.2)   # the dark between the canes
for _ in range(14):                      # loose blooms of warmer and cooler brown
    a=r.uniform(0,6.28);q=r.uniform(0,.75)*R;x,y=cx+math.cos(a)*q,cy+math.sin(a)*q;s=r.uniform(24,80)*K
    wash([(x+math.cos(t)*s*r.uniform(.5,1.2),y+math.sin(t)*s*r.uniform(.4,1)) for t in np.linspace(0,6.28,9)],
         [(176,128,72),(238,214,164),(160,112,66),(214,170,100)][r.randint(4)],r.uniform(.14,.32),5,.35)
# the shaded far wall of the bowl
wash(ring(R*.93,3.0,6.4)+ring(R*.72,3.0,6.4)[::-1],(132,90,50),.42,5,.3)
ov=Image.new('RGBA',(w,h),(0,0,0,0));g=ImageDraw.Draw(ov)
def pen(pts,width,col=(92,62,38),a=190,broken=True):
    i=0
    while i<len(pts)-1:
        L=r.randint(4,16) if broken else len(pts)
        g.line(pts[i:i+L+1],fill=col+(int(a*r.uniform(.6,1)),),width=max(1,int(width*K*r.uniform(.65,1.25))),joint='curve')
        i+=L+(r.randint(0,3) if broken else 0)
# ribs from the middle, then the weavers crossing them in short dabs
N=18;angs=[i*6.2832/N+r.uniform(-.06,.06) for i in range(N)]
for a in angs:
    p=[(cx+math.cos(a+math.sin(t*5)*.015)*R*t,cy+math.sin(a+math.sin(t*4)*.015)*R*.965*t) for t in np.linspace(.16,.86,12)]
    pen(p,1.5,a=125)
def dab(pts,width,col,alpha):
    """one brush touch: fat in the middle, thin at both ends"""
    n=len(pts);up=[];dn=[]
    for i,(x,y) in enumerate(pts):
        t=i/(n-1);q=width*K*(.35+.65*math.sin(math.pi*min(max(t,.06),.94))**.5)/2
        d=math.hypot(x-cx,y-cy);ux,uy=(x-cx)/d,(y-cy)/d
        up.append((x+ux*q,y+uy*q));dn.append((x-ux*q,y-uy*q))
    wash(up+dn[::-1],col,alpha,.5,.7,.35);return up,dn
rad=R*.2;row=0
while rad<R*.85:
    for i,a in enumerate(angs):
        if (i+row)%2 or r.rand()<.04: continue
        span_=6.2832/N
        seg=ring(rad,a-span_*.9,a+span_*.9,1.0)
        seg=[seg[int(t*(len(seg)-1))] for t in np.linspace(0,1,9)]
        up,dn=dab(seg,r.uniform(10.5,13),[(246,224,176),(232,200,140),(214,174,112),(240,214,160)][r.randint(4)],r.uniform(.6,.92))
        pen(dn,1.15,col=(104,68,38),a=185)
        if r.rand()<.4: pen(up,.8,col=(120,82,48),a=120)
    rad+=14*K;row+=1
# the ribs again, showing between the weavers they pass over
for i,a in enumerate(angs):
    q=R*.2;row=0
    while q<R*.84:
        if (i+row)%2==0:
            p=[(cx+math.cos(a+.17*0)*t,cy+math.sin(a)*.965*t) for t in np.linspace(q-7*K,q+7*K,5)]
            n=math.hypot(-math.sin(a),math.cos(a));ox,oy=-math.sin(a)*5*K,math.cos(a)*5*K
            wash([(x+ox,y+oy) for x,y in p]+[(x-ox,y-oy) for x,y in p[::-1]],(224,188,128),.75,.5,.8,.3)
            for s_ in (1,-1): pen([(x+ox*s_,y+oy*s_) for x,y in p],.9,a=165,broken=False)
        q+=14*K;row+=1
# loose shade and light laid across the weave
wash(ring(R*.84,2.7,6.0)+ring(R*.55,2.7,6.0)[::-1],(122,80,44),.34,12,.1)
wash(ring(R*.75,.3,2.4)+ring(R*.3,.3,2.4)[::-1],(255,244,214),.34,14,.1)
# the cross at the centre
for a in (0.35,1.4,2.45):
    dx,dy=math.cos(a)*R*.2,math.sin(a)*R*.2;nx,ny=-dy*.14,dx*.14
    q=[(cx-dx+nx,cy-dy+ny),(cx+dx+nx,cy+dy+ny),(cx+dx-nx,cy+dy-ny),(cx-dx-nx,cy-dy-ny)]
    wash(q,(232,202,144),.85,1,.6,.3);pen(q+q[:1],1.3,a=170)
# the rim: a thick woven band, two pen edges and its ties
wash(ring(R*1.0)+ring(R*.87)[::-1],(182,132,72),.88,1,.9)
wash(ring(R*.975,.2,2.9)+ring(R*.93,.2,2.9)[::-1],(242,218,166),.6,2,.2)
for rad_,wd,al in ((R*1.0,3.2,240),(R*.952,1.4,180),(R*.912,1.3,170),(R*.87,2.8,235)): pen(ring(rad_),wd,a=al)
for i in range(46):                      # slanted strands round the rim
    a=i*6.2832/46+r.uniform(-.03,.03)
    pen([(cx+math.cos(a+d)*R*q,cy+math.sin(a+d)*R*.965*q) for d,q in ((0,.875),(.05,.935),(.1,.995))],1.4,a=190,broken=False)
for i in range(8):
    a=i*6.2832/8+.31
    for off in (-.028,.028):
        q=[(cx+math.cos(a+off+d)*R*s,cy+math.sin(a+off+d)*R*.965*s) for d,s in ((-.018,.86),(0,.94),(.018,1.02))]
        g.line(q,fill=(240,214,160,240),width=7*K,joint='curve');pen(q,1.0,a=200,broken=False)
o=ov.filter(ImageFilter.GaussianBlur(.5*K));oa=np.array(o).astype(float)
img+=(oa[...,:3]-img)*(oa[...,3:]/255)
img+=(noise(3*K)*14+noise(24*K)*10)[...,None]
m=Image.new('L',(w,h),0);ImageDraw.Draw(m).polygon(ring(R*1.004),fill=255)
yy,xx=np.mgrid[0:h,0:w]
xs=np.clip(xx+(noise(20*K)*7*K).astype(int),0,w-1);ys=np.clip(yy+(noise(20*K)*7*K).astype(int),0,h-1)
al=np.array(m.filter(ImageFilter.GaussianBlur(1.2*K)))
out=Image.fromarray(np.dstack([np.clip(img,0,255)[ys,xs],al[ys,xs]]).astype(np.uint8),'RGBA').resize((W,H),Image.LANCZOS)
out.save(os.path.join(D,'art-src','basket-paint.webp'),'WEBP',quality=90,method=6)
