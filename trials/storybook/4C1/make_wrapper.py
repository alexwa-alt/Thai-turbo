"""python3 make_wrapper.py : the emptied sweet wrapper, made in code from the painted sweet (no art request).
The two twisted ends are the painting's own; the opened middle is paper drawn here: pleats fanning from each twist,
two old folds, angular glazes, a broken pen line and grain. Writes art-src/wrapper.webp."""
import os
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
D=os.path.dirname(os.path.abspath(__file__))
S=Image.open(os.path.join(D,'../../../story-assets/W-riverside/red-sweet.webp')).convert('RGBA')
a=np.array(S).astype(float);H,W=a.shape[:2]
def noise2(r,h,w,cell):
    return np.array(Image.fromarray((r.rand(h//cell+2,w//cell+2)*255).astype(np.uint8)).resize((w+2*cell,h+2*cell),Image.BICUBIC)).astype(float)[:h,:w]/255-.5
def wrapper(seed):
    r=np.random.RandomState(seed);K=3;h,w=H*K,W*K
    outline=[(160,102),(214,60),(232,42),(306,52),(392,42),(448,38),(478,70),(520,96),(522,138),(472,172),(452,198),(372,190),(300,202),(232,192),(208,168),(160,140)]
    V=[np.array((x+r.uniform(-6,6),y+r.uniform(-5,5)),float) for x,y in outline]
    pts=[V[i]+(V[(i+1)%len(V)]-V[i])*t+r.randn(2)*.45 for i in range(len(V)) for t in np.linspace(0,1,26,endpoint=False)]
    m=Image.new('L',(w,h),0);ImageDraw.Draw(m).polygon([(p[0]*K,p[1]*K) for p in pts],fill=255)
    yy,xx=np.mgrid[0:h,0:w].astype(float)/K
    wx=xx+noise2(r,h,w,60)*14;wy=yy+noise2(r,h,w,60)*14
    light=np.zeros((h,w));ink=np.zeros((h,w))
    for px,py,sgn in ((162,120,1),(520,117,-1)):
        dx=(wx-px)*sgn;dy=wy-py;th=np.arctan2(dy,np.maximum(dx,1));d=np.hypot(dx,dy)
        cuts=np.sort(np.concatenate([[-1.6,1.6],np.linspace(-1.05,1.05,7)+r.uniform(-.09,.09,7)]))
        tone=np.array([(1 if i%2 else -1)*r.uniform(.45,1) for i in range(len(cuts)-1)])
        idx=np.clip(np.searchsorted(cuts,th)-1,0,len(tone)-1)
        frac=(th-cuts[idx])/(cuts[idx+1]-cuts[idx])
        fall=np.exp(-(d/125.)**2)
        light+=tone[idx]*(1-.75*frac)*fall
        for i,c in enumerate(cuts[1:-1]):
            ln=r.uniform(55,140);lw=r.uniform(.6,1.5)
            dist=np.abs(th-c)*d
            ink=np.maximum(ink,np.clip(1-dist/(lw*np.clip(1-d/ln,0,1)+1e-3),0,1)*(d>6))
    blot=noise2(r,h,w,110)*1.5+noise2(r,h,w,38)*.6
    light+=blot*.4+.12
    # angular glazes, as in the painted twists
    for i in range(16):
        c=np.array([r.uniform(200,480),r.uniform(55,185)]);ang=r.uniform(0,6.28)
        tri=[c+np.array([np.cos(ang+k*2.1+r.uniform(-.5,.5))*r.uniform(22,62),np.sin(ang+k*2.1)*r.uniform(8,34)]) for k in range(3)]
        t=Image.new('L',(w,h),0);ImageDraw.Draw(t).polygon([(p[0]*K,p[1]*K) for p in tri],fill=255)
        light+=np.array(t.filter(ImageFilter.GaussianBlur(1.4*K))).astype(float)/255*(r.choice([-.42,.42,.6,-.3,.95 if i%5==0 else .3]))
    # the two old folds across the flat middle
    for x0,y0,x1,y1 in ((262,46,284,196),(404,50,392,192)):
        t=((wx-x0)*(x1-x0)+(wy-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2)
        s=((wx-x0)*(y1-y0)-(wy-y0)*(x1-x0))/np.hypot(x1-x0,y1-y0)
        light+=np.where(s>0,.45,-.3)*np.exp(-np.abs(s)/22)*((t>0)&(t<1))
    stops=np.array([-1.25,-.65,-.2,.15,.6,1.1]);cols=np.array([[124,30,44],[162,46,58],[192,66,78],[213,93,101],[230,136,138],[245,198,188]],float)
    # wash-like banding: soft steps instead of one smooth gradient
    q=np.round(light*4)/4;q=np.array(Image.fromarray(((q+3)*40).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1*K))).astype(float)/40-3
    v=q*.75+light*.25
    rgb=np.stack([np.interp(v,stops,cols[:,c]) for c in range(3)],-1)
    rim=np.array(m.filter(ImageFilter.GaussianBlur(4*K))).astype(float)/255
    rgb*=(1-np.clip(1-rim,0,.5)*.55)[...,None]
    inkc=np.array([92,18,32],float);rgb+=(inkc-rgb)*(ink*.72)[...,None]
    rgb+=(noise2(r,h,w,9)*18+(r.rand(h,w)-.5)*18)[...,None]
    al=np.array(m.filter(ImageFilter.GaussianBlur(.6*K))).astype(float)
    body=Image.fromarray(np.dstack([np.clip(rgb,0,255),al]).astype(np.uint8),'RGBA')
    ov=Image.new('RGBA',(w,h),(0,0,0,0));g=ImageDraw.Draw(ov)
    P=lambda p:(p[0]*K,p[1]*K)
    i=0;n=len(pts)
    while i<n:   # broken, uneven pen outline like the paintings
        L=int(r.uniform(14,40));seg=[P(p) for p in (pts+pts)[i:i+L]]
        g.line(seg,fill=(88,20,34,int(r.uniform(110,215))),width=int(r.uniform(.9,2.1)*K),joint='curve');i+=L+int(r.uniform(0,6))
    for _ in range(9):   # glints along the creases
            c=np.array([r.uniform(200,480),r.uniform(62,172)]);u=r.uniform(-1,1,2);u/=np.linalg.norm(u);l=r.uniform(6,16)
            g.polygon([P(c-u*l),P(c+u[::-1]*np.array([-2.4,2.4])),P(c+u*l)],fill=(255,226,218,int(r.uniform(90,170))))
    body.alpha_composite(ov.filter(ImageFilter.GaussianBlur(.5*K)))
    body=body.resize((W,H),Image.LANCZOS)
    ends=a.copy();x=np.arange(W);fade=np.clip(np.maximum((188-x)/22,(x-492)/22),0,1);ends[...,3]*=fade[None,:]
    body.alpha_composite(Image.fromarray(ends.astype(np.uint8),'RGBA'));return body
wrapper(21).save(os.path.join(D,'art-src','wrapper.webp'),'WEBP',quality=90,method=6)
