#!/bin/bash
# Paints the family home: the room, the family, the dog and the things in it. Then window frames, picture sizes and the bundle. "thumbs" retakes the small pictures of the place too.
cd "$(dirname "$0")"
K="ohn pohw yaaip jum faen faen_m faen_f $(sed -n '/^const N11/,/^\/\* -/p' paint11.js|grep -oE '^ [a-z]+:\(\)=>'|sed -E 's/^ ([a-z]+).*/y_\1/')"
WIN=family ./rooms.sh family-day family-night $K && python3 scene.py && python3 bundle.py
if [ "$1" = thumbs ];then node cafe.js family && python3 thumbs.py family;fi
