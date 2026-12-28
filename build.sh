#!/bin/bash
# Joins the pieces into the files the game loads. Run after changing anything in src/, css/ or data/.
#   src/*.js  -> game/app.js      the game's behaviour
#   css/*.css -> game/style.css   the look
#   data/*.js -> game/more.js     content for the extra activities, fetched after the home screen is up
cd "$(dirname "$0")"; export LC_ALL=C
cat src/*.js > game/app.js && cat css/*.css > game/style.css && { echo '// Content for the extra activities. MADE BY build.sh from data/: change it there.'; echo 'var MORE={};'; cat data/*.js; } > game/more.js && node --check game/app.js && node --check game/more.js && echo "app.js $(wc -c < game/app.js), style.css $(wc -c < game/style.css), more.js $(wc -c < game/more.js) bytes"
