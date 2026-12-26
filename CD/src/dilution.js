/* ---------- 2. Dilution d'un acide fort et d'un acide faible : fiole jaugée, loupe sur 100 molécules, pH-mètre ---------- */
var ACIDS = {
  hf:{n:"HF (pKa = 3,17)", f:"HF", pKa:3.17, A:"F⁻"},
  hcooh:{n:"Acide formique HCOOH (pKa = 3,75)", f:"HCOOH", pKa:3.75, A:"HCOO⁻"},
  benz:{n:"Acide benzoïque C₆H₅COOH (pKa = 4,20)", f:"C₆H₅COOH", pKa:4.20, A:"C₆H₅COO⁻"},
  ac:{n:"Acide acétique CH₃COOH (pKa = 4,76)", f:"CH₃COOH", pKa:4.76, A:"CH₃COO⁻"},
  nh4:{n:"Ion ammonium NH₄⁺ (pKa = 9,25)", f:"NH₄⁺", pKa:9.25, A:"NH₃"}
};
function solveH(Ka, c){   /* h = c·Ka/(Ka + h) + Kw/h, résolue par dichotomie sur log h */
  var lo = -14, hi = 1, i, m, h; for (i = 0; i < 90; i++){ m = (lo + hi) / 2; h = Math.pow(10, m); if (h - c * Ka / (Ka + h) - KW / h > 0) hi = m; else lo = m; } return Math.pow(10, (lo + hi) / 2); }
/* fiole jaugée : (x, yb) = milieu du fond, r = rayon du ballon, nl = col ; f = remplissage (1 = trait de jauge) */
function fiole(ctx, x, yb, r, nl, f, al, stop){ if (al <= 0.01) return; var dk = D.dk(ctx), nw = r * 0.42, cy = yb - r * 0.92, a0 = Math.asin(nw / 2 / r), top = cy - r * Math.cos(a0) - nl, yG = top + nl * 0.42, th = Math.asin(0.92);
  function path(){ ctx.beginPath(); ctx.moveTo(x - nw / 2, top); ctx.lineTo(x - nw / 2, cy - r * Math.cos(a0)); ctx.arc(x, cy, r, -Math.PI / 2 - a0, Math.PI - th, true); ctx.lineTo(x + r * Math.cos(th), yb); ctx.arc(x, cy, r, th, -Math.PI / 2 + a0, true); ctx.lineTo(x + nw / 2, top); }
  var yl, h = f / 0.92; if (h < 1){ var q = h; for (var i = 0; i < 14; i++){ var g = q * q * (3 - 2 * q) - h, dg = 6 * q * (1 - q) || 1e-3; q = D.clamp(q - g / dg, 0, 1); } yl = yb - q * r * 1.9; } else yl = D.lerp(cy - r * Math.cos(a0), yG, (f - 0.92) / 0.08);
  ctx.save(); ctx.globalAlpha = al; D.shadow(ctx, x, yb + 2, r * 0.8, 4, 0.2);
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(246,250,254,.85)"; ctx.fill(); ctx.clip(); if (f > 0.004){ ctx.fillStyle = D.lin(ctx, 0, yl, 0, yb, dk ? [[0, "rgba(110,160,220,.40)"], [1, "rgba(70,120,190,.50)"]] : [[0, "#d3e6f7"], [1, "#a9cdeb"]]); ctx.fillRect(x - r, yl, 2 * r, yb - yl + 2); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(x - r, yl - 0.5, 2 * r, 1.4); } ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = dk ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(x - r * 0.55, cy - r * 0.35, r * 0.1, r * 0.3, 0.6, 0, 6.2832); ctx.fill();
    if (stop){ ctx.fillStyle = D.lin(ctx, x - nw / 2, 0, x + nw / 2, 0, [[0, "#6c93c4"], [0.5, "#a9c4e6"], [1, "#5277a6"]]); D.rr(ctx, x - nw / 2 - 2, top - 9, nw + 4, 12, 3); ctx.fill(); } });
  D.line(ctx, [[x - nw / 2 - 2, yG], [x + nw / 2 + 2, yG]], D.RED, 1.8); D.raw(ctx, function(){ D.T(ctx, "100 mL", x, cy + r * 0.32, {s:Math.max(11, Math.min(13, r * 0.38)), w:800, c:dk ? "#eef4ff" : "#2c4a70"}); });
  ctx.restore(); return {top:top, yG:yG, yl:yl, nw:nw, cy:cy, r:r, a0:a0}; }
/* pipette jaugée de 10 mL : longue tige fine, renflement au milieu, poire grise ; pointe en (x, y1), longueur L (poire comprise), remplissage f */
function pipette(ctx, x, y1, L, f, yMin){ var dk = D.dk(ctx), yp = y1 - L, ys = yp + 20, yb0 = y1 - L * 0.56, yb1 = y1 - L * 0.30, bw = 5.6, s = 1.7;
  function path(){ ctx.beginPath(); ctx.moveTo(x - 0.9, y1); ctx.lineTo(x - s, y1 - 9); ctx.lineTo(x - s, yb1 + 4); ctx.quadraticCurveTo(x - bw, yb1, x - bw, yb1 - 5); ctx.lineTo(x - bw, yb0 + 5); ctx.quadraticCurveTo(x - bw, yb0, x - s, yb0 - 4); ctx.lineTo(x - s, ys - 2); ctx.lineTo(x + s, ys - 2); ctx.lineTo(x + s, yb0 - 4); ctx.quadraticCurveTo(x + bw, yb0, x + bw, yb0 + 5); ctx.lineTo(x + bw, yb1 - 5); ctx.quadraticCurveTo(x + bw, yb1, x + s, yb1 + 4); ctx.lineTo(x + s, y1 - 9); ctx.lineTo(x + 0.9, y1); ctx.closePath(); }
  D.raw(ctx, function(){ path(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); var yj = yb0 - 9; if (f > 0.01){ ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "#5d94d8" : "#7fb3e2"; var yl = D.lerp(y1, yj, f); ctx.fillRect(x - 8, yl, 16, y1 - yl + 1); ctx.restore(); path(); }
    ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.strokeStyle = "#c8372d"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 3.4, yj); ctx.lineTo(x + 3.4, yj); ctx.stroke();
    ctx.fillStyle = D.rad(ctx, x - 2.5, yp + 6, 1, 12, [[0, "#b9c2cd"], [0.5, "#7f8a98"], [1, "#4a5462"]]); ctx.beginPath(); ctx.moveTo(x - 2.4, ys + 1); ctx.quadraticCurveTo(x - 8, yp + 13, x - 6.6, yp + 6); ctx.quadraticCurveTo(x - 4, yp, x, yp); ctx.quadraticCurveTo(x + 4, yp, x + 6.6, yp + 6); ctx.quadraticCurveTo(x + 8, yp + 13, x + 2.4, ys + 1); ctx.closePath(); ctx.fill(); });
  if ((yb0 + yb1) / 2 > yMin) D.T(ctx, "10 mL", x + bw + 4, (yb0 + yb1) / 2, {s:11.5, w:800, a:"left", c:D.INK, halo:X.halo(ctx)}); }
/* 100 molécules suivies : 200 places d'ions réparties sur le disque (spirale), appariées par voisinage, puis écartées pour qu'aucune bille n'en touche une autre ; rayon de référence 62 */
function places(){ var P = [], Q = [], L = [], i, j, k, a, b, it, mv, R = 62 - 2.6; function d(i, j){ return Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); } function mvp(i, x, y){ P[i][0] += x; P[i][1] += y; }
  for (i = 0; i < 200; i++){ k = Math.sqrt((i + 0.5) / 200) * R; P.push([k * Math.cos(i * 2.399963), k * Math.sin(i * 2.399963)]); L.push(i); }
  while (L.length){ i = L.pop(); b = 0; for (k = 1; k < L.length; k++) if (d(i, L[k]) < d(i, L[b])) b = k; Q.push([i, L.splice(b, 1)[0]]); }
  for (it = 0; it < 30; it++){ mv = 0; for (a = 0; a < 100; a++) for (b = a + 1; b < 100; b++){ var p = Q[a][0], q = Q[a][1], r = Q[b][0], s = Q[b][1], c = d(p, q) * d(p, q) + d(r, s) * d(r, s) - 1e-9; if (d(p, r) * d(p, r) + d(q, s) * d(q, s) < c){ Q[a] = [p, r]; Q[b] = [q, s]; mv = 1; } else if (d(p, s) * d(p, s) + d(q, r) * d(q, r) < c){ Q[a] = [p, s]; Q[b] = [q, r]; mv = 1; } } if (!mv) break; }
  for (it = 0; it < 60; it++){ mv = 0; for (i = 0; i < 200; i++) for (j = i + 1; j < 200; j++){ var dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], h = Math.hypot(dx, dy), o = 6.9 - h; if (o > 0){ mv = Math.max(mv, o); mvp(i, -dx / h * o / 2, -dy / h * o / 2); mvp(j, dx / h * o / 2, dy / h * o / 2); } }
    Q.forEach(function(z){ var h0 = d(z[0], z[1]), o0 = h0 - 7.4, ux = (P[z[1]][0] - P[z[0]][0]) / h0, uy = (P[z[1]][1] - P[z[0]][1]) / h0; if (o0 > 0){ mvp(z[0], ux * o0 / 4, uy * o0 / 4); mvp(z[1], -ux * o0 / 4, -uy * o0 / 4); }
      for (i = 0; i < 200; i++){ if (i === z[0] || i === z[1]) continue; var ex = P[i][0] - (P[z[0]][0] + P[z[1]][0]) / 2, ey = P[i][1] - (P[z[0]][1] + P[z[1]][1]) / 2, g = Math.hypot(ex, ey), w = 6.7 - g; if (w > 0){ mv = Math.max(mv, w); mvp(i, ex / g * w * 0.6, ey / g * w * 0.6); mvp(z[0], -ex / g * w * 0.4, -ey / g * w * 0.4); mvp(z[1], -ex / g * w * 0.4, -ey / g * w * 0.4); } } });
    P.forEach(function(z){ var g = Math.hypot(z[0], z[1]); if (g > R){ z[0] *= R / g; z[1] *= R / g; } }); if (mv < 0.05) break; }
  return Q.map(function(z, n){ return n % 2 ? [P[z[0]], P[z[1]]] : [P[z[1]], P[z[0]]]; }).sort(function(u, v){ return Math.hypot(u[0][0], u[0][1]) - Math.hypot(v[0][0], v[0][1]); }); }
SFA.sim({
  id:"uc-L12-dilution-particules", ch:"L12", tag:"Acides et bases",
  titre:"Dilution et pH : acide fort et acide faible en particules",
  resume:"Un acide fort et un acide faible dilués côte à côte : combien de molécules sur 100 sont dissociées ? Regarde le pH et le degré α changer.",
  but:"Deux fioles, même concentration : HCl, acide fort, et un acide faible. À chaque dilution, on prélève 10 mL et on complète à 100 mL avec de l’eau. La loupe suit toujours 100 molécules d’acide apportées : grises, elles sont intactes (HA) ; rouge + bleu, elles ont donné H₃O⁺ + A⁻. Le pH affiché est exact (autoprotolyse comprise). Tu peux aussi glisser le point du graphe.",
  aRetenir:"Acide fort : pH = −log c (la dissociation est totale) ; diluer 10 fois augmente le pH de 1. Acide faible : pH ≈ ½(pK<sub>a</sub> − log c) si α reste petit ; diluer 10 fois augmente le pH d'environ 0,5 seulement, et le degré de dissociation α augmente (loi de dilution d'Ostwald). Aux concentrations très faibles (≲ 10<sup>−6</sup> mol/L), l'autoprotolyse de l'eau impose pH → 7.",
  piege:"Un acide faible plus dilué est plus dissocié (α augmente), et pourtant son pH monte : il y a plus d’ions par molécule apportée, mais moins d’ions H₃O⁺ par litre. Et un acide fort à 10<sup>−8</sup> mol/L n'a pas un pH de 8 : l'eau fournit déjà des ions H₃O⁺, le pH reste inférieur à 7 (≈ 6,98).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var ac = k.select("Acide faible", Object.keys(ACIDS).map(function(q){ return [q, ACIDS[q].n]; }), "ac", stop);
    var lc = k.slider("log₁₀ de la concentration initiale", -6, 0, 0.1, -1, "", stop);
    var df = k.slider("Dilution : facteur 10<sup>x</sup>", 0, 4, 0.1, 0, "", stop);
    var bd = k.button("Diluer 10 fois", function(){ var a = st.an; stop(); if (a) df.set(st.to); if (df.value > 3.0001) return; dilue(); }, true);
    k.button("Remettre à zéro", function(){ stop(); df.set(0); }, false);
    var demo = D.demo(k, function(){ st.t = 0; st.an = null; });
    var ro = k.readouts(["Concentration c", "pH de l’acide faible", "[H₃O⁺] (acide faible)", "Degré de dissociation α", "pH de HCl", "Formule ½(pK<sub>a</sub> − log c)"]);
    var nt = k.note("", "ok");
    var st = {t:0, T:0, msg:null, an:null, from:0, to:0, drag:false, last:null, dt:0, ev:{}}, G = {}, tick = X.clock(), DA = 3.0;
    function stop(){ demo.stop(); st.msg = null; st.an = null; st.last = null; }
    function dilue(){ st.from = df.value; st.to = Math.round((df.value + 1) * 10) / 10; st.an = 0; st.last = null; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; } if (st.drag && type !== "up"){ df.set(Math.round(D.clamp(G.ax.ix(p.x) + lc.value, 0, 4) * 10) / 10); render(); } if (type === "up") st.drag = false; });
    /* places dans la loupe et ordre de dissociation */
    var SP = places(), ORD = []; (function(){ for (var i = 0; i < 100; i++) ORD.push((i * 37 + 13) % 100); })();
    function sol(Ka, cc){ var h = solveH(Ka, cc); return {h:h, ph:-Math.log10(h), al:Ka / (Ka + h)}; }
    function pct(a){ var v = a * 100; return v >= 100 ? "100 %" : v >= 99.5 ? "≈ 100 %" : X.sg(v, 2) + " %"; }
    var TD = 24.8;
    function drive(t){ if (ac.value !== "ac") ac.set("ac"); if (lc.value !== -1) lc.set(-1); var S0 = [2.6, 10.8, 15.6], i, n = -1; for (i = 0; i < 3; i++) if (t >= S0[i]) n = i;
      if (n < 0){ df.set(0); st.an = null; st.last = null; st.msg = "On dilue 10 fois : que devient le pH ?"; return; }
      var u = (t - S0[n]) / DA; st.from = n; st.to = n + 1; if (u < 1){ st.an = u; st.last = null; st.msg = n ? "On dilue encore 10 fois" : "10 mL prélevés, complétés à 100 mL"; } else { st.an = null; df.set(n + 1); st.last = [n, n + 1]; st.msg = n === 2 ? "Plus on dilue, plus l’acide faible se dissocie" : null; } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), a = ACIDS[ac.value], c0 = Math.pow(10, lc.value), an = st.an, i;
      /* pendant une dilution : volume dans la nouvelle fiole de 10 à 100 mL */
      var fil = an == null ? 1 : D.ease(X.u(an, 0.52, 0.85)), dv = an == null ? df.value : st.from + (st.to - st.from) * Math.log10(1 + 9 * fil), cc = c0 / Math.pow(10, dv);
      var Ka = Math.pow(10, -a.pKa), w = sol(Ka, cc), f = sol(1e6, cc), w0 = sol(Ka, c0 / Math.pow(10, st.from)), f0 = sol(1e6, c0 / Math.pow(10, st.from)); f.al = 1;
      var CS = dk ? "#c9a0f2" : "#7b3fa8", CWk = dk ? "#4fd0a0" : "#0f7a5c", CH = dk ? "#ff8a7e" : "#c8372d", CE = dk ? "#7fb2ff" : "#1a5fa8";   /* violet = acide fort, vert = acide faible ; rouge, bleu et gris sont réservés aux espèces */
      c.clear(); D.bg(ctx, W, H, 24);
      function dph(x, y){ var d = X.rd(+x.ph.toFixed(2) - +y.ph.toFixed(2), 6); return (d >= 0 ? "+" : "") + X.fx(d, 2); }
      var msg = st.msg || (an != null ? "10 mL prélevés, complétés à 100 mL" : st.last ? "Par dilution : pH " + dph(f, f0) + " (acide fort), " + dph(w, w0) + " (faible)" : dv > 0.01 ? "Même dilution, deux acides" : "Même concentration, deux pH différents");
      var fac = Math.pow(10, dv), ent = function(v){ return Math.abs(v - Math.round(v)) < 0.001; }, fTx = function(q){ return ent(Math.log10(q)) ? X.th(Math.round(q)) : X.th(+q.toPrecision(2)); }, step = an != null ? st.to : st.last ? st.last[1] : null;
      var y = X.head(ctx, W, [["c = " + X.sg(cc, 2) + " mol/L"]], [msg, msg.replace("Par dilution : pH ", "Par dilution : ")], step != null ? (ent(step) ? {t:"dilution n° " + Math.round(step), c:D.ORANGE} : null) : dv > 0.01 ? {t:"dilué " + fTx(fac) + " fois", c:D.ORANGE} : null, {sw:800, sc:D.INK, ss:mob ? 14 : 16});
      /* ce que suit la loupe : toujours 100 molécules d'acide, dans un volume de plus en plus grand */
      var cap2 = an != null && fil > 0 && fil < 1 ? "dans un volume qui augmente" : (function(q){ return q < 1.02 ? "dans le volume de départ" : "dans un volume " + fTx(q) + " fois plus grand"; })(an != null && fil <= 0 ? Math.pow(10, st.from) : an != null ? Math.pow(10, st.to) : fac);
      /* ---- deux rangées : acide fort, acide faible ---- */
      var rh = 178; [[f, f0, "HCl", "acide fort", CS, "Cl⁻"], [w, w0, a.f, "acide faible", CWk, a.A]].forEach(function(q, row){
        var ry = y + row * (rh + 7), s = q[0], col = q[4]; D.card(ctx, 10, ry, W - 20, rh, {fill:"rgba(255,255,255,.92)"});
        var ox = Math.max(0, (W - 472) / 2) * 0.8, r = mob ? 26 : 30, nl = 38, fx = (mob ? 45 : 64) + ox, yb = ry + rh - 13, Lp = 98; X.bench(ctx, Math.max(18, fx - r * 1.1), fx + r * 1.1, yb + 1);
        ctx.save(); D.rr(ctx, 11, ry + 1, W - 22, rh - 2, 11); ctx.clip();
        if (an == null) fiole(ctx, fx, yb, r, nl, 1, 1, false);
        else { var out = D.ease(X.u(an, 0.24, 0.42)), inn = D.ease(X.u(an, 0.34, 0.45)), g1 = out < 1 ? fiole(ctx, fx - out * 110, yb, r, nl, an > 0.14 ? 0.9 : 1, 1 - out, false) : null, topF = yb - r * 0.92 - r * Math.cos(Math.asin(0.21)) - nl;
          var tip = an < 0.1 ? D.lerp(topF - 6, yb - r * 0.9, D.ease(X.u(an, 0, 0.1))) : an < 0.24 ? D.lerp(yb - r * 0.9, topF - 4, D.ease(X.u(an, 0.16, 0.24))) : an < 0.5 ? D.lerp(topF - 4, topF + nl * 0.72, D.ease(X.u(an, 0.40, 0.45))) : D.lerp(topF + nl * 0.72, topF - 110, D.ease(X.u(an, 0.5, 0.57))), pf = an < 0.16 ? X.u(an, 0.09, 0.15) : 1 - X.u(an, 0.45, 0.51);
          if (inn > 0) var fo = fiole(ctx, fx, yb, r, nl, 0.1 * X.u(an, 0.45, 0.51) + 0.9 * fil, inn, an > 0.88);
          if (an < 0.57) pipette(ctx, fx, tip, Lp, pf, ry + 13);
          /* jet d'eau distillée */
          if (an > 0.5 && an < 0.88){ var jx = D.lerp(-60, 0, D.ease(X.u(an, 0.5, 0.54))) - (an > 0.85 ? 60 * X.u(an, 0.85, 0.88) : 0); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#a8b8cc" : "#7d8ea4"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(fx - 70 + jx, topF - 14); ctx.lineTo(fx - 14 + jx, topF - 14); ctx.quadraticCurveTo(fx - 4 + jx, topF - 14, fx - 3 + jx, topF - 6); ctx.stroke(); if (fil > 0 && fil < 1){ ctx.strokeStyle = dk ? "rgba(150,195,245,.85)" : "rgba(100,165,225,.9)"; ctx.lineWidth = 2.2; ctx.beginPath(); /* le filet longe la paroi gauche du col puis du ballon, à côté de l'inscription */ var xj = fx - fo.nw / 2 + 2.4, rj = r - 2.6, yc = fo.cy - Math.sqrt(rj * rj - (fx - xj) * (fx - xj)); ctx.moveTo(fx - 3, topF - 5); ctx.lineTo(xj, topF + 6); if (fo.yl < yc + 2) ctx.lineTo(xj, fo.yl); else { ctx.lineTo(xj, yc); ctx.arc(fx, fo.cy, rj, -Math.PI / 2 - Math.asin((fx - xj) / rj), Math.PI - Math.asin(D.clamp((fo.yl - fo.cy) / rj, -0.97, 0.88)), true); } ctx.stroke(); } }); if (fil > 0 && fil < 1) D.T(ctx, "eau", fx + 15, topF - 8, {s:13, w:800, c:CE, a:"left"}); } }
        ctx.restore();
        /* loupe : 100 molécules apportées */
        var lr = mob ? Math.min(57, (W - 234) / 2) : 64, lx = (mob ? 94 + lr : 196) + ox, ly = ry + 8 + lr, nd = s.al * 100, zz = lr / 62;
        X.lens(ctx, lx, ly, lr, function(){ for (i = 0; i < 100; i++){ var e = nd > 99.9 || ORD[i] < Math.round(nd) ? 1 : 0, A = SP[i][0], B = SP[i][1], wx = Math.sin(st.T * 1.2 + i * 1.7) * 0.35, wy = Math.cos(st.T + i * 2.3) * 0.35, id = row * 100 + i; st.ev[id] = an != null || st.dt > 0 ? D.clamp((st.ev[id] == null ? e : st.ev[id]) + (e ? 1 : -1) * st.dt / 0.5, 0, 1) : e; e = D.ease(st.ev[id]);
          var mx = (A[0] + B[0]) / 2, my2 = (A[1] + B[1]) / 2, P = function(q){ return [lx + (D.lerp(mx, q[0], e) + wx) * zz, ly + (D.lerp(my2, q[1], e) + wy) * zz]; }, a0 = i * 1.3;
          if (e < 0.4){ var px = lx + (mx + wx) * zz, py = ly + (my2 + wy) * zz; boule(ctx, px, py, 3 * zz, "#9aa6b5"); boule(ctx, px + Math.cos(a0) * 2.4 * zz, py + Math.sin(a0) * 2.4 * zz, 1.4 * zz, "#eef1f5"); }
          else { var p1 = P(A), p2 = P(B); boule(ctx, p1[0], p1[1], 2.45 * zz, "#2f6fc4"); boule(ctx, p2[0], p2[1], 2.45 * zz, "#d63a2f"); } } }, null);
        var cxT = mob ? (fx + r + 14 + W - 22) / 2 : 222 + ox; ["100 molécules d'acide suivies,", cap2].forEach(function(l, q2){ D.T(ctx, l, cxT, ry + (mob ? 148 : 8 + 2 * lr + 14) + q2 * 16, {s:13, w:700, c:q2 ? D.INK : D.MUT}); });
        /* colonne de droite : nom, pH-mètre, α */
        var x0 = lx + lr + (mob ? 10 : 18), mw = W - 10 - (mob ? 10 : 20) - x0, nm = mob ? q[2] : q[2] + ", " + q[3], ns = 15; while (ns > 11 && D.tw(ctx, nm, ns, 800) > mw) ns -= 0.5;
        D.T(ctx, nm, x0, ry + 17, {s:ns, w:800, c:col, a:"left"}); if (mob) D.T(ctx, q[3], x0, ry + 33, {s:13, w:700, c:D.MUT, a:"left"});
        var my = ry + (mob ? 42 : 29), mww = Math.min(mw, 150); X.meter(ctx, x0, my, mww, 58, X.fx(s.ph, 2), st.T, mob && st.last ? "pH" : null);
        var aw = D.T(ctx, "α = " + pct(s.al), x0, my + (mob ? 72 : 75), {s:X.fit2(ctx, "α = " + pct(s.al), mob ? mw - 4 : 118, mob ? 17 : 20), w:800, c:col, a:"left"}); if (!mob && x0 + aw + 8 + D.tw(ctx, "dissocié", 13, 700) < W - 18) D.T(ctx, "dissocié", x0 + aw + 8, my + 77, {s:13, w:700, c:D.MUT, a:"left"});
        var LG = row ? [["#9aa6b5", "HA"], ["#2f6fc4", "A⁻"], ["#d63a2f", "H₃O⁺"]] : [["#2f6fc4", "Cl⁻"], ["#d63a2f", "H₃O⁺"]], xl = x0 + 5, zl = mob ? 12 : 14; if (row && a.A === "NH₃"){ LG[0][1] = "NH₄⁺"; LG[1][1] = "NH₃"; if (mob) LG.pop(); }
        LG.forEach(function(g2, j){ boule(ctx, xl, my + (mob ? 91 : 98), 5, g2[0]); if (g2[1] === "HA" || g2[1] === "NH₄⁺") boule(ctx, xl + 4, my + (mob ? 88 : 95), 2.3, "#eef1f5"); xl += 9 + D.T(ctx, g2[1], xl + 9, my + (mob ? 91 : 98), {s:zl, w:700, a:"left"}) + (mob ? 9 : 15); });
        if (st.last) D.raw(ctx, function(){ var tx = dph(s, q[1]), tw = D.tw(ctx, tx, 14, 800) + 12; D.rr(ctx, x0 + mww - tw - 8, my + 4, tw, 19, 9.5); ctx.fillStyle = row ? "#0f7a5c" : "#7b3fa8"; ctx.fill(); D.T(ctx, tx, x0 + mww - 8 - tw / 2, my + 14, {s:14, w:800, c:"#ffffff"}); }); });
      /* ---- courbe pH = f(c) ---- */
      var gy = y + 2 * (rh + 7) + 1, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var g = X.plot(ctx, {L:44, R:W - 40, T:gy + 30, B:gy + gh - 35, x0:0, x1:10, y0:0, y1:8, xt:[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return [v, v % 2 ? null : v ? "10" + X.sup(-v) : "1"]; }), yt:[0, 2, 4, 6, 8].map(function(v){ return [v, String(v)]; }), yl:"pH", ylx:22, xl:"c (mol/L)"}); G.ax = g; G.plot = [g.L, g.T, g.R, g.B];
      D.line(ctx, [[g.L, g.Y(7)], [g.R, g.Y(7)]], dk ? "rgba(200,210,230,.5)" : "rgba(19,35,58,.4)", 1.2, [4, 4]); D.T(ctx, "eau pure : pH 7", g.L + 6, g.Y(7) - 9, {s:12, w:700, c:D.MUT, a:"left", halo:X.halo(ctx)});
      var p0 = -lc.value, p1 = p0 + dv, FF = function(v){ return -Math.log10(solveH(1e6, Math.pow(10, -v))); }, FW = function(v){ return -Math.log10(solveH(Ka, Math.pow(10, -v))); };
      if (!st.cv || st.cv.k !== ac.value + W){ st.cv = {k:ac.value + W, a:X.pts(g, FF, 0, 10, 70), b:X.pts(g, FW, 0, 10, 70), d:X.pts(g, function(v){ return Math.min(8, 0.5 * (a.pKa + v)); }, 0, Math.min(10, 16 - a.pKa), 2)}; }
      X.clipFn(ctx, g, function(){ if (!demo.on) D.line(ctx, st.cv.d, D.ORANGE, 1.6, [2, 4]); D.line(ctx, st.cv.a, D.rgba(CS, 0.38), 2); D.line(ctx, st.cv.b, D.rgba(CWk, 0.38), 2); if (p1 - p0 > 0.01){ D.line(ctx, X.pts(g, FF, p0, p1, 24), CS, 3.6); D.line(ctx, X.pts(g, FW, p0, p1, 24), CWk, 3.6); } });
      [[CS, "HCl", 0], [CWk, a.f, 0], [D.ORANGE, "½(pK_a − log c)", 1]].slice(0, demo.on ? 2 : 3).forEach(function(q, j){ var lx2 = g.X(mob ? 5.6 : 6.6), yy = g.Y(4.6) + j * 16; D.line(ctx, [[lx2, yy], [lx2 + 20, yy]], q[0], q[2] ? 1.8 : 3, q[2] ? [2, 4] : null); D.T(ctx, q[1], lx2 + 27, yy, {s:13, w:800, c:q[0], a:"left", halo:X.halo(ctx)}); });
      X.dot(ctx, g.X(p1), g.Y(f.ph), CS); X.dot(ctx, g.X(p1), g.Y(w.ph), CWk);
      /* ---- lectures ---- */
      var ap = 0.5 * (a.pKa - Math.log10(cc)), okA = w.al < 0.05 && cc > 1e-6 && w.ph < 6.5;
      ro.set(0, X.htm(X.sg(cc, 2)) + " mol/L"); ro.set(1, X.fx(w.ph, 2)); ro.set(2, X.htm(X.sci(w.h, 2)) + " mol/L"); ro.set(3, X.htm(pct(w.al))); ro.set(4, X.fx(f.ph, 2)); ro.set(5, X.fx(ap, 2));
      var ms = "Acide fort : pH = −log c tant que l’autoprotolyse de l’eau est négligeable. Acide faible : la formule ½(pK<sub>a</sub> − log c) donne " + X.fx(ap, 2) + ", " + (okA ? "elle est valable ici (α &lt; 5 %)" : "elle n’est plus valable ici (" + (w.al >= 0.05 ? "α ≥ 5 %" : "l’eau n’est plus négligeable") + ")") + " ; le pH exact vaut " + X.fx(w.ph, 2) + ".", w2 = [];
      if (cc < 1e-6) w2.push("c &lt; 10<sup>−6</sup> mol/L : les ions H₃O⁺ de l’eau ne sont plus négligeables, le pH tend vers 7."); if (cc > 0.5) w2.push("Au-dessus de 0,5 mol/L environ, les activités s’écartent des concentrations : pH réel un peu différent.");
      /* « 10 mL complétés à 100 mL » = exactement 10 fois : le bouton s'arrête quand la borne (10 000 fois) est à moins d'un facteur 10 */
      var fin = !demo.on && (an == null ? df.value : st.to) > 3.0001; if (bd.disabled !== fin){ bd.disabled = fin; bd.style.opacity = fin ? "0.45" : ""; bd.style.cursor = fin ? "default" : ""; bd.title = fin ? "La simulation va jusqu’à 10 000 fois : une dilution de plus dépasserait cette limite." : ""; }
      nt.set(ms + (w2.length ? "<br>" + w2.join(" ") : ""), w2.length || !okA ? "warn" : "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); } else if (st.an != null){ st.an += dt / DA; if (st.an >= 1){ df.set(st.to); st.last = Math.abs(st.to - st.from - 1) < 0.01 ? [st.from, st.to] : null; st.an = null; S.fillRange(df.el); } } render(); }).play();
  }
});
