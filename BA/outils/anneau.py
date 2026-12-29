"""Anneau de condensation (REMARQUES-verif 1 à 4) : chaque liaison coupée une fois, refermée, coupée deux fois, puis hydrolyse, pour les trois monomères ;
à chaque image : titre = cases = masse = nombre de bouts dessinés, aucune liaison plus longue que 1,5 fois sa longueur normale. anneau.py [largeur] [n min] [n max] [studio]"""
import sys, re, json
_a=sys.argv; sys.argv=['x']; from lib import *; sys.argv=_a
w=int(_a[1]) if len(_a)>1 else 538; n0=int(_a[2]) if len(_a)>2 else 3; n1=int(_a[3]) if len(_a)>3 else 20; studio='studio' in _a
SRC=open(os.environ.get('SRC01','/home/claude/sim-v7-BA/universite/biologie/sims-01.js'),encoding='utf-8').read(); a='T.sort(function(p, q){ return p[0] - q[0]; }); GE.li = LI; GE.at = A;'; assert SRC.count(a)==1
SRC=SRC.replace(a,a+' window.__X = {st: st, A: A, LI: LI, R: R, compte: compte, demo: demo, cy: cy};')
JS=r"""([ty,n,W,all])=>{ const KO=[], S=window.__S, cv=document.querySelector('.simhost canvas'), ctl=[...document.querySelectorAll('.simhost .ctl')], M=[128,180.16,327][ty], ex=ty===1?2:0; let ok=0, lmax=0;
 const bt=t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click();
 const seg=()=>ctl[0].querySelectorAll('.seg button')[ty].click(), sl=v=>{const i=ctl[1].querySelector('input'); i.value=v; i.dispatchEvent(new Event('input',{bubbles:true}));}, tg=()=>ctl[2].querySelector('input').click(), on=()=>ctl[2].querySelector('input').checked;
 const ev=(t,x,y)=>{const r=cv.getBoundingClientRect(),k=Math.min(1,r.width/335),o=(r.width/k-W)/2; cv.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:1,isPrimary:true,clientX:r.left+(x+o)*k,clientY:r.top+y*k}));};
 cv.setPointerCapture=()=>{};
 const clic=id=>{ const Q=__X.LI.filter(z=>z[3]===id), q=Q[id%2?Q.length-1:0]; /* une fois dans la scène, une fois dans le compte */ if(!q) return false; ev('pointermove',q[0],q[1]); ev('pointerdown',q[0],q[1]); ev('pointerup',q[0],q[1]); return true; };
 const mt=(v)=>{ const s=v.toFixed(ex).split('.'); return s[0].replace(/\B(?=(\d{3})+$)/g,'')+(s[1]?','+s[1]:''); };
 function voir(cas, att){ const X=__X, V=window.__V, T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.35), kk=Math.min(1,cv.clientWidth/335), o=X.compte();
   const net=s=>s.replace(/[\u202f\u00a0\s]/g,''), tx=net(T.filter(t=>t.ym<82*kk).sort((a,b)=>Math.abs(a.ym-b.ym)>12?a.ym-b.ym:a.x0-b.x0).map(t=>t.t).join('')), ro=[...document.querySelectorAll('.read .ro b')].map(b=>net(b.innerText)), rl=document.querySelectorAll('.read .ro small')[1].innerText, bas=net(T.filter(t=>t.ym>540*kk).map(t=>t.t).join('')), car=net(T.filter(t=>t.ym>375*kk&&t.ym<400*kk).sort((a,b)=>a.x0-b.x0).map(t=>t.t).join(''));
   const d=(c,l)=>{ if(c) ok++; else if(KO.length<12) KO.push([cas,l,tx.slice(0,110),ro.join(' '),bas.slice(-70)]); };
   X.LI.forEach(q=>{ if(q.length<5) return; if(q[5]>0.02) lmax=Math.max(lmax,q[4]); d(!(q[5]>0.02)||q[4]<=1.5,'liaison longue '+q[4].toFixed(2)); });
   const nn=X.st.n, l=o.l, p=X.st.pc.p>=.9?0:nn-l; d(+ro[0]===l,'case liaisons'); d(o.ch===p,'morceaux'); d(car.includes(l+'liaison'),'carte liaisons'); d(car.includes(ro[1]+'H2O')||car.includes(ro[1]+'H')," carte eau "+car);
   let m=/^(\d+)liaisons?,(\d+)H/.exec(tx); if(m) d(+m[1]===l&&+m[2]===l&&+ro[1]===l&&/libér/.test(rl),'titre liaisons'); m=/^(\d+)H2?O?2?consomm/.exec(tx.replace('H2O','H')); if(m) d(+m[1]===+ro[1]&&/consomm/.test(rl),'titre eau');
   d(/liaison|consomm|libres/.test(tx),'titre inconnu'); d(!/morceau/.test(tx)||tx.includes('−'+o.ch+'morceau')||tx.includes('−'+o.ch+'='),'sous-titre morceaux'); d((X.st.pc.p>=.9)===/cyclique/.test(tx),'cyclique');
   const pol=nn*M-l*18.02; if(l){ d(ro[2].replace('≈','')===mt(pol),'masse case '+mt(pol)); d(bas.includes(mt(pol)),'masse carte'); d(bas.includes('morceaux')===(o.ch>1),'mot chaîne/morceaux'); }
   if(nn<=10){ let bouts=0; X.R.forEach(r=>{ if(r.av) bouts++; if(r.ap) bouts++; }); const pc=X.st.P.concat([X.st.pc]).filter(q=>q.p>=.5&&q.p<.9).length; if(!pc) d(bouts===2*o.ch||nn-1>=0&&bouts===2*o.ch,'bouts '+bouts); }
   if(att){ const Z=X.LI.filter(q=>q.length>4), P=X.st.P.concat([X.st.pc]); const OP=j=>Math.min(...X.R.filter(r=>r.j===j%nn).map(r=>r.al),1); d(Z.every(q=>P[q[3]].p<1||q[4]<=1.35&&(q[5]>.95||nn>10&&Math.min(OP(q[3]),OP(q[3]+1))<.96&&q[5]>=Math.min(OP(q[3]),OP(q[3]+1))-.02)),'liaison faite mais absente ou étirée '+Z.filter(q=>P[q[3]].p>=1).map(q=>q[4].toFixed(2)).join()); if(nn<=10) d(Z.filter(q=>q[5]>.95).length===l,'liaisons dessinées'); d(l===att[0],'liaisons attendues '+att[0]); if(att[1]!=null) d(/consomm/.test(rl)&&+ro[1]===att[1],'consommées attendues '+att[1]); d(on()===!!att[2],'case cyclique'); d(!/^0H/.test(tx),'zéro consommée'); } }
 const run=(ms,cas)=>{ for(let t=0;t<ms;t+=50){ S.step(50); voir(cas); } };
 const pose=()=>{ seg(); sl(n); S.run(300,50); };
 pose(); const N=Math.max(n,6), ids=all?[...Array(N).keys()]:[0,1,(N>>1),N-2,N-1];
 for(const i of ids){ const C=ty+'/'+n+'/'+i; pose(); if(on()) { tg(); S.run(3500,50); pose(); } tg(); run(3600,C+' fermeture'); voir(C+' fermée',[N,null,1]);
   if(N>10){ __X.st.fx=__X.st.f0=i+.4; S.run(100,50); } if(!clic(i)){ KO.push([C,'liaison introuvable']); continue; } run(3600,C+' ouverture'); voir(C+' ouverte',[N-1,1,0]);
   tg(); run(3600,C+' refermeture'); voir(C+' refermée',[N,null,1]); if(N>10){ __X.st.fx=__X.st.f0=i+.4; S.run(100,50); } clic(i); run(3300,C+' ouverture 2');
   const L=__X.LI.map(q=>q[3]).filter(j=>j<N-1), j=L[(i*3+1)%L.length]; clic(j); run(3000,C+' coupe 2'); voir(C+' deux coupes',[N-2,2,0]); clic(j); run(3600,C+' recollée'); voir(C+' recollée',[N-1,null,0]);
   tg(); run(3600,C+' anneau 3'); if(i%2){ if(N>10){ __X.st.fx=__X.st.f0=i+.4; S.run(100,50); } clic(i); run(200,C+' vite'); }  bt('Tout'); run(N>10?7600:6500,C+' hydrolyse'); voir(C+' hydrolysée',[0,N,0]); }
 return [ok,KO,lmax]; }"""
tot=0; kos=[]; lm=0
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]
    for ty in [int(x) for x in os.environ.get('TY','0,1,2').split(',')]:
        cx=br.new_context(viewport={'width':w,'height':1000}); cx.close()
        import lib
        def ouvrir():
            cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.route('**/universite/biologie/sims-01.js',lambda r:r.fulfill(status=200,content_type='text/javascript',body=SRC)); pg.add_init_script(HOOK); pg.add_init_script(STEP); pg.goto(BASE+IDS[0]+'/'+('?studio' if studio else '')); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(400); pg.evaluate('__S.run(300)'); return cx,pg
        cx,pg=ouvrir(); cwd=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,cwd))
        for n in range(n0,n1+1):
            ok,ko,l=pg.evaluate(JS,[ty,n,W,'tout' in _a]); tot+=ok; kos+=ko; lm=max(lm,l); print(w,'type',ty,'n',n,'ok',ok,'KO',len(ko),f'l max {l:.2f}',ko[:3],flush=True)
        cx.close()
    br.close(); print('TOTAL justes',tot,'écarts',len(kos),f'liaison la plus longue : {lm:.2f} fois la normale','erreurs',errs[:3])
