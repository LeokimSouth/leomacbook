# bal.sh FAC(1 or empty) rank budget n : lord days of each leg and dad
cd /tmp/v40;PF='[1,2,2,3,3]';ps=
for c in "0,2,4,$4,2,0" "2,2,6,$4,5,1" "4,2,8,$4,8,2" "5,3,8,$4,10,3";do IFS=, read a d nj n rl rd <<<"$c"
FAC=$1 WKS=1 EVO=1 C="[[$a,$d,$nj,$n,$rl,$rd,0.8,$((rd*3+2)),$PF,0.5,3,null,null,1,$2,1,$3]]" timeout -k 1 110 node simev.js 2>&1 | cut -c1-240 & ps="$ps $!";done;wait $ps
