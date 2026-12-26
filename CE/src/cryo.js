/* ---------- 2. Cryoscopie : deux tubes dans un bain froid, la courbe se trace ---------- */
var X = window.UCE, D = X.D;
var SLV = {
  eau:{n:"eau", p:"eau pure", s:"eau", Tf:0, Kf:1.86, Teb:100, Keb:0.512, Cp:4.18, L:334, bm:2, sol:["glu", "sac", "eg", "ure", "nacl", "cacl2"], haut:true},
  benz:{n:"benzène", p:"benzène pur", s:"benzène", Tf:5.5, Kf:5.12, Teb:80.1, Keb:2.53, Cp:1.74, L:127, bm:1, sol:["naph", "biph"]},
  acet:{n:"acide acétique", p:"acide acétique pur", s:"ac. acétique", Tf:16.6, Kf:3.90, Teb:118.1, Keb:3.07, Cp:2.05, L:195, bm:0.45, sol:["naph", "biph"]}
};
var CRY = {
  glu:{n:"glucose (i = 1)", s:"glucose", i:1, M:180.16, e:[["glucose", "#c9822b", 1]]}, sac:{n:"saccharose (i = 1)", s:"saccharose", i:1, M:342.30, e:[["saccharose", "#c0392b", 1]]}, eg:{n:"éthylène glycol (i = 1, antigel)", s:"glycol", i:1, M:62.07, e:[["éthylène glycol", "#2f95a5", 1]]},
  ure:{n:"urée (i = 1)", s:"urée", i:1, M:60.06, e:[["urée", "#7b5cb8", 1]]}, nacl:{n:"NaCl (i = 2)", s:"NaCl", i:2, M:58.44, e:[["Na⁺", "#8e5bd0", 1], ["Cl⁻", "#2f9e63", 1]]}, cacl2:{n:"CaCl₂ (i = 3)", s:"CaCl₂", i:3, M:110.98, e:[["Ca²⁺", "#e0862a", 1], ["Cl⁻", "#2f9e63", 2]]},
  naph:{n:"naphtalène (i = 1)", s:"naphtalène", i:1, M:128.17, e:[["naphtalène", "#6a7f3a", 1]]}, biph:{n:"biphényle (i = 1)", s:"biphényle", i:1, M:154.21, e:[["biphényle", "#b0567a", 1]]}
};
/* bilan d'énergie, par kg de solvant : refroidissement en (T − T_bain) (constante de temps 240 s pour le liquide) ; pendant la congélation, la chaleur retirée fige le solvant pur et la solution se concentre : T = T_f − ΔT_f/(1 − x). On s'arrête à x = 35 % de solvant solide dans la solution. */
var TAU = 240, DT0 = 3, XF = 0.35;
function refroidir(sv, dTf, Tb){
  var T0 = sv.Tf + DT0, tA = TAU * Math.log((T0 - Tb) / (sv.Tf - Tb)), tB = TAU * Math.log((T0 - Tb) / (sv.Tf - dTf - Tb)), r = sv.Cp / (TAU * sv.L), N = 400, h = XF / N, tt = [tB], i, t = tB;
  function g(x){ return 1 / (r * (sv.Tf - dTf / (1 - x) - Tb)); }   /* dt/dx */
  for (i = 0; i < N; i++){ t += h * (g(i * h) + 4 * g((i + 0.5) * h) + g((i + 1) * h)) / 6; tt.push(t); }
  function liq(t){ return Tb + (T0 - Tb) * Math.exp(-t / TAU); }
  function xs(t){ if (t <= tB) return 0; if (t >= tt[N]) return XF; var a = 0, b = N, m; while (b - a > 1){ m = (a + b) >> 1; if (tt[m] > t) b = m; else a = m; } return h * (a + (t - tt[a]) / (tt[b] - tt[a])); }
  return {tA:tA, tB:tB, tE:tt[N], Tp:function(t){ return t <= tA ? liq(t) : sv.Tf; }, xp:function(t){ return t <= tA ? 0 : Math.min(1, r * (sv.Tf - Tb) * (t - tA)); }, Ts:function(t){ return t <= tB ? liq(t) : sv.Tf - dTf / (1 - xs(t)); }, xs:xs};
}
SFA.sim({
  id:"uc-L08-cryoscopie", ch:"L08", tag:"Colligatives",
  titre:"Cryoscopie : la courbe de refroidissement",
  resume:"Deux tubes dans un bain froid : le solvant pur gèle d’abord, la solution plus tard. Mesure ΔT<sub>f</sub> = i·K<sub>f</sub>·b.",
  but:"Le tube de gauche contient le solvant pur, celui de droite la solution. Suis les deux thermomètres : les cristaux apparaissent plus bas dans la solution, de ΔT<sub>f</sub>. Ce sont des cristaux de solvant pur : la solution qui reste se concentre, et sa température continue de descendre. Change le soluté et la molalité, ou glisse sur la courbe.",
  aRetenir:"ΔT<sub>f</sub> = i·K<sub>f</sub>·b avec b la molalité (mol de soluté par kg de <b>solvant</b>) et K<sub>f</sub> une constante du solvant (eau : 1,86 K·kg·mol<sup>−1</sup>). Pour un solvant donné, ΔT<sub>f</sub> ne dépend que du nombre de particules dissoutes, pas de leur nature. Même loi pour l’élévation ébullioscopique : ΔT<sub>eb</sub> = i·K<sub>eb</sub>·b (eau : 0,512 K·kg·mol<sup>−1</sup>).",
  piege:"La molalité se rapporte à la masse de solvant (en kg), pas au volume de solution. Et il faut compter les particules : NaCl donne i = 2, CaCl₂ i = 3 (dissociation totale idéale). Si on prend i = 1 pour NaCl, on trouve une masse molaire apparente égale à la moitié de la vraie.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var sl = k.select("Solvant", Object.keys(SLV).map(function(q){ return [q, SLV[q].n]; }), "eau", function(){ accorde(); neuf(); });
    var so = k.select("Soluté", Object.keys(CRY).map(function(q){ return [q, CRY[q].n]; }), "nacl", neuf);
    var bS = k.slider("Molalité b", 0, 2, 0.05, 0.5, "mol/kg", neuf);
    var tS = k.slider("Temps écoulé", 0, 100, 1, 0, "%", function(){ demo.stop(); st.play = false; st.mot = null; st.g = 1; st.F = true; });
    k.button("Lecture ▶ / pause", function(){ demo.stop(); st.mot = null; st.F = true; if (tS.value >= 100){ tS.set(0); st.play = true; } else st.play = !st.play; st.w = inv(tS.value); }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["ΔT<sub>f</sub> = i·K<sub>f</sub>·b", "Début de congélation (solution)", "Soluté pour 100 g de solvant", "Masse molaire trouvée si on prend i = 1", "ΔT<sub>eb</sub> = i·K<sub>eb</sub>·b", "Ébullition de la solution"]);
    var nt = k.note("", "ok");
    var st = {M:{}, F:true, g:1, t:0, T:0, w:0, cfg:-1, play:false, mot:null, drag:false, mem:{}, dt:0}, G = {}, tick = X.clock(), MC = {k:""};
    /* solutés compatibles avec le solvant : les autres sont grisés dans la liste */
    function accorde(){ var ok = SLV[sl.value].sol; Array.prototype.forEach.call(so.el.options, function(o){ o.disabled = ok.indexOf(o.value) < 0; }); if (ok.indexOf(so.value) < 0) so.set(ok[0]);
      bS.el.max = SLV[sl.value].bm; bS.set(bS.value); }   /* au-delà de bm, le soluté cristallise avant le solvant */
    function neuf(){ demo.stop(); st.mot = null; st.mem = {}; st.play = false; st.g = 1; st.F = true; tS.set(100); }
    function mod(){ var key = sl.value + so.value + bS.value; if (MC.k === key) return MC; var sv = SLV[sl.value], sx = CRY[so.value], dT = sx.i * sv.Kf * bS.value, Tb = 5 * Math.floor((sv.Tf - Math.max(20, 1.54 * dT + 10)) / 5); MC = refroidir(sv, dT, Tb); MC.k = key; MC.Tb = Tb; MC.dT = dT; return MC; }
    /* film : descente en 2,1 s, premiers cristaux de la solution à 3,4 s, arrêt sur T_f pendant 1,8 s, puis congélation jusqu'à 12,2 s */
    function film(w){ var M = mod(), P = [[0, 0], [2.1, M.tA], [3.4, M.tB + 1e-6], [5.2, M.tB + 1e-6], [12.2, M.tE]], i; if (w >= 12.2) return 100; for (i = 1; i < 5; i++) if (w <= P[i][0]) return 100 * D.lerp(P[i - 1][1], P[i][1], (w - P[i - 1][0]) / (P[i][0] - P[i - 1][0])) / M.tE; return 100; }
    function inv(v){ var a = 0, b = 12.2, m, i; for (i = 0; i < 24; i++){ m = (a + b) / 2; if (film(m) < v) a = m; else b = m; } return b; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (type === "down" && on){ demo.stop(); st.mot = null; st.play = false; st.g = 1; st.drag = true; } if (st.drag) st.F = true; if (st.drag && type !== "up"){ tS.set(D.clamp(G.ax.ix(p.x) * 60 / mod().tE * 100, 0, 100)); render(); } if (type === "up") st.drag = false; });
    function cristal(ctx, x, y, r, s, dk){ if (r < 1) return; ctx.beginPath(); for (var i = 0; i < 6; i++){ var g = s * 6.28 + i * 1.0472, q = r * (0.84 + 0.22 * X.hs(i + 1, s * 100)); ctx[i ? "lineTo" : "moveTo"](x + Math.cos(g) * q, y + Math.sin(g) * q); } ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, dk ? [[0, "#dcebfa"], [1, "#7fa6cf"]] : [[0, "#ffffff"], [0.55, "#f3f9ff"], [1, "#b4d3ef"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4d6f99" : "#5f97cb"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.moveTo(x - r * 0.45, y - r * 0.1); ctx.lineTo(x + r * 0.2, y - r * 0.45); ctx.stroke(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), sv = SLV[sl.value], sx = CRY[so.value], b = bS.value, M = mod(), dT = M.dT, t = tS.value / 100 * M.tE, Tp = M.Tp(t), Ts = M.Ts(t), xp = M.xp(t), xs = M.xs(t), pr = t >= M.tA, ps = t >= M.tB - 1e-6 && b > 0, i, nul = b < 0.001, Tfs = sv.Tf - dT;
      var CPu = "#5f6b7a", CSo = dk ? "#7fb2ff" : "#1a5fa8", CR = dk ? "#ff8a7e" : "#c8372d";
      function dg(v){ return X.fx(v, 2); } function net(v, d){ return X.fx(v, d).replace(/,0+$/, "").replace(/(,\d*[1-9])0+$/, "$1"); }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var eau = sl.value === "eau", nom = eau ? (nul ? "eau pure" : so.value === "nacl" ? "eau salée" : "eau + " + sx.s) : sv.s + " + " + sx.s, big, small, chip = null;
      if (nul){ big = [["ΔT_{f} = 0"]]; small = ["pas de soluté : les deux tubes gèlent à " + net(sv.Tf, 1) + " °C", "les deux tubes gèlent à " + net(sv.Tf, 1) + " °C"]; }
      else if (ps){ big = [["ΔT_{f} = " + dg(dT) + " K", CR]]; small = ["la solution gèle à " + dg(Tfs) + " °C, le solvant pur à " + net(sv.Tf, 1) + " °C", "elle gèle à " + dg(Tfs) + " °C, pas à " + net(sv.Tf, 1) + " °C", "gèle à " + dg(Tfs) + " °C, pas à " + net(sv.Tf, 1) + " °C"]; chip = {t:"i = " + sx.i, c:CSo}; }
      else if (pr){ var Pn = sv.p.charAt(0).toUpperCase() + sv.p.slice(1), gl = net(sv.Tf, 1) + " °C"; big = {a:[[[Pn + " : gèle à " + gl]], [[Pn + " : " + gl]], [["Solvant pur : " + gl]]]}; small = ["", "la solution est encore liquide"]; small[0] = "la solution est à " + dg(Ts) + " °C et reste liquide"; }
      else { big = {a:[[[eau ? "Eau pure ou " + nom + " ?" : "Pur ou en solution ?"]], [["Pure ou en solution ?"]]]}; small = ["laquelle gèle en premier, et à quelle température ?", "lequel des deux gèle en premier ?"]; if (!eau) small[0] = "lequel gèle en premier, et à quelle température ?"; }
      var sy = X.head(ctx, W, big, small, chip);
      /* ---- scène : bain froid, deux tubes, deux sondes ---- */
      var sh = 260, un = ps && xs < 0.0027;   /* un : premiers cristaux, T affichée = T_f */ D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = st.mot || (nul ? ["Deux tubes identiques : même palier", "Deux tubes identiques"] : !pr ? ["Les deux tubes refroidissent dans le bain", "Les deux tubes refroidissent"] : !ps ? [(eau ? "L’eau pure gèle" : "Le solvant pur gèle") + " : palier à " + net(sv.Tf, 1) + " °C", "Le solvant pur gèle"] : un ? ["Premiers cristaux dans la solution"] : ["Les cristaux sont purs : la solution se concentre", "Cristaux purs, solution concentrée", "La solution se concentre"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F); st.F = false;
      var bx = 24, bw = W - 48, bT = sy + 92, bB = sy + sh - 34, tw = sm ? 66 : mob ? 78 : Math.min(108, W * 0.215), cxs = [W * (sm ? 0.29 : 0.28), W * (sm ? 0.71 : 0.72)], tT = sy + 66, tB = bB - 9, CR2 = [[], []], yp = D.lerp(tT + 30, tB, 0.62), rb = tw / 2, lv = tT + 30;
      D.shadow(ctx, W / 2, bB + 5, bw * 0.52, 6, 0.2);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, bT, 0, bB, dk ? [[0, "rgba(70,120,190,.34)"], [1, "rgba(40,80,150,.5)"]] : [[0, "#cfe2f4"], [1, "#a9c9e8"]]); D.rr(ctx, bx, bT + 10, bw, bB - bT - 10, 8); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(bx + 1, bT + 10, bw - 2, 1.6);
        /* brume froide au-dessus du bain */
        for (i = 0; i < 9; i++){ var fx2 = bx + 16 + ((i * 0.117 + st.T * 0.012 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * (bw - 32); ctx.fillStyle = D.rad(ctx, fx2, bT + 9, 0, 24, [[0, dk ? "rgba(190,215,245,.12)" : "rgba(255,255,255,.8)"], [1, "rgba(255,255,255,0)"]]); ctx.save(); ctx.translate(0, (bT + 9) * 0.68); ctx.scale(1, 0.32); ctx.beginPath(); ctx.arc(fx2, bT + 9, 24, 0, 6.2832); ctx.fill(); ctx.restore(); } });
      function tube(x){ ctx.beginPath(); ctx.moveTo(x - rb, tT); ctx.lineTo(x - rb, tB - rb * 0.8); ctx.bezierCurveTo(x - rb, tB, x - rb * 0.55, tB, x, tB); ctx.bezierCurveTo(x + rb * 0.55, tB, x + rb, tB, x + rb, tB - rb * 0.8); ctx.lineTo(x + rb, tT); }
      function demiL(y){ var d = y - (tB - rb * 0.8); return d <= 0 ? rb : rb * Math.sqrt(Math.max(0, 1 - Math.pow(d / (rb * 0.86), 2.4))); }   /* demi-largeur intérieure à la hauteur y */
      [0, 1].forEach(function(z){ var x = cxs[z], f = z ? xs : xp, hl = tB - lv, T = z ? Ts : Tp;
        D.raw(ctx, function(){ ctx.save(); tube(x); ctx.closePath(); ctx.fillStyle = dk ? "#1d2c44" : "#f5f9fd"; ctx.fill(); ctx.clip(); ctx.fillStyle = dk ? "rgba(90,150,215,.38)" : "#d3e7f7"; ctx.fillRect(x - rb, lv, tw, hl); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.35 : 0.9) + ")"; ctx.fillRect(x - rb, lv - 0.5, tw, 1.6);
          /* cristaux de solvant pur : la glace flotte, le benzène et l'acide acétique solides coulent */
          var d = sm ? 11.5 : 13.5, nr = Math.ceil(hl / (d * 0.88)), L = [], rr, cc; for (rr = 0; rr < nr; rr++){ var y = sv.haut ? lv + d * 0.52 + rr * d * 0.88 : tB - d * 0.55 - rr * d * 0.88; if (y > tB - 3 || y < lv + 4) continue; var hw = demiL(y) - d * 0.42, n = Math.max(1, Math.floor(2 * hw / d)); for (cc = 0; cc < n; cc++) L.push([x - hw + (cc + 0.5) * 2 * hw / n + (rr % 2 ? 1 : -1) * d * 0.12, y, rr + 0.9 * X.hs(cc + 3 * z, rr + 5)]); }
          L.sort(function(a, q){ return a[2] - q[2]; }); var nb = Math.max(f * L.length, z ? (ps ? 3.4 * st.g : 0) : (pr && f > 0 ? 1.6 : 0)); for (i = 0; i < L.length && i < nb; i++){ var rc = d * 0.60 * D.ease((nb - i) / 1.6); cristal(ctx, L[i][0], L[i][1], rc, X.hs(i, 31 + z), dk); if (rc > d * 0.4) CR2[z].push([L[i][0], L[i][1], rc]); }
          ctx.restore(); });
        /* soluté : reste dans le liquide, dont la hauteur diminue */
        if (z && !nul){ var y0 = sv.haut ? lv + f * hl * 1.04 + 5 : lv + 6, y1 = sv.haut ? tB - 5 : tB - f * hl * 1.1 - 6, u = Math.max(1, Math.round(10 * b)), E = [], re = sm ? 3.4 : mob ? 3.8 : 4.5, mem = st.mem, M2 = {}, kr = 1 - Math.exp(-8 * st.dt), id = 0; if (u * sx.i > 36) re = Math.min(re, 3.7); if (f <= 0) y0 = lv + 6;
          var MX = [], nT = u * sx.i; sx.e.forEach(function(e, w){ for (i = 0; i < u * e[2]; i++) MX.push([(i + 0.5 - 0.2 * w) / (u * e[2]), e[1]]); }); MX.sort(function(p, q){ return p[0] - q[0]; });   /* espèces mélangées de haut en bas */
          MX.forEach(function(e){ var h1 = (0.5 + 0.618034 * id) % 1, h2 = (id + 0.5) / nT, yy = D.lerp(y0 + re, y1 - re, h2) + Math.sin(st.T * 1.1 + id * 2.1) * 2.4, hw = demiL(yy) - re - 4, li = yy < yp + re + 3 ? re + 5.5 : 0, sg = h1 < 0.5 ? -1 : 1, xx = x + sg * (li + Math.abs(h1 - 0.5) * 2 * Math.max(0, hw - li)) + Math.cos(st.T * 0.9 + id * 1.7) * 2.4, m0 = mem[id]; if (m0){ xx = D.lerp(m0[0], xx, kr); yy = D.lerp(m0[1], yy, kr); } E.push({x:xx, y:yy, m:1, id:id, col:e[1], c:[[0, 0, re]]}); id++; });
          X.sep(E, 2, 14, function(e){ e.y = D.clamp(e.y, Math.min(y0 + re, y1 - re), y1 - re); var hw = Math.max(1, demiL(e.y) - re - 4); e.x = D.clamp(e.x, x - hw, x + hw); if (e.y < yp + re + 2 && Math.abs(e.x - x) < re + 4.6) e.x = x + (e.x < x ? -1 : 1) * (re + 4.6); });   /* rien derrière la sonde */ E.forEach(function(e){ M2[e.id] = [e.x, e.y]; X.ball(ctx, e.x, e.y, re, e.col); }); st.mem = M2; }
        /* sonde, verre */
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - 3, 0, x + 3, 0, [[0, "#8d99a9"], [0.45, "#f1f5f9"], [1, "#6d7a8c"]]); D.rr(ctx, x - 2.6, sy + 58, 5.2, yp - sy - 58, 2.6); ctx.fill();
          ctx.save(); tube(x); ctx.closePath(); ctx.clip(); ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(255,255,255," + (dk ? 0.14 : 0.55) + ")"], [0.14, "rgba(255,255,255," + (dk ? 0.05 : 0.2) + ")"], [0.3, "rgba(255,255,255,0)"], [0.85, "rgba(20,50,90,0)"], [1, "rgba(20,50,90,.16)"]]); ctx.fillRect(x - rb, tT, tw, tB - tT); ctx.restore();
          tube(x); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.stroke(); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rb - 4, tT); ctx.lineTo(x - rb, tT); ctx.moveTo(x + rb, tT); ctx.lineTo(x + rb + 4, tT); ctx.lineWidth = 3; ctx.stroke(); });
        var lw = sm ? 80 : 98; D.box(ctx, x - lw / 2 - 5, sy + 33, lw + 10, 29, "#dfe5ec", 6); D.lcd(ctx, x - lw / 2, sy + 37, lw, 21, dg(T) + " °C", sm ? 13.5 : 15.5, z && un ? "#ffd27a" : null); });
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx, bT); ctx.lineTo(bx, bB - 7); ctx.quadraticCurveTo(bx, bB, bx + 7, bB); ctx.lineTo(bx + bw - 7, bB); ctx.quadraticCurveTo(bx + bw, bB, bx + bw, bB - 7); ctx.lineTo(bx + bw, bT); ctx.stroke(); });
      var yb = sv.haut ? bB - 58 : bT + 34; D.T(ctx, "bain", W / 2, yb, {s:mob ? 13 : 14, w:700}); D.T(ctx, X.fx(M.Tb, 0) + " °C", W / 2, yb + 20, {s:mob ? 14 : 16, w:800});
      if (CR2[0].length){ var yc = sv.haut ? lv + 18 : tB - 24, lab = sv.haut && eau ? "glace" : "cristaux", lf = mob ? 12.5 : 14, hw2 = D.tw(ctx, lab, lf, 800) / 2 + 5; D.T(ctx, lab, W / 2, yc, {s:lf, w:800, c:"#3d6a96"});
        /* le trait finit sur le cristal le plus proche */
        [-1, 1].forEach(function(g, z){ var L = CR2[z]; if (!L.length) return; var q = L.slice().sort(function(p, r){ return (g * (p[0] - r[0])) + 1.4 * (Math.abs(p[1] - yc) - Math.abs(r[1] - yc)); })[0], ex = q[0] - g * q[2] * 0.35; D.line(ctx, [[W / 2 + g * hw2, yc], [ex, q[1]]], "rgba(61,106,150,.75)", 1.4); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#cfe0f5" : "#3d6a96"; ctx.beginPath(); ctx.arc(ex, q[1], 2.2, 0, 6.2832); ctx.fill(); }); }); }
      /* étiquettes sous le bain */
      var ly = sy + sh - 15, fz = mob ? 13 : 15; var tp = X.pick(ctx, [sv.p, sv.s + " pur"], fz - 1, 800, W * 0.41); D.T(ctx, tp, cxs[0], ly, {s:X.fit2(ctx, tp, W * 0.41, fz), w:800, c:CPu});
      var LG = nul ? [] : sx.e, lt = nul ? sv.p : LG.length > 1 ? sv.s + " + " : sv.s + " + ", wt = D.tw(ctx, lt, fz, 800), wl = LG.reduce(function(m, e){ return m + D.tw(ctx, e[0], fz, 800) + 17; }, 0), kz = 1; if (!nul && (wt + wl) * 0.85 > W * 0.46){ lt = "+ "; wt = D.tw(ctx, lt, fz, 800); } while (kz > 0.72 && (wt + wl) * kz > W * 0.46) kz -= 0.03; fz = Math.max(11, fz * kz); wt = D.tw(ctx, lt, fz, 800); wl = LG.reduce(function(m, e){ return m + D.tw(ctx, e[0], fz, 800) + 17; }, 0);
      var x0 = Math.min(cxs[1] - (wt + wl) / 2, W - 20 - wt - wl); D.T(ctx, lt, x0, ly, {s:fz, w:800, c:CSo, a:"left"}); x0 += wt; LG.forEach(function(e){ X.ball(ctx, x0 + 6, ly, 4.6, e[1]); D.T(ctx, e[0], x0 + 13, ly, {s:fz, w:800, c:CSo, a:"left"}); x0 += D.tw(ctx, e[0], fz, 800) + 17; });
      /* ---- courbe T(t) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      /* à droite des courbes, une bande libre où ΔT_f reste écrite : les points n’y passent jamais ; fa = courbe de l’essai précédent (démo) */
      var fa = st.fant, pw = W - 76, lr = dg(dT) + " K", LB = fa ? [[sx.s + " : " + lr, sx.s + " " + lr, lr], [fa.n + " : " + dg(fa.dT) + " K", fa.n + " " + dg(fa.dT) + " K", dg(fa.dT) + " K"]] : [["ΔT_{f} = " + lr, lr]], fr = mob ? 13 : 14, mr = pw * (fa ? 0.36 : 0.30), ta = X.pick(ctx, LB[0], fr, 800, mr), tb = fa ? X.pick(ctx, LB[1], fr - 1, 800, mr) : "", zr = nul ? 0 : Math.max(D.tw(ctx, ta, fr, 800), fa ? D.tw(ctx, tb, fr - 1, 800) : 0) + (fa ? 40 : 30);
      var tm = Math.max(M.tE, fa ? fa.m.tE : 0), dr = Math.max(dT, fa ? fa.dT : 0), lo = sv.Tf - Math.max(3.2, 1.72 * dr), hi = sv.Tf + DT0 + 0.5, x1 = tm / 60 / (1 - zr / pw), a = X.plot(ctx, {L:48, R:W - 28, T:gy + 32, B:gy + gh - 82, x0:0, x1:x1, y0:lo, y1:hi, xt:X.ticks(0, x1, mob ? 5 : 8), yt:X.ticks(lo, hi, 6), yl:"T (°C)", ylx:22, xl:"t (min)"}); G.ax = a; G.plot = [a.L, a.T, a.X(tm / 60) + 6, a.B];
      function P(f, t1, n){ var L = []; for (i = 0; i <= n; i++){ var tt = t1 * i / n; L.push([a.X(tt / 60), a.Y(f(tt))]); } return L; }
      var yA = a.Y(sv.Tf), yB = a.Y(Tfs), yG = fa ? a.Y(sv.Tf - fa.dT) : 0, GF = dk ? "#8a97aa" : "#8f9bab";
      X.clipFn(ctx, a, function(){ if (pr) D.line(ctx, [[a.L, yA], [a.R, yA]], D.rgba("#5f6b7a", 0.55), 1.2, [3, 4]); if (ps) D.line(ctx, [[a.L, yB], [a.R, yB]], D.rgba("#1a5fa8", 0.6), 1.2, [3, 4]); if (fa){ D.line(ctx, P(fa.m.Ts, fa.m.tE, 160), GF, 2.4, [7, 5]); D.line(ctx, [[a.X(fa.m.tB / 60), yG], [a.R, yG]], GF, 1.1, [3, 4]); } D.line(ctx, P(M.Tp, t, 160), CPu, 3); if (!nul) D.line(ctx, P(M.Ts, t, 160), CSo, 3.2); });
      var hal = {halo:X.halo(ctx), hw:4.5}, xl = a.X(tm / 60 * 0.74); function et(t, x, y, z, col, al){ D.T(ctx, t, x, y, {s:z, w:800, c:col, a:al, halo:hal.halo, hw:hal.hw}); }
      if (pr) et(X.pick(ctx, [sv.p, "solvant pur", "pur"], 13.5, 800, (a.X(tm / 60) - a.X(M.tB / 60)) * 0.8), xl, yA - 13, 13.5, CPu, "center"); if (ps && !fa) { var ws = D.tw(ctx, "solution", 13.5, 800), xs0 = a.X(M.tB / 60) + 16; et("solution", xs0, Math.min(a.B - 7, a.Y(M.Ts((a.ix(xs0 + ws)) * 60)) + 14), 13.5, CSo, "left"); }
      var xq = a.X(tm / 60) + (fa ? 24 : 16); function fl(x, y, col){ if (y - yA < 6) return; var h = Math.min(7, (y - yA) * 0.4); D.arrow(ctx, x, yA + 1, x, y, col, 2.2, h); D.arrow(ctx, x, y - 1, x, yA, col, 2.2, h); }
      if (fa){ fl(xq - 11, yG, GF); et(tb, xq + 9, ps ? (Math.max(yB, yA + 14) + yG) / 2 + 2 : (yA + yG) / 2, fr - 1, D.MUT, "left"); }
      if (ps && dT > 0.02){ fl(xq, yB, CR); et(ta, xq + 9, yB - yA > 15 ? (yA + yB) / 2 : fa ? yA - 9 : yB + 13, fr, CR, "left"); }
      if (pr) X.dot(ctx, a.X(t / 60), a.Y(Tp), CPu, 5.5); X.dot(ctx, a.X(t / 60), a.Y(Ts), nul ? CPu : CSo, 6.5);
      /* calculs */
      var LL, l1 = sx.i + " × " + dg(sv.Kf) + " × " + dg(b) + " = ", rK = [dg(dT) + " K", CR], bc = X.sg(b / (1 - xs), 3) + " mol/kg", pg = X.fx(xs * 100, 1) + " %"; if (nul) LL = [[["b = 0 : ΔT_{f} = 0 K", D.MUT]], {a:[[["ajoute du soluté pour abaisser le point de congélation", D.MUT]], [["ajoute du soluté pour abaisser T_{f}", D.MUT]]]}]; else if (!ps) LL = [[["ΔT_{f} = i·K_{f}·b", D.MUT]], {a:[[["i : particules par formule ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; b : molalité", D.MUT]]]}];
      else LL = [{a:[[["ΔT_{f} = i·K_{f}·b = " + l1], rK], [["ΔT_{f} = " + l1], rK]]}, st.mot2 ? {a:st.mot2.map(function(q){ return [[q, CSo]]; })} : un ? {a:[[["T_{f} = " + net(sv.Tf, 1) + " − " + dg(dT) + " = " + dg(Tfs) + " °C au premier cristal", CSo]], [["1^{er} cristal à " + dg(Tfs) + " °C", CSo]]]} : {a:[[[pg + " du solvant gelé : b vaut " + bc + ", la solution est à " + dg(Ts) + " °C", CSo]], [[pg + " du solvant gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b = " + bc, CSo]]]}];
      X.lines(ctx, LL, 24, gy + gh - 36, 22, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      var m1 = b * sx.M / 10, dE = sx.i * sv.Keb * b; ro.set(0, dg(dT) + " K"); ro.set(1, dg(Tfs) + " °C (pur : " + net(sv.Tf, 1) + " °C)"); ro.set(2, X.fx(m1, 2) + " g"); ro.set(3, nul ? "—" : X.fx(sx.M / sx.i, 1) + " g/mol (réelle : " + X.fx(sx.M, 1) + ")"); ro.set(4, X.fx(dE, 3) + " K"); ro.set(5, X.fx(sv.Teb + dE, 2) + " °C (pur : " + net(sv.Teb, 1) + " °C)");
      var wa = !nul && sx.i > 1 ? " Pour un électrolyte, l’écart à cette loi existe dès les faibles concentrations : les ions s’attirent, et l’i mesuré est un peu plus petit que " + sx.i + "." : "", wb = b > 1 ? " Au-delà d’environ 1 mol/kg, l’écart devient notable pour tous les solutés." : "";
      nt.set("Modèle simplifié : solution idéale, pas de surfusion, seul le solvant cristallise, et on s’arrête à 35 % de solvant gelé dans la solution." + (eau ? " En réalité, l’eau salée finit par se figer entièrement vers −21 °C (point eutectique)." : "") + (sx.i > 1 && !nul ? " Avec i = 1, on déduirait une masse molaire " + sx.i + " fois trop faible : il faut compter les ions." : "") + (eau ? "" : " b est limitée à " + net(sv.bm, 2) + " mol/kg : au-delà, le soluté cristalliserait avant le solvant.") + " Dans le tube : une entité dissoute dessinée pour 0,1 mol/kg de chaque." + wa + wb, wb ? "warn" : "ok");
    }
    accorde(); k.draw(render);
    var SEL = refroidir(SLV.eau, 1.86, -20);   /* essai au NaCl, gardé en gris pendant l’essai au glucose */
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.fant = null; st.mot2 = null;
      if (demo.on){ st.t += dt; if (st.t > 30.4) st.t = 0; var u = st.t, q = u < 14.4 ? 0 : 1, w = Math.max(0, u - (q ? 15.2 : 0.25)); if (st.cfg !== q){ st.cfg = q; st.F = true; sl.set("eau"); accorde(); so.set(q ? "glu" : "nacl"); bS.set(0.5); st.mem = {}; } tS.set(film(w)); st.g = X.u(w, 3.4, 4.5);
        st.mot = q ? (w < 2.1 ? ["Même molalité, mais du glucose : i = 1", "Et avec du glucose (i = 1) ?"] : w < 3.4 ? ["Le glucose abaissera-t-il autant T_{f} ?", "T_{f} baissera-t-elle autant ?"] : w < 8 ? ["Deux fois moins de particules : ΔT_{f} ÷ 2", "Moitié moins de particules : ΔT_{f} ÷ 2", "2 fois moins de particules"] : null) : null; st.fant = q ? {m:SEL, dT:1.86, n:"NaCl"} : null;
        st.mot2 = q && w < 8 ? ["NaCl : i = 2, ΔT_{f} = 1,86 K ; glucose : i = 1, la moitié", "NaCl : i = 2 ; glucose : i = 1, la moitié"] : null; }
      else if (st.play){ st.w += dt; st.g = X.u(st.w, 3.4, 4.5); tS.set(film(st.w)); if (tS.value >= 100) st.play = false; }
      render(); }).play();
  }
});
