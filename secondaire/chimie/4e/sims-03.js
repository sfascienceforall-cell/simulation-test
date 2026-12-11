/* Chimie 4e · chapitre 3 · Masse molaire et calculs de masse */
SFA.sim({
  id:"c4-c03-calculateur", ch:"c03", tag:"Classique",
  titre:"Le calculateur de masse molaire",
  resume:"Écris une formule (même avec parenthèses ou hydrate) : la masse molaire et la composition s'affichent atome par atome.",
  but:"Choisis un exemple ou tape ta formule (Ca(OH)2, Al2(SO4)3, CuSO4.5H2O…), puis règle une masse pour trouver n.",
  aRetenir:"M = somme des masses de tous les atomes de la formule. Un indice multiplie l'atome ; un indice après une parenthèse multiplie tout le groupe. Puis n = m / M.",
  piege:"Dans Ca(OH)₂ il y a 2 O et 2 H : l'indice 2 s'applique au groupe entier. Dans un hydrate, le point « · » ajoute la masse de l'eau : CuSO₄·5H₂O.",
  build:function(k, S){
    var c = k.canvas(280);
    var ex = k.select("Exemples", [["Ca(OH)2","Ca(OH)₂ — hydroxyde de calcium"],["Al2(SO4)3","Al₂(SO₄)₃ — sulfate d'aluminium"],["C6H12O6","C₆H₁₂O₆ — glucose"],["CuSO4.5H2O","CuSO₄·5H₂O — sulfate de cuivre hydraté"],["(NH4)2SO4","(NH₄)₂SO₄ — sulfate d'ammonium"],["NaHCO3","NaHCO₃ — bicarbonate de sodium"],["Ca3(PO4)2","Ca₃(PO₄)₂ — phosphate de calcium"]], "Ca(OH)2", function(v){ f.set(v); });
    var f = k.input("Formule", "Ca(OH)2");
    var m = k.slider("Masse de l'échantillon", 0, 200, 1, 37, "g");
    var ro = k.readouts(["Masse molaire M", "n = m / M", "N molécules"]);
    var nt = k.note("", "");
    k.draw(function(){
      var cmp = C4.parse(f.value); c.clear(); C4.bg(c);
      if (!cmp){ nt.set("Formule non reconnue. Respecte les majuscules (Ca, pas CA) et utilise des parenthèses ( ). Éléments connus : H, C, N, O, Na, Mg, Al, S, Cl, K, Ca, Fe, Cu, Zn, Ag, Ba, Pb, P, F, Br, I, Li, Mn, Cr, Au.", "warn"); ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); return; }
      var els = Object.keys(cmp), Mt = C4.M(f.value);
      var y = 28; C4.label(c, C4.uni(f.value.replace(/\./g, "·")), c.W / 2, 22, "#0f1b2d", 20);
      var x0 = 20, wbar = c.W - 40, acc = 0, cols = ["#1f4b9e", "#c0321d", "#24775a", "#c26a0c", "#6236c4", "#0e7f96", "#8a95a3", "#c8a600"];
      els.forEach(function(e, i){
        var mm = cmp[e] * C4.MM[e], fr = mm / Mt;
        c.ctx.fillStyle = cols[i % cols.length]; c.ctx.fillRect(x0 + acc * wbar, 44, fr * wbar - 1, 26); acc += fr;
        var ty = 96 + i * 22;
        c.ctx.fillStyle = cols[i % cols.length]; c.ctx.fillRect(x0, ty - 7, 14, 14);
        C4.label(c, e + " : " + cmp[e] + " × " + S.fmt(C4.MM[e], 1) + " = " + S.fmt(mm, 1) + " g/mol  (" + S.fmt(100 * fr, 1) + " %)", x0 + 22, ty, "#2c3a4e", 13, "left");
      });
      C4.label(c, "M = " + S.fmt(Mt, 1) + " g/mol", c.W / 2, Math.min(c.H - 14, 100 + els.length * 22 + 12), "#1f4b9e", 16);
      var n = m.value / Mt;
      ro.set(0, S.fmt(Mt, 1) + " g/mol"); ro.set(1, S.fmt(n, 3) + " mol"); ro.set(2, S.sci(n * 6.02e23, 2));
      nt.set("Masses atomiques arrondies (H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; S 32 ; Cl 35,5 ; Ca 40 ; Cu 63,5…). Barre : part de chaque élément dans la masse.", "");
    });
  }
});

SFA.sim({
  id:"c4-c03-balance", ch:"c03", tag:"Exploration",
  titre:"La balance et la droite m = n·M",
  resume:"Deux balances côte à côte : on verse la substance A dans le bécher (cuillère ou pissette) et, sur l'autre balance, le tas de B contient toujours la même quantité de matière. Chaque pesée place un point sur le graphique m(n) : les points dessinent une droite dont la pente est la masse molaire.",
  but:"Regarde la cuillère (ou la pissette, pour l'eau) verser la substance A dans le bécher de la balance de gauche : à chaque pesée, n = m / M place un point sur le tableau, et les points s'alignent sur la droite A, qui passe par l'origine. Sur la balance de droite, le tas de B grossit en même temps : il contient toujours la même quantité de matière n, et sa masse se lit sur la droite B. Clique sur le flacon (ou sur le bouton « + 1 cuillerée », « + 10 mL » pour l'eau) pour verser toi-même, règle la masse au curseur, ou fais glisser le point sur le graphique.",
  aRetenir:"n = m / M et m = n · M. Une même quantité de matière (donc le même nombre d'entités) de deux substances différentes n'a pas la même masse. Sur le graphique m(n), chaque substance donne une droite qui passe par l'origine, de pente M : sur des axes de même échelle, plus M est grand, plus la droite est raide.",
  piege:"Ne confonds pas g (masse), mol (quantité de matière) et g/mol (masse molaire). Vérifie l'unité : g ÷ (g/mol) = mol ; si tu as multiplié, tu obtiens des g²/mol. Et « 1 mol de fer » n'a pas la même masse que « 1 mol d'eau » : 56 g contre 18 g. Masses molaires arrondies : H 1, C 12, O 16, Na 23, S 32, Cl 35,5, Ca 40, Fe 56, Cu 63,5 g/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    /* [formule, nom, état, couleur, masse volumique apparente (g/mL), masse d'une cuillerée (g)] */
    var L = [["H2O", "eau", "liq", "#8fc3ea", 1, 10], ["NaCl", "chlorure de sodium", "pow", "#f4f6f8", 1.2, 30], ["C6H12O6", "glucose", "pow", "#fbfaf2", .8, 25],
      ["CaCO3", "carbonate de calcium", "pow", "#ece6da", .9, 30], ["NaHCO3", "hydrogénocarbonate de sodium", "pow", "#f3f3ee", 1, 25], ["S", "soufre", "pow", "#f2d43c", 1.1, 20],
      ["Fe", "fer (limaille)", "pow", "#6f7680", 3, 40], ["Cu", "cuivre (grenaille)", "pow", "#c27a42", 5, 45], ["CuSO4.5H2O", "sulfate de cuivre(II) pentahydraté", "pow", "#2f7fc8", 1.1, 30]];
    var CAP = 250;   /* portée de la balance (g) */
    function info(f){ return L.filter(function(x){ return x[0] === f; })[0]; }
    function U(f){ return C4.uni(String(f).replace(".", "·")); }
    function Mof(f){ return C4.M(f); }
    var c = k.canvas(520); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 560; });
    var st = {auto:true, t:0, pts:[], pour:null, wait:.6, hold:0, disp:18, cardM:18, cnt:0, grabG:false, ax:null, spoon:null};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var A = k.select("Substance A (dans le bécher)", L.map(function(x){ return [x[0], x[1] + " " + U(x[0])]; }), "H2O", function(){ user(); st.pour = null; mA.set(0); st.pts = []; });
    var B = k.select("Substance B (droite de comparaison)", L.map(function(x){ return [x[0], x[1] + " " + U(x[0])]; }), "CaCO3", function(){ user(); });
    var mA = k.slider("Masse de A dans le bécher", 0, CAP, .5, 18, "g", function(){ user(); st.pour = null; st.pts = st.pts.filter(function(m){ return m < mA.value - .01; }); });
    var bPour = k.button("+ 1 cuillerée", function(){ user(); pour(); }, true);
    k.button("Vider le bécher", function(){ user(); st.pour = null; mA.set(0); st.pts = []; });
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.hold = 0; st.wait = .4; });
    var ro = k.readouts(["M(A)", "n(A) = m / M", "M(B)", "m(B) pour le même n"]);
    var nt = k.note("", "");
    st.pts = [18];
    function pour(){ if (st.pour) return; var inf = info(A.value), room = CAP - mA.value; if (room < .5) return; st.pour = {p:0, m0:mA.value, dm:Math.min(inf[5], room)}; }
    /* ---------- mise en page ---------- */
    function lay(){
      var W = c.W, H = c.H, mob = W < 460;
      var yB = mob ? H - 92 : H - 54;
      var board = mob ? {x:10, y:10, w:W - 20, h:226} : {x:W * .47, y:12, w:W * .53 - 12, h:280};
      var bal = mob ? {x:6, w:W * .4, top:yB - 62} : {x:12, w:W * .34, top:yB - 80};
      var balB = mob ? {x:W * .585, w:W * .4, top:yB - 62} : {x:W * .57, w:W * .41, top:yB - 80};
      var bk = {cx:bal.x + bal.w / 2, yb:bal.top - 10, w:mob ? 80 : 112, h:mob ? 96 : 140};
      var jar = {cx:mob ? W * .495 : W * .47, yb:yB, w:mob ? 46 : 70, h:mob ? 74 : 100};
      var card = mob ? {x:W * .44, y:244, w:W * .56 - 10, h:74} : {x:14, y:14, w:W * .45 - 4, h:96};
      return {W:W, H:H, mob:mob, yB:yB, board:board, bal:bal, balB:balB, bk:bk, jar:jar, card:card};
    }
    /* ---------- graphique m(n) sur le tableau ---------- */
    function nice(raw){ var m10 = Math.pow(10, Math.floor(Math.log10(raw))), cands = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var j = 0; j < cands.length; j++) if (cands[j] * m10 >= raw - 1e-9) return cands[j] * m10; return 10 * m10; }
    /* pas de graduation « rond » pour un maximum donné (4 à 5 intervalles) */
    function step(mx){ var m10 = Math.pow(10, Math.floor(Math.log10(mx))), c2 = [.1, .2, .25, .5, 1, 2, 2.5, 5, 10]; for (var j = 0; j < c2.length; j++) if (mx / (c2[j] * m10) <= 5.0001) return c2[j] * m10; return 10 * m10; }
    /* n jusqu'à la fin de la démonstration (6 pesées) ; UN seul graphique, la même échelle de m pour A et B :
       la droite la plus raide est celle de la plus grande masse molaire */
    function gx(Lb){
      var b = Lb.board, MA = Mof(A.value), MB = Mof(B.value), nmax = nice(Math.max(mA.value / MA, Math.min(CAP, 6 * info(A.value)[5]) / MA));
      var x0 = b.x + (Lb.mob ? 46 : 52), x1 = b.x + b.w - 16, y0 = b.y + b.h - 40, y1 = b.y + 30, ym = nice(nmax * Math.max(MA, MB));
      return {x0:x0, x1:x1, y0:y0, y1:y1, nmax:nmax, ts:step(nmax), ymax:ym, ys:step(ym), X:function(n){ return x0 + n / nmax * (x1 - x0); }, iX:function(px){ return (px - x0) / (x1 - x0) * nmax; }, Y:function(m){ return y0 - m / ym * (y0 - y1); }};
    }
    c.pointer(function(type, p){
      var Lb = lay(), J = Lb.jar, onJar = Math.abs(p.x - J.cx) < J.w * .7 && p.y > J.yb - J.h - 60 && p.y < J.yb + 4;
      var G = st.ax, onG = G && p.x > G.x0 - 12 && p.x < G.x1 + 10 && p.y > G.y1 - 20 && p.y < G.y0 + 12;
      if (type === "move"){ c.cv.style.cursor = onJar ? "pointer" : onG ? "crosshair" : "default"; return; }
      if (type === "down"){ if (onJar){ user(); pour(); return; } if (onG){ user(); st.grabG = true; } }
      if ((type === "down" || type === "drag") && st.grabG && G){ st.pour = null; var n = Math.max(0, Math.min(G.nmax, G.iX(p.x))), m = Math.min(CAP, n * Mof(A.value)); mA.set(Math.round(m * 2) / 2); st.pts = st.pts.filter(function(q){ return q < mA.value - .01; }); }
      if (type === "up") st.grabG = false;
    });
    var lp = k.loop(function(dt){
      st.t += dt; var inf = info(A.value);
      if (st.pour){
        var pr = st.pour; pr.p = Math.min(1, pr.p + dt / 1.7);
        var f = C4.ph(pr.p, .58, .86); mA.set(Math.round((pr.m0 + pr.dm * f) * 100) / 100);
        if (pr.p >= 1){ mA.set(Math.round((pr.m0 + pr.dm) * 100) / 100); st.pts.push(mA.value); st.pour = null; st.wait = .55; }
      } else if (st.auto){
        if (mA.value + inf[5] <= CAP && st.pts.length < 6){ st.wait -= dt; if (st.wait <= 0) pour(); }
        else { st.hold += dt; if (st.hold > 2.8){ st.hold = 0; var i = L.indexOf(inf), nx = L[(i + 1) % L.length]; if (nx[0] === B.value) nx = L[(i + 2) % L.length]; A.set(nx[0]); mA.set(0); st.pts = []; st.wait = .8; } }
      }
      st.disp += (mA.value - st.disp) * Math.min(1, dt * 9); if (Math.abs(st.disp - mA.value) < .005) st.disp = mA.value;
      /* la fiche ne change qu'une fois les afficheurs stabilisés sur la valeur exacte */
      if (st.disp === mA.value && !st.pour) st.cardM = mA.value;
      k.redraw();
    });
    /* ---------- objets en volume ---------- */
    function balance(ctx, Lb, b, val, dec, cap){
      var y = b.top, x = b.x, w = b.w, yB = Lb.yB, ph = yB - y;
      V3.shadow(ctx, x + w / 2, yB + 2, w * .56, 8, .35);
      /* socle */
      var g = ctx.createLinearGradient(0, y, 0, yB); g.addColorStop(0, "#f1f4f7"); g.addColorStop(.5, "#d7dde5"); g.addColorStop(1, "#aeb7c3");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 10, y); ctx.lineTo(x + w - 10, y); ctx.quadraticCurveTo(x + w, y, x + w, y + 10); ctx.lineTo(x + w + 4, yB - 4); ctx.lineTo(x - 4, yB - 4); ctx.lineTo(x, y + 10); ctx.quadraticCurveTo(x, y, x + 10, y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(70,84,104,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#3a4352"; C4.rr(ctx, x - 4, yB - 6, w + 8, 6, 2); ctx.fill();
      /* afficheur */
      var dw = Math.min(w * .62, 150), dh = Math.min(ph * .5, 34), dx = x + w * .07, dy = y + ph * .34;
      ctx.fillStyle = "#26303d"; C4.rr(ctx, dx - 4, dy - 4, dw + 8, dh + 8, 6); ctx.fill();
      var gd = ctx.createLinearGradient(0, dy, 0, dy + dh); gd.addColorStop(0, "#0c2a1d"); gd.addColorStop(1, "#08190f"); ctx.fillStyle = gd; C4.rr(ctx, dx, dy, dw, dh, 4); ctx.fill();
      S.draw.text(c, val.toFixed(dec).replace(".", ","), dx + dw - 26, dy + dh / 2 + 1, {size:Math.min(22, dh * .66, dw / 5.2), color:"#7cf0a5", mono:true, weight:600, align:"right"});
      S.draw.text(c, "g", dx + dw - 10, dy + dh / 2 + 2, {size:13, color:"#7cf0a5", weight:800});
      /* touches */
      var kx = dx + dw + 14, kw = x + w - kx - 10;
      if (kw > 26){ [["TARE", "#2f6fb0"], ["ON", "#5d6a7c"]].forEach(function(t, i){ var yy = dy - 2 + i * (dh * .5 + 6); ctx.fillStyle = t[1]; C4.rr(ctx, kx, yy, kw, dh * .5, 5); ctx.fill(); S.draw.text(c, t[0], kx + kw / 2, yy + dh * .25 + .5, {size:11, color:"#fff", weight:800}); }); }
      /* plateau */
      var cx = x + w / 2, pr = Math.min(w * .36, 78);
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(cx - 6, y - 8, 12, 8);
      var gp = ctx.createLinearGradient(cx - pr, 0, cx + pr, 0); gp.addColorStop(0, "#9aa5b4"); gp.addColorStop(.45, "#f4f7fa"); gp.addColorStop(1, "#8793a3");
      ctx.fillStyle = "#6e7a8b"; ctx.beginPath(); ctx.ellipse(cx, y - 7, pr, 9, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, y - 10, pr, 8, 0, 0, 6.2832); ctx.fill();
      S.draw.text(c, cap, cx, yB + 18, {size:12, color:"#e3e8ee", weight:700});
    }
    /* bécher en verre vu légèrement de dessus, avec son contenu */
    function beaker(ctx, Lb){
      var bk = Lb.bk, cx = bk.cx, yb = bk.yb, w = bk.w, h = bk.h, inf = info(A.value), m = mA.value, ry = w * .12;
      var vol = m / inf[4], frac = Math.min(.9, vol / 280), top = yb - h;
      V3.shadow(ctx, cx, yb, w * .55, 5, .3);
      ctx.save();
      ctx.fillStyle = "rgba(225,236,247,.45)"; ctx.beginPath(); ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx - w / 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2, top); ctx.closePath(); ctx.fill();
      if (frac > 0.002){
        var hh = (h - ry) * frac, ys = yb - ry - hh, col = inf[3];
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - w / 2 + 2, top); ctx.lineTo(cx - w / 2 + 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2 - 2, ry - 1, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2 - 2, top); ctx.closePath(); ctx.clip();
        var gl = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gl.addColorStop(0, V3.shade(col, -.22)); gl.addColorStop(.4, V3.shade(col, .18)); gl.addColorStop(1, V3.shade(col, -.3));
        ctx.globalAlpha = inf[2] === "liq" ? .8 : 1; ctx.fillStyle = gl; ctx.fillRect(cx - w / 2, ys, w, yb - ys + 2);
        if (inf[2] === "liq"){ ctx.fillStyle = V3.shade(col, .35); ctx.beginPath(); ctx.ellipse(cx, ys, w / 2 - 2, ry * .9, 0, 0, 6.2832); ctx.fill(); }
        else {
          var mound = Math.min(hh * .6 + 6, w * .22); ctx.fillStyle = V3.shade(col, .1); ctx.beginPath(); ctx.moveTo(cx - w / 2, ys); ctx.quadraticCurveTo(cx, ys - mound * 1.7, cx + w / 2, ys); ctx.ellipse(cx, ys, w / 2, ry * .9, 0, 0, Math.PI); ctx.fill();
          var rr = C4.rnd(7); ctx.fillStyle = V3.shade(col, -.35); for (var i = 0; i < 40; i++){ var u = rr() - .5, v = rr(); ctx.globalAlpha = .45; ctx.fillRect(cx + u * w * .9, ys - mound * .6 * (1 - Math.abs(u) * 1.8) + v * (yb - ys), 1.6, 1.6); }
          ctx.globalAlpha = 1; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(cx - w * .12, ys - mound * .5, w * .16, mound * .2, -.2, 0, 6.2832); ctx.fill();
        }
        ctx.restore();
      }
      /* verre */
      ctx.strokeStyle = "rgba(70,86,108,.85)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx - w / 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2, top); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx, top, w / 2, ry, 0, 0, 6.2832); ctx.stroke();
      var gs = ctx.createLinearGradient(cx - w / 2 + 4, 0, cx - w / 2 + 16, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.8)"); gs.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gs; ctx.fillRect(cx - w / 2 + 4, top + 10, 12, h - 30);
      ctx.strokeStyle = "rgba(70,86,108,.6)"; ctx.lineWidth = 1; for (var t2 = 1; t2 <= 4; t2++){ var yy = yb - ry - (h - ry) * t2 / 4.6; ctx.beginPath(); ctx.moveTo(cx + w / 2 - 12, yy); ctx.lineTo(cx + w / 2 - 2, yy); ctx.stroke(); }
      ctx.restore();
      S.draw.text(c, "A : " + U(A.value), cx, top - ry - 14, {size:13, color:"#1f4b9e", weight:800, bg:"rgba(255,255,255,.92)"});
    }
    /* B sur la balance de droite : tas de poudre sur une coupelle (ou eau dans un bécher) dont le volume suit la masse */
    function heapB(ctx, Lb, mB){
      var b = Lb.balB, inf = info(B.value), cx = b.x + b.w / 2, yb = b.top - 10, w = Math.min(b.w * .8, Lb.mob ? 120 : 170), vol = mB / inf[4];
      if (inf[2] === "liq"){
        var bw = Lb.mob ? 70 : 96, bh = Lb.mob ? 84 : 116, fr = Math.min(.9, vol / 280); C4.beaker2(c, cx - bw / 2, yb - bh, bw, bh, fr, inf[3], {alpha:.8, ticks:4});
        S.draw.text(c, "B : " + U(B.value), cx, yb - bh - 16, {size:13, color:"#a3271a", weight:800, bg:"rgba(255,255,255,.92)"}); return;
      }
      /* coupelle */
      V3.shadow(ctx, cx, yb + 1, w * .55, 4, .3);
      var gd = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gd.addColorStop(0, "#9aa5b4"); gd.addColorStop(.45, "#eef2f6"); gd.addColorStop(1, "#8793a3");
      ctx.fillStyle = gd; ctx.beginPath(); ctx.moveTo(cx - w / 2, yb - 8); ctx.quadraticCurveTo(cx, yb + 6, cx + w / 2, yb - 8); ctx.lineTo(cx + w / 2 - 6, yb - 10); ctx.quadraticCurveTo(cx, yb, cx - w / 2 + 6, yb - 10); ctx.closePath(); ctx.fill();
      /* tas : hauteur ∝ racine cubique du volume */
      /* hauteur ∝ racine carrée du volume : le tas double de hauteur quand la masse est multipliée par 4 ; l'étiquette reste sous le tableau */
      var obst = Lb.mob ? Lb.card.y + Lb.card.h : Lb.board.y + Lb.board.h + 4, maxH = yb - 36 - obst - 8, hh = Math.min(maxH, (Lb.mob ? 3.2 : 3.6) * Math.sqrt(Math.max(0, vol))), ww = Math.min(w * .92, hh * 2.2 + 16);
      if (mB > .05){
        var col = inf[3], g = ctx.createRadialGradient(cx - ww * .15, yb - 9 - hh * .7, 2, cx, yb - 9 - hh * .3, ww * .6); g.addColorStop(0, V3.shade(col, .25)); g.addColorStop(.6, col); g.addColorStop(1, V3.shade(col, -.3));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - ww / 2, yb - 8); ctx.bezierCurveTo(cx - ww * .3, yb - 8 - hh * .9, cx - ww * .1, yb - 8 - hh * 1.1, cx, yb - 8 - hh); ctx.bezierCurveTo(cx + ww * .1, yb - 8 - hh * 1.1, cx + ww * .3, yb - 8 - hh * .9, cx + ww / 2, yb - 8); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(15,27,45,.2)"; ctx.lineWidth = 1; ctx.stroke();
        var rr = C4.rnd(11); ctx.fillStyle = V3.shade(col, -.35); ctx.globalAlpha = .4; for (var i = 0; i < 30; i++){ var u = rr() - .5, v = rr(); ctx.fillRect(cx + u * ww * .85, yb - 9 - v * hh * (1 - Math.abs(u) * 1.6), 1.6, 1.6); } ctx.globalAlpha = 1;
      }
      S.draw.text(c, "B : " + U(B.value), cx, yb - 8 - Math.max(hh, 4) - 16, {size:13, color:"#a3271a", weight:800, bg:"rgba(255,255,255,.92)"});
    }
    /* flacon de réactif (ou pissette pour l'eau) */
    function jar(ctx, Lb){
      var J = Lb.jar, inf = info(A.value), cx = J.cx, yb = J.yb, w = J.w, h = J.h, top = yb - h;
      V3.shadow(ctx, cx, yb + 1, w * .6, 5, .32);
      if (inf[2] === "liq"){
        var g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); g.addColorStop(0, "#d7e6f2"); g.addColorStop(.4, "#ffffff"); g.addColorStop(1, "#b9cbdb");
        ctx.fillStyle = g; C4.rr(ctx, cx - w * .38, top + h * .18, w * .76, h * .82, 12); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.6)"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "rgba(110,175,225,.45)"; C4.rr(ctx, cx - w * .36, top + h * .42, w * .72, h * .56, 10); ctx.fill();
        ctx.fillStyle = "#e7563f"; C4.rr(ctx, cx - w * .16, top + h * .08, w * .32, h * .12, 3); ctx.fill();
        ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx, top + h * .08); ctx.lineTo(cx, top - h * .1); ctx.quadraticCurveTo(cx, top - h * .22, cx - w * .3, top - h * .2);
        ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = "#f4f7fa"; ctx.lineWidth = 4.5; ctx.stroke();
        S.draw.text(c, "eau", cx, top + h * .62, {size:13, color:"#1f4b9e", weight:800});
        return {x:cx - w * .3, y:top - h * .2};
      }
      var neck = w * .62, gb = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gb.addColorStop(0, "rgba(150,170,190,.55)"); gb.addColorStop(.35, "rgba(255,255,255,.75)"); gb.addColorStop(1, "rgba(120,140,165,.6)");
      /* contenu visible à travers le verre */
      ctx.save(); C4.rr(ctx, cx - w / 2 + 3, top + h * .25, w - 6, h * .75 - 3, 10); ctx.clip(); var gc = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gc.addColorStop(0, V3.shade(inf[3], -.25)); gc.addColorStop(.45, V3.shade(inf[3], .15)); gc.addColorStop(1, V3.shade(inf[3], -.3)); ctx.fillStyle = gc; ctx.fillRect(cx - w / 2, top + h * .45, w, h); ctx.restore();
      ctx.fillStyle = gb; C4.rr(ctx, cx - w / 2, top + h * .22, w, h * .78, 12); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "rgba(225,236,247,.7)"; C4.rr(ctx, cx - neck / 2, top + h * .06, neck, h * .2, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, cx - w * .4, top + h * .5, w * .8, h * .3, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = 1.4; ctx.stroke();
      var fs = Math.min(15, w * .8 / Math.max(3, U(A.value).length) * 1.7);
      S.draw.text(c, U(A.value), cx, top + h * .65, {size:Math.max(12, fs), color:"#0f1b2d", weight:800});
      /* bouchon posé à côté */
      var bx = cx + w * .5 + 12; if (bx + 14 < Lb.W){ V3.shadow(ctx, bx, yb, 14, 3, .3); var gk = ctx.createLinearGradient(bx - 12, 0, bx + 12, 0); gk.addColorStop(0, "#1f3f6e"); gk.addColorStop(.4, "#3d6db0"); gk.addColorStop(1, "#173055"); ctx.fillStyle = gk; C4.rr(ctx, bx - 12, yb - 14, 24, 14, 3); ctx.fill(); }
      return {x:cx, y:top + h * .1};
    }
    /* cuillère : position et inclinaison selon la phase du versement */
    function spoonPose(Lb, mouth){
      var bk = Lb.bk, rest = {x:mouth.x + 4, y:mouth.y - 22, a:Lb.mob ? -1.25 : -.15}, inJar = {x:mouth.x, y:mouth.y + Lb.jar.h * .3, a:.05}, over = {x:bk.cx + bk.w * .18, y:bk.yb - bk.h - 26, a:-.1};
      var pr = st.pour; if (!pr) return {x:rest.x, y:rest.y + Math.sin(st.t * 2) * 2, a:rest.a, load:0};
      var p = pr.p, e;
      if (p < .2){ e = C4.ease(p / .2); return {x:C4.lerp(rest.x, inJar.x, e), y:C4.lerp(rest.y, inJar.y, e), a:C4.lerp(rest.a, inJar.a, e), load:e > .9 ? 1 : 0}; }
      if (p < .55){ e = C4.ease((p - .2) / .35); return {x:C4.lerp(inJar.x, over.x, e), y:C4.lerp(inJar.y, over.y, e) - Math.sin(e * Math.PI) * 50, a:C4.lerp(inJar.a, over.a, e), load:1}; }
      if (p < .88){ e = C4.ph(p, .55, .66); var unl = C4.ph(p, .58, .86); return {x:over.x, y:over.y, a:C4.lerp(over.a, -1.1, e), load:1 - unl, tip:true}; }
      e = C4.ease((p - .88) / .12); return {x:C4.lerp(over.x, rest.x, e), y:C4.lerp(over.y, rest.y, e) - Math.sin(e * Math.PI) * 30, a:C4.lerp(-1.1, rest.a, e), load:0};
    }
    function spoon(ctx, sp, Lb){
      var inf = info(A.value), len = Lb.mob ? 64 : 112;
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.a);
      var gh = ctx.createLinearGradient(0, -3, 0, 3); gh.addColorStop(0, "#f2f5f8"); gh.addColorStop(.5, "#a9b4c1"); gh.addColorStop(1, "#6f7b8b");
      ctx.fillStyle = gh; C4.rr(ctx, 6, -3, len, 6, 3); ctx.fill();
      var gs = ctx.createRadialGradient(-4, -4, 1, 0, 0, 16); gs.addColorStop(0, "#ffffff"); gs.addColorStop(.6, "#b8c2ce"); gs.addColorStop(1, "#6b7788");
      ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,70,85,.5)"; ctx.lineWidth = 1; ctx.stroke();
      if (sp.load > .02 && inf[2] !== "liq"){ ctx.fillStyle = V3.shade(inf[3], .05); ctx.beginPath(); ctx.ellipse(0, -2, 12 * Math.sqrt(sp.load), 6 * sp.load + 1, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.stroke(); }
      ctx.restore();
    }
    k.draw(function(){
      var Lb = lay(), ctx = c.ctx, W = Lb.W, H = Lb.H, inf = info(A.value), MA = Mof(A.value), MB = Mof(B.value), m = mA.value, n = m / MA, mB = n * MB, infB = info(B.value);
      c.clear();
      /* mur et paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, Lb.yB); gw.addColorStop(0, "#f3f6f9"); gw.addColorStop(1, "#dfe6ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, Lb.yB);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1; for (var yy = 22; yy < Lb.yB; yy += 34){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      var gB = ctx.createLinearGradient(0, Lb.yB, 0, H); gB.addColorStop(0, "#5b6778"); gB.addColorStop(.12, "#3f4a5b"); gB.addColorStop(1, "#262e3a"); ctx.fillStyle = gB; ctx.fillRect(0, Lb.yB, W, H - Lb.yB);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, Lb.yB, W, 1.5);
      /* ---- tableau : graphique m(n) ---- */
      var b = Lb.board; ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#b9c2cd"; C4.rr(ctx, b.x - 4, b.y - 4, b.w + 8, b.h + 8, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#fdfdfb"; C4.rr(ctx, b.x, b.y, b.w, b.h, 5); ctx.fill();
      var G = gx(Lb); st.ax = G;
      var nCur = Math.min(n, G.nmax), dTs = G.ts < .1 ? 2 : G.ts < 1 ? 1 : 0;
      /* grille, axes et graduations (une seule échelle de m) */
      ctx.strokeStyle = "rgba(120,140,165,.2)"; ctx.lineWidth = 1;
      for (var k2 = 1; k2 * G.ys <= G.ymax + 1e-9; k2++){ ctx.beginPath(); ctx.moveTo(G.x0, G.Y(k2 * G.ys)); ctx.lineTo(G.x1, G.Y(k2 * G.ys)); ctx.stroke(); }
      for (k2 = 1; k2 * G.ts <= G.nmax + 1e-9; k2++){ ctx.beginPath(); ctx.moveTo(G.X(k2 * G.ts), G.y0); ctx.lineTo(G.X(k2 * G.ts), G.y1); ctx.stroke(); }
      S.draw.line(c, G.x0, G.y0, G.x1 + 6, G.y0, "#2c3a4e", 1.5); S.draw.line(c, G.x0, G.y0, G.x0, G.y1 - 6, "#2c3a4e", 1.5);
      for (k2 = 0; k2 * G.ys <= G.ymax + 1e-9; k2++) S.draw.text(c, S.fmt(k2 * G.ys, G.ys < 1 ? 1 : 0), G.x0 - 6, G.Y(k2 * G.ys), {size:12, color:"#2c3a4e", align:"right", weight:700});
      for (k2 = 0; k2 * G.ts <= G.nmax + 1e-9; k2++) S.draw.text(c, S.fmt(k2 * G.ts, dTs), G.X(k2 * G.ts), G.y0 + 13, {size:12, color:"#5f6b7a", weight:700});
      S.draw.text(c, "m (g)", b.x + 8, b.y + 13, {size:12, color:"#2c3a4e", weight:800, align:"left"});
      S.draw.text(c, "n (mol)", (G.x0 + G.x1) / 2, G.y0 + 29, {size:12, color:"#2c3a4e", weight:800});
      /* une droite m = n·M : trait pâle jusqu'au bord, trait plein jusqu'au n actuel, points des pesées, étiquette sur la droite */
      function line(M, col, colL, lab, pts, mCur){
        var ne = Math.min(G.nmax, G.ymax / M);
        S.draw.line(c, G.X(0), G.Y(0), G.X(ne), G.Y(ne * M), colL, 2.4);
        S.draw.line(c, G.X(0), G.Y(0), G.X(Math.min(nCur, ne)), G.Y(Math.min(nCur, ne) * M), col, 3.4);
        pts.forEach(function(q){ if (q / M <= G.nmax + 1e-9 && q <= G.ymax + 1e-9) V3.ball(ctx, G.X(q / M), G.Y(q), 4.5, col); });
        if (mCur > 0 && mCur <= G.ymax + 1e-9) V3.ball(ctx, G.X(nCur), G.Y(mCur), 7.5, col);
        var nl = ne * .62; S.draw.text(c, lab, G.X(nl) - 15, G.Y(nl * M) - 15, {size:14, color:col, weight:800, bg:"rgba(253,253,251,.9)"});
      }
      var ptsB = st.pts.map(function(q){ return q / MA * MB; });
      /* même n pour A et B : une seule verticale relie les deux points */
      if (m > 0) S.draw.line(c, G.X(nCur), G.y0, G.X(nCur), G.Y(Math.min(G.ymax, Math.max(m, mB))), "rgba(70,80,95,.5)", 1.2, [3, 3]);
      line(MA, "#1f4b9e", "rgba(31,75,158,.28)", "A", st.pts, m);
      line(MB, "#c0321d", "rgba(192,50,29,.28)", "B", ptsB, mB);
      /* légende : formule et masse molaire (= pente) */
      /* la légende reste dans le tableau : police réduite (11 px au moins), puis « M = » retiré si la formule est longue */
      var lgA = ["A : " + U(A.value) + " · M = " + S.fmt(MA, 1) + " g/mol", "B : " + U(B.value) + " · M = " + S.fmt(MB, 1) + " g/mol"], avail = G.x1 - G.x0 - 14;
      ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var lgw = Math.max(ctx.measureText(lgA[0]).width, ctx.measureText(lgA[1]).width); ctx.restore();
      var lgs = Math.max(11, Math.min(13, Math.floor(13 * avail / lgw)));
      if (lgw * lgs / 13 > avail) lgA = lgA.map(function(t){ return t.replace(" · M = ", " · "); });
      S.draw.text(c, lgA[0], G.x0 + 10, G.y1 + 8, {size:lgs, color:"#1f4b9e", weight:800, align:"left", bg:"rgba(253,253,251,.92)"});
      S.draw.text(c, lgA[1], G.x0 + 10, G.y1 + 27, {size:lgs, color:"#c0321d", weight:800, align:"left", bg:"rgba(253,253,251,.92)"});
      /* fiche épinglée : n = m / M, en grand */
      var cd = Lb.card; ctx.save(); ctx.translate(cd.x + cd.w / 2, cd.y + cd.h / 2); ctx.rotate(-.012); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#fffaf0"; ctx.fillRect(-cd.w / 2, -cd.h / 2, cd.w, cd.h); ctx.restore();
      V3.ball(ctx, cd.x + cd.w / 2, cd.y + 5, 4.5, "#c0321d");
      S.draw.text(c, "n = m / M", cd.x + cd.w / 2, cd.y + 20, {size:Lb.mob ? 13 : 15, color:"#5f6b7a", weight:800});
      S.draw.text(c, st.cardM.toFixed(2).replace(".", ",") + " g ÷ " + S.fmt(MA, 1) + " g/mol", cd.x + cd.w / 2, cd.y + (Lb.mob ? 40 : 44), {size:Lb.mob ? 13 : 14, color:"#2c3a4e", weight:700});
      S.draw.text(c, "= " + S.fmt(st.cardM / MA, 3) + " mol", cd.x + cd.w / 2, cd.y + (Lb.mob ? 64 : 74), {size:Lb.mob ? 19 : 26, color:"#1f4b9e", weight:800});
      /* ---- paillasse : balance, bécher, flacon, cuillère ---- */
      balance(ctx, Lb, Lb.bal, st.disp, 2, Lb.mob ? "A · 0,01 g" : "A · portée 250 g · 0,01 g");
      balance(ctx, Lb, Lb.balB, st.disp * MB / MA, 1, Lb.mob ? "B · 0,1 g" : "B · portée 5 kg · 0,1 g");
      heapB(ctx, Lb, st.disp * MB / MA);
      var mouth = jar(ctx, Lb);
      beaker(ctx, Lb);
      bPour.innerHTML = inf[2] === "liq" ? "+ 10 mL" : "+ 1 cuillerée";
      var sp = spoonPose(Lb, mouth);
      if (inf[2] === "liq"){
        /* pissette : jet d'eau pendant le versement */
        if (st.pour && st.pour.p > .5 && st.pour.p < .9){ var bk = Lb.bk, ex = bk.cx + bk.w * .1, ey = bk.yb - bk.h * .3; ctx.save(); ctx.strokeStyle = "rgba(90,165,222,.85)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mouth.x, mouth.y); ctx.quadraticCurveTo((mouth.x + ex) / 2, Math.min(mouth.y, ey) - 60, ex, ey); ctx.stroke(); ctx.restore(); }
      } else {
        spoon(ctx, sp, Lb);
        if (sp.tip && sp.load < .98 && sp.load > .02){ var rr = C4.rnd(3); for (var i = 0; i < 16; i++){ var ph = (st.t * 2.2 + rr()) % 1, gx0 = sp.x - 13 + rr() * 8, gy0 = sp.y + 4; S.draw.dot(c, gx0 + (rr() - .5) * 6, gy0 + ph * (Lb.bk.yb - Lb.bk.h * .2 - gy0), 1.8, V3.shade(inf[3], -.25)); } }
      }
      /* ---- lectures ---- */
      ro.set(0, S.fmt(MA, 1) + " g/mol"); ro.set(1, S.fmt(n, 3) + " mol"); ro.set(2, S.fmt(MB, 1) + " g/mol"); ro.set(3, S.fmt(mB, 1) + " g");
      nt.set(m === 0 ? "Bécher vide : verse la substance A (clique sur le flacon)." :
        "A (" + inf[1] + ") : n = m / M = " + S.fmt(m, 2) + " / " + S.fmt(MA, 1) + " = <b>" + S.fmt(n, 3) + " mol</b>, soit N = n × 6,02·10²³ ≈ " + C4.sciU(n * 6.02e23, 2) + " entités. Pour le même n, B (" + infB[1] + ") pèse m = n × M = " + S.fmt(n, 3) + " × " + S.fmt(MB, 1) + " = <b>" + S.fmt(mB, 1) + " g</b> : " + (MB > MA ? "plus, car M(B) > M(A)." : MB < MA ? "moins, car M(B) < M(A)." : "autant, même masse molaire.") + " Les deux droites sont à la même échelle : la plus raide est celle de la plus grande masse molaire.", "");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c03-hydrate", ch:"c03", tag:"Expérience",
  titre:"Chauffer un hydrate : trouver x",
  resume:"Un sel hydraté perd son eau quand on le chauffe : la perte de masse donne le nombre x de molécules d'eau.",
  but:"Choisis un hydrate et une masse, chauffe pendant plusieurs minutes, puis calcule x à partir des masses avant et après.",
  aRetenir:"x = n(H₂O) / n(sel anhydre), avec n(H₂O) = (m avant − m après) / 18 et n(anhydre) = m après / M(anhydre). Il faut chauffer jusqu'à masse constante.",
  piege:"Si tu arrêtes trop tôt, il reste de l'eau : la masse n'est pas constante et x calculé est trop petit.",
  build:function(k, S){
    var c = k.canvas(300);
    var H = [["CuSO4","5","CuSO₄·5H₂O"],["MgSO4","7","MgSO₄·7H₂O"],["Na2CO3","10","Na₂CO₃·10H₂O"],["CaCl2","2","CaCl₂·2H₂O"]];
    var h = k.select("Hydrate", H.map(function(x, i){ return [i, x[2]]; }), 0);
    var m0 = k.slider("Masse de départ", 5, 25, 0.5, 12.5, "g");
    var t = k.slider("Durée de chauffage", 0, 10, 0.5, 0, "min");
    var ro = k.readouts(["Masse mesurée", "Eau perdue", "x trouvé"]);
    var nt = k.note("", "");
    function frac(tt){ var u = Math.min(1, tt / 8); return u * u * (3 - 2 * u); }
    var lp = k.loop(function(dt){ var v = Math.min(10, t.value + dt * 1.2); t.set(v); if (v >= 10) lp.pause(); k.redraw(); });
    k.button("▶ Chauffer", function(){ if (t.value >= 10) t.set(0); lp.play(); }, true); k.button("❚❚ Pause", function(){ lp.pause(); }); k.button("↺ Refroidir", function(){ lp.pause(); t.set(0); });
    k.draw(function(){
      var hh = H[+h.value], x = +hh[1], Man = C4.M(hh[0]), Mh = Man + 18 * x, mi = m0.value;
      var mw = mi * 18 * x / Mh, f = frac(t.value), mnow = mi - f * mw;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx;
      var ax = S.draw.axes(c, {x0:0, x1:10, y0:0, y1:Math.ceil(mi / 5) * 5, xl:"t (min)", yl:"m (g)", l:42});
      var pts = []; for (var i = 0; i <= 100; i++){ var tt = i / 10; pts.push([tt, mi - frac(tt) * mw]); }
      ctx.save(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach(function(p, j){ if (j) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }); ctx.stroke(); ctx.restore();
      S.draw.dot(c, ax.X(t.value), ax.Y(mnow), 7, "#c0321d");
      var mfin = mi - mw; S.draw.line(c, ax.X(8), ax.Y(mfin), ax.X(10), ax.Y(mfin), "#24775a", 1.5, [4, 4]);
      var done = t.value >= 8, lost = mi - mnow, xe = (lost / 18) / (mnow / Man);
      /* creuset */
      var cx = W * 0.82, cy = 70, col = hh[0] === "CuSO4" ? "rgb(" + Math.round(47 + 200 * f) + "," + Math.round(111 + 130 * f) + "," + Math.round(208 + 30 * f) + ")" : "#f3f1ea";
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - 32, cy); ctx.lineTo(cx + 32, cy); ctx.lineTo(cx + 20, cy + 26); ctx.lineTo(cx - 20, cy + 26); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2; ctx.stroke();
      if (t.value > 0 && t.value < 8){ for (var q = 0; q < 4; q++) S.draw.dot(c, cx - 15 + q * 10 + Math.sin(t.value * 3 + q) * 4, cy - 10 - ((t.value * 20 + q * 9) % 30), 3, "rgba(120,160,200,.6)"); }
      C4.label(c, "creuset", cx, cy + 42, "#5f6b7a", 12);
      ro.set(0, S.fmt(mnow, 2) + " g"); ro.set(1, S.fmt(lost, 2) + " g"); ro.set(2, t.value > 0 ? S.fmt(xe, 2) : "—");
      if (t.value === 0) nt.set("Pèse l'hydrate, puis lance le chauffage.", "");
      else if (!done) nt.set("La masse diminue encore : l'eau n'est pas toute partie. Le x trouvé (" + S.fmt(xe, 2) + ") est trop petit. Continue jusqu'à masse constante.", "warn");
      else nt.set("Masse constante : " + S.fmt(mnow, 2) + " g de " + C4.sub(hh[0]) + ". n(eau) = " + S.fmt(lost / 18, 3) + " mol, n(anhydre) = " + S.fmt(mnow / Man, 3) + " mol, donc x = " + S.fmt(xe, 1) + " → " + C4.sub(hh[0]) + "·" + hh[1] + "H₂O.", "ok");
    });
  }
});

SFA.sim({
  id:"c4-c03-centesimale", ch:"c03", tag:"Niche",
  titre:"Quel engrais, quel minerai est le plus riche ?",
  resume:"Pose un sac d'engrais ou une caisse de minerai sur la balance : la loupe fait tourner l'entité chimique en 3D (molécule ou ions du solide) et montre la part de la masse qui revient à l'élément.",
  but:"Choisis une famille, puis clique sur un produit de l'étagère : il se pose sur la balance. Dans la loupe, l'entité (molécule, ou ions du solide ionique) pivote (fais-la tourner à la souris) et les atomes de l'élément sont cerclés d'or ; la barre des masses donne à chaque atome une largeur proportionnelle à sa masse molaire. Règle la masse du sac pour lire la masse d'élément qu'il contient.",
  aRetenir:"Pourcentage massique d'un élément = (nombre d'atomes de l'élément × M(élément)) / M(composé) × 100. Masse d'élément dans un échantillon = masse de l'échantillon × pourcentage / 100. Le composé le plus riche n'est pas celui qui a le plus d'atomes de l'élément, mais celui où l'élément pèse le plus dans la masse totale : NH₃ (82 % d'azote) est plus riche que (NH₄)₂SO₄ (21 %), qui en contient pourtant deux.",
  piege:"Un engrais « 46 % d'azote » ne contient pas 46 % de diazote N₂ : 46 % de sa masse est due à l'élément azote, lié dans la molécule d'urée. Et compter les atomes ne suffit pas : une mole d'atomes H (1 g) pèse 14 fois moins qu'une mole d'atomes N (14 g). Masses molaires arrondies : H 1, C 12, N 14, O 16, Na 23, Mg 24, S 32, Cl 35,5, K 39, Ca 40, Fe 56 g/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var MOL = {
      uree:{atoms:[{p:[0, .15, 0], el:"C"}, {p:[0, 1.4, 0], el:"O"}, {p:[-1.15, -.55, 0], el:"N"}, {p:[1.15, -.55, 0], el:"N"}, {p:[-2.1, -.1, 0], el:"H"}, {p:[-1.2, -1.55, 0], el:"H"}, {p:[2.1, -.1, 0], el:"H"}, {p:[1.2, -1.55, 0], el:"H"}], bonds:[[0, 1, 2], [0, 2], [0, 3], [2, 4], [2, 5], [3, 6], [3, 7]]},
      nh3:{atoms:[{p:[0, .3, 0], el:"N"}, {p:[.98, -.1, 0], el:"H"}, {p:[-.49, -.1, .85], el:"H"}, {p:[-.49, -.1, -.85], el:"H"}], bonds:[[0, 1], [0, 2], [0, 3]]},
      hcl:{atoms:[{p:[-.7, 0, 0], el:"H"}, {p:[.6, 0, 0], el:"Cl"}], bonds:[[0, 1]]}
    };
    var G = {
      N:{nom:"Azote (N) dans des engrais", el:"N", l:[
        {f:"CO(NH2)2", nom:"urée", mol:"uree", pk:"sac", col:"#eef1f5"},
        {f:"NH4NO3", nom:"nitrate d'ammonium", ions:[["NH4", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#dfe8f3"},
        {f:"(NH4)2SO4", nom:"sulfate d'ammonium", ions:[["NH4", 1, 2], ["SO4", -2, 1]], pk:"sac", col:"#efe4cc"},
        {f:"NaNO3", nom:"nitrate de sodium", ions:[["Na", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#e9e3d3"},
        {f:"KNO3", nom:"nitrate de potassium", ions:[["K", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#f1e8de"},
        {f:"NH3", nom:"ammoniac liquéfié", mol:"nh3", pk:"citerne", col:"#f4f6f8"}]},
      Fe:{nom:"Fer (Fe) dans des minerais", el:"Fe", l:[
        {f:"FeO", nom:"wüstite", ions:[["Fe", 2, 1], ["O", -2, 1]], pk:"caisse", col:"#40454d"},
        {f:"Fe3O4", nom:"magnétite", ions:[["Fe", 2, 1], ["Fe", 3, 2], ["O", -2, 4]], pk:"caisse", col:"#25282d"},
        {f:"Fe2O3", nom:"hématite", ions:[["Fe", 3, 2], ["O", -2, 3]], pk:"caisse", col:"#8e3b2a"},
        {f:"FeCO3", nom:"sidérite", ions:[["Fe", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#a8865a"},
        {f:"FeS2", nom:"pyrite", ions:[["Fe", 2, 1], ["S2", -2, 1]], pk:"caisse", col:"#c9a83a"}]},
      Ca:{nom:"Calcium (Ca) dans des composés", el:"Ca", l:[
        {f:"CaO", nom:"chaux vive", ions:[["Ca", 2, 1], ["O", -2, 1]], pk:"sac", col:"#f2f1ec"},
        {f:"Ca(OH)2", nom:"chaux éteinte", ions:[["Ca", 2, 1], ["OH", -1, 2]], pk:"sac", col:"#e7ecef"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"CaCO3", nom:"calcaire", ions:[["Ca", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#d9d2bf"},
        {f:"CaSO4", nom:"sulfate de calcium", ions:[["Ca", 2, 1], ["SO4", -2, 1]], pk:"sac", col:"#efe9dc"}]},
      Cl:{nom:"Chlore (Cl) dans des composés", el:"Cl", l:[
        {f:"HCl", nom:"chlorure d'hydrogène", mol:"hcl", pk:"bouteille", col:"#9fb0c4"},
        {f:"MgCl2", nom:"chlorure de magnésium", ions:[["Mg", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#e4edf2"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"NaCl", nom:"chlorure de sodium", ions:[["Na", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#f3f4f6"},
        {f:"KCl", nom:"chlorure de potassium", ions:[["K", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#ecc9bb"}]}
    };
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 540; });
    var g = k.select("Famille", Object.keys(G).map(function(x){ return [x, G[x].nom]; }), "N", function(){ st.sel = 0; st.fly = null; st.land = 1; build(); });
    var m = k.slider("Masse du sac (ou de la caisse)", 1, 100, 1, 50, "kg");
    var autoT = k.toggle("Défilement automatique des produits", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Sur la balance", "% massique", "Masse d'élément", "Le plus riche"]);
    var nt = k.note("", "");
    var st = {sel:0, v:{a:0, b:.12, k:.06, bmin:-.35, bmax:.35, user:0}, t:0, fly:null, land:0, cnt:0, slots:[], unit:null, auto:true, tt:0};
    function goTo(i, from){ st.fromP = st.dispP; st.fromK = st.dispK; st.fly = {from:from, t:0}; st.sel = i; st.land = 0; st.cnt = 0; build(); }
    function fam(){ return G[g.value]; }
    function pct(pr, el){ var cmp = C4.parse(pr.f); return 100 * cmp[el] * C4.MM[el] / C4.M(pr.f); }
    /* entité en 3D : ions placés par l'équilibre des charges, ou molécule */
    function build(){
      var pr = fam().l[st.sel], groups = [];
      if (pr.mol){ var gm = V3.ion({s:"mol", mol:MOL[pr.mol]}); groups.push({g:gm, pos:[0, 0, 0], ang:[0, 0]}); }
      else {
        var list = [];
        pr.ions.forEach(function(d){ for (var i = 0; i < d[2]; i++){ var gi = V3.ion({s:d[0]}); list.push({q:d[1], R:gi.R, g:gi}); } });
        var Pp;
        if (list.length === 2){ var dd = (list[0].R + list[1].R) / 2 + .45; Pp = [[-dd, 0, 0], [dd, 0, 0]]; }
        else Pp = V3.relax(list, 17 + list.length * 7).map(function(p){ return [p[0] * 1.18, p[1] * 1.18, p[2] * 1.18]; });
        list.forEach(function(it, i){ groups.push({g:it.g, pos:Pp[i], ang:[i * 1.7, i * .9]}); });
      }
      var ext = 1.5; groups.forEach(function(q){ ext = Math.max(ext, Math.sqrt(q.pos[0] * q.pos[0] + q.pos[1] * q.pos[1] + q.pos[2] * q.pos[2]) + q.g.R); });
      st.unit = {groups:groups, ext:ext};
    }
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, n = fam().l.length, cols = mob ? 3 : n, rows = Math.ceil(n / cols), rowH = mob ? 112 : 116, yS = 4 + rows * rowH, yf = H - 24;
      var lx = W * .75, R = Math.min(W * .21, (yf - yS) * (mob ? .24 : .25)), ly = yS + 40 + R;
      return {mob:mob, cols:cols, rowH:rowH, yS:yS, yf:yf, sw:W / cols, lx:lx, ly:ly, R:R, bx0:W * .5 + 6, bx1:W - 10, by:ly + R + 34, half:W * .5};
    }
    function slotRect(i, L){ var col = i % L.cols, row = Math.floor(i / L.cols), w = Math.min(L.sw - 18, 78), h = L.rowH - 52; return {x:col * L.sw + (L.sw - w) / 2, y:4 + row * L.rowH + 8, w:w, h:h, row:row}; }
    function bigRect(L){ var w = Math.min(L.half * (L.mob ? .72 : .56), 150), h = Math.min(w * 1.25, (L.yf - L.yS) * .52); return {x:L.half * .58 - w / 2, y:L.yf - 16 - h, w:w, h:h}; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var over = p.y < L.yS ? "pointer" : (Math.hypot(p.x - L.lx, p.y - L.ly) < L.R ? "grab" : "default"); c.cv.style.cursor = over; return; }
      if (type === "down" && p.y < L.yS){ var n = fam().l.length; for (var i = 0; i < n; i++){ var r = slotRect(i, L); if (p.x > r.x - 8 && p.x < r.x + r.w + 8 && p.y > r.y - 6 && p.y < r.y + r.h + 30 && i !== st.sel){ if (st.auto){ st.auto = false; autoT.set(false); } goTo(i, r); k.redraw(); return; } } return; }
      V3.orbit(st.v, type, p); st.v.a = Math.max(-.6, Math.min(.6, st.v.a));
    });
    build();
    var lp = k.loop(function(dt){ st.t += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a = .6 * Math.sin(st.t * .55);
      if (st.fly){ st.fly.t += dt * 1.4; if (st.fly.t >= 1){ st.fly = null; st.land = 0; st.cnt = 0; } }
      else { if (st.land < 1) st.land = Math.min(1, st.land + dt * 1.5); if (st.land > .5) st.cnt = Math.min(1, st.cnt + dt / 1.3); }
      if (st.auto && !st.fly){ st.tt += dt; if (st.tt > 5.5){ st.tt = 0; var L = lay(), n = fam().l.length, nx = (st.sel + 1) % n; goTo(nx, slotRect(nx, L)); } }
      k.redraw(); });
    /* caillou irrégulier en volume */
    function rock(ctx, x, y, r, col, rnd){
      var n = 7, pts = []; for (var i = 0; i < n; i++){ var a = i / n * 6.2832 + rnd() * .5, rr = r * (.75 + .35 * rnd()); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8]); }
      var g = ctx.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r * 1.1); g.addColorStop(0, V3.shade(col, .55)); g.addColorStop(.5, col); g.addColorStop(1, V3.shade(col, -.5));
      ctx.fillStyle = g; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = .8; ctx.stroke();
    }
    /* ---------- dessin des emballages ---------- */
    function pack(ctx, pr, x, y, w, h, big, ghost){
      ctx.save(); if (ghost) ctx.globalAlpha = .22;
      var col = pr.col;
      if (pr.pk === "sac"){
        var gr = ctx.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, V3.shade(col, -.28)); gr.addColorStop(.35, V3.shade(col, .25)); gr.addColorStop(.7, col); gr.addColorStop(1, V3.shade(col, -.35));
        ctx.fillStyle = gr; ctx.beginPath(); var t = y + h * .12;
        ctx.moveTo(x + w * .14, t); ctx.quadraticCurveTo(x + w * .5, t + h * .05, x + w * .86, t); ctx.quadraticCurveTo(x + w * 1.04, y + h * .55, x + w * .95, y + h * .94); ctx.quadraticCurveTo(x + w * .5, y + h * 1.03, x + w * .05, y + h * .94); ctx.quadraticCurveTo(x - w * .04, y + h * .55, x + w * .14, t); ctx.fill();
        ctx.strokeStyle = "rgba(60,70,85,.35)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = V3.shade(col, -.12); ctx.beginPath(); ctx.moveTo(x + w * .2, t + 1); ctx.lineTo(x + w * .32, y); ctx.lineTo(x + w * .68, y); ctx.lineTo(x + w * .8, t + 1); ctx.closePath(); ctx.fill();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(60,70,85,.45)"; ctx.beginPath(); ctx.moveTo(x + w * .2, t + 3); ctx.quadraticCurveTo(x + w * .5, t + h * .05 + 3, x + w * .8, t + 3); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * (big ? .14 : .07), y + h * .34, w * (big ? .72 : .86), h * .4, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "caisse"){
        var yb = y + h * .3, gw = ctx.createLinearGradient(0, yb, 0, y + h); gw.addColorStop(0, "#b98a52"); gw.addColorStop(1, "#80592f"); ctx.fillStyle = gw; ctx.fillRect(x, yb, w, h * .7);
        ctx.strokeStyle = "rgba(60,35,15,.5)"; ctx.lineWidth = 1; for (var i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x, yb + h * .7 * i / 4); ctx.lineTo(x + w, yb + h * .7 * i / 4); ctx.stroke(); }
        ctx.fillStyle = "#6b4626"; ctx.fillRect(x, yb, w * .08, h * .7); ctx.fillRect(x + w * .92, yb, w * .08, h * .7);
        var r = C4.rnd(pr.f.length * 13 + 5);
        for (var j = 0; j < 9; j++){ var rx = x + w * (.12 + .76 * r()), ry = yb - h * .02 - h * .2 * r() * (1 - Math.abs(rx - x - w / 2) / w), rr = w * (.08 + .06 * r()); rock(ctx, rx, ry, rr, col, r); if (pr.f === "FeS2"){ ctx.fillStyle = "rgba(255,250,200," + (.4 + .4 * Math.sin(st.t * 3 + j)) + ")"; ctx.fillRect(rx - rr * .3, ry - rr * .5, 2, 2); } }
        ctx.fillStyle = "rgba(255,255,255,.92)"; C4.rr(ctx, x + w * .14, y + h * .5, w * .72, h * .3, 4); ctx.fill(); ctx.strokeStyle = "#5b3a1c"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "citerne"){
        var cy = y + h * .45, rh = h * .26, gc = ctx.createLinearGradient(0, cy - rh, 0, cy + rh); gc.addColorStop(0, "#ffffff"); gc.addColorStop(.4, "#e9edf2"); gc.addColorStop(1, "#a6b1bf");
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .2, cy + rh * .6, w * .06, h * .55 - rh * .6); ctx.fillRect(x + w * .74, cy + rh * .6, w * .06, h * .55 - rh * .6);
        ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(x + rh * .6, cy - rh); ctx.lineTo(x + w - rh * .6, cy - rh); ctx.ellipse(x + w - rh * .6, cy, rh * .6, rh, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x + rh * .6, cy + rh); ctx.ellipse(x + rh * .6, cy, rh * .6, rh, 0, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .46, cy - rh - 6, w * .08, 6);
        ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, x + w * .16, cy - rh * .62, w * .68, rh * 1.24, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else {
        var bw = w * .5, bx = x + (w - bw) / 2, gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, V3.shade(col, -.35)); gb.addColorStop(.35, V3.shade(col, .4)); gb.addColorStop(1, V3.shade(col, -.45));
        ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(bx, y + h); ctx.lineTo(bx, y + h * .22); ctx.quadraticCurveTo(bx + bw / 2, y + h * .04, bx + bw, y + h * .22); ctx.lineTo(bx + bw, y + h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5d6a7c"; ctx.fillRect(bx + bw * .38, y, bw * .24, h * .1);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * .1, y + h * .4, w * .8, h * .32, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      }
      ctx.restore();
      if (ghost) return;
      var ly = pr.pk === "caisse" ? y + h * .65 : pr.pk === "citerne" ? y + h * .45 : pr.pk === "sac" ? y + h * .54 : y + h * .56;
      var fs = big ? Math.max(12, Math.min(20, w * (pr.f.length > 6 ? .14 : .2))) : 13; if (!big){ ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var tw = ctx.measureText(C4.uni(pr.f)).width; ctx.restore(); fs = Math.max(11, Math.min(13, 13 * w * .76 / tw)); }
      S.draw.text(c, C4.uni(pr.f), x + w / 2, ly - (big ? h * .05 : 0), {size:fs, color:"#0f1b2d", weight:800});
      if (big){ ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var nw = ctx.measureText(pr.nom).width; ctx.restore(); var lw = w * (pr.pk === "bouteille" ? .8 : .7); if (nw <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:12, color:"#5f6b7a", weight:700}); else if (nw * 11 / 12 <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:11, color:"#5f6b7a", weight:700}); }
    }
    k.draw(function(){
      if (!st.unit) return;
      var ctx = c.ctx, W = c.W, H = c.H, L = lay(), F = fam(), el = F.el, n = F.l.length, pr = F.l[st.sel], p0 = pct(pr, el), mm = m.value;
      var best = 0; F.l.forEach(function(q, i){ if (pct(q, el) > pct(F.l[best], el)) best = i; });
      c.clear();
      /* entrepôt : mur de planches, sol */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yf); gw.addColorStop(0, "#f3ede3"); gw.addColorStop(1, "#e2d6c2"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yf);
      ctx.strokeStyle = "rgba(120,90,55,.13)"; ctx.lineWidth = 1; for (var px = 0; px < W; px += 46){ ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, L.yf); ctx.stroke(); }
      var gf = ctx.createLinearGradient(0, L.yf, 0, H); gf.addColorStop(0, "#9aa3ad"); gf.addColorStop(1, "#6f7883"); ctx.fillStyle = gf; ctx.fillRect(0, L.yf, W, H - L.yf);
      /* étagère */
      for (var rI = 0; rI * L.cols < n; rI++){ var sy = 4 + (rI + 1) * L.rowH - 44; var gs = ctx.createLinearGradient(0, sy, 0, sy + 10); gs.addColorStop(0, "#a67a48"); gs.addColorStop(1, "#7a5631"); ctx.fillStyle = gs; ctx.fillRect(6, sy, W - 12, 10); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(6, sy + 10, W - 12, 4); }
      F.l.forEach(function(q, i){
        var r = slotRect(i, L), on = i === st.sel, pc = pct(q, el), sy = 4 + (r.row + 1) * L.rowH - 44;
        V3.shadow(ctx, r.x + r.w / 2, sy, r.w * .5, 4, .25);
        pack(ctx, q, r.x, r.y, r.w, r.h, false, on);
        /* jauge du % sous chaque produit : on compare d'un coup d'œil */
        var gw2 = Math.min(L.sw - 12, 84), gx2 = r.x + r.w / 2 - gw2 / 2, gy2 = sy + 13;
        ctx.fillStyle = "rgba(255,255,255,.75)"; C4.rr(ctx, gx2, gy2, gw2, 7, 3); ctx.fill();
        ctx.fillStyle = i === best ? "#24775a" : on ? "#1f4b9e" : "#8d99aa"; C4.rr(ctx, gx2, gy2, Math.max(3, gw2 * pc / 100), 7, 3); ctx.fill();
        S.draw.text(c, S.fmt(pc, 1).replace(" ", "") + "\u00a0%", r.x + r.w / 2, sy + 31, {size:i === best ? 15 : 13, color:i === best ? "#1d5e47" : on ? "#1f4b9e" : "#2c3a4e", weight:800});
      });
      /* balance au sol */
      var b = bigRect(L), drop = st.land < 1 ? Math.sin(st.land * Math.PI) * 6 * (1 - st.land) : 0, px0 = L.half * .1, px1 = L.half * .96, py = L.yf - 14;
      V3.shadow(ctx, (px0 + px1) / 2, L.yf + 2, (px1 - px0) * .55, 7, .35);
      var gp = ctx.createLinearGradient(0, py, 0, py + 14); gp.addColorStop(0, "#d6dce4"); gp.addColorStop(.3, "#8d98a7"); gp.addColorStop(1, "#4f5a69"); ctx.fillStyle = gp; C4.rr(ctx, px0, py + drop * .3, px1 - px0, 14, 3); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; for (var q2 = px0 + 10; q2 < px1 - 6; q2 += 9){ ctx.beginPath(); ctx.moveTo(q2, py + 2 + drop * .3); ctx.lineTo(q2 + 4, py + 2 + drop * .3); ctx.stroke(); }
      var dw = Math.min(118, L.half * .5), dx = 10, dy = L.yS + 12;
      ctx.fillStyle = "#5d6a7c"; ctx.fillRect(dx + 14, dy + 58, 6, py - dy - 58);
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#1c2735"; C4.rr(ctx, dx, dy, dw, 62, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#0b1f17"; C4.rr(ctx, dx + 6, dy + 6, dw - 12, 30, 4); ctx.fill();
      var shown = st.fly ? null : mm * (st.land < 1 ? 1 + .04 * Math.sin(st.land * 14) * (1 - st.land) : 1), cntE = C4.ease(st.cnt);
      var fP = st.fromP == null ? p0 : st.fromP, fK = st.fromK == null ? mm * p0 / 100 : st.fromK, dP = st.fly ? fP : C4.lerp(fP, p0, cntE), dK = st.fly ? fK : C4.lerp(fK, mm * p0 / 100, cntE);
      if (!st.fly && cntE >= 1){ dP = p0; dK = mm * p0 / 100; } st.dispP = dP; st.dispK = dK;
      S.draw.text(c, shown == null ? "– – – kg" : S.fmt(shown, 1) + " kg", dx + dw / 2, dy + 22, {size:Math.min(18, dw / 6), color:"#7cf0a5", mono:true, weight:600});
      S.draw.text(c, (L.mob ? "" : "dont ") + el + " : " + (st.fly ? "– – –" : S.fmt(dK, 1) + " kg"), dx + dw / 2, dy + 49, {size:12.5, color:"#ffd27a"});
      if (st.fly){ var e = C4.ease(st.fly.t), fr = st.fly.from; pack(ctx, pr, C4.lerp(fr.x, b.x, e), C4.lerp(fr.y, b.y, e) - Math.sin(e * Math.PI) * 30, C4.lerp(fr.w, b.w, e), C4.lerp(fr.h, b.h, e), e > .6, false); }
      else { V3.shadow(ctx, b.x + b.w / 2, py + 1, b.w * .5, 5, .35); pack(ctx, pr, b.x, b.y + drop, b.w, b.h, true, false); }
      /* loupe : entité en 3D */
      var lx = L.lx, ly = L.ly, R = L.R, sc = R * 1.02 / st.unit.ext;
      ctx.save(); ctx.strokeStyle = "#4f5a69"; ctx.lineWidth = Math.max(8, R * .1); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(lx - R * .72, ly + R * .72); ctx.lineTo(lx - R * 1.12, ly + R * 1.12); ctx.stroke();
      var gl = ctx.createRadialGradient(lx - R * .3, ly - R * .35, R * .1, lx, ly, R); gl.addColorStop(0, "#ffffff"); gl.addColorStop(1, "#dfe8f2"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, Math.max(0, R - 2), 0, 6.2832); ctx.clip();
      var items = [];
      st.unit.groups.forEach(function(q){ var pts = q.g.atoms.map(function(a){ var w = V3.spin(a.p, q.ang[0], q.ang[1]); return V3.proj([q.pos[0] + w[0], q.pos[1] + w[1], q.pos[2] + w[2]], st.v, sc, lx, ly); });
        q.g.bonds.forEach(function(bd){ items.push({z:(pts[bd[0]].z + pts[bd[1]].z) / 2 - .05, bond:[pts[bd[0]], pts[bd[1]]], n:bd[2]}); });
        q.g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a}); }); });
      items.sort(function(x, y){ return x.z - y.z; }).forEach(function(it){
        if (it.bond){ V3.bondN(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#9aa5b4", it.n); return; }
        var r = it.a.r * sc * it.p.s, hot = it.a.el === el;
        V3.ball(ctx, it.p.x, it.p.y, r, it.a.col);
        if (hot){ ctx.save(); ctx.strokeStyle = "rgba(224,168,0," + (.75 + .25 * Math.sin(st.t * 4)) + ")"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(it.p.x, it.p.y, r + 3, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      });
      ctx.restore();
      ctx.save(); var gr2 = ctx.createLinearGradient(lx - R, ly - R, lx + R, ly + R); gr2.addColorStop(0, "#c6ced8"); gr2.addColorStop(.5, "#6c788a"); gr2.addColorStop(1, "#2f3946"); ctx.strokeStyle = gr2; ctx.lineWidth = Math.max(6, R * .08); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, R * .82, 3.6, 4.4); ctx.stroke(); ctx.restore();
      S.draw.text(c, "% " + el + " = " + (st.fly ? "…" : S.fmt(dP, 1) + "\u00a0%"), lx, ly - R - 18, {size:L.mob ? 18 : 22, color:"#1f4b9e", weight:800, bg:"rgba(255,255,255,.9)"});
      /* légende des couleurs (CPK) */
      var cmp0 = C4.parse(pr.f), keys = Object.keys(cmp0), lgx = lx - (keys.length - 1) * 21, lgy = ly + R + 12;
      keys.forEach(function(e3, i){ var xx3 = lgx + i * 42; V3.ball(ctx, xx3 - 9, lgy, 6, V3.COL[e3] || "#888"); if (e3 === el){ ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xx3 - 9, lgy, 8.5, 0, 6.2832); ctx.stroke(); } S.draw.text(c, e3, xx3 + 1, lgy + .5, {size:12, color:"#2c3a4e", align:"left", weight:800}); });
      /* barre des masses : largeur de chaque atome ∝ sa masse molaire (les H sont regroupés) */
      var cmp = C4.parse(pr.f), M = C4.M(pr.f), x0 = L.bx0, x1 = L.bx1, by = L.by + 14, bh = 22, xx = x0, nEl = cmp[el], parts = [];
      Object.keys(cmp).forEach(function(e2){ var nn = e2 === "H" ? 1 : cmp[e2], mult = e2 === "H" ? cmp[e2] : 1; for (var i = 0; i < nn; i++) parts.push([e2, C4.MM[e2] * mult, mult]); });
      parts.forEach(function(pt){ var e2 = pt[0], wE = pt[1] / M * (x1 - x0), hot = e2 === el, cl = e2 === "H" ? "#cfd7e1" : (V3.COL[e2] || "#8a95a3");
        var fillW = hot ? wE * cntE : wE;
        var gg = ctx.createLinearGradient(0, by, 0, by + bh); gg.addColorStop(0, V3.shade(cl, .3)); gg.addColorStop(1, V3.shade(cl, -.15));
        if (hot){ ctx.fillStyle = V3.rgba(cl, .2); ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, fillW - 1), bh); ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2.5; ctx.strokeRect(xx + 1, by - 1, Math.max(.8, wE - 3), bh + 2); }
        else { ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); }
        ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.strokeRect(xx + .5, by + .5, Math.max(.8, wE - 2), bh - 1);
        if (wE <= 18 && e2 === "H") S.draw.text(c, "H", xx + wE / 2, by + bh + 9, {size:11, color:"#2c3a4e", weight:800});
        if (wE > 18) S.draw.text(c, pt[2] > 1 ? e2 + "×" + pt[2] : e2, xx + wE / 2, by + bh / 2 + 1, {size:12, color:hot || e2 === "C" || e2 === "N" || e2 === "O" || e2 === "Fe" || e2 === "K" || e2 === "Na" ? "#fff" : "#2c3a4e", weight:800}); xx += wE; });
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.strokeRect(x0, by, x1 - x0, bh);
      S.draw.text(c, L.mob ? "masse de chaque atome" : "masse de chaque atome dans " + C4.uni(pr.f), (x0 + x1) / 2, by - 11, {size:12, color:"#5f6b7a"});
      var shares = Object.keys(cmp).map(function(e2){ var one = C4.MM[e2] / M * 100; return e2 + "\u00a0" + (cmp[e2] > 1 ? cmp[e2] + "\u00a0×\u00a0" : "") + S.fmt(one, 1) + "\u00a0%"; }).join(" · ");
      var hh2 = 0;
      S.draw.text(c, el + " : " + (nEl > 1 ? nEl + " × " + S.fmt(C4.MM[el], 1) + " = " : "") + S.fmt(nEl * C4.MM[el], 1) + " sur " + S.fmt(M, 1) + " g/mol", (x0 + x1) / 2, by + bh + 26, {size:12.5, color:"#2c3a4e", weight:800});
      ro.set(0, C4.sub(pr.f)); ro.set(1, S.fmt(p0, 1) + "\u00a0%"); var smalls = ro.el.querySelectorAll("small"); if (smalls[1]) smalls[1].textContent = "% massique de " + el; if (smalls[2]) smalls[2].textContent = "Masse de " + el + " dans le sac"; ro.set(2, S.fmt(mm * p0 / 100, 1) + "\u00a0kg"); ro.set(3, C4.sub(F.l[best].f) + "\u00a0: " + S.fmt(pct(F.l[best], el), 1) + "\u00a0%");
      nt.set("Dans " + S.fmt(mm, 0) + " kg " + (/^[aeiouyéèh]/i.test(pr.nom) ? "d'" : "de ") + pr.nom + " (" + C4.sub(pr.f) + ") : " + S.fmt(mm, 0) + " × " + S.fmt(p0, 1) + " / 100 = <b>" + S.fmt(mm * p0 / 100, 1) + " kg</b> d'élément " + el + ". " + (st.sel === best ? "C'est le produit le plus riche de l'étagère." : "Le plus riche de l'étagère est " + C4.sub(F.l[best].f) + " (" + S.fmt(pct(F.l[best], el), 1) + " %) : à masse égale, il apporte " + S.fmt(mm * pct(F.l[best], el) / 100, 1) + " kg de " + el + "."), "");
    });
    lp.play();
  }
});
