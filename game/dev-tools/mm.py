import sys
from PIL import Image
F=sys.argv[1:];im=Image.new('RGB',(1920,540*((len(F)+1)//2)))
for i,n in enumerate(F): im.paste(Image.open(f'/tmp/v40/{n}.png').convert('RGB').resize((960,540),Image.LANCZOS),(i%2*960,i//2*540))
im.save('/tmp/v40/m.jpg',quality=88)
