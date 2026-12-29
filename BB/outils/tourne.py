"""tourne.py <largeurs[s]> : l'embryon tourné à fond (glissés de 60, 110, 160 px en 8 directions, simples puis doublés) à chaque stade de 1 cellule à l'implantation.
Contrôle au pixel, sur l'image 3D elle-même : hors de la carte, dehors de la zone pellucide, sous un texte de la scène ou du bandeau. Le fichier servi est instrumenté."""
import sys,re,time; _a=sys.argv; sys.argv=['x']; from lib import *; from inter import SEG,SETR; sys.argv=_a
def patch(r):
    t=open('/home/claude/sim-v7-BB/universite/biologie/sims-08.js',encoding='utf-8').read(); a='ctx.drawImage(BUF.cv, x - R * kk, y - R * kk, 2 * R * kk, 2 * R * kk); }'; assert t.count(a)==1; t=t.replace(a,'window.__b = {n: n, x: x, y: y, h: R * kk, d: BUF.im.data, al: ctx.globalAlpha}; '+a)
    a='zone(ctx, cx - ecl * 40, cy - ecl * 50, ri * kk, ro2 * kk, 1);'; assert t.count(a)==1; t=t.replace(a,a+' window.__z = [cx, cy, ri * kk, ro2 * kk, ecl];'); r.fulfill(status=200,content_type='application/javascript',body=t)
JS=r"""([mu])=>{const cv=document.querySelector('.simhost canvas'),V=window.__V,S=window.__S; cv.setPointerCapture=()=>{}; const w=cv.offsetWidth,z=Math.min(1,w/335),W=Math.min(600,w/z),ox=(w/z-W)/2; const ev=(k,x,y)=>{const r=cv.getBoundingClientRect(),q=r.width/w;cv.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+(x+ox)*z*q,clientY:r.top+y*z*q,pointerId:1,bubbles:true}))};
 const D={}; let vus=0,ang=new Set(); const note=(t,q,dn)=>{const d=D[t]=D[t]||{n:0,q:0,ex:''};d.n++;if(q>d.q){d.q=q;d.ex=dn}};
 const regarde=dn=>{ const b=window.__b; window.__b=null; const zp=window.__z; window.__z=null; if(!b||b.al<.5) return; vus++; const s=b.n/(2*b.h); let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,rm=0,som=0; const T=V.cur.filter(t=>t.a>.3&&t.t.trim()).map(t=>[t.x0/z-ox,t.x1/z-ox,t.y0/z,t.y1/z,t.t]); 
   for(let j=0;j<b.n;j+=2)for(let i=0;i<b.n;i+=2){ if(b.d[(j*b.n+i)*4+3]<130) continue; const X=b.x-b.h+i/s,Y=b.y-b.h+j/s; som+=X*31+Y; if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y; if(zp&&zp[4]<.02){const r=Math.hypot(X-zp[0],Y-zp[1]); if(r>rm)rm=r;} for(const t of T) if(X>t[0]-1&&X<t[1]+1&&Y>t[2]-1&&Y<t[3]+1) note('embryon sur « '+t[4]+' »',1,dn); }
   if(b.d[3]||0) note('coupé par son propre cadre',1,dn); for(let i=0;i<b.n;i++) if(b.d[i*4+3]>200||b.d[((b.n-1)*b.n+i)*4+3]>200||b.d[(i*b.n)*4+3]>200||b.d[(i*b.n+b.n-1)*4+3]>200){note('coupé par son propre cadre',1,dn);break;}
   const h=Math.max(10-x0,x1-(W-10),90-y0,y1-412)+(mu||0); if(h>0) note('hors de la carte',h,dn); if(rm&&zp&&rm-zp[2]>1) note('traverse la zone pellucide',rm-zp[2],dn); ang.add(Math.round(som)); };
 const dir=[[1,0],[-1,0],[0,1],[0,-1],[.71,.71],[-.71,.71],[.71,-.71],[-.71,-.71]],DR=[[0,0,1]]; [60,110,160].forEach(l=>dir.forEach(d=>DR.push([d[0]*l,d[1]*l,1]))); dir.forEach(d=>DR.push([d[0]*160,d[1]*160,2]));
 for(const d of DR){ const dn=Math.round(d[0])+','+Math.round(d[1])+(d[2]>1?' ×2':''); for(let r=0;r<d[2];r++){ ev('down',W/2,250); for(let q=1;q<=4;q++){ ev('move',W/2+d[0]*q/4,250+d[1]*q/4); S.step(30); regarde(dn); } ev('up',W/2+d[0],250+d[1]); S.step(30); regarde(dn); } } return {vus,D,ang:ang.size}}"""
if __name__=='__main__':
    tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for ws in sys.argv[1].split(','):
            w=int(ws.rstrip('s')); errs=[]; t0=time.time(); cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.route(re.compile(r'sims-08\.js'),patch); pg.add_init_script(HOOK); pg.add_init_script(STEP)
            pg.goto(BASE+IDS[0]+'/'+('?studio' if ws.endswith('s') else '')); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(600); pg.evaluate('__S.run(300)'); pg.evaluate(SEG,[0,2]); D={}; vus=ang=0
            for u in (6,11,15,19,24,27,31,34,40,44,48,52,55,59,63,66,68,71): 
                pg.evaluate(SETR,[1,u]); pg.evaluate('__S.step(30)'); r=pg.evaluate(JS,[0]); vus+=r['vus']; ang+=r['ang']; [D.update({f'{u} % : {k}':v}) for k,v in r['D'].items()]
            pg.evaluate(SETR,[1,59]); tem=pg.evaluate(JS,[60])['D']; assert vus>1500 and 'hors de la carte' in tem,('contrôle muet',vus)
            print(ws,vus,'images,',ang,'vues différentes,',len(D),'défauts, erreurs',errs[:2],f'{time.time()-t0:.0f} s',flush=True); tot+=len(D)
            for k,v in sorted(D.items(),key=lambda z:-z[1]['q'])[:14]: print('    ',v['n'],'×',k,round(v['q'],1),'px | glissé',v['ex'])
            cx.close()
        br.close()
    print('TOTAL',tot)
