# Turns what folk.js painted into web pictures, notes their sizes in live-data.js, and bundles them. Everything already there stays as it is.
from PIL import Image;import json,os,re,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)));O='work/live/';W='../game/art/';d=json.load(open(O+'folk.json'));paper=[v/255 for v in(247,245,239)]
for k in d:
    r,g,b,a=Image.open(O+k+'.png').convert('RGBA').split();Image.merge('RGBA',[x.point(lambda v,q=q:int(v*q)) for x,q in zip((r,g,b),paper)]+[a]).save(W+'v-'+k+'.webp',quality=82,method=6)
F='../game/live-data.js';t=open(F).read();m=re.search(r'const LSPR=(.*?);\n',t);t=t[:m.start(1)]+json.dumps({**json.loads(m.group(1)),**d},separators=(',',':'))+t[m.end(1):];open(F,'w').write(t);subprocess.run(['python3','bundle.py'],check=True)
