/* Chapitre 8 · Formules et nomenclature des corps minéraux */
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} }
var SUBD="₀₁₂₃₄₅₆₇₈₉", SUP={"+":"⁺","-":"⁻","2":"²","3":"³"};
function sub(n){ return String(n).split("").map(function(d){ return SUBD[+d]; }).join(""); }
function gcd(a,b){ return b?gcd(b,a%b):a; }
function chg(q){ var a=Math.abs(q); return (a>1?["","","²","³"][a]:"")+(q>0?"⁺":"⁻"); }

/* ions : clé → [formule, nom, charge, polyatomique, nom d'élément pour "de ..."] */
var CAT = {
  H:["H","hydrogène",1,false,"d'hydrogène"], Li:["Li","lithium",1,false,"de lithium"], Na:["Na","sodium",1,false,"de sodium"], K:["K","potassium",1,false,"de potassium"], Ag:["Ag","argent",1,false,"d'argent"], NH4:["NH₄","ammonium",1,true,"d'ammonium"],
  Mg:["Mg","magnésium",2,false,"de magnésium"], Ca:["Ca","calcium",2,false,"de calcium"], Zn:["Zn","zinc",2,false,"de zinc"], Cu:["Cu","cuivre(II)",2,false,"de cuivre(II)"], Fe2:["Fe","fer(II)",2,false,"de fer(II)"],
  Al:["Al","aluminium",3,false,"d'aluminium"], Fe3:["Fe","fer(III)",3,false,"de fer(III)"]
};
var AN = {
  F:["F","fluorure",-1,false], Cl:["Cl","chlorure",-1,false], Br:["Br","bromure",-1,false], OH:["OH","hydroxyde",-1,true], NO3:["NO₃","nitrate",-1,true], HCO3:["HCO₃","hydrogénocarbonate",-1,true],
  O:["O","oxyde",-2,false], S:["S","sulfure",-2,false], SO4:["SO₄","sulfate",-2,true], CO3:["CO₃","carbonate",-2,true], PO4:["PO₄","phosphate",-3,true]
};
var ACIDE = {Cl:["HCl","chlorure d'hydrogène (acide chlorhydrique en solution)"], Br:["HBr","bromure d'hydrogène (acide bromhydrique)"], F:["HF","fluorure d'hydrogène (acide fluorhydrique)"], S:["H₂S","sulfure d'hydrogène"],
  NO3:["HNO₃","acide nitrique"], SO4:["H₂SO₄","acide sulfurique"], CO3:["H₂CO₃","acide carbonique"], HCO3:["H₂CO₃","acide carbonique (H⁺ + HCO₃⁻)"], PO4:["H₃PO₄","acide phosphorique"], OH:["H₂O","eau"], O:["H₂O","eau (oxyde d'hydrogène)"]};
function build(ck,ak){
  var c=CAT[ck], a=AN[ak], q1=Math.abs(c[2]), q2=Math.abs(a[2]), g=gcd(q1,q2), n=q2/g, m=q1/g;
  var res={n:n,m:m,qc:q1,qa:q2};
  if(ck==="H"){ var A=ACIDE[ak]; res.f=A[0]; res.nom=A[1]; res.fam=(ak==="OH"||ak==="O")?"eau":(ak==="Cl"||ak==="Br"||ak==="F"||ak==="S"?"acide (binaire)":"acide"); return res; }
  var cs=c[0], as=a[0];
  var fc = n>1 ? (c[3]?"("+cs+")":cs)+sub(n) : cs, fa = m>1 ? (a[3]?"("+as+")":as)+sub(m) : as;
  res.f=fc+fa;
  res.nom=a[1]+" "+c[4];
  if(ck==="NH4"&&ak==="OH"){ res.f="NH₄OH"; res.nom="hydroxyde d'ammonium (ammoniaque en solution)"; }
  res.fam = ak==="O"?"oxyde":(ak==="OH"?"base (hydroxyde)":"sel");
  return res;
}
function opt(map){ return Object.keys(map).map(function(k){ var v=map[k]; return [k, v[0]+chg(v[2])+" · "+v[1]]; }); }

/* ---------- 1 · Boîte à ions ---------- */
SFA.sim({
  id:"c3-c08-ions", ch:"c08", tag:"Classique",
  titre:"Boîte à ions : associe un cation et un anion",
  resume:"Choisis un cation et un anion : le simulateur neutralise les charges, écrit la formule et donne le nom.",
  but:"Choisis un cation et un anion. Regarde combien de chaque ion il faut pour que la somme des charges soit nulle, puis lis la formule et le nom.",
  aRetenir:"La formule d'un composé ionique est neutre : (nombre de cations × charge +) + (nombre d'anions × charge −) = 0. On écrit le cation d'abord. L'indice d'un ion est la valeur absolue de la charge de l'autre (« croisement » des charges), simplifié par leur plus grand diviseur commun. Un ion polyatomique (OH, SO₄, NO₃…) s'écrit entre parenthèses quand il y en a plus d'un. Le nom commence par l'anion : « chlorure de sodium ».",
  piege:"Les charges ne sont pas des indices dans la formule finale (Al³⁺ + O²⁻ → Al₂O₃, pas Al³O²). N'oublie pas les parenthèses : Ca(OH)₂ ≠ CaOH₂. Pour Fe et Cu, la charge est indiquée par un chiffre romain dans le nom : fer(II) ou fer(III).",
  build:function(k,S){
    var c = k.canvas(350);
    var ca = k.select("Cation (charge +)", opt(CAT), "Ca");
    var an = k.select("Anion (charge −)", opt(AN), "OH");
    var ro = k.readouts(["Formule","Nom","Famille","Bilan des charges"]);
    var nt = k.note("","");
    var lp = k.loop(function(){ k.redraw(); });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, r=build(ca.value,an.value), C=CAT[ca.value], A=AN[an.value], t=Date.now()/1000, small=W<420;
      CH.bg(c);
      var maxn=Math.max(r.n,r.m), size=Math.min(60,(W-30)/Math.max(maxn,2)-8), gap=8;
      function row(n,y,label,col,q,rf){ var tw=n*(size+gap)-gap, x0=(W-tw)/2; for(var i=0;i<n;i++){ var x=x0+i*(size+gap)+size/2, yy=y+Math.sin(t*1.6+i*1.3)*2;
          D.glow(c,x,yy,size*0.95,col,.3); CH.ball(c,x,yy,size*rf/2,col,label,{size:Math.max(12,Math.min(17,size*0.3)),math:false});
          for(var j=0;j<Math.abs(q);j++){ var tx=x-(Math.abs(q)-1)*7+j*14, ty=yy-size*rf/2-9; CH.circ(c,tx,ty,6,"#fff",col,1.6); D.text(c,q>0?"+":"−",tx,ty,{size:11,color:col}); } } }
      var yc=70, ya=yc+size*0.5+size*0.52+44;
      D.label(c,"cations (+)",W/2,14,{size:11.5,color:P.acc}); row(r.n,yc+4,C[0],P.acc,C[2],0.82);
      D.label(c,"anions (−)",W/2,ya-size*0.5-26,{size:11.5,color:P.green}); row(r.m,ya,A[0],P.green,A[2],1);
      /* bilan des charges */
      var by=ya+size*0.5+30, tp=r.n*r.qc, tm=r.m*r.qa, bw2=Math.min(W-40,300), bx=(W-bw2)/2;
      CH.rr(c,bx,by,bw2*0.5-3,26,D.tint(P.acc,0.14),P.acc,1.4,9); D.text(c,r.n+" × (+"+r.qc+") = +"+tp,bx+bw2*0.25,by+13.5,{size:small?11.5:13,color:P.acc});
      CH.rr(c,bx+bw2*0.5+3,by,bw2*0.5-3,26,D.tint(P.green,0.14),P.green,1.4,9); D.text(c,r.m+" × (−"+r.qa+") = −"+tm,bx+bw2*0.75,by+13.5,{size:small?11.5:13,color:P.green});
      D.label(c,"+"+tp+" − "+tm+" = 0 : neutre",W/2,by+44,{size:12,color:P.green});
      D.panel(c,W/2-70,H-64,140,50,{shadow:false});
      D.text(c,r.f,W/2,H-39,{size:26,color:P.red,math:true});
      ro.set(0,r.f); ro.set(1,r.nom); ro.set(2,r.fam); ro.set(3,r.n+"×(+"+r.qc+") + "+r.m+"×(−"+r.qa+") = 0");
      nt.set((ca.value==="H"?"L'ion H⁺ associé à un anion donne un <b>acide</b>. ":"")+"Croisement des charges : "+C[0]+chg(C[2])+" a une charge de "+r.qc+", "+A[0]+chg(A[2])+" une charge de "+r.qa+". Indices : "+(r.m>1||r.n>1?"cation × "+r.n+", anion × "+r.m+" (après simplification par "+gcd(r.qc,r.qa)+").":"1 pour chacun.")+((r.n>1&&C[3])||(r.m>1&&A[3])?" Les parenthèses sont nécessaires pour l'ion polyatomique répété.":""),"");
    });
    lp.play();
  }
});

/* ---------- 2 · Du nom à la formule (quiz) ---------- */
function rnd(n){ return Math.floor(Math.random()*n); }
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=rnd(i+1), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
var LV = {
  1:{cat:["Li","Na","K","Mg","Ca","Al","Zn","Ag"], an:["F","Cl","Br","O","S"]},
  2:{cat:["Li","Na","K","Mg","Ca","Al","Zn","Ag","NH4"], an:["Cl","O","S","OH","NO3","SO4","CO3","PO4"]},
  3:{cat:["Na","K","Mg","Ca","Al","Zn","Cu","Fe2","Fe3","NH4"], an:["Cl","O","S","OH","NO3","SO4","CO3","PO4","HCO3"]}
};
SFA.sim({
  id:"c3-c08-quiz", ch:"c08", tag:"Exploration",
  titre:"Du nom à la formule : entraînement progressif",
  resume:"Un flacon de la réserve et son étiquette : le nom se découpe en deux ions, les ions se posent en 3D sur le verre de montre jusqu'à ce que les charges s'annulent, puis la formule s'écrit sur l'étiquette. Trois niveaux, dans les deux sens.",
  but:"Choisis un niveau et un composé (ou laisse les flacons défiler). Suis les trois étapes affichées en haut : 1) le nom donne les deux ions et leurs charges, 2) on ajoute des ions jusqu'à ce que la somme des charges soit nulle, 3) la formule s'écrit sur l'étiquette. En sens « formule → nom », on part de la formule et on retrouve le nom. Fais tourner les ions à la souris.",
  aRetenir:"Méthode en 3 étapes : 1) écrire les ions avec leurs charges ; 2) trouver le plus petit nombre d'ions de chaque sorte qui rend la somme des charges nulle ; 3) écrire la formule (cation d'abord, parenthèses si un ion polyatomique est répété). Dans l'autre sens : lire l'anion (-ure, -ate, hydroxyde, oxyde), puis le cation.",
  piege:"Erreurs fréquentes : indices inversés, parenthèses oubliées (Ca(OH)₂ et non CaOH₂), charges non équilibrées (formule 1 pour 1 par réflexe). Chlorure ≠ chlorate : -ure = anion sans oxygène (Cl⁻), -ate = anion avec oxygène (NO₃⁻, SO₄²⁻). L'ion hydroxyde s'écrit HO⁻, mais OH dans les formules (NaOH).",
  build:function(k, S){
    var c = k.canvas(480); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 600 : 490; });
    var st = {t:0, ph:0, auto:true, v:{a:0, b:.78, k:.05, bmin:.2, bmax:1, user:0}, hold:0, i:0, sc:20};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    /* composés qui n'existent pas (ou pas à l'état solide) : retirés des listes */
    var NONE = {"NH4+O":1, "NH4+OH":1, "Ag+OH":1, "Fe3+CO3":1, "Al+CO3":1, "Fe3+HCO3":1, "Al+HCO3":1};
    function list(){ var L = LV[lv.value], out = []; L.cat.forEach(function(ck){ L.an.forEach(function(ak){ if (!NONE[ck + "+" + ak]) out.push([ck, ak]); }); }); return out; }
    /* ordre de défilement : mélangé une fois pour toutes (graine fixe), pour varier cations et anions */
    var FIRST = {1:["Al", "O"], 2:["Ca", "OH"], 3:["Fe3", "SO4"]};
    function order(){ var l = list(), r = rnd3(7 + +lv.value * 3); for (var i = l.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; }
      var f = FIRST[lv.value], at = 0; l.forEach(function(q, i){ if (q[0] === f[0] && q[1] === f[1]) at = i; }); return l.slice(at).concat(l.slice(0, at)); }
    var lv = k.seg("Type d'ions", [[1, "simples"], [2, "polyatomiques"], [3, "plusieurs charges (Fe, Cu)"]], 1, function(){ user(); fill(); replay(); });
    var sens = k.seg("Sens", [["f", "nom → formule"], ["n", "formule → nom"]], "f", function(){ user(); replay(); });
    var cmp = k.select("Composé", [["0", "…"]], "0", function(){ user(); st.i = +cmp.value; replay(); });
    k.button("Rejouer les étapes", function(){ user(); replay(); }, true);
    k.button("Composé suivant", function(){ user(); st.i = (st.i + 1) % st.ord.length; cmp.set(String(st.i)); replay(); });
    var autoT = k.toggle("Faire défiler les flacons", true, function(v){ st.auto = v; st.hold = 0; });
    var ro = k.readouts(["Ions", "Neutralité", "Formule", "Nom"]);
    var nt = k.note("", "");
    function fill(){ st.ord = order(); var el = cmp.el; el.innerHTML = ""; st.ord.forEach(function(p, i){ var o = document.createElement("option"); o.value = i; o.textContent = build(p[0], p[1]).nom; el.appendChild(o); }); st.i = 0; cmp.set("0"); }
    function replay(){ st.ph = 0; st.hold = 0; }
    fill();
    function sgn(q){ return q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"; }
    function ionTxt(ak){ return ak === "OH" ? "HO⁻" : AN[ak][0] + chg(AN[ak][2]); }
    function catTxt(ck){ return CAT[ck][0] + chg(CAT[ck][2]); }
    function geo(ck, ak){ return [V3.ion({s:ck === "Fe2" || ck === "Fe3" ? "Fe" : ck}), V3.ion({s:ak})]; }
    /* chronologie : 0-1 lecture ; 1-2,2 étape 1 ; 2,2-… étape 2 (un ion toutes les 0,55 s) ; puis étape 3 */
    function times(r){ var extra = (r.n - 1) + (r.m - 1); var t2 = 1.9, t3 = t2 + .4 + extra * .55 + .5; return {t1:.15, t2:t2, t3:t3, end:t3 + 1.4, extra:extra}; }
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    var lp = k.loop(function(dt){
      st.t += dt; st.ph += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a = .3 * Math.sin(st.t * .4);
      var p = st.ord[st.i], r = build(p[0], p[1]), T0 = times(r);
      if (st.ph > T0.end && st.auto){ st.hold += dt; if (st.hold > 3){ st.hold = 0; st.i = (st.i + 1) % st.ord.length; cmp.set(String(st.i)); st.ph = 0; } }
      k.redraw();
    });
    /* flacon et verre de montre forment un groupe centré dans le cadre, quelle que soit la largeur */
    function lay(){ var W = c.W, H = c.H, mob = W < 460, yB = mob ? H - 96 : H - 44;
      var bw = mob ? W * .4 : Math.min(210, W * .38), tw = mob ? W * .54 : Math.min(320, W * .54), gap = mob ? W * .02 : Math.max(16, W * .035), x0 = (W - bw - gap - tw) / 2, bh = 290;
      return {W:W, H:H, mob:mob, yB:yB, steps:{x:10, y:8, w:W - 20, h:mob ? 96 : 84}, bot:{x:x0, w:bw, h:bh}, capY:yB - bh - 22, tray:{cx:x0 + bw + gap + tw / 2, w:tw}}; }
    /* nombre d'ions visibles au temps ph */
    /* instants d'apparition de chaque ion : un de chaque à l'étape 1, puis on complète le côté le moins chargé */
    function births(r, T0){
      var b = [[0], [.25]], nc = 1, na = 1, e = 0;
      while (nc < r.n || na < r.m){ var tt = T0.t2 + .4 + e * .55; e++; if ((nc * r.qc <= na * r.qa && nc < r.n) || na >= r.m){ nc++; b[0].push(tt); } else { na++; b[1].push(tt); } }
      return b;
    }
    function shown(r, T0){ var b = births(r, T0); return [b[0].filter(function(t){ return st.ph >= t; }).length, b[1].filter(function(t){ return st.ph >= t; }).length]; }
    function bottle(ctx, L, r, p, T0){
      var b = L.bot, x = b.x, w = b.w, h = b.h, yb = L.yB, top = yb - h, cx = x + w / 2;
      V3.shadow(ctx, cx, yb + 2, w * .55, 7, .35);
      /* verre brun */
      var g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "#3b2210"); g.addColorStop(.28, "#8a5526"); g.addColorStop(.5, "#6b3d18"); g.addColorStop(1, "#2c180a");
      var sh = h * .2, neck = w * .36;
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - neck / 2, top + 22); ctx.lineTo(cx - neck / 2, top + sh); ctx.quadraticCurveTo(x, top + sh + 6, x, top + sh + 40); ctx.lineTo(x, yb - 12); ctx.quadraticCurveTo(x, yb, x + 12, yb); ctx.lineTo(x + w - 12, yb); ctx.quadraticCurveTo(x + w, yb, x + w, yb - 12); ctx.lineTo(x + w, top + sh + 40); ctx.quadraticCurveTo(x + w, top + sh + 6, cx + neck / 2, top + sh); ctx.lineTo(cx + neck / 2, top + 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.22)"; C4rr(ctx, x + w * .1, top + sh + 30, w * .07, h * .6, 6); ctx.fill();
      /* bouchon rodé */
      var gs = ctx.createLinearGradient(cx - neck / 2, 0, cx + neck / 2, 0); gs.addColorStop(0, "#b9c3cf"); gs.addColorStop(.45, "#f4f7fa"); gs.addColorStop(1, "#8f9aa8");
      ctx.fillStyle = gs; C4rr(ctx, cx - neck / 2 - 2, top + 8, neck + 4, 18, 4); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, top + 8, neck * .42, 9, 0, Math.PI, 0); ctx.fill();
      /* étiquette */
      var lx = x + 10, lw = w - 20, ly = top + sh + 46, lh = h - sh - 64;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 4; ctx.fillStyle = "#fbf8f0"; C4rr(ctx, lx, ly, lw, lh, 6); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2; C4rr(ctx, lx + 4, ly + 4, lw - 8, lh - 8, 4); ctx.stroke();
      return {lx:lx, lw:lw, ly:ly, lh:lh, cx:cx};
    }
    /* texte sur plusieurs lignes, centré ; renvoie la hauteur */
    function wrapC(txt, x, y, maxW, size, col, wt){ var ctx = c.ctx; ctx.save(); ctx.font = (wt || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var words = txt.split(" "), lines = [], cur = ""; words.forEach(function(wd){ var t = cur ? cur + " " + wd : wd; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = wd; } else cur = t; }); if (cur) lines.push(cur); ctx.restore(); lines.forEach(function(l, i){ T(c, l, x, y + i * size * 1.25, {size:size, color:col, weight:wt || 800}); }); return lines.length * size * 1.25; }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, p = st.ord[st.i], ck = p[0], ak = p[1], r = build(ck, ak), T0 = times(r), C = CAT[ck], A = AN[ak], dir = sens.value;
      var ns = shown(r, T0), step = st.ph < T0.t1 ? 0 : st.ph < T0.t2 ? 1 : st.ph < T0.t3 ? 2 : 3, G = geo(ck, ak);
      c.clear();
      /* réserve du labo : mur, étagère au fond, paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yB); gw.addColorStop(0, "#f1f4f8"); gw.addColorStop(1, "#dbe3ec"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yB);
      var shY = L.steps.y + L.steps.h + 64; var gsh = ctx.createLinearGradient(0, shY, 0, shY + 10); gsh.addColorStop(0, "#c9a57a"); gsh.addColorStop(1, "#8f6a43"); ctx.fillStyle = gsh; ctx.fillRect(0, shY, W, 10);
      var rr0 = rnd3(9); for (var fI = 0; fI < 9; fI++){ var fx = 20 + fI * (W - 40) / 8 + (rr0() - .5) * 10, fh = 34 + rr0() * 16, fw = 18 + rr0() * 8; ctx.fillStyle = fI % 3 ? "rgba(110,70,35,.32)" : "rgba(80,110,140,.28)"; C4rr(ctx, fx - fw / 2, shY - fh, fw, fh, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(fx - fw / 2 + 3, shY - fh * .6, fw - 6, fh * .3); }
      var gb = ctx.createLinearGradient(0, L.yB, 0, H); gb.addColorStop(0, "#5b6778"); gb.addColorStop(.12, "#3f4a5b"); gb.addColorStop(1, "#232b37"); ctx.fillStyle = gb; ctx.fillRect(0, L.yB, W, H - L.yB); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, L.yB, W, 1.5);
      /* ---- les trois étapes ---- */
      var sp = L.steps; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.fillStyle = "#26303f"; C4rr(ctx, sp.x, sp.y, sp.w, sp.h, 10); ctx.fill(); ctx.restore();
      var ionsL = catTxt(ck) + " et " + ionTxt(ak), neuL = r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0", fL = dir === "f" ? "formule : " + r.f : "nom : " + r.nom;
      var lines = [["1", "les ions : " + ionsL], ["2", "neutralité : " + neuL], ["3", fL]], lh = (sp.h - 12) / 3;
      lines.forEach(function(l, i){ var y = sp.y + 6 + lh * (i + .5), on = step === i + 1 || (step === 0 && i === 0), past = step > i + 1, col = past ? "#c9d3df" : on ? "#ffd27a" : "#6f7d90";
        V3.ball(ctx, sp.x + 18, y, 9, on ? "#d18a1a" : "#4a5568"); T(c, l[0], sp.x + 18, y + .5, {size:12, color:"#fff", weight:800});
        var txt = past ? l[1] : on ? (i === 1 ? "neutralité : " + ns[0] + " × (+" + r.qc + ") + " + ns[1] + " × (−" + r.qa + ") = " + sgn(ns[0] * r.qc - ns[1] * r.qa) : l[1]) : l[1].split(" : ")[0] + " : …"; T(c, txt, sp.x + 34, y, {size:on ? (L.mob ? 14 : 16) : 13, color:col, weight:800, align:"left"}); });
      /* ---- flacon et étiquette ---- */
      var lb = bottle(ctx, L, r, p, T0), lcx = lb.cx, ly = lb.ly + 18, maxW = lb.lw - 24;
      var showF = dir === "n" || step >= 3, showN = dir === "f" || step >= 3, wr = st.ph >= T0.t3 ? Math.min(1, (st.ph - T0.t3) / .8) : 1;
      var nameSize = L.mob ? 15 : 17, hN = 0;
      if (showN){
        ctx.save(); if (dir === "n" && step >= 3) ctx.globalAlpha = wr;
        /* le nom, coupé en deux : l'anion (rouge) puis le cation (bleu) */
        var hl = step >= 1 && step < 3;
        hN = wrapC(A[1], lcx, ly + 6, maxW, nameSize, "#1f2733");
        hN += wrapC(C[4], lcx, ly + 6 + hN, maxW, nameSize, "#1f2733");
        ctx.restore();
      }
      var fy = showN ? ly + 6 + hN + (L.mob ? 30 : 40) : ly + lb.lh * .32;
      if (showF){
        var fs = Math.min(L.mob ? 34 : 42, maxW / Math.max(2.2, r.f.length * .55));
        ctx.save(); if (dir === "f") ctx.globalAlpha = wr; T(c, r.f, lcx, fy, {size:fs * .9, color:"#1f2733", weight:800}); ctx.restore();
      } else if (step >= 2) T(c, "?", lcx, fy, {size:L.mob ? 30 : 36, color:"#8a95a3", weight:800});
      if (dir === "n" && !showN && step >= 1){
        /* sens formule → nom : la formule se lit cation puis anion */
        T(c, "cation : " + C[1], lcx, fy + (L.mob ? 34 : 40), {size:13, color:"#3a4556", weight:700});
        T(c, "anion : " + A[1], lcx, fy + (L.mob ? 52 : 60), {size:13, color:"#3a4556", weight:700});
      }
      /* ---- verre de montre et ions en 3D ---- */
      var tr = L.tray, tyb = L.yB - 6, tcx = tr.cx, rx = tr.w / 2 - 6, ry = rx * .26;
      var n = r.n + r.m, items = [], maxR = Math.max(G[0].R, G[1].R), d = maxR * 2 + .6, BT = births(r, T0);
      /* deux rangées : les cations derrière, côte à côte ; les anions devant, en ligne (places de la formule finale) */
      var pos = [], dz = maxR * 2 + .5;
      for (var i0 = 0; i0 < r.n; i0++) pos.push({kind:0, j:i0, p:[(i0 - (r.n - 1) / 2) * d, 0, -dz / 2], i:i0});
      for (i0 = 0; i0 < r.m; i0++) pos.push({kind:1, j:i0, p:[(i0 - (r.m - 1) / 2) * d, 0, dz / 2], i:r.n + i0});
      var ext = (Math.max(r.n, r.m) - 1) * d / 2 + maxR + .2, sc0 = Math.min(34 / maxR, rx * .84 / ext, (L.mob ? 190 : 240) / (2 * ext)); /* un ion ne dépasse jamais ~35 px de rayon */
      st.sc += (sc0 - st.sc) * .15; var sc = st.sc, cyI = tyb - ry - 6;
      V3.shadow(ctx, tcx, tyb + 2, rx * 1.05, ry * .7, .3);
      var gG = ctx.createRadialGradient(tcx - rx * .3, tyb - ry, 2, tcx, tyb - ry * .4, rx); gG.addColorStop(0, "rgba(255,255,255,.85)"); gG.addColorStop(1, "rgba(200,215,230,.55)");
      ctx.fillStyle = gG; ctx.beginPath(); ctx.ellipse(tcx, tyb - ry * .6, rx, ry, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,110,135,.6)"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(tcx, tyb - ry * .6, rx * .8, ry * .7, 0, 3.6, 4.6); ctx.stroke();
      var v = st.v;
      pos.forEach(function(o){
        var g = G[o.kind], born = Math.min(1, Math.max(0, (st.ph - BT[o.kind][o.j]) / .35)), lift = (1 - ease(born)) * 3;
        var base = [o.p[0], g.R * .9 + lift, o.p[2]];
        var sq = V3.proj([o.p[0], 0, o.p[2]], v, sc, tcx, cyI); V3.shadow(ctx, sq.x, sq.y + 1, g.R * sc * .95, g.R * sc * .3, .22 * born); V3.shadow(ctx, sq.x, sq.y + 1, g.R * sc * .5, g.R * sc * .16, .5 * born); /* ombre de contact */
        var spin = [o.i * 1.7, o.i * .9];
        g.atoms.forEach(function(a, j){ var w = V3.spin(a.p, spin[0], spin[1]); items.push({p:V3.proj([base[0] + w[0], base[1] + w[1], base[2] + w[2]], v, sc, tcx, cyI), a:a, al:born}); });
        g.bonds.forEach(function(bd){ var wa = V3.spin(g.atoms[bd[0]].p, spin[0], spin[1]), wb = V3.spin(g.atoms[bd[1]].p, spin[0], spin[1]); var pa = V3.proj([base[0] + wa[0], base[1] + wa[1], base[2] + wa[2]], v, sc, tcx, cyI), pb = V3.proj([base[0] + wb[0], base[1] + wb[1], base[2] + wb[2]], v, sc, tcx, cyI); items.push({bond:[pa, pb], z:(pa.z + pb.z) / 2 - .05, al:born}); });
      });
      items.forEach(function(it){ if (!it.bond) it.z = it.p.z; });
      items.sort(function(a1, b1){ return a1.z - b1.z; }).forEach(function(it){ if (it.al < .02) return; if (it.bond){ ctx.save(); ctx.globalAlpha = it.al; V3.bond(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#8d99aa"); ctx.restore(); } else V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, it.al); });
      /* compteur de charges au-dessus du verre de montre */
      if (step >= 1){
        var plus = ns[0] * r.qc, minus = ns[1] * r.qa, q = plus - minus, cy0 = Math.max(L.steps.y + L.steps.h + 22, L.mob ? L.capY + 34 : 0, cyI - dz / 2 * sc * Math.sin(v.b) - 2.3 * maxR * sc - (L.mob ? 50 : 56));
        T(c, ns[0] + " × " + catTxt(ck), tcx - 12, cy0, {size:L.mob ? 13 : 15, color:"#1f4b9e", weight:800, align:"right", bg:"rgba(255,255,255,.92)"});
        T(c, ns[1] + " × " + ionTxt(ak), tcx + 28, cy0, {size:L.mob ? 13 : 15, color:"#c0321d", weight:800, align:"left", bg:"rgba(255,255,255,.92)"});
        ctx.save(); ctx.font = "800 " + (L.mob ? 13 : 15) + "px Mulish, system-ui, sans-serif"; var wC = ctx.measureText(ns[0] + " × " + catTxt(ck)).width; ctx.restore();
        V3.ball(ctx, tcx - 12 - wC - 16, cy0, 7, G[0].atoms[0].col); V3.ball(ctx, tcx + 14, cy0, 7, G[1].atoms[0].col);
        T(c, "charges : +" + plus + " − " + minus + " = " + (q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"), tcx, cy0 + (L.mob ? 26 : 30), {size:L.mob ? 15 : 18, color:q === 0 ? "#1d5e47" : "#8a5200", weight:800});
      }
      /* ---- étape en cours, répétée en grand au-dessus du flacon ---- */
      var capT = ["Étape 1 · " + (dir === "f" ? "le nom donne les ions" : "la formule donne les ions"), "Étape 1 · " + (dir === "f" ? "le nom donne les ions" : "la formule donne les ions"), "Étape 2 · on équilibre les charges", "Étape 3 · " + (dir === "f" ? "la formule s'écrit" : "le nom s'écrit")][step];
      ctx.save(); ctx.font = "800 " + (L.mob ? 14 : 15) + "px Mulish, system-ui, sans-serif"; var capW = ctx.measureText(capT).width + 26; ctx.restore();
      var capX = Math.max(8 + capW / 2, Math.min(W - 8 - capW / 2, L.bot.x + L.bot.w / 2));
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = step >= 3 ? "#1d5e47" : "#26303f"; C4rr(ctx, capX - capW / 2, L.capY - 14, capW, 28, 14); ctx.fill(); ctx.restore();
      T(c, capT, capX, L.capY, {size:L.mob ? 14 : 15, color:step >= 3 ? "#e6f6ec" : "#ffd27a", weight:800});
      /* ---- lectures ---- */
      ro.set(0, step >= 1 ? catTxt(ck) + " et " + ionTxt(ak) : "…"); ro.set(1, step >= 3 ? r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0" : "…"); ro.set(2, dir === "n" || step >= 3 ? r.f : "…"); ro.set(3, dir === "f" || step >= 3 ? r.nom : "…");
      if (step < 3) nt.set(["Lis le nom (ou la formule) sur l'étiquette du flacon.", dir === "f" ? "Étape 1 : le nom donne les deux ions. Le premier mot désigne l'anion, la suite le cation." : "Étape 1 : la formule donne les deux ions. On lit d'abord le cation, puis l'anion.", "Étape 2 : on ajoute des ions du côté le moins chargé jusqu'à ce que la somme des charges soit nulle.", ""][step], "");
      else nt.set((dir === "f" ? "Dans « " + r.nom + " », le premier mot désigne l'anion " + ionTxt(ak) + ", la suite le cation " + catTxt(ck) + ". " : "Dans " + r.f + ", on lit d'abord le cation (" + catTxt(ck) + "), puis l'anion (" + ionTxt(ak) + "). ") +
        "Il faut " + r.n + " cation" + (r.n > 1 ? "s" : "") + " pour " + r.m + " anion" + (r.m > 1 ? "s" : "") + " : " + r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0, d'où <b>" + r.f + "</b>." + ((r.n > 1 && C[3]) || (r.m > 1 && A[3]) ? " Les parenthèses montrent que l'ion polyatomique est répété." : ""), step >= 3 ? "ok" : "");
    });
    lp.play();
  }
});

/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026, même outil que le cours de Seconde) ---------- */
function rnd3(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function adaptH(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); }
function ease(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
var V3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed){
    var n = list.length, P = [], V = [], rnd = rnd3(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .02, f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 40 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++) for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();
/* ---------- 3 · Familles de composés : modèles 3D et arbre de décision ---------- */
function V3hAt(o, L){ return V3.hAt(o, L); }
function gm(center, dirs, d, hOn, dbl){ /* molécule centrée : atome central + O autour, H sur certains O, liaisons doubles sur les O de dbl */
  var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
  dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:"O"}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
  (hOn || []).forEach(function(i){ atoms.push({p:V3hAt(atoms[i + 1].p, .97), el:"H", role:"H"}); bonds.push([i + 1, atoms.length - 1]); });
  return {atoms:atoms, bonds:bonds};
}
var s3f = 1 / Math.sqrt(3), TETf = [[s3f, s3f, s3f], [s3f, -s3f, -s3f], [-s3f, s3f, -s3f], [-s3f, -s3f, s3f]], TRIf = [[0, 1, 0], [.866, -.5, 0], [-.866, -.5, 0]];
var MOLF = {
  CO2:{atoms:[{p:[0, 0, 0], el:"C"}, {p:[1.3, 0, 0], el:"O", role:"O"}, {p:[-1.3, 0, 0], el:"O", role:"O"}], bonds:[[0, 1, 2], [0, 2, 2]]},
  SO2:{atoms:[{p:[0, .3, 0], el:"S"}, {p:[1.2, -.45, 0], el:"O", role:"O"}, {p:[-1.2, -.45, 0], el:"O", role:"O"}], bonds:[[0, 1, 2], [0, 2, 2]]},
  HCl:{atoms:[{p:[-.8, 0, 0], el:"H", role:"H"}, {p:[.55, 0, 0], el:"Cl"}], bonds:[[0, 1]]},
  HNO3:gm("N", TRIf, 1.22, [2], [0]), H2SO4:gm("S", TETf, 1.4, [0, 1], [2, 3]), H3PO4:gm("P", TETf, 1.42, [0, 1, 2], [3]), H2CO3:gm("C", TRIf, 1.25, [1, 2], [0])
};
var FAM = [
 {f:"CaO", fp:["Ca", "O"], n:"oxyde de calcium", c:"Ca²⁺", a:"O²⁻", fam:"oxyde", ions:[["Ca", 2, 1], ["O", -2, 1]]},
 {f:"CO₂", fp:["C", "O₂"], n:"dioxyde de carbone", c:"C", a:"O (×2)", fam:"oxyde", mol:"CO2", ex:"Un non-métal associé à l'oxygène : c'est aussi un oxyde."},
 {f:"Fe₂O₃", fp:["Fe₂", "O₃"], n:"oxyde de fer (III)", c:"Fe³⁺", a:"O²⁻", fam:"oxyde", ions:[["Fe", 3, 2], ["O", -2, 3]]},
 {f:"MgO", fp:["Mg", "O"], n:"oxyde de magnésium", c:"Mg²⁺", a:"O²⁻", fam:"oxyde", ions:[["Mg", 2, 1], ["O", -2, 1]]},
 {f:"Al₂O₃", fp:["Al₂", "O₃"], n:"oxyde d'aluminium", c:"Al³⁺", a:"O²⁻", fam:"oxyde", ions:[["Al", 3, 2], ["O", -2, 3]]},
 {f:"SO₂", fp:["S", "O₂"], n:"dioxyde de soufre", c:"S", a:"O (×2)", fam:"oxyde", mol:"SO2", ex:"Un non-métal et l'oxygène seulement."},
 {f:"HCl", fp:["H", "Cl"], n:"chlorure d'hydrogène (acide chlorhydrique en solution)", c:"H⁺", a:"Cl⁻", fam:"acide", mol:"HCl"},
 {f:"HNO₃", fp:["H", "NO₃"], n:"acide nitrique", c:"H⁺", a:"NO₃⁻", fam:"acide", mol:"HNO3"},
 {f:"H₂SO₄", fp:["H₂", "SO₄"], n:"acide sulfurique", c:"H⁺ (×2)", a:"SO₄²⁻", fam:"acide", mol:"H2SO4"},
 {f:"H₃PO₄", fp:["H₃", "PO₄"], n:"acide phosphorique", c:"H⁺ (×3)", a:"PO₄³⁻", fam:"acide", mol:"H3PO4"},
 {f:"H₂CO₃", fp:["H₂", "CO₃"], n:"acide carbonique", c:"H⁺ (×2)", a:"CO₃²⁻", fam:"acide", mol:"H2CO3"},
 {f:"NaOH", fp:["Na", "OH"], n:"hydroxyde de sodium", c:"Na⁺", a:"HO⁻", fam:"base", ions:[["Na", 1, 1], ["OH", -1, 1]]},
 {f:"Ca(OH)₂", fp:["Ca", "(OH)₂"], n:"hydroxyde de calcium", c:"Ca²⁺", a:"HO⁻ (×2)", fam:"base", ions:[["Ca", 2, 1], ["OH", -1, 2]]},
 {f:"KOH", fp:["K", "OH"], n:"hydroxyde de potassium", c:"K⁺", a:"HO⁻", fam:"base", ions:[["K", 1, 1], ["OH", -1, 1]]},
 {f:"Mg(OH)₂", fp:["Mg", "(OH)₂"], n:"hydroxyde de magnésium", c:"Mg²⁺", a:"HO⁻ (×2)", fam:"base", ions:[["Mg", 2, 1], ["OH", -1, 2]]},
 {f:"Al(OH)₃", fp:["Al", "(OH)₃"], n:"hydroxyde d'aluminium", c:"Al³⁺", a:"HO⁻ (×3)", fam:"base", ions:[["Al", 3, 1], ["OH", -1, 3]]},
 {f:"NaCl", fp:["Na", "Cl"], n:"chlorure de sodium", c:"Na⁺", a:"Cl⁻", fam:"sel", ions:[["Na", 1, 1], ["Cl", -1, 1]]},
 {f:"CaCO₃", fp:["Ca", "CO₃"], n:"carbonate de calcium", c:"Ca²⁺", a:"CO₃²⁻", fam:"sel", ions:[["Ca", 2, 1], ["CO3", -2, 1]]},
 {f:"KNO₃", fp:["K", "NO₃"], n:"nitrate de potassium", c:"K⁺", a:"NO₃⁻", fam:"sel", ions:[["K", 1, 1], ["NO3", -1, 1]]},
 {f:"CuSO₄", fp:["Cu", "SO₄"], n:"sulfate de cuivre (II)", c:"Cu²⁺", a:"SO₄²⁻", fam:"sel", ions:[["Cu", 2, 1], ["SO4", -2, 1]]},
 {f:"MgCl₂", fp:["Mg", "Cl₂"], n:"chlorure de magnésium", c:"Mg²⁺", a:"Cl⁻ (×2)", fam:"sel", ions:[["Mg", 2, 1], ["Cl", -1, 2]]},
 {f:"Na₂SO₄", fp:["Na₂", "SO₄"], n:"sulfate de sodium", c:"Na⁺ (×2)", a:"SO₄²⁻", fam:"sel", ions:[["Na", 1, 2], ["SO4", -2, 1]]},
 {f:"AgCl", fp:["Ag", "Cl"], n:"chlorure d'argent", c:"Ag⁺", a:"Cl⁻", fam:"sel", ions:[["Ag", 1, 1], ["Cl", -1, 1]]},
 {f:"(NH₄)₂SO₄", fp:["(NH₄)₂", "SO₄"], n:"sulfate d'ammonium", c:"NH₄⁺ (×2)", a:"SO₄²⁻", fam:"sel", ions:[["NH4", 1, 2], ["SO4", -2, 1]]}
];
var FRULE = {
  oxyde:"<b>Oxyde</b> : deux éléments seulement, dont l'oxygène (ion O²⁻ avec un métal, ou molécule avec un non-métal).",
  acide:"<b>Acide</b> : la formule commence par H ; dans l'eau, ces H partent sous forme d'ions H⁺ et laissent un anion (ce n'est pas H₂O).",
  base:"<b>Base (hydroxyde)</b> : un cation métallique associé à un ou plusieurs ions hydroxyde HO⁻ (écrits OH dans la formule).",
  sel:"<b>Sel</b> : un cation (métal ou NH₄⁺) et un anion qui n'est ni O²⁻ ni HO⁻."
};
var FCOL = {oxyde:"#c0321d", acide:"#c26a0c", base:"#0e7f96", sel:"#24775a"};
var FQ = [["Commence par\u00a0H\u00a0?", "acide"], ["Contient\u00a0HO⁻\u00a0?", "base"], ["2\u00a0éléments, dont\u00a0O\u00a0?", "oxyde"]];
SFA.sim({
  id:"c3-c08-familles", ch:"c08", tag:"Classification",
  titre:"Oxyde, acide, base ou sel ? Reconnaître la famille d'une formule",
  resume:"Chaque composé apparaît en 3D (fais-le tourner) pendant qu'un jeton descend l'arbre des trois questions qui donnent sa famille.",
  but:"Choisis un composé ou laisse-les défiler. Fais tourner le modèle 3D à la souris : les atomes qui décident de la famille sont cerclés (H libérables, ions HO⁻, oxygène, ou le couple cation + anion). À droite, la question en cours s'allume et le pion suit la flèche « oui » ou « non » jusqu'à la famille.",
  aRetenir:"On pose trois questions dans l'ordre. 1) La formule commence par H (et ce n'est pas H₂O) ? Acide : H⁺ + anion. 2) Elle contient l'ion hydroxyde HO⁻ (écrit OH dans la formule, comme dans NaOH) ? Base : cation métallique + HO⁻. 3) Deux éléments seulement, dont l'oxygène ? Oxyde. Sinon, c'est un sel : un cation (métal ou NH₄⁺) + un anion qui n'est ni O²⁻ ni HO⁻.",
  piege:"NaOH est une base (ion HO⁻), pas un sel. H₂O n'est pas un acide. CO₂ est un oxyde même s'il n'y a pas de métal. Un sel n'est pas forcément du sel de cuisine : CaCO₃ (calcaire) et CuSO₄ sont des sels. L'ordre des questions compte : H₂SO₄ contient de l'oxygène, mais il commence par H, c'est un acide. L'arbre a ses limites : l'acide éthanoïque CH₃COOH est un acide alors que sa formule ne commence pas par H, et l'ammoniac NH₃ est une base sans ion HO⁻.",
  build:function(k, S){
    var c = k.canvas(440); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 600 : 450; });
    var sel = k.select("Composé", FAM.map(function(q, i){ return [i, q.f + " — " + q.n.split(" (")[0]]; }), 0, function(){ go(+sel.value, true); });
    k.button("◀ Précédent", function(){ go((st.i + FAM.length - 1) % FAM.length, true); });
    k.button("Suivant ▶", function(){ go((st.i + 1) % FAM.length, true); });
    var autoT = k.toggle("Défilement automatique", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Famille", "1re partie (cation)", "2e partie (anion)"]);
    var nt = k.note("", "ok");
    var st = {i:0, tt:0, t:0, auto:true, v:{a:.6, b:.3, k:.05, bmin:-.8, bmax:.9, user:0}, model:null, off:0};
    function go(i, user){ st.i = i; st.tt = 0; st.off = 0; sel.set(i); if (user && st.auto){ st.auto = false; autoT.set(false); } build(); }
    function build(){
      var q = FAM[st.i], items = []; st.cryst = false;
      if (q.mol){ items.push({g:V3.ion({s:"mol", mol:MOLF[q.mol]}), pos:[0, 0, 0], ang:[0, 0], role:null}); }
      else {
        var list = [], mono11 = q.ions.length === 2 && q.ions[0][2] === 1 && q.ions[1][2] === 1 && V3.ion({s:q.ions[0][0]}).atoms.length === 1 && V3.ion({s:q.ions[1][0]}).atoms.length === 1;
        if (mono11){ var gc = V3.ion({s:q.ions[0][0]}), ga = V3.ion({s:q.ions[1][0]}); gc.atoms[0].r = ga.atoms[0].r * ({"NaCl":.56, "MgO":.51, "CaO":.71, "AgCl":.64}[q.f] || .7); gc.R = gc.atoms[0].r; var d = (gc.R + ga.R) * 1.12; st.cryst = true;
          for (var x = 0; x < 2; x++) for (var y = 0; y < 2; y++) for (var z = 0; z < 2; z++){ var cat = (x + y + z) % 2 === 0; items.push({g:cat ? gc : ga, pos:[(x - .5) * d, (y - .5) * d, (z - .5) * d], ang:[0, 0], role:cat ? "cat" : "an"}); } }
        else {
          var units = q.ions.reduce(function(s, d2){ return s + d2[2]; }, 0) <= 2 ? 2 : 1;
          for (var u = 0; u < units; u++) q.ions.forEach(function(d2){ for (var j = 0; j < d2[2]; j++){ var g = V3.ion({s:d2[0]}); list.push({q:d2[1], R:g.R, g:g, role:d2[1] > 0 ? "cat" : "an"}); } });
          var Pp = V3.relax(list, 23 + st.i * 7);
          list.forEach(function(it, j){ items.push({g:it.g, pos:Pp[j], ang:[j * 1.9, j * .7], role:it.role}); });
        }
      }
      var ext = 1.4; items.forEach(function(it){ ext = Math.max(ext, Math.sqrt(it.pos[0] * it.pos[0] + it.pos[1] * it.pos[1] + it.pos[2] * it.pos[2]) + it.g.R); });
      st.model = {items:items, ext:ext};
    }
    function hot(q, it, a){
      if (q.fam === "acide") return a.el === "H" ? "#c26a0c" : null;
      if (q.fam === "base") return it.role === "an" ? "#0e7f96" : null;
      if (q.fam === "oxyde") return a.el === "O" ? "#c0321d" : null;
      return it.role === "cat" ? "#1f4b9e" : it.role === "an" ? "#24775a" : null;
    }
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    build();
    var lp = k.loop(function(dt){ st.t += dt; st.tt += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a += dt * .45; if (st.auto && st.tt > 6.5) go((st.i + 1) % FAM.length, false); k.redraw(); });
    k.draw(function(){
      if (!st.model) return;
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, q = FAM[st.i], fc = FCOL[q.fam];
      var vw = mob ? W : W * .56, vh = mob ? 350 : H, cx = vw / 2;
      c.clear();
      var gb = ctx.createLinearGradient(0, 0, 0, H); gb.addColorStop(0, "#f5f8fc"); gb.addColorStop(1, "#e4ebf3"); ctx.fillStyle = gb; ctx.fillRect(0, 0, W, H);
      /* paillasse floue au fond */
      var R = mob ? Math.min(vw * .4, 116) : Math.min(vw * .4, vh * .3), py = (mob ? vh - 58 : H - 82);
      var gbench = ctx.createLinearGradient(0, py - 30, 0, py + 40); gbench.addColorStop(0, "rgba(120,135,155,0)"); gbench.addColorStop(.5, "rgba(120,135,155,.18)"); gbench.addColorStop(1, "rgba(120,135,155,.28)"); ctx.fillStyle = gbench; ctx.fillRect(0, py - 30, vw, (mob ? vh : H) - py + 30);
      ctx.save(); ctx.filter = "blur(4px)"; var gbk = ctx.createLinearGradient(0, py - R * .9, 0, py - R * .9 + 26); gbk.addColorStop(0, "#c9d2dd"); gbk.addColorStop(1, "#aeb9c7"); ctx.fillStyle = gbk; ctx.fillRect(-10, py - R * .9, vw + 20, 26); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-10, py - R * .9, vw + 20, 3);
      ctx.fillStyle = "rgba(150,165,185,.35)"; ctx.fillRect(vw * .08, py - R * .9 - 60, 18, 60); ctx.fillRect(vw * .85, py - R * .9 - 44, 26, 44); ctx.restore();
      var sc = R / st.model.ext, cy = py - R - 6 + st.off;
      /* socle */
      V3.shadow(ctx, cx, py + 6, R * .95, R * .14, .35);
      var gp = ctx.createLinearGradient(cx - R, 0, cx + R, 0); gp.addColorStop(0, "#8a96a8"); gp.addColorStop(.45, "#eef2f7"); gp.addColorStop(1, "#7a8698");
      ctx.fillStyle = "#5d6a7e"; ctx.beginPath(); ctx.ellipse(cx, py + 5, R * .8, R * .11, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(cx - R * .8, py, R * 1.6, 5);
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, py, R * .8, R * .11, 0, 0, 6.2832); ctx.fill();
      /* modèle 3D trié en profondeur ; il repose sur le socle */
      var list = [], bottom = -1e9;
      st.model.items.forEach(function(it){ var pts = it.g.atoms.map(function(a){ var w = V3.spin(a.p, it.ang[0], it.ang[1]); return V3.proj([it.pos[0] + w[0], it.pos[1] + w[1], it.pos[2] + w[2]], st.v, sc, cx, cy); });
        it.g.bonds.forEach(function(b){ list.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, b:[pts[b[0]], pts[b[1]]], o:b[2] || 1}); });
        it.g.atoms.forEach(function(a, j){ list.push({z:pts[j].z, p:pts[j], a:a, it:it}); bottom = Math.max(bottom, pts[j].y + a.r * sc * pts[j].s); }); });
      st.off += ((py - 3) - bottom) * .15;
      V3.shadow(ctx, cx, py - 1, R * .55, R * .07, .45);
      list.sort(function(x, y){ return x.z - y.z; }).forEach(function(o){
        if (o.b){ var w = Math.max(2, sc * .2); if (o.o === 2){ var dx = o.b[1].x - o.b[0].x, dy = o.b[1].y - o.b[0].y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * w * .7, oy = dx / L * w * .7;
            V3.bond(ctx, {x:o.b[0].x + ox, y:o.b[0].y + oy}, {x:o.b[1].x + ox, y:o.b[1].y + oy}, w * .7, "#94a0b1"); V3.bond(ctx, {x:o.b[0].x - ox, y:o.b[0].y - oy}, {x:o.b[1].x - ox, y:o.b[1].y - oy}, w * .7, "#94a0b1"); }
          else V3.bond(ctx, o.b[0], o.b[1], w, "#94a0b1"); return; }
        var r = o.a.r * sc * o.p.s, h = hot(q, o.it, o.a);
        V3.ball(ctx, o.p.x, o.p.y, r, o.a.col);
        if (h){ ctx.save(); ctx.strokeStyle = h; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(o.p.x, o.p.y, r + 2.5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      });
      /* formule (police du site), en deux parties colorées */
      var c1 = q.fam === "acide" ? "#c26a0c" : "#1f4b9e", c2 = q.fam === "base" ? "#0e7f96" : q.fam === "oxyde" ? "#c0321d" : "#24775a", fs = mob ? 28 : 32;
      ctx.save(); ctx.font = "800 " + fs + "px Mulish, system-ui, sans-serif"; var w1 = ctx.measureText(q.fp[0]).width, w2 = ctx.measureText(q.fp[1]).width; ctx.restore();
      var fx = cx - (w1 + w2) / 2, fy = mob ? 24 : 32;
      T(c, q.fp[0], fx, fy, {size:fs, color:c1, align:"left", weight:800}); T(c, q.fp[1], fx + w1, fy, {size:fs, color:c2, align:"left", weight:800});
      T(c, q.n.split(" (")[0] + (q.mol ? "" : " · extrait d'un cristal"), cx, fy + 25, {size:12.5, color:"#5f6b7a"});
      /* légende sur deux lignes, adaptée au composé */
      var els = q.f.match(/[A-Z][a-z]?/g), l1, l2;
      if (q.fam === "acide"){ l1 = "La formule commence par H"; l2 = "→ acide : " + q.c + " + " + q.a + " dans l'eau"; }
      else if (q.fam === "base"){ l1 = "Ions HO⁻ avec le métal " + els[0]; l2 = "→ base : " + q.c + " + " + q.a; }
      else if (q.fam === "oxyde"){ l1 = "2 éléments : " + els[0] + " et O"; l2 = "→ oxyde"; }
      else { l1 = "Cation " + q.c + " + anion " + q.a; l2 = "→ sel"; }
      T(c, l1, cx, py + R * .11 + 22, {size:12.5, color:"#2c3a4e", bg:"rgba(255,255,255,.9)"});
      var stopF = q.fam === "acide" ? 0 : q.fam === "base" ? 1 : q.fam === "oxyde" ? 2 : 3;
      if (st.tt / 1.1 > stopF + .5) T(c, l2, cx, py + R * .11 + 44, {size:13, color:fc, bg:"rgba(255,255,255,.9)", weight:800});
      /* arbre de décision : la question en cours s'allume, puis la flèche choisie */
      var px0 = mob ? 6 : W * .58, tx0 = px0 + 24, tx1 = W - 10, ty0 = mob ? vh + 30 : 28, rowH = mob ? (H - 80 - ty0 - 16) / 3.52 : (H - 60) / 3.6, qW = (tx1 - tx0) * .6, fW = (tx1 - tx0) - qW - 26;
      var stop = q.fam === "acide" ? 0 : q.fam === "base" ? 1 : q.fam === "oxyde" ? 2 : 3, prog = Math.min(stop + 1, st.tt / 1.1), curQ = Math.min(stop, Math.floor(prog));
      if (!mob){ D.panel(c, px0 - 6, ty0 - 16, tx1 - px0 + 12, H - ty0, {shadow:false, fill:"rgba(255,255,255,.6)"}); }
      T(c, "Trois questions, dans l'ordre", (tx0 + tx1) / 2, ty0 - 2, {size:12, color:"#5f6b7a"});
      var nodes = [];
      FQ.forEach(function(Q, i){
        var y = ty0 + 16 + i * rowH, done = prog > i + .5, yes = done && stop === i, no = done && stop > i, asking = i === curQ && !done && i < 3;
        nodes.push([tx0 + qW / 2, y + rowH * .32]);
        ctx.save(); ctx.fillStyle = asking ? "#fff1d2" : yes ? V3.rgba(FCOL[Q[1]], .14) : "#fff"; C4rr(ctx, tx0, y, qW, rowH * .64, 10); ctx.fill(); ctx.strokeStyle = asking ? "#c26a0c" : yes ? FCOL[Q[1]] : no ? "#b8c2ce" : "#8a95a3"; ctx.lineWidth = asking || yes ? 2.4 : 1.2; ctx.stroke(); ctx.restore();
        wrapT(Q[0], tx0 + qW / 2, y + rowH * .32, qW - 14, no ? "#8a95a3" : "#0f1b2d");
        var bx = tx1 - fW;
        ctx.save(); ctx.fillStyle = yes ? FCOL[Q[1]] : V3.rgba(FCOL[Q[1]], .1); C4rr(ctx, bx, y + rowH * .06, fW, rowH * .52, 8); ctx.fill(); ctx.restore();
        T(c, Q[1].toUpperCase(), bx + fW / 2, y + rowH * .32, {size:mob ? 12.5 : 12, color:yes ? "#fff" : FCOL[Q[1]], weight:800});
        D.arrow(c, tx0 + qW + 3, y + rowH * .32, bx - 3, y + rowH * .32, yes ? FCOL[Q[1]] : "#c9d1db", yes ? 2.6 : 1.4);
        T(c, "oui", (tx0 + qW + bx) / 2, y + rowH * .32 - (mob ? 11 : 22), {size:12, color:yes ? FCOL[Q[1]] : "#a3adba", weight:yes ? 800 : 700});
        D.arrow(c, tx0 + qW / 2, y + rowH * .64 + 2, tx0 + qW / 2, y + rowH - 2, no ? "#2c3a4e" : "#c9d1db", no ? 2.6 : 1.4);
        T(c, "non", tx0 + qW / 2 + 12, y + rowH * .82, {size:12, color:no ? "#2c3a4e" : "#a3adba", align:"left", weight:no ? 800 : 700});
      });
      var ys = ty0 + 16 + 3 * rowH, sOn = stop === 3 && prog > 3.5;
      ctx.save(); ctx.fillStyle = sOn ? FCOL.sel : V3.rgba(FCOL.sel, .1); C4rr(ctx, tx0, ys, qW, rowH * .52, 8); ctx.fill(); ctx.restore();
      T(c, "sinon : SEL", tx0 + qW / 2, ys + rowH * .26, {size:12.5, color:sOn ? "#fff" : FCOL.sel, weight:800});
      nodes.push([tx0 + qW / 2, ys + rowH * .26]);
      /* pion : descend le long des questions, puis file vers la famille */
      var jx = px0 + 11, jy;
      if (prog < stop + .5){ var pi = Math.min(stop, Math.floor(prog)), fr = ease(Math.max(0, (prog - pi - .5) * 2)); jy = pi < 3 && pi < stop ? C4lerp(nodes[pi][1], nodes[pi + 1][1], prog - pi > .5 ? fr : 0) : nodes[pi][1]; }
      else { jy = nodes[stop][1]; }
      V3.ball(ctx, jx, jy, 10, fc);
      ro.set(0, q.fam);
      var sm = ro.el.querySelectorAll("small"), molec = !!q.mol;
      if (sm[1]) sm[1].textContent = q.fam === "acide" ? "Dans l'eau : cation" : molec ? "Élément 1" : "Cation";
      if (sm[2]) sm[2].textContent = q.fam === "acide" ? "Dans l'eau : anion" : molec ? "Élément 2" : "Anion";
      ro.set(1, q.c); ro.set(2, q.a);
      nt.set(FRULE[q.fam] + (q.ex ? " " + q.ex : "") + (molec && q.fam === "oxyde" ? " Ici : une molécule faite de " + q.c + " et " + q.a + "." : " Ici : " + q.c + " + " + q.a + "."), "ok");
      function wrapT(s, x, y, maxW, col){ ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var words = s.split(" "), lines = [], cur = ""; words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = w; } else cur = t; }); lines.push(cur); ctx.restore(); lines.forEach(function(l, i){ T(c, l, x, y + (i - (lines.length - 1) / 2) * 14, {size:12, color:col}); }); }
    });
    lp.play();
  }
});
function C4rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function C4lerp(a, b, t){ return a + (b - a) * t; }

/* ---------- 4 · Produits ménagers et mélanges dangereux ---------- */
var PROD = {
  javel:{n:"Eau de Javel", f:"NaClO (hypochlorite de sodium) dans l'eau", fam:"sel en solution, basique", ph:"≈ 12", col:"#e8e08a", pic:["corrosif","irritant","environnement"], tag:"jav"},
  vin:{n:"Vinaigre blanc", f:"CH₃COOH (acide éthanoïque) ≈ 5-8 %", fam:"acide faible", ph:"≈ 2,5", col:"#f4efe0", pic:[], tag:"acid"},
  wc:{n:"Détartrant WC", f:"HCl (acide chlorhydrique) en solution", fam:"acide fort", ph:"< 1", col:"#bfe3c9", pic:["corrosif","irritant"], tag:"acid"},
  soude:{n:"Déboucheur (soude)", f:"NaOH (hydroxyde de sodium)", fam:"base forte", ph:"≈ 14", col:"#cfd8f0", pic:["corrosif"], tag:"base"},
  nh3:{n:"Ammoniaque ménagère", f:"NH₃ dans l'eau (NH₄OH)", fam:"base", ph:"≈ 11,5", col:"#d9e8f5", pic:["corrosif","irritant","environnement"], tag:"nh3"},
  bic:{n:"Bicarbonate de soude", f:"NaHCO₃ (hydrogénocarbonate de sodium)", fam:"sel (basique faible)", ph:"≈ 8,3", col:"#f5f5f5", pic:[], tag:"bic"},
  sel:{n:"Sel de cuisine", f:"NaCl (chlorure de sodium)", fam:"sel", ph:"7", col:"#fafafa", pic:[], tag:"sel"},
  h2o2:{n:"Eau oxygénée (3 %)", f:"H₂O₂ (peroxyde d'hydrogène)", fam:"oxydant", ph:"≈ 4", col:"#e6f2fb", pic:["irritant"], tag:"ox"}
};
var PICL = {corrosif:"CORROSIF", irritant:"IRRITANT", environnement:"MILIEU AQUATIQUE"};
function mix(a,b){
  var A=PROD[a], B=PROD[b], t=[A.tag,B.tag].sort().join("+");
  if(a===b) return ["ok","Même produit : rien ne se passe."];
  if(t==="acid+jav") return ["bad","DANGER : avec l'acide chlorhydrique, NaClO + 2 HCl → Cl₂ + NaCl + H₂O ; avec le vinaigre (acide plus faible), le dégagement est plus lent mais possible aussi. L'acide libère du dichlore, un gaz jaune-vert toxique. Ne mélange jamais l'eau de Javel avec un détartrant ou un acide."];
  if(t==="jav+nh3") return ["bad","DANGER : l'eau de Javel et l'ammoniaque forment des chloramines, des gaz toxiques et irritants pour les poumons."];
  if(t==="jav+ox") return ["bad","DANGER : réaction vive avec dégagement de dioxygène et risque de projections (mousse corrosive)."];
  if(t==="acid+ox" && (a==="wc"||b==="wc")) return ["warn","L'eau oxygénée peut oxyder l'acide chlorhydrique en dichlore Cl₂ (gaz toxique) : H₂O₂ + 2 HCl → Cl₂ + 2 H₂O. À éviter."];
  if(t==="acid+ox") return ["warn","L'eau oxygénée et le vinaigre forment de l'acide peracétique, corrosif et irritant. À éviter."];
  if(t==="acid+base") return ["warn","Neutralisation : H⁺ + OH⁻ → H₂O, très exothermique avec une base ou un acide forts : chaleur et projections possibles. Jamais dans un flacon fermé."];
  if(t==="acid+bic") return ["ok","Effervescence : le CO₂ se dégage (HCO₃⁻ + H⁺ → H₂O + CO₂). Pas dangereux, mais les deux produits s'annulent : on perd leurs effets nettoyants."];
  if(t==="base+jav") return ["warn","Aucune réaction dangereuse (deux solutions basiques), mais le mélange est très corrosif pour la peau et les yeux."];
  if(t==="base+nh3") return ["warn","Aucune réaction notable, mais deux bases corrosives : le mélange irrite fortement. Inutile et risqué."];
  if(t==="base+ox") return ["warn","L'eau oxygénée se décompose plus vite en milieu basique (dégagement de O₂). À éviter."];
  if(t==="acid+nh3") return ["warn","Neutralisation : NH₃ + H⁺ → NH₄⁺. Dégagement de chaleur et, avec un acide concentré, fumées irritantes de sel d'ammonium. À éviter."];
  if(t==="bic+jav"||t==="bic+nh3") return ["ok","Aucune réaction dangereuse connue à ce niveau."];
  return ["ok","Aucune réaction dangereuse connue à ce niveau pour ce mélange. (On ne mélange tout de même jamais des produits ménagers sans connaître leur composition.)"];
}
SFA.sim({
  id:"c3-c08-menage", ch:"c08", tag:"Vie courante",
  titre:"Étiquettes de la maison : noms usuels, formules et mélanges à ne jamais faire",
  resume:"Associe un nom usuel à sa formule et sa famille, puis teste ce qui se passe si on mélange deux produits.",
  but:"Choisis deux produits ménagers. Lis leur formule, leur famille, leur pH et leurs pictogrammes. Le simulateur annonce si leur mélange est sans danger, déconseillé ou dangereux.",
  aRetenir:"Les noms usuels (soude, javel, vinaigre) correspondent à des formules précises : NaOH, NaClO, CH₃COOH. Connaître la famille (acide, base, sel, oxydant) permet de prévoir les risques. Règle d'or : on ne mélange jamais deux produits ménagers, surtout l'eau de Javel avec un acide ou de l'ammoniaque.",
  piege:"« Naturel » ne veut pas dire sans danger : le vinaigre est un acide, le bicarbonate un sel basique. Et « acide » ne veut pas dire « dangereux » : le vinaigre se mange. La dangerosité dépend de la substance et de sa concentration. Les valeurs de pH sont des ordres de grandeur.",
  build:function(k,S){
    var c = k.canvas(300);
    var lp = k.loop(function(){ k.redraw(); });
    var A = k.select("Produit A", Object.keys(PROD).map(function(i){return [i,PROD[i].n];}), "javel");
    var B = k.select("Produit B", Object.keys(PROD).map(function(i){return [i,PROD[i].n];}), "vin");
    var ro = k.readouts(["Produit A","Produit B","Verdict"]);
    var nt = k.note("","");
    function bottle(x,y,w,h,col,name,pics){
      var g=c.ctx; g.save(); var gr=g.createLinearGradient(x,0,x+w,0); gr.addColorStop(0,CH.lite(col,.35)); gr.addColorStop(.5,col); gr.addColorStop(1,CH.lite(col,.15)); g.fillStyle=gr; g.strokeStyle="#6b7a90"; g.lineWidth=2.5; g.lineJoin="round"; g.beginPath(); g.moveTo(x+w*0.3,y); g.lineTo(x+w*0.7,y); g.lineTo(x+w*0.7,y+h*0.18); g.lineTo(x+w,y+h*0.3); g.lineTo(x+w,y+h); g.lineTo(x,y+h); g.lineTo(x,y+h*0.3); g.lineTo(x+w*0.3,y+h*0.18); g.closePath(); g.fill(); g.stroke(); g.restore();
      pics.forEach(function(p,i){ var cx=x+w/2, cy=y+h*0.52+i*22, g2=c.ctx; g2.save(); g2.translate(cx,cy); g2.rotate(Math.PI/4); g2.strokeStyle=P.red; g2.lineWidth=2; g2.fillStyle="#fff"; g2.fillRect(-9,-9,18,18); g2.strokeRect(-9,-9,18,18); g2.restore(); T(c,p==="corrosif"?"C":(p==="irritant"?"!":"~"),cx,cy,{size:12,color:P.red}); });
    }
    k.draw(function(){
      c.clear(); CH.bg(c); var tt=Date.now()/1000, W=c.W,H=c.H, a=PROD[A.value], b=PROD[B.value], v=mix(A.value,B.value), colV=v[0]==="bad"?P.red:(v[0]==="warn"?P.amber:P.green);
      var bw=Math.min(80,W*0.22), bh=H*0.58, by=34;
      bottle(W*0.1,by,bw,bh,a.col,a.n,a.pic); bottle(W*0.9-bw,by,bw,bh,b.col,b.n,b.pic);
      T(c,a.n,W*0.1+bw/2,by-14,{size:12,color:P.ink}); T(c,b.n,W*0.9-bw/2,by-14,{size:12,color:P.ink});
      T(c,"+",W/2,by+bh*0.62,{size:30,color:P.grey});
      if(A.value!==B.value){ var cloud=v[0]==="bad"?"rgba(190,200,60,":(v[0]==="warn"?"rgba(240,150,40,":null);
        if(cloud) for(var q=0;q<9;q++){ var ph=((tt*0.45+q/9)%1); var cx2=W/2+Math.sin(q*2.3+tt)*18*ph+((q%3)-1)*8, cy2=by+bh*0.4-ph*bh*0.7; var rad=8+ph*16; var gg=c.ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,rad); gg.addColorStop(0,cloud+(0.55*(1-ph)).toFixed(2)+")"); gg.addColorStop(1,cloud+"0)"); c.ctx.fillStyle=gg; c.ctx.beginPath(); c.ctx.arc(cx2,cy2,rad,0,6.3); c.ctx.fill(); }
        if(v[0]==="bad") D.label(c,"gaz toxique",W/2,by+bh*0.62-26,{size:10.5,color:P.red}); }
      rr(c,12,H-74,W-24,60,v[0]==="bad"?"#fdecea":(v[0]==="warn"?"#fff4e0":"#e8f6ee"),colV,2,10);
      T(c,v[0]==="bad"?"DANGER : ne jamais mélanger":(v[0]==="warn"?"À éviter":"Pas de danger notable"),W/2,H-44,{size:15,color:colV});
      ro.set(0,a.f.split(" (")[0]); ro.set(1,b.f.split(" (")[0]); ro.set(2,v[0]==="bad"?"dangereux":(v[0]==="warn"?"déconseillé":"sans danger notable"));
      function card(p){ return "<b>"+p.n+"</b> : "+p.f+" · "+p.fam+" · pH "+p.ph+" · pictogrammes : "+(p.pic.length?p.pic.map(function(x){return PICL[x];}).join(", "):"aucun"); }
      nt.set(card(a)+"<br>"+card(b)+"<br><b>Mélange :</b> "+v[1], v[0]==="bad"?"bad":(v[0]==="warn"?"warn":"ok"));
    });
    lp.play();
  }
});
})();
