#!/bin/bash
# Repaints only the pictures named, e.g. ./rooms.sh hbed-day hbed-night rom. Add WIN="hbed hlaundry" to cut their windows out again too.
cd "$(dirname "$0")"; (node render.js "$@" & if [ -n "$WIN" ]; then node windows.js "$WIN" && python3 windows.py; fi; wait) && python3 - "$@" <<'P'
from PIL import Image;import sys
for k in sys.argv[1:]:
    i=Image.open(f'work/out/{k}.png');i=i.convert('RGB' if '-' in k else 'RGBA');i.save(f'../game/art/{k}.webp',quality=84,method=6)
P
python3 scene.py
python3 bundle.py
