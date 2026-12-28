import os.path;A=os.path.dirname(os.path.abspath(__file__))
# Turns what trip.js and render.js painted for the road trip into web pictures, and adds the road trip to scene.js and live-data.js. Everything already there stays as it is.
from PIL import Image;import json,os,re,sys,subprocess
os.chdir(A);T='work/trip/';O='work/out/';W='../game/art/';only=sys.argv[1:];want=lambda k:not only or any(k.startswith(o) for o in only)
subprocess.run(['python3','scene.py'],check=True)
d=json.load(open(T+'trip.json'))
for m in('day','night'):
    for p in('vans','roadside','guest'):
        if want(p):Image.open(T+f'{p}-{m}.png').convert('RGB').save(W+f'l-{p}-{m}.webp',quality=82,method=6)
    if want('upcountry'):
        for flat,al,out in(('flat',None,''),('flat1','1','-1'),('flat2','2','-2')):
            c=Image.open(T+f'upcountry-{m}-{flat}.png').convert('RGB')
            if al:
                k=Image.open(T+f'upcountry-{m}-{al}.png').convert('RGBA').getchannel('A');c.putalpha(k);z=Image.new('RGBA',c.size);z.paste(c,(0,0),k.point(lambda v:255 if v else 0));c=z
            c.save(W+f'l-upcountry-{m}{out}.webp',quality=82,method=6)
pic=re.search(r"PACK=set\('(.*?)'",open('bundle.py').read()).group(1).split()
for k in pic:
    if os.path.exists(O+k+'.png') and want(k):Image.open(O+k+'.png').convert('RGBA').save(W+k+'.webp',quality=80,alpha_quality=88,method=6)
paper=[v/255 for v in(247,245,239)] # moving parts are drawn off the paper, so they take its tone here
for k in d['spr']:
    if want(k):
        r,g,b,a=Image.open(T+k+'.png').convert('RGBA').split();Image.merge('RGBA',[x.point(lambda v,q=q:int(v*q)) for x,q in zip((r,g,b),paper)]+[a]).save(W+'v-'+k+'.webp',quality=82,method=6)
F='../game/live-data.js';t=open(F).read();j=lambda o:json.dumps(o,separators=(',',':'))
for name,new in(('LIVE',d['data']),('LSPR',d['spr'])):
    m=re.search(rf'const {name}=(.*?);\n',t);t=t[:m.start(1)]+j({**json.loads(m.group(1)),**new})+t[m.end(1):]
open(F,'w').write(t);subprocess.run(['python3','bundle.py'],check=True)
