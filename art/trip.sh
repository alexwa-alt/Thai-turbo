#!/bin/bash
# Repaints the road trip: three places, the area screen, their things, people and moving parts. Nothing else is touched. Then: node thumbs.js vans roadside guest && python3 thumbs.py vans roadside guest, and node hubthumbs.js upcountry
cd "$(dirname "$0")" && node render.js $(python3 -c "import re;print(re.search(r\"PACK=set\('(.*?)'\",open('bundle.py').read()).group(1))") && node trip.js && python3 trip.py
