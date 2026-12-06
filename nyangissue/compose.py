# 냥이슈 Shorts composer: b-roll top, round cat PiP bottom-left, Shorts safe zones.
# usage (in Higgsfield sandbox, from the episode dir): python3 compose.py cfg.json out.mp4
import json, subprocess, os, sys
from PIL import Image, ImageDraw, ImageFont
W,H=1080,1920
BH=os.path.expanduser('~/.fonts/BlackHanSans.ttf'); NK=os.path.expanduser('~/.fonts/NotoSansKR.ttf')
def font(p,s,w=None):
    f=ImageFont.truetype(p,s)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f
cfg=json.load(open(sys.argv[1])); out=sys.argv[2]
os.makedirs('ov2',exist_ok=True)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
BX,BY,BW,BH_=0,420,1080,780   # b-roll box
PD=330; PX,PY=50,1250         # pip circle
base=Image.new('RGBA',(W,H),(18,22,44,255)); d=ImageDraw.Draw(base)
for y in range(H):
    k=y/H; d.line([(0,y),(W,y)],fill=(int(18+12*k),int(22+10*k),int(44+24*k),255))
base.save('ov2/base.png')
def wrap_fit(txt,fp,size,maxw,minsize=34,maxlines=3,w=800):
    # shrink font / re-wrap until every line fits inside maxw px
    d=ImageDraw.Draw(Image.new('RGB',(8,8)))
    for sz in range(size,minsize-1,-2):
        f=font(fp,sz,w); out=[]
        for para in txt.split('\n'):
            cur=''
            for word in para.split(' '):
                t=(cur+' '+word).strip()
                if d.textlength(t,font=f)<=maxw or not cur: cur=t
                else: out.append(cur); cur=word
            out.append(cur)
        if len(out)<=maxlines and all(d.textlength(l,font=f)<=maxw for l in out): return '\n'.join(out),f
    return '\n'.join(out),f
hd=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(hd)
d.rounded_rectangle([40,70,330,160],radius=22,fill=(255,70,70))
d.text((185,115),cfg.get('brand','썰냥이'),font=font(BH,62),fill='white',anchor='mm')
d.text((350,115),cfg.get('tag','이번 주 이슈'),font=font(BH,44),fill=(255,220,60),anchor='lm')
_tt,_tf=wrap_fit(cfg['title'],BH,84,980,minsize=56,maxlines=2)
d.multiline_text((W//2,290),_tt,font=_tf,fill='white',anchor='mm',align='center',spacing=10,stroke_width=6,stroke_fill=(0,0,0))
hd.save('ov2/header.png')
fr=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(fr)
d.rectangle([BX,BY-6,BX+BW,BY],fill=(255,70,70)); d.rectangle([BX,BY+BH_,BX+BW,BY+BH_+6],fill=(255,70,70))
d.text((W-30,BY+30),cfg.get('credit','영상: Pixabay'),font=font(NK,24,500),fill=(230,230,230),anchor='rm',stroke_width=3,stroke_fill=(0,0,0))
d.text((60,1890),cfg.get('source',''),font=font(NK,24,500),fill=(200,200,210),anchor='lm')
fr.save('ov2/frame.png')
m=Image.new('L',(PD,PD),0); ImageDraw.Draw(m).ellipse([0,0,PD-1,PD-1],fill=255); m.save('ov2/mask.png')
ring=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ring)
d.ellipse([PX-8,PY-8,PX+PD+8,PY+PD+8],outline=(255,220,60),width=10); ring.save('ov2/ring.png')
def nametag(name,path):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([PX+20,PY+PD-10,PX+PD-20,PY+PD+50],radius=20,fill=(255,70,70))
    d.text((PX+PD//2,PY+PD+20),name,font=font(BH,36),fill='white',anchor='mm'); im.save(path)
nametag('로또 앵커','ov2/tag_lotto.png'); nametag('라떼 기자','ov2/tag_latte.png'); nametag('사랑 리포터','ov2/tag_sarang.png')
def sub_png(txt,path):
    # subtitle box strictly right of the PiP ring (ring ends x=388) and left of Shorts buttons (x<=950)
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    t,f=wrap_fit(txt,NK,46,500)
    d.multiline_text((680,1415),t,font=f,fill='white',anchor='mm',align='center',spacing=14,stroke_width=8,stroke_fill=(10,10,20))
    im.save(path)
def card_png(lines,path,title=None):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    h=50+(80 if title else 0)+sum(int(s*1.45) for _,s,_ in lines)
    y0=BY+BH_-h-30; d.rounded_rectangle([50,y0,W-50,y0+h],radius=30,fill=(255,255,255,240))
    y=y0+28
    if title: d.rounded_rectangle([70,y-4,70+len(title)*44+40,y+60],radius=14,fill=(255,70,70)); d.text((90,y+28),title,font=font(BH,44),fill='white',anchor='lm'); y+=80
    for t,s,c in lines: d.text((80,y),t,font=font(NK,s,800),fill=tuple(c),anchor='lt'); y+=int(s*1.45)
    im.save(path)
def chart_png(ch,p,path):
    # ch = {"title":..., "rows":[[label,value],...], "total": "..."}
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    rows=ch['rows']; mx=max(v for _,v in rows) or 1
    x0,y0=50,BY+40; d.rounded_rectangle([x0,y0,W-50,y0+690],radius=30,fill=(255,255,255,245))
    d.text((W//2,y0+60),ch['title'],font=font(BH,60),fill=(30,30,50),anchor='mm')
    for i,(lab,v) in enumerate(rows[:4]):
        y=y0+140+i*115; d.text((x0+40,y+35),lab,font=font(NK,46,800),fill=(60,60,90),anchor='lm')
        bx=x0+330; bw=int(430*p*v/mx)
        d.rounded_rectangle([bx,y+5,bx+max(bw,10),y+65],radius=16,fill=(255,70,70) if v else (205,205,215))
        d.text((bx+max(bw,10)+16,y+35),(f'{int(v*p):,}' if v else '0'),font=font(BH,50),fill=(30,30,50),anchor='lm')
    if p>=1 and ch.get('total'): d.text((W//2,y0+640),ch['total'],font=font(BH,54),fill=(255,70,70),anchor='mm')
    im.save(path)
if cfg.get('chart'):
    for k in range(1,6): chart_png(cfg['chart'],k/5,f'ov2/chart{k}.png')
for name,c in cfg.get('cards',{}).items(): card_png([tuple(x) for x in c['lines']],f'ov2/{name}.png',c.get('title'))
stamp=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(stamp)
d.rectangle([0,190,W,420],fill=(18,22,44,255))
d.text((W//2,330),'오늘의 냥줄평',font=font(BH,120),fill=(255,220,60),anchor='mm',stroke_width=12,stroke_fill=(40,30,60)); stamp.save('ov2/stamp.png')
def fsub(txt,path):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    t,f=wrap_fit(txt,NK,58,820)
    d.multiline_text((500,1480),t,font=f,fill='white',anchor='mm',align='center',spacing=16,stroke_width=9,stroke_fill=(10,10,20)); im.save(path)
args=[]; fl=[]; idx=0
def inp(*a):
    global idx; args.extend(a); idx+=1; return idx-1
segs=cfg['segs']; t=0; vlabels=[]; overl=[]
for i,s in enumerate(segs):
    vd=dur(s['voice']); L=vd+0.12
    ci=inp('-i',s['clip'])
    if s.get('full'):
        fl.append(f'[{ci}:v]trim=0:{L:.3f},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30[v{i}]')
    else:
        bi=inp('-stream_loop','-1','-i',s['broll'])
        fl.append(f'[{bi}:v]trim=0:{L:.3f},setpts=PTS-STARTPTS,scale={BW}:{BH_}:force_original_aspect_ratio=increase,crop={BW}:{BH_},fps=30[b{i}]')
        cx,cy,cs=s.get('face',[360,620,420])
        fl.append(f'[{ci}:v]trim=0:{L:.3f},setpts=PTS-STARTPTS,crop={cs}:{cs}:{cx-cs//2}:{cy-cs//2},scale={PD}:{PD},fps=30,format=rgba[p{i}]')
        mi=inp('-loop','1','-i','ov2/mask.png')
        fl.append(f'[{mi}:v]trim=0:{L:.3f},format=gray,fps=30[m{i}];[p{i}][m{i}]alphamerge[pm{i}]')
        bgi=inp('-loop','1','-i','ov2/base.png')
        fl.append(f'[{bgi}:v]trim=0:{L:.3f},fps=30,format=rgba[bg{i}];[bg{i}][b{i}]overlay={BX}:{BY}[x{i}];[x{i}][pm{i}]overlay={PX}:{PY}[v{i}]')
    fl.append(f'[{ci}:a]atrim=0:{L:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,loudnorm=I=-15:TP=-1.5:LRA=7[a{i}]')
    vlabels.append(f'[v{i}][a{i}]')
    subs=s['subs']; tot=sum(len(x) for x in subs); acc=0
    for j,x in enumerate(subs):
        a=t+vd*acc/tot; acc+=len(x); b=t+vd*acc/tot; p=f'ov2/s{i}_{j}.png'
        (fsub if s.get('full') else sub_png)(x,p); overl.append((p,a,b))
    if not s.get('full'):
        overl += [('ov2/ring.png',t,t+L),('ov2/frame.png',t,t+L),(f"ov2/tag_{s['who']}.png",t,t+L)]
    pn=s.get('panel')
    if pn=='chart':
        for k in range(1,6): overl.append((f'ov2/chart{k}.png',t+(k-1)*0.45,(t+L) if k==5 else t+k*0.45))
    elif pn: overl.append((f'ov2/{pn}.png',t,t+L))
    t+=L
fl.append(''.join(vlabels)+f'concat=n={len(segs)}:v=1:a=1[cv][ca]')
hi=inp('-i','ov2/header.png'); fl.append(f'[cv][{hi}:v]overlay=0:0[h]'); cur='h'
for k,(p,a,b) in enumerate(overl):
    oi=inp('-i',p); fl.append(f"[{cur}][{oi}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[o{k}]"); cur=f'o{k}'
cmd=['ffmpeg','-y','-loglevel','error']+args+['-filter_complex',';'.join(fl),'-map',f'[{cur}]','-map','[ca]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out]
print('total',round(t,2)); subprocess.run(cmd,check=True); print('ok')
