from PIL import Image
import numpy as np
from scipy import ndimage as nd
def go(src,cols,rows,out):
    im=np.array(Image.open(src).convert('RGB')).astype(np.int16);bg=im[4,4];print(src,im.shape,bg)
    r,g,b=im[...,0],im[...,1],im[...,2];mag=(r>g+70)&(b>g+70)&(abs(r-b)<75)&(np.minimum(r,b)>110)
    a=~mag;a=nd.binary_opening(a,iterations=1);h,w=a.shape
    lab,n=nd.label(nd.binary_dilation(a,iterations=6));sh=Image.new('RGBA',(cols*96,rows*96))
    rgb=im.copy();f=(r>g+25)&(b>g+25)&nd.binary_dilation(mag,iterations=3);m=np.minimum(r,b)
    for c in(0,2):rgb[...,c]=np.where(f,g+ (rgb[...,c]-g)//4,rgb[...,c])
    px=np.dstack([rgb.clip(0,255).astype(np.uint8),(a*255).astype(np.uint8)])
    cm=nd.center_of_mass(a,lab,range(1,n+1));sz=nd.sum(a,lab,range(1,n+1))
    for i in range(rows*cols):
        cy,cx=i//cols,i%cols;ids=[k+1 for k in range(n) if sz[k]>60 and int(cm[k][0]*rows/h)==cy and int(cm[k][1]*cols/w)==cx]
        M=np.isin(lab,ids)&a;ys,xs=np.where(M);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        q=px[y0:y1,x0:x1].copy();q[...,3]=np.where(M[y0:y1,x0:x1],q[...,3],0);I=Image.fromarray(q);s=90/max(I.size);I=I.convert('RGBa').resize((max(1,round(I.width*s)),max(1,round(I.height*s))),Image.LANCZOS).convert('RGBA')
        sh.paste(I,(cx*96+(96-I.width)//2,cy*96+(96-I.height)//2))
    sh.save(out,quality=92,method=6);return sh
D='/home/user/leomacbook/game/nyang-fishing/art/'
A=go('p.png',3,2,D+'pants.webp');B=go('f.png',4,3,D+'site.webp')
o=Image.new('RGB',(720,300),(245,230,200));o.paste(A,(10,5),A);o.paste(B,(320,5),B);o.resize((1440,600)).save('o.png')
