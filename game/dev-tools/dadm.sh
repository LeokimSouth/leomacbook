# dadm.sh ENG RANK N : dad only, three batches in parallel
cd /tmp/v40;PF='[1,2,2,3,3]';ps=
for i in 1 2 3;do SM=1 ENG=$1 FAC=1 WKS=1 EVO=1 C="[[5,3,8,$3,10,3,0.8,11,$PF,0.5,3,null,null,1,$2,1,0]]" timeout -k 1 110 node simev.js 2>/dev/null | grep '^\[' | cut -c1-230 & ps="$ps $!";done;wait $ps
