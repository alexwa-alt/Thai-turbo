#!/bin/bash
# Runs the automatic play-throughs. ./run.sh lists the groups; ./run.sh 1 runs group 1. Each group takes one to two minutes.
cd "$(dirname "$0")"
r(){ o=$(timeout 110 "$@" 2>&1);c=$?;b=$(echo "$o"|grep -E '^ *FAIL|^BAD'|head -3);e=$(echo "$o"|grep ERRORS|grep -v 'ERRORS \[\]');[ $c = 0 ]&&[ -z "$b$e" ]&&echo "ok    ${*: -2}"||{ echo "FAIL  ${*: -2} (exit $c) $b $e"|cut -c1-300;}; }
h(){ for t;do r node -r ./hier.js $t.js;done;}; s(){ for t;do r node -r ./start.js $t.js;done;}; n(){ for t;do r node $t.js;done;}
case $1 in
1) s story taps quiz old phone2 & h ways short ask role play & n keep content gl rom shegl hello save own & h playr link enough nav home & wait;;
2) h play2 live playh & h win house house2 fo mk & n navtest hub rooms keep2 pace & h pan party2 & wait;;
3) (r node -r ./hier.js shoptest4.js 0;r node -r ./hier.js shoptest4.js 1) & (r node -r ./hier.js shoptest4.js 2;r node -r ./hier.js shoptest4.js 3) & h ladder & wait;;
4) (r node -r ./hier.js party.js d) & (r node -r ./hier.js party.js m) & (n flaky;n pt tr tr2) & wait;;
*) echo "Groups: 1 2 3 4";;
esac
