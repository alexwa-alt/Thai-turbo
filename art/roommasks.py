# One picture for all six rooms, two across: red is wall, green is floor, blue is ceiling. Read by src/69-decor.js.
from PIL import Image;import numpy as np,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));R='hbath hkitchen hliving hbed hlaundry hdoor'.split();W,H=1000,560;o=Image.new('RGB',(W*2,H*3))
for i,r in enumerate(R):
    ch=[]
    for k in('wall','floor','ceil'):
        a,b=[np.asarray(Image.open(f'work/masks/{r}-{k}-{n}.png').convert('RGB')).astype(int) for n in(1,0)];d=np.clip((a-b).max(2),0,255);ch.append(Image.fromarray(d.astype('uint8')).resize((W,H),Image.LANCZOS))
    o.paste(Image.merge('RGB',ch),(i%2*W,i//2*H))
o=o.quantize(64,dither=0).convert('RGB') if 0 else o;o.save('../game/art/roommasks.webp',quality=70,method=6);print(os.path.getsize('../game/art/roommasks.webp'))
