# fix.py corrections.txt: applies a reviewer's list (file, exact old text, new text or DELETE, reason, certainty; tab-separated). Says which didn't apply.
import sys,os
n=0
for l in open(sys.argv[1]):
    c=l.rstrip('\n').split('\t')
    if len(c)<4:
        if l.strip():print('SKIP',l[:120])
        continue
    f,a,b=c[:3];f=f if os.path.exists(f) else 'data/'+f;s=open(f).read();a,b=[x.replace('\\n','\n') if x not in s else x for x in (a,b)]
    if s.count(a)!=1:print('NOT APPLIED',s.count(a),a[:110]);continue
    if b.strip()=='DELETE':s=s.replace(a+'\n','',1) if a+'\n' in s else s.replace('\n'+a,'',1)
    else:s=s.replace(a,b)
    open(f,'w').write(s);n+=1;print(c[-1],'|',c[3][:90])
print(n,'applied')
