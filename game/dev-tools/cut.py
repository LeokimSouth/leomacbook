from PIL import Image
import numpy as np
L=[l.strip().split('|') for l in open('list.txt')];S=['head','chest','hand','pants','shoes','rod','reel','line']
A=Image.new('RGBA',(960,1000-40),(0,0,0,0));n=0
for i,s in enumerate(S):
    g=[x for x in L if x[0]==s];im=Image.open(f's{i}.png').convert('RGB');rows=4 if len(g)>12 else 3 if len(g)>8 else 2
    w,h=im.width/4,im.height/rows
    for k,x in enumerate(g):
        c=im.crop((int(k%4*w),int(k//4*h),int((k%4+1)*w),int((k//4+1)*h)));a=np.asarray(c).astype(np.float32)
        m=np.clip((np.minimum(a[...,0],a[...,2])-a[...,1])/255,0,1);al=np.clip((1-m)*1.0,0,1);al=np.where(m>.75,0,np.where(m<.3,1,(.75-m)/.45))
        # despill only at edges near bg
        bg=m>.75
        near=bg.copy()
        for d in range(1,9):
            for ax in (0,1):
                near|=np.roll(bg,d,ax)|np.roll(bg,-d,ax)
        al=np.where(near,al,1)
        sp=near&(m>.08);g1=a[...,1]
        for ch in (0,2): a[...,ch]=np.where(sp,np.minimum(a[...,ch],g1+30),a[...,ch])
        o=np.dstack([a,al*255]).astype(np.uint8);o=Image.fromarray(o,'RGBA')
        bb=Image.fromarray((al>.5).astype(np.uint8)*255).getbbox();o=o.crop(bb);r=90/max(o.size);
        pm=np.asarray(o).astype(np.float32);pm[...,:3]*=pm[...,3:]/255;o=Image.fromarray(pm.astype(np.uint8),'RGBA').resize((max(1,round(o.width*r)),max(1,round(o.height*r))),Image.BOX)
        q=np.asarray(o).astype(np.float32);q[...,:3]=np.where(q[...,3:]>0,q[...,:3]*255/np.maximum(q[...,3:],1),0);o=Image.fromarray(np.clip(q,0,255).astype(np.uint8),'RGBA')
        A.paste(o,(n%10*96+(96-o.width)//2,n//10*96+(96-o.height)//2));n+=1
A.save('/home/user/leomacbook/game/nyang-fishing/art/gear.webp',quality=92,method=5)
b=Image.new('RGB',A.size,(243,230,207));b.paste(A,(0,0),A);b.save('x.png');print(n)
