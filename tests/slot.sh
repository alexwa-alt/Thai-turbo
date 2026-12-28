#!/bin/bash
# slot.sh command...: waits for one of four places, then runs the command. Keeps several people's tests from overloading one machine (that shows up as false time-outs).
for((;;));do for i in 1 2 3 4;do exec 9>"/tmp/naadee-${LANE:-slot}-$i";flock -n 9&&{ "$@" 9>&-;exit $?;};done;sleep .5;done
