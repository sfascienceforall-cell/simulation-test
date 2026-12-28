/* sort des sources des scènes tout ce qui s'affiche : configurations, Z_eff, molécules, passages d'un isomère à l'autre */
const fs=require('fs'),S='/home/claude/vague7/OC/src/',rd=f=>fs.readFileSync(S+f,'utf8'); global.window={LABC:null,SFA:null};
const aides=['labc.js','aid.js'].map(rd).join('\n'); const out={};
const el=new Function(aides+rd('com.js')+rd('elem.js')+rd('config.js').split('SFA.sim({')[0]+rd('tend.js').split('SFA.sim({')[0]+`
 var o={conf:{},ions:{},pl:{},se:{},tab:TAB,ion:ION,zeff:{},pair:PAIR,demo:[],libre:{}};
 for(var Z=1;Z<=36;Z++){o.conf[Z]=abrege(conf(Z,0)).map(function(a){return a[0]}).join(' ');o.pl[Z]=place(Z);o.se[Z]=seuls(conf(Z,0));(IONS[Z]||[]).forEach(function(q){o.ions[SY[Z]+chg(q)]=[Z,q,abrege(conf(Z,q)).map(function(a){return a[0]}).join(' '),seuls(conf(Z,q))]});
   [0].concat(IONS[Z]||[]).forEach(function(q){var L=libreCE(Z,q),e=etatA(L,L.T),w=conf(Z,q),ok=ORD.every(function(s){return (e.c[s.k]||0)===(w[s.k]||0)&&(e.w[s.k]||0)===(w[s.k]||0)});o.libre[SY[Z]+chg(q)]=[ok,L.T]})}
 for(var k in EL)o.zeff[k]=EL[k].z; var D0=demoCE();for(var t=0;t<D0.T;t+=0.05){var e=etatA(D0,t),n=0,k;for(k in e.w)n+=e.w[k];o.demo.push([+t.toFixed(2),e.Z,n,abrege(e.w).map(function(a){return a[0]}).join(' '),e.g?e.g.sm[0]:''])} o.demoT=D0.T; return o;`)();
Object.assign(out,el);
const is=new Function(aides+rd('dataIS.js')+rd('mol.js')+rd('rxb.js')+rd('draw.js')+rd('com.js')+rd('isom.js').split('SFA.sim({')[0]+`
 var o={FO:FO,mol:{},tr:[]};function m3(f,x){return M.relax(M.de(GEO[f+'_'+x]),0)}
 for(var f in FO)FO[f].L.forEach(function(a){var A=m3(f,a.k);o.mol[f+'_'+a.k]={e:A.e,b:A.b,P:A.P,n:a.n,T:a.T};FO[f].L.forEach(function(b){if(a===b)return;var B=M.relax(TR.range(A,m3(f,b.k)),0),E=TR.etapes(A,B);var q={F:[A].concat(E.K,[B]),e:B.e};q.F.forEach(function(m){m.ch={};m.al=null});var md=9;for(var u=0;u<=4;u+=0.1){var P=M.at(q,u).P;for(var i=0;i<P.length;i++)for(var j=0;j<i;j++){var lie=A.b.concat(B.b).some(function(z){return z[0]===i&&z[1]===j||z[0]===j&&z[1]===i});if(!lie)md=Math.min(md,M.len(M.sub(P[i],P[j])))}}o.tr.push({md:md,f:f,a:a.k,b:b.k,r:RE[lien(a,b)].t,e:B.e,b2:B.b,P:B.P,K:E.K.map(function(m){return m.P}),kb:E.K[0].b,bo:Object.keys(E.bouge).length})})});return o;`)();
out.is=is; const no=new Function(aides+rd('dataNO.js')+rd('mol.js')+rd('nomen.js').split('SFA.sim({')[0]+`return {G:GEO,M:MOLS};`)(); out.no=no;
fs.writeFileSync('/home/claude/vague7/OC/verif/dump.json',JSON.stringify(out)); console.log('ok',Object.keys(out.ions).length,'ions',is.tr.length,'passages');
