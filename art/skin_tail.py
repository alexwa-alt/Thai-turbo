import os.path;A=os.path.dirname(os.path.abspath(__file__))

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

DAY=dict(paper='#fdf5e2',fibre='#a98a55',gilt='#d9a336',line='#b5362a',plain='#fffaf0',cloth=('#f3e0b5','#a8281d','#caa564'),yes=('#dcefd2','#1f7a3f','#86b98a'),no=('#f8ddcf','#b4432c','#d79a86'),on=('#ffe39a','#8f281d','#c08a1e'),label=('#f3e0b5','#a07c3e'),labely=('#dcefd2','#3f8a55'),chk=('#1d5549','#0d3a33'))
NIGHT=dict(paper='#16332a',fibre='#7fa592',gilt='#b98a2c',line='#8f4030',plain='#1b3c31',cloth=('#234a3d','#d99b3a','#3f6b59'),yes=('#1d5237','#7fdc9a','#3f8a60'),no=('#4b2b23','#ffb0a0','#8a5144'),on=('#5a4a1c','#ffd86e','#a98328'),label=('#2a5345','#6f9482'),labely=('#1d5237','#5fae7e'),chk=('#12302a','#0a1f1b'))
def pal(p):
    return ''.join(f'--{k}:{v};' for k,v in dict(frame=frame(p),plain=gilt(p['plain'],p['gilt'],None,4,60),cloth=cloth(p['cloth']),clothyes=cloth(p['yes']),clothno=cloth(p['no']),clothon=cloth(p['on']),label=label(*p['label']),labelyes=label(*p['labely']),checks=check(*p['chk'])).items())
SHARED=dict(lac=gilt('#a8301f','#6d1a10','#f0c65e'),lacg=gilt('#1f7a5a','#0f4a37','#f0c65e'),clothred=cloth(('#a8281d','#ffe3a3','#6d1323')),labelred=label('#a8281d','#6d1323'),lotus=lotus,marigold=uri(100,100,mari()),silk=silk,arch=arch,roof=roof(330,104,'#b5362a','#1f7a5a'),rope=rope(),tassel=tassel)
night=pal(NIGHT)
css=f''':root{{{pal(DAY)}{''.join(f'--{k}:{v};' for k,v in SHARED.items())}--edge:light-dark(#e2c98f,#3f6b59);--cream:#fff3d8;--rf:108px;--gw:146px;--paper:light-dark(#fdf5e2,#16332a)}}
@media(prefers-color-scheme:dark){{:root:not([data-theme=light]){{{night}}}}}
:root[data-theme=dark]{{{night}}}
'''+open('skin_rules.css').read()
open(A+'/../game/skin.css','w').write('/* MADE BY naa-dee-art/skin.py: change skin_rules.css or skin.py there, not this file. */\n'+css);print(len(css))
