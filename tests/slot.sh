#!/bin/bash
# slot.sh command...: waits for one of eight places (or SLOTS of them), then runs the command. Keeps several people's tests from overloading one machine (that shows up as false time-outs).
for((;;));do for i in $(seq ${SLOTS:-8});do exec 9>"/tmp/naadee-${LANE:-slot}-$i";flock -n 9&&{ "$@" 9>&-;exit $?;};done;sleep .5;done
