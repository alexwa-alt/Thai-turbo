#!/usr/bin/env python3
"""voices.py [folder]: turns recordings of real people into what Fast ears plays. Needs ffmpeg and numpy.

Put each person's sound files in a folder of their own: recordings/anything/*.m4a (or mp3, wav, ogg...). Several files are read in name order.
Beside them goes notes.txt, one fact to a line:
  agreed yes              they agreed in writing. Without this line the person is left out
  name Nok                only if they said their first name may be shown. Otherwise the game says "a friend"
  missing 7               they didn't read line 7
  gap 0.70                how long a silence, in seconds, ends a reading. Copy the one printed if you use the next two
  drop 12 13              pieces 12 and 13 are slips, coughs or talk
  join 4 5                pieces 4 and 5 are one reading
  ok 1 2 5-30             you have listened, and the everyday reading is word for word what the game shows
  said 3 | จริงเปล่า | jing bplào | bplào      they said it another way: Thai | romanised | the shortened part [ | note]
  no 4                    not usable
Only lines marked ok or said go into the game: the words on screen must be exactly what was said, so somebody has to listen first.
The first run writes the pieces to recordings/_check/ to listen to, and lists what is still to be marked. Run it again after each change to notes.txt.

It makes game/voices/v1.mp3 (one person, all their lines), v1n.mp3 (the same with street noise) and names.json, and writes the times into data/voices.js.
recordings/ and game/voices/ are never put in the public code. The noise is made here, not recorded.
Then run ./build.sh. When publishing, send the files in game/voices/ too."""
import json,re,subprocess,sys,wave
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parent.parent; SR=44100; PAD=.08; REST=.3; LEVEL=-20.; PEAK=-1.5
AUDIO={'.m4a','.mp3','.wav','.ogg','.opus','.aac','.flac','.amr','.3gp','.mp4','.caf','.webm'}
db=lambda x:20*np.log10(np.maximum(x,1e-7))

def read(f):
    """One file as mono sound, without the rumble below a voice."""
    r=subprocess.run(['ffmpeg','-v','error','-nostdin','-i',str(f),'-vn','-ac','1','-ar',str(SR),'-af','highpass=f=70','-f','f32le','-'],capture_output=True)
    if r.returncode: raise SystemExit(f'{f.name} could not be read: {r.stderr.decode()[:200]}')
    return np.frombuffer(r.stdout,'<f4').copy()

def loud(x,n=SR//100):
    """How loud each hundredth of a second is, in dB."""
    k=len(x)//n; return db(np.sqrt((x[:k*n].reshape(k,n)**2).mean(1))) if k else np.zeros(0)

def bursts(x):
    """Every stretch of sound as [start, end] in hundredths, before short silences are bridged."""
    L=loud(x)
    if not len(L): return []
    L=np.convolve(np.pad(L,2,'edge'),np.ones(5)/5,'valid'); low,high=np.percentile(L,10),np.percentile(L,97)
    if high-low<8: return []
    on=np.concatenate([[0],(L>low+max(6,.3*(high-low))).astype(int),[0]]); d=np.diff(on)
    return [[a,b] for a,b in zip(np.where(d==1)[0],np.where(d==-1)[0])]

def pieces(b,gap):
    out=[]
    for s,e in b:
        if out and s-out[-1][1]<gap*100: out[-1][1]=e
        else: out.append([s,e])
    return [p for p in out if p[1]-p[0]>=12] # shorter than an eighth of a second is a click

def best_gap(b,want):
    """The silence that cuts the recording into as many pieces as there should be. The middle one, if several do."""
    g=[round(.3+.05*i,2) for i in range(45)]; n=[abs(len(pieces(b,x))-want) for x in g]; m=min(n)
    run=[]; cur=[]
    for x,k in zip(g,n):
        cur=cur+[x] if k==m else []
        if len(cur)>len(run): run=cur
    return run[len(run)//2]

def numbers(t):
    out=[]
    for a,b in re.findall(r'(\d+)(?:\s*-\s*(\d+))?',t): out+=range(int(a),int(b or a)+1)
    return out

def notes(f):
    N=dict(agreed=False,name='',missing=set(),gap=None,drop=set(),join=[],ok=set(),no=set(),said={})
    for i,l in enumerate(f.read_text('utf8').splitlines() if f.exists() else [],1):
        l=l.split('#')[0].strip().lstrip('\ufeff')
        if not l: continue
        w,_,r=l.partition(' '); w=w.lower().rstrip(':'); r=r.strip()
        if w=='agreed': N['agreed']=r.lower().startswith('yes')
        elif w=='name': N['name']=r[:20]
        elif w=='gap': N['gap']=float(r)
        elif w=='join': N['join'].append(sorted(numbers(r)))
        elif w in('missing','drop','ok','no'): N[w]|=set(numbers(r))
        elif w=='said':
            c=[x.strip() for x in r.split('|')]
            if len(c)<4 or not c[0].isdigit() or not all(c[1:4]): raise SystemExit(f'{f}, line {i}: write  said 3 | Thai | romanised | shortened part')
            if f' {c[3]} ' not in f' {c[2]} ': raise SystemExit(f'{f}, line {i}: “{c[3]}” is not a word of “{c[2]}”')
            N['said'][int(c[0])]=c[1:]
        else: raise SystemExit(f'{f}, line {i}: “{w}” is not one of the things notes.txt can say')
    return N

def tidy(x,s,e):
    """One reading: cut with a little room, faded at both ends, and brought to the same loudness as the others."""
    a,b=max(0,int((s/100-PAD)*SR)),min(len(x),int((e/100+PAD)*SR)); y=x[a:b].astype('f8'); L=loud(y); v=L[L>L.max()-25]
    g=min(10**((LEVEL-db(np.sqrt((10**(v/10)).mean())))/20),10**(PEAK/20)/max(1e-6,abs(y).max())); y*=g
    n=int(.02*SR); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n); return y

def street(n,seed):
    """A Bangkok roadside, near enough: a low rumble, motorbikes going by, a horn a long way off."""
    r=np.random.default_rng(seed); t=np.arange(n)/SR
    F=np.fft.rfft(r.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); F*=1/np.maximum(f,60)**.9*(f>40)/(1+(f/5000)**4); y=np.fft.irfft(F,n); y/=y.std()
    y*=1+.3*np.interp(t,np.arange(0,n/SR+3,1.5),r.uniform(-1,1,len(np.arange(0,n/SR+3,1.5))))
    at=1.
    while at<n/SR:
        far=np.exp(-.5*((t-at)/r.uniform(.8,1.6))**2); hz=r.uniform(75,130)*(1-.12*np.tanh((t-at)/.5)); p=np.cumsum(hz)/SR; hum=sum(np.sin(2*np.pi*p*k+r.uniform(0,6))/k**.8 for k in range(1,14)); y+=far*hum*r.uniform(.5,1.); at+=r.uniform(3,7)
    for h in np.arange(r.uniform(4,9),n/SR,r.uniform(11,17)):
        m=(t>h)&(t<h+r.uniform(.15,.35)); y[m]+=.35*(np.sin(2*np.pi*420*t[m])+np.sin(2*np.pi*525*t[m]))
    return y/y.std()

def write(f,x):
    f.parent.mkdir(parents=True,exist_ok=True); w=(np.clip(x,-1,1)*32767).astype('<i2').tobytes()
    if f.suffix=='.wav':
        with wave.open(str(f),'wb') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes(w)
    else: subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-c:a','libmp3lame','-b:a','64k',str(f)],input=w,check=True)

def person(d,lines,L,check):
    """Returns the person's notes and {line number: (careful, everyday)}, or None if there is something to put right first."""
    N=notes(d/'notes.txt'); say=lambda t:print(f'  {t}')
    print(f'\n{d.name}')
    if not N['agreed']: say('Left out: notes.txt has no line saying “agreed yes”.'); return
    fs=sorted((f for f in d.iterdir() if f.suffix.lower() in AUDIO),key=lambda f:[int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)',f.stem)])
    if not fs: say('No recording here.'); return
    h=SR//100; X=[]; b=[]; at=0; todo=[i for i in range(1,len(lines)+1) if i not in N['missing']]; want=2*len(todo)
    for f in fs: # each file has its own background, so its silences are measured by themselves
        x=read(f); x=np.pad(x,(0,-len(x)%h+300*h)); b+=[[s+at,e+at] for s,e in bursts(x[:-300*h])]; X.append(x); at+=len(x)//h
    x=np.concatenate(X)
    if (N['drop'] or N['join']) and not N['gap']: say('notes.txt drops or joins pieces, so it also needs the gap line that was printed when you listened.'); return
    gap=N['gap'] or best_gap(b,want); p=pieces(b,gap); joined={}
    for j in N['join']:
        if j[-1]>len(p): say(f'There is no piece {j[-1]} to join.'); return
        joined[j[0]]=j[-1]
    skip={k for a,z in joined.items() for k in range(a+1,z+1)}|N['drop']
    q=[(i,[s,p[joined.get(i,i)-1][1]]) for i,(s,e) in enumerate(p,1) if i not in skip]
    out=check/d.name
    for f in out.glob('*.wav'): f.unlink()
    if len(q)!=want:
        for i,(s,e) in q: write(out/f'piece-{i:02}.wav',tidy(x,s,e))
        say(f'{len(q)} readings found, but {len(todo)} lines read twice makes {want}. Listen to the pieces in {out}, then use drop, join or missing in notes.txt. Add this line too, so the numbers stay the same:  gap {gap:.2f}')
        for i,(s,e) in q: say(f'  piece {i:02}: {s/100:7.2f} to {e/100:7.2f} s')
        return
    got={}
    for k,i in enumerate(todo):
        got[i]=[tidy(x,*q[2*k+j][1]) for j in(0,1)]
        for y,n in zip(got[i],('careful','friend')): write(out/f'{i:02}-{n}.wav',y)
    done=(N['ok']|set(N['said']))-N['no']; left=[i for i in todo if i not in done|N['no']]
    odd=[i for i in todo if len(got[i][1])>1.6*len(got[i][0])]
    say(f'{len(todo)} lines read twice, cut at silences of {gap:.2f} s. {len(done&set(todo))} ready for the game.')
    if odd: say(f'The everyday reading is much longer than the careful one in {", ".join(map(str,odd))}. Check that nothing has slipped out of step.')
    if left:
        say(f'Listen to these in {out}, then mark each one ok, said or no in notes.txt:')
        for i in left: say(f'  {i:2} careful {L[lines[i-1]][0]}   everyday {lines[i-1]} ({L[lines[i-1]][1]})')
    return N,{i:got[i] for i in todo if i in done}

def main():
    src=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'recordings'; dest=ROOT/'game/voices'; table=ROOT/'data/voices.js'
    if ROOT in src.parents and subprocess.run(['git','-C',str(ROOT),'check-ignore','-q',str(src/'x.m4a')]).returncode: raise SystemExit('Keep recordings outside the game’s folder, or in recordings/, which is never made public.')
    if not src.is_dir(): raise SystemExit(f'No folder {src}. Make it, with one folder inside it for each person.')
    js=table.read_text('utf8'); lines=re.search(r'lines:`([^`]*)`',js)[1].strip().split('\n')
    L={c[2]:(c[0],c[3]) for c in (l.split('|') for l in (ROOT/'data/fast.js').read_text('utf8').split('\n')) if len(c)==9}
    if [k for k in lines if k not in L]: raise SystemExit('data/voices.js names a line that is not in data/fast.js')
    rows=[]; names={}; made=[]; stop=False
    for d in sorted(d for d in src.iterdir() if d.is_dir() and d.name[0] not in '_.'):
        r=person(d,lines,L,src/'_check')
        if not r or not r[1]: stop=stop or r is None; continue
        N,got=r; p=len(made)+1; made.append(d.name); at=0; out=[]; z=np.zeros(int(REST*SR))
        if N['name']: names[p]=N['name']
        for i,ys in got.items():
            t=[]
            for y in ys: t.append([round(at/SR,3),round((at+len(y))/SR,3)]); out+=[y,z]; at+=len(y)+len(z)
            row=dict(k=lines[i-1],p=p,c=t[0],e=t[1])
            if i in N['said']: row.update(zip(('fth','from','gap','note'),N['said'][i]))
            rows.append(row)
        x=np.concatenate(out); write(dest/f'v{p}.mp3',x); y=x+street(len(x),p)*10**((LEVEL-9)/20); write(dest/f'v{p}n.mp3',y*min(1,10**(PEAK/20)/abs(y).max()))
        print(f'  Person {p} in the game: {len(got)} lines, {at/SR:.0f} s, {sum((dest/f"v{p}{n}.mp3").stat().st_size for n in ("","n"))//1024} KB')
    for f in dest.glob('v*.mp3') if dest.exists() else []:
        if int(re.search(r'\d+',f.name)[0])>len(made): f.unlink()
    if made: (dest/'names.json').write_text(json.dumps(names,ensure_ascii=False),'utf8')
    elif (dest/'names.json').exists(): (dest/'names.json').unlink()
    new='clips:['+(',\n'.join(['']+[json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows])[2:] if rows else '')+']};'
    a=js.index('\nclips:[')+1; table.write_text(js[:a]+new+'\n','utf8')
    print(f'\n{len(rows)} lines from {len(made)} {"person" if len(made)==1 else "people"} written to data/voices.js. Now run ./build.sh.'+(f' Files to publish with the game: {2*len(made)+1}.' if made else '')+(' Somebody was left out: see above.' if stop else ''))
if __name__=='__main__': main()
