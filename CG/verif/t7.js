const fs=require('fs');eval(fs.readFileSync('/home/claude/vague7/CG/src/mol.js','utf8')+';global.M=M');eval(fs.readFileSync('/home/claude/vague7/CG/src/rx.js','utf8'));
const A=(P,j,i,k)=>{const u=M.nrm(M.sub(P[i],P[j])),v=M.nrm(M.sub(P[k],P[j]));return Math.acos(Math.max(-1,Math.min(1,M.dot(u,v))))*180/Math.PI};
const S={alc:[0,0,0],cat:[0,0,0],sp3:[180,0,0]};let n=0;
for(const id of ['pr','b1','ib','mb2','mb1','dmb','cb2','tb2','ch','mch'])for(const r of ['hbr','h2o'])for(const x of [0,1]){const q=M.R[r](id,x);
 q.F.forEach(f=>{const nb=M.nb(f,0),n1=M.nb(f,1);if(f.k==='loin'){for(const c of [0,1]){const N=M.nb(f,c);const s=A(f.P,c,N[0],N[1])+A(f.P,c,N[1],N[2])+A(f.P,c,N[0],N[2]);if(Math.abs(360-s)>1.5&&r==='hbr'&&x===0)console.log(id,c,s.toFixed(1));S.alc[0]=Math.max(S.alc[0],Math.abs(360-s));}}
 if((f.k==='cation'||f.k==='transpose')&&f.orb.vide!=null){const c=f.orb.vide,N=M.nb(f,c);const L=[A(f.P,c,N[0],N[1]),A(f.P,c,N[1],N[2]),A(f.P,c,N[0],N[2])];S.cat[0]=Math.max(S.cat[0],Math.abs(360-L[0]-L[1]-L[2]));L.forEach(a=>S.cat[1]=Math.max(S.cat[1],Math.abs(a-120)));}
 if(f.k==='produit'){f.P.forEach((p,c)=>{if(q.e[c]!=='C')return;const N=M.nb(f,c);for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=A(f.P,c,N[i],N[j]);S.sp3[0]=Math.min(S.sp3[0],a);S.sp3[1]=Math.max(S.sp3[1],a);n++}})}})}
console.log('alcène : écart à 360° max',S.alc[0].toFixed(2),'| cation : écart à 360° max',S.cat[0].toFixed(2),', écart à 120° max',S.cat[1].toFixed(1),'| produits : angles de',S.sp3[0].toFixed(1),'à',S.sp3[1].toFixed(1),'sur',n);
