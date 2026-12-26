const fs=require('fs');eval(fs.readFileSync('/home/claude/vague7/CG/src/mol.js','utf8')+';global.M=M');
for(const an of [120,125.4,126.5,127]) for(const id of ['cb2','tb2']){const A=(j,i,k)=>null;const m=M.alk(id,1,function(j,i,k){if(j>1)return 0;const o=1-j;const C=x=>this.e[x]==='C';const other=i===o?k:k===o?i:-1;if(other<0)return 360-an-119;return C(other)?an:119;});
 const me=[0,1].map(c=>M.nb(m,c).filter(j=>j>1&&m.e[j]==='C')[0]);const res=[];
 for(const rot of [0,1]){const P=m.P.map(p=>p.slice());if(rot)me.forEach((q,c)=>{const S=M.side(m,c,q).filter(j=>j!==q);M.turn(P,S,c,q,Math.PI)});
 let d=9;const H=me.map(q=>M.nb(m,q).filter(j=>m.e[j]==='H'));H[0].forEach(a=>H[1].forEach(b=>{d=Math.min(d,M.len(M.sub(P[a],P[b])))}));
 const th=H[0].map(h=>(M.diedre(P,h,me[0],0,1)*180/Math.PI).toFixed(0));res.push(d.toFixed(2)+' ('+th+')');}
 console.log(an,id,'C1..C4',M.len(M.sub(m.P[me[0]],m.P[me[1]])).toFixed(2),'H..H',res.join(' | '));}
