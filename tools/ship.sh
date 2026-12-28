#!/bin/bash
# ship.sh "message": commits everything as one change, once built. Then check.sh tests that exact commit in a separate copy, so work can go on here.
cd "$(dirname "$0")/.."; ./build.sh && git add -A && git commit -qm "$1$(cat .gitmessage)" && git log --oneline -1
