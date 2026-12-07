# Provocative Shorts thumbnail (1080x1920, Pillow only, no credits).
# usage: python3 thumb.py bg.mp4|bg.jpg face.png "small top line" "BIG LINE" out.jpg [t=2]
# - bg: b-roll frame, darkened. face: a cat frame (e.g. extracted from a lip-sync clip), shown big in a circle.
# - Keep text in the middle band so Shorts UI (bottom/right) never covers it.
import sys, os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W,H=1080,1920
BH=os.path.expanduser('~/.fonts/BlackHanSans.ttf')
bg,face,top,big,out=sys.argv[1:6]; t=sys.argv[6] if len(sys.argv)>6 else '2'
if bg.endswith('.mp4'):
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',t,'-i',bg,'-frames:v','1','/tmp/_thbg.jpg'],check=True); bg='/tmp/_thbg.jpg'
im=Image.open(bg).convert('RGB'); s=max(W/im.width,H/im.height)
im=im.resize((int(im.width*s)+1,int(im.height*s)+1)); im=im.crop(((im.width-W)//2,(im.height-H)//2,(im.width-W)//2+W,(im.height-H)//2+H))
im=ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(3))).enhance(0.45)
d=ImageDraw.Draw(im)
def fit(txt,size,maxw):
    while size>40:
        f=ImageFont.truetype(BH,size); bb=d.multiline_textbbox((0,0),txt,font=f,spacing=12)
        if bb[2]-bb[0]<=maxw: return f
        size-=6
    return ImageFont.truetype(BH,size)
# top line (white), big line (yellow on red band)
f1=fit(top,96,980); d.multiline_text((W//2,330),top,font=f1,fill=(255,255,255),anchor='mm',align='center',spacing=12,stroke_width=8,stroke_fill=(0,0,0))
f2=fit(big,190,1000); bb=d.multiline_textbbox((W//2,640),big,font=f2,anchor='mm',align='center',spacing=12)
d.rectangle([0,bb[1]-40,W,bb[3]+40],fill=(220,20,40))
d.multiline_text((W//2,640),big,font=f2,fill=(255,235,0),anchor='mm',align='center',spacing=12,stroke_width=10,stroke_fill=(40,0,0))
# cat face circle
fc=Image.open(face).convert('RGB'); m=min(fc.size); fc=fc.crop(((fc.width-m)//2,0,(fc.width-m)//2+m,m)).resize((620,620))
mask=Image.new('L',(620,620),0); ImageDraw.Draw(mask).ellipse([0,0,619,619],fill=255)
cx,cy=W//2-310,980; d.ellipse([cx-14,cy-14,cx+634,cy+634],fill=(255,220,60)); im.paste(fc,(cx,cy),mask)
d.text((W//2,1680),'썰냥이',font=ImageFont.truetype(BH,80),fill=(255,255,255),anchor='mm',stroke_width=6,stroke_fill=(0,0,0))
im.save(out,quality=90); print('ok',out)
