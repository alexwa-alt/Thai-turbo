"""The cost tests: which model (or code) is good enough for which piece of art.
python3 run.py RAWDIR [test names...]  Needs GEMINI_KEY_VAR set to the name of a key variable that can make pictures."""
import os,sys,subprocess,glob,concurrent.futures as cf
H=os.path.dirname(os.path.abspath(__file__));S=os.path.dirname(H);RAW=os.path.abspath(sys.argv[1]);os.makedirs(RAW,exist_ok=True)
P=lambda n:open(os.path.join(S,'prompts',n+'.txt')).read()
R=lambda n:os.path.join(S,n)
LITE,B21,B3,FLASH,PRO='gemini-3.1-flash-lite-image','gemini-nano-banana-2.1','gemini-nano-banana-3','gemini-3.1-flash-image','gemini-3-pro-image'
SHORT={LITE:'lite',B21:'nb21',B3:'nb3',FLASH:'flash',PRO:'pro'}
STYLE="Hand-painted transparent watercolour with a loose, broken, warm dark-brown brush line, for a children's picture book. Match the painting style of the attached reference exactly. No text, signature, frame or border. "
CUT="Make a completely NEW picture; the attached image is only a style and character reference. The whole canvas outside the subject is one perfectly flat solid magenta #FF00FF from edge to edge: no ground, shadow, scenery or gradient. The subject is complete, uncropped, centred, filling about 80% of the picture. "
SAME="It is exactly the same baby water buffalo calf as in the reference: cool slate grey-violet hide, short horn buds, big ears with pink insides, pink muzzle, big head, short legs. "
LIE=STYLE+CUT+SAME+"Lying down with legs folded underneath, head lowered and turned to the viewer, eyes closed in sad curves, small downturned mouth, ears drooping."
MUD=STYLE+CUT+SAME+"Sitting playfully, splattered all over with wet brown mud, eyes squeezed shut in joy, big open laughing mouth. Its lower body ends in a flat line as if sitting in a mud pool."
ELE=STYLE+CUT+"A NEW character for a different story, not the buffalo: a young Asian elephant, soft warm grey, big head, small ears with pink edges, a short curled trunk, standing side-on with head turned to the viewer, worried but curious expression."
SHEET=STYLE+"A prop sheet on one perfectly flat solid magenta #FF00FF background, edge to edge. Eight SEPARATE small items in two rows of four, widely spaced, none touching or overlapping, no ground or shadows: a tall clump of long grass; a short grass clump with two tiny coral flowers; a clump of reeds; three round green lily pads with a pink lotus; a slender sugar palm; a banana plant; a clay water jar; a wide flat brown mud puddle."
# test name: (model, aspect, size, reference or None, prompt)
T={}
for m in (LITE,B21,B3,FLASH): T[f'calf-{SHORT[m]}']=(m,'1:1','1K',R('prompts/ref-calf.png'),P('calf-stand'))
for m in (LITE,B21,B3):
    T[f'lie-{SHORT[m]}']=(m,'1:1','1K',R('art/calf.webp'),LIE); T[f'mud-{SHORT[m]}']=(m,'1:1','1K',R('art/calf.webp'),MUD)
for m in (B21,B3,PRO): T[f'elephant-{SHORT[m]}']=(m,'1:1','1K',R('art/calf.webp'),ELE)
T['plate-lite']=(LITE,'16:9','1K',R('prompts/ref-page1.jpg'),P('plate-1-morning'))
T['plate-nb3']=(B3,'16:9','2K',R('prompts/ref-page1.jpg'),P('plate-1-morning'))
T['palm-lite']=(LITE,'3:4','1K',R('prompts/ref-page1.jpg'),P('palm'))
T['grass-lite']=(LITE,'16:9','1K',R('prompts/ref-pool.png'),P('grass-tufts'))
T['sheet-lite']=(LITE,'16:9','1K',R('prompts/ref-page1.jpg'),SHEET)
T['sheet-nb3']=(B3,'16:9','2K',R('prompts/ref-page1.jpg'),SHEET)
def go(n):
    m,a,s,r,p=T[n];f=os.path.join(RAW,n+'.txt');open(f,'w').write(p)
    q=subprocess.run(['python3',os.path.join(S,'gem.py'),os.path.join(RAW,n),f]+([r] if r else []),env={**os.environ,'ASPECT':a,'SIZE':s,'GEMINI_IMAGE_MODEL':m},capture_output=True,text=True)
    print(n,'ok' if q.returncode==0 else q.stderr[-300:],flush=True)
with cf.ThreadPoolExecutor(4) as x: list(x.map(go,sys.argv[2:] or T))
