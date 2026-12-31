"""The Gemini requests for the rest of the book. Run: python3 gen.py [names...]  (raw pictures go to $RAW)"""
import os,sys,subprocess,concurrent.futures as cf
H=os.path.dirname(os.path.abspath(__file__));RAW=os.environ.get('RAW','raw');os.makedirs(RAW,exist_ok=True)
STYLE="Hand-painted transparent watercolour with a loose, broken, warm dark-brown brush line, for a children's picture book. Match the painting style of the attached reference exactly. No text, signature, frame or border. "
CUT="Make a completely NEW picture; the attached image is only a style and character reference. The whole canvas outside the subject is one perfectly flat solid magenta #FF00FF from edge to edge: no ground, shadow, scenery or gradient. The subject is complete, uncropped, centred, filling about 80% of the picture. "
PLATE="EDIT the attached background painting. Keep the canvas size, framing, horizon, hills, paper margin and brushwork the same. No animals, people or buildings. "
CALF=prompts=None
ref=lambda n:os.path.join(H,n)
C,P,CL=ref('prompts/ref-calf.png'),ref('art/plate-morning.webp'),ref('prompts/ref-calf-full.jpg')
SAME="It is exactly the same baby water buffalo calf as in the reference: cool slate grey-violet hide, short horn buds, big ears with pink insides, pink muzzle, big head, short legs. "
J={ # name: (aspect, reference, prompt, model)
'plate-pond':('16:9',P,PLATE+"Turn the lower left half of the meadow into a calm shallow pond with soft blue-teal water, a few lily pads and reeds; a grassy bank stays on the right.",None),
'plate-road':('16:9',P,PLATE+"Add a pale earth village path that starts wide at the bottom centre and winds away into the fields toward the hills.",None),
'plate-dusk':('16:9',P,PLATE+"Change the time to dusk: a sky of soft violet-blue, coral and amber washes, hills deep blue-violet, fields muted and cool. Quiet and tender, never black.",None),
'plate-evening':('16:9',P,PLATE+"Change the time to a warm golden sunset: apricot, rose and gold sky, warm light on the fields. Joyful.",None),
'calf-lie':('1:1',CL,CUT+SAME+"Lying down with legs folded underneath, head lowered and turned to the viewer, eyes closed in sad curves, small downturned mouth, ears drooping.",None),
'calf-call':('1:1',CL,CUT+SAME+"Standing, head raised high, both ears pricked straight up, eyes wide and hopeful, mouth slightly open in surprise.",None),
'calf-mud':('1:1',CL,CUT+SAME+"Sitting playfully, splattered all over with wet brown mud, eyes squeezed shut in joy, big open laughing mouth. Its lower body ends in a flat line as if sitting in a mud pool.",None),
'calf-walk':('1:1',CL,CUT+SAME+"Trotting to the right, seen side-on, head turned a little to the viewer, smiling; front and back legs stretched well apart in mid-stride.",None),
'mum-happy':('1:1',ref('art/mother-in-mud.webp'),CUT+"The same adult mother water buffalo as in the reference, dark brown-grey, very long crescent horns, head and shoulders and back rising from mud, ending at the bottom in a flat waterline. Head turned a little to the viewer's right, eyes open and warm, loving smile.",None),
'duck':('1:1',C,CUT+"A plump friendly farm duck, cream white with a tan wing and orange bill, floating pose seen side-on facing right, whole body.",None),
'frog':('1:1',C,CUT+"A cheerful round green frog sitting on a single green lily pad, facing the viewer, big eyes, wide smile.",None),
'dog':('1:1',C,CUT+"A friendly tan village dog with floppy brown ears lying down, front paws out, head up facing the viewer's left, tongue just showing.",None),
'hen':('1:1',C,CUT+"A motherly brown hen with a red comb, standing side-on facing left, with three small yellow chicks at her feet.",None),
'house':('1:1',C,CUT+"A small traditional Thai wooden house raised high on stilts with a steep red-brown roof, open space clearly visible underneath, seen from the front.",'gemini-3.1-flash-image'),
}
def go(n):
    a,r,p,m=J[n];f=os.path.join(RAW,n+'.txt');open(f,'w').write(p if p.startswith(PLATE) else STYLE+p)
    env={**os.environ,'ASPECT':a};
    if m: env['GEMINI_IMAGE_MODEL']=m
    q=subprocess.run(['python3',ref('gem.py'),os.path.join(RAW,n),f,r],env=env,capture_output=True,text=True)
    print(n,'ok' if q.returncode==0 else q.stderr[-200:],flush=True)
    if n=='calf-walk' and q.returncode==0:
        import glob
        w=glob.glob(os.path.join(RAW,'calf-walk.*g'))[0];f=os.path.join(RAW,'calf-walk2.txt')
        open(f,'w').write("EDIT the attached picture: change ONLY the legs, to the other half of the trotting stride, with front and back legs gathered close under the body and one front hoof lifted. Everything else identical: same head, body, size, position, line, colours and flat magenta background.")
        q=subprocess.run(['python3',ref('gem.py'),os.path.join(RAW,'calf-walk2'),f,w],env=env,capture_output=True,text=True);print('calf-walk2',q.returncode)
with cf.ThreadPoolExecutor(5) as x: list(x.map(go,sys.argv[1:] or J))
