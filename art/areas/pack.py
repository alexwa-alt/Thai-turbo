# Trims every painted layer to what's on it, multiplies in the paper, and saves WebP files beside layers.json.
import sys,json,os
from PIL import Image,ImageChops
O=sys.argv[1]+'/';meta=json.load(open(O+'meta.json'));out={};tot=0
paper=None
for k,m in meta.items():
    looks=[l for l in('morning','jade','sunset','night') if os.path.exists(O+f'raw/{k}-{l}.png')]
    if not looks: continue
    ims={l:Image.open(O+f'raw/{k}-{l}.png').convert('RGBA') for l in looks}
    box=None
    for i in ims.values():
        b=i.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox()
        if b: box=b if not box else (min(box[0],b[0]),min(box[1],b[1]),max(box[2],b[2]),max(box[3],b[3]))
    s=m.get('res',1)
    for l,i in ims.items():
        c=i.crop(box);c=c.resize((max(2,round(c.width*s)),max(2,round(c.height*s))),1) if s!=1 else c
        if m.get('solid'): c=c.convert('RGB')
        c.save(O+f'{k}-{l}.webp',quality=m.get('q',82),method=5);tot+=os.path.getsize(O+f'{k}-{l}.webp')
    out[k]={**{a:b for a,b in m.items() if a not in('res','q')},'x':box[0]-200,'y':box[1],'w':box[2]-box[0],'h':box[3]-box[1]}
json.dump(out,open(O+'layers.json','w'));print(json.dumps(out),tot//1024,'KB')
