import asyncio,sys
sys.path.insert(0,'/tmp/chef'); import v
P='universite/chimie/uc-c06-ice-kc-kp/'
c=[('ice0',P,538,[('w',11800)]),('ice1',P,538,[('r','log₁₀ K',-1),('w',12000)]),('ice2',P,420,[('b','B + C'),('r','log₁₀ c₀',0),('r','log₁₀ K',-3.8),('w',12000)]),('ice3',P,538,[('r','log₁₀ K',1),('w',12000)]),('ice4',P,538,[('r','log₁₀ K',-6),('w',12000)])]
asyncio.run(v.main('/home/claude/sim-v7-CD',c))
from PIL import Image
im=[Image.open(f'/tmp/chef/ice{i}.png').convert('RGB') for i in range(5)]; h=1000
im=[i.resize((int(i.width*h/i.height),h)) for i in im]; o=Image.new('RGB',(sum(i.width+8 for i in im),h),'white'); x=0
for i in im: o.paste(i,(x,0)); x+=i.width+8
o.save('/tmp/chef/ice.png')
