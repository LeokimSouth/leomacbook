# 목소리/효과음 mp3를 한 파일로 묶고, 위치표를 index.html의 APACK에 넣어요
import glob,os,re,json
H=os.path.dirname(os.path.abspath(__file__));O=os.path.join(H,'..','nyang-fishing')
T={}
def pack(out,files):
    b=b'';t={}
    for k,f in files:
        d=open(f,'rb').read();t[k]=[len(b),len(d)];b+=d
    open(f'{O}/audio/{out}.mp3','wb').write(b);T[out]=t
# v1.14부터 목소리는 게임이 직접 웅얼거리는 소리로 만들어서 mp3를 쓰지 않아요 (voice 폴더는 보관용)
if 0:
  for l in('ko','en'):pack(l,[(os.path.basename(f)[:-7],f) for f in sorted(glob.glob(f'{H}/voice/*_{l}.mp3'))])
pack('sfx',[(os.path.basename(f)[:-4],f) for f in sorted(glob.glob(f'{H}/sfx/*.mp3'))])
p=f'{O}/index.html';s=open(p,encoding='utf-8').read()
s,n=re.subn(r'const APACK=\{.*?\};',lambda m:'const APACK='+json.dumps(T,separators=(',',':'))+';',s,count=1);assert n==1
open(p,'w',encoding='utf-8').write(s)
