import os.path;A=os.path.dirname(os.path.abspath(__file__))
import json
s=json.load(open(A+'/work/out/spr.json'))
open(A+'/../game/scene.js','w').write(open(A+'/scene.tpl.js').read().replace('__PIC__',json.dumps(s,separators=(',',':'))))
