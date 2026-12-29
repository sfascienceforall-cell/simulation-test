(function(){
/* Outils statistiques locaux (aucune dépendance externe) */
var ST = (function(){
  var T = {};
  T.rng = function(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  T.randn = function(r){ var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  T.erf = function(x){ var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  T.lgam = function(x){ var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  /* loi normale : cdf précise (fraction continue / série de Cody simplifiée via erfc de haute précision) */
  T.erfc = function(x){ var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
  T.ncdf = function(x){ return 0.5 * T.erfc(-x / Math.SQRT2); };
  T.npdf = function(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
  T.nppf = function(p){ var lo = -10, hi = 10; for (var i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (T.ncdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  function betacf(a, b, x){ var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; var h = d;
    for (var m = 1; m <= 300; m++){ var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; }
  T.betai = function(a, b, x){ if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(T.lgam(a + b) - T.lgam(a) - T.lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  T.tcdf = function(t, df){ var x = df / (df + t * t), p = 0.5 * T.betai(df / 2, 0.5, x); return t > 0 ? 1 - p : p; };
  T.tpdf = function(t, df){ return Math.exp(T.lgam((df + 1) / 2) - T.lgam(df / 2)) / Math.sqrt(df * Math.PI) * Math.pow(1 + t * t / df, -(df + 1) / 2); };
  T.tppf = function(p, df){ var lo = -200, hi = 200; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.gammp = function(a, x){ if (x <= 0) return 0; if (x < a + 1){ var ap = a, sum = 1 / a, del = sum; for (var n = 0; n < 500; n++){ ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return sum * Math.exp(-x + a * Math.log(x) - T.lgam(a)); }
    var b = x + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d; for (var i = 1; i < 500; i++){ var an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30; c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var dl = d * c; h *= dl; if (Math.abs(dl - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - T.lgam(a)) * h; };
  T.chi2cdf = function(x, k){ return T.gammp(k / 2, x / 2); };
  T.chi2pdf = function(x, k){ if (x <= 0) return 0; return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - T.lgam(k / 2)); };
  T.chi2ppf = function(p, k){ var lo = 0, hi = 500; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.chi2cdf(m, k) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.fcdf = function(f, d1, d2){ if (f <= 0) return 0; return T.betai(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); };
  T.fpdf = function(f, d1, d2){ if (f <= 0) return 0; return Math.exp(T.lgam((d1 + d2) / 2) - T.lgam(d1 / 2) - T.lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(f) - ((d1 + d2) / 2) * Math.log(1 + d1 * f / d2)); };
  T.mean = function(a){ var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; };
  T.sd = function(a){ var m = T.mean(a), s = 0; for (var i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m); return Math.sqrt(s / (a.length - 1)); };
  T.lfact = function(n){ return T.lgam(n + 1); };
  T.pval = function(p){ return p < 0.0001 ? "&lt; 0,0001" : S_fmt(p, 4); };
  function S_fmt(x, d){ return SFA.fmt(x, d); }
  /* remplissage sous une courbe entre xa et xb */
  T.fill = function(c, ax, f, xa, xb, color){ var ctx = c.ctx, n = 120; ctx.save(); ctx.beginPath(); ctx.moveTo(ax.X(xa), ax.Y(0));
    for (var i = 0; i <= n; i++){ var x = xa + (xb - xa) * i / n; ctx.lineTo(ax.X(x), ax.Y(f(x))); } ctx.lineTo(ax.X(xb), ax.Y(0)); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.restore(); };
  return T;
})();

var UI = SFA.st, P = SFA.draw.palette;
function lround(ps,n){ /* effectifs entiers de somme n (plus grands restes) */
  var raw=ps.map(function(p){ return p*n; }), fl=raw.map(Math.floor), rem=n-fl.reduce(function(a,b){ return a+b; },0), idx=raw.map(function(v,i){ return [v-Math.floor(v),i]; }).sort(function(a,b){ return b[0]-a[0]; });
  for(var i=0;i<rem;i++) fl[idx[i][1]]++; return fl; }
function chiCurve(c,S,stat,df,xmax){
  var ax=S.draw.axes(c,{x0:0,x1:xmax,y0:0,y1:df<=2?(df===1?0.8:0.55):0.3,xl:"χ²",stepY:0.1,t:24});
  var f=function(x){ return Math.min(df===1?0.8:5,ST.chi2pdf(Math.max(x,1e-6),df)); }, crit=ST.chi2ppf(0.95,df);
  S.draw.area(c,ax,f,Math.min(crit,xmax),xmax,P.red,0.25); if(stat<xmax) S.draw.area(c,ax,f,stat,xmax,P.mat,0.45);
  S.draw.fn(c,ax,f,P.ink,2.6);
  S.draw.line(c,ax.X(Math.min(stat,xmax)),ax.B,ax.X(Math.min(stat,xmax)),ax.T,P.mat,2.6);
  S.draw.line(c,ax.X(crit),ax.B,ax.X(crit),ax.T,P.red,1.6,[5,4]);
  S.draw.label(c,"seuil 5 % = "+S.fmt(crit,2),Math.min(ax.X(crit)+6,ax.R-4),ax.T+36,{align:ax.X(crit)>ax.R-120?"right":"left",size:11,color:P.red});
  S.draw.label(c,"χ² observé = "+S.fmt(stat,2),Math.min(ax.X(Math.min(stat,xmax))+(stat>crit?-8:8),ax.R-4),ax.T+12,{align:stat>crit?"right":"left",size:12,color:P.mat});
  return ax;
}

SFA.sim({
  id:"us-c09-chi2-adequation-mendel", ch:"c09", tag:"Classique",
  titre:"χ² d'adéquation : un croisement respecte-t-il 3:1, 1:2:1 ou 9:3:3:1 ?",
  resume:"Compare des effectifs de descendants aux proportions attendues ; lis χ², degrés de liberté et p-valeur.",
  but:"Choisis la proportion théorique et le nombre de descendants, puis éloigne les effectifs observés de la théorie (curseur, ou glisse la première barre bleue) : le χ² croît, la p-valeur chute.",
  aRetenir:"χ² = Σ (O − E)²/E, avec E = n × proportion théorique. Degrés de liberté = (nombre de classes − 1). On rejette le modèle si χ² dépasse la valeur critique (p &lt; 0,05).",
  piege:"Le test exige des effectifs théoriques ≥ 5 par classe. Un grand n rend le test sensible à des écarts minuscules. « Ne pas rejeter 3:1 » ne prouve pas que 3:1 est vrai.",
  build:function(k,S){
    var c=UI.canvas(k,230,.5,300), tb=UI.canvas(k,230,.5,300);
    var sc=k.seg("Proportion théorique",[["31","3:1"],["121","1:2:1"],["9331","9:3:3:1"]],"9331");
    var n=k.slider("Nombre de descendants n",20,2000,10,320,"");
    var e=k.slider("Écart à la théorie (en points de proportion)",0,15,0.5,5,"%");
    var ro=k.readouts(["χ²","Degrés de liberté","p-valeur","Décision (5 %)"]);
    var nt=k.note("","");
    var lay={};
    UI.drag(tb,function(){ return lay.hs||[]; },function(id,q){ var v=(lay.y0-q.y)/(lay.y0-lay.top)*lay.mx, th0=lay.th0; e.set(UI.clamp(Math.round((th0-v/n.value)*200)/2,0,15)); k.redraw(); });
    k.draw(function(){
      var eps=e.value/100, th, ob, names;
      if(sc.value==="31"){ th=[0.75,0.25]; ob=[0.75-eps,0.25+eps]; names=["dominant","récessif"]; }
      else if(sc.value==="121"){ th=[0.25,0.5,0.25]; ob=[0.25+eps/2,0.5-eps,0.25+eps/2]; names=["AA","Aa","aa"]; }
      else { th=[9/16,3/16,3/16,1/16]; ob=[9/16-eps,3/16+eps/3,3/16+eps/3,1/16+eps/3]; names=["A·B·","A·bb","aaB·","aabb"]; }
      var O=lround(ob,n.value), E=th.map(function(p){ return p*n.value; }), chi=0, minE=1e9, contrib=[];
      O.forEach(function(o,i){ var q=Math.pow(o-E[i],2)/E[i]; contrib.push(q); chi+=q; if(E[i]<minE) minE=E[i]; });
      var df=th.length-1, p=1-ST.chi2cdf(chi,df);
      c.clear(); chiCurve(c,S,chi,df,Math.max(12,Math.min(60,chi*1.3+4)));
      tb.clear(); var ctx=tb.ctx, top=34, y0=tb.H-34, w=(tb.W-40)/th.length, mx=Math.max.apply(null,O.concat(E))*1.12; lay.y0=y0; lay.top=top; lay.mx=mx; lay.th0=th[0]; lay.hs=[];
      ctx.strokeStyle=P.axis; ctx.beginPath(); ctx.moveTo(20,y0+.5); ctx.lineTo(tb.W-20,y0+.5); ctx.stroke();
      for(var i=0;i<th.length;i++){ var x=20+i*w, h1=O[i]/mx*(y0-top), h2=E[i]/mx*(y0-top);
        ctx.fillStyle=S.draw.tint(P.mat,.85); ctx.fillRect(x+w*0.1,y0-h1,w*0.38,h1); ctx.fillStyle=S.draw.tint(P.grey,.7); ctx.fillRect(x+w*0.52,y0-h2,w*0.38,h2);
        S.draw.text(tb,names[i],x+w/2,y0+16,{size:12,color:"#2c3a4e"}); S.draw.text(tb,String(O[i]),x+w*0.29,y0-h1-9,{size:11,color:P.mat}); S.draw.text(tb,S.fmt(E[i],1),x+w*0.71,y0-h2-9,{size:11,color:"#5f6b7a"});
        if(i===0){ lay.hs=[{id:0,x:x+w*0.29,y:y0-h1,r:20}]; S.draw.dot(tb,x+w*0.29,y0-h1,6.5,P.mat); } }
      S.draw.legend(tb,[[P.mat,"observé"],[S.draw.tint(P.grey,.8),"attendu"]],tb.W-8,6,{align:"right",box:false});
      UI.hint(tb,"glisse la 1re barre",tb.W/2,top-8,P.mat);
      ro.set(0,S.fmt(chi,2)); ro.set(1,df); ro.set(2,ST.pval(p)); ro.set(3,p<0.05?"modèle rejeté":"compatible");
      if(minE<5) nt.set("Effectif théorique minimal = "+S.fmt(minE,1)+" &lt; 5 : le test du χ² n'est plus fiable, regroupe des classes ou augmente n.","warn");
      else nt.set(p<0.05?"Les effectifs observés s'écartent trop du modèle : sous H₀, un tel écart serait rare (p &lt; 5 %).":"Écart compatible avec la fluctuation d'échantillonnage sous le modèle.",p<0.05?"warn":"ok");
    });
  }
});

SFA.sim({
  id:"us-c09-chi2-independance", ch:"c09", tag:"Classique · P1",
  titre:"χ² d'indépendance sur un tableau 2 × 2",
  resume:"Effectifs théoriques, χ², p-valeur et force de l'association, avec ou sans correction de Yates.",
  but:"Un facteur d'exposition (tabagisme) et une maladie. La mosaïque montre les 4 cases : bleue si elles contiennent plus de personnes que sous l'indépendance, rouge si moins. Glisse les poignées (part d'exposés, risques) et suis le χ².",
  aRetenir:"E<sub>ij</sub> = (total ligne × total colonne)/N ; χ² = Σ (O − E)²/E ; ν = (lignes − 1)(colonnes − 1) = 1 pour un 2 × 2. Le χ² mesure l'écart à l'indépendance ; le coefficient φ = √(χ²/N) mesure la force de l'association.",
  piege:"Un p très petit ne dit pas que l'association est forte (regarde φ ou le risque relatif). Si un effectif théorique est inférieur à 5, utilise le test exact de Fisher.",
  build:function(k,S){
    var m=UI.canvas(k,270,.6,340), c=UI.canvas(k,200,.42,260);
    var n=k.slider("Effectif total N",40,2000,10,400,"");
    var pe=k.slider("Part d'exposés (fumeurs)",0.1,0.9,0.05,0.4,"");
    var r1=k.slider("Risque chez les exposés",0,0.6,0.01,0.2,"");
    var r0=k.slider("Risque chez les non-exposés",0,0.6,0.01,0.12,"");
    var yt=k.toggle("Correction de continuité de Yates",false);
    var ro=k.readouts(["χ²","p-valeur","Force de l'association (phi)","Effectif théorique minimal"]);
    var tbl=k.note("","");
    var nt=k.note("","");
    var lay={}, YM=0.6;
    UI.drag(m,function(){ if(!lay.w) return []; var wE=lay.w*pe.value; return [{id:"d",x:lay.x0+wE,y:lay.y0-4,r:16},{id:"1",x:lay.x0+wE/2,y:lay.y0+lay.h*(r1.value/YM),r:16},{id:"0",x:lay.x0+wE+(lay.w-wE)/2,y:lay.y0+lay.h*(r0.value/YM),r:16}]; },
      function(id,q){ if(id==="d") pe.set(UI.clamp(Math.round((q.x-lay.x0)/lay.w*20)/20,0.1,0.9)); else (id==="1"?r1:r0).set(UI.clamp(Math.round((q.y-lay.y0)/lay.h*YM*100)/100,0,0.6)); k.redraw(); });
    k.draw(function(){
      var N=n.value, nE=Math.round(N*pe.value), nN=N-nE, a=Math.round(nE*r1.value), b=nE-a, cc=Math.round(nN*r0.value), d=nN-cc;
      var R1=a+b, R2=cc+d, C1=a+cc, C2=b+d, E=[[R1*C1/N,R1*C2/N],[R2*C1/N,R2*C2/N]], O=[[a,b],[cc,d]], chi=0, minE=1e9, i, j;
      for(i=0;i<2;i++) for(j=0;j<2;j++){ var dev=Math.abs(O[i][j]-E[i][j]); if(yt.value) dev=Math.max(0,dev-0.5); if(E[i][j]>0) chi+=dev*dev/E[i][j]; minE=Math.min(minE,E[i][j]); }
      var p=1-ST.chi2cdf(chi,1), phi=Math.sqrt(chi/N);
      tbl.set('<table style="border-collapse:collapse;width:100%;font-size:13px;text-align:center"><tr><th></th><th>Malades</th><th>Sains</th><th>Total</th></tr><tr><td><b>Exposés</b></td><td>'+a+' <small>(att. '+S.fmt(E[0][0],1)+')</small></td><td>'+b+' <small>(att. '+S.fmt(E[0][1],1)+')</small></td><td>'+R1+'</td></tr><tr><td><b>Non exposés</b></td><td>'+cc+' <small>(att. '+S.fmt(E[1][0],1)+')</small></td><td>'+d+' <small>(att. '+S.fmt(E[1][1],1)+')</small></td><td>'+R2+'</td></tr><tr><td><b>Total</b></td><td>'+C1+'</td><td>'+C2+'</td><td>'+N+'</td></tr></table>');
      /* mosaïque : couleur = résidu de Pearson */
      m.clear(); var ctx=m.ctx, x0=40, w=m.W-x0-14, y0=34, h=m.H-y0-70; lay.x0=x0; lay.w=w; lay.y0=y0; lay.h=h;
      var wE=w*nE/N, g=3;
      function cell(x,wd,yTop,hh,o,ex,txt){ var rs=ex>0?(o-ex)/Math.sqrt(ex):0, col=rs>=0?P.mat:P.red, al=Math.min(.85,.12+Math.abs(rs)*.22);
        ctx.fillStyle=S.draw.tint(col,al); ctx.fillRect(x,yTop,wd,hh); if(wd>40&&hh>38){ S.draw.text(m,txt+"  "+o,x+wd/2,yTop+hh/2-7,{size:12.5,color:P.ink}); S.draw.text(m,"attendu "+S.fmt(ex,1),x+wd/2,yTop+hh/2+9,{size:10.5,color:"#4a5a6e",weight:600}); } else if(wd>40&&hh>16){ S.draw.text(m,txt+" "+o+" (att. "+S.fmt(ex,1)+")",x+wd/2,yTop+hh/2,{size:11,color:P.ink}); } }
      var hM1=h*Math.min(1,r1.value/YM), hM0=h*Math.min(1,r0.value/YM);
      /* hauteur = risque (zoom 0–60 %) : zone malades en haut */
      cell(x0,wE-g,y0,hM1,a,E[0][0],"malades"); cell(x0,wE-g,y0+hM1,h-hM1,b,E[0][1],"sains");
      cell(x0+wE+g,w-wE-g,y0,hM0,cc,E[1][0],"malades"); cell(x0+wE+g,w-wE-g,y0+hM0,h-hM0,d,E[1][1],"sains");
      S.draw.text(m,"Exposés ("+nE+")",x0+wE/2,y0+h+14,{size:12,color:P.mat}); S.draw.text(m,"Non exposés ("+nN+")",x0+wE+(w-wE)/2,y0+h+14,{size:12,color:P.orange});
      S.draw.text(m,"part de malades (0 à 60 %)",x0-34,y0-14,{size:10.5,align:"left",color:"#6b7685"});
      S.draw.dot(m,x0+wE,y0-4,8,P.ink); S.draw.dot(m,x0+wE/2,y0+hM1,8,P.red); S.draw.dot(m,x0+wE+(w-wE)/2,y0+hM0,8,P.red);
      S.draw.legend(m,[[P.mat,"plus que sous indépendance"],[P.red,"moins que sous indépendance"]],m.W-8,m.H-40,{align:"right",box:false});
      c.clear(); chiCurve(c,S,chi,1,Math.max(10,Math.min(60,chi*1.3+3)));
      ro.set(0,S.fmt(chi,2)); ro.set(1,ST.pval(p)); ro.set(2,S.fmt(phi,3)); ro.set(3,S.fmt(minE,1));
      if(minE<5) nt.set("Effectif théorique &lt; 5 : approximation du χ² douteuse, utilise le test exact de Fisher.","warn");
      else if(p<0.05&&phi<0.1) nt.set("Association statistiquement significative mais faible (φ &lt; 0,1) : l'effectif est grand, l'effet est petit.","warn");
      else nt.set(p<0.05?"Les variables ne sont pas indépendantes (p &lt; 5 %).":"Indépendance non rejetée.",p<0.05?"ok":"");
    });
  }
});

SFA.sim({
  id:"us-c09-risque-relatif-odds-ratio", ch:"c09", tag:"Classique · P1",
  titre:"Risque relatif, odds ratio, différence de risques",
  resume:"Trois mesures d'association à partir d'un tableau 2 × 2 : quand l'OR ressemble au RR, et quand il s'en éloigne.",
  but:"Étude de cohorte : chaque grille compte 100 personnes (une pastille rouge = un malade). Règle le risque chez les non-exposés (aussi en glissant le point de la courbe), le risque relatif réel et l'effectif : l'OR s'éloigne du RR dès que la maladie devient fréquente.",
  aRetenir:"RR = (a/(a+b))/(c/(c+d)) ; OR = (a·d)/(b·c) ; DR = p₁ − p₀ ; NNT = 1/DR. OR ≈ RR seulement si la maladie est rare dans les deux groupes (risques inférieurs à environ 10 %). Un IC de RR ou d'OR qui contient 1 correspond à une association non significative.",
  piege:"Quand la maladie est fréquente, l'OR exagère l'association par rapport au RR. Dans une étude cas-témoins, seul l'OR est estimable.",
  build:function(k,S){
    var g=UI.canvas(k,170,.36,215), c=UI.canvas(k,250,.56,330);
    var p0=k.slider("Risque chez les non-exposés",0.01,0.8,0.01,0.1,"");
    var rr=k.slider("Risque relatif réel",0.2,5,0.05,2,"");
    var n=k.slider("Effectif par groupe",50,3000,10,500,"");
    var ro=k.readouts(["RR [IC 95 %]","OR [IC 95 %]","Différence de risques","NNT / NNH"]);
    var tbl=k.note("",""), nt=k.note("","");
    var lay={};
    UI.drag(c,function(){ if(!lay.ax) return []; var orf=lay.orf; return [{id:"p",x:lay.ax.X(p0.value),y:lay.ax.Y(orf(p0.value)),r:18}]; },function(id,q){ p0.set(UI.clamp(Math.round(lay.ax.ix(q.x)*100)/100,0.01,0.8)); k.redraw(); });
    k.draw(function(){
      var p1=Math.min(0.99,p0.value*rr.value), N=n.value, a=Math.round(N*p1), b=N-a, cc=Math.round(N*p0.value), d=N-cc;
      var RR=(a/N)/(cc/N), OR=(a*d)/(b*cc), seR=Math.sqrt(1/a-1/N+1/cc-1/N), seO=Math.sqrt(1/a+1/b+1/cc+1/d), dr=a/N-cc/N, z=1.96;
      tbl.set('<table style="border-collapse:collapse;width:100%;font-size:13px;text-align:center"><tr><th></th><th>Malades</th><th>Sains</th><th>Risque</th></tr><tr><td><b>Exposés</b></td><td>'+a+'</td><td>'+b+'</td><td>'+S.fmt(100*a/N,1)+' %</td></tr><tr><td><b>Non exposés</b></td><td>'+cc+'</td><td>'+d+'</td><td>'+S.fmt(100*cc/N,1)+' %</td></tr></table>');
      g.clear(); c.clear();
      /* deux grilles de 100 personnes */
      var gw=(g.W-30)/2, cs=Math.min(15,(g.H-40)/10,(gw-10)/10), ctx=g.ctx;
      [[p1,"Exposés",P.mat,0],[p0.value,"Non exposés",P.orange,1]].forEach(function(gr){ var x0=15+gr[3]*(gw+10)+(gw-cs*10)/2, nsick=Math.round(gr[0]*100);
        for(var i=0;i<100;i++){ var cx=x0+(i%10)*cs+cs/2, cy=24+Math.floor(i/10)*cs+cs/2, sick=i<nsick; ctx.beginPath(); ctx.arc(cx,cy,cs*0.36,0,6.2832); ctx.fillStyle=sick?P.red:S.draw.tint(P.grey,.42); ctx.fill(); }
        S.draw.label(g,gr[1]+" : "+nsick+" malades sur 100",x0+cs*5,10,{color:gr[2],size:11}); });
      var ax=S.draw.axes(c,{x0:0,x1:0.8,y0:0,y1:Math.max(6,rr.value*1.4),xl:"risque de base chez les non-exposés",yl:"mesure d'association",stepX:0.1,t:24}); lay.ax=ax;
      var orf=function(x){ var q=Math.min(0.999,x*rr.value); return (q/(1-q))/(x/(1-x)); }; lay.orf=orf;
      S.draw.line(c,ax.L,ax.Y(1),ax.R,ax.Y(1),"#c8d0dc",1.3);
      S.draw.fn(c,ax,function(){ return rr.value; },P.grey,2.2,[6,4]); S.draw.fn(c,ax,orf,P.red,3);
      S.draw.dot(c,ax.X(p0.value),ax.Y(orf(p0.value)),8,P.red); S.draw.dot(c,ax.X(p0.value),ax.Y(rr.value),6,P.grey);
      S.draw.legend(c,[[P.grey,"RR réel (constant)",1],[P.red,"OR correspondant"]],ax.R-4,ax.B-72,{align:"right"});
      S.draw.label(c,"OR = "+S.fmt(OR,2),ax.X(p0.value)+(p0.value>0.55?-12:12),ax.Y(orf(p0.value))-(OR>rr.value*1.02?14:-16),{color:P.red,size:11.5,align:p0.value>0.55?"right":"left"});
      UI.hint(c,"glisse le point",ax.X(0.5),ax.B-14,P.red);
      if(a>0&&cc>0&&b>0&&d>0){
        ro.set(0,S.fmt(RR,2)+" ["+S.fmt(Math.exp(Math.log(RR)-z*seR),2)+" ; "+S.fmt(Math.exp(Math.log(RR)+z*seR),2)+"]");
        ro.set(1,S.fmt(OR,2)+" ["+S.fmt(Math.exp(Math.log(OR)-z*seO),2)+" ; "+S.fmt(Math.exp(Math.log(OR)+z*seO),2)+"]");
      } else { ro.set(0,"—"); ro.set(1,"—"); }
      ro.set(2,S.fmt(100*dr,1)+" points"); ro.set(3,Math.abs(dr)<1e-9?"—":(dr>0?"NNH ":"NNT ")+S.fmt(1/Math.abs(dr),0));
      if(p0.value*rr.value>0.99) nt.set("Le risque chez les exposés est plafonné à 99 % (un risque ne dépasse pas 1).","warn");
      else if(Math.max(p1,p0.value)<=0.1) nt.set("Maladie rare dans les deux groupes : l'OR est très proche du RR.","ok");
      else nt.set("Maladie fréquente : l'OR s'éloigne du RR ("+S.fmt(OR,2)+" contre "+S.fmt(RR,2)+") et l'exagère.","warn");
    });
  }
});

/* aides de dessin des simulations refaites en vague 7 (29/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; propres à ce fichier */
var LX = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
  /* silhouette rapide (image gardée en mémoire), pour les foules : mêmes proportions que X.perso */
  var SP = {}, SN = 0; X.pion = function(ctx, x, y, r, col, al){ var dk = X.dk(ctx), q = Math.max(1.5, Math.round(r * 4) / 4), key = col + (dk ? "n" : "j") + q, s = SP[key], z = 4;
    if (!s){ if (++SN > 300){ SP = {}; SN = 1; } s = SP[key] = document.createElement("canvas"); s.width = s.height = Math.ceil(q * 4 + 4) * z; var g = s.getContext("2d"); g.scale(z, z); X.perso(g, q * 2 + 2, q * 1.3 + 2, q, X.nt(ctx, col), {bord: dk ? X.N.card : "#ffffff"}); }
    var k = r / q, w = s.width / z * k; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(s, x - (q * 2 + 2) * k, y - (q * 1.3 + 2) * k, w, w); ctx.restore(); };
  X.losange = function(ctx, x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); };
  /* fond de zone, transparent, le même de jour et de nuit */
  X.zone = function(ctx, x, y, w, h, col, a, r){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, r || 0); ctx.fillStyle = X.rgba(X.nt(ctx, col), a); ctx.fill(); }); };
  X.trait = function(ctx, x0, y0, x1, y1){ X.raw(ctx, function(){ X.line(ctx, [[x0, y0], [x1, y1]], X.dk(ctx) ? "#8a97aa" : "#5f6b7a", 1.5); }); };
  /* p-valeur arrondie à deux chiffres significatifs au moins (trois décimales), jamais « 0,000 » ni « 1,000 » */
  X.pv = function(p){ return p < 0.0001 ? " < 0,0001" : p >= 0.9995 ? (p > 0.99995 ? " = 1" : " > 0,999") : " ≈ " + X.fx(p, p < 0.001 ? 4 : p < 0.1 ? 3 : 2); };
})(LX);

(function(){
var D = LX;
/* refonte vague 7 (29/12/2026) : le tableau 2 × 2 est fait des 20 patients ; sous H₀, on refait les groupes au hasard (les patients changent de ligne, jamais de colonne) et on compte les guéris du groupe traité ; le χ² remplace ces barres par une courbe lisse */
var GR = 417;   /* graine de la démo : premiers mélanges variés, 1 000 mélanges tout près de la loi exacte (69 tableaux rares pour 69,8 attendus) : la note le dit */
SFA.sim({
  id:"us-c09-fisher-effectifs-faibles", ch:"c09", tag:"Original · petits effectifs",
  titre:"Test exact de Fisher contre χ² sur de petits effectifs",
  resume:"8 guéris sur 10 contre 3 sur 10 : on refait les groupes au hasard, mille fois, et la p-valeur se lit dans la pile. Le χ², lui, se trompe.",
  but:"Un petit essai fictif : chaque personnage est un patient, sa ligne est son groupe, sa colonne son résultat. Clique un patient pour changer son résultat, clique une barre pour lire sa probabilité, et redistribue les groupes au hasard. La p-valeur exacte de Fisher est comparée à celle du χ² (avec et sans Yates).",
  aRetenir:"Les marges étant fixées, le nombre de guéris dans le groupe traité suit, si H₀ est vraie, une loi hypergéométrique. La p-valeur bilatérale de Fisher additionne les probabilités des tableaux au plus aussi probables que celui observé. Utilise Fisher dès qu'un effectif théorique est inférieur à 5.",
  piege:"Le χ² sans correction a tendance à être trop optimiste sur de petits effectifs (p trop petite) ; Yates corrige en partie mais devient souvent conservateur. Et p = 0,07 ne veut pas dire « 7 % de chances que le traitement soit inefficace ».",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.6, st = {rg: [], from: [], ck: 9, cn: {}, tot: 0, file: 0, mel: 0, e: 1, ex: 1, cu: 0, ta: 0, th: 0, sel: null, T: 0, wake: 7, a: 9, hp: 0, qx: 0.3};
    function modif(){ stop(); vide(); st.sel = null; pose(); st.ck = 9; }
    var sa = k.slider("Traités guéris", 0, 25, 1, 8, "", modif), sb = k.slider("Traités non guéris", 0, 25, 1, 2, "", modif), sc = k.slider("Témoins guéris", 0, 25, 1, 3, "", modif), sd = k.slider("Témoins non guéris", 0, 25, 1, 7, "", modif);
    k.button("Refaire les groupes au hasard", function(){ stop(); if (def()) melange(Math.random, 0.6); }, true); k.button("1 000 fois", function(){ stop(); if (def()) st.file = 1000; }); k.button("Essai observé", function(){ stop(); vide(); pose(); st.ck = 9; });
    var co = k.toggle("Montrer la courbe du χ²", false, function(){ stop(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Fisher exact (bilatéral)", "χ² sans correction", "χ² avec Yates", "Effectif théorique minimal"]), nt = D.note(k);
    function vide(){ st.cn = {}; st.tot = 0; st.file = 0; st.mel = 0; }
    function def(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value; return A + B > 0 && C + E > 0 && A + C > 0 && B + E > 0; }
    /* st.rg[j] = 1 si le patient j est dans le groupe traité ; les C1 premiers patients sont guéris */
    function pose(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value, i; st.rg = []; for (i = 0; i < A + C; i++) st.rg.push(i < A ? 1 : 0); for (i = 0; i < B + E; i++) st.rg.push(i < B ? 1 : 0); st.from = st.rg.slice(); st.k = A; }
    function tirer(r, N, R1){ var a = [], i, z, t, o = []; for (i = 0; i < N; i++){ a.push(i); o.push(0); } for (i = 0; i < R1; i++){ z = i + Math.floor(r() * (N - i)); t = a[i]; a[i] = a[z]; a[z] = t; o[a[i]] = 1; } return o; }
    function gue(o, C1){ var s = 0; for (var i = 0; i < C1; i++) s += o[i]; return s; }
    function melange(r, dur){ var C1 = sa.value + sc.value; st.from = st.rg; st.rg = tirer(r, st.rg.length, sa.value + sb.value); st.k = gue(st.rg, C1); st.ck = 0; st.dur = dur; st.mel = 1; st.cn[st.k] = (st.cn[st.k] || 0) + 1; st.tot++; }
    function stop(){ if (demo.on){ vide(); pose(); st.ck = 9; } demo.stop(); st.a = 9; st.e = st.ex = st.ra = 1; st.th = 0; st.ta = 1; st.lo = 0; }
    /* loi hypergéométrique par produits exacts ; p de Fisher, χ² et χ² de Yates */
    function lc(n, r){ var s = 0; for (var i = 1; i <= r; i++) s += Math.log((n - r + i) / i); return s; }
    function calc(){ var A = sa.value, B = sb.value, C = sc.value, E = sd.value, o = {A: A, N: A + B + C + E, R1: A + B, R2: C + E, C1: A + C, C2: B + E, P: {}, p: 0, mx: 0}, x; o.lo = Math.max(0, o.C1 - o.R2); o.hi = Math.min(o.R1, o.C1); for (x = o.lo; x <= o.hi; x++){ o.P[x] = Math.exp(lc(o.C1, x) + lc(o.C2, o.R1 - x) - lc(o.N, o.R1)); o.mx = Math.max(o.mx, o.P[x]); }
      o.ex = {}; for (x = o.lo; x <= o.hi; x++) if (o.P[x] <= o.P[A] * (1 + 1e-9)){ o.ex[x] = 1; o.p += o.P[x]; } o.p = Math.min(1, o.p); o.E = o.R1 * o.C1 / o.N; o.sd = Math.sqrt(o.R1 * o.R2 * o.C1 * o.C2 / o.N) / o.N; var z = Math.abs(A - o.E) / o.sd, zy = Math.max(0, Math.abs(A - o.E) - 0.5) / o.sd; o.px = 2 * (1 - UI.Phi(z)); o.py = Math.min(1, 2 * (1 - UI.Phi(zy))); o.mE = Math.min(o.R1 * o.C1, o.R1 * o.C2, o.R2 * o.C1, o.R2 * o.C2) / o.N; return o; }
    /* ---- démo : mélanges préparés une fois, tout l'état se déduit du temps t ---- */
    var TM = [4.7, 6, 7.2, 8.1, 8.7, 9.1, 9.4, 9.7], T1 = 10, T2 = 12, U = [], X0;
    function prep(){ sa.set(8); sb.set(2); sc.set(3); sd.set(7); X0 = calc(); var r = ST.rng(GR), i; U = []; for (i = 0; i < 1000; i++) U.push(tirer(r, 20, 10)); X0.fr = 0; U.forEach(function(o){ if (X0.ex[gue(o, 11)]) X0.fr++; }); }
    function start(){ sa.set(8); sb.set(2); sc.set(3); sd.set(7); co.set(false); st.sel = null; drive(0); }
    function drive(t){ var q = -1, i, z; pose(); st.a = t; st.cn = {}; TM.forEach(function(v, j){ if (t >= v) q = j; }); if (t >= T1) q = Math.min(999, 7 + Math.floor(D.u(t, T1, T2) * 993)); st.mel = q >= 0 ? 1 : 0; if (t > T2 + 0.2){ st.mel = 0; } else if (q >= 0){ st.from = q ? U[q - 1] : st.rg; st.rg = U[q]; st.k = gue(st.rg, 11); st.ck = q < 8 ? t - TM[q] : 9; st.dur = q < 3 ? 0.8 : 0.25; }
      if (!st.mel) st.ck = 9; for (i = 0; i <= q; i++){ if (i === q && q < 8 && t - TM[q] < (q < 3 ? 0.95 : 0.28)) break; z = gue(U[i], 11); st.cn[z] = (st.cn[z] || 0) + 1; } st.tot = i > q ? q + 1 : i; st.ra = D.u(t, 12.2, 12.6); st.e = st.ex = D.u(t, 14.6, 15); st.cu = D.ease(D.u(t, 17.6, 19)); st.ta = D.u(t, 19.2, 19.6); st.lo = D.ease(D.u(t, 21.8, 22.4)) * (1 - D.u(t, 27.8, 28.2)); st.th = D.u(t, 25, 25.5) - D.u(t, 27.7, 28.1); co.set(t > 17.4); }
    function p3(p){ return D.pv(p).replace(/^ (≈|=) /, "").replace(/^ /, ""); }
    function titre(t){ return D.titre(t, [[0, "8 guéris sur 10, contre 3 sur 10", ["le traitement a-t-il un effet, ou est-ce le hasard ?", "un effet du traitement, ou le hasard ?"]],
        [2.4, "Supposons qu'il ne fasse rien", ["H_{0} : chacun aurait eu le même résultat dans l'autre groupe", "H_{0} : même résultat dans l'autre groupe"]],
        [4.6, "On refait les groupes au hasard", ["les patients changent de ligne, jamais de colonne", "on change de ligne, pas de colonne"]],
        [8.1, "Mille fois de suite", ["on note chaque fois le nombre de guéris chez les traités", "on compte les guéris chez les traités"]],
        [12.2, [[X0.fr + " sur 1 000 aussi rares", D.RED]], ["mélanges au moins aussi rares que l'essai observé, en rouge", "au moins aussi rares que l'observé"]],
        [14.6, [["p ≈ " + p3(X0.p) + " : non significatif", D.RED]], ["calcul exact de Fisher, au seuil de 5 %", "Fisher, au seuil de 5 %"]],
        [17.4, "Et le test du χ² ?", ["il remplace les barres par une courbe lisse"]],
        [19.2, [["χ² : p ≈ " + p3(X0.px) + ", significatif !", D.VI]], ["l'aire sous la courbe au-delà de 8, et son symétrique", "l'aire au-delà de 8, et son symétrique"]],
        [21.8, "Le χ² coupe la barre du 8 en deux", ["la correction de Yates repart de 7,5 : p ≈ " + p3(X0.py), "Yates repart de 7,5 : p ≈ " + p3(X0.py)]],
        [24.9, [["Trop peu de patients pour le χ²", D.OTX]], ["effectif théorique : 10 × 9/20 = 4,5, plus petit que 5", "effectif théorique 4,5 < 5"]],
        [27.8, [["Fisher : non significatif", D.RED]], ["0,070 > 0,05 ; le χ² donnait 0,025"]]]); }
    /* ---- gestes : patient, barre ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), j = -1, b = null; if (st.ck > 1) (G.pt || []).forEach(function(q, i){ if (Math.abs(q[0] - p.x) < G.rp * 1.85 && p.y > q[1] - G.rp * 1.4 && p.y < q[1] + G.rp * 2.7) j = i; }); if (j < 0 && G.ax && p.y > G.ax.T && p.y < G.ax.B + 22 && p.x > G.ax.L && p.x < G.ax.R) b = Math.floor((p.x - G.ax.L) / G.lb) + G.lo;
      if (type === "move"){ c.cv.style.cursor = j >= 0 || b != null ? "pointer" : "default"; return; }
      if (type === "down"){ if (j >= 0){ stop(); var trt = st.rg[j], gu = j < sa.value + sc.value; if (st.mel){ vide(); pose(); } else { var X = [[sc, sd], [sa, sb]][trt], q = gu ? X : [X[1], X[0]]; if (q[1].value < 25){ q[0].set(q[0].value - 1); q[1].set(q[1].value + 1); } vide(); st.sel = null; pose(); } st.ck = 9; } else if (b != null){ stop(); st.sel = st.sel === b ? null : b; } }
      k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, ok = def(), o = ok ? calc() : null, bouge = !on && st.mel && !st.file && st.ck < st.dur, CN = st.cn, TOT = st.tot, FR = 0, h, i, j, VT = "#8597ae", N = st.rg.length, C1 = sa.value + sc.value;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!ok) D.head(ctx, W, "Test non défini", ["une ligne ou une colonne du tableau est vide"]);
      else if (bouge) D.head(ctx, W, [["On refait les groupes", D.BLUE]], ["chaque patient garde son résultat et change de groupe au hasard", "chacun garde son résultat"]);
      else if (st.mel && TOT === 1) D.head(ctx, W, [["Mélange : " + st.k + (st.k > 1 ? " guéris" : " guéri") + " chez les traités", D.BLUE]], ["essai observé : " + o.A + " ; p de Fisher" + D.pv(o.p)]);
      else if (st.mel){ Object.keys(CN).forEach(function(z){ if (o.ex[z]) FR += CN[z]; }); D.head(ctx, W, [[D.fx(FR, 0) + " sur " + D.fx(TOT, 0) + " aussi rares", D.RED]], ["mélanges au moins aussi rares que l'observé ; calcul exact : p" + D.pv(o.p), "au moins aussi rares ; exact : p" + D.pv(o.p)]); }
      else D.head(ctx, W, [["Fisher : p" + D.pv(o.p), D.RED]], ["χ² : p" + D.pv(o.px) + " ; avec Yates : p" + D.pv(o.py) + " ; effectif théorique min. " + D.nz(o.mE, 2), "χ² : p" + D.pv(o.px) + " ; Yates : p" + D.pv(o.py)]);
      if (bouge){ CN = {}; Object.keys(st.cn).forEach(function(z){ CN[z] = st.cn[z] - (+z === st.k ? 1 : 0); }); TOT = st.tot - 1; }
      /* ---- le tableau 2 × 2 fait de patients ---- */
      var y0 = 90, hA = 238, gl = mob ? 62 : 74, gr = mob ? 32 : 44, x0 = 14 + gl, cw = (W - 28 - gl - gr) / 2, yt = y0 + 40, rh = 79, R1 = sa.value + sb.value, cell = [[0, 0], [0, 0]], mxc = 1, tb = [[sa.value, sb.value], [sc.value, sd.value]]; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, st.mel ? ["mélange", "mélange"] : ["observé", "observé"], 22, y0 + 20, gl - 8, {s: 13, w: 700, c: st.mel ? D.BLUE : D.MUT, a: "left"}); D.T(ctx, "guéris", x0 + cw / 2, y0 + 20, {s: 14.5, w: 800, c: D.GREEN}); D.T(ctx, "non guéris", x0 + cw * 1.5, y0 + 20, {s: 14.5, w: 800, c: D.MUT}); D.T(ctx, "total", W - 16 - gr / 2, y0 + 20, {s: 13, w: 700, c: D.MUT});
      [["traités", D.BLUE], ["témoins", D.OTX]].forEach(function(q, a){ var y = yt + a * (rh + 6); D.zone(ctx, 14, y, W - 28, rh, q[1], dk ? 0.13 : 0.07, 9); D.T(ctx, q[0], 22, y + rh / 2, {s: mob ? 13 : 15, w: 800, c: q[1], a: "left"}); for (j = 0; j < 2; j++) D.raw(ctx, function(){ D.rr(ctx, x0 + j * cw + 3, y + 4, cw - 6, rh - 8, 7); ctx.fillStyle = dk ? "rgba(13,20,33,.45)" : "rgba(255,255,255,.82)"; ctx.fill(); }); D.T(ctx, a ? N - R1 : R1, W - 16 - gr / 2, y + rh / 2, {s: 17, w: 800}); });
      var yT = yt + 2 * rh + 6 + 17; D.fit(ctx, ["total", "total"], 22, yT, gl - 8, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, C1, x0 + cw / 2, yT, {s: 17, w: 800}); D.T(ctx, N - C1, x0 + cw * 1.5, yT, {s: 17, w: 800}); D.T(ctx, N, W - 16 - gr / 2, yT, {s: 17, w: 800});
      /* places dans les cases : grille régulière, la même taille partout */
      function cases(rg){ var n = [[0, 0], [0, 0]], q = []; for (var i = 0; i < N; i++){ var a = rg[i] ? 0 : 1, b = i < C1 ? 0 : 1; q.push([a, b, n[a][b]++]); } return {q: q, n: n}; }
      var fr = cases(st.from), to = cases(st.rg), u = D.clamp(st.ck / (st.dur || 0.6), 0, 1); [fr, to].forEach(function(z){ z.n.forEach(function(q){ mxc = Math.max(mxc, q[0], q[1]); }); }); mxc = Math.max(mxc, Math.min(R1, C1), Math.min(N - R1, C1), Math.min(R1, N - C1), Math.min(N - R1, N - C1));
      var lw = cw - (mob ? 32 : 38), lh = rh - 14, r = 8.6; for (; r > 2; r -= 0.1) if (Math.floor(lw / (r * 3.7)) * Math.floor(lh / (r * 3.7)) >= mxc) break; var nc = Math.max(1, Math.floor(lw / (r * 3.7))); G.pt = []; G.rp = r;
      function lieu(q, n){ var nl = Math.ceil(n[q[0]][q[1]] / nc), col = q[2] % nc, lig = Math.floor(q[2] / nc); return [x0 + q[1] * cw + (mob ? 28 : 33) + (col + 0.5) * lw / nc, yt + q[0] * (rh + 6) + rh / 2 + (lig - (nl - 1) / 2) * r * 3.7 - r * 0.75]; }
      var kk = u >= 0.5 ? to.n : fr.n; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++){ D.T(ctx, kk[i][j], x0 + j * cw + (mob ? 16 : 19), yt + i * (rh + 6) + rh / 2, {s: kk[i][j] > 9 ? (mob ? 15 : 18) : mob ? 19 : 23, w: 800, c: j ? D.INK : D.GREEN}); if (st.th > 0.5 && ok){ var et = (i ? N - R1 : R1) * (j ? N - C1 : C1) / N, xc = x0 + j * cw + (mob ? 28 : 33) + lw / 2; ctx.save(); ctx.globalAlpha = 2 * st.th - 1; D.T(ctx, "théorique", xc, yt + i * (rh + 6) + rh / 2 - 11, {s: 13, w: 700, c: et < 5 ? D.RED : D.MUT}); D.T(ctx, D.nz(et, 1), xc, yt + i * (rh + 6) + rh / 2 + 9, {s: 20, w: 800, c: et < 5 ? D.RED : D.INK}); ctx.restore(); } }
      for (i = 0; i < N; i++){ var p0 = lieu(fr.q[i], fr.n), p1 = lieu(to.q[i], to.n), e = D.ease(u), al = on ? D.u(st.a, 0.05 + i * 0.075, 0.35 + i * 0.075) : 1, sx = fr.q[i][0] !== to.q[i][0] ? Math.sin(Math.PI * e) * ((i % 2) * 2 - 1) * r * 1.6 : 0, x = D.lerp(p0[0], p1[0], e) + sx, y = D.lerp(p0[1], p1[1], e) - (1 - al) * 12; G.pt.push(p1); if (al > 0){ if (on && t > 2.6 && t < 4.4 && i < C1) D.appel(ctx, x, y + r * 0.7, r * 1.8, D.GREEN, t * 0.9); D.pion(ctx, x, y, r, i < C1 ? D.GREEN : VT, al * D.clamp(1 - 2 * st.th, 0, 1)); } }
      if (!on && !st.mel && N) D.appel(ctx, G.pt[0][0], G.pt[0][1] + r * 0.7, r * 1.9, D.GREEN, st.T);
      /* ---- distribution du nombre de guéris chez les traités ---- */
      var yb = y0 + hA + 8, hB = 610 - yb; D.card(ctx, 10, yb, W - 20, hB); G.ax = null;
      if (!ok){ D.T(ctx, "Donne au moins un patient à chaque ligne", W / 2, yb + 110, {s: 14, w: 700, c: D.MUT}); D.T(ctx, "et à chaque colonne.", W / 2, yb + 132, {s: 14, w: 700, c: D.MUT}); }
      else { var nb = o.hi - o.lo + 1, L = 24, R = W - 24, T = yb + 74, B = 610 - 82, w = (R - L) / nb, X = function(v){ return L + (v - o.lo + 0.5) * w; }, ym = Math.max(o.mx * 1.1, 0.4 / o.sd * 1.02), Yp = function(v){ return B - v / ym * (B - T); }, v, tr = on ? st.ex : 1, vex = on ? st.e : 1, lp = on ? st.lo : 0; G.ax = {L: L, R: R, T: T, B: B}; G.lb = w; G.lo = o.lo;
        D.fit(ctx, ["nombre de guéris chez les traités, si H_{0} est vraie", "guéris chez les traités, si H_{0} est vraie", "guéris chez les traités, sous H_{0}"], 22, yb + 18, W - 44 - (st.cu > 0 ? mob ? 28 : 112 : 0), {s: 13.5, w: 800, a: "left"});
        /* légende : seulement ce qui est dessiné */
        var lx = 22, ly = yb + 38, Lg = [], mel = D.fx(TOT, 0) + (TOT > 1 ? " mélanges" : " mélange"); if (TOT) Lg.push([D.BLUE, [mel], 0]); if (vex > 0) Lg.push([dk ? "#5a6f90" : "#a9b8cb", ["loi exacte (hypergéométrique)", "loi exacte"], 1]); if (vex > 0 && tr > 0 || on && st.ra > 0) Lg.push([D.nt(ctx, D.RED), ["au moins aussi rares", "aussi rares"], 1]);
        var court = Lg.reduce(function(a, q){ return a + D.tw(ctx, q[1][0], 12.5, 700) + 30; }, 0) > W - 34 ? 1 : 0; Lg.forEach(function(q){ if (q[2]) D.raw(ctx, function(){ D.rr(ctx, lx, ly - 5, 11, 11, 2.5); ctx.fillStyle = q[0]; ctx.fill(); }); else if (TOT <= 12 || vex <= 0) D.zone(ctx, lx, ly - 5, 11, 11, D.BLUE, 1, 2.5); else D.line(ctx, [[lx, ly], [lx + 12, ly]], q[0], 2.6); lx += 17 + D.T(ctx, q[1][Math.min(court, q[1].length - 1)], lx + 17, ly + 0.5, {s: 12.5, w: 700, c: D.INK, a: "left"}) + (court ? 9 : 13); });
        if (on && t < TM[0] + 0.95){ ctx.save(); ctx.globalAlpha = D.u(t, 0.4, 0.9) * (1 - D.u(t, TM[0] + 0.5, TM[0] + 0.9)); D.fit(ctx, ["combien de guéris chez les traités,", "combien de guéris chez les traités,"], W / 2, yb + 84, W - 50, {s: 15.5, w: 800, c: D.MUT}); D.T(ctx, "par le seul hasard ?", W / 2, yb + 105, {s: 15.5, w: 800, c: D.MUT}); ctx.restore(); }
        /* loi exacte : barres pleines ; mélanges : briques bleues */
        for (v = o.lo; v <= o.hi; v++){ var q = o.P[v], f = TOT ? (CN[v] || 0) / TOT : 0, xx = X(v), ww = Math.max(2, w - (nb > 20 ? 1.5 : 5)), rare = o.ex[v] && tr > 0;
          if (vex > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = vex; var cb = rare ? D.nt(ctx, D.RED) : dk ? "#5a6f90" : "#a9b8cb"; ctx.fillStyle = D.lin(ctx, 0, Yp(q), 0, B, [[0, D.shade(cb, 0.14)], [1, D.shade(cb, -0.06)]]); D.rr(ctx, xx - ww / 2, Yp(q), ww, B - Yp(q), Math.min(3, ww / 4, (B - Yp(q)) / 2)); ctx.fill(); ctx.restore(); });
          if (f > 0){ var few = TOT <= 12, hf = few ? CN[v] * 11 : Math.min(B - T + 14, f / ym * (B - T)); if (few) for (i = 0; i < CN[v]; i++) D.raw(ctx, function(){ D.rr(ctx, xx - ww / 2 + 1, B - (i + 1) * 11 + 1, ww - 2, 9.4, 2); ctx.fillStyle = D.nt(ctx, D.BLUE); ctx.fill(); }); else if (vex < 1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 1 - vex; ctx.fillStyle = D.nt(ctx, on && o.ex[v] && st.ra > 0 ? D.mix(D.BLUE, D.RED, st.ra) : D.BLUE); ctx.fillRect(xx - ww / 2 + 1, B - hf, ww - 2, hf); ctx.restore(); }); if (!few && vex > 0){ ctx.save(); ctx.globalAlpha = vex; D.line(ctx, [[xx - ww / 2 - 1, B - hf], [xx + ww / 2 + 1, B - hf]], D.BLUE, 2.4); ctx.restore(); } }
          var pas = Math.ceil(17 / w); if ((v - o.lo) % pas === 0 && Math.abs(v - o.A) >= pas || v === o.A) D.T(ctx, v, xx, B + 14, {s: v === o.A ? 16 : 13, w: v === o.A ? 800 : 600, c: v === o.A ? D.RED : D.MUT}); }
        D.trait(ctx, L - 6, B, R + 6, B);
        /* χ² : courbe normale de même centre, écart-type calculé sous H₀ */
        if (st.cu > 0){ var C = [], z, xm = o.lo - 0.5, xM = D.lerp(xm, o.hi + 0.5, st.cu), gf = function(z){ return UI.phi((z - o.E) / o.sd) / o.sd; }, XX = function(z){ return L + (z - o.lo + 0.5) * w; }; for (i = 0; i <= 100; i++){ z = xm + (xM - xm) * i / 100; C.push([XX(z), Yp(gf(z))]); }
          if (st.ta > 0){ var dA = Math.abs(o.A - o.E); if (dA > 1e-9) [[xm, o.E - dA], [o.E + dA, o.hi + 0.5]].forEach(function(s){ if (s[1] <= s[0]) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.42 * st.ta; ctx.beginPath(); ctx.moveTo(XX(s[0]), B); for (var i = 0; i <= 40; i++){ var z = s[0] + (s[1] - s[0]) * i / 40; ctx.lineTo(XX(z), Yp(gf(z))); } ctx.lineTo(XX(s[1]), B); ctx.closePath(); ctx.fillStyle = D.nt(ctx, D.VI); ctx.fill(); ctx.restore(); }); [o.E - dA, o.E + dA].forEach(function(z){ if (z > xm && z < o.hi + 0.5) D.line(ctx, [[XX(z), B], [XX(z), Yp(gf(z)) - 6]], D.VI, 2.4); }); }); }
          D.line(ctx, C, D.VI, 3); }
        /* étiquettes : tableau observé, probabilité d'une barre ; posées au-dessus des barres et de la courbe, décalées du côté où elles sont le plus bas */
        if ((!st.mel || !on || t > T2) && !(lp > 0 || on && t < 1.9) && (st.sel == null || st.sel === o.A)) etiq(st.sel === o.A ? "P(" + o.A + ")" + D.pv(o.P[o.A]) : "observé : " + o.A, o.A, D.RED);
        if (st.sel != null && st.sel !== o.A && o.P[st.sel] != null) etiq("P(" + st.sel + ")" + D.pv(o.P[st.sel]), st.sel, o.ex[st.sel] ? D.RED : D.INK);
        function toit(x0, x1){ var y = B, z, i, zz; for (z = o.lo; z <= o.hi; z++) if (X(z) + w / 2 > x0 && X(z) - w / 2 < x1){ if (vex > 0) y = Math.min(y, Yp(o.P[z])); if (TOT > 12) y = Math.min(y, B - (CN[z] || 0) / TOT / ym * (B - T)); else if (TOT) y = Math.min(y, B - (CN[z] || 0) * 11); } if (st.cu > 0) for (i = 0; i <= 12; i++){ zz = D.lerp(x0, x1, i / 12); zz = (zz - L) / w + o.lo - 0.5; y = Math.min(y, Yp(UI.phi((zz - o.E) / o.sd) / o.sd)); } return y; }
        function etiq(s, v, col){ var wt = D.tagW(ctx, s, 13.5), xe = 0, by = -1; [0, 1, -1].forEach(function(q){ var x = D.clamp(X(v) + q * (wt / 2 - Math.min(w / 2, 14)), 20 + wt / 2, W - 20 - wt / 2), y = toit(x - wt / 2 - 4, x + wt / 2 + 4); if (Math.abs(x - X(v)) <= wt / 2 + 2 && y > by + 3){ by = y; xe = x; } }); var ye = Math.max(yb + 60, by - 19), yh = toit(X(v) - 1, X(v) + 1); if (yh - ye > 16) D.line(ctx, [[X(v), ye + 11], [X(v), yh - 2]], col, 1.3, [3, 3]); D.tag(ctx, s, xe, ye, {s: 13.5, c: col}); }
        if (st.cu > 0) D.T(ctx, mob ? "χ²" : "courbe du χ²", W - 22, yb + 18, {s: 13.5, w: 800, c: D.VI, a: "right"});
        /* loupe sur la barre observée : le χ² ne prend que la moitié droite de la barre */
        if (lp > 0){ var xl = X(o.A - 0.5) - 6, wl = R + 4 - xl, hl = 122 * lp, yl = B - 19 - hl, z0 = o.A - 0.8, ez = wl / 2.3, XL = function(z){ return xl + (z - z0) * ez; }, bl = yl + hl - 22, YL = function(v){ return bl - v / (o.P[o.A] * 1.5) * (hl - 52); }; [[xl + 8, X(o.A) - w / 2], [xl + wl - 8, X(o.A) + w / 2]].forEach(function(q){ D.line(ctx, [[q[0], yl + hl - 2], [q[1], Yp(o.P[o.A]) - 1]], D.INK, 1.2, [3, 3]); }); D.card(ctx, xl, yl, wl, hl, 9); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.4; D.rr(ctx, xl + 0.5, yl + 0.5, wl - 1, hl - 1, 9); ctx.stroke();
          if (lp > 0.95){ ctx.save(); D.rr(ctx, xl + 2, yl + 2, wl - 4, hl - 4, 8); ctx.clip(); D.raw(ctx, function(){ for (z = o.A; z <= o.hi; z++){ var cr = D.nt(ctx, D.RED); ctx.fillStyle = D.rgba(cr, 0.85); ctx.fillRect(XL(z - 0.46), YL(o.P[z]), 0.92 * ez, bl - YL(o.P[z])); } ctx.fillStyle = D.rgba(D.nt(ctx, D.VI), 0.55); ctx.beginPath(); ctx.moveTo(XL(o.A), bl); for (i = 0; i <= 40; i++){ z = o.A + 1.7 * i / 40; ctx.lineTo(XL(z), YL(gf(z))); } ctx.lineTo(XL(o.A + 1.7), bl); ctx.closePath(); ctx.fill(); }); C = []; for (i = 0; i <= 50; i++){ z = z0 + 2.5 * i / 50; C.push([XL(z), YL(gf(z))]); } D.line(ctx, C, D.VI, 2.8); D.line(ctx, [[XL(o.A), bl], [XL(o.A), yl + 38]], D.VI, 2, [4, 3]); D.trait(ctx, xl, bl, xl + wl, bl); ctx.restore();
            D.T(ctx, D.nz(o.A - 0.5, 1), XL(o.A - 0.5) + (wl < 122 ? 4 : 0), bl + 11, {s: 12.5, w: 700, c: D.RED}); D.T(ctx, o.A, XL(o.A) + (wl < 122 ? 3 : 0), bl + 11, {s: 13, w: 800, c: D.VI}); if (wl < 122){ D.T(ctx, "part", xl + wl - 9, yl + 14, {s: 12.5, w: 800, c: D.VI, a: "right"}); D.T(ctx, "du χ²", xl + wl - 9, yl + 29, {s: 12.5, w: 800, c: D.VI, a: "right"}); } else if (wl < 170){ D.T(ctx, "compté par", xl + wl - 9, yl + 14, {s: 12.5, w: 800, c: D.VI, a: "right"}); D.T(ctx, "le χ²", xl + wl - 9, yl + 29, {s: 12.5, w: 800, c: D.VI, a: "right"}); } else D.T(ctx, "compté par le χ²", xl + wl - 9, yl + 15, {s: 13, w: 800, c: D.VI, a: "right"}); } }
        /* les trois p-valeurs */
        var W3 = (W - 36) / 3; D.raw(ctx, function(){ D.line(ctx, [[22, 610 - 53], [W - 22, 610 - 53]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); [["p de Fisher", o.p, D.RED, 4.6, 14.6], ["p du χ²", o.px, D.VI, 17.4, 19.2], ["p avec Yates", o.py, D.INK, 21.8, 21.8]].forEach(function(q, z){ if (on && t < q[3]) return; var x = 18 + W3 * (z + 0.5), su = !on || t >= q[4]; D.T(ctx, q[0], x, 610 - 40, {s: 13, w: 700, c: D.MUT}); D.T(ctx, su ? D.pv(q[1]).slice(1) : "?", x, 610 - 22, {s: 16.5, w: 800, c: su ? q[2] : D.MUT}); }); }
      V.end();
      if (!ok){ for (i = 0; i < 4; i++) ro.set(i, "—"); nt("Une ligne ou une colonne est vide : le test n'est pas défini.", "warn"); return; }
      var hh = function(p){ return D.pv(p).slice(1).replace("≈ ", "").replace("= ", "").replace("<", "&lt;").replace(">", "&gt;"); }; ro.set(0, !on || t >= 14.6 ? hh(o.p) : "—"); ro.set(1, !on || t >= 19.2 ? hh(o.px) : "—"); ro.set(2, !on || t >= 21.8 ? hh(o.py) : "—"); ro.set(3, !on || t >= 24.9 ? D.fx(o.mE, 2) : "—");
      var def0 = "p de Fisher = probabilité, si H₀ est vraie (traitement sans effet, marges fixées), d'un tableau au plus aussi probable que celui observé (barres rouges)."; if (on) nt("Données fictives. " + def0 + " Dans la démo, les 1 000 mélanges sont toujours les mêmes" + (t < 14.6 ? "." : ", choisis pour tomber tout près du calcul (" + X0.fr + " pour " + D.fx(1000 * X0.p, 1) + " attendus). Au hasard, tu obtiendras le plus souvent entre 54 et 86. Non significatif ne veut pas dire « sans effet » : 10 patients par groupe, c'est trop peu pour trancher."));
      else { var fr2 = 0, pet = o.p >= 0.05 ? " Non significatif ne veut pas dire « sans effet »" + (o.N <= 40 ? " : avec si peu de patients, on ne peut pas trancher." : ".") : ""; Object.keys(st.cn).forEach(function(z){ if (o.ex[z]) fr2 += st.cn[z]; }); nt((o.mE < 5 ? "Effectif théorique minimal " + D.nz(o.mE, 2) + " &lt; 5 : le χ² n'est pas fiable ici, retiens la p-valeur de Fisher. " : "Effectifs théoriques ≥ 5 : la condition usuelle du χ² est remplie. ") + (st.tot >= 100 ? D.fx(fr2, 0) + (fr2 > 1 ? " mélanges sur " : " mélange sur ") + D.fx(st.tot, 0) + " (" + D.pc(fr2 / st.tot, 1) + ") sont au moins aussi rares que l'observé ; exactement : p" + D.pv(o.p) + ". " : "") + def0 + pet + " Données fictives.", o.mE < 5 ? "warn" : "ok"); }
    }
    prep(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g, r = Math.random; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.ck += dt; st.cu = D.clamp(st.cu + (co.value ? 1 : -1) * dt / 0.7, 0, 1); if (st.file > 0){ st.wake = Math.max(st.wake, 1); g = Math.min(st.file, Math.max(1, Math.round(dt * 600))); st.file -= g; while (g--) melange(r, 0.01); st.ck = 9; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

SFA.sim({
  id:"us-c09-paradoxe-de-simpson", ch:"c09", tag:"Original · confusion",
  titre:"Paradoxe de Simpson : un traitement meilleur partout, moins bon au total",
  resume:"Un traitement qui gagne dans chaque stratum de gravité peut perdre dans l'ensemble, si les deux groupes n'ont pas la même gravité.",
  but:"Le traitement A réussit mieux que B chez les cas légers (92 % contre 88 %) et chez les cas graves (60 % contre 55 %). Glisse la frontière de composition de chaque groupe (barres du bas) : la part de cas graves change, et avec elle le taux global.",
  aRetenir:"Quand la gravité influence à la fois le choix du traitement et le résultat, c'est une variable de confusion : comparer les groupes globalement est trompeur. On stratifie ou on randomise.",
  piege:"Les taux globaux sont des moyennes pondérées par la composition des groupes. Si A reçoit surtout des cas graves, son taux global baisse même s'il est meilleur à gravité égale.",
  build:function(k,S){
    var c=UI.canvas(k,270,.6,340), cp=UI.canvas(k,130,.27,160);
    var sa=k.slider("Cas graves parmi les patients du traitement A",0.1,0.9,0.05,0.7,"");
    var sb=k.slider("Cas graves parmi les patients du traitement B",0.1,0.9,0.05,0.2,"");
    var ro=k.readouts(["Succès global A","Succès global B","Légers : A − B","Graves : A − B"]);
    var nt=k.note("","");
    var rL={A:0.92,B:0.88}, rG={A:0.60,B:0.55}, lay={};
    UI.drag(cp,function(){ return lay.L!==undefined?[{id:"a",x:lay.L+lay.w*(1-sa.value),y:lay.ya,r:16},{id:"b",x:lay.L+lay.w*(1-sb.value),y:lay.yb,r:16}]:[]; },function(id,q){ var v=UI.clamp(Math.round((1-(q.x-lay.L)/lay.w)*20)/20,0.1,0.9); (id==="a"?sa:sb).set(v); k.redraw(); });
    k.draw(function(){
      var gA=(1-sa.value)*rL.A+sa.value*rG.A, gB=(1-sb.value)*rL.B+sb.value*rG.B;
      c.clear(); cp.clear(); var ax=S.draw.axes(c,{x0:0,x1:3,y0:0,y1:1.14,yl:"taux de succès",stepX:100,hideZero:true,stepY:0.2,l:54,t:22,b:38});
      var cats=[["Cas légers",rL.A,rL.B],["Cas graves",rG.A,rG.B],["Ensemble",gA,gB]];
      cats.forEach(function(ct,i){ var cx=ax.X(i+0.5), w=(ax.X(1)-ax.X(0))*0.28, lose=i===2&&gA<gB;
        c.ctx.fillStyle=S.draw.tint(P.mat,.88); c.ctx.fillRect(cx-w-3,ax.Y(ct[1]),w,ax.B-ax.Y(ct[1])); c.ctx.fillStyle=S.draw.tint(P.orange,.88); c.ctx.fillRect(cx+3,ax.Y(ct[2]),w,ax.B-ax.Y(ct[2]));
        S.draw.label(c,S.fmt(100*ct[1],0)+" %",cx-w/2-3,ax.Y(ct[1])-12,{size:11.5,color:P.mat}); S.draw.label(c,S.fmt(100*ct[2],0)+" %",cx+w/2+3,ax.Y(ct[2])-12,{size:11.5,color:P.orange});
        S.draw.text(c,ct[0],cx,ax.B+20,{size:12.5,color:lose?P.red:"#2c3a4e"}); });
      S.draw.legend(c,[[P.mat,"traitement A"],[P.orange,"traitement B"]],ax.R-4,ax.T,{align:"right"});
      /* composition des groupes */
      var L=96,R=cp.W-14,w=R-L; lay.L=L; lay.w=w; lay.ya=34; lay.yb=84;
      S.draw.text(cp,"part de cas graves dans chaque groupe",L-82,12,{size:11,align:"left",color:"#3d4b5f"});
      [["A",sa.value,34,P.mat],["B",sb.value,84,P.orange]].forEach(function(r){ var xl=L+w*(1-r[1]); cp.ctx.fillStyle=S.draw.tint(P.green,.4); cp.ctx.fillRect(L,r[2]-14,xl-L,28); cp.ctx.fillStyle=S.draw.tint(P.red,.55); cp.ctx.fillRect(xl,r[2]-14,R-xl,28);
        S.draw.text(cp,"Groupe "+r[0],L-8,r[2],{size:12,align:"right",color:r[3]}); S.draw.text(cp,S.fmt(100*(1-r[1]),0)+(xl-L>78?" % légers":" %"),L+(xl-L)/2,r[2],{size:11,color:P.ink}); S.draw.text(cp,S.fmt(100*r[1],0)+(R-xl>78?" % graves":" %"),xl+(R-xl)/2,r[2],{size:11,color:P.ink}); S.draw.dot(cp,xl,r[2],7,r[3]); });
      ro.set(0,S.fmt(100*gA,1)+" %"); ro.set(1,S.fmt(100*gB,1)+" %"); ro.set(2,"+ "+S.fmt(100*(rL.A-rL.B),0)+" points"); ro.set(3,"+ "+S.fmt(100*(rG.A-rG.B),0)+" points");
      if(gA<gB) nt.set("Paradoxe : A est meilleur dans les deux strates mais son taux global ("+S.fmt(100*gA,1)+" %) est inférieur à celui de B ("+S.fmt(100*gB,1)+" %). La gravité est un facteur de confusion.","warn");
      else nt.set("Les groupes ont des compositions proches : le taux global reflète la supériorité de A.","ok");
    });
  }
});
})();
