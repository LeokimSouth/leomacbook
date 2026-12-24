cd /home/user/leomacbook/game/nyang-fishing && python3 -c "
s=open('index.html',encoding='utf-8').read();a='\nfunction boot(){'
assert s.count(a)==1
open('tt.html','w',encoding='utf-8').write(s.replace(a,'\nwindow.__T={g:()=>G,ph:()=>phase,x:c=>eval(c)};function boot(){'))"
curl -s -o /dev/null localhost:8765/ || (setsid nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
sleep 1
