#!/bin/bash
# Joins the pieces into the files the game loads. Run after changing anything in src/, css/ or data/.
#   src/*.js  -> game/app.js      the game's behaviour
#   css/*.css -> game/style.css   the look
#   data/*.js -> game/more.js     content for the extra activities, fetched after the home screen is up
#   data/welcome.js goes in app.js instead: it is the first thing a new player needs
cd "$(dirname "$0")"; export LC_ALL=C
# A piece that doesn't end its last line gets that added, or a closing comment would swallow the start of the next piece. Nothing in game/ changes unless the result can run.
join(){ local f;for f in "$@";do cat "$f";[ -z "$(tail -c1 "$f")" ]||echo;done;}
t=$(mktemp -d)||exit 1;trap 'rm -rf "$t"' EXIT
join data/welcome.js src/*.js > "$t/app.js" && join css/*.css > "$t/style.css" && { echo '// Content for the extra activities. MADE BY build.sh from data/: change it there.'; echo 'var MORE={};'; join $(ls data/*.js | grep -v '^data/welcome\.js$'); } > "$t/more.js" && node --check "$t/app.js" && node --check "$t/more.js" && for f in app.js style.css more.js;do cat "$t/$f" > "game/$f"||exit 1;done && echo "app.js $(wc -c < game/app.js), style.css $(wc -c < game/style.css), more.js $(wc -c < game/more.js) bytes"
