"""Rebuild the book's pictures with a cheaper model: same prompts, same starting references, only the model changes.
MODEL=gemini-nano-banana-2.1 RAW=somewhere python3 cheap.py [names...]
The only pictures carried over from the premium run are the three reference crops of the owner's own starting frame.
Backgrounds are asked for at 2K; single pieces at 1K, which is still larger than the book shows them."""
import os,sys,glob,subprocess,concurrent.futures as cf
H=os.path.dirname(os.path.abspath(__file__));M=os.environ['MODEL'];RAW=os.environ['RAW'];os.makedirs(RAW,exist_ok=True)
sys.argv,names=sys.argv[:1],sys.argv[1:]
exec(open(os.path.join(H,'gen.py')).read().split('def go(n):')[0].replace("H=os.path.dirname(os.path.abspath(__file__));",""))
P=lambda n:os.path.join(H,'prompts',n)
made=lambda n:(glob.glob(os.path.join(RAW,n+'.[jp][pn]g')) or [None])[0]
def text(n): return open(P(n+'.txt')).read()
# name: (aspect, reference or None, prompt).  "=name" means: use this run's own earlier picture as the reference.
ALL={'plate-morning':('16:9',P('ref-page1.jpg'),text('plate-1-morning')),
 'calf':('1:1',P('ref-calf.png'),text('calf-stand')),'calf-blink':('1:1','=calf',text('calf-stand-blink')),
 'mother-in-mud':('1:1',P('ref-pool.png'),text('mother-in-mud')),'mud-pool':('16:9',None,text('mud-pool')),
 'palm':('3:4',P('ref-page1.jpg'),text('palm')),'grass':('16:9',P('ref-pool.png'),text('grass-tufts'))}
for n,(a,r,p,_) in J.items():
    r={'calf-walk':'=calf'}.get(n,r)
    if n.startswith('plate'): r='=plate-morning'
    elif n.startswith('calf'): r='=calf'
    elif n=='mum-happy': r='=mother-in-mud'
    ALL[n]=(a,r,p if p.startswith(PLATE) else STYLE+p)
ALL['calf-walk2']=('1:1','=calf-walk',"EDIT the attached picture: change ONLY the legs, to the other half of the trotting stride, with front and back legs gathered close under the body and one front hoof lifted. Everything else identical: same head, body, size, position, line, colours and flat magenta background.")
def go(n):
    a,r,p=ALL[n]
    if r and r[0]=='=': r=made(r[1:]) or sys.exit('make '+r[1:]+' first')
    f=os.path.join(RAW,n+'.txt');open(f,'w').write(p)
    q=subprocess.run(['python3',os.path.join(H,'gem.py'),os.path.join(RAW,n),f]+([r] if r else []),env={**os.environ,'ASPECT':a,'GEMINI_IMAGE_MODEL':M,'SIZE':'2K' if n.startswith('plate') else '1K'},capture_output=True,text=True)
    print(n,'ok' if q.returncode==0 else q.stderr[-250:],flush=True)
want=names or list(ALL)
later=lambda n:n=='calf-walk2'
first=[n for n in want if not (ALL[n][1] or '').startswith('=')]
with cf.ThreadPoolExecutor(5) as x:
    list(x.map(go,first))
    list(x.map(go,[n for n in want if n not in first and not later(n)]))
    list(x.map(go,[n for n in want if later(n)]))
