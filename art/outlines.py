# Puts the outlines from outlines.js together on one sheet for each room, and writes data/outlines.js, which says where each one is and the colour each part comes in.
from PIL import Image;import json,os
A=os.path.dirname(os.path.abspath(__file__));O=A+'/work/outlines/';m=json.load(open(O+'meta.json'));sheets={}
for k in sorted(m,key=lambda k:-m[k]['h']):sheets.setdefault(m[k]['sheet'],[]).append(k)
rows={}
for s,l in sheets.items():
    wide=1900 if s=='pictures' else 1400;x=y=line=W=0
    for k in l:
        w,h=m[k]['w'],m[k]['h']
        if x+w>wide:x=0;y+=line;line=0
        rows[k]=[s,x,y,w,h];x+=w;line=max(line,h);W=max(W,x)
    im=Image.new('RGB',(W,y+line))
    for k in l:im.paste(Image.open(O+k+'.png').convert('RGB'),tuple(rows[k][1:3]))
    im.save(f'{A}/../game/art/paint-{s}.webp',lossless=True,method=6,quality=100);print(s,im.size,os.path.getsize(f'{A}/../game/art/paint-{s}.webp')//1024,'KB')
with open(A+'/../data/outlines.js','w') as f:
    f.write('// Outlines you can paint. MADE BY art/outlines.py. id: [sheet, x, y, width, height, the colour each part comes in]\nMORE.outlines={\n'+',\n'.join(f" '{k}':{json.dumps(rows[k]+[m[k]['parts']],separators=(',',':'))}" for k in sorted(rows))+'};\n')
