import sys; from PIL import Image
a=[Image.open(f) for f in sys.argv[2:]]; W=max(i.width for i in a); H=sum(i.height for i in a); s=Image.new('RGB',(W,H),'#888'); y=0
for i in a: s.paste(i,(0,y)); y+=i.height
s.save(sys.argv[1])
