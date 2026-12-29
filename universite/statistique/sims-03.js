/* Biostatistique BA1 · chapitre 3 : Bayes et tests diagnostiques */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st, Phi = ST.Phi;
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function vpp(pr, se, sp){ var tp = pr * se, fp = (1 - pr) * (1 - sp); return tp + fp > 0 ? tp / (tp + fp) : 0; }
function vpn(pr, se, sp){ var tn = (1 - pr) * sp, fn = pr * (1 - se); return tn + fn > 0 ? tn / (tn + fn) : 0; }
var CVP = P.green, CFP = P.red, CFN = P.amber, CVN = "#8fc6ad";

/* 1 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c03-tableau", ch: "c03", tag: "Fréquences naturelles",
  titre: "Le tableau 2×2 sur 10 000 personnes",
  resume: "Prévalence, sensibilité, spécificité : une mosaïque de 10 000 personnes, un tableau et les valeurs prédictives.",
  but: "Chaque surface est un effectif. Glisse la frontière malades / sains (prévalence) et les deux poignées de sensibilité et de spécificité : vrais et faux positifs apparaissent, puis la VPP et la VPN.",
  aRetenir: "Se = VP/(VP+FN) et Sp = VN/(VN+FP) ne dépendent pas de la prévalence ; VPP = VP/(VP+FP) et VPN = VN/(VN+FN) en dépendent. Raisonne en effectifs : « sur 10 000 personnes… ».",
  piege: "« Test positif » ne veut pas dire « malade à 99 % » : si la maladie est rare, la majorité des positifs peuvent être de faux positifs.",
  build: function(k, S){
    var c = ST.canvas(k, 490, 1.12, 540);
    var pr = k.slider("Prévalence", 0.1, 50, 0.1, 1, "%"), se = k.slider("Sensibilité", 50, 100, 1, 90, "%"), sp = k.slider("Spécificité", 50, 100, 1, 95, "%");
    var ro = k.readouts(["VPP", "VPN", "Faux positifs / vrais positifs", "Positifs au total"]);
    var nt = k.note("", "");
    var lay = {};
    ST.drag(c, function(){ if (!lay.w) return []; var p = pr.value / 100, wm = p * lay.w;
      return [{id: "pr", x: lay.x0 + wm, y: lay.y0 - 4, r: 16}, {id: "se", x: lay.x0 + Math.max(7, wm / 2), y: lay.y0 + se.value / 100 * lay.h, r: 16}, {id: "sp", x: lay.x0 + wm + (lay.w - wm) / 2, y: lay.y0 + (1 - sp.value / 100) * lay.h, r: 16}]; },
      function(id, q){
        if (id === "pr") pr.set(ST.clamp(Math.round((q.x - lay.x0) / lay.w * 1000) / 10, 0.1, 50));
        else if (id === "se") se.set(ST.clamp(Math.round((q.y - lay.y0) / lay.h * 100), 50, 100));
        else sp.set(ST.clamp(Math.round((1 - (q.y - lay.y0) / lay.h) * 100), 50, 100)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var N = 10000, p = pr.value / 100, s1 = se.value / 100, s2 = sp.value / 100, ctx = c.ctx, W = c.W;
      var M = N * p, Sn = N - M, VP = M * s1, FN = M - VP, VN = Sn * s2, FP = Sn - VN;
      var x0 = 14, w = W - 28, y0 = 34, h = Math.round(c.H * 0.30); lay.x0 = x0; lay.w = w; lay.y0 = y0; lay.h = h;
      var wm = p * w;
      function blk(x, y, ww, hh, col, lab){ ctx.fillStyle = col; ctx.fillRect(x, y, ww, hh); if (lab && ww > 54 && hh > 18) S.draw.text(c, lab, x + ww / 2, y + hh / 2, {size: 12, color: P.ink}); }
      blk(x0, y0, wm, h * s1, CVP, ""); blk(x0, y0 + h * s1, wm, h * (1 - s1), CFN, "");
      blk(x0 + wm, y0, w - wm, h * (1 - s2), CFP, "faux positifs " + F(Math.round(FP), 0)); blk(x0 + wm, y0 + h * (1 - s2), w - wm, h * s2, S.draw.tint(CVN, .55), "vrais négatifs " + F(Math.round(VN), 0));
      ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, w, h); S.draw.line(c, x0 + wm, y0, x0 + wm, y0 + h, P.ink, 1.6);
      S.draw.text(c, "Malades " + pct(p, 1), x0, y0 - 14, {size: 12, align: "left", color: P.red});
      S.draw.text(c, "Sains " + pct(1 - p, 1), x0 + w, y0 - 14, {size: 12, align: "right", color: P.mat});
      S.draw.text(c, "test positif (haut)", x0 + w - 4, y0 + h + 12, {size: 10.5, align: "right", color: "#6b7685", weight: 600});
      S.draw.dot(c, x0 + wm, y0 - 4, 8, P.ink); S.draw.dot(c, x0 + Math.max(7, wm / 2), y0 + s1 * h, 8, P.green); S.draw.dot(c, x0 + wm + (w - wm) / 2, y0 + (1 - s2) * h, 8, P.red);
      ST.hint(c, "glisse les poignées", W / 2, y0 + h + 12, P.mat);
      /* tableau */
      var ty = y0 + h + 34, cw = Math.min(124, (W - 100) / 3), rh = 36, tx = 78;
      ctx.save(); ctx.font = "800 11px Mulish, system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#6b7685";
      ["MALADES", "SAINS", "TOTAL"].forEach(function(t, j){ ctx.fillText(t, tx + cw * (j + .5), ty); });
      ctx.fillStyle = P.ink; ctx.font = "800 12.5px Mulish, system-ui"; ctx.textAlign = "right";
      ctx.fillText("Test +", tx - 8, ty + rh); ctx.fillText("Test −", tx - 8, ty + rh * 2); ctx.fillText("Total", tx - 8, ty + rh * 3);
      var cells = [[VP, S.draw.tint(CVP, .4), 0, 1, "VP"], [FP, S.draw.tint(CFP, .4), 1, 1, "FP"], [FN, S.draw.tint(CFN, .4), 0, 2, "FN"], [VN, S.draw.tint(CVN, .5), 1, 2, "VN"], [M, "#e7ebf2", 0, 3], [Sn, "#e7ebf2", 1, 3], [VP + FP, "#e7ebf2", 2, 1], [FN + VN, "#e7ebf2", 2, 2], [N, "#e7ebf2", 2, 3]];
      cells.forEach(function(q){ ctx.fillStyle = q[1]; S.draw.rrect(c, tx + cw * q[2] + 2, ty + rh * q[3] - rh / 2 + 2, cw - 4, rh - 4, 6); ctx.fill();
        ctx.fillStyle = P.ink; ctx.font = "800 14px Mulish, system-ui"; ctx.textAlign = "center"; ctx.fillText(F(Math.round(q[0]), 0), tx + cw * (q[2] + 0.5), ty + rh * q[3] + 1);
        if (q[4]){ ctx.font = "800 9.5px Mulish, system-ui"; ctx.textAlign = "left"; ctx.fillStyle = "#4a5a6e"; ctx.fillText(q[4], tx + cw * q[2] + 8, ty + rh * q[3] - 9); } });
      ctx.restore();
      /* barres VPP et VPN */
      var by = ty + rh * 3 + 50, bw = W - 28, pos = VP + FP, neg = VN + FN, fv = pos > 0 ? VP / pos : 0, fn = neg > 0 ? VN / neg : 0;
      S.draw.text(c, "Parmi les " + F(Math.round(pos), 0) + " positifs : vrais (vert) et faux (rouge)", x0, by - 14, {size: 12, align: "left"});
      ctx.fillStyle = S.draw.tint(CVP, .9); ctx.fillRect(x0, by, bw * fv, 26); ctx.fillStyle = S.draw.tint(CFP, .85); ctx.fillRect(x0 + bw * fv, by, bw * (1 - fv), 26);
      S.draw.text(c, "VPP = " + pct(fv, 1), x0 + Math.max(50, bw * fv / 2), by + 13, {size: 13, color: "#fff"});
      var by2 = by + 52;
      S.draw.text(c, "Parmi les " + F(Math.round(neg), 0) + " négatifs : vrais (vert clair) et faux (orange)", x0, by2 - 14, {size: 12, align: "left"});
      ctx.fillStyle = S.draw.tint(CVN, .9); ctx.fillRect(x0, by2, bw * fn, 26); ctx.fillStyle = S.draw.tint(CFN, .85); ctx.fillRect(x0 + bw * fn, by2, bw * (1 - fn), 26);
      S.draw.text(c, "VPN = " + pct(fn, 2), x0 + Math.max(50, bw * fn / 2), by2 + 13, {size: 13, color: P.ink});
      var pp = vpp(p, s1, s2), pn = vpn(p, s1, s2);
      ro.set(0, pct(pp)); ro.set(1, pct(pn, 2)); ro.set(2, VP > 0 ? F(FP / VP, 1) + " pour 1" : "—"); ro.set(3, F(Math.round(pos), 0));
      nt.set(pp < 0.5 ? "Avec cette prévalence, plus de la moitié des tests positifs sont de faux positifs : la VPP (" + pct(pp) + ") est inférieure à 50 %. Les effectifs sont arrondis à l'unité." : "Les vrais positifs dominent parmi les positifs (VPP " + pct(pp) + "). Les effectifs sont arrondis à l'unité.", pp < 0.5 ? "warn" : "ok");
    });
  }
});

/* 2 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c03-prevalence", ch: "c03", tag: "Dépistage",
  titre: "La valeur prédictive dépend de la prévalence",
  resume: "Un même test, deux populations : la VPP s'effondre quand la maladie devient rare.",
  but: "Fixe sensibilité et spécificité. Fais glisser les points le long des courbes (ou le curseur) : suis VPP et VPN. L'échelle logarithmique éclaire les maladies rares.",
  aRetenir: "Se et Sp sont des propriétés du test ; VPP et VPN sont des propriétés du test dans une population. VPP augmente avec la prévalence, VPN diminue.",
  piege: "Même un test à 99 % de sensibilité et de spécificité a une VPP faible pour une maladie à 1 pour 10 000.",
  build: function(k, S){
    var c = ST.canvas(k, 320, .75, 420);
    var se = k.slider("Sensibilité", 50, 100, 0.5, 95, "%"), sp = k.slider("Spécificité", 50, 100, 0.5, 95, "%");
    var pr = k.slider("Prévalence", 0.1, 100, 0.1, 5, "%");
    var lg = k.toggle("Échelle logarithmique de la prévalence", false);
    var ro = k.readouts(["VPP", "VPN", "RV+", "RV−"]);
    var nt = k.note("", "");
    var lay = {};
    function X(p){ return lg.value ? lay.L + (Math.log10(Math.max(p, 0.001)) + 3) / 3 * (lay.R - lay.L) : lay.L + p * (lay.R - lay.L); }
    function pOf(px){ var u = ST.clamp((px - lay.L) / (lay.R - lay.L), 0, 1); return lg.value ? Math.pow(10, u * 3 - 3) : u; }
    function Y(v){ return lay.B - v * (lay.B - lay.T); }
    ST.drag(c, function(){ if (!lay.L) return []; var s1 = se.value / 100, s2 = sp.value / 100, p = pr.value / 100; return [{id: 1, x: X(p), y: Y(vpp(p, s1, s2)), r: 16}, {id: 2, x: X(p), y: Y(vpn(p, s1, s2)), r: 16}]; },
      function(id, q){ pr.set(ST.clamp(Math.round(pOf(q.x) * 1000) / 10, 0.1, 100)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var s1 = se.value / 100, s2 = sp.value / 100, p = pr.value / 100, ctx = c.ctx;
      lay.L = 50; lay.R = c.W - 16; lay.T = 36; lay.B = c.H - 42;
      ctx.save(); ctx.font = "600 11.5px Mulish, system-ui"; ctx.fillStyle = "#6b7685"; ctx.strokeStyle = P.grid; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var g = 0; g <= 1.001; g += 0.25){ ctx.beginPath(); ctx.moveTo(lay.L, Math.round(Y(g)) + .5); ctx.lineTo(lay.R, Math.round(Y(g)) + .5); ctx.stroke(); ctx.fillText(F(g * 100, 0) + " %", lay.L - 7, Y(g)); }
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      var ticks = lg.value ? [0.001, 0.01, 0.1, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1];
      ticks.forEach(function(t){ ctx.beginPath(); ctx.moveTo(Math.round(X(t)) + .5, lay.T); ctx.lineTo(Math.round(X(t)) + .5, lay.B); ctx.stroke(); ctx.fillText(F(t * 100, 1) + " %", X(t), lay.B + 6); });
      ctx.restore();
      S.draw.text(c, "prévalence" + (lg.value ? " (échelle log)" : ""), lay.R, c.H - 10, {size: 12, align: "right", color: "#3d4b5f"});
      S.draw.text(c, "valeur prédictive", lay.L - 36, lay.T - 24, {size: 12, align: "left", color: "#3d4b5f"});
      function curve(f, col){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineJoin = "round"; ctx.beginPath(); for (var i = 0; i <= 240; i++){ var u = i / 240, pp = lg.value ? Math.pow(10, u * 3 - 3) : u; if (pp <= 0) pp = 1e-6; var xx = lay.L + u * (lay.R - lay.L), yy = Y(f(pp, s1, s2)); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
      curve(vpn, P.mat); curve(vpp, P.red);
      S.draw.line(c, X(p), lay.B, X(p), lay.T, P.grey, 1.2, [4, 4]);
      S.draw.dot(c, X(p), Y(vpp(p, s1, s2)), 7, P.red); S.draw.dot(c, X(p), Y(vpn(p, s1, s2)), 7, P.mat);
      var right = X(p) > c.W * 0.62;
      S.draw.label(c, "VPP " + pct(vpp(p, s1, s2), 0), X(p) + (right ? -12 : 12), Y(vpp(p, s1, s2)) + (vpp(p, s1, s2) > 0.5 ? -18 : 2), {color: P.red, align: right ? "right" : "left", size: 12});
      S.draw.label(c, "VPN " + pct(vpn(p, s1, s2), 1), X(p) + (right ? -12 : 12), Y(vpn(p, s1, s2)) + (vpn(p, s1, s2) > 0.5 ? 18 : -2), {color: P.mat, align: right ? "right" : "left", size: 12});
      ST.hint(c, "glisse les points", (lay.L + lay.R) / 2, lay.B - 14, P.mat);
      ro.set(0, pct(vpp(p, s1, s2))); ro.set(1, pct(vpn(p, s1, s2), 2));
      ro.set(2, s2 < 1 ? F(s1 / (1 - s2), 1) : "∞"); ro.set(3, s2 > 0 ? F((1 - s1) / s2, 3) : "—");
      nt.set("Prévalence " + pct(p, 1) + " : sur 10 000 personnes testées, " + F(Math.round(10000 * p * s1), 0) + " vrais positifs pour " + F(Math.round(10000 * (1 - p) * (1 - s2)), 0) + " faux positifs.", vpp(p, s1, s2) < 0.5 ? "warn" : "ok");
    });
  }
});

/* 3 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c03-roc", ch: "c03", tag: "Seuil et courbe ROC",
  titre: "Déplacer le seuil : sensibilité contre spécificité",
  resume: "Deux distributions (sains, malades), un seuil, la courbe ROC qui en résulte et son aire.",
  but: "Écarte les deux distributions (Δ) puis fais glisser le seuil (trait noir) ou le point rouge de la courbe ROC : tout résultat au-dessus du seuil est dit positif.",
  aRetenir: "Abaisser le seuil augmente la sensibilité et diminue la spécificité (et inversement). La courbe ROC trace Se contre 1 − Sp ; l'aire AUC mesure la séparation (0,5 = hasard, 1 = parfait).",
  piege: "Modèle simplifié : deux lois normales de même écart-type. Le « meilleur » seuil dépend du coût d'un faux négatif contre celui d'un faux positif, pas seulement de l'indice de Youden.",
  build: function(k, S){
    var c1 = ST.canvas(k, 210, .46, 270), c2 = ST.canvas(k, 280, .66, 360);
    var dl = k.slider("Écart Δ entre moyennes (en écarts-types)", 0, 4, 0.1, 2, "σ");
    var th = k.slider("Seuil", -2, 6, 0.1, 1, "");
    k.button("Placer le seuil au meilleur compromis (Youden)", function(){ th.set(Math.round(ST.clamp(dl.value / 2, -2, 6) * 10) / 10); }, true);
    var ro = k.readouts(["Sensibilité", "Spécificité", "AUC", "Se + Sp − 1"]);
    var nt = k.note("", "");
    var l1 = {}, l2 = {};
    function roc(D, t){ return [1 - Phi(t - D), Phi(t)]; }
    ST.drag(c1, function(){ return l1.ax ? [{id: "t", x: l1.ax.X(th.value), y: l1.ax.Y(0.45) + 2, r: 16, dist: function(q){ return Math.abs(q.x - l1.ax.X(th.value)); }}] : []; },
      function(id, q){ th.set(ST.clamp(Math.round(l1.ax.ix(q.x) * 10) / 10, -2, 6)); k.redraw(); });
    ST.drag(c2, function(){ if (!l2.bx) return []; var r = roc(dl.value, th.value); return [{id: "r", x: l2.bx.X(1 - r[1]), y: l2.bx.Y(r[0]), r: 16}]; },
      function(id, q){ var fx = l2.bx.ix(q.x), fy = l2.bx.iy(q.y), best = th.value, bd = 1e9;
        for (var t = -2; t <= 6.001; t += 0.1){ var r = roc(dl.value, t), d = Math.pow(1 - r[1] - fx, 2) + Math.pow(r[0] - fy, 2); if (d < bd){ bd = d; best = t; } } th.set(Math.round(best * 10) / 10); k.redraw(); });
    function phi(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
    k.draw(function(){
      var D = dl.value, t = th.value, r = roc(D, t), se = r[0], sp = r[1];
      c1.clear(); c2.clear();
      var ax = S.draw.axes(c1, {x0: -4, x1: 8, y0: 0, y1: 0.46, xl: "valeur du marqueur (unités d'écart-type)", stepX: 1, stepY: 0.1, t: 26, b: 40}); l1.ax = ax;
      var ctx = c1.ctx;
      ctx.save(); ctx.beginPath(); ctx.moveTo(ax.X(t), ax.Y(0));
      for (var x = t; x <= 8.0001; x += 0.05) ctx.lineTo(ax.X(x), ax.Y(phi(x - D))); ctx.lineTo(ax.X(8), ax.Y(0)); ctx.closePath(); ctx.fillStyle = S.draw.tint(P.red, .3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ax.X(-4), ax.Y(0));
      for (x = -4; x <= t + 0.0001; x += 0.05) ctx.lineTo(ax.X(x), ax.Y(phi(x))); ctx.lineTo(ax.X(t), ax.Y(0)); ctx.closePath(); ctx.fillStyle = S.draw.tint(P.mat, .3); ctx.fill(); ctx.restore();
      S.draw.fn(c1, ax, function(x){ return phi(x); }, P.mat, 2.5); S.draw.fn(c1, ax, function(x){ return phi(x - D); }, P.red, 2.5);
      S.draw.line(c1, ax.X(t), ax.Y(0), ax.X(t), ax.T, P.ink, 2.4);
      S.draw.dot(c1, ax.X(t), ax.T + 2, 7, P.ink);
      S.draw.label(c1, "sains", ax.X(-0.2), ax.T - 4, {color: P.mat, align: "right", base: "bottom", size: 12}); S.draw.label(c1, "malades", ax.X(D + 0.2), ax.T - 4, {color: P.red, align: "left", base: "bottom", size: 12});
      S.draw.label(c1, "Sp " + pct(sp, 0), ax.X(Math.max(-3, t - 1.2)), ax.Y(0.04), {color: P.mat, size: 11}); S.draw.label(c1, "Se " + pct(se, 0), ax.X(Math.min(7, t + 1.2)), ax.Y(0.04), {color: P.red, size: 11});
      var size = Math.min(c2.H - 56, c2.W - 120), mx = (c2.W - size) / 2;
      var bx = S.draw.axes(c2, {x0: 0, x1: 1, y0: 0, y1: 1, xl: "1 − spécificité", yl: "sensibilité", l: mx, r: mx, stepX: 0.2, stepY: 0.2, t: 22, b: 44}); l2.bx = bx;
      S.draw.line(c2, bx.X(0), bx.Y(0), bx.X(1), bx.Y(1), P.grey, 1.2, [5, 4]);
      var rocf = function(f){ if (f <= 0) return 0; if (f >= 1) return 1; var lo = -9, hi = 9; for (var i = 0; i < 40; i++){ var m = (lo + hi) / 2; if (1 - Phi(m) > f) lo = m; else hi = m; } return 1 - Phi((lo + hi) / 2 - D); };
      S.draw.area(c2, bx, rocf, 0, 1, P.mat, 0.12);
      S.draw.fn(c2, bx, rocf, P.mat, 3);
      S.draw.dot(c2, bx.X(1 - sp), bx.Y(se), 8, P.red);
      S.draw.line(c2, bx.X(1 - sp), bx.Y(se), bx.X(1 - sp), bx.Y(0), S.draw.tint(P.red, .5), 1.2, [3, 3]); S.draw.line(c2, bx.X(1 - sp), bx.Y(se), bx.X(0), bx.Y(se), S.draw.tint(P.red, .5), 1.2, [3, 3]);
      var auc = Phi(D / Math.SQRT2);
      S.draw.label(c2, "AUC = " + F(auc, 3), bx.X(0.98), bx.Y(0.1), {color: P.mat, align: "right", size: 12.5});
      ST.hint(c2, "glisse le point rouge", bx.X(0.62), bx.Y(0.42), P.red);
      ro.set(0, pct(se)); ro.set(1, pct(sp)); ro.set(2, F(auc, 3)); ro.set(3, F(se + sp - 1, 3));
      nt.set(D < 0.2 ? "Distributions presque confondues : la courbe ROC colle à la diagonale (AUC ≈ 0,5), le test n'apporte rien." : "Le seuil qui maximise Se + Sp − 1 est ici au milieu des deux moyennes, soit " + F(D / 2, 2) + " (modèle à variances égales). Seuil actuel : " + F(t, 1) + ".", D < 0.2 ? "warn" : "ok");
    });
  }
});

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c03-fagan", ch: "c03", tag: "Probabilité pré- et post-test",
  titre: "Nomogramme de Fagan : du pré-test au post-test",
  resume: "Une droite relie la probabilité avant le test, le rapport de vraisemblance et la probabilité après.",
  but: "Choisis Se, Sp et le résultat du test, puis fais glisser le point de gauche (probabilité pré-test) : la droite du nomogramme donne la probabilité post-test.",
  aRetenir: "RV+ = Se/(1 − Sp), RV− = (1 − Se)/Sp. Cote post-test = cote pré-test × RV. Un RV+ élevé (> 10) ou un RV− faible (< 0,1) modifie beaucoup la probabilité.",
  piege: "La probabilité pré-test n'est pas la prévalence générale : c'est la probabilité clinique pour ce patient, qui dépend de ses symptômes. Le test ne remplace jamais ce point de départ.",
  build: function(k, S){
    var c = ST.canvas(k, 420, .95, 480);
    var se = k.slider("Sensibilité", 50, 99, 1, 90, "%"), sp = k.slider("Spécificité", 50, 99, 1, 90, "%");
    var pre = k.slider("Probabilité pré-test", 1, 99, 1, 20, "%");
    var res = k.seg("Résultat du test", [["+", "Positif"], ["-", "Négatif"]], "+");
    var ro = k.readouts(["RV utilisé", "Cote pré-test", "Cote post-test", "Probabilité post-test"]);
    var nt = k.note("", "");
    var lay = {};
    function lo(p){ return Math.log10(p / (1 - p)); }
    ST.drag(c, function(){ if (!lay.s) return []; return [{id: "pre", x: lay.xs[0], y: lay.yc - lay.s * lo(pre.value / 100), r: 18}]; },
      function(id, q){ var l = (lay.yc - q.y) / lay.s, o = Math.pow(10, l), p = o / (1 + o); pre.set(ST.clamp(Math.round(p * 100), 1, 99)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var s1 = se.value / 100, s2 = sp.value / 100, rv = res.value === "+" ? s1 / (1 - s2) : (1 - s1) / s2;
      var p0 = pre.value / 100, o0 = p0 / (1 - p0), o1 = o0 * rv, p1 = o1 / (1 + o1);
      var H = c.H, W = c.W, yc = H / 2 - 6, s = (H - 80) / 9, xs = [W * 0.2, W * 0.5, W * 0.8]; lay.s = s; lay.yc = yc; lay.xs = xs;
      var yPre = yc - s * lo(p0), yPost = yc + s * lo(p1), yLR = yc + s * Math.log10(rv) / 2, ctx = c.ctx;
      xs.forEach(function(x, i){ S.draw.line(c, x, 22, x, H - 40, i === 1 ? P.mat : P.grey, 2); });
      [0.01, 0.1, 0.5, 1, 2, 5, 10, 20, 50, 80, 90, 95, 99, 99.9, 99.99].forEach(function(pp){ var l = lo(pp / 100);
        if (Math.abs(l) > 3.9) return;
        S.draw.line(c, xs[0] - 5, yc - s * l, xs[0] + 5, yc - s * l, P.grey, 1.2); S.draw.text(c, pp + "", xs[0] - 10, yc - s * l, {size: 10.5, align: "right", color: "#6b7685", weight: 600});
        S.draw.line(c, xs[2] - 5, yc + s * l, xs[2] + 5, yc + s * l, P.grey, 1.2); S.draw.text(c, pp + "", xs[2] + 10, yc + s * l, {size: 10.5, align: "left", color: "#6b7685", weight: 600}); });
      [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].forEach(function(r){ var y = yc + s * Math.log10(r) / 2; S.draw.line(c, xs[1] - 5, y, xs[1] + 5, y, P.mat, 1.2); if ([0.01, 0.1, 1, 10, 100].indexOf(r) >= 0) S.draw.text(c, F(r, 2) + "", xs[1] - 10, y, {size: 10.5, align: "right", color: P.mat, weight: 700}); });
      S.draw.text(c, "pré-test (%)", xs[0], H - 22, {size: 12}); S.draw.text(c, "rapport de vraisemblance", xs[1], H - 22, {size: 12, color: P.mat}); S.draw.text(c, "post-test (%)", xs[2], H - 22, {size: 12});
      ctx.save(); ctx.beginPath(); ctx.rect(0, 14, W, H - 56); ctx.clip();
      S.draw.line(c, xs[0], yPre, xs[2], yPost, S.draw.tint(P.red, .85), 3.2); ctx.restore();
      S.draw.dot(c, xs[0], yPre, 8, P.red); S.draw.dot(c, xs[1], yLR, 7, P.mat); S.draw.dot(c, xs[2], yPost, 8, P.red);
      S.draw.label(c, "pré " + F(p0 * 100, 0) + " %", xs[0] + 14, yPre - 16, {color: P.red, align: "left", size: 12}); S.draw.label(c, "RV " + F(rv, rv < 1 ? 2 : 1), xs[1] + 12, yLR + (yLR > yc ? 18 : -16), {color: P.mat, align: "left", size: 12});
      S.draw.label(c, "post " + F(p1 * 100, p1 < 0.1 || p1 > 0.9 ? 1 : 0) + " %", xs[2] - 14, yPost + 18, {color: P.red, align: "right", size: 12});
      ST.hint(c, "glisse le point de gauche", xs[0] + 6, 12, P.red);
      ro.set(0, F(rv, rv < 1 ? 3 : 1)); ro.set(1, F(o0, 3)); ro.set(2, F(o1, 3)); ro.set(3, pct(p1));
      nt.set("Test " + (res.value === "+" ? "positif" : "négatif") + " : la probabilité passe de " + F(p0 * 100, 0) + " % à " + F(p1 * 100, 1) + " %. " + (rv > 10 || rv < 0.1 ? "Un tel rapport de vraisemblance déplace fortement la probabilité." : "Un rapport de vraisemblance entre 0,1 et 10 ne change la probabilité que modérément."), rv > 10 || rv < 0.1 ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : 10 000 personnes passent au crible de trois tests ; seuls les positifs descendent ; en bas, la cote saute à chaque fois de la même longueur ; si le test se trompe toujours pour la même raison, elle ne bouge plus */
var N0 = 10000, SAIN = "#6d82a0";
function pp(p){ return p > 0.9995 ? "> 99,9\u00a0%" : p >= 0.985 ? D.pc(p, 1) : p < 0.1 ? D.nz(p * 100, 1) + "\u00a0%" : D.pc(p, 0); }
function rvt(v){ return D.nz(v, v < 10 ? 2 : 1); }
function cote(o){ o *= 1 + 1e-9; return o >= 1000 ? D.fx(o, 0) : o >= 100 ? D.fx(o, 0) : o >= 10 ? D.fx(o, 1) : o >= 1 ? D.fx(o, 2) : D.fx(o, Math.min(5, 2 - Math.floor(Math.log10(o) + 1e-9))); }
SFA.sim({
  id: "us-c03-tests-successifs", ch: "c03", tag: "Cumuler les résultats",
  titre: "Plusieurs tests positifs d'affilée : à quelles conditions ?",
  resume: "10 000 personnes, trois tests : seuls les positifs descendent. La part de vrais malades passe de 2 % à 49 %, puis 98 %… si les tests sont indépendants.",
  but: "Suis les personnes qui restent positives après 1, 2 puis 3 tests : la part de vrais malades (rouge), c'est-à-dire la VPP, grandit et le nombre de personnes fond. Glisse le point de départ sur l'échelle du bas pour changer la prévalence, clique un test pour t'arrêter là, puis essaie des erreurs identiques à chaque test.",
  aRetenir: "Si les tests sont indépendants chez le malade comme chez le sain, la cote est multipliée par RV+ à chaque test positif : cote finale = cote initiale × RV+<sup>k</sup>. La VPP après un premier positif devient la « prévalence » du test suivant.",
  piege: "Refaire le même test sur le même échantillon, ou un test qui se trompe pour la même raison (réaction croisée), n'apporte presque aucune information nouvelle : l'hypothèse d'indépendance est essentielle. Et exiger plusieurs positifs laisse échapper des malades : la sensibilité de la série baisse (Se × Se × Se).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29, NT = 3;
    var pr = k.slider("Prévalence", 0.1, 20, 0.1, 2, "%", libre), se = k.slider("Sensibilité", 70, 99, 1, 95, "%", libre), sp = k.slider("Spécificité", 70, 99, 1, 98, "%", libre);
    var dep = k.toggle("Erreurs identiques à chaque test (non indépendants)", false, libre);
    k.button("Refaire passer les tests", function(){ libre(); st.nt = NT; st.go = 0; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["RV+", "Après 1 positif", "Après 2 positifs", "Positifs pour dépasser 95 %"]), nt = D.note(k);
    var st = {s: [1, 1, 1], nt: NT, go: -1, T: 0, wake: 7, drag: false, img: null, cle: ""};
    function libre(){ if (demo.on) st.nt = NT; demo.stop(); st.s = [1, 1, 1]; st.go = -1; }
    /* rangs au hasard (graine fixe) : place de chacun dans la foule, et retard dans la chute */
    var ordre = [], alea = []; (function(){ var r = ST.rng(12), i, j, t; for (i = 0; i < N0; i++){ ordre.push(i); alea.push(r()); } for (i = N0 - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = ordre[i]; ordre[i] = ordre[j]; ordre[j] = t; } })();
    /* effectifs attendus, arrondis à l'unité : [malades, sains] encore positifs après j tests */
    function calc(){ var p = pr.value / 100, a = se.value / 100, b = 1 - sp.value / 100, M = Math.round(N0 * p), L = [], j, e, o0 = p / (1 - p), rv = a / b; for (j = 0; j <= NT; j++){ e = dep.value ? Math.min(j, 1) : j; var o = o0 * Math.pow(rv, e); L.push({m: Math.round(N0 * p * Math.pow(a, e) + 1e-7), s: j ? Math.round(N0 * (1 - p) * Math.pow(b, e) + 1e-7) : N0 - M, o: o, p: o / (1 + o)}); } return {L: L, M: M, rv: rv, o0: o0}; }
    /* ---- démo ---- */
    function start(){ pr.set(2); se.set(95); sp.set(98); dep.set(false); st.nt = NT; st.go = -1; drive(0); }
    function drive(t){ dep.set(t > 19.6); if (t < 19.6) st.s = [D.u(t, 2.2, 5.9), D.u(t, 9.8, 12.4), D.u(t, 14.6, 16.3)]; else st.s = [1, D.u(t, 20.8, 22.4), D.u(t, 22.4, 24.1)]; if (t > 19.6 && t < 20.8) st.s = [1, 0, 0]; }
    function titre(t){ return D.titre(t, [[0, "Test positif : malade ?", ["maladie peu fréquente : 200 malades (en rouge) sur 10 000", "200 malades (en rouge) sur 10 000"]],
        [2, "1er test, 10 000 personnes", ["les négatifs s'arrêtent, les positifs descendent", "seuls les positifs descendent"]],
        [5.9, [["1 test positif : 49 % de malades", D.RED]], ["190 malades, mais aussi 196 sains, sont positifs", "190 malades, mais aussi 196 sains"]],
        [9.6, "2e test, indépendant du 1er", ["on ne reteste que les 386 positifs", "on reteste les 386 positifs"]],
        [12.4, [["2 tests positifs : 98 % de malades", D.RED]], ["les faux positifs sont presque tous écartés", "presque plus de faux positifs"]],
        [14.4, "3e test, encore indépendant", ["on reteste les 185 positifs restants", "on reteste les 185 positifs"]],
        [16.3, [["3 tests positifs : plus de 99,9 %", D.RED]], ["mais 29 malades sur 200 ont été écartés en route", "mais 29 malades sur 200 écartés"]],
        [19.6, "Et si l'erreur se répète ?", ["même échantillon : les mêmes 196 sains sont positifs", "les mêmes 196 sains sont positifs"]],
        [24.1, [["3 tests positifs : toujours 49 %", D.RED]], ["répéter la même erreur n'apprend rien", "répéter l'erreur n'apprend rien"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (G.dep && Math.hypot(p.x - G.dep[0], p.y - G.dep[1]) < 22) return "p"; for (var j = 0; j < NT; j++) if (G.t && D.inBox(G.t[j], p, 3)) return j; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), z = zone(p); if (type === "move"){ c.cv.style.cursor = z === "p" ? "ew-resize" : z !== null ? "pointer" : "default"; return; }
      if (type === "down" && z !== null){ var on = demo.on; libre(); if (z === "p") st.drag = true; else { st.nt = !on && st.nt === z + 1 ? NT : z + 1; } }
      if (type === "drag" && st.drag){ var o = Math.pow(10, G.ix(p.x)); pr.set(D.clamp(Math.round(1000 * o / (1 + o)) / 10, 0.1, 20)); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    /* la foule vue de loin : une image gardée en mémoire (10 000 personnes), refaite si la taille, la palette ou la prévalence change */
    function foule(ctx, x, y, w, h, M){ var dk = D.dk(ctx), z = c.cv.width / c.W * V.sc, nx = Math.round(Math.sqrt(N0 * w / h)), ny = Math.ceil(N0 / nx), pw = w / nx, ph = h / ny, cle = [w, h, z, dk, M].join("|"); if (st.cle !== cle){ var o = document.createElement("canvas"), g, i, q; o.width = Math.round(w * z); o.height = Math.round(h * z); g = o.getContext("2d"); g.scale(z, z); g.fillStyle = dk ? "#5f7698" : "#93a5be"; g.beginPath(); for (i = 0; i < N0; i++){ q = ordre[i]; g.rect((q % nx + 0.44 * alea[i]) * pw, (Math.floor(q / nx) + 0.44 * alea[N0 - 1 - i]) * ph, pw * 0.56, ph * 0.56); } g.fill();
        g.fillStyle = dk ? "#ff7a7a" : D.RED; g.strokeStyle = dk ? "#16243a" : "#ffffff"; g.lineWidth = 0.6; var r = Math.max(0.9, Math.sqrt(w * h / N0 * (M > 900 ? 0.36 : 0.56))); for (i = 0; i < M; i++){ q = ordre[i]; g.beginPath(); g.arc((q % nx + 0.5) * pw, (Math.floor(q / nx) + 0.5) * ph, r, 0, 6.2832); if (M <= 900) g.stroke(); g.fill(); } st.img = o; st.cle = cle; }
      ctx.drawImage(st.img, x, y, w, h); G.fo = function(i){ var q = ordre[i]; return [x + (q % nx + 0.5) * pw, y + (Math.floor(q / nx) + 0.5) * ph]; }; }
    /* rangement d'un étage : taille d'une silhouette, nombre de rangées, première colonne des sains */
    function grille(m, n, w, h, mx){ var a = mx, nl, cm; for (; a > 0.8; a *= 0.985){ nl = Math.max(1, Math.floor(h / a)); cm = Math.ceil(m / nl) + (a > 4.4 ? 0.7 : 2); if ((cm + Math.ceil(n / nl)) * a <= w) break; } return [a, nl, cm]; }
    function gens(ctx, P, a){ if (!P.length) return; var dk = D.dk(ctx); D.raw(ctx, function(){ [0, 1].forEach(function(t){ var col = D.nt(ctx, t ? D.RED : SAIN), r = a * 0.27; ctx.fillStyle = col; ctx.beginPath(); P.forEach(function(q){ if (q[2] !== t) return; if (a < 4.4){ ctx.rect(q[0] - a * 0.36, q[1] - a * 0.36, a * 0.72, a * 0.72); return; } ctx.moveTo(q[0] + r, q[1] - a * 0.17); ctx.arc(q[0], q[1] - a * 0.17, r, 0, 6.2832); ctx.moveTo(q[0] - r * 1.6, q[1] + a * 0.44); ctx.arc(q[0], q[1] + a * 0.44, r * 1.6, Math.PI, 0); ctx.closePath(); }); ctx.fill(); }); }); }
    /* test rapide posé en travers : puits, fenêtre avec les traits C et T */
    function cassette(ctx, x, y, w, h, txt, on, al){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, x, y, w, h, 6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#3a4d70"], [1, "#28385a"]] : [[0, "#ffffff"], [1, "#e4ebf4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b4c3d6"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6); ctx.stroke();
        D.rr(ctx, x + 8, y + 4.5, 46, h - 9, 3); ctx.fillStyle = dk ? "#dfe8f6" : "#f9fbfd"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#c3cedc"; ctx.stroke(); D.line(ctx, [[x + 22, y + 6.5], [x + 22, y + h - 6.5]], "#c8372d", 2.6); if (on > 0){ ctx.globalAlpha = al * on; D.line(ctx, [[x + 39, y + 6.5], [x + 39, y + h - 6.5]], "#c8372d", 2.6); ctx.globalAlpha = al; } }); D.fit(ctx, txt, x + 63, y + h / 2 + 0.5, w - 70, {s: 13.5, w: 800, a: "left"}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, Q = calc(), L = Q.L, j, i, s = st.s, nt1 = st.nt, dp = dep.value, der = Math.min(nt1, s[2] >= 1 ? 3 : s[1] >= 1 ? 2 : s[0] >= 1 ? 1 : 0);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!der) D.head(ctx, W, "Les tests passent…", ["prévalence " + D.nz(pr.value, 1) + " % : " + D.fx(Q.M, 0) + " malades sur 10 000", D.fx(Q.M, 0) + " malades sur 10 000"]);
      else D.head(ctx, W, [[der + (der > 1 ? " tests positifs : " : " test positif : "), D.INK], [pp(L[der].p) + " de malades", D.RED]], dp ? der > 1 ? ["erreurs identiques : comme après un seul test positif", "comme après un seul positif"] : ["avant tout test : " + pp(L[0].p) + " ; après ce premier positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)] : ["avant tout test : " + pp(L[0].p) + " ; à chaque positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)]);
      /* ---- la foule et les trois tests ---- */
      var y0 = 90, hA = 360, cR = mob ? 92 : 112, xg = 22, wT = W - 44, wg = wT - cR; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, ["10 000 personnes", "10 000 pers."], xg, y0 + 17, wT * 0.45, {s: 14, w: 800, a: "left"}); D.fit(ctx, ["dont " + D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)", D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)"], W - 22, y0 + 17, wT * 0.55, {s: 14, w: 800, a: "right", c: D.RED});
      foule(ctx, xg, y0 + 30, wT, 62, Q.M); if (on && t < 2){ ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.cos(t * 7); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; for (i = 0; i < 5; i++){ var z = G.fo(i); ctx.beginPath(); ctx.arc(z[0], z[1], 6, 0, 6.2832); ctx.stroke(); } ctx.restore(); }
      /* même taille de silhouette aux trois étages (celle du plus rempli) ; malades à gauche, sains à droite, chacun garde sa colonne : on voit la moitié droite se vider */
      var hs = 57, yt = [y0 + 97, y0 + 183, y0 + 269], prec = null, g1 = grille(L[1].m, L[1].s, wg - 4, hs - 6, 12.5), a = g1[0], nl = g1[1], cS = g1[2]; G.t = [];
      for (j = 0; j < NT; j++){ var ys = yt[j] + 26, act = j < nt1, sj = act ? s[j] : 0, e = L[j + 1], P = [], E = []; G.t.push([xg, yt[j], xg + wT, yt[j] + 22]);
        var cas = [j === 0 ? ["1er test : seuls les positifs descendent", "1er test : les positifs passent"] : dp ? [(j + 1) + "e test : mêmes erreurs que le 1er", (j + 1) + "e test : mêmes erreurs"] : [(j + 1) + "e test, indépendant : les positifs descendent", (j + 1) + "e test, indépendant"], sj > 0 ? 1 : 0, act ? 1 : 0.45];
        function place(q, ml, y){ return [xg + 3 + ((ml ? 0 : cS) + Math.floor(q / nl) + 0.5) * a, y + hs - 4 - (nl - q % nl - 0.5) * a]; }
        if (sj > 0) [1, 0].forEach(function(ml){ var nb = ml ? e.m : e.s, av = prec === null ? nb : ml ? L[j].m : L[j].s; for (i = 0; i < av; i++){ var u = D.u(sj * 1.55 - 0.55 * alea[(ml ? i : i + 5000) % N0], 0, 1), z0 = prec === null ? G.fo(ml ? i : Q.M + i) : place(i, ml, prec), z1 = place(i, ml, ys), v = u * u * (3 - 2 * u); if (u <= 0) continue;
            if (i < nb) P.push([D.lerp(z0[0], z1[0], v), D.lerp(z0[1], z1[1], v), ml]); else if (u < 1) E.push([z0[0], D.lerp(z0[1], yt[j] - 3, u), ml, 1 - u]); } });   /* E : résultat négatif, arrêté par le test */
        gens(ctx, P, a); if (E.length){ ctx.save(); ctx.globalAlpha = 0.75 * (1 - D.u(sj, 0.2, 0.9)); gens(ctx, E, a); ctx.restore(); }
        cassette(ctx, xg, yt[j], wT, 22, cas[0], cas[1], cas[2]);   /* devant : les gens passent derrière le test */
        D.raw(ctx, function(){ D.line(ctx, [[xg, ys + hs], [xg + wg, ys + hs]], dk ? "#3a4c6b" : "#b9c6d6", 1.8); });
        if (sj >= 1){ var xr = W - 22, ym = ys + hs / 2; D.T(ctx, pp(e.p), xr, ym - 14, {s: e.p > 0.9995 && mob ? 19 : 23, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [D.fx(e.m, 0) + " malade" + (e.m > 1 ? "s" : "")], xr, ym + 5, cR - 6, {s: 13, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [(e.s ? D.fx(e.s, 0) : "< 1") + " sain" + (e.s > 1 ? "s" : "")], xr, ym + 19, cR - 6, {s: 13, w: 800, c: "#566a87", a: "right"}); }
        else if (act) D.T(ctx, "?", W - 22 - cR / 2 + 8, ys + hs / 2, {s: 23, w: 800, c: D.MUT});
        else D.fit(ctx, ["clique le test pour continuer", "clique le test"], xg + wg / 2, ys + hs / 2, wg - 10, {s: 13, w: 700, c: D.MUT}); prec = ys; }
      /* ---- échelle des cotes : à chaque positif, le même saut ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, a0 = -3.25, a1 = 5.5, XL = 30, XR = W - 30, ya = yb + 83; D.card(ctx, 10, yb, W - 20, hb); function X(l){ return XL + (D.clamp(l, a0, a1) - a0) / (a1 - a0) * (XR - XL); } G.ix = function(x){ return a0 + (x - XL) / (XR - XL) * (a1 - a0); };
      var x95 = X(Math.log10(19)), lm = Math.log10(L[Math.max(der, 1)].o), tz = D.pick(ctx, ["95 % et plus", "≥ 95 %"], 12.6, 800, XR - X(3.75)), libreZ = X(lm) + 12 < XR + 2 - D.tw(ctx, tz, 12.6, 800);
      D.fit(ctx, libreZ ? ["probabilité d'être malade (%), échelle log de la cote", "P(malade) en %, échelle log de la cote"] : ["probabilité d'être malade (%) ; en vert, 95 % et plus", "P(malade) en % ; vert : 95 % et plus"], 22, yb + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), dk ? 0.16 : 0.1); ctx.fillRect(x95, ya - 44, XR + 6 - x95, 44); }); if (libreZ) D.T(ctx, tz, XR + 2, ya - 33, {s: 12.6, w: 800, c: D.GREEN, a: "right"});
      D.raw(ctx, function(){ D.line(ctx, [[XL - 6, ya], [XR + 6, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.8); }); [[0.001, "0,1"], [0.01, "1"], [0.1, "10"], [0.5, "50"], [0.9, ""], [0.95, "95"], [0.99, "99"], [0.999, "99,9"], [0.9999, mob ? "" : "99,99"], [0.99999, ""]].forEach(function(z){ var x = X(Math.log10(z[0] / (1 - z[0]))); D.line(ctx, [[x, ya - 4], [x, ya + 4]], z[1] === "95" ? D.GREEN : D.MUT, z[1] === "95" ? 2 : 1.4); D.T(ctx, z[1], x, ya + 17, {s: 12.4, w: z[1] === "50" || z[1] === "95" ? 800 : 600, c: z[1] === "50" ? D.INK : z[1] === "95" ? D.GREEN : D.MUT}); });
      var lx = [], ds = 0; for (j = 0; j <= NT; j++) lx.push(Math.log10(L[j].o)); for (j = 1; j <= NT; j++){ if (j > nt1) break; var u2 = D.ease(D.u(s[j - 1], 0.55, 1)); if (u2 <= 0) continue; var xa = X(lx[j - 1]), xb = X(lx[j]), boucle = Math.abs(xb - xa) < 3, H1 = boucle ? 20 : Math.min(34, 14 + (xb - xa) * 0.25), q2, PT = []; for (i = 0; i <= 24 * u2; i++){ q2 = i / 24; PT.push(boucle ? [xa + Math.cos(1.571 + q2 * 6.2832) * 13, ya - 23 + Math.sin(1.571 + q2 * 6.2832) * 13] : [D.lerp(xa, xb, q2), ya - 7 - 4 * q2 * (1 - q2) * H1]); }
          if (boucle) D.raw(ctx, function(){ if (j === 2){ ctx.save(); ctx.globalAlpha *= Math.min(1, u2 * 3); D.disc(ctx, xa, ya - 23, 16, dk ? D.N.card : "#ffffff"); ctx.restore(); } D.line(ctx, PT, D.halo(ctx), 7); });   /* la boucle passe devant le premier saut */ D.line(ctx, PT, dp && !boucle && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4); if (u2 >= 1 && !boucle){ D.arrow(ctx, xb - 5, ya - 15, xb - 0.5, ya - 7, dp && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4, 8); if (xb - xa > 44) D.T(ctx, "× " + rvt(Q.rv), (xa + xb) / 2, ya - 7 - H1 - 10, {s: 13.5, w: 800, c: D.RED, halo: true}); } if (u2 >= 1 && boucle && j === 2) D.T(ctx, "× 1", xa + 19, ya - 25, {s: 13.5, w: 800, c: D.RED, halo: true, a: "left"}); }
      for (j = 0; j <= NT; j++){ if (j && (s[j - 1] < 1 || j > nt1)) break; D.dot(ctx, X(lx[j]), ya, j ? D.RED : D.BLUE, j ? 5.5 : 7); } G.dep = [X(lx[0]), ya]; if (!on) D.appel(ctx, X(lx[0]), ya, 9, D.BLUE, st.T);
      var ct = cote(L[0].o); for (j = 1; j <= der; j++) if (!dp || j === 1) ct += " → " + cote(L[j].o); if (dp && der > 1) ct += ", puis plus rien"; var cl = "cote (malades / sains) : ";
      /* sous l'axe : d'où vient le saut (démo), puis la cote */
      var ex = on && t >= 5.9 && t < 12.4 ? ["RV+ = Se ÷ (1 − Sp) = 0,95 ÷ 0,02 = 47,5", "RV+ = 0,95 ÷ 0,02 = 47,5"] : on && t >= 16.3 && t < 19.6 ? ["à chaque positif, la cote fait le même saut : × 47,5"] : null, une = D.tw(ctx, cl + ct, 13.5, 800) <= W - 44, l1 = une ? ex : ex && ex.length < 2 ? ["cote (malades / sains), même saut × 47,5 :", "cote (malades / sains), × 47,5 :"] : ["cote (malades / sains) :"];
      if (l1){ D.fit(ctx, l1, W / 2, yb + hb - 35, W - 44, {s: 13, w: 800, c: une ? D.RED : D.MUT}); D.fit(ctx, [une ? cl + ct : ct], W / 2, yb + hb - 16, W - 44, {s: 14.5, w: 800}); } else D.fit(ctx, [cl + ct], W / 2, yb + hb - 18, W - 44, {s: 14.5, w: 800});
      V.end();
      var need = 0; for (j = 1; j <= 40; j++){ var ox = Q.o0 * Math.pow(Q.rv, dp ? 1 : j); if (ox / (1 + ox) > 0.95){ need = j; break; } if (dp) break; }
      ro.set(0, rvt(Q.rv)); ro.set(1, der < 1 ? "?" : L[1].p > 0.9995 ? "> 99,9 %" : D.pc(L[1].p, 1)); ro.set(2, der < 2 ? "?" : L[2].p > 0.9995 ? "> 99,9 %" : D.pc(L[2].p, 1)); ro.set(3, (on || st.go >= 0) && der < (dp ? 3 : 2) ? "?" : need || "jamais");   /* une case ne donne que ce qui est déjà passé */
      var per = Q.M - L[der].m, en = (on || st.go >= 0) && der < nt1, fin = " Maladie et test fictifs ; effectifs attendus, arrondis à l'unité après le calcul des pourcentages.";
      nt(en ? (dp ? "Erreurs identiques : le 2e et le 3e test se trompent sur les mêmes personnes que le 1er." : "Tests indépendants : à chaque test, seuls les positifs descendent, malades ou non.") + fin : dp ? "Erreurs identiques : le 2e, le 3e test répètent le 1er et n'ajoutent rien. La probabilité plafonne à " + pp(L[1].p) + ", la valeur obtenue après un seul positif, et plus personne n'est écarté. En pratique, on est souvent entre les deux cas." + fin : "Tests indépendants : cote × " + rvt(Q.rv) + " à chaque positif, et il reste de moins en moins de faux positifs. Prix à payer après " + der + " test" + (der > 1 ? "s" : "") + " : " + (per > 1 ? D.fx(per, 0) + " malades sur " + D.fx(Q.M, 0) + " ont été écartés par un résultat négatif." : per === 1 ? "1 malade sur " + D.fx(Q.M, 0) + " a été écarté par un résultat négatif." : "moins d'un malade sur " + D.fx(Q.M, 0) + " est écarté par un résultat négatif.") + fin, dp ? "warn" : "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.go >= 0){ st.go += dt; st.wake = 7; st.s = [D.u(st.go, 0.1, 2.4), D.u(st.go, 3, 4.8), D.u(st.go, 5.4, 7)]; if (st.go > 7) st.go = -1; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
