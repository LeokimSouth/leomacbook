F='/home/user/leomacbook/game/nyang-fishing/index.html'
s=open(F,encoding='utf-8').read()
a="setTimeout(()=>guide40(()=>{closeModal();hint40()}),900)}else hint40()"
assert s.count(a)==1,s.count(a)
s=s.replace(a,"(function w(){if($('cine71')||modalOn())return void setTimeout(w,250);guide40(()=>{closeModal();hint40()})}).call(null)}else hint40()".replace("(function w","setTimeout(function w").replace("}).call(null)","},900)"))
open(F,'w',encoding='utf-8').write(s)
