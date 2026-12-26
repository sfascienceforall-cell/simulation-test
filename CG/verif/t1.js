const fs=require('fs');eval(fs.readFileSync('/home/claude/vague7/CG/src/mol.js','utf8')+';global.M=M');
const ang=(P,j,i,k)=>{const u=M.nrm(M.sub(P[i],P[j])),v=M.nrm(M.sub(P[k],P[j]));return Math.acos(M.dot(u,v))*180/Math.PI};
const out={};
for(const id in M.AL){const t=performance.now();const m=M.alk(id);const dt=performance.now()-t;let e=0;m.C.forEach(c=>{e=Math.max(e,Math.abs(M.len(M.sub(m.P[c[0]],m.P[c[1]]))-c[2]))});out[id]={e:m.e,b:m.b,P:m.P};
 const f=m.e.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{});console.log(id,JSON.stringify(f),'écart max',e.toFixed(3),dt.toFixed(0)+' ms');}
fs.writeFileSync('/tmp/alk.json',JSON.stringify(out));
