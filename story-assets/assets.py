"""The shared picture library.
  python3 story-assets/assets.py find W [word ...] [--sheet out.png]   what exists for a style family (W M P N T), with a contact sheet
  python3 story-assets/assets.py add SET NAME KIND REUSE TIME STORY "description" "tags" file.webp [file-line.webp]
  python3 story-assets/assets.py used ID STORY                         note a reuse
  python3 story-assets/assets.py check                                 every entry has its files and every file an entry"""
import sys,os,json,shutil
L=os.path.dirname(os.path.abspath(__file__));J=os.path.join(L,'catalogue.json');C=json.load(open(J))
save=lambda:json.dump(C,open(J,'w'),indent=1)
KINDS=('prop','animal','character','background');REUSE=('free','extra','sparing')
cmd,*a=sys.argv[1:] or ['help']
if cmd=='find':
    sheet=None
    if '--sheet' in a: i=a.index('--sheet');sheet=a[i+1];del a[i:i+2]
    fam,*words=a
    hit=[x for x in C['assets'] if C['sets'][x['set']]['family']==fam.upper() and all(w.lower() in (x['id']+' '+x['description']+' '+' '.join(x['tags'])+' '+x['kind']+' '+x['time']).lower() for w in words)]
    if not hit: sys.exit(f'Nothing for family {fam.upper()} matching {words}. Never borrow from another family.')
    for x in hit: print(f"{x['id']:38} {x['kind']:10} reuse={x['reuse']:7} {x['time']:6} used in {','.join(x['used_in'])}  {x['description']}")
    for s in sorted({x['set'] for x in hit}): print(f"\nSet {s}: {C['sets'][s]['look']}\n  compare with {C['sets'][s]['reference']}")
    if sheet:
        from PIL import Image,ImageDraw
        o=Image.new('RGB',(1600,320*((len(hit)+3)//4)),'#8a8f98')
        for i,x in enumerate(hit):
            im=Image.open(os.path.join(L,x['set'],x['files'][0])).convert('RGBA');im.thumbnail((390,290));p=((i%4)*400+5,(i//4)*320+5)
            o.paste(im,p,im);ImageDraw.Draw(o).text((p[0],p[1]+295),x['id'],fill='white')
        o.save(sheet);print('contact sheet:',sheet)
elif cmd=='add':
    s,name,kind,reuse,time,story,desc,tags,*files=a
    if s not in C['sets']: sys.exit(f'Unknown set {s}: add it to "sets" in catalogue.json first (family, look, closest_codes, reference, model, first_story).')
    if kind not in KINDS or reuse not in REUSE or not files: sys.exit(f'kind is one of {KINDS}; reuse is one of {REUSE}; give at least one file')
    if any(x['id']==f'{s}/{name}' for x in C['assets']): sys.exit('That id exists already')
    os.makedirs(os.path.join(L,s),exist_ok=True);out=[]
    for i,f in enumerate(files):
        n=name+('-line' if i else '')+os.path.splitext(f)[1];shutil.copy(f,os.path.join(L,s,n));out.append(n)
    C['assets'].append({'id':f'{s}/{name}','set':s,'kind':kind,'reuse':reuse,'time':time,'description':desc,'tags':tags.split(),'files':out,'used_in':[story]});save()
elif cmd=='used':
    x=next((x for x in C['assets'] if x['id']==a[0]),None) or sys.exit('No such id')
    if a[1] not in x['used_in']: x['used_in'].append(a[1]);save()
elif cmd=='check':
    want={os.path.join(x['set'],f) for x in C['assets'] for f in x['files']}
    have={os.path.join(s,f) for s in C['sets'] for f in os.listdir(os.path.join(L,s)) if not f.startswith('_')}
    bad=[f'missing file {f}' for f in want-have]+[f'uncatalogued file {f}' for f in have-want]+[f'missing reference {s["reference"]}' for s in C['sets'].values() if not os.path.exists(os.path.join(L,'..',s['reference']))]
    print('\n'.join(bad) or f"ok: {len(C['assets'])} assets in {len(C['sets'])} set(s)");sys.exit(bool(bad))
else: print(__doc__)
