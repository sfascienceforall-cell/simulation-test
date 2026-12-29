"""planche v2/refus.png : pH-mètre, un seul tampon, 5 solutions (lignes : 538 px tampon 7, 538 px tampon 4, 390 px tampon 7, 390 px tampon 4)"""
from lib import *; from PIL import Image
SETS="v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}"
SEG="i=>document.querySelectorAll('.simhost .ctl .seg button')[i].click()"
B="t=>[...document.querySelectorAll('.simhost .btns button')].find(x=>x.innerText.startsWith(t)).click()"
R=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,390):
        cx,pg=open_page(br,'ph-metre',w,dsf=2)
        for tp in (0,1):
            pg.evaluate(B,'Effacer'); pg.evaluate(SEG,2); run(pg,2500,50); pg.evaluate(SEG,tp); run(pg,3200,50); pg.evaluate(B,'CAL'); run(pg,900,50); pg.evaluate(SEG,2); run(pg,2500,50); F=[]
            for s in ('ac','hcl','nh4','bic','nh3'):
                pg.evaluate(SETS,s); pg.evaluate(SEG,3); run(pg,5200,50); shot(pg,'/tmp/oa-rf.png'); F.append(Image.open('/tmp/oa-rf.png').convert('RGB'))
            R.append(F)
        cx.close()
    br.close()
H=[max(f.height for f in r) for r in R]; W=max(sum(f.width+10 for f in r) for r in R); P=Image.new('RGB',(W,sum(h+10 for h in H)),'#888'); y=0
for r,h in zip(R,H):
    x=0
    for f in r: P.paste(f,(x,y)); x+=f.width+10
    y+=h+10
P.save('/home/claude/vague7/OA/v2/refus.png'); print(P.size)
