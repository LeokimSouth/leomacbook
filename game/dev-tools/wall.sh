# wall.sh ENG BUD N RANK : lord day of each leg and dad, sensible gear choice, ENG opened secret pieces
cd /tmp/v40;PF='[1,2,2,3,3]';ps=
for c in "0,2,4,2,0" "2,2,6,5,1" "4,2,8,8,2" "5,3,8,10,3";do IFS=, read a d nj rl rd <<<"$c"
SM=1 ENG=$1 FAC=1 WKS=1 EVO=1 C="[[$a,$d,$nj,$3,$rl,$rd,0.8,$((rd*3+2)),$PF,0.5,3,null,null,1,${4:-0},1,$2]]" timeout -k 1 ${TO:-55} node simev.js 2>/dev/null | grep '^\[' | sed "s/^/E$1 /" | cut -c1-230 & ps="$ps $!";done;wait $ps
