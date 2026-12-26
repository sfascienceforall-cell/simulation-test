const fs=require('fs'),S='/home/claude/vague7/CG/src/';const rd=f=>fs.readFileSync(S+f,'utf8');
eval(rd('mol.js')+';global.M=M');eval(rd('rx.js'));global.D={};
const st=rd('stereo.js');const i=st.indexOf('var ST ='),j=st.indexOf('SFA.sim(');eval(st.slice(i,j)+';global.ST=ST;global.descr=descr;');
const out=[];for(const a in ST)for(const m of ['anti','syn']){const z=ST[a],g=z[m];const q0=m==='anti'?M.R.br2(z.id,1):M.R.oso4(z.id,1,{hel:1}),q1=M.sym(q0,g.S);
 const F0=q0.F[q0.F.length-1],F1=q1.F[q1.F.length-1];
 [q0,q1].forEach((q,k)=>{const F=q.F[q.F.length-1];out.push({a,m,k,rac:g.rac,d:descr(q),e:q.e,b:F.b,P:F.P,al:F.al})});}
fs.writeFileSync('/tmp/stereo.json',JSON.stringify(out));
