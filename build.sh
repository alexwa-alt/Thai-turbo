#!/bin/bash
# Joins the pieces into the files the game loads. Run after changing anything in src/, css/ or data/.
#   src/*.js  -> game/app.js      the game's behaviour
#   css/*.css -> game/style.css   the look. Text sizes, here and in game/skin.css, are made to follow the Text size setting (tools/text-size.js)
#   data/*.js -> game/more.js     content for the extra activities, fetched after the home screen is up
#   scenes/   -> game/areas.js    the four area pictures and what draws them (scenes/meta.json comes from art/areas/togame.py)
#   src/reward/ -> game/reward.js  the show for a new thing at home, fetched the first time it is wanted
#   art/thumbs/ -> game/art/th-*.js (and t-*.webp)  the small pictures of places, most packed a few to a file (tools/thumb-packs.js)
#   src/tales/  -> game/art/books/<id>/player.js and art.js: a story with a player of its own, fetched when it is opened
#   data/welcome.js goes in app.js instead: it is the first thing a new player needs
#
#   ./build.sh app   also makes the version for the App Store and Google Play in build/app/, which git leaves out. It is the same game with
#                    APP_VERSION (src/01a-services.js) turned on, without the lesson recording, and drawn right up to the edges of the screen.
#                    The privacy policy to put on a website goes in build/privacy-policy.html. Your details come from store/details.json, if it's there.
cd "$(dirname "$0")"; export LC_ALL=C
# A piece that doesn't end its last line gets that added, or a closing comment would swallow the start of the next piece. Nothing in game/ changes unless the result can run.
join(){ local f;for f in "$@";do cat "$f";[ -z "$(tail -c1 "$f")" ]||echo;done;}
# The version in the Menu. Its code comes from everything the game loads (pictures aside), and the date only moves when the code does, so building twice changes nothing.
stamp(){ local h d;h=$( { cat "$t"/{app.js,style.css,more.js,areas.js,reward.js,player.js,art.js}; cat $(ls game/*.js game/*.css game/index.html | grep -vE '^game/((app|more|areas|reward)\.js|style\.css)$'); } | cksum | cut -d' ' -f1);h=$(printf '%04x' $((h%65536)));d=$(grep -o "const BUILT='[0-9-]* · $h'" game/app.js 2>/dev/null|cut -d"'" -f2|cut -c1-10);[ -n "$d" ]||d=$(TZ=Asia/Bangkok date +%F);sed "s/^const BUILT='';/const BUILT='$d · $h';/" "$t/app.js" > "$t/stamped" && mv "$t/stamped" "$t/app.js" && grep -q "^const BUILT='$d · $h';" "$t/app.js"; }
node tools/thumb-packs.js || exit 1 # first, because it writes a piece of app.js
t=$(mktemp -d)||exit 1;trap 'rm -rf "$t"' EXIT
{ echo '// Mekhala and Ramasun (2B2). MADE BY build.sh from src/tales/2b2/: change it there.'; join src/tales/2b2/{head,boxes,extras,stage,popup,book}.js; echo '};'; } > "$t/player.js" && { echo '// The pictures of Mekhala and Ramasun. MADE BY build.sh from trials/storybook/2B2/ (cut.py and cut_book.py write them there).'; echo 'self.ART_2B2=(()=>{'; join trials/storybook/2B2/{pieces,art}.js; echo 'return {ART,PIECES,SHEET_W}})();'; } > "$t/art.js" && node --check "$t/player.js" && node --check "$t/art.js" && { echo '// The show for a new thing at home. MADE BY build.sh from src/reward/: change it there.'; join src/reward/*.js; } > "$t/reward.js" && node --check "$t/reward.js" && join data/welcome.js src/*.js > "$t/app.js" && join css/*.css > "$t/style.css" && { [ ! -f tools/text-size.js ]||node tools/text-size.js "$t/style.css" $(ls game/skin.css 2>/dev/null); } && { echo '// Content for the extra activities. MADE BY build.sh from data/: change it there.'; echo 'var MORE={};'; join $(ls data/*.js | grep -v '^data/welcome\.js$'); } > "$t/more.js" && { echo '// The four area pictures and what draws them. MADE BY build.sh from scenes/: change it there.'; echo 'self.STAGE=(()=>{'; join scenes/stage.js; echo 'return {Stage,LOOKS,AREAS:{'; for a in town house village upcountry;do echo "$a:(()=>{"; join scenes/$a.js; echo 'return AREA})(),'; done; echo '},META:'; join scenes/meta.json; echo '}})();'; } > "$t/areas.js" && node --check "$t/areas.js" && node --check "$t/app.js" && node --check "$t/more.js" && stamp && for f in app.js style.css more.js areas.js reward.js;do cat "$t/$f" > "game/$f"||exit 1;done && mkdir -p game/art/books/2b2 && cat "$t/player.js" > game/art/books/2b2/player.js && cat "$t/art.js" > game/art/books/2b2/art.js && echo "app.js $(wc -c < game/app.js), style.css $(wc -c < game/style.css), more.js $(wc -c < game/more.js) bytes"
[ $? = 0 ]||exit 1
[ -z "$1" ]&&[ ! -f tools/app-version.js ]||node tools/app-version.js "$@" # a copy of only the pieces can still be joined
