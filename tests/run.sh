#!/bin/bash
# Runs the automatic play-throughs, four at a time.   ./run.sh  runs everything (several minutes).   ./run.sh story shop  runs only tests whose line matches.
# One line per test. Ends with the number that failed. A failed test is tried once more alone, in case the machine was just busy.
cd "$(dirname "$0")";export OUT="${OUT:-/tmp/naadee-tests.txt}"
# Words the older tests print when something is wrong. They only print it, so it is looked for here.
export TROUBLE='NO ?HUNT|LOOP|STUCK|HIDDEN|NOSPOT|NOTHOME|MEET LEFT|COVERED|TAGHIT|TAUGHT TWICE|ONE OPTION|NOTBOUGHT|PRICE\?|BADBACK|BADUP|[a-z] BAD [a-z]|BAD \[ *[^] ]|NOGLOSS|(^|[^A-Za-z])(ORDER|OVER|OFF|HIT|WIDE|GAP|ERR|LEFT|TAGS)( |$|:)|(wide|WIDE) true|broken( imgs)? \[ *[^] ]|"cov":\[[^]]'
one(){ o=$(timeout 900 ./slot.sh $1 2>&1);c=$?;b=$(echo "$o"|grep -E "^ *FAIL|^BAD|$TROUBLE"|cut -c1-160|head -3);e=$(echo "$o"|grep ERRORS|grep -v 'ERRORS \[\]');[ $c = 0 ]&&[ -z "$b$e" ]&&echo "ok    $1"||{ [ -z "$2" ]&&{ one "$1" again;return;};echo "FAIL  $1 (exit $c) $b $e"|cut -c1-400;}; };export -f one
{ for t in 'r_play.js shortest' 'r_play.js skipping' 'r_play.js swapping' 'r_play.js odd' 'r_core.js 1' 'r_core.js 2' 'party.js d' 'party.js m' 'shoptest4.js 0' 'shoptest4.js 1' 'shoptest4.js 2' 'shoptest4.js 3' ladder.js playr.js play2.js live.js playh.js win.js house.js house2.js fo.js mk.js pan.js party2.js link.js enough.js nav.js home.js ways.js short.js ask.js role.js play.js;do echo "node -r ./hier.js $t";done
 for t in story taps quiz old phone2;do echo "node -r ./start.js $t.js";done
 for t in keep content gl rom shegl hello save own navtest hub rooms keep2 pace flaky pt tr tr2 framework check core walk sentences commonwords fast tones who small signs reader count family tell mission goal letters2 reviewed trip upcountry r_second r_fuzz r_look r_content r_talk r_extra1 r_extra2 r_tools tutor friends words2 together formal $(cat new.txt 2>/dev/null);do echo "node $t.js";done;echo "node trip.js m"; } | { [ $# = 0 ]&&cat||grep -E "$(IFS='|';echo "$*")"; } | xargs -P 4 -d '\n' -I{} bash -c 'one "$1"' _ {} | tee "$OUT"
n=$(grep -c ^FAIL "$OUT");echo "$n failed, $(grep -c ^ok "$OUT") passed";[ "$n" = 0 ]
