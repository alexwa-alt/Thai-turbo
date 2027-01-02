#!/usr/bin/env python3
"""Puts most of Little buffalo's cut-outs on one sheet, so the game holds fewer files (an artifact holds 512 at most).
Run after changing anything in trials/storybook/art:  python3 tools/story-sheets.py   (needs Pillow)
Writes game/art/books/1a2/sheet.webp, and seeds.js there with where each picture is on it. The backgrounds, the cover and the
pictures the warm-up and the speakers' faces show on their own stay as separate files."""
from PIL import Image
import os,json,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
SRC,OUT='trials/storybook/art','game/art/books/1a2'
ALONE={'calf','calf-call','mum-happy','duck','frog','dog','hen'}   # data/tales.js: cast and warm
names=[n for n in (os.path.basename(f)[:-5] for f in sorted(glob.glob(SRC+'/*.webp'))) if not n.startswith('plate-') and n not in ALONE|{'cover'}]
ims={n:Image.open(f'{SRC}/{n}.webp').convert('RGBA') for n in names}
# in rows, tallest first, each at an even position and 8 apart so that no picture's colour runs into the next
W,x,y,row,at=3072,0,0,0,{}
for n in sorted(names,key=lambda n:(-ims[n].height,n)):
    w,h=ims[n].size
    if x+w>W: x,y,row=0,y+row+row%2+8,0
    at[n]=[x,y,w,h];x+=w+w%2+8;row=max(row,h)
sheet=Image.new('RGBA',(W,y+row),(0,0,0,0))
for n,(x,y,w,h) in at.items(): sheet.paste(ims[n],(x,y))
sheet.save(OUT+'/sheet.webp',quality=95,method=6)
open(OUT+'/seeds.js','w').write(open(SRC+'/seeds.js').read().rstrip('\n')+'\nconst CUTS='+json.dumps(dict(sorted(at.items())),separators=(',',':'))+';\n')
for n in names:
    if os.path.exists(f'{OUT}/{n}.webp'): os.remove(f'{OUT}/{n}.webp')
print(len(names),'pictures on a sheet',sheet.size,os.path.getsize(OUT+'/sheet.webp'),'bytes')
