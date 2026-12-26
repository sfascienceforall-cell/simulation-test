const fs=require('fs'),S='/home/claude/vague7/CG/src/';const rd=f=>fs.readFileSync(S+f,'utf8');
eval(rd('mol.js')+';global.M=M');eval(rd('rx.js'));eval('global.DEG=["","primaire","secondaire","tertiaire"];');eval(rd('data4.js')+';Object.assign(global,{XN,XR,XS,XQ,libre,subst,issue,nomP})');
const out=[];const AL=['pr','b1','ib','mb2','mb1','dmb','cb2','tb2','ch','mch'];
for(const id of AL)for(const r in XQ){const o=issue(id,r);const q=M.R[r](id,o.x);const F=q.F[q.F.length-1];
 const C=o.C.map(k=>{const sk=XS[id==='dmb'&&k[0]==='t'?'dmbT':id];const L=subst(id,k);const pris={};const pos=L.filter(l=>l[1][0]!=='@').map(l=>{const a=libre(sk,l[0],pris[l[0]]);(pris[l[0]]=pris[l[0]]||[]).push(a);return [l[0],l[1],l[2],a]});return {k,n:nomP(id,k),p:sk.p,b:sk.b,L:pos,H:L.filter(l=>l[1][0]==='@').map(l=>[l[0],+l[1].slice(1),l[2]])}});
 out.push({id,r,k:o.k,N:o.N,R:o.R,seq:{e:q.e,b:F.b,P:F.P,al:F.al},C});}
fs.writeFileSync('/tmp/explore.json',JSON.stringify(out));console.log(out.length,'combinaisons');
