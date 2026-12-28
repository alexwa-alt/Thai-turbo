# look.py out.png a b c: puts screenshots from tests/ side by side
import sys
from PIL import Image
I=[Image.open(f'tests/{x}.png').convert('RGB') for x in sys.argv[2:]];h=844
I=[i if i.height==h else i.resize((i.width*h//i.height,h)) for i in I];W=Image.new('RGB',(sum(i.width for i in I),h));x=0
for i in I:W.paste(i,(x,0));x+=i.width
W.save(sys.argv[1])
