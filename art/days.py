# Turns what days.js painted into web pictures, with a last glaze over the land so that colours chosen one by one long ago sit in the same light.
from PIL import Image,ImageEnhance,ImageFilter
from concurrent.futures import ThreadPoolExecutor as X
import os,sys
A=os.path.dirname(os.path.abspath(__file__));look=sys.argv[1] if sys.argv[1:] else 'morning';only=sys.argv[2:];O=f'{A}/work/days/{look}/';W=A+'/../game/art/';name={'morning':'day'}.get(look,look)
GLAZE={'morning':(1.22,1.12,(255,250,240),(20,34,96)),'jade':(1.18,1.12,(250,252,226),(8,52,58)),'sunset':(1.2,1.1,(255,226,196),(66,26,98))} # colour, contrast, light, shade
def glaze(c,k=1):
    s,t,hi,lo=GLAZE[look];c=ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1+(s-1)*k)).enhance(1+(t-1)*k);r=[]
    for ch,h,l in zip(c.split(),hi,lo):r.append(ch.point(lambda v,h=h,l=l:int(v*(1-k)+k*min(255,v*h/255+(l*.16)*(1-v/255)**2))))
    return Image.merge('RGB',r)
def one(j):
    flat,al,out,k=j;c=glaze(Image.open(O+flat+'.png').convert('RGB'),k) if k else Image.open(O+flat+'.png').convert('RGB')
    if al:
        a=Image.open(O+al+'.png').convert('RGBA').getchannel('A');c.putalpha(a);z=Image.new('RGBA',c.size);z.paste(c,(0,0),a.point(lambda v:255 if v else 0));c=z
    c.save(W+out+'.webp',quality=83,method=5)
jobs=[]
for p in('farm','market','temple','taxi','bts'):
    jobs+=[(p+'-flat',None,f'l-{p}-{name}',.8)]
    if os.path.exists(W+f'l-{p}-night-1.webp'):jobs+=[(p+'-flat',p+'-1',f'l-{p}-{name}-1',.8)]
for p in('town','house','village','upcountry'):jobs+=[(p+'-flat',None,f'l-{p}-{name}',0),(p+'-flat1',p+'-1',f'l-{p}-{name}-1',1),(p+'-flat2',p+'-2',f'l-{p}-{name}-2',1)]
for p in('vans','roadside','guest'):jobs+=[(p+'-flat',None,f'l-{p}-{name}',.8)]
with X(4) as e:list(e.map(one,[j for j in jobs if (not only or j[0].split('-')[0] in only) and os.path.exists(O+j[0]+'.png')]))
