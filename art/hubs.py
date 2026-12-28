import os.path;A=os.path.dirname(os.path.abspath(__file__))
# Turns the three area screens and their moving parts into web pictures. Run after: node live.js town- house- village- z
import re,json,sys
src=open('live.py').read().replace("for p in('farm','market','temple','taxi','bts')","for p in()").replace("list(e.map(spr,d['spr']))","list(e.map(spr,[k for k in d['spr'] if k[0]=='z']))")
i=src.index("    jobs+=[(f'home-");j=src.index('\n',i);line=src[i:j].strip()
src=src[:i]+"    for q in('town','house','village'):"+line.replace("home-","{q}-")+src[j:]
src=src[:src.index("i=Image.open(W+'rodfaifaa")]
exec(src)
F=A+'/../game/live-data.js';t=open(F).read()
t=re.sub(r'const LIVE=.*?;\n',lambda m:'const LIVE='+json.dumps(d['data'],separators=(',',':'))+';\n',t,1)
t=re.sub(r'const LSPR=.*?;\n',lambda m:'const LSPR='+json.dumps({**d['spr'],'traind':d['spr']['trainn']},separators=(',',':'))+';\n',t,1)
open(F,'w').write(t);print(sum(os.path.getsize(W+f) for f in os.listdir(W) if re.match(r'l-(town|house|village)|v-z',f))//1024,'KB')
import subprocess;subprocess.run(['python3',A+'/bundle.py'],check=True) # small moving parts travel together in sprites.js
