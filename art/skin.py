import os.path;A=os.path.dirname(os.path.abspath(__file__))
# Draws the game's frames, cloth, garlands and roofs and writes ../naa-dee/skin.css. Run: python3 skin.py
# Every shape is a small SVG used as a stretchable border ("border-image"). Colours for day and night are in DAY and NIGHT.
import random,math
from urllib.parse import quote
def uri(w,h,body,vb=None):return "url(\"data:image/svg+xml,"+quote(f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='{vb or f'0 0 {w} {h}'}'>{body}</svg>",safe=" ='/:,()")+"\")"
def P(pts,**k):return "<path d='M"+' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)+"Z' "+' '.join(f"{a.replace('_','-')}='{b}'" for a,b in k.items())+"/>"
def dent(n,o,s):  # square of side n, inset o, with stepped corners of step s
    c=[(0,2*s),(s,2*s),(s,s),(2*s,s),(2*s,0)];a=o;b=n-o
    return [(a+x,a+y) for x,y in c]+[(b-x,a+y) for x,y in c[::-1]]+[(b-x,b-y) for x,y in c]+[(a+x,b-y) for x,y in c[::-1]]
def roof(w,h,a,b):  # front of a Thai temple: steep nested gables with gold bargeboards, a finial at each peak and curled ends
    c=w/2;t=''
    def gable(half,top,foot,tile,inner):
        # sides sweep inwards, as real ones do
        L=lambda k,up:(c-k*half,foot) 
        side=lambda k,dy:f"M{c},{top+dy} C{c-half*.16*k:.1f},{top+(foot-top)*.52+dy:.1f} {c-half*.5*k:.1f},{foot-(foot-top)*.16+dy:.1f} {c-half*k:.1f},{foot}"
        shape=f"M{c},{top}C{c-half*.16},{top+(foot-top)*.52} {c-half*.5},{foot-(foot-top)*.16} {c-half},{foot}H{c+half}C{c+half*.5},{foot-(foot-top)*.16} {c+half*.16},{top+(foot-top)*.52} {c},{top}Z"
        o=f"<path d='{shape}' fill='{tile}'/>"
        def bez(u):
            p=[(c,top),(c-half*.16,top+(foot-top)*.52),(c-half*.5,foot-(foot-top)*.16),(c-half,foot)];q=1-u
            return tuple(q**3*p[0][d]+3*q*q*u*p[1][d]+3*q*u*u*p[2][d]+u**3*p[3][d] for d in(0,1))
        for m in(1,-1):
            o+=f"<g transform='translate({c if m>0 else c},0) scale({m},1) translate({-c},0)'>"
            for q in range(1,12):  # flame-shaped teeth along the bargeboard
                x,y=bez(.1+q*.074);o+=f"<path d='M{x+3:.1f},{y+2:.1f}q-7,-3 -5,-11q6,2 8,7z' fill='#e6b84a' stroke='#8a5a12' stroke-width='.8'/>"
            o+=f"<path d='{side(1,0)}' fill='none' stroke='#8a5a12' stroke-width='7'/><path d='{side(1,0)}' fill='none' stroke='#e6b84a' stroke-width='4.6'/>"
            o+=f"<path d='M{c-half+4:.1f},{foot+1}C{c-half-10:.1f},{foot} {c-half-17:.1f},{foot-8} {c-half-15:.1f},{foot-21}C{c-half-9:.1f},{foot-13} {c-half-3:.1f},{foot-11} {c-half+6:.1f},{foot-7}Z' fill='#e6b84a' stroke='#8a5a12' stroke-width='1.2'/></g>"
        o+=f"<path d='M{c-4},{top+5}C{c-6},{top-6} {c-3},{top-12} {c+1},{top-17}C{c+3},{top-20} {c+3},{top-24} {c},{top-30}C{c+8},{top-25} {c+9},{top-17} {c+6},{top-10}C{c+4},{top-5} {c+4},{top} {c+4},{top+5}Z' fill='#e6b84a' stroke='#8a5a12' stroke-width='1.2'/>"
        return o
    t+=gable(w*.46,h*.30,h,b,0)+gable(w*.33,h*.30+4,h,a,0)
    # carved gold on the pediment
    y=h-13;t+=''.join(f"<path d='M{c+k*18},{y+7}c-7,-4 -7,-10 0,-{17-abs(k)*2.6:.0f}c7,{7-abs(k)} 7,{13-abs(k)*2.6:.0f} 0,{17-abs(k)*2.6:.0f}z' fill='#e6b84a'/>" for k in(-3,-2,-1,0,1,2,3))
    return uri(w,h+8,t,f'0 -8 {w} {h+8}').replace("<svg ","<svg ",1)
petal=lambda n,r,f,e:''.join(f"<path transform='rotate({360*i/n} 50 50)' d='M50,{50-r}C{50+r*.36},{50-r*.72} {50+r*.3},{50-r*.3} 50,50C{50-r*.3},{50-r*.3} {50-r*.36},{50-r*.72} 50,{50-r}Z' fill='{f}' stroke='{e}' stroke-width='2'/>" for i in range(n))
lotus=uri(100,100,petal(12,49,'#b5362a','#e6b84a')+petal(12,40,'#8f281d','#e6b84a')+"<circle cx='50' cy='50' r='27' fill='#b5362a' stroke='#e6b84a' stroke-width='2.5'/>")
ARCH="M1.5,99V40C1.5,24 20,21 31,13C40,7 46,5 50,1.5C54,5 60,7 69,13C80,21 98.5,24 98.5,40V99Z"
stretch=lambda body:uri(100,100,body).replace("width='100' height='100'","width='100' height='100' preserveAspectRatio='none'",1)
# the arch round the picture of each part of the country: the shape it's cut to, and the gold line. The card shows through at the corners.
archcut=stretch(f"<path d='{ARCH}'/>")
arch=stretch(f"<path d='{ARCH}' fill='none' stroke='#e6b84a' stroke-width='2.5' vector-effect='non-scaling-stroke'/>")
dz="<rect width='60' height='34' fill='#6b1f4a'/><path d='M0,2.5H60M0,31.5H60' stroke='#e9b949' stroke-width='3'/>"
for x in(0,60,30):
    for i,c in enumerate(['#e9b949','#6b1f4a','#2f8f83','#f6e7c4']):
        r=13-3.5*i;dz+=f"<path d='M{x-r*1.05:.1f},17l{r*.35:.1f},0l0,{-r*.4:.1f}l{r*.35:.1f},0l0,{-r*.6:.1f}h{r*.7:.1f}l0,{r*.6:.1f}l{r*.35:.1f},0l0,{r*.4:.1f}l{r*.35:.1f},0l{-r*.35:.1f},0l0,{r*.4:.1f}l{-r*.35:.1f},0l0,{r*.6:.1f}h{-r*.7:.1f}l0,{-r*.6:.1f}l{-r*.35:.1f},0l0,{-r*.4:.1f}z' fill='{c}'/>"
def mari(r=50,c1='#f59a1b',c2='#ffc23a',c3='#c96a0a'):
    s=''
    for n,R,c in((14,46,c3),(13,40,c1),(11,31,c2),(8,21,c1),(6,12,c2)):
        s+=''.join(f"<circle cx='{50+R*.8*math.cos(6.283*i/n+R):.1f}' cy='{50+R*.8*math.sin(6.283*i/n+R):.1f}' r='{R*.27+2:.1f}' fill='{c}' stroke='#a85500' stroke-opacity='.35'/>" for i in range(n))
    return s
marig=uri(100,100,mari())

def frame(p,s=7,n=240):
    random.seed(3)
    fib=''.join(f"<path d='M{34+random.random()*(n-100):.0f},{34+random.random()*(n-76):.0f}q{random.random()*22-11:.0f},{random.random()*14-7:.0f} {random.random()*36-18:.0f},{random.random()*18-9:.0f}' stroke='{p['fibre']}' stroke-opacity='.2' fill='none'/>" for _ in range(20))
    g=''.join(f"<path d='M{x},{y-5}l4,5l-4,5l-4,-5z' fill='{p['gilt']}'/>" for x in(20,n-20) for y in(20,n-20))
    return uri(n,n,P(dent(n,1.5,s),fill=p['paper'],stroke=p['gilt'],stroke_width=3)+fib+P(dent(n,6.5,s),fill='none',stroke=p['line'],stroke_width=1.5)+g)
def gilt(fill,edge,line=None,s=5,n=70):
    return uri(n,n,P(dent(n,1.5,s),fill=fill,stroke=edge,stroke_width=3)+(P(dent(n,6.5,s),fill='none',stroke=line,stroke_width=1.5) if line else ''))
def cloth(c,n=40):   # one stitch every 10px, so the sides repeat evenly at any size
    fill,st,edge=c
    wv=''.join(f"<path d='M{i},1V{n-1}M1,{i}H{n-1}' stroke='#fff' stroke-opacity='.08' stroke-width='1.6'/>" for i in range(5,n,5))
    d=''.join(f"M{x},6.5h6M{x},{n-6.5}h6M6.5,{x}v6M{n-6.5},{x}v6" for x in(7,17,27))
    return uri(n,n,f"<rect x='1' y='1' width='{n-2}' height='{n-2}' rx='4' fill='{fill}' stroke='{edge}' stroke-width='1.6'/>{wv}<path d='{d}' stroke='{st}' stroke-width='1.9' stroke-linecap='round'/>")
def label(f,e):return uri(60,40,f"<path d='M13,1H59V39H13L1,28V12Z' fill='{f}' stroke='{e}' stroke-width='1.6'/>")
def check(a,b):return uri(48,48,f"<rect width='48' height='48' fill='{a}'/><path d='M0,0H24V48H0Z' fill='{b}' opacity='.55'/><path d='M0,0V24H48V0Z' fill='{b}' opacity='.55'/>")
silk=uri(60,34,dz.replace('#6b1f4a','#7d1f16').replace('#2f8f83','#1f7a5a')).replace("height='34' viewBox","height='34' preserveAspectRatio='none' viewBox")
def rope(w=180,h=48,n=13):  # marigolds threaded along a hanging curve, anchored at both ends 8 below the top
    s=''
    for i in range(n+1):
        t=i/n;x=w*t;y=8+21*4*t*(1-t)
        s+=f"<circle cx='{x:.1f}' cy='{y:.1f}' r='7.4' fill='{'#f59a1b' if i%2 else '#ffc23a'}' stroke='#a85500' stroke-opacity='.5'/><circle cx='{x:.1f}' cy='{y:.1f}' r='3.3' fill='{'#ffc23a' if i%2 else '#f59a1b'}'/>"
    return uri(w+20,h,s,f'-10 0 {w+20} {h}')
tassel=uri(20,62,''.join(f"<ellipse cx='10' cy='{16+i*6}' rx='4.6' ry='4' fill='#fffdf2' stroke='#b9b08e'/>" for i in range(4))+"<path d='M4,39q6,-5 12,0l-2,9q-4,6 -8,0z' fill='#c41f3e' stroke='#7e0d22'/><path d='M10,50v9M7,50l-2,8M13,50l2,8' stroke='#fffdf2' stroke-width='2'/><circle cx='10' cy='8' r='7.4' fill='#ffc23a' stroke='#a85500' stroke-opacity='.5'/><circle cx='10' cy='8' r='3.3' fill='#f59a1b'/>")

DAY=dict(paper='#fdf5e2',fibre='#a98a55',gilt='#d9a336',line='#b5362a',plain='#fffaf0',cloth=('#f3e0b5','#a8281d','#caa564'),yes=('#e6f5de','#1f7a3f','#86b98a'),no=('#f8ddcf','#b4432c','#d79a86'),on=('#ffe39a','#8f281d','#c08a1e'),label=('#f3e0b5','#a07c3e'),labely=('#e6f5de','#3f8a55'),chk=('#1d5549','#0d3a33'))
NIGHT=dict(paper='#16332a',fibre='#7fa592',gilt='#b98a2c',line='#8f4030',plain='#1b3c31',cloth=('#234a3d','#d99b3a','#3f6b59'),yes=('#1d5237','#7fdc9a','#3f8a60'),no=('#4b2b23','#ffb0a0','#8a5144'),on=('#5a4a1c','#ffd86e','#a98328'),label=('#2a5345','#6f9482'),labely=('#1d5237','#5fae7e'),chk=('#12302a','#0a1f1b'))
def pal(p):
    return ''.join(f'--{k}:{v};' for k,v in dict(pf=p['paper'],frame=frame(p),plain=gilt(p['plain'],p['gilt'],None,4,60),cf=p['cloth'][0],cfyes=p['yes'][0],cfno=p['no'][0],cfon=p['on'][0],cloth=cloth(p['cloth']),clothyes=cloth(p['yes']),clothno=cloth(p['no']),clothon=cloth(p['on']),label=label(*p['label']),labelyes=label(*p['labely']),checks=check(*p['chk'])).items())
SHARED=dict(framered=frame(dict(paper='#8f281d',fibre='#d98a4a',gilt='#f0c65e',line='#e09a4a')),gold=gilt('#fbdf93','#6d1a10','#b57a16'),lac=gilt('#a8301f','#6d1a10','#f0c65e'),lacg=gilt('#1f7a5a','#0f4a37','#f0c65e'),cfred='#a8281d',clothred=cloth(('#a8281d','#ffe3a3','#6d1323')),labelred=label('#a8281d','#6d1323'),lotus=lotus,marigold=uri(100,100,mari()),silk=silk,arch=arch,archcut=archcut,roof=roof(330,104,'#b5362a','#1f7a5a'),rope=rope(),tassel=tassel)
night=pal(NIGHT)
css=f''':root{{{pal(DAY)}{''.join(f'--{k}:{v};' for k,v in SHARED.items())}--edge:light-dark(#e2c98f,#3f6b59);--cream:#fff3d8;--rf:108px;--gw:146px;--paper:light-dark(#fdf5e2,#16332a)}}
@media(prefers-color-scheme:dark){{:root:not([data-theme=light]){{{night}}}}}
:root[data-theme=dark]{{{night}}}
'''+open('skin_rules.css').read()
open(A+'/../game/skin.css','w').write('/* MADE BY naa-dee-art/skin.py: change skin_rules.css or skin.py there, not this file. */\n'+css);print(len(css))
