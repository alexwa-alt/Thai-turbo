#!/usr/bin/env python3
"""python3 tools/tale-art-4c1.py : the pictures of Love letters on the ferry (4C1) as the game holds them.
It builds the tale's own page (trials/storybook/4C1/build.py), takes the pictures out of it and writes, in game/art/books/4c1/:
art.js (the envelope and the first three pages), art2.js (the rest, fetched while the reader starts), cover.webp and the speakers' faces.
A handful of files rather than one for each picture: the game holds 512 at most. Run it after changing a picture in the trial, and commit what it writes."""
import os,re,io,sys,json,base64,subprocess,tempfile
from PIL import Image,ImageDraw
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(ROOT,'game/art/books/4c1')
with tempfile.TemporaryDirectory() as t:
    page=os.path.join(t,'book.html');subprocess.run([sys.executable,os.path.join(ROOT,'trials/storybook/4C1/build.py'),page],check=True)
    html=open(page).read()
art=json.loads(re.search(r'^const SRC=(\{.*\});$',html,re.M).group(1))
fx=json.load(open(os.path.join(ROOT,'trials/storybook/4C1/fx.json')))
# what the envelope and pages 1 to 3 draw: everything else can arrive while those are being read
FIRST=re.compile(r'^(river|deck|sit|kneel|collector|open|shut|read|blink|memory|env-.*|title.*|bx-.*|face-.*)$')
def data(b): return base64.b64decode(b.split(',',1)[1])
def webp(im,**k):
    o=io.BytesIO();im.save(o,'WEBP',**k);return o.getvalue()
# the letters' own "face": an envelope, for the lines read out of a letter
env=Image.new('RGB',(144,144),(251,247,236));d=ImageDraw.Draw(env)
d.rectangle([28,44,116,100],outline=(162,69,47),width=6);d.line([(30,47),(72,78),(114,47)],fill=(162,69,47),width=6,joint='curve')
art['face-letter']='data:image/webp;base64,'+base64.b64encode(webp(env,quality=90)).decode()
for n in ('collector','commuter','grandchild','writer-old','other-old','letter'):
    open(os.path.join(OUT,f'face-{n}.webp'),'wb').write(data(art['face-'+n]))
im=Image.open(io.BytesIO(data(art['shut']))).convert('RGB');w=640;im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
h=360;x=(w-min(w,round(im.height*16/9)))//2;cw=min(w,round(im.height*16/9));ch=round(cw*9/16);y=(im.height-ch)//2
open(os.path.join(OUT,'cover.webp'),'wb').write(webp(im.crop((x,y,x+cw,y+ch)),quality=82,method=6))
dump=lambda o:json.dumps(o,separators=(',',':'))
first={k:v for k,v in art.items() if FIRST.match(k)};rest={k:v for k,v in art.items() if k not in first}
head='// The pictures of Love letters on the ferry. MADE BY tools/tale-art-4c1.py from trials/storybook/4C1/: change them there.\n'
open(os.path.join(OUT,'art.js'),'w').write(head+f'self.ART_4C1={{SRC:{dump(first)},FX:{dump(fx)}}};\n')
open(os.path.join(OUT,'art2.js'),'w').write(head+f'Object.assign(self.ART_4C1.SRC,{dump(rest)});\n')
for f in sorted(os.listdir(OUT)): print(f,os.path.getsize(os.path.join(OUT,f))//1024,'KB')
