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

/* nuage de points par groupe : jitter déterministe, moyenne en trait */
function dots(c, S, ax, groups, opt){
  groups.forEach(function(g, gi){
    var cx = ax.X(gi + 0.5), w = Math.min(44, (ax.R - ax.L) / groups.length / 3.2);
    g.v.forEach(function(v, j){ var jit = ((j * 37 + gi * 11) % 17 - 8) / 8 * w; if (v >= opt.y0 && v <= opt.y1) S.draw.dot(c, cx + jit, ax.Y(v), g.v.length > 40 ? 3 : 4.6, S.draw.tint(g.color, .82)); });
    var m = ST.mean(g.v); S.draw.line(c, cx - w - 14, ax.Y(m), cx + w + 14, ax.Y(m), P.ink, 3);
    S.draw.label(c, g.name, cx, ax.B + 20, {size: 12.5, color: g.color});
  });
}

SFA.sim({
  id:"us-c08-student-deux-echantillons", ch:"c08", tag:"Classique · P1",
  titre:"Student pour deux échantillons indépendants",
  resume:"Différence de moyennes, écart-type, t, degrés de liberté, p-valeur et IC de la différence, sur un tirage simulé.",
  but:"Deux groupes de patients (contrôle et traité), pression systolique. Règle la vraie baisse due au traitement (ou glisse le trait du groupe traité), la dispersion et les effectifs, puis tire de nouveaux échantillons : la décision varie d'un tirage à l'autre.",
  aRetenir:"t = (x̄₁ − x̄₂)/ES, avec ES = s<sub>p</sub>√(1/n₁ + 1/n₂) (variance combinée, ν = n₁ + n₂ − 2) ou version de Welch (variances différentes). L'IC de la différence est (x̄₁ − x̄₂) ± t·ES : il contient 0 si et seulement si p &gt; 0,05.",
  piege:"Même avec un effet réel, un petit tirage peut donner p &gt; 0,05 : c'est un manque de puissance, pas une preuve d'absence d'effet.",
  build:function(k,S){
    var c=UI.canvas(k,300,.66,380), c2=UI.canvas(k,120,.26,150);
    var d=k.slider("Vraie baisse due au traitement",0,15,0.5,6,"mmHg");
    var sg=k.slider("Écart-type σ (dans chaque groupe)",5,25,1,12,"mmHg");
    var n1=k.slider("Effectif du groupe contrôle",5,80,1,15,"");
    var n2=k.slider("Effectif du groupe traité",5,80,1,15,"");
    var mt=k.seg("Variances",[["eq","égales (Student)"],["w","Welch"]],"eq");
    var seed=5, ro=k.readouts(["Différence observée","t","Degrés de liberté","p-valeur","IC 95 % de la différence"]);
    var nt=k.note("","");
    var rep=null;
    function study(r){
      var i,a=[],b=[]; for(i=0;i<n1.value;i++) a.push(130+sg.value*ST.randn(r)); for(i=0;i<n2.value;i++) b.push(130-d.value+sg.value*ST.randn(r));
      var m1=ST.mean(a), m2=ST.mean(b), v1=Math.pow(ST.sd(a),2), v2=Math.pow(ST.sd(b),2), N1=n1.value, N2=n2.value, es, df;
      if(mt.value==="eq"){ var sp2=((N1-1)*v1+(N2-1)*v2)/(N1+N2-2); es=Math.sqrt(sp2*(1/N1+1/N2)); df=N1+N2-2; }
      else { es=Math.sqrt(v1/N1+v2/N2); df=Math.pow(v1/N1+v2/N2,2)/(v1*v1/(N1*N1*(N1-1))+v2*v2/(N2*N2*(N2-1))); }
      var diff=m1-m2, t=diff/es, p=2*(1-ST.tcdf(Math.abs(t),df)), h=ST.tppf(0.975,df)*es;
      return {a:a,b:b,m1:m1,m2:m2,diff:diff,t:t,p:p,h:h,df:df};
    }
    k.button("Nouveau tirage",function(){ seed++; rep=null; },true);
    k.button("Répéter 200 études",function(){ var r=ST.rng(seed*131+7), z=0; for(var i=0;i<200;i++){ if(study(r).p<0.05) z++; } rep={z:z,d:d.value,sg:sg.value,n1:n1.value,n2:n2.value}; });
    var lay={};
    UI.drag(c,function(){ return lay.ax?[{id:"m",x:lay.ax.X(1.5),y:lay.ax.Y(lay.m2),r:20,dist:function(q){ return Math.hypot(Math.max(0,Math.abs(q.x-lay.ax.X(1.5))-60),q.y-lay.ax.Y(lay.m2)); }}]:[]; },
      function(id,q){ var shift=130-lay.ax.iy(q.y)+(lay.m2-(130-d.value)); /* le trait suit le pointeur */ d.set(UI.clamp(Math.round((130-lay.ax.iy(q.y)+(130-d.value-lay.m2))*2)/2,0,15)); k.redraw(); });
    k.draw(function(){
      var r=ST.rng(seed*7727+n1.value*31+n2.value), s=study(r);
      c.clear(); c2.clear(); lay.m2=s.m2;
      var ax=S.draw.axes(c,{x0:0,x1:2,y0:70,y1:190,yl:"pression systolique (mmHg)",stepX:100,l:54,hideZero:true,t:20,b:38}); lay.ax=ax;
      dots(c,S,ax,[{name:"Contrôle (n = "+n1.value+")",v:s.a,color:P.grey},{name:"Traité (n = "+n2.value+")",v:s.b,color:P.mat}],{y0:70,y1:190});
      UI.hint(c,"glisse le trait du groupe traité",ax.X(1.5),ax.T+14,P.mat);
      /* IC de la différence */
      var L=40,R=c2.W-24, x0=-25,x1=35, X=function(v){ return L+(v-x0)/(x1-x0)*(R-L); };
      UI.haxis(c2,x0,x1,L,24,c2.H-36,10,"différence des moyennes, contrôle − traité (mmHg)");
      var inside=s.diff-s.h<=0&&0<=s.diff+s.h, col=inside?P.red:P.green, y=c2.H-62;
      S.draw.line(c2,X(0),12,X(0),c2.H-36,P.ink,1.8,[5,4]); S.draw.label(c2,"0 : pas de différence",X(0)+6,12,{color:P.ink,align:"left",size:10.5});
      S.draw.line(c2,X(s.diff-s.h),y,X(s.diff+s.h),y,col,6); S.draw.dot(c2,X(s.diff),y,7.5,P.mat);
      S.draw.line(c2,X(d.value),y-14,X(d.value),y+14,S.draw.tint(P.violet,.9),2.4);
      S.draw.label(c2,"vraie différence",X(d.value),y-20,{color:P.violet,size:10.5});
      ro.set(0,S.fmt(s.diff,1)+" mmHg"); ro.set(1,S.fmt(s.t,2)); ro.set(2,S.fmt(s.df,1)); ro.set(3,ST.pval(s.p)); ro.set(4,"["+S.fmt(s.diff-s.h,1)+" ; "+S.fmt(s.diff+s.h,1)+"]");
      var txt=(s.p<0.05?"p < 0,05 : l'IC de la différence exclut 0, la différence est significative."  :"p ≥ 0,05 : l'IC de la différence contient 0 (barre rouge), pas de différence détectable avec ce tirage.");
      if(rep&&rep.d===d.value&&rep.sg===sg.value&&rep.n1===n1.value&&rep.n2===n2.value) txt+=" Sur 200 études répétées : "+rep.z+" significatives, soit une puissance d'environ "+S.fmt(rep.z/2,0)+" %.";
      nt.set(txt,s.p<0.05?"ok":"warn");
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
/* refonte vague 7 (29/12/2026) : 12 patients côte à côte, chacun avec sa flèche avant → après ; on les confond en deux groupes (le test indépendant), puis on aligne leurs départs : il ne reste que les différences (le test apparié) */
var SIG = 15, GR = 14;   /* même tirage de départ que l'ancienne version de la page */
SFA.sim({
  id: "us-c08-student-apparie", ch: "c08", tag: "Classique · gain de puissance",
  titre: "Avant / après : l'avantage de l'appariement",
  resume: "Les mêmes patients mesurés deux fois : en alignant leurs départs, on ne garde que les différences, et l'erreur standard fond.",
  but: "Chaque colonne est un patient : sa tension avant (rond gris) et après traitement (rond bleu). Fais glisser un rond bleu à la souris ou au doigt, ou change la vue : par patient, deux groupes mélangés, départs alignés. Compare les deux intervalles du bas : même écart moyen, deux erreurs standard.",
  aRetenir: "Test apparié : on analyse les différences individuelles d<sub>i</sub> = après − avant, t = d̄/(s<sub>d</sub>/√n), ν = n − 1. Plus la corrélation avant/après est forte, plus s<sub>d</sub> est petit, plus le test est puissant. Condition : des différences à peu près normales, surtout si n est petit.",
  piege: "Données appariées analysées comme deux groupes indépendants : on perd de la puissance (dès que la corrélation est nettement positive). À l'inverse, deux groupes indépendants ne doivent jamais être « appariés » artificiellement.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.8;
    var vue = k.seg("Vue", [["pat", "par patient"], ["gr", "deux groupes"], ["al", "départs alignés"]], "pat", function(){ stop(); });
    var d = k.slider("Vraie baisse moyenne", 0, 12, 0.5, 5, "mmHg", function(){ stop(); }), rho = k.slider("Corrélation avant/après ρ", 0, 0.95, 0.05, 0.8, "", function(){ stop(); }), n = k.slider("Nombre de patients n", 6, 40, 1, 12, "", function(){ stop(); tire(st.seed); });
    k.button("Nouveau tirage", function(){ stop(); tire(1 + Math.floor(Math.random() * 1e6)); }, true); k.button("Annuler mes gestes", function(){ stop(); st.dy = {}; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Écart moyen d̄ (après − avant)", "Écart-type des différences", "p, test apparié", "p, deux groupes indépendants"]), nt = D.note(k);
    var st = {z: [], dy: {}, a: 1, b: 1, g: 0, al: 0, ia: 1, ii: 1, fo: 0, T: 0, wake: 7, drag: -1, lo: 100, hi: 170, i0: -25, i1: 15};
    function tire(seed){ var r = ST.rng(seed * 9973 + n.value), i; st.seed = seed; st.z = []; st.dy = {}; for (i = 0; i < n.value; i++) st.z.push([ST.randn(r), ST.randn(r), ST.randn(r)]); }
    function calc(){ var N = st.z.length, sb = SIG * Math.sqrt(rho.value), sw = SIG * Math.sqrt(1 - rho.value), o = {n: N, x: [], y: [], d: []}, i; for (i = 0; i < N; i++){ var ba = 140 + sb * st.z[i][0]; o.x.push(ba + sw * st.z[i][1]); o.y.push(ba - d.value + sw * st.z[i][2] + (st.dy[i] || 0)); o.d.push(o.y[i] - o.x[i]); }
      o.m = ST.mean(o.d); o.s = ST.sd(o.d); o.es = o.s / Math.sqrt(N); o.t = o.m / o.es; o.p = 2 * ST.tcdf(-Math.abs(o.t), N - 1); o.h = ST.tppf(0.975, N - 1) * o.es; o.mx = ST.mean(o.x); o.my = ST.mean(o.y); o.sx = ST.sd(o.x); o.sy = ST.sd(o.y);
      var u = o.sx * o.sx / N, v = o.sy * o.sy / N; o.ei = Math.sqrt(u + v); o.nu = Math.pow(u + v, 2) / ((u * u + v * v) / (N - 1)); o.ti = o.m / o.ei; o.pi = 2 * ST.tcdf(-Math.abs(o.ti), o.nu); o.hi = ST.tppf(0.975, o.nu) * o.ei; o.bas = o.d.filter(function(q){ return q < 0; }).length; return o; }
    function borne(o, al){ var a = Math.min.apply(null, o.x.concat(o.y)), b = Math.max.apply(null, o.x.concat(o.y)); if (al){ a = Math.min(a, o.mx + Math.min.apply(null, o.d)); b = Math.max(b, o.mx + Math.max.apply(null, o.d)); } return [Math.floor((a - 4) / 10) * 10, Math.ceil((b + 4) / 10) * 10]; }
    function stop(){ if (demo.on) rho.set(Math.round(rho.value * 20) / 20); demo.stop(); st.a = st.b = st.ia = st.ii = 1; st.fo = 0; }
    var X0 = null, X1 = null, R1 = 0.1;
    function start(){ d.set(5); n.set(12); rho.set(0.8); tire(GR); X0 = calc(); st.lo = borne(X0)[0]; st.hi = borne(X0)[1]; drive(0); }
    function cal(){ d.set(5); n.set(12); rho.set(R1); tire(GR); X1 = calc(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; st.a = D.u(t, 0.05, 2); st.b = D.u(t, 2.4, 4.1); st.g = e(6.4, 7.6) - e(12, 13.1); st.al = e(14.2, 15.6) - e(24.2, 24.9); st.ii = D.u(t, 7.9, 8.8); st.ia = D.u(t, 16.1, 16.9); st.fo = D.u(t, 20, 20.4) - D.u(t, 23.8, 24.1);
      rho.set(D.lerp(0.8, R1, e(25.1, 27.3))); vue.set(t > 6.4 && t < 12 ? "gr" : t > 14.2 && t < 24.2 ? "al" : "pat"); }
    function pt(p){ return "p" + D.pv(p); }
    function titre(t){ var m = "− " + D.fx(Math.abs(X0.m), 1); return D.titre(t, [[0, "La tension a-t-elle baissé ?", ["12 patients, mesurés avant puis après un traitement", "12 patients, avant et après"]],
        [2.3, "Puis après le traitement", ["un trait par patient, de l'avant à l'après", "un trait par patient"]],
        [4.2, "Après : " + X0.bas + " baisses sur 12", ["écart moyen : " + m + " mmHg. Hasard ou effet ?", "écart moyen : " + m + " mmHg"]],
        [6.4, "Comme deux groupes distincts ?", ["on oublie qui est qui, et on compare les moyennes", "on oublie qui est qui"]],
        [8.8, [[pt(X0.pi) + " : non significatif", D.OTX]], ["les patients diffèrent trop entre eux : l'écart s'y noie", "l'écart se noie entre les patients"]],
        [11.9, "Mais ce sont les mêmes !", ["chaque patient est son propre témoin", "chacun est son propre témoin"]],
        [14.1, "On aligne les départs", ["il ne reste que les différences après − avant", "il ne reste que les différences"]],
        [16.9, [[pt(X0.p) + " : significatif à 5 %", D.BLUE]], ["même écart moyen, erreur standard près de 3 fois plus petite", "erreur standard près de 3 fois plus petite", "erreur près de 3 fois plus petite"]],
        [20, "Tout est dans l'erreur standard", ["elle ne compte que la dispersion des différences", "seules les différences comptent"]],
        [24, "Patients moins réguliers ?", ["autre exemple : l'après suit moins bien l'avant (corrélation 0,1)", "autre exemple : corrélation 0,1 au lieu de 0,8", "autre exemple : corrélation 0,1"]],
        [27.1, [["L'avantage fond : " + pt(X1.p), D.OTX]], ["erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3 fois avant", "erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3", "erreur " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, au lieu de " + D.fx(X0.ei / X0.es, 1)]],
        [29.5, "Mêmes patients ? Test apparié", ["c'est le plan de l'étude qui choisit le test, pas la p-valeur", "le plan de l'étude choisit le test"]]]); }
    /* ---- gestes : un rond bleu ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), j = -1, bd = 17; (G.pt || []).forEach(function(z, i){ var e = Math.hypot(z[0] - p.x, z[1] - p.y); if (e < bd){ bd = e; j = i; } });
      if (type === "move"){ c.cv.style.cursor = j >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down" && j >= 0){ stop(); st.drag = j; st.off = G.pt[j][1] - p.y; }
      if (type === "drag" && st.drag >= 0){ var o = calc(), i = st.drag, v = G.inv(D.clamp(p.y + st.off, G.T, G.B)) + st.al * (o.x[i] - o.mx); st.dy[i] = (st.dy[i] || 0) + Math.round(v) - o.y[i]; }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = calc(), N = o.n, i, h, GA = "#6a7079", f1 = function(v){ return (v < -0.05 ? "− " : v > 0.05 ? "+ " : "") + D.fx(Math.abs(v), 1); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Apparié : " + pt(o.p), D.BLUE]], ["en deux groupes indépendants (à tort) : " + pt(o.pi) + " ; même écart moyen " + f1(o.m) + " mmHg", "deux groupes (à tort) : " + pt(o.pi) + " ; écart " + f1(o.m), "deux groupes (à tort) : " + pt(o.pi)]);
      /* ---- les patients ---- */
      var y0 = 90, hA = 302, L = 54, R = W - 26, T = y0 + 42, B = y0 + hA - 74, Y = function(v){ return B - (v - st.lo) / (st.hi - st.lo) * (B - T); }, g = st.g, al = st.al, pas = (R - L) / N, X = function(q){ return L + (q + 0.5) * pas; }, rs = Math.min(9, pas / 3.7), rp = Math.min(6, Math.max(3, pas * 0.24)), xg = [L + (R - L) * 0.27, L + (R - L) * 0.73]; G.inv = function(y){ return st.lo + (B - y) / (B - T) * (st.hi - st.lo); }; G.T = T; G.B = B; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, al > 0.5 ? ["écart à la tension de départ (mmHg)", "écart au départ (mmHg)"] : ["tension systolique (mmHg)", "tension (mmHg)"], 22, y0 + 18, W * 0.5, {s: 13.5, w: 800, a: "left"});
      var lx = W - 22; [["après", D.BLUE], ["avant", GA]].forEach(function(q){ var w = D.T(ctx, q[0], lx, y0 + 18, {s: 13.5, w: 800, c: q[1], a: "right"}); D.disc(ctx, lx - w - 11, y0 + 18, 5, q[1]); lx -= w + 30; });
      /* graduations : tension, puis écart au départ (0 à la hauteur de la moyenne « avant ») */
      var gr = []; for (var pg = st.hi - st.lo > 81 ? 20 : 10, v = Math.ceil(st.lo / pg - 0.02) * pg; v <= st.hi + 0.1; v += pg) gr.push([v, String(v), 1 - D.u(al, 0, 0.4)]); for (v = -40; v <= 40; v += 10){ var yv = o.mx + v; if (yv >= st.lo && yv <= st.hi) gr.push([yv, v < 0 ? "−" + -v : v > 0 ? "+" + v : "0", D.u(al, 0.6, 1)]); }
      gr.forEach(function(q){ if (q[2] <= 0) return; ctx.save(); ctx.globalAlpha = q[2]; D.raw(ctx, function(){ D.line(ctx, [[L - 4, Y(q[0])], [R, Y(q[0])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, q[1], L - 10, Y(q[0]), {s: 12.5, w: 600, c: D.MUT, a: "right"}); ctx.restore(); });
      if (al > 0){ ctx.save(); ctx.globalAlpha = al; D.trait(ctx, L - 4, Y(o.mx), R, Y(o.mx)); ctx.restore(); }
      G.pt = []; var ys = B + 23, dev = [];
      for (i = 0; i < N; i++){ var a = on ? D.u(st.a * N * 1.15 - i, 0, 1.6) : 1, b = on ? D.u(st.b * N * 1.15 - i, 0, 1.6) : 1, dec = al * (o.x[i] - o.mx), jx = ((i * 7) % 11 - 5) / 5 * Math.min(34, (R - L) * 0.09), xa = D.lerp(X(i), xg[0] + jx, g), xb = D.lerp(X(i), xg[1] + jx, g), ya = Y(o.x[i] - dec), yb = Y(o.y[i] - dec), col = o.d[i] < 0 ? D.BLUE : D.mix(D.BLUE, D.RED, (on ? D.u(t, 4.2, 4.5) : 1) * (1 - D.u(g, 0.2, 0.6))); if (a <= 0) continue;
        D.pion(ctx, X(i), ys, rs, i === st.drag ? D.ORANGE : D.TONS[i % 4], D.u(a, 0, 0.3) * (1 - D.u(g, 0, 0.5))); dev.push([xa, ya, xb, yb, a, b, col]);
        if (g < 1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 * (1 - g) * a; D.line(ctx, [[X(i), Math.max(ya, yb) + rp + 3], [X(i), ys - rs - 3]], dk ? "rgba(150,175,215,.35)" : "rgba(95,115,145,.35)", 1, [2, 3]); ctx.restore(); });
        if (b > 0 && g < 1){ ctx.save(); ctx.globalAlpha = 1 - g; var ye = D.lerp(ya, yb, D.ease(b)), le = Math.abs(ye - ya); if (le > rp * 2 + 1) D.line(ctx, [[xa, ya + (ye > ya ? 1 : -1) * rp], [xb, ye]], col, Math.max(2, rp * 0.62)); ctx.restore(); } }
      dev.forEach(function(q, z){ D.disc(ctx, q[0], D.lerp(q[1] - 14, q[1], D.ease(q[4])), (rp + 1.8) * D.u(q[4], 0, 0.6), GA); if (q[5] > 0){ var ye = D.lerp(q[1], q[3], D.ease(q[5])); D.raw(ctx, function(){ D.disc(ctx, q[2], ye, rp + 0.9, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, q[2], ye, rp, q[6]); } G.pt[z] = [q[2], q[3]]; });
      if (!on && st.drag < 0 && G.pt.length) D.appel(ctx, G.pt[0][0], G.pt[0][1], rp + 1, D.BLUE, st.T);
      if (st.drag >= 0){ var pj = G.pt[st.drag], tj = al > 0.5 ? f1(o.d[st.drag]) + " mmHg" : D.fx(o.y[st.drag], 0) + " mmHg", wj = D.tagW(ctx, tj, 13.5); D.tag(ctx, tj, D.clamp(pj[0], L + wj / 2, R - wj / 2), Math.max(T, pj[1] - 22), {s: 13.5, c: D.BLUE}); }
      /* deux groupes : moyenne ± écart-type de chacun */
      if (g > 0.4){ ctx.save(); ctx.globalAlpha = D.u(g, 0.5, 1); [[xg[0], o.mx, o.sx, "avant", GA, -1], [xg[1], o.my, o.sy, "après", D.BLUE, 1]].forEach(function(q){ var xx = q[0] + q[5] * Math.min(52, (R - L) * 0.13), ec = 7; D.line(ctx, [[xx, Y(q[1] - q[2])], [xx, Y(q[1] + q[2])]], q[4], 4); D.line(ctx, [[xx - ec, Y(q[1] - q[2])], [xx + ec, Y(q[1] - q[2])]], q[4], 3); D.line(ctx, [[xx - ec, Y(q[1] + q[2])], [xx + ec, Y(q[1] + q[2])]], q[4], 3); D.losange(ctx, xx, Y(q[1]), 8, 8, D.RED);
          if (mob){ D.T(ctx, q[3], q[0], ys - 2, {s: 14.5, w: 800, c: q[4]}); D.T(ctx, D.fx(q[1], 1) + " ± " + D.fx(q[2], 1), q[0], ys + 17, {s: 14.5, w: 800, c: q[4]}); } else D.fit(ctx, [q[3] + " : " + D.fx(q[1], 1) + " ± " + D.fx(q[2], 1)], q[0], ys + 8, (R - L) / 2 - 12, {s: 14.5, w: 800, c: q[4]}); }); ctx.restore(); }
      /* départs alignés : écart moyen */
      if (al > 0.5){ ctx.save(); ctx.globalAlpha = D.u(al, 0.6, 1); D.line(ctx, [[L, Y(o.my)], [R, Y(o.my)]], D.RED, 2.6, [7, 4]); ctx.restore(); }
      if (g < 0.5){ if (al > 0.5) D.fit(ctx, ["pointillé : écart moyen d̄ = " + f1(o.m) + " mmHg", "écart moyen d̄ : " + f1(o.m) + " mmHg"], (L + R) / 2, y0 + hA - 14, W - 60, {s: 13.5, w: 800, c: D.RED});
        else if (on && t < 4.2) D.T(ctx, "un patient par colonne", (L + R) / 2, y0 + hA - 14, {s: 13.5, w: 800, c: D.MUT}); else D.seg(ctx, mob ? [["bleu : baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : hausse", D.RED]] : [["trait bleu : la tension baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : elle monte", D.RED]], (L + R) / 2, y0 + hA - 14, 13.5, "center"); }
      /* ---- les deux tests, sur la même échelle ---- */
      var yb2 = y0 + hA + 8, hB = 610 - yb2, L2 = 30, R2 = W - 30, a0 = on ? -25 : st.i0, a1 = on ? 15 : st.i1, XX = function(v){ return L2 + (v - a0) / (a1 - a0) * (R2 - L2); }, ax = 610 - 27, fo = st.fo; D.card(ctx, 10, yb2, W - 20, hB);
      if (fo < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * fo; D.fit(ctx, ["écart moyen et son IC à 95 % (mmHg)", "écart moyen, IC à 95 % (mmHg)"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        for (v = Math.ceil(a0 / 10) * 10; v <= a1; v += 10) if (v !== 0 && XX(v) > 34 && XX(v) < W - 34) D.T(ctx, (v < 0 ? "−" : "+") + Math.abs(v), XX(v), ax + 13, {s: 12.5, w: 600, c: D.MUT}); D.T(ctx, "0", XX(0), ax + 13, {s: 13, w: 800});
        D.line(ctx, [[XX(0), yb2 + 32], [XX(0), ax]], D.INK, 1.6, [5, 4]); D.trait(ctx, L2 - 6, ax, R2 + 6, ax);
        if (!on || t >= 6.4) ligne(yb2 + 48, !on || t >= 11.9 ? ["deux groupes (à tort)", "2 groupes (à tort)"] : ["deux groupes"], o.hi, o.pi, D.ORANGE, D.OTX, st.ii); if (!on || t >= 14.1) ligne(yb2 + 109, ["test apparié"], o.h, o.p, D.BLUE, D.BLUE, st.ia);
        if (on && t < 6.4){ ctx.save(); ctx.globalAlpha = 1 - D.u(t, 6.2, 6.4); if (t < 4.2) D.T(ctx, "écart moyen : ?", XX(0) - 12, yb2 + 72, {s: 15, w: 800, c: D.MUT, a: "right"}); else { var e0 = D.ease(D.u(t, 4.2, 4.7)); D.T(ctx, "écart moyen " + f1(o.m), XX(0) - 12, yb2 + 66, {s: 15, w: 800, c: D.RED, a: "right"}); D.line(ctx, [[XX(0), yb2 + 92], [XX(o.m * e0), yb2 + 92]], D.RED, 2.4); D.losange(ctx, XX(o.m * e0), yb2 + 92, 8, 8, D.RED); } ctx.restore(); } ctx.restore(); }
      function ligne(y, T1, hh, p, col, ct, av){ if (av <= 0){ D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: D.MUT, a: "left", halo: true}); D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); return; }
        var e = D.ease(av); D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: ct, a: "left", halo: true}); if (av < 0.999) D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); else D.T(ctx, pt(p), W - 22, y, {s: 16, w: 800, c: ct, a: "right", halo: true}); D.barre(ctx, XX(o.m - hh * e), XX(o.m + hh * e), y + 21, 20, W - 20, col, 5.5, 7); D.raw(ctx, function(){ D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 9, 9, dk ? D.N.card : "#ffffff"); }); D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 6.8, 6.8, D.RED); }
      /* le calcul : t = écart moyen / erreur standard */
      if (fo > 0.5){ ctx.save(); ctx.globalAlpha = 2 * fo - 1; var fs = mob ? 14.5 : 17, m1 = "− " + D.fx(Math.abs(o.m), 2); D.fit(ctx, ["t = écart moyen / erreur standard"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        D.T(ctx, "deux groupes (à tort) :", 22, yb2 + 48, {s: 13.5, w: 800, c: D.OTX, a: "left"}); formule(["t = ", {f: [[m1], [{q: ["s_{1}²/n + s_{2}²/n"]}]]}, " = ", {f: [[m1], [D.fx(o.ei, 3)]]}, " ≈ − " + D.fx(Math.abs(o.ti), 2)], W / 2, yb2 + 78, D.OTX, D.fx(o.ei, 3));
        D.T(ctx, "apparié :", 22, yb2 + 122, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); formule(["t = ", {f: [["d̄"], ["s_{d}/", {q: ["n"]}]]}, " = ", {f: [[m1], [D.fx(o.es, 3)]]}, " ≈ − " + D.fx(Math.abs(o.t), 2)], W / 2 + (mob ? 20 : 0), yb2 + 156, D.BLUE, D.fx(o.es, 3)); ctx.restore(); }
      function formule(E, x, y, col, den){ var s = fs; while (s > 12.2 && D.eqW(ctx, E, s) > W - 48) s -= 0.2; var x0 = x - D.eqW(ctx, E, s) / 2 + D.eqW(ctx, E.slice(0, 3), s), wf = D.eqW(ctx, [E[3]], s), wd = D.tw(ctx, den, s, 800) + 12; D.eq(ctx, E, x, y, {s: s, c: D.INK, a: "center"}); ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x0 + (wf - wd) / 2, y + s * 0.64 + 1.5 - s * 0.62, wd, s * 1.24, 6); ctx.stroke(); }
      V.end();
      ro.set(0, !on || t >= 4.2 ? f1(o.m) + " mmHg" : "—"); ro.set(1, !on || t >= 14.1 ? D.fx(o.s, 1) + " mmHg" : "—"); ro.set(2, st.ia >= 0.999 ? pt(o.p).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—"); ro.set(3, st.ii >= 0.999 ? pt(o.pi).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—");
      var def = "La p-valeur est la probabilité, si H₀ est vraie (aucun effet en moyenne), d'obtenir un |t| au moins aussi grand que celui-ci."; if (on) nt("Données fictives, aucun traitement réel. Dans la démo, le tirage est toujours le même, et il est favorable. " + (t < 8.8 ? "" : "Avec 12 patients, une corrélation de 0,8 et une vraie baisse de 5 mmHg, le test apparié n'est significatif qu'environ 4 fois sur 10, et le test indépendant environ 2 fois sur 100. ") + (t < 24 ? t < 16.9 ? "" : "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi faire baisser la tension. " : "Corrélation 0,1 : celle du modèle ; dans ce petit échantillon, elle vaut environ " + D.fx(corr2(o), 1) + ". ") + def + " Test indépendant : version de Welch.");
      else nt(Object.keys(st.dy).length ? "Tu as modifié des mesures à la main. Écart-type des différences : " + D.fx(o.s, 1) + " mmHg ; test apparié : t ≈ " + D.fx(o.t, 2) + " à " + (N - 1) + " ddl. " + rapport(o) + " " + def + " Données fictives." : "Écart-type des différences : " + D.fx(o.s, 1) + " mmHg, contre " + D.fx(o.sx, 1) + " (avant) et " + D.fx(o.sy, 1) + " (après) entre patients. " + (rho.value >= 0.7 ? "Chaque patient se ressemble avant et après : ses différences sont serrées. " : "") + rapport(o) + " Le test se choisit d'après le plan de l'étude, pas d'après la p-valeur : mêmes patients, donc test apparié. " + (o.p < 0.05 ? "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi jouer." : "Non significatif ne veut pas dire « sans effet ».") + " Données fictives.", o.p < 0.05 ? "ok" : "warn");
    }
    function corr2(o){ var i, a = 0; for (i = 0; i < o.n; i++) a += (o.x[i] - o.mx) * (o.y[i] - o.my); return a / (o.n - 1) / o.sx / o.sy; }
    /* ce que l'appariement apporte dans cet échantillon-ci : rapport des deux erreurs standard */
    function rapport(o){ var r = o.ei / o.es; return r > 1.05 ? "Ici, l'erreur standard du test apparié est " + D.fx(r, 1) + " fois plus petite." : r > 0.95 ? "Ici, les deux erreurs standard sont presque égales : apparier n'apporte rien." : "Ici, l'erreur standard du test apparié est plus grande : par hasard, avant et après varient en sens contraire."; }
    cal(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var va = (vue.value === "al") - st.al, vg = (vue.value === "gr") - st.g, s = dt / 0.9; if (st.g > 0 && vue.value === "al") va = 0; if (st.al > 0 && vue.value === "gr") vg = 0; st.al = D.clamp(st.al + D.clamp(va, -s, s), 0, 1); st.g = D.clamp(st.g + D.clamp(vg, -s, s), 0, 1);
        if (st.drag < 0){ var oc = calc(), mh = Math.max(oc.h, oc.hi); g = borne(oc, st.al > 0 || vue.value === "al").concat([Math.min(-25, Math.floor((oc.m - mh - 2) / 5) * 5), Math.max(15, Math.ceil((oc.m + mh + 2) / 5) * 5)]); [["lo", 0], ["hi", 1], ["i0", 2], ["i1", 3]].forEach(function(q){ var e = g[q[1]] - st[q[0]]; st[q[0]] += Math.abs(e) < 0.05 ? e : e * Math.min(1, dt * 7); }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

SFA.sim({
  id:"us-c08-anova-intuition", ch:"c08", tag:"Classique",
  titre:"ANOVA : variance entre groupes contre variance dans les groupes",
  resume:"Trois groupes : le rapport F compare la dispersion des moyennes à la dispersion des individus.",
  but:"Trois traitements (taux de cholestérol). Glisse la moyenne de chaque groupe (traits noirs) et règle la dispersion interne : observe F et la p-valeur.",
  aRetenir:"F = CM<sub>inter</sub>/CM<sub>intra</sub> avec CM<sub>inter</sub> = SC<sub>inter</sub>/(k − 1) et CM<sub>intra</sub> = SC<sub>intra</sub>/(N − k). Un F grand signifie que les moyennes diffèrent plus que ce que la dispersion interne laisse attendre.",
  piege:"Plusieurs tests t au lieu d'une ANOVA gonflent le risque de 1re espèce (3 comparaisons à 5 % : 14 %). Une ANOVA significative ne dit pas quels groupes diffèrent : il faut des comparaisons post hoc.",
  build:function(k,S){
    var c=UI.canvas(k,320,.74,400);
    var m1=k.slider("Moyenne du groupe A",4,7,0.05,5.2,"mmol/L");
    var m2=k.slider("Moyenne du groupe B",4,7,0.05,5.5,"mmol/L");
    var m3=k.slider("Moyenne du groupe C",4,7,0.05,5.9,"mmol/L");
    var sg=k.slider("Écart-type intra-groupe",0.3,1.5,0.05,0.8,"mmol/L");
    var n=k.slider("Effectif par groupe",5,40,1,10,"");
    var ro=k.readouts(["SC inter","SC intra","F","ddl","p-valeur"]);
    var nt=k.note("","");
    var zs=(function(){ var r=ST.rng(2468), out=[]; for(var g=0;g<3;g++){ var z=[],i; for(i=0;i<40;i++) z.push(ST.randn(r)); var m=ST.mean(z), s=ST.sd(z); out.push(z.map(function(v){ return (v-m)/s; })); } return out; })();
    var sl=[m1,m2,m3], lay={};
    UI.drag(c,function(){ if(!lay.ax) return []; return lay.means.map(function(m,gi){ return {id:gi,x:lay.ax.X(gi+0.5),y:lay.ax.Y(m),r:22,dist:function(q){ return Math.hypot(Math.max(0,Math.abs(q.x-lay.ax.X(gi+0.5))-52),q.y-lay.ax.Y(m)); }}; }); },
      function(id,q){ sl[id].set(UI.clamp(Math.round(lay.ax.iy(q.y)*20)/20,4,7)); k.redraw(); });
    k.draw(function(){
      var N=n.value, ms=[m1.value,m2.value,m3.value], cols=[P.grey,P.mat,P.orange], names=["A","B","C"], g;
      var data=ms.map(function(m,gi){ var z=zs[gi].slice(0,N), mz=ST.mean(z), sz=ST.sd(z); return z.map(function(v){ return m+sg.value*(v-mz)/sz; }); });
      var means=data.map(function(v){ return ST.mean(v); }), gm=ST.mean(means); lay.means=means;
      var ssb=0, ssw=0; data.forEach(function(v,gi){ ssb+=N*Math.pow(means[gi]-gm,2); v.forEach(function(x){ ssw+=Math.pow(x-means[gi],2); }); });
      var df1=2, df2=3*N-3, Fv=(ssb/df1)/(ssw/df2), p=1-ST.fcdf(Fv,df1,df2);
      c.clear(); var ax=S.draw.axes(c,{x0:0,x1:3,y0:3,y1:8.5,yl:"cholestérol (mmol/L)",stepX:100,l:54,hideZero:true,t:20,b:38}); lay.ax=ax;
      S.draw.line(c,ax.L,ax.Y(gm),ax.R,ax.Y(gm),P.red,1.6,[6,4]);
      data.forEach(function(v,gi){ var cx=ax.X(gi+0.5); v.forEach(function(x,j){ var jit=((j*37+gi*11)%17-8)/8*38; S.draw.line(c,cx+jit,ax.Y(x),cx+jit,ax.Y(means[gi]),S.draw.tint(P.grey,.4),1); S.draw.dot(c,cx+jit,ax.Y(x),4.4,S.draw.tint(cols[gi],.85)); });
        S.draw.line(c,cx-52,ax.Y(means[gi]),cx+52,ax.Y(means[gi]),P.ink,3.4); S.draw.dot(c,cx+52,ax.Y(means[gi]),6,P.ink); S.draw.label(c,names[gi]+"  ("+S.fmt(means[gi],2)+")",cx,ax.B+20,{size:12.5,color:cols[gi]}); });
      S.draw.label(c,"moyenne générale "+S.fmt(gm,2),ax.R-4,ax.Y(gm)-13,{align:"right",size:11,color:P.red});
      S.draw.legend(c,[[P.ink,"moyenne du groupe"],[P.red,"moyenne générale",1],[P.grey,"écart à la moyenne du groupe"]],ax.R-4,ax.B-62,{align:"right"});
      UI.hint(c,"glisse un trait noir",ax.X(1.5),ax.B-14,P.mat);
      ro.set(0,S.fmt(ssb,2)); ro.set(1,S.fmt(ssw,2)); ro.set(2,S.fmt(Fv,2)); ro.set(3,df1+" ; "+df2); ro.set(4,ST.pval(p));
      nt.set(p<0.05?"p &lt; 0,05 : au moins un groupe diffère des autres. Un test post hoc (Tukey, Bonferroni) dira lesquels.":"Pas de différence détectable entre les moyennes. Les traits gris (écarts à la moyenne du groupe) sont aussi grands que les écarts entre groupes.",p<0.05?"ok":"warn");
    });
  }
});

SFA.sim({
  id:"us-c08-tests-rangs-mann-whitney", ch:"c08", tag:"Original · robustesse",
  titre:"Valeur extrême : test t contre test de rangs",
  resume:"Une seule valeur aberrante fait perdre la significativité au test t ; le test de Mann-Whitney, fondé sur les rangs, ne bouge pas.",
  but:"Deux groupes de 8 patients (temps de récupération en minutes). Glisse vers le haut la dernière valeur du groupe B (point orange du haut) : compare la p-valeur du test t (Welch) à celle du test exact de Mann-Whitney, et regarde la file des rangs.",
  aRetenir:"Le test de Mann-Whitney (ou Wilcoxon pour échantillons indépendants) compare les rangs : il ne dépend pas de la taille d'une valeur extrême tant que son rang ne change pas. Il convient aux petits effectifs, aux distributions asymétriques et aux variables ordinales.",
  piege:"Le test de rangs n'est pas « sans hypothèse » : il suppose des distributions de même forme pour interpréter la différence comme un décalage. Si les données sont normales, il est un peu moins puissant que le test t.",
  build:function(k,S){
    var c=UI.canvas(k,290,.64,360), c2=UI.canvas(k,110,.24,140);
    var xv=k.slider("Dernière valeur du groupe B",145,400,1,150,"min");
    k.button("Valeur d'origine",function(){ xv.set(150); },true);
    var ro=k.readouts(["p test t (Welch)","Somme des rangs du groupe B","p Mann-Whitney exact","Rang de la valeur extrême"]);
    var nt=k.note("","");
    var A=[118,121,124,126,129,131,134,137], B0=[125,128,132,135,138,141,144];
    var cnt=(function(){ var dp=[]; for(var j=0;j<=8;j++){ dp.push({}); } dp[0][0]=1;
      for(var r=1;r<=16;r++){ for(var j=8;j>=1;j--){ for(var s in dp[j-1]){ var ns=(+s)+r; dp[j][ns]=(dp[j][ns]||0)+dp[j-1][s]; } } }
      return dp[8]; })();
    var tot=0, key; for(key in cnt) tot+=cnt[key];
    var lay={};
    UI.drag(c,function(){ return lay.ax?[{id:"x",x:lay.ax.X(1.5)+lay.jit,y:lay.ax.Y(xv.value),r:20}]:[]; },function(id,q){ xv.set(UI.clamp(Math.round(lay.ax.iy(q.y)),145,400)); k.redraw(); });
    k.draw(function(){
      var B=B0.concat([xv.value]), all=A.concat(B), W=0;
      var sorted=all.slice().sort(function(a,b){ return a-b; });
      B.forEach(function(v){ W+=sorted.indexOf(v)+1; });
      var le=0, ge=0; for(key in cnt){ if(+key<=W) le+=cnt[key]; if(+key>=W) ge+=cnt[key]; }
      var pm=Math.min(1,2*Math.min(le,ge)/tot);
      var v1=Math.pow(ST.sd(A),2), v2=Math.pow(ST.sd(B),2), es=Math.sqrt(v1/8+v2/8), t=(ST.mean(A)-ST.mean(B))/es;
      var df=Math.pow(v1/8+v2/8,2)/((v1*v1+v2*v2)/(64*7)), pt=2*(1-ST.tcdf(Math.abs(t),df));
      c.clear(); c2.clear();
      var ymax=Math.max(170,Math.ceil((xv.value+15)/10)*10);
      var ax=S.draw.axes(c,{x0:0,x1:2,y0:100,y1:ymax,yl:"temps de récupération (min)",stepX:100,l:54,hideZero:true,t:20,b:38}); lay.ax=ax; lay.jit=0;
      var gr=[{name:"Groupe A",v:A,color:P.grey},{name:"Groupe B",v:B,color:P.mat}];
      dots(c,S,ax,gr,{y0:100,y1:ymax});
      S.draw.dot(c,ax.X(1.5),ax.Y(xv.value),8,P.orange); S.draw.label(c,"valeur extrême "+xv.value+" min",ax.X(1.5)-14,ax.Y(xv.value),{color:P.orange,align:"right",size:11});
      UI.hint(c,"glisse ce point",ax.X(1.5)+8,Math.min(ax.B-20,ax.Y(xv.value)+24),P.orange);
      /* file des rangs */
      var Lm=14,Rm=c2.W-14,cw=(Rm-Lm)/16;
      S.draw.text(c2,"rangs de 1 (le plus rapide) à 16 : couleur = groupe",Lm,12,{size:11,align:"left",color:"#3d4b5f"});
      sorted.forEach(function(v,i){ var inB=B.indexOf(v)>=0&&A.indexOf(v)<0, ext=v===xv.value&&inB; c2.ctx.fillStyle=ext?P.orange:inB?S.draw.tint(P.mat,.85):S.draw.tint(P.grey,.5); S.draw.rrect(c2,Lm+i*cw+1,28,cw-2,34,5); c2.ctx.fill();
        S.draw.text(c2,i+1,Lm+i*cw+cw/2,45,{size:cw>26?12:10.5,color:inB||ext?"#fff":P.ink}); });
      S.draw.label(c2,"somme des rangs de B : "+W+" (attendue sous H₀ : 68)",Lm,86,{color:P.mat,align:"left",size:11.5});
      ro.set(0,ST.pval(pt)); ro.set(1,W+" (moy. attendue 68)"); ro.set(2,ST.pval(pm)); ro.set(3,sorted.indexOf(xv.value)+1+" sur 16");
      if(pt>=0.05&&pm<0.05) nt.set("Le test t ne détecte plus la différence ; le test de rangs reste significatif : la valeur extrême gonfle l'écart-type, mais son rang (16) ne change pas.","warn");
      else if(pt<0.05&&pm<0.05) nt.set("Les deux tests concluent à une différence.","ok"); else nt.set("Aucun des deux tests n'est significatif.","");
    });
  }
});

SFA.sim({
  id:"us-c08-taille-d-effet-cohen", ch:"c08", tag:"Lecture d'un essai",
  titre:"La taille d'effet d de Cohen",
  resume:"Une différence standardisée : recouvrement des distributions et probabilité qu'un patient traité fasse mieux qu'un témoin.",
  but:"Glisse la cloche B (ou le curseur) pour faire varier d = (μ₂ − μ₁)/σ : observe le recouvrement des deux populations, puis la p-valeur attendue selon l'effectif par groupe.",
  aRetenir:"d = différence de moyennes/écart-type commun. Repères usuels (arbitraires) : 0,2 petit ; 0,5 moyen ; 0,8 grand. P(un sujet de B dépasse un sujet de A) = Φ(d/√2). Contrairement à p, d ne dépend pas de n.",
  piege:"Un grand d avec n minuscule peut ne pas être significatif ; un petit d avec n énorme l'est. Les repères 0,2/0,5/0,8 ne remplacent pas le jugement clinique.",
  build:function(k,S){
    var c=UI.canvas(k,300,.66,380);
    var d=k.slider("Taille d'effet d",0,2,0.05,0.5,"");
    var n=k.slider("Effectif par groupe",5,500,1,30,"");
    var ro=k.readouts(["Recouvrement","P(B dépasse A)","Part de B au-dessus de la moyenne de A","t attendu","p attendue"]);
    var nt=k.note("","");
    var lay={};
    UI.drag(c,function(){ return lay.ax?[{id:"d",x:lay.ax.X(d.value),y:lay.ax.Y(ST.npdf(0)),r:22}]:[]; },function(id,q){ d.set(UI.clamp(Math.round(lay.ax.ix(q.x)*20)/20,0,2)); k.redraw(); });
    k.draw(function(){
      var dd=d.value, N=n.value;
      c.clear(); var ax=S.draw.axes(c,{x0:-3.5,x1:5.5,y0:0,y1:0.46,xl:"écarts-types σ",stepY:0.1,stepX:1,t:24}); lay.ax=ax;
      var fa=ST.npdf, fb=function(x){ return ST.npdf(x-dd); };
      S.draw.area(c,ax,function(x){ return Math.min(fa(x),fb(x)); },-3.5,5.5,P.red,0.3);
      S.draw.fn(c,ax,fa,P.grey,2.8); S.draw.fn(c,ax,fb,P.mat,2.8);
      S.draw.line(c,ax.X(0),ax.Y(0),ax.X(0),ax.Y(fa(0)),P.grey,1.4,[4,3]); S.draw.line(c,ax.X(dd),ax.Y(0),ax.X(dd),ax.Y(fb(dd)),P.mat,1.4,[4,3]);
      S.draw.dot(c,ax.X(dd),ax.Y(fb(dd)),8,P.mat);
      S.draw.line(c,ax.X(0),ax.Y(0.05),ax.X(dd),ax.Y(0.05),P.ink,1.8); S.draw.label(c,"d = "+S.fmt(dd,2),ax.X(dd/2),ax.Y(0.05)-14,{size:12,color:P.ink});
      S.draw.legend(c,[[P.grey,"groupe A (référence)"],[P.mat,"groupe B"],[S.draw.tint(P.red,.6),"recouvrement"]],ax.R-4,ax.T+2,{align:"right"});
      UI.hint(c,"glisse la cloche B",ax.X(dd),ax.Y(ST.npdf(0))-18,P.mat);
      var ovl=2*ST.ncdf(-dd/2), ps=ST.ncdf(dd/Math.sqrt(2)), te=dd*Math.sqrt(N/2), pe=2*(1-ST.tcdf(te,2*N-2));
      ro.set(0,S.fmt(100*ovl,0)+" %"); ro.set(1,S.fmt(100*ps,0)+" %"); ro.set(2,S.fmt(100*ST.ncdf(dd),0)+" %"); ro.set(3,S.fmt(te,2)); ro.set(4,ST.pval(pe));
      nt.set("d = "+S.fmt(dd,2)+" : "+(dd<0.2?"effet négligeable":dd<0.5?"petit effet":dd<0.8?"effet moyen":"grand effet")+" selon les repères usuels. Avec "+N+" sujets par groupe, la p-valeur attendue est "+ST.pval(pe).replace("&lt;","<")+" : la même taille d'effet est plus ou moins « significative » selon n.",pe<0.05?"ok":"warn");
    });
  }
});
})();
