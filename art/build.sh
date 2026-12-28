#!/bin/bash
# Repaints the pictures and puts their sizes into the game's scene.js
cd "$(dirname "$0")" && node render.js && python3 webp.py && python3 - <<'P'
import json
s=json.load(open('work/out/spr.json'))
open('../game/scene.js','w').write(open('scene.tpl.js').read().replace('__PIC__',json.dumps(s,separators=(',',':'))))
P
