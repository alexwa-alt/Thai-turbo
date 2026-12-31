"""python3 style.py <art document index.html> "W -W6 TK2"  -> the style text to put in a Gemini prompt.
Reads the owner's art document each time, so nothing is copied into the repository."""
import sys,re
from html.parser import HTMLParser
class P(HTMLParser):
    feats={}
    def handle_starttag(self,t,a):
        a=dict(a)
        if 'data-code' in a: self.feats[a['data-code']]=a
p=P();p.feed(open(sys.argv[1],encoding='utf-8').read());F=p.feats
want,bad={},[]
for raw in re.split(r'[\s,;]+',sys.argv[2].strip()):
    neg,c=raw.startswith('-'),raw.lstrip('+-')
    hit=[k for k in F if k.lower()==c.lower()] or [k for k in F if re.fullmatch(re.escape(c)+r'(\d+|-HEX|-X\d+)',k,re.I)]
    if not hit: bad.append(raw)
    for k in hit:
        if neg: want.pop(k,None);F[k]['off']=True
        elif not F[k].get('off'): want[k]=F[k]
if bad: sys.exit('No such code: '+', '.join(bad))
avoid=lambda k:'-X' in k
groups={}
for k,f in want.items():
    if not avoid(k): groups.setdefault(f['data-group'],[]).append(f['data-send'])
print('ART STYLE (follow closely):')
for g,l in groups.items(): print(f'\n{g}:');print('\n'.join('- '+x for x in l))
no=[f['data-send'] for k,f in want.items() if avoid(k)]+[f['data-name'].lower() for k,f in F.items() if f.get('off') and not avoid(k)]
if no: print('\nDO NOT INCLUDE:');print('\n'.join('- '+x for x in dict.fromkeys(no)))
