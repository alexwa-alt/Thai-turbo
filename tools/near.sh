#!/bin/bash
# near.sh [commit]: the quick check while working. Runs only the tests that a change since that commit (or since main) touches, on the files as they are now.
cd "$(dirname "$0")/..";l=$(node tools/near.js "$@")||exit 1;[ -z "$l" ]&&exit 0;ONLY="$l" OUT=/tmp/naadee-near.txt exec tests/run.sh
