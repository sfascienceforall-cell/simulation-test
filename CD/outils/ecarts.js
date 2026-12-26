/* écarts entre entités dans les loupes (chapitre 6), code du lot chargé dans node avec un contexte de dessin factice */
const fs=require('fs'),S='/home/claude/vague7/CD/src/';
global.window=global; global.performance={now:()=>0};
const src=['labc.js','bkv.js','ucd.js','com06.js'].map(f=>fs.readFileSync(S+f,'utf8')).join('\n');
const h=new Function(src+'\nreturn {surface,X,D,EC,anionP,nh3P};')();
const ctx=new Proxy({canvas:{}},{get:(t,k)=>k in t?t[k]:(k==='measureText'?()=>({width:5}):k.startsWith('create')?()=>({addColorStop(){}}):()=>{}),set:(t,k,v)=>{t[k]=v;return true}});
function gap(E){let m=1e9,w='';for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(!E[i].m&&!E[j].m)continue;for(const a of E[i].c)for(const b of E[j].c){const g=Math.hypot(E[i].x+a[0]-E[j].x-b[0],E[i].y+a[1]-E[j].y-b[1])-a[2]-b[2];if(g<m){m=g;w=i+'-'+j}}}return [m,w]}
function fixe(E){let m=1e9;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(E[i].m||E[j].m)continue;for(const a of E[i].c)for(const b of E[j].c)m=Math.min(m,Math.hypot(E[i].x+a[0]-E[j].x-b[0],E[i].y+a[1]-E[j].y-b[1])-a[2]-b[2])}return m}
for (const r of [86,74]) for (const o of [{k:'Cl',mode:'lig',free:4},{k:'Cl',mode:'lig',free:6},{k:'C2O4',mode:'ac',ct:'2+',free:5,nh:j=>j<3?2:1},{k:'C2O4',mode:'ac',ct:'2+',free:2,nh:j=>1},{k:'CO3',mode:'ac',ct:'2+',free:5,nh:j=>2},{k:'OH',mode:'ac',ct:'2+',free:3,nh:j=>2},{k:'OH',mode:'ac',ct:'2+',free:0,nh:j=>0},{k:'C2O4',mode:'ac',ct:'2+',free:0,nh:j=>0}]){
  o.cat='#888888'; let mn=1e9,at='',n=0,low=0,jump=0,pr=null,ja='',st={};
  for(let f=0;f<=1.0001;f+=0.0025){const T=3+f*400*0.016;o.mem=st.mem;o.st=st;const E=h.surface(ctx,200,200,r,Math.min(1,f),T,o);const g=gap(E);n++;if(g[0]<1.9)low++;if(g[0]<mn){mn=g[0];at=f.toFixed(3)+' '+g[1]}
    if(pr)E.forEach(e=>{const q=pr[e.id];if(!q)return;const d=Math.hypot(e.x-q[0],e.y-q[1]);if(d>jump){jump=d;ja=f.toFixed(3)+' '+e.id}});pr={};E.forEach(e=>pr[e.id]=[e.x,e.y])}
  console.log(r,o.k,o.mode,'libres',o.free,'écart min',mn.toFixed(2),'à f =',at,'| part < 1,9 px :',(100*low/n).toFixed(0)+' %','| solide',fixe(h.surface(ctx,200,200,r,0,1,Object.assign({},o,{mem:null,st:null}))).toFixed(1),'| saut max',jump.toFixed(1),ja);
}
