#!/bin/bash
# Win rates for many builds and seeds, 4 at a time.
#   bash tests/tune.sh '{"NJP":{"tC":6}}' 12 "1 2 3" shinobi:njto shinobi:none
cd "$(dirname "$0")" || exit 1
export K=$1 RUNS=$2; SE=$3; shift 3
for p in "$@"; do for s in $SE; do echo "$p $s"; done; done | xargs -P 4 -L1 sh -c 'echo "${1%%:*} $(SEED=$2 BALL=${1%%:*} node sword_test.js adv ${1#*:})"' _ | sort
