import re,glob
src={f:open(f).read() for f in glob.glob('*.js') if f not in('fsrs.js','sprites.js')}
html=open('index.html').read();allt='\n'.join(src.values())+html
# top level names used once only
for f,t in src.items():
    for n in set(re.findall(r'(?:^|;)\s*(?:const|let|var|function|async function)\s+([A-Za-z_$][\w$]*)',t,re.M)):
        c=len(re.findall(r'(?<![\w$])'+re.escape(n)+r'(?![\w$])',allt))
        if c<2: print('used once',f,n)
# glossary duplicates and unused
rows=[l.split('|') for l in src['gloss.js'].split('`')[1].strip().splitlines() if l.count('|')>=2]
seen={}
for r in rows:
    k=(r[0],r[1]); 
    if k in seen: print('dup gloss',k)
    seen[k]=1
rest=''.join(t for f,t in src.items() if f!='gloss.js').lower()
un=[r[0] for r in rows if r[0].lower() not in rest]
print('gloss',len(rows),'not in any line',len(un),un[:40])
css=open('style.css').read()+open('skin.css').read()
cl=set(re.findall(r'\.([a-zA-Z][\w-]+)',re.sub(r'url\([^)]*\)','',css)))
print('css classes unseen',[c for c in cl if not re.search(r'(?<![\w-])'+re.escape(c)+r'(?![\w-])',allt+src.get('motion.js',''))])
kf=set(re.findall(r'@keyframes\s+([\w-]+)',css)); print('keyframes unused',[k for k in kf if len(re.findall(r'(?<![\w-])'+k+r'(?![\w-])',css+allt))<2])
