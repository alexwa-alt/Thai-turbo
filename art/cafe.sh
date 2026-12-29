#!/bin/bash
# Paints the café: the shop before and after, its five people and the things in it. Then window frames, picture sizes and the bundle.
# After changing what stands where (CAFE_ROOM in game/cafe.js), run it with "thumbs" to retake the small pictures too.
cd "$(dirname "$0")"
K="wan leng suda nuan mug $(grep -oE '^ [a-z]+:\(\)=>' paint10.js|sed -E 's/^ ([a-z]+).*/k_\1/'|grep -vE '^k_(wan|leng|suda|nuan|mug)$')"
WIN=newcafe ./rooms.sh newcafe-day newcafe-night cafeopen-day cafeopen-night $K
if [ "$1" = thumbs ];then node cafe.js && python3 thumbs.py newcafe cafeopen;fi
