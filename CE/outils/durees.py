"""durée d'affichage de chaque message pendant deux tours de démo, à 16,7 et à 50 ms par image ; lu dans la page, image par image"""
import sys
from lib import *; import scan2
JS="""([dt,total])=>{const cur="""+scan2.CUR+"""; const seen={},short=[],all=new Set(); let t=0; const key=s=>s.replace(/[−-]?\\d[\\d\\u202f]*(,\\d+)?/g,'#');
 for(t=0;t<total;t+=dt/1000){ __S.step(dt); const now=new Set(cur().filter(s=>/[a-zà-ÿ]{4}/.test(s)).map(key)); now.forEach(s=>{ all.add(s); if(!seen[s]) seen[s]=[t,t]; seen[s][1]=t; });
  for(const s in seen) if(!now.has(s)){ const d=seen[s][1]-seen[s][0]+dt/1000; if(d<1.0&&seen[s][0]>0) short.push([s.slice(0,70),+seen[s][0].toFixed(2),+d.toFixed(2)]); delete seen[s]; } } return [short,all.size]}"""
if __name__=='__main__':
    ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            for w in (538,360):
                for dt in (16.7,50):
                    errs=[]; cx,pg=open_page(br,sid,w,errs=errs); print(sid,w,dt,pg.evaluate(JS,[dt,66]),errs[:2],flush=True); cx.close()
        br.close()
