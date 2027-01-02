#!/usr/bin/env python3
"""Puts each story's cut-outs on two sheets, so the game holds fewer files (an artifact holds 512 at most).
Every story with a canvas player goes into the game this way: add it to STORIES below.
Run after changing any of a story's source pictures:  python3 tools/story-sheets.py && ./build.sh   (needs Pillow)
For each story it writes sheet.webp, sheet-cover.webp (the pictures the first page needs) and the pictures that stay on their own into
game/art/books/<id>/, and removes the loose copies of the rest. Where each picture is goes into the game's code (src/76b-tale-cuts.js),
not a file of its own, so the sheets can be asked for at the same time as everything else. src/76c-tale-sheets.js draws from them."""
from PIL import Image
import os,json,glob,shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
# src: the folder of source pictures (.webp). alone: shown on their own outside the canvas (cast faces and warm-up pictures in data/tales.js).
# first: names, or beginnings of names, of the pictures the opening page draws. The cover and backgrounds (plate-*) always stay on their own.
STORIES={'1A2':{'src':'trials/storybook/art','alone':{'calf','calf-call','mum-happy','duck','frog','dog','hen'},'first':('grass','palm')}}
def pack(ims,out,file,names,W):
    x,y,row,at=0,0,0,{}
    for n in sorted(names,key=lambda n:(-ims[n].height,n)):
        w,h=ims[n].size
        if x+w>W: x,y,row=0,y+row+row%2+8,0
        at[n]=[x,y,w,h];x+=w+w%2+8;row=max(row,h)
    sheet=Image.new('RGBA',(W,y+row),(0,0,0,0))
    for n,(x,y,w,h) in at.items(): sheet.paste(ims[n],(x,y))
    sheet.save(f'{out}/{file}.webp',quality=90,method=6)
    print(out,file,len(names),sheet.size,os.path.getsize(f'{out}/{file}.webp'),'bytes')
    return {n:[file,*v] for n,v in at.items()}
cuts={}
for story,c in STORIES.items():
    src,out=c['src'],'game/art/books/'+story.lower(); os.makedirs(out,exist_ok=True)
    all_=[os.path.basename(f)[:-5] for f in sorted(glob.glob(src+'/*.webp'))]
    alone=[n for n in all_ if n.startswith('plate-') or n=='cover' or n in c['alone']]
    ims={n:Image.open(f'{src}/{n}.webp').convert('RGBA') for n in all_ if n not in alone}
    first=[n for n in ims if n.startswith(c['first'])]
    at={**(pack(ims,out,'sheet-cover',first,max(2100,*(ims[n].width for n in first))) if first else {}),**pack(ims,out,'sheet',[n for n in ims if n not in first],max(3072,*(i.width for i in ims.values())))}
    cuts[story]=dict(sorted(at.items()))
    for f in [n+'.webp' for n in alone]+[os.path.basename(f) for f in glob.glob(src+'/*.js')]:
        if os.path.exists(f'{src}/{f}'): shutil.copyfile(f'{src}/{f}',f'{out}/{f}')
    for n in ims:
        if os.path.exists(f'{out}/{n}.webp'): os.remove(f'{out}/{n}.webp')
open('src/76b-tale-cuts.js','w').write("// MADE BY tools/story-sheets.py: change it there. Where each picture is on a story's sheet: sheet, x, y, width, height\n"
    +'const TL_CUTS='+json.dumps(cuts,separators=(',',':'))+';\n')
