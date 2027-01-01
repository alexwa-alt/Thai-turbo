# Saves the fisherman as one small picture. Run after rower.js
from PIL import Image;import os
A=os.path.dirname(os.path.abspath(__file__));o=A+'/../game/art/v-rower.webp'
Image.open(A+'/work/live/rower.png').convert('RGBA').save(o,quality=84,method=6);print(os.path.getsize(o),'bytes')
