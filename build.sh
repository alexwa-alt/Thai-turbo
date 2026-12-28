#!/bin/bash
# Joins the pieces in src/ into game/app.js. Run after changing anything in src/.
cd "$(dirname "$0")" && cat src/*.js > game/app.js && node --check game/app.js && echo "built $(wc -c < game/app.js) bytes"
