import os.path;A=os.path.dirname(os.path.abspath(__file__))
# Builds the game's city.js: adds the {romanised:Thai} letter links to city_words.txt, then the people and conversations.
import re,json,unicodedata
D=A+'/../game/';KN=set('มนกดปลตรยองบวขสห')
INI={'ม':'m','น':'n','ก':'g','ด':'d','ป':'bp','ล':'l','ต':'dt','ร':'r','ย':'y','ง':'ng','บ':'b','ว':'w','ข':'k','ส':'s','ห':'h'}
FIN={'ก':'g','ด':'d','น':'n','ม':'m','ง':'ng','บ':'b'}
V='ะาิีึืุูเแโใไัำ็'
def mark(th,rom):
    t=re.sub('.[ิุ]?์','',th).replace('ๆ','');c=[x for x in t if 'ก'<=x<='ฮ'];star='' if any(x in V for x in t) or ('ว' in t[1:]) or 'อ' in t[1:] else '*'
    a=0;pre=suf='';c1=c[0]
    if not(c1=='ห' and len(c)>1 and c[1] in 'นมงรลวยญ' and not rom.startswith('h')):
        if c1 in INI and rom.startswith(INI[c1]) and c1 in KN:
            a=len(INI[c1]);pre='{%s:%s}'%(rom[:a],c1)
            if len(c)>1 and c[1] in 'รล' and rom[a:a+1]==INI[c[1]]: pre+='{%s:%s}'%(rom[a],c[1]);a+=1
    body=rom[a:];l=c[-1]
    if len(c)>1 and l in FIN and body.endswith(FIN[l]) and t[-1]==l and len(body)>len(FIN[l]): suf='{%s:%s}'%(FIN[l],l);body=body[:-len(FIN[l])]
    return th+star,pre+body+suf
out={}
for r in open('city_words.txt').read().strip().split('\n'):
    if r[0]=='@':cur=out.setdefault(r[1:],[]);continue
    f=[unicodedata.normalize('NFC',x) for x in r.split('|')];assert len(f)==9,r
    a,b=f[1].split('/'),f[2].split('-');assert len(a)==len(b),r
    m=[mark(x,y) for x,y in zip(a,b)]
    for i in range(1,len(a)): # จักรยาน: the ก that ends one syllable is said again at the start of the next, so it is linked there too
        if a[i]=='ร' and a[i-1][-1]=='ก' and b[i].startswith('gr'): m[i]=(m[i][0],'{g:ก}{r:ร}'+b[i][2:])
    f[1]='/'.join(x[0] for x in m);f[2]='-'.join(x[1] for x in m);cur.append('|'.join(f))
s=open('city_quests.js').read().split('\n',1)
more={k:out.pop(k) for k in [*out] if k[0]=='+'}
open(D+'city.js','w').write(s[0]+'\nObject.assign(PLACE_WORDS,{\n'+',\n'.join(f'{k}:`\n'+'\n'.join(v)+'`' for k,v in out.items())+'});\n'+''.join(f'PLACE_WORDS.{k[1:]}+=`\n'+'\n'.join(v)+'`;\n' for k,v in more.items())+s[1])
print({k:len(v) for k,v in out.items()})
