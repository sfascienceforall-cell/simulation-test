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
function corr(x,y){ var mx=ST.mean(x), my=ST.mean(y), sxy=0, sxx=0, syy=0; for(var i=0;i<x.length;i++){ sxy+=(x[i]-mx)*(y[i]-my); sxx+=(x[i]-mx)*(x[i]-mx); syy+=(y[i]-my)*(y[i]-my); } return sxy/Math.sqrt(sxx*syy); }
function ols(x,y){ var mx=ST.mean(x), my=ST.mean(y), sxy=0, sxx=0; for(var i=0;i<x.length;i++){ sxy+=(x[i]-mx)*(y[i]-my); sxx+=(x[i]-mx)*(x[i]-mx); } var a=sxy/sxx; return {a:a,b:my-a*mx}; }
function stdz(v){ var m=ST.mean(v), s=ST.sd(v); return v.map(function(t){ return (t-m)/s; }); }
/* jauge horizontale de −1 à +1 */
function gauge(c,S,v,y,L,R){
  var ctx=c.ctx, X=function(t){ return L+(t+1)/2*(R-L); }, g=ctx.createLinearGradient(L,0,R,0);
  g.addColorStop(0,S.draw.tint(P.red,.75)); g.addColorStop(.5,S.draw.tint(P.grey,.25)); g.addColorStop(1,S.draw.tint(P.green,.75));
  ctx.fillStyle=g; S.draw.rrect(c,L,y-5,R-L,10,5); ctx.fill();
  [-1,0,1].forEach(function(t){ S.draw.text(c,t===0?"0":S.fmt(t,0),X(t),y+16,{size:10.5,color:"#6b7685",weight:600}); });
  if(isFinite(v)) S.draw.dot(c,X(UI.clamp(v,-1,1)),y,8,P.ink);
}

SFA.sim({
  id:"us-c10-nuage-coefficient-r", ch:"c10", tag:"Classique · P1",
  titre:"Nuage de points et coefficient de corrélation r",
  resume:"Quel r pour quel nuage ? Un lien très net peut donner r ≈ 0 s'il n'est pas linéaire.",
  but:"Choisis la forme du nuage, augmente le bruit et lis r. Attrape un point à la souris ou au doigt et déplace-le : r réagit tout de suite. Observe les formes qui ont un r proche de 0 alors que les deux variables sont fortement liées.",
  aRetenir:"r ∈ [−1 ; 1] mesure uniquement la force du lien linéaire ; r² est la part de variance de y expliquée par la droite. r = 0 n'implique pas l'indépendance.",
  piege:"Un seul point extrême peut créer ou détruire une corrélation. Mélanger deux sous-groupes peut inverser le signe de r.",
  build:function(k,S){
    var c=UI.canvas(k,330,.8,430), mv={};
    function reset(){ mv={}; }
    var sh=k.select("Forme du nuage",[["lin","Relation linéaire"],["neg","Relation linéaire décroissante"],["u","Parabole (relation en U)"],["circ","Cercle"],["grp","Deux sous-groupes"],["out","Linéaire + un point extrême"]],"lin",reset);
    var bz=k.slider("Bruit",0,1,0.05,0.3,"",reset);
    var n=k.slider("Nombre de points",10,200,5,60,"",reset);
    k.button("Replacer les points",reset);
    var ro=k.readouts(["r","r²","Pente de la droite"]);
    var nt=k.note("","");
    var lay={}, pts=[];
    UI.drag(c,function(){ if(!lay.ax) return []; return pts.map(function(p,i){ return {id:i,x:lay.ax.X(p[0]),y:lay.ax.Y(p[1]),r:12}; }); },
      function(id,q){ mv[id]=[UI.clamp(lay.ax.ix(q.x),-2.5,2.5),UI.clamp(lay.ax.iy(q.y),-3,3)]; k.redraw(); });
    k.draw(function(){
      var N=n.value, r=ST.rng(777+N), x=[], y=[], i, t, g;
      for(i=0;i<N;i++){ var e1=ST.randn(r), e2=ST.randn(r), u=r()*2-1;
        if(sh.value==="lin"){ x.push(u); y.push(u+bz.value*e1); }
        else if(sh.value==="neg"){ x.push(u); y.push(-u+bz.value*e1); }
        else if(sh.value==="u"){ x.push(u); y.push(2*u*u-0.7+bz.value*0.5*e1); }
        else if(sh.value==="circ"){ t=r()*2*Math.PI; x.push(Math.cos(t)+bz.value*0.3*e1); y.push(Math.sin(t)+bz.value*0.3*e2); }
        else if(sh.value==="grp"){ g=i%2; x.push((g?0.8:-0.8)+0.45*e1*(0.4+bz.value)); y.push((g?0.8:-0.8)-0.5*(x[i]-(g?0.8:-0.8))+0.45*e2*(0.4+bz.value)); }
        else { x.push(u); y.push(u+bz.value*e1); }
      }
      if(sh.value==="out"){ x[0]=1.9; y[0]=-2.6; }
      var nmoved=0; for(i=0;i<N;i++) if(mv[i]){ x[i]=mv[i][0]; y[i]=mv[i][1]; nmoved++; }
      pts=x.map(function(v,j){ return [v,y[j]]; });
      var rr=corr(x,y), f=ols(x,y);
      c.clear(); var ax=S.draw.axes(c,{x0:-2.5,x1:2.5,y0:-3,y1:3,xl:"x",yl:"y",stepX:1,stepY:1,b:70,t:20}); lay.ax=ax;
      S.draw.fn(c,ax,function(xx){ return f.a*xx+f.b; },P.red,2.4,[6,4]);
      for(i=0;i<N;i++){ var spec=(i===0&&sh.value==="out"), mvd=!!mv[i]; S.draw.dot(c,ax.X(x[i]),ax.Y(y[i]),spec||mvd?6.5:4,spec?P.red:mvd?P.orange:S.draw.tint(P.mat,.85)); }
      S.draw.display(c,"r = "+S.fmt(rr,2),ax.R-62,ax.T+34,{w:112,h:46,caption:"coefficient de corrélation"});
      gauge(c,S,rr,c.H-26,ax.L+10,ax.R-10);
      UI.hint(c,"attrape un point",ax.L+80,ax.T+10,P.mat);
      ro.set(0,S.fmt(rr,3)); ro.set(1,S.fmt(rr*rr,3)); ro.set(2,S.fmt(f.a,2));
      if(nmoved) nt.set(nmoved+" point(s) déplacé(s) (en orange) : r vaut maintenant "+S.fmt(rr,2)+". Un ou deux points suffisent à changer le verdict ; « Replacer les points » rétablit le nuage.","warn");
      else if(Math.abs(rr)<0.2&&(sh.value==="u"||sh.value==="circ")) nt.set("r proche de 0 alors que y est une fonction nette de x : r ne détecte que les liens linéaires.","warn");
      else if(sh.value==="grp") nt.set("Chaque sous-groupe a une pente négative, l'ensemble est lié positivement : r global ne dit rien des sous-groupes.","warn");
      else if(sh.value==="out") nt.set("Le point rouge à lui seul fait chuter r. Calcule toujours r avec et sans les valeurs extrêmes. Déplace-le pour voir.","warn");
      else nt.set("Plus le bruit est grand, plus r s'éloigne de ±1. Essaie de déplacer un point loin du nuage.","ok");
    });
  }
});

SFA.sim({
  id:"us-c10-droite-moindres-carres", ch:"c10", tag:"Classique · P1",
  titre:"Ajuster la droite à la main : les moindres carrés",
  resume:"Place la droite avec deux poignées, vois les carrés des résidus et compare à la droite optimale.",
  but:"Dix patients : dose d'un médicament (x, mg) et baisse de pression (y, mmHg). Fais glisser les deux poignées de la droite pour minimiser la somme des carrés des résidus (aires des carrés rouges).",
  aRetenir:"La droite des moindres carrés minimise Σ(y<sub>i</sub> − ŷ<sub>i</sub>)². Pente a = s<sub>xy</sub>/s<sub>x</sub>² = r·s<sub>y</sub>/s<sub>x</sub> ; ordonnée b = ȳ − a·x̄ ; la droite passe par (x̄ ; ȳ).",
  piege:"La droite ne doit pas être utilisée hors de l'étendue des x observés (extrapolation). La pente de y sur x n'est pas l'inverse de la pente de x sur y.",
  build:function(k,S){
    var X=[2,4,5,7,8,10,11,13,14,16], Y=[3.1,5.9,5.2,9.4,8.1,12.6,11.0,15.2,14.8,18.9];
    var c=UI.canvas(k,330,.8,430), f=ols(X,Y), rr=corr(X,Y);
    var a=k.slider("Pente a",0,2,0.02,0.5,"mmHg/mg");
    var b=k.slider("Ordonnée à l'origine b",-5,10,0.1,3,"mmHg");
    var sq=k.toggle("Afficher les carrés des résidus",true);
    k.button("Droite optimale",function(){ a.set(Math.round(f.a*100)/100); b.set(Math.round(f.b*10)/10); },true);
    var ro=k.readouts(["Σ des carrés (ta droite)","Σ des carrés (minimum)","Droite optimale","r"]);
    var nt=k.note("","");
    var ssMin=0; X.forEach(function(x,i){ ssMin+=Math.pow(Y[i]-(f.a*x+f.b),2); });
    var lay={}, H1=1.5, H2=16.5;
    UI.drag(c,function(){ if(!lay.ax) return []; return [{id:1,x:lay.ax.X(H1),y:lay.ax.Y(a.value*H1+b.value),r:18},{id:2,x:lay.ax.X(H2),y:lay.ax.Y(a.value*H2+b.value),r:18}]; },
      function(id,q){ var yv=lay.ax.iy(q.y), y1=a.value*H1+b.value, y2=a.value*H2+b.value; if(id===1) y1=yv; else y2=yv; var na=(y2-y1)/(H2-H1), nb=y1-na*H1; a.set(UI.clamp(Math.round(na*50)/50,0,2)); b.set(UI.clamp(Math.round(nb*10)/10,-5,10)); k.redraw(); });
    k.draw(function(){
      var ss=0, i;
      c.clear(); var ax=S.draw.axes(c,{x0:0,x1:18,y0:0,y1:22,xl:"dose (mg)",yl:"baisse (mmHg)",stepX:2,stepY:4,t:20}); lay.ax=ax;
      S.draw.fn(c,ax,function(x){ return f.a*x+f.b; },S.draw.tint(P.green,.6),2.2,[6,4]);
      for(i=0;i<X.length;i++){ var yh=a.value*X[i]+b.value, e=Y[i]-yh; ss+=e*e;
        if(sq.value){ var sw=Math.abs(ax.Y(yh)-ax.Y(Y[i])); c.ctx.fillStyle=S.draw.tint(P.red,.24); c.ctx.fillRect(ax.X(X[i]),Math.min(ax.Y(yh),ax.Y(Y[i])),sw,sw); c.ctx.strokeStyle=S.draw.tint(P.red,.5); c.ctx.lineWidth=1; c.ctx.strokeRect(ax.X(X[i])+.5,Math.min(ax.Y(yh),ax.Y(Y[i]))+.5,sw,sw); }
        S.draw.line(c,ax.X(X[i]),ax.Y(yh),ax.X(X[i]),ax.Y(Y[i]),P.red,1.8); }
      S.draw.fn(c,ax,function(x){ return a.value*x+b.value; },P.mat,3);
      for(i=0;i<X.length;i++) S.draw.dot(c,ax.X(X[i]),ax.Y(Y[i]),4.8,P.ink);
      S.draw.dot(c,ax.X(H1),ax.Y(a.value*H1+b.value),9,P.mat); S.draw.dot(c,ax.X(H2),ax.Y(a.value*H2+b.value),9,P.mat);
      S.draw.display(c,"Σ = "+S.fmt(ss,1),ax.L+70,ax.B-34,{w:122,h:46,caption:"minimum : "+S.fmt(ssMin,1),color:ss<=ssMin+0.5?P.green:P.ink});
      S.draw.legend(c,[[P.mat,"ta droite"],[S.draw.tint(P.green,.8),"droite optimale",1],[S.draw.tint(P.red,.7),"carrés des résidus"]],ax.R-4,ax.T+4,{align:"right"});
      UI.hint(c,"glisse les deux poignées",ax.X(9),ax.T+10,P.mat);
      ro.set(0,S.fmt(ss,1)); ro.set(1,S.fmt(ssMin,1)); ro.set(2,"ŷ = "+S.fmt(f.a,3)+" x + "+S.fmt(f.b,2)); ro.set(3,S.fmt(rr,3));
      nt.set(ss<=ssMin+0.5?"Presque optimal : tu as retrouvé la droite des moindres carrés.":"Σ = "+S.fmt(ss,1)+" contre "+S.fmt(ssMin,1)+" au minimum : ajuste pente et ordonnée (la droite doit passer près du point moyen).",ss<=ssMin+0.5?"ok":"warn");
    });
  }
});

SFA.sim({
  id:"us-c10-quatre-jeux-memes-statistiques", ch:"c10", tag:"Original · P1",
  titre:"Quatre jeux, mêmes statistiques, structures différentes",
  resume:"Mêmes moyennes, mêmes écarts-types, même r, même droite : mais un nuage linéaire, une courbe, un point aberrant et un point à fort effet de levier.",
  but:"Passe d'un jeu à l'autre : tous les chiffres restent identiques. Retire ensuite le point influent des jeux 3 et 4, ou fais-le glisser à la souris : r et la droite changent radicalement (jeu 3 : r monte à presque 1 ; jeu 4 : plus aucune droite calculable).",
  aRetenir:"Les indicateurs numériques ne remplacent jamais le graphique : regarde toujours le nuage de points. Un point à fort effet de levier ou aberrant peut déterminer à lui seul la droite et r.",
  piege:"r = 0,82 dans les quatre cas ne signifie pas que la droite convient aux quatre. Le jeu 2 est une courbe (la droite est inadaptée) ; les jeux 3 et 4 dépendent d'un seul point.",
  build:function(k,S){
    var c=UI.canvas(k,330,.8,430), R=0.82, MX=9, SX=3.2, MY=7.5, SY=2, mv={};
    var xs=[[3,4,5,6,7,8,9,10,11,12,13],[3,4,5,6,7,8,9,10,11,12,13],[3,4,5,6,7,8,9,10,11,12,13],[7,7,7,7,7,7,7,7,7,7,17]];
    var rw=[[0.9,-0.3,0.6,-1.1,0.2,0.8,-0.5,1.0,-0.8,0.4,-0.2],null,null,[0.5,-0.9,0.3,1.2,-0.4,0.8,-1.1,0.1,-0.6,1.0,0]];
    var raw=[], i, j;
    raw[0]=xs[0].map(function(x,j){ return 0.8*(x-8)+rw[0][j]*1.2; });
    raw[1]=xs[1].map(function(x){ return -Math.pow(x-8,2)/4; });
    raw[2]=xs[2].map(function(x,j){ return 0.8*(x-8)+[0.2,-0.1,0.15,-0.2,0.1,0,-0.1,0.2,-0.15,0.05,0][j]+(j===8?5.5:0); });
    raw[3]=xs[3].map(function(x,j){ return j===10?10:rw[3][j]*1.2; });
    var ds=[];
    for(i=0;i<4;i++){ var zx=stdz(xs[i]), f=ols(xs[i],raw[i]), res=xs[i].map(function(x,j){ return raw[i][j]-(f.a*x+f.b); }), zr=stdz(res);
      ds.push({x:zx.map(function(z){ return MX+SX*z; }), y:zx.map(function(z,j){ return MY+SY*(R*z+Math.sqrt(1-R*R)*zr[j]); })}); }
    var which=k.seg("Jeu de données",[["0","Jeu 1"],["1","Jeu 2"],["2","Jeu 3"],["3","Jeu 4"]],"0",function(){ mv={}; });
    var rm=k.toggle("Retirer le point influent (jeux 3 et 4)",false);
    k.button("Replacer les points",function(){ mv={}; });
    var ro=k.readouts(["Moyenne de x ; de y","Écart-type de x ; de y","r","Droite ŷ = a·x + b"]);
    var nt=k.note("","");
    var infl=[-1,-1,8,10], lay={}, cur=[];
    UI.drag(c,function(){ if(!lay.ax) return []; return cur.map(function(p,j){ return {id:j,x:lay.ax.X(p[0]),y:lay.ax.Y(p[1]),r:(j===infl[+which.value]?18:13)}; }); },
      function(id,q){ mv[which.value+"_"+id]=[UI.clamp(lay.ax.ix(q.x),0,22),UI.clamp(lay.ax.iy(q.y),0,14)]; k.redraw(); });
    k.draw(function(){
      var w=+which.value, d=ds[w], x=d.x.slice(), y=d.y.slice(), pi=infl[w], nm=0;
      for(var q=0;q<x.length;q++){ var m=mv[w+"_"+q]; if(m){ x[q]=m[0]; y[q]=m[1]; nm++; } }
      cur=x.map(function(v,j){ return [v,y[j]]; });
      var removed=rm.value&&pi>=0;
      var xr=x.slice(), yr=y.slice(); if(removed){ xr.splice(pi,1); yr.splice(pi,1); }
      var f0=ols(x,y), degen=ST.sd(xr)<1e-6, f=degen?{a:0,b:0}:ols(xr,yr), rr=degen?NaN:corr(xr,yr);
      c.clear(); var ax=S.draw.axes(c,{x0:0,x1:22,y0:0,y1:14,xl:"x",yl:"y",stepX:2,stepY:2,t:20}); lay.ax=ax;
      S.draw.fn(c,ax,function(t){ return f0.a*t+f0.b; },removed?S.draw.tint(P.grey,.9):P.red,removed?2:2.8,removed?[6,4]:null);
      if(removed&&!degen) S.draw.fn(c,ax,function(t){ return f.a*t+f.b; },P.mat,3);
      x.forEach(function(v,j){ var isI=(j===pi), mvd=!!mv[w+"_"+j]; S.draw.dot(c,ax.X(v),ax.Y(y[j]),isI?7:5,isI?(removed?P.orange:P.red):mvd?P.orange:P.ink); });
      if(pi>=0) S.draw.label(c,"point influent",ax.X(x[pi])+(x[pi]>15?-12:12),ax.Y(y[pi])-(y[pi]>12?-16:14),{color:P.red,align:x[pi]>15?"right":"left",size:11});
      S.draw.display(c,isFinite(rr)?"r = "+S.fmt(rr,2):"r = —",ax.L+70,ax.T+34,{w:112,h:46,caption:"coefficient de corrélation"});
      UI.hint(c,"glisse n'importe quel point",ax.X(15),ax.B-14,P.mat);
      ro.set(0,S.fmt(ST.mean(xr),2)+" ; "+S.fmt(ST.mean(yr),2)); ro.set(1,S.fmt(ST.sd(xr),2)+" ; "+S.fmt(ST.sd(yr),2)); ro.set(2,degen?"—":S.fmt(rr,3)); ro.set(3,degen?"—":S.fmt(f.a,3)+" x + "+S.fmt(f.b,2));
      if(nm) nt.set(nm+" point(s) déplacé(s) (en orange) : les statistiques ne sont plus identiques d'un jeu à l'autre. « Replacer les points » rétablit les données d'origine.","warn");
      else if(degen) nt.set("Sans le point influent, tous les x sont identiques : aucune droite ni aucun r ne peuvent être calculés. Toute la « corrélation » du jeu 4 venait d'un seul sujet.","warn"); else nt.set(w===0?"Nuage linéaire raisonnable : la droite résume bien.":w===1?"Relation courbe : la droite est inadaptée, malgré r = 0,82.":removed?"Sans le point influent, les statistiques changent : r et la droite dépendaient d'un seul sujet (pointillé : droite avec tous les points).":"Un point (en rouge) dicte la droite et r. Coche « retirer » ou fais-le glisser pour voir ce qui reste.",w===0?"ok":"warn");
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
/* refonte vague 7 (29/12/2026) : 200 personnes placées selon leur café et leur score de risque ; à tabac égal, le nuage se sépare en trois groupes plats ; si le café est tiré au sort, la flèche tabac → café est coupée et la corrélation s'efface */
var NMX = 400, GR = 5142, ZV = [-Math.sqrt(1.5), 0, Math.sqrt(1.5)];   /* graine de la démo, choisie pour être représentative : r brut 0,48 pour 0,49 attendu */
SFA.sim({
  id:"us-c10-correlation-contre-causalite", ch:"c10", tag:"Original · confusion",
  titre:"Corrélation n'est pas causalité : la variable cachée",
  resume:"Café et risque cardiaque corrélés… à cause du tabac. À tabac égal, ou si on tire le café au sort, le lien s'efface presque.",
  but:"Un facteur Z (tabac) influence à la fois X (tasses de café) et Y (score de risque cardiaque). Fais glisser le bouton de chaque flèche pour la rendre plus ou moins forte, puis compare trois façons de regarder : observer, comparer à tabac égal, tirer le café au sort. Clique une personne pour lire ses valeurs.",
  aRetenir:"Une corrélation observée entre X et Y peut provenir d'une variable de confusion Z qui agit sur les deux. Ajuster sur Z (stratifier, régression multiple) ou randomiser permet d'isoler l'effet propre de X.",
  piege:"Ajuster sur toutes les variables n'est pas toujours la solution : ajuster sur un médiateur ou un collisionneur crée des biais. Et on n'ajuste que sur ce qu'on a mesuré ; seul le tirage au sort protège aussi, en moyenne, des facteurs inconnus.",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30.5;
    var vue = k.seg("Que fait-on ?", [["obs", "observer"], ["str", "à tabac égal"], ["alea", "tirer le café au sort"]], "obs", function(){ stop(); });
    var a = k.slider("Effet du tabac Z sur le café X", 0, 0.95, 0.05, 0.7, "", function(){ stop(); }), b = k.slider("Effet du tabac Z sur le risque Y", 0, 0.95, 0.05, 0.7, "", function(){ stop(); }), d = k.slider("Effet direct réel de X sur Y", 0, 0.6, 0.05, 0, "", function(){ stop(); }), n = k.slider("Nombre de personnes", 50, NMX, 10, 200, "", function(){ stop(); });
    k.button("Nouvelles personnes", function(){ stop(); tire(Math.floor(Math.random() * 4294967296)); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["r (X, Y)", "r ajusté sur Z", "Pente (points par tasse)", "Pente ajustée sur Z"]), nt = D.note(k);
    var st = {p: [], cz: 1, sp: 0, rd: 0, dr: 1, g3: 1, sel: -1, T: 0, wake: 7, drag: null, a: 9, lo: 20, hi: 80, pul: 0, z: 1, v: 1, f: 1};
    var COL = ["#7f93ad", D.ORANGE, D.RED], CT = ["#56687f", D.OTX, D.RED], NOM = [["ne fume pas", "non-fumeurs"], ["fume un peu", "un peu"], ["fume beaucoup", "beaucoup"]];
    function tire(seed){ var r = ST.rng(seed), i; st.p = []; st.sel = -1; for (i = 0; i < NMX; i++) st.p.push({g: Math.min(2, Math.floor(r() * 3)), e1: UI.gauss(r), e2: UI.gauss(r), e3: UI.gauss(r)}); }
    /* café observé X, café tiré au sort Xr (même moyenne, même dispersion), scores correspondants */
    function data(al){ var i, o = {x: [], y: [], z: [], g: []}; for (i = 0; i < n.value; i++){ var p = st.p[i], z = ZV[p.g], x = al ? p.e3 : a.value * z + Math.sqrt(1 - a.value * a.value) * p.e1; o.z.push(z); o.g.push(p.g); o.x.push(4 + x); o.y.push(50 + 10 * (b.value * z + d.value * x + 0.7 * p.e2)); } return o; }
    function calc(al){ var o = data(al), xz = corr(o.x, o.z), yz = corr(o.y, o.z), f = ols(o.x, o.y), q; o.r = corr(o.x, o.y); o.ra = (o.r - xz * yz) / Math.sqrt((1 - xz * xz) * (1 - yz * yz)); o.b1 = f.a; o.b0 = f.b; o.ba = o.ra * ST.sd(o.y) / ST.sd(o.x) * Math.sqrt((1 - yz * yz) / (1 - xz * xz)); o.gr = [0, 1, 2].map(function(j){ var X = [], Y = []; o.g.forEach(function(g, i){ if (g === j){ X.push(o.x[i]); Y.push(o.y[i]); } }); q = X.length > 2 ? ols(X, Y) : {a: 0, b: 50}; return {n: X.length, r: X.length > 2 ? corr(X, Y) : 0, a: q.a, b: q.b, x0: Math.min.apply(null, X), x1: Math.max.apply(null, X)}; }); return o; }
    function stop(){ demo.stop(); st.a = 9; st.cz = st.dr = st.g3 = st.z = st.v = st.f = 1; st.pul = 0; }
    var X0, X1; function start(){ a.set(0.7); b.set(0.7); d.set(0); n.set(200); tire(GR); X0 = calc(0); X1 = calc(1); var q = besoin(); st.lo = q[0]; st.hi = q[1]; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(u, v){ return D.ease(D.u(t, u, v)); }; st.a = t; st.dr = e(2.8, 3.6) * (1 - D.u(t, 9.3, 9.6)) + e(23.4, 24.1); st.cz = D.u(t, 6.6, 7.8); st.sp = e(9.6, 11.2) - e(19.6, 21); st.g3 = e(12.2, 13) - D.u(t, 19.3, 19.6); st.rd = e(21.3, 22.8); st.pul = t > 16.8 && t < 19 ? 1 : 0; st.z = D.ease(D.u(t, 6.5, 7.1)); st.v = D.u(t, 12.2, 12.6); st.f = D.ease(D.u(t, 15.8, 16.8)); vue.set(t < 9.3 ? "obs" : t < 19.6 ? "str" : "alea"); }
    function titre(t){ var r = function(v){ return D.fx(v, 2); }; return D.titre(t, [[0, "Le café abîme-t-il le cœur ?", ["200 personnes, données fictives", "200 personnes, données fictives"]],
        [2.8, [["Plus de café, plus de risque", D.INK]], ["corrélation nette : r ≈ " + r(X0.r) + ". Est-ce le café ?", "corrélation nette : r ≈ " + r(X0.r)]],
        [6.4, "Qui fume, dans ce nuage ?", ["chaque personne prend la couleur de son tabac", "une couleur selon le tabac"]],
        [9.4, "On compare à tabac égal", ["trois groupes : dans chacun, tous fument autant", "dans chaque groupe, tous fument autant"]],
        [12.2, [["Le lien s'efface presque", D.GREEN]], ["dans les groupes : r ≈ " + X0.gr.map(function(q){ return r(q.r); }).join(" ; "), "r ≈ " + X0.gr.map(function(q){ return r(q.r); }).join(" ; ")]],
        [15.8, [["Le tabac agit sur les deux", D.RED]], ["ici, qui fume plus boit plus de café et a plus de risque", "plus de café et plus de risque"]],
        [19.4, "Et si on tire le café au sort ?", ["c'est le hasard qui fixe le nombre de tasses", "le hasard fixe le nombre de tasses"]],
        [23.4, [["Tirage au sort : r ≈ " + r(X1.r), D.GREEN]], ["la flèche tabac → café est coupée, le lien s'efface", "la flèche tabac → café est coupée"]],
        [27.2, "Corrélation n'est pas causalité", ["compare à facteur égal, ou tire au sort"]]]); }
    /* ---- gestes : boutons des flèches, personnes ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), h = null, j = -1, bd = 12; (G.kn || []).forEach(function(q){ if (Math.hypot(q[0] - p.x, q[1] - p.y) < 18) h = q; }); if (!h) (G.pt || []).forEach(function(q, i){ var e = Math.hypot(q[0] - p.x, q[1] + 2 - p.y); if (e < bd){ bd = e; j = i; } });
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : j >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.drag = h; } else if (j >= 0){ stop(); st.sel = st.sel === j ? -1 : j; } }
      if (type === "drag" && st.drag){ var q = st.drag, vx = q[4] - q[2], vy = q[5] - q[3], u = ((p.x - q[2]) * vx + (p.y - q[3]) * vy) / (vx * vx + vy * vy); q[6].set(Math.round(D.clamp((u - 0.24) / 0.52, 0, 1) * q[7] / 0.05) * 0.05); }
      if (type === "up") st.drag = null; k.redraw(); });
    /* ---- petits dessins ---- */
    function tasse(ctx, x, y, col){ D.raw(ctx, function(){ var q = D.nt(ctx, col); ctx.strokeStyle = q; ctx.fillStyle = q; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x + 6, y - 0.5, 3.4, -1.4, 1.5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 7, y - 5); ctx.lineTo(x + 5.5, y - 5); ctx.lineTo(x + 5, y + 1); ctx.quadraticCurveTo(x + 4, y + 6, x - 0.8, y + 6); ctx.quadraticCurveTo(x - 5.5, y + 6, x - 6.5, y + 1); ctx.closePath(); ctx.fill(); [-3.5, 1.5].forEach(function(v){ ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x + v, y - 7); ctx.quadraticCurveTo(x + v + 2, y - 9, x + v, y - 11); ctx.stroke(); }); }); }
    function cigarette(ctx, x, y, col){ D.raw(ctx, function(){ var q = D.nt(ctx, col); D.rr(ctx, x - 9, y + 1, 6, 5, 1); ctx.fillStyle = "#d9964a"; ctx.fill(); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#ffffff"; ctx.fillRect(x - 3, y + 1, 9, 5); ctx.strokeStyle = "#7d8998"; ctx.lineWidth = 0.8; ctx.strokeRect(x - 3, y + 1, 9, 5); ctx.fillStyle = q; ctx.fillRect(x + 6, y + 1, 3, 5); ctx.strokeStyle = "#8c98a8"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x + 7.5, y - 1); ctx.bezierCurveTo(x + 4, y - 4, x + 10, y - 5, x + 6.5, y - 9); ctx.stroke(); }); }
    function coeur(ctx, x, y, col){ D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, col); ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.bezierCurveTo(x - 11, y - 1, x - 7, y - 9, x, y - 3.5); ctx.bezierCurveTo(x + 7, y - 9, x + 11, y - 1, x, y + 7); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 2.4, y); ctx.lineTo(x - 0.8, y - 3); ctx.lineTo(x + 1.2, y + 3); ctx.lineTo(x + 2.4, y); ctx.lineTo(x + 6, y); ctx.stroke(); }); }
    function de(ctx, x, y){ D.raw(ctx, function(){ D.rr(ctx, x - 8, y - 8, 16, 16, 4); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#ffffff"; ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.3; ctx.stroke(); [[-3.6, -3.6], [3.6, 3.6], [0, 0], [3.6, -3.6], [-3.6, 3.6]].forEach(function(q){ D.disc(ctx, x + q[0], y + q[1], 1.5, "#13233a"); }); }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, al = st.rd > 0.5, o = calc(al), oo = st.rd > 0 && st.rd < 1 ? calc(!al) : null, N = n.value, i, j, h, r2 = function(v){ return D.fx(v, 2); }, cf = a.value * b.value / Math.sqrt(b.value * b.value + 0.49) > 0.15, pts = function(v){ return r2(v) + (Math.abs(v) < 2 ? " point" : " points"); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (vue.value === "str") D.head(ctx, W, [["À tabac égal : ", D.INK], ["r ajusté ≈ " + r2(o.ra), Math.abs(o.ra) < 0.15 ? D.GREEN : D.RED]], ["sans tenir compte du tabac : r ≈ " + r2(o.r) + " ; dans chaque groupe, voir ci-dessous", "sans tenir compte du tabac : r ≈ " + r2(o.r), "tabac ignoré : r ≈ " + r2(o.r)]);
      else D.head(ctx, W, [[al ? "Café tiré au sort : " : "On observe : ", D.INK], ["r ≈ " + r2(o.r), Math.abs(o.r) < 0.15 ? D.GREEN : D.RED]], al ? ["le tabac ne décide plus du café : ce qui reste vient du café, ou du hasard", "ce qui reste vient du café, ou du hasard", "ce qui reste : le café ou le hasard"] : ["café et risque ; à tabac égal, r ajusté ≈ " + r2(o.ra), "à tabac égal, r ajusté ≈ " + r2(o.ra)]);
      /* ---- schéma causal ---- */
      var y0 = 90, hA = 140, yz = y0 + 29, yx = y0 + D.lerp(70, 110, st.z); D.card(ctx, 10, y0, W - 20, hA); G.kn = [];
      /* pastille : icône et nom côte à côte ; z < 1 : grande carte, icône au-dessus du nom */
      function puce(T, x, y, al0, col, ic, z){ var tx = Array.isArray(T) ? D.pick(ctx, T, 14, 800, mob ? 90 : 220) : T, s = D.lerp(16.5, 14, z), t0 = D.tw(ctx, tx, 14, 800), w = D.lerp(Math.max(mob ? 106 : 126, D.tw(ctx, tx, 16.5, 800) + 30), t0 + 42, z), h = D.lerp(98, 32, z), mg = (mob ? 4 : 34) * (1 - z), x0 = al0 === "l" ? x + mg : al0 === "r" ? x - w - mg : x - w / 2, zi = Math.min(1, z * 1.7), ec = D.lerp(2.5, 1, zi);
        D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, 16); ctx.fillStyle = dk ? "#1d2e4a" : "#ffffff"; ctx.fill(); }); D.zone(ctx, x0, y - h / 2, w, h, col, dk ? 0.16 : 0.08, 16); ctx.strokeStyle = col; ctx.lineWidth = 1.8; D.rr(ctx, x0, y - h / 2, w, h, 16); ctx.stroke();
        ctx.save(); ctx.translate(D.lerp(x0 + w / 2, x0 + 19, zi), D.lerp(y - 12, y + 0.5, zi)); ctx.scale(ec, ec); ic(ctx, 0, 0, col); ctx.restore(); D.T(ctx, tx, D.lerp(x0 + w / 2, x0 + 33 + t0 / 2, z), D.lerp(y + 31, y + 0.5, z), {s: s, w: 800, c: col}); return [x0, y - h / 2, x0 + w, y + h / 2]; }
      ctx.save(); ctx.globalAlpha = D.u(st.z, 0.7, 1); var bz = puce("Z : tabac", W / 2, yz + (1 - st.z) * -8, "c", D.RED, cigarette, 1); ctx.restore(); var bx = puce("X : café", 22, yx, "l", D.BLUE, al ? de : tasse, st.z), by = puce(["Y : risque cardiaque", "Y : risque"], W - 22, yx, "r", D.OTX, coeur, st.z);
      function fleche(xa, ya, xb, yb, v, col, sl, vmax, coupe, av){ if (av <= 0) return; if (av < 1){ xb = D.lerp(xa, xb, av); yb = D.lerp(ya, yb, av); } var w = v > 0 && !coupe ? 1.6 + v * 6.4 : 1.6, pu = st.pul && sl !== d ? 1 + 0.35 * Math.sin(st.T * 7) : 1;
        if (v <= 0 || coupe) D.line(ctx, [[xa, ya], [xb, yb]], D.MUT, 1.6, [4, 4]); else D.arrow(ctx, xa, ya, xb, yb, col, w * pu, 11 + v * 6);
        if (coupe){ var xm = D.lerp(xa, xb, 0.5), ym = D.lerp(ya, yb, 0.5); D.raw(ctx, function(){ D.disc(ctx, xm, ym, 11, dk ? D.N.card : "#ffffff"); }); D.line(ctx, [[xm - 7, ym - 7], [xm + 7, ym + 7]], D.RED, 3.4); D.line(ctx, [[xm + 7, ym - 7], [xm - 7, ym + 7]], D.RED, 3.4); return; }
        var u = 0.24 + 0.52 * v / vmax, kx = D.lerp(xa, xb, u), ky = D.lerp(ya, yb, u); G.kn.push([kx, ky, xa, ya, xb, yb, sl, vmax]); if (!on){ D.dot(ctx, kx, ky, v > 0 ? col : D.MUT, 7.5); if (!st.drag) D.appel(ctx, kx, ky, 8, v > 0 ? col : D.MUT, st.T); } }
      var xm1 = (bx[0] + bx[2]) / 2, xm2 = (by[0] + by[2]) / 2; fleche(bz[0] + 4, yz + 10, xm1 + 16, bx[1] - 5, a.value, D.RED, a, 0.95, al, st.f); fleche(bz[2] - 4, yz + 10, xm2 - 16, by[1] - 5, b.value, D.RED, b, 0.95, 0, st.f); fleche(bx[2] + 7, yx, by[0] - 7, yx, d.value, D.BLUE, d, 0.6, 0, 1);
      ctx.save(); ctx.globalAlpha = D.u(st.f, 0.6, 1); D.T(ctx, al ? "coupé" : on ? "agit sur" : "effet " + D.nz(a.value, 2), D.lerp(bz[0], xm1, 0.5) - 14, yz + 16, {s: 13.5, w: 800, c: al ? D.MUT : D.RED, a: "right"}); D.T(ctx, on ? "agit sur" : "effet " + D.nz(b.value, 2), D.lerp(bz[2], xm2, 0.5) + 14, yz + 16, {s: 13.5, w: 800, c: D.RED, a: "left"}); ctx.restore();
      if (st.v < 1){ ctx.save(); ctx.globalAlpha = 1 - st.v; var xq = (bx[2] + by[0]) / 2, rq = D.lerp(mob ? 19 : 23, 14, st.z) + (on ? 1.2 * Math.sin(st.T * 4) : 0); D.raw(ctx, function(){ D.disc(ctx, xq, yx, rq, dk ? D.N.card : "#ffffff"); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xq, yx, rq, 0, 6.2832); ctx.stroke(); D.T(ctx, "?", xq, yx + 1, {s: D.lerp(mob ? 25 : 30, 18, st.z), w: 800, c: D.INK}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = st.v; D.fit(ctx, d.value > 0 ? ["effet direct " + D.nz(d.value, 2), "effet " + D.nz(d.value, 2)] : ["aucun effet direct", "aucun effet", "effet 0"], (bx[2] + by[0]) / 2, yx - 19, by[0] - bx[2] - 12, {s: 13, w: 800, c: d.value > 0 ? D.BLUE : D.MUT}); ctx.restore();
      /* ---- les personnes ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, L = 46, R = W - 24, T = yb + D.lerp(60, 70, st.sp), B = 610 - 42, lo = st.lo, hi = st.hi, gap = mob ? 8 : 14, pw = (R - L - 2 * gap) / 3, sp = st.sp, Y = function(v){ return D.clamp(B - (v - lo) / (hi - lo) * (B - T), T - 4, B); }, XS = function(x, g){ x = (D.clamp(x, 0.5, 7.5) - 0.5) / 7; return D.lerp(L + x * (R - L), L + g * (pw + gap) + x * pw, sp); }; D.card(ctx, 10, yb, W - 20, hB);
      D.fit(ctx, ["score de risque cardiaque (fictif)", "score de risque (fictif)"], 22, yb + 18, W * 0.6, {s: 13.5, w: 800, a: "left"}); if (sp < 0.5 && (st.dr > 0 || !on)){ ctx.save(); ctx.globalAlpha = D.clamp(st.dr, 0, 1) * (1 - 2 * sp); D.T(ctx, "r ≈ " + r2(o.r), W - 22, yb + 19, {s: 19, w: 800, c: D.INK, a: "right"}); ctx.restore(); }
      var ps = hi - lo > 90 ? 20 : 10; for (i = -20; i <= 120; i += ps) if (i > lo + 1 && i < hi - 1){ D.raw(ctx, function(){ D.line(ctx, [[L, Y(i)], [R, Y(i)]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); }); D.T(ctx, i < 0 ? "−" + -i : i, L - 8, Y(i), {s: 12.5, w: 600, c: D.MUT, a: "right"}); }
      if (sp < 1){ ctx.save(); ctx.globalAlpha = 1 - D.u(sp, 0, 0.5); for (i = 1; i <= 7; i++) D.T(ctx, i, L + (i - 0.5) / 7 * (R - L), B + 13, {s: 12.5, w: 600, c: D.MUT}); D.trait(ctx, L, B, R, B); ctx.restore(); }
      if (sp > 0.5){ ctx.save(); ctx.globalAlpha = D.u(sp, 0.5, 1); for (j = 0; j < 3; j++){ var lj = L + j * (pw + gap); D.zone(ctx, lj - 2, T - 4, pw + 4, B - T + 4, COL[j], dk ? 0.1 : 0.07, 5); D.trait(ctx, lj, B, lj + pw, B); for (i = 2; i <= 6; i += 2) D.T(ctx, i, lj + (i - 0.5) / 7 * pw, B + 13, {s: 12.5, w: 600, c: D.MUT}); D.fit(ctx, NOM[j], lj + pw / 2, yb + 38, pw + gap - 4, {s: 13.5, w: 800, c: CT[j]}); if (st.g3 > 0){ ctx.save(); ctx.globalAlpha *= st.g3; D.T(ctx, "r ≈ " + r2(o.gr[j].r), lj + pw / 2, yb + 55, {s: 15, w: 800, c: CT[j], halo: true}); ctx.restore(); } } ctx.restore(); }
      D.T(ctx, "tasses de café par jour", (L + R) / 2, B + 30, {s: 13, w: 700, c: D.MUT});
      /* légende des couleurs */
      if (st.cz > 0 && sp < 0.5){ ctx.save(); ctx.globalAlpha = st.cz * (1 - 2 * sp); var lx = 22; for (j = 0; j < 3; j++){ D.pion(ctx, lx + 6, yb + 37, 3.4, COL[j]); lx += 17 + D.T(ctx, D.pick(ctx, NOM[j], 13, 800, mob ? 70 : 110), lx + 16, yb + 40, {s: 13, w: 800, c: CT[j], a: "left"}) + (mob ? 9 : 16); } ctx.restore(); }
      G.pt = []; var rp = N > 260 ? 2.7 : N > 120 ? 3.3 : 4; for (i = 0; i < N; i++){ var x = o.x[i], y = o.y[i]; if (oo){ var e = al ? 1 - st.rd : st.rd; x = D.lerp(x, oo.x[i], e); y = D.lerp(y, oo.y[i], e); } var g = o.g[i], q = st.p[i], ap = on ? D.u(st.a, 0.05 + (x / 8) * 1.9, 0.4 + (x / 8) * 1.9) : 1; if (ap <= 0){ G.pt.push([-99, -99]); continue; } var px = XS(x, g), py = Y(y) - (1 - ap) * 16; G.pt.push([px, py]); if (st.cz < 1) D.pion(ctx, px, py - rp * 0.7, rp, D.TONS[i % 4], ap * (1 - st.cz)); if (st.cz > 0) D.pion(ctx, px, py - rp * 0.7, rp, COL[g], ap * st.cz); }
      /* droites de régression */
      if (st.dr > 0 && sp < 0.5){ var xa = Math.min.apply(null, o.x), xb = Math.max.apply(null, o.x), xe = D.lerp(xa, xb, D.clamp(st.dr, 0, 1)); ctx.save(); ctx.globalAlpha = 1 - 2 * sp; D.raw(ctx, function(){ D.line(ctx, [[XS(xa, 0), Y(o.b0 + o.b1 * xa)], [XS(xe, 0), Y(o.b0 + o.b1 * xe)]], dk ? D.N.card : "#ffffff", 6.5); }); D.line(ctx, [[XS(xa, 0), Y(o.b0 + o.b1 * xa)], [XS(xe, 0), Y(o.b0 + o.b1 * xe)]], D.INK, 3.4); ctx.restore(); }
      if (sp > 0.5 && st.g3 > 0) for (j = 0; j < 3; j++){ var f = o.gr[j]; if (f.n < 3) continue; var x1 = D.lerp(f.x0, f.x1, st.g3), P = [[XS(f.x0, j), Y(f.b + f.a * f.x0)], [XS(x1, j), Y(f.b + f.a * x1)]]; D.raw(ctx, function(){ D.line(ctx, P, dk ? D.N.card : "#ffffff", 6.5); }); D.line(ctx, P, D.INK, 3.4); }
      if (st.sel >= 0 && st.sel < N && !oo){ var s = st.sel, ps2 = G.pt[s], tx = D.fx(o.x[s], 1) + " tasses · score " + D.fx(o.y[s], 0), wt = D.tagW(ctx, tx, 13); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ps2[0], ps2[1], rp * 2.4 + 1, 0, 6.2832); ctx.stroke(); D.tag(ctx, tx, D.clamp(ps2[0], 18 + wt / 2, W - 18 - wt / 2), ps2[1] < T + 40 ? ps2[1] + 26 : ps2[1] - 24, {s: 13, c: CT[o.g[s]]}); }
      V.end();
      ro.set(0, !on || t >= 2.8 && (t < 19.4 || t >= 23.4) ? r2(o.r) : "—"); ro.set(1, !on || t >= 12.2 && t < 19.4 ? r2(o.ra) : "—"); ro.set(2, !on || t >= 2.8 && (t < 19.4 || t >= 23.4) ? r2(o.b1) : "—"); ro.set(3, !on || t >= 12.2 && t < 19.4 ? r2(o.ba) : "—");
      if (on) nt("Données et liens fictifs : aucune conclusion médicale. " + (t < 12.2 ? "" : "Ici, le café n'a aucun effet direct sur le score (réglage 0). ") + "Dans la démo, le tirage est toujours le même, choisi pour être représentatif.");
      else if (al) nt((d.value > 0 ? "Le café a un effet direct (" + D.nz(d.value, 2) + ") : tirer au sort ne l'efface pas, la pente mesure cet effet, environ " + pts(o.b1) + " par tasse, pour un effet réglé à " + D.nz(10 * d.value, 1) + "." : "Le café n'a aucun effet direct : une fois le café tiré au sort, il ne reste qu'une petite corrélation due au hasard.") + " Données fictives.", "ok");
      else if (d.value === 0 && cf && Math.abs(o.r) > 0.2) nt("X n'a aucun effet direct sur Y, pourtant r ≈ " + r2(o.r) + " : la corrélation vient du tabac. Après ajustement, r ≈ " + r2(o.ra) + ". Données fictives.", "warn");
      else if (d.value > 0) nt("Il existe un vrai effet direct de X : réglé à " + D.nz(10 * d.value, 1) + (d.value < 0.2 ? " point" : " points") + " par tasse. La pente ajustée l'estime à " + pts(o.ba) + " par tasse ; la pente brute, " + r2(o.b1) + (cf ? ", y mélange l'effet du tabac" : ", est proche, car le tabac n'agit pas à la fois sur les deux") + ". Données fictives.", "ok");
      else nt("Peu de confusion : le tabac agit faiblement, ou pas du tout, sur l'un des deux. " + (Math.abs(o.r) > 0.15 ? "La corrélation observée, r ≈ " + r2(o.r) + ", vient surtout du hasard de l'échantillon." : "Café et risque sont à peine corrélés.") + " Données fictives.", "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    function besoin(){ var o = data(vue.value === "alea"), m = [35, 65]; o.y.forEach(function(v){ m[0] = Math.min(m[0], v); m[1] = Math.max(m[1], v); }); return [m[0] - 3, m[1] + 2]; }
    k.loop(function(){ var dt = tick(), v = vue.value, s = dt / 1.1; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.sp = D.clamp(st.sp + (v === "str" && st.rd <= 0 ? s : v === "str" ? 0 : -s), 0, 1); st.rd = D.clamp(st.rd + (v === "alea" && st.sp <= 0 ? s : v === "alea" ? 0 : -s), 0, 1); if (!st.drag){ var q = besoin(); ["lo", "hi"].forEach(function(z, i){ var e = q[i] - st[z]; st[z] += Math.abs(e) < 0.05 ? e : e * Math.min(1, dt * 7); }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

SFA.sim({
  id:"us-c10-regression-logistique", ch:"c10", tag:"Option · introduction",
  titre:"Régression logistique : probabilité, odds et courbe en S",
  resume:"Expliquer un événement oui/non (complication) par une variable continue : p = 1/(1 + e^−(β₀ + β₁x)).",
  but:"40 patients : concentration d'un biomarqueur (x) et survenue d'une complication (0/1, points rouges en haut). Glisse la courbe en S par ses deux poignées (centre et pente), ou cherche l'ajustement optimal, et lis la probabilité, les odds et l'odds ratio.",
  aRetenir:"ln(odds) = β₀ + β₁x. e<sup>β₁</sup> est l'odds ratio pour une augmentation de x d'une unité. La probabilité vaut 50 % en x = −β₀/β₁. Les coefficients se trouvent par maximum de vraisemblance, pas par moindres carrés.",
  piege:"Une droite ajustée sur des 0/1 prédit des « probabilités » hors de [0 ; 1] ; la sigmoïde reste entre 0 et 1. Un OR de e<sup>β₁</sup> concerne les odds, pas la probabilité.",
  build:function(k,S){
    var c=UI.canvas(k,330,.78,420), r=ST.rng(2), X=[], Y=[], i;
    for(i=0;i<40;i++){ var x=0.25+i*0.25; X.push(x); Y.push(r()<1/(1+Math.exp(-(-3.5+0.7*x)))?1:0); }
    function ll(b0,b1){ var s=0; for(var j=0;j<40;j++){ var p=1/(1+Math.exp(-(b0+b1*X[j]))); p=Math.min(1-1e-12,Math.max(1e-12,p)); s+=Y[j]?Math.log(p):Math.log(1-p); } return s; }
    function fit(){ var b0=0,b1=0,j; for(var it=0;it<50;it++){ var g0=0,g1=0,h00=0,h01=0,h11=0; for(j=0;j<40;j++){ var p=1/(1+Math.exp(-(b0+b1*X[j]))), w=p*(1-p); g0+=Y[j]-p; g1+=(Y[j]-p)*X[j]; h00+=w; h01+=w*X[j]; h11+=w*X[j]*X[j]; }
      var det=h00*h11-h01*h01; b0+=(h11*g0-h01*g1)/det; b1+=(-h01*g0+h00*g1)/det; } return [b0,b1]; }
    var best=fit(), lin=ols(X,Y), llmax=ll(best[0],best[1]);
    var b0=k.slider("β₀ (ordonnée)",-10,2,0.1,-1,"");
    var b1=k.slider("β₁ (effet du biomarqueur)",-0.5,2.5,0.05,0.2,"");
    var x0=k.slider("Biomarqueur x pour lire la probabilité",0,10,0.25,6,"");
    var cmp=k.toggle("Comparer à une droite ajustée par moindres carrés",false);
    k.button("Ajustement optimal (maximum de vraisemblance)",function(){ b0.set(Math.round(best[0]*10)/10); b1.set(Math.round(best[1]*100)/100); },true);
    var ro=k.readouts(["Probabilité en x","Odds en x","OR pour +1 unité","x où p = 50 %","Log-vraisemblance (max : "+S.fmt(llmax,1)+")"]);
    var nt=k.note("","");
    var lay={};
    function handles(){ var B1=b1.value, x50=B1!==0?-b0.value/B1:5; return {x50:x50, x90:B1>0.02?x50+Math.log(9)/B1:null}; }
    UI.drag(c,function(){ if(!lay.ax) return []; var h=handles(), out=[{id:"c",x:lay.ax.X(h.x50),y:lay.ax.Y(0.5),r:18},{id:"x0",x:lay.ax.X(x0.value),y:lay.ax.Y(1/(1+Math.exp(-(b0.value+b1.value*x0.value)))),r:14}]; if(h.x90!==null&&h.x90<10.5) out.push({id:"s",x:lay.ax.X(h.x90),y:lay.ax.Y(0.9),r:18}); return out; },
      function(id,q){ var h=handles(), B1=b1.value, xv=UI.clamp(lay.ax.ix(q.x),0,10.5);
        if(id==="c"){ var nb0=-B1*xv; b0.set(UI.clamp(Math.round(nb0*10)/10,-10,2)); }
        else if(id==="s"){ var d=Math.max(0.3,xv-h.x50), nb1=Math.log(9)/d, nb0=-nb1*h.x50; b1.set(UI.clamp(Math.round(nb1*20)/20,0.05,2.5)); b0.set(UI.clamp(Math.round(nb0*10)/10,-10,2)); }
        else x0.set(UI.clamp(Math.round(xv*4)/4,0,10)); k.redraw(); });
    k.draw(function(){
      c.clear(); var ax=S.draw.axes(c,{x0:0,x1:10.5,y0:-0.15,y1:1.15,xl:"biomarqueur x",yl:"probabilité de complication",stepX:1,stepY:0.25,t:20}); lay.ax=ax;
      S.draw.line(c,ax.L,ax.Y(0.5),ax.R,ax.Y(0.5),S.draw.tint(P.grey,.6),1,[4,4]);
      if(cmp.value) S.draw.fn(c,ax,function(x){ return lin.a*x+lin.b; },P.orange,2.4,[6,4]);
      S.draw.area(c,ax,function(x){ return 1/(1+Math.exp(-(b0.value+b1.value*x))); },0,10.5,P.mat,0.08);
      S.draw.fn(c,ax,function(x){ return 1/(1+Math.exp(-(b0.value+b1.value*x))); },P.mat,3.4);
      for(i=0;i<40;i++){ var yy=Y[i]?1:0, jit=((i*37)%11-5)*0.006; S.draw.dot(c,ax.X(X[i]),ax.Y(yy+(Y[i]?0.07:-0.07)+jit),4,Y[i]?P.red:S.draw.tint(P.grey,.85)); }
      var p=1/(1+Math.exp(-(b0.value+b1.value*x0.value))), h=handles();
      S.draw.line(c,ax.X(x0.value),ax.Y(0),ax.X(x0.value),ax.Y(p),P.green,1.6,[4,4]); S.draw.line(c,ax.L,ax.Y(p),ax.X(x0.value),ax.Y(p),P.green,1.6,[4,4]); S.draw.dot(c,ax.X(x0.value),ax.Y(p),7,P.green);
      S.draw.label(c,S.fmt(100*p,0)+" %",ax.X(x0.value)+10,ax.Y(p)+(p>0.5?16:-14),{color:P.green,align:"left",size:11.5});
      if(h.x50>=0&&h.x50<=10.5) S.draw.dot(c,ax.X(h.x50),ax.Y(0.5),8.5,P.mat);
      if(h.x90!==null&&h.x90<10.5) S.draw.dot(c,ax.X(h.x90),ax.Y(0.9),8.5,P.violet);
      S.draw.legend(c,[[P.mat,"modèle logistique"],[P.red,"complication (1)"],[S.draw.tint(P.grey,.9),"pas de complication (0)"]].concat(cmp.value?[[P.orange,"droite (hors [0 ; 1])",1]]:[]),ax.L+8,ax.T+4);
      UI.hint(c,"glisse le centre et la pente",ax.R-110,ax.B-14,P.mat);
      var L=ll(b0.value,b1.value);
      S.draw.display(c,S.fmt(L,1),ax.R-82,ax.B-84,{w:150,h:48,caption:"log-vraisemblance (max "+S.fmt(llmax,1)+")",color:L>=llmax-0.6?P.green:P.ink,size:18});
      ro.set(0,S.fmt(100*p,1)+" %"); ro.set(1,p>0.9999?"> 10 000":S.fmt(p/(1-p),2)); ro.set(2,S.fmt(Math.exp(b1.value),2)); ro.set(3,b1.value===0?"—":S.fmt(-b0.value/b1.value,2)); ro.set(4,S.fmt(L,1));
      nt.set(L>=llmax-0.6?"Tu as trouvé l'ajustement du maximum de vraisemblance : la vraisemblance ne peut plus guère augmenter.":cmp.value?"La droite orange sort de [0 ; 1] aux extrémités : une « probabilité » négative ou supérieure à 1 n'a pas de sens. La sigmoïde reste dans [0 ; 1].":"Rapproche la log-vraisemblance de son maximum ("+S.fmt(llmax,1)+") en glissant le centre (50 %) et la pente (point violet = 90 %).",L>=llmax-0.6?"ok":"");
    });
  }
});
})();
