cd /tmp/v40; for g in "low royal pair" "shape run star" "trade free order"; do ps=;for s in $g;do SETK=$s SD=${1:-1} MS=${2:-30000} timeout 90 node setc.js & ps="$ps $!";done;wait $ps;done
