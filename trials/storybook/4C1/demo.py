"""python3 demo.py [out.html] : a separate page to try effects on a few pages of the book, made from the book itself."""
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(H,'book.src.html')).read()
def sub(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a));s=s.replace(a,b)
sub('<title>Love letters on the ferry</title>','<title>Ferry effects demo</title>')
sub('river(T,span(T,0,14)*70);deck(bob(T));','river(T,span(T,0,14)*70);demoSky(T);deck(bob(T));')
sub('cover(X,I[f.tear[0]]);X.globalAlpha=1}\n','cover(X,I[f.tear[0]]);X.globalAlpha=1}\n demoFx(key,T);\n')
sub('function page3(T){\n','function page3(T){\n if(D.w3&&T>=5.4){inkRiver(T);return}\n')
sub('function show(i){li=i;shut();','function show(i){li=i;shut();demoBox(i);')
sub("if(closed){coverPage();","if(closed){if(!opening&&introOn())introPage();else coverPage();")
sub("function openSeal(){if(!ready||opening)return;","function openSeal(){if(!ready||opening)return;if(introOn()){introAt=-1e9;return}")
sub(" else go(p+1)}\n"," else demoEnd()}\n")
sub("const vw=side?innerHeight:innerWidth,vh=side?innerWidth:innerHeight,","const vw=side?innerHeight:innerWidth,vh=(side?innerWidth:innerHeight)-($('demo')?.offsetHeight||0),")
sub('</style></head>','''#stage{top:calc((100% - var(--bar,0px))/2)}
#b-back,#b-again,#n,#b-warm{display:none!important}
#demo{position:absolute;left:0;right:0;bottom:0;z-index:6;background:#251c30;color:#f3e9d6;padding:4px 8px;font:13px system-ui,sans-serif}
#demo>div{display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:center;padding:2px 0}
#demo button{min-height:36px;border-radius:10px;background:#46384f;color:#f3e9d6;padding:4px 10px}
#demo button[aria-pressed=true]{background:#f3e9d6;color:#2b2038;font-weight:700}
#demo .seg{display:inline-flex;gap:3px;align-items:center;margin-right:8px}#demo i{opacity:.75;font-size:12px}
.drop{position:absolute;width:.8em;height:1.1em;margin:-.55em -.4em;border-radius:50% 50% 50% 50%/65% 65% 38% 38%;background:radial-gradient(circle at 35% 65%,#fffc,#a9c4dcaa);animation:drop .6s ease-in both;pointer-events:none}
.stain{position:absolute;translate:-50% -50%;border-radius:48% 52% 55% 45%;background:radial-gradient(closest-side,#7a66891f 55%,#5b47685c 82%,#5b476800);backdrop-filter:blur(var(--blur));-webkit-backdrop-filter:blur(var(--blur));animation:stain 2.2s ease-out both;pointer-events:none}
@keyframes drop{0%{transform:translateY(-9em);opacity:0}30%{opacity:1}90%{transform:none;opacity:1}100%{transform:scale(1.8,.3);opacity:0}}
@keyframes stain{from{scale:.15;opacity:0}20%{opacity:1}}
</style></head>''')
sub('<div id="wrap">','<div id="wrap"><div id="demo"></div>')
sub('\ntoCover().then(()=>requestAnimationFrame(frame));',open(os.path.join(H,'demo.js')).read()+
 "\nnew ResizeObserver(()=>{document.documentElement.style.setProperty('--bar',$('demo').offsetHeight+'px');fit()}).observe($('demo'));\nplay(0).then(()=>requestAnimationFrame(frame));")
open(os.path.join(H,'demo.src.html'),'w').write(s)
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'demo.html')
subprocess.run([sys.executable,os.path.join(H,'build.py'),out],env={**os.environ,'BOOK':'demo'},check=True)
os.remove(os.path.join(H,'demo.src.html'))
