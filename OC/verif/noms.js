/* noms et relations : moteur de la page (SFAChem) contre les données des scènes */
const fs=require('fs'),R='/home/claude/sim-v7-OC/chimie/',S='/home/claude/vague7/OC/src/';
const h=fs.readFileSync(R+'isomerie-constitution/index.html','utf8'); const a=h.indexOf('const SFAChem = (() => {'), b=h.indexOf('</script>',a);
const F=new Function(h.slice(a,b).split('const SFADraw')[0]+';return SFAChem;')();
const src=f=>fs.readFileSync(S+f,'utf8');
const cut=(t,x,y)=>t.slice(t.indexOf(x),t.indexOf(y));
const D={BLUE:1,GREEN:2,RED:3};
const NO=new Function(src('dataNO.js')+';return GEO')(), MOLS=new Function('D',cut(src('nomen.js'),'var CL','SFA.sim({')+';return MOLS')(D);
const out={no:{},is:{}}; let ko=0;
for(const k in MOLS){const g=F.parseSmiles(NO[k].s.replace(/[@\[\]]/g,'')),r=F.nameGraph(g); const ok=r.name===MOLS[k].nom; if(!ok)ko++; out.no[k]={nom:MOLS[k].nom,s:NO[k].s,page:r.name,R:MOLS[k].R}; console.log(ok?'ok':'KO',k,MOLS[k].nom,'|',r.name,JSON.stringify(MOLS[k].R),'dif',MOLS[k].dif);}
const IS=new Function(src('dataIS.js')+';return GEO')(), Q=new Function('D',cut(src('isom.js'),'var FO','/* ---- passage')+';return {FO,lien}')(D);
for(const f in Q.FO){const L=Q.FO[f].L;for(const x of L){const g=F.parseSmiles(IS[f+'_'+x.k].s),r=F.nameGraph(g);if(r.name!==x.n){ko++;console.log('KO',x.n,r.name);}out.is[f+'_'+x.k]={nom:x.n,T:x.T,s:IS[f+'_'+x.k].s};}
 for(const x of L)for(const y of L){if(x===y)continue;const rel=F.relation(F.parseSmiles(IS[f+'_'+x.k].s),F.parseSmiles(IS[f+'_'+y.k].s));const m={pos:'position',cha:'chaine',fon:'fonction'}[Q.lien(x,y)];const p=(rel&&rel.type)||rel;if(p!==m){ko++;console.log('REL',x.n,y.n,m,JSON.stringify(rel));}}}
fs.writeFileSync('/home/claude/vague7/OC/verif/noms.json',JSON.stringify(out));console.log('écarts',ko);
