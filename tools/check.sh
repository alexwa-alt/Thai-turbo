#!/bin/bash
# check.sh [names]: runs the tests on the last commit in a separate copy (../../wt/check), or only the named ones.
cd "$(dirname "$0")/.."; c=$(git rev-parse HEAD); w=/home/user/wt/check; [ -d $w ]||git worktree add -q --detach $w; git -C $w checkout -q --detach $c && echo "testing $(git log --oneline -1)" && LANE=main OUT=/tmp/naadee-$(git rev-parse --short HEAD).txt $w/tests/run.sh "$@" | grep -v "^ok"
o=/tmp/naadee-$(git rev-parse --short HEAD).txt; echo "FINISHED: $(grep -c ^ok $o) passed, $(grep -c ^FAIL.*node $o) failed"
