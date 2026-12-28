#!/bin/bash
# take.sh branch: brings in the files a helper's branch changed (never the built ones), rebuilds, and adds its tests to the list.
cd "$(dirname "$0")/.."; b=w/$1; m=$(git merge-base main $b)
for f in $(git diff --name-only $m $b | grep -vE '^game/(app|more)\.js$|^game/style\.css$|^tests/(lib|lines|gl|rom|content)\.js$'); do if git diff --quiet $m main -- $f 2>/dev/null; then git checkout $b -- $f; echo "  $f"; else git show $b:$f > /tmp/theirs; git show $m:$f > /tmp/base 2>/dev/null||:>/tmp/base; git merge-file $f /tmp/base /tmp/theirs && echo "  $f (combined)" || echo "  CLASH $f"; fi; done
git diff --name-only $m $b | grep -E '^tests/(lib|lines|gl|rom|content)\.js$' | sed 's/^/  NOT TAKEN /'
sed -i 's/yùud/yùd/g' data/*.js game/trip.js game/common.js; ./build.sh; node tests/content.js | grep BAD; node tests/gl.js | sed -n '1,/^MULTI/p' | head; node tests/rom.js | grep -v "two spellings"
