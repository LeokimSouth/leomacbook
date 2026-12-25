cd /tmp/v40; for a in "$@"; do set -- ${a/,/ }; (C="$(python3 str.py $1 $2)" timeout 580 node simtr.js > str_$1_$2.txt 2>&1)& done; wait
for a in str_*.txt; do echo $a; python3 -c "
import sys,json
for l in open('$a'):
  try: r=json.loads(l);print('  ',r[0],'r%d d%d g%d'%(r[3]+1,r[4],r[5]),'tgt',r[6],r[7],'med',r[10],r[-1])
  except Exception: print('  ',l[:200].strip())"; done
