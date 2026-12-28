#!/bin/bash
# Runs the automatic play-throughs, four at a time.   ./run.sh  runs everything (several minutes).   ./run.sh story shop  runs only tests whose line matches.
# One line per test. Ends with the number that failed. A failed test is tried once more alone, in case the machine was just busy.
cd "$(dirname "$0")"
one(){ o=$(timeout 400 ./slot.sh $1 2>&1);c=$?;b=$(echo "$o"|grep -E '^ *FAIL|^BAD'|head -3);e=$(echo "$o"|grep ERRORS|grep -v 'ERRORS \[\]');[ $c = 0 ]&&[ -z "$b$e" ]&&echo "ok    $1"||{ [ -z "$2" ]&&{ one "$1" again;return;};echo "FAIL  $1 (exit $c) $b $e"|cut -c1-400;}; };export -f one
{ for t in 'r_play.js shortest' 'r_play.js skipping' 'r_play.js swapping' 'r_play.js odd' 'r_core.js 1' 'r_core.js 2' 'party.js d' 'party.js m' 'shoptest4.js 0' 'shoptest4.js 1' 'shoptest4.js 2' 'shoptest4.js 3' ladder.js playr.js play2.js live.js playh.js win.js house.js house2.js fo.js mk.js pan.js party2.js link.js enough.js nav.js home.js ways.js short.js ask.js role.js play.js;do echo "node -r ./hier.js $t";done
 for t in story taps quiz old phone2;do echo "node -r ./start.js $t.js";done
 for t in keep content gl rom shegl hello save own navtest hub rooms keep2 pace flaky pt tr tr2 framework check core walk sentences commonwords fast tones who small signs reader count family tell mission goal letters2 reviewed trip upcountry r_fuzz r_look r_content r_talk r_extra1 r_extra2 $(cat new.txt 2>/dev/null);do echo "node $t.js";done; } | { [ $# = 0 ]&&cat||grep -E "$(IFS='|';echo "$*")"; } | xargs -P 4 -d '\n' -I{} bash -c 'one "$1"' _ {} | tee "${OUT:-/tmp/naadee-tests.txt}"
echo "$(grep -c ^FAIL "${OUT:-/tmp/naadee-tests.txt}") failed, $(grep -c ^ok "${OUT:-/tmp/naadee-tests.txt}") passed"
