# far sea: score / goal for legs in $1 ("1 3 5 7"), n runs $2, rank $3, tree budget $4
cd /tmp/v40;PF='[1,2,2,3,3]';ps=;for D in $1;do (DEEP=$D FAC=1 WKS=1 EVO=1 C="[[5,3,8,$2,10,3,0.8,11,$PF,0.5,3,null,null,1,${3:-0},1,${4:-0}]]" timeout -k 1 170 node simev.js 2>&1 | cut -c1-220 | sed "s/^/leg $D /")& ps="$ps $!";done;for x in $ps;do wait $x;done
