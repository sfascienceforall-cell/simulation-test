const fs=require('fs');eval(fs.readFileSync('/home/claude/vague7/CG/src/mol.js','utf8')+';global.M=M');eval(fs.readFileSync('/home/claude/vague7/CG/src/rx.js','utf8'));
const out={};let worst=0,tm=0;
const AL=['pr','b1','ib','mb2','mb1','dmb','cb2','tb2','ch','mch'];
for(const id of AL)for(const r of ['hbr','h2o','br2','oso4','h2','rad','bh3','hg'])for(const x of (r==='oso4'?[1,-1]:[0,1])){
 const t=performance.now();const q=M.R[r](id,x);tm=Math.max(tm,performance.now()-t);
 let e=0;q.F.forEach((f,i)=>{let ee=0,w;f.b.forEach(b=>{const c=f.C.find(c=>(c[0]==b[0]&&c[1]==b[1])||(c[0]==b[1]&&c[1]==b[0]));if(!c)return;const d=Math.abs(M.len(M.sub(f.P[c[0]],f.P[c[1]]))-c[2]);if(d>ee){ee=d;w=[f.k,q.e[c[0]]+c[0],q.e[c[1]]+c[1]]}});if(ee>.12)console.log(id,r,x,'liaison déformée',w.join(' '),ee.toFixed(2));f.P.forEach(p=>{if(p.some(z=>!isFinite(z)))console.log('NaN',id,r,x,f.k)})});
 const F=q.F[q.F.length-1];out[id+'|'+r+'|'+x]={e:q.e,b:F.b,P:F.P,al:F.al,x:q.x,y:q.y,C:q.C,ch:F.ch};
}
console.log('ms max',tm.toFixed(0));fs.writeFileSync('/tmp/prod.json',JSON.stringify(out));
