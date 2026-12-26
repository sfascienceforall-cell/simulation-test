"""vignettes 640x400 prises dans une capture 538 px (police du site) : python3 vign.py <dossier captures> <dossier thumbs> id:temps:decalage ..."""
import sys
from PIL import Image
S,O=sys.argv[1:3]; im=[]
for a in sys.argv[3:]:
    i,t,y=a.split(':'); p=Image.open(f'{S}/{i}-538-{float(t):04.1f}s.png').convert('RGB'); h=int(p.width*400/640); y=min(int(y),p.height-h); q=p.crop((0,y,p.width,y+h)).resize((640,400),Image.LANCZOS)
    q.save(f'{O}/{i}.jpg',quality=88); im.append(q)
o=Image.new('RGB',(3*650,((len(im)+2)//3)*410),'white')
for k,i in enumerate(im): o.paste(i,((k%3)*650,(k//3)*410))
o.save('/tmp/chef/th.png')
