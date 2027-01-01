# early.sh: first spot day by day, per difficulty (gear: 0, 2, 4 pieces)
cd /tmp/v40; for c in "1 0 0" "2 0 300" "3 5 600" "4 9 600"; do set -- $c; ps=
for d in "0,0" "1,2" "2,4"; do IFS=, read D NJ <<<"$d"
XPT=1 SM=1 ENG=$([ $NJ = 0 ] && echo 0 || echo $2) FAC=1 WKS=1 EVO=1 C="[[0,$D,$NJ,20,0,0,0.8,0,[1,2,2,3,3],0.5,0,null,null,1,$1,1,$3]]" timeout -k 1 150 node simev.js 2>/dev/null | grep '^\[' | python3 -c "
import sys,json
for l in sys.stdin:
  a=json.loads(l);print('rank $1 day',a[4],'goal',a[6],a[7],'q25 x%.2f med x%.2f'%(a[9]/a[6],a[10]/a[6]))" & ps="$ps $!"; done; wait $ps; done
