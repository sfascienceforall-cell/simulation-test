import asyncio,sys
sys.path.insert(0,'/tmp/chef'); import v
P='universite/physique/'
c=[]
for w in (360,390,420,538):
    c.append((f'ad{w}s',P+'analyse-dimensionnelle/',w,[('b','Satellite'),('w',600)]))
    c.append((f'ad{w}d',P+'analyse-dimensionnelle/',w,[('w',9000)]))
for w in (360,390,420):
    c.append((f'tu{w}',P+'tube-en-u/',w,[('w',12000)]))
    c.append((f'pr{w}',P+'projections-axes/',w,[('w',10000)]))
for w in (360,420,538,1280): c.append((f've{w}',P+'venturi-aspiration/',w,[('w',10000)]))
asyncio.run(v.main('/home/claude/sim-v7-PA',c))
from PIL import Image
def pl(ns,out):
    im=[Image.open(f'/tmp/chef/{n}.png').convert('RGB') for n in ns]; h=900
    im=[i.resize((int(i.width*h/i.height),h)) for i in im]
    o=Image.new('RGB',(sum(i.width+10 for i in im),h),'white'); x=0
    for i in im: o.paste(i,(x,0)); x+=i.width+10
    o.save(out)
pl(['ad360s','ad390s','ad420s','ad360d','ad390d','ad538s'],'/tmp/chef/P1.png')
pl(['tu360','tu390','tu420','pr360','pr390'],'/tmp/chef/P2.png')
pl(['ve360','ve420','ve538','ve1280'],'/tmp/chef/P3.png')
