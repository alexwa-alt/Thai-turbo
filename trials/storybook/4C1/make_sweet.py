"""python3 make_sweet.py : the last page's sweet, cut out of page 14's painting (the one lying on the table),
so it is in the same pen and wash as the story. No art request. Writes art-src/sweet-paint.webp."""
import os
from PIL import Image,ImageDraw,ImageFilter
D=os.path.dirname(os.path.abspath(__file__))
im=Image.open(os.path.join(D,'art-src','p13-sweets.webp')).convert('RGB').crop((2165,925,2385,1040)).resize((660,345),Image.LANCZOS)
# traced by hand round its ink outline
EDGE=[(76,86),(100,93),(146,60),(167,78),(192,117),(212,132),(268,91),(302,92),(422,119),(447,138),(463,174),(520,148),(583,128),(576,175),(591,225),(580,247),
 (552,260),(548,280),(534,279),(494,257),(464,230),(452,222),(404,268),(345,258),(232,234),(212,204),(197,180),(150,196),(84,212),(70,174),(80,164),(70,128),(88,120)]
m=Image.new('L',(1980,1035),0);ImageDraw.Draw(m).polygon([(x*3,y*3) for x,y in EDGE],fill=255);m=m.resize((660,345),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8))
o=im.filter(ImageFilter.UnsharpMask(2,50,2)).convert('RGBA');o.putalpha(m)
o=o.rotate(8.5,Image.BICUBIC,expand=True);o=o.crop(o.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
o.save(os.path.join(D,'art-src','sweet-paint.webp'),'WEBP',quality=94,method=6);print(o.size)
