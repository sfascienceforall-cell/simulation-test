"""tourne.py <largeurs[s]> [ids] : chaque molécule tournée à fond (glissés de 60, 110, 160 px en 8 directions, puis deux fois 160 px), tous les réglages, du début à la fin.
Contrôle : positions projetées des atomes contre le cadre de LEUR zone (carte, moitié, colonne), atomes contre les titres et étiquettes, molécule contre molécule, étiquettes hors zone.
La scène est servie avec M.draw enveloppé : il note chaque atome dessiné (x, y, rayon, opacité)."""
import sys, json, re, time
from lib import *
SETS={'aromaticite':[[[0,i]] for i in range(13)],
 'effets-electroniques':[[[1,'cl']],[[1,'f']],[[2,'ph']],[[3,'c0']],[[3,'c1']],[[3,'c2']],[[3,'c3']],[[3,'allyle']],[[0,2]]],
 'conformations':[[[1,'butane']],[[1,'ethane']],[[3,'H']],[[3,'me']],[[3,'tb']]],
 'substitution-elimination':[[[0,a],[1,b]] for a in 'MPST' for b in ('OH','tBu','I','H2O','H2Oc')],
 'carbonyles-derives':[[[0,0]],[[2,'ol'],[0,0]],[[0,1]]]+[[[1,a],[2,b]] for a in ('chl','anh','est','ami','ald') for b in ('am','ol')]}
JS=r"""
([sid,sets,TT,pas])=>{ const cv=document.querySelector('.simhost canvas'),V=window.__V,S=window.__S; cv.setPointerCapture=()=>{};
 const ctl=()=>document.querySelectorAll('.simhost .ctl');
 const set=([i,v])=>{const c=ctl()[i],e=c.querySelector('input,select');if(e){ if(typeof v==='number')e.selectedIndex=v; else e.value=v; e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[v].click()};
 const w=cv.offsetWidth,z=Math.min(1,w/335),W=Math.max(335,w); const ev=(k,x,y)=>{const r=cv.getBoundingClientRect();cv.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*z,clientY:r.top+y*z,pointerId:1,bubbles:true}))};
 const etiq=/^(C\d?|H|O|N|S|I|F|Cl|Br|CH|CH₃|CH3|[omp]|[+−\-]|δ+[+−]|\+½|½|3|\d|⁺|⁻)$/;
 const zones=()=>{const M=V.mol||[],n=M.length,y0=90,y1=396,ym=y0+.49*(y1-y0); if(sid[0]==='e'&&n===2&&!V.haut) return [[10,y0,W-10,ym+1],[10,ym+1,W-10,y1]]; if(sid[1]==='a'&&n===2) return [[10,y0,W/2,y1],[W/2,y0,W-10,y1]]; if(sid[1]==='o'&&V.cur.some(t=>/Newman/.test(t.t))) return [[10,y0,Math.round(W*(W<420?.58:.565)),y1]]; if(V.haut) return M.map(()=>[10,y0,W-10,600]); return M.map(()=>[10,y0,W-10,y1]);};
 const D={}; let vus=0; const note=(cas,dr,t,typ,x,q)=>{const k=cas+' | '+typ+' '+x;const d=D[k]=D[k]||{n:0,q:0,ex:''};d.n++;if(q>d.q){d.q=q;d.ex=dr+' à '+t.toFixed(1)+' s, '+q.toFixed(1)+' px'}};
 const regarde=(cas,dr,t)=>{ vus++; const M=V.mol||[],Z=zones(),T=V.cur.filter(t=>t.a>.3&&t.ym>92*z&&t.t.trim()).map(t=>({t:t.t,x0:t.x0/z,x1:t.x1/z,y0:t.y0/z,y1:t.y1/z}));
  M.forEach((m,i)=>{const R=Z[i]||Z[0]; m.forEach(p=>{ if(p.al<.5)return; const h=Math.max(R[0]-(p.x-p.r),p.x+p.r-R[2],R[1]-(p.y-p.r),p.y+p.r-R[3]); if(h>.5) note(cas,dr,t,'coupé',p.e+(M.length>1?' (molécule '+(i+1)+')':''),h);
    T.forEach(q=>{ if(etiq.test(q.t)||q.y0>R[3]||/pm$/.test(q.t))return; const dx=Math.max(q.x0-p.x,0,p.x-q.x1),dy=Math.max(q.y0-p.y,0,p.y-q.y1),o=p.r-Math.hypot(dx,dy); if(o>1) note(cas,dr,t,'atome sur texte','« '+q.t+' »',o); }); });
   for(let j=0;j<i;j++) m.forEach(p=>{ if(p.al>.5) M[j].forEach(q=>{ if(q.al<.5)return; const o=p.r+q.r-Math.hypot(p.x-q.x,p.y-q.y); if(o>1) note(cas,dr,t,'molécule sur molécule',(j+1)+'-'+(i+1),o); }); }); });
  const U=[Math.min(...Z.map(r=>r[0])),Math.min(...Z.map(r=>r[1])),Math.max(...Z.map(r=>r[2])),Math.max(...Z.map(r=>r[3]))]; T.forEach(q=>{ if(q.y1>U[3]+14||!/pm$|^δ|½/.test(q.t))return; const h=Math.max(U[0]+1-q.x0,q.x1-U[2]+1,U[1]+1-q.y0,q.y1-U[3]+1); if(h>.5) note(cas,dr,t,'étiquette coupée','« '+q.t+' »',h); }); };
 const dir=[[1,0],[-1,0],[0,1],[0,-1],[.71,.71],[-.71,.71],[.71,-.71],[-.71,-.71]],DR=[[0,0,1]]; [60,110,160].forEach(l=>dir.forEach(d=>DR.push([d[0]*l,d[1]*l,1]))); dir.forEach(d=>DR.push([d[0]*160,d[1]*160,2]));
 for(const s of sets) for(const d of DR){ s.forEach(set); V.haut=(sid[0]==='e'&&s[0][0]===0)||(sid[1]==='a'&&s.length===1&&s[0][1]===1); S.step(60); S.step(60); const x=sid[1]==='o'?W*.27:sid[1]==='a'||V.haut?W*.3:W*.45,y=235; const nom=s.map(c=>c[1]).join('+'),dn=Math.round(d[0])+','+Math.round(d[1])+(d[2]>1?' ×2':'');
   if(d[0]||d[1]) for(let r=0;r<d[2];r++){ ev('down',x,y); for(let q=1;q<=4;q++){ ev('move',x+d[0]*q/4,y+d[1]*q/4); S.step(30); regarde(nom,dn,0); } ev('up',x+d[0],y+d[1]); }
   for(let t=0;t<TT;t+=pas){ S.step(pas*1000); regarde(nom,dn,t); } }
 return {vus,D}; }"""
WRAP="var __d = M.draw; M.draw = function(ctx, V, S, o){ var r = __d.apply(this, arguments), g = window.__V; if (g){ if (g.molF !== g.frames){ g.molF = g.frames; g.mol = []; } var m = ctx.getTransform(), k = ctx.globalAlpha; g.mol.push(r.map(function(q){ return {x:q.x, y:q.y, r:q.r, al:q.al * k, e:S.e[q.i]}; })); } return r; };\n"
TT={'a':8.6,'e':14.2,'co':14.4,'s':8.6,'ca':11.4}
def patch(r):
    t=r.fetch().text(); a='/* pastille δ : posée contre son atome'; assert t.count(a)==1; r.fulfill(status=200,content_type='text/javascript; charset=utf-8',body=t.replace(a,WRAP+a).replace('function oeil(x, y, an, s){','function oeil(x, y, an, s){ var gg = window.__V; if (gg && gg.mol && gg.mol.length) gg.mol[gg.mol.length - 1].push({x:x, y:y, r:s, al:1, e:"œil"});'))
if __name__=='__main__':
    ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS; tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for ws in sys.argv[1].split(','):
            for sid in ids:
                errs=[]; w=int(ws.rstrip('s')); t0=time.time()
                cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.route('**/scene.js',patch); pg.add_init_script(HOOK); pg.add_init_script(STEP)
                pg.goto(BASE+sid+'/'+('?studio' if ws.endswith('s') else '')); pg.wait_for_selector('.simhost canvas'); pg.evaluate('document.fonts.ready.then(()=>1)'); pg.wait_for_timeout(300); pg.evaluate('__S.run(300)')
                pg.set_default_timeout(0); D={}; vus=0; T=TT.get(sid[0]) or TT[sid[:2]]
                for s in SETS[sid]: r=pg.evaluate(JS,[sid,[s],T,0.2]); vus+=r['vus']; D.update(r['D'])
                print(ws,sid,vus,'images,',len(D),'défauts, erreurs',errs[:2],f'{time.time()-t0:.0f} s',flush=True); tot+=len(D)
                for k,v in sorted(D.items(),key=lambda z:-z[1]['q'])[:int(sys.argv[3]) if len(sys.argv)>3 else 14]: print('    ',v['n'],'×',k,'| pire :',v['ex'],flush=True)
                cx.close()
        br.close()
    print('total',tot)
