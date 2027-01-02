#!/usr/bin/env python3
"""Puts most of Little buffalo's cut-outs on two sheets, so the game holds fewer files (an artifact holds 512 at most).
Run after changing anything in trials/storybook/art:  python3 tools/story-sheets.py   (needs Pillow)
Writes game/art/books/1a2/sheet.webp and sheet-cover.webp, and src/76b-tale-cuts.js with where each picture is on it (run ./build.sh after).
Where each one is goes into the game's code, not a file of its own, so the sheet can be asked for at the same time as the rest. The backgrounds, the cover and the
pictures the warm-up and the speakers' faces show on their own stay as separate files."""
from PIL import Image
import os,json,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
SRC,OUT='trials/storybook/art','game/art/books/1a2'
ALONE={'calf','calf-call','mum-happy','duck','frog','dog','hen'}   # data/tales.js: cast and warm
names=[n for n in (os.path.basename(f)[:-5] for f in sorted(glob.glob(SRC+'/*.webp'))) if not n.startswith('plate-') and n not in ALONE|{'cover'}]
ims={n:Image.open(f'{SRC}/{n}.webp').convert('RGBA') for n in names}
# Two sheets: the cover's own pictures on a small one, so the book doesn't wait for the big one to be unpacked before it opens
def pack(file,names,W):
    x,y,row,at=0,0,0,{}
    for n in sorted(names,key=lambda n:(-ims[n].height,n)):
        w,h=ims[n].size
        if x+w>W: x,y,row=0,y+row+row%2+8,0
        at[n]=[x,y,w,h];x+=w+w%2+8;row=max(row,h)
    sheet=Image.new('RGBA',(W,y+row),(0,0,0,0))
    for n,(x,y,w,h) in at.items(): sheet.paste(ims[n],(x,y))
    sheet.save(f'{OUT}/{file}.webp',quality=90,method=6)
    print(file,len(names),sheet.size,os.path.getsize(f'{OUT}/{file}.webp'),'bytes')
    return {n:[file,*v] for n,v in at.items()}
COVER=[n for n in names if n.startswith('grass') or n=='palm']
at={**pack('sheet-cover',COVER,2100),**pack('sheet',[n for n in names if n not in COVER],3072)}
open('src/76b-tale-cuts.js','w').write("// MADE BY tools/story-sheets.py: change it there. Where each picture is on a story's sheet: x, y, width, height\n"
    +'const TL_CUTS='+json.dumps({'1A2':dict(sorted(at.items()))},separators=(',',':'))+';\n')
for n in names:
    if os.path.exists(f'{OUT}/{n}.webp'): os.remove(f'{OUT}/{n}.webp')
