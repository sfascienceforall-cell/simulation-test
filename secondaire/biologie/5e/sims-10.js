/* Chapitre 10 · Embryogenèse, développement et grossesse */
(function(){
/* SA : semaines d'aménorrhée (depuis les dernières règles) ; semaine de développement = SA − 2 */
var GROW = [[4, 0.0, 0.0], [8, 1.6, 1], [10, 3.1, 4], [12, 5.4, 14], [14, 8.7, 43], [16, 11.6, 100], [18, 14.2, 190], [20, 25.6, 300], [24, 30, 600], [28, 37.6, 1000], [32, 42.4, 1700], [36, 47.4, 2600], [40, 51.2, 3400]];
var EVT = [[4, "Nidation terminée ; l'embryon est un disque de cellules ; le trophoblaste sécrète l'hCG"], [5, "La plaque neurale se ferme en tube neural (futur système nerveux)"], [6, "Le cœur commence à battre (visible à l'échographie)"], [7, "Bourgeons des bras et des jambes ; ébauches des yeux et des oreilles"], [8, "Les doigts se dessinent ; le squelette cartilagineux apparaît"], [10, "Fin de l'organogenèse : l'embryon devient un fœtus (10 SA)"], [12, "Organes génitaux externes en cours de différenciation ; le fœtus bouge"], [16, "Le squelette est visible à l'échographie ; le fœtus peut sucer son pouce"], [20, "La mère perçoit les mouvements ; peau recouverte de vernix"], [24, "Poumons en maturation : la viabilité devient possible avec soins intensifs"], [28, "Yeux ouverts, réserves de graisse qui s'accumulent"], [32, "Poumons presque matures, prise de poids rapide"], [37, "À terme : tous les organes sont fonctionnels"], [40, "Date prévue de l'accouchement (40 SA)"]];
function grow(sa){ var pts = GROW; return {len: B5.interp(pts.map(function(p){ return [p[0], p[1]]; }), sa), w: B5.interp(pts.map(function(p){ return [p[0], p[2]]; }), sa)}; }
SFA.sim({
  id: "b5-c10-frise", ch: "c10", tag: "Frise",
  titre: "La frise du développement : de la nidation à la naissance",
  resume: "Semaine de grossesse → stade, taille, masse et événements marquants.",
  but: "Fais glisser le repère sur la frise (ou le curseur) de 4 à 41 semaines d'aménorrhée (SA). Repère le passage d'embryon à fœtus, la croissance en masse (plus de 3 000 fois en 30 semaines) et les grandes étapes. Convertis les SA en semaines de développement.",
  aRetenir: "En France, on compte la grossesse en semaines d'aménorrhée (SA), à partir du début des dernières règles : la fécondation a lieu vers 2 SA. L'embryon devient un fœtus à 10 SA, quand l'organogenèse est terminée : après cela, les organes grandissent et mûrissent. La croissance en masse est surtout tardive : environ la moitié du poids de naissance (1 700 g sur 3 400 g) se gagne après 32 SA.",
  piege: "Un embryon n'est pas un « petit adulte » : à 8 SA il mesure 1,6 cm (de la tête au bassin) et pèse environ 1 g. Il ne respire pas par les poumons : le placenta assure les échanges. Valeurs moyennes arrondies ; la taille est mesurée tête–bassin avant 20 SA, tête–talon ensuite.",
  build: function(k, S){
    var c = k.canvas(520), pal = S.draw.palette, D = S.draw;
    var sa = k.slider("Semaines d'aménorrhée (SA)", 4, 41, 1, 12, "SA");
    var ro = k.readouts(["Semaines de développement", "Stade", "Taille", "Masse"]);
    var nt = k.note("", "");
    var geo = {}, drag = false;
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){ if (t === "down") drag = p.y > geo.gy; if (drag && (t === "down" || t === "drag") && geo.ax){ sa.set(Math.max(4, Math.min(41, Math.round(geo.ax.ix(p.x))))); k.redraw(); } if (t === "up") drag = false; });
    var FRUIT = [[4, "graine de pavot"], [6, "lentille"], [8, "framboise"], [10, "prune"], [12, "citron"], [16, "avocat"], [20, "banane"], [24, "épi de maïs"], [28, "aubergine"], [32, "ananas"], [36, "melon"], [40, "pastèque"]];
    function fruit(w){ var f = FRUIT[0]; FRUIT.forEach(function(e){ if (w >= e[0]) f = e; }); return f[1]; }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, w = Math.min(sa.value, 40), g = grow(w), emb = sa.value < 10, sh = 280;
      /* ---------- scène : utérus ---------- */
      D.rrect(c, 8, 8, W - 16, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh); bg.addColorStop(0, "#fdf1ee"); bg.addColorStop(1, "#f8dcd6"); ctx.fillStyle = bg; ctx.fill();
      var rw = 84, cx = rw + (W - rw) / 2 + 4, cy = 8 + sh / 2 + 6, ru = Math.min((W - rw - 40) / 2, sh / 2 - 12);
      /* taille de la cavité : croît avec la grossesse */
      var cav = 0.32 + 0.68 * Math.min(1, (g.len > 0 ? Math.sqrt(g.len / 51) : 0.05));
      ctx.save(); D.rrect(c, 8, 8, W - 16, sh, 12); ctx.clip();
      ctx.beginPath(); ctx.ellipse(cx, cy, ru * (0.55 + 0.45 * cav), ru * (0.6 + 0.4 * cav), 0, 0, 7); ctx.fillStyle = "#f2b8ad"; ctx.fill(); ctx.strokeStyle = "#d98a7b"; ctx.lineWidth = 5; ctx.stroke();
      var rr = ru * (0.46 + 0.42 * cav);
      ctx.beginPath(); ctx.ellipse(cx, cy, rr * 0.92, rr * 0.98, 0, 0, 7); var ag = ctx.createRadialGradient(cx, cy, 4, cx, cy, rr); ag.addColorStop(0, "#e9f4fb"); ag.addColorStop(1, "#bcdcf0"); ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = "#8cbbd8"; ctx.lineWidth = 2; ctx.stroke();
      /* placenta */
      ctx.beginPath(); ctx.ellipse(cx + rr * 0.55, cy - rr * 0.62, rr * 0.34, rr * 0.2, -0.6, 0, 7); ctx.fillStyle = "#b3392b"; ctx.fill();
      D.text(c, "placenta", cx + rr * .78, cy - rr * 1.02, {size: 10.5, color: "#8a2a1a", weight: 800});
      /* fœtus : taille d'affichage = fraction du rayon de la cavité */
      var Lpx = Math.max(7, rr * 1.5 * Math.pow(Math.max(g.len, 0.2) / 51, 0.42) + 4), headF = emb ? 0.42 : 0.28 - 0.04 * ((w - 10) / 30);
      var hr = Lpx * headF * 0.52, bx = cx - Lpx * 0.1, by = cy + Lpx * 0.12;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.3);
      var skin = emb ? "#f0aaa0" : "#f4bfb2", edge = "#c9695b"; ctx.fillStyle = skin; ctx.strokeStyle = edge; ctx.lineWidth = Math.max(1, Lpx / 60);
      /* cordon ombilical vers le placenta */
      ctx.restore();
      ctx.strokeStyle = "#e4a64e"; ctx.lineWidth = Math.max(2, Lpx / 16); ctx.beginPath(); ctx.moveTo(bx + Lpx * .05, by); ctx.bezierCurveTo(bx + Lpx * .5, by - Lpx * .1, cx + rr * .35, cy - rr * .3, cx + rr * .52, cy - rr * .58); ctx.stroke();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.3); ctx.fillStyle = skin; ctx.strokeStyle = edge; ctx.lineWidth = Math.max(1, Lpx / 60);
      /* corps (courbé) */
      ctx.beginPath(); ctx.ellipse(0, 0, Lpx * .34, Lpx * .22, 0, 0, 7); ctx.fill(); ctx.stroke();
      /* tête */
      ctx.beginPath(); ctx.arc(-Lpx * .36, -Lpx * .05, hr * 1.05, 0, 7); ctx.fill(); ctx.stroke();
      /* queue (embryon) */
      if (w < 9){ ctx.beginPath(); ctx.moveTo(Lpx * .3, Lpx * .08); ctx.quadraticCurveTo(Lpx * .5, Lpx * .2, Lpx * .44, Lpx * .02); ctx.lineWidth = Math.max(2, Lpx / 22); ctx.stroke(); ctx.lineWidth = Math.max(1, Lpx / 60); }
      /* membres */
      if (w >= 6){ var lm = Lpx * (w < 8 ? .1 : w < 12 ? .16 : .22); ctx.lineCap = "round"; ctx.lineWidth = Math.max(2.5, Lpx / 17); ctx.strokeStyle = skin;
        ctx.beginPath(); ctx.moveTo(-Lpx * .18, Lpx * .14); ctx.lineTo(-Lpx * .18 + lm * .5, Lpx * .14 + lm); ctx.stroke(); ctx.beginPath(); ctx.moveTo(Lpx * .12, Lpx * .18); ctx.lineTo(Lpx * .12 + lm * .6, Lpx * .18 + lm); ctx.stroke(); ctx.beginPath(); ctx.moveTo(Lpx * .26, Lpx * .12); ctx.lineTo(Lpx * .3 + lm * .5, Lpx * .12 + lm * .9); ctx.stroke(); ctx.strokeStyle = edge; ctx.lineWidth = Math.max(1, Lpx / 60); }
      /* œil / oreille */
      ctx.fillStyle = "#6b2a1f"; ctx.beginPath(); ctx.arc(-Lpx * .36 - hr * .35, -Lpx * .08, Math.max(1, hr * (w < 9 ? .18 : .1)), 0, 7); ctx.fill();
      ctx.restore();
      ctx.restore();
      D.text(c, "liquide amniotique", cx - rr * .78, cy + rr * .98, {size: 10, color: "#3a7ba6", weight: 700});
      D.display(c, (sa.value) + " SA", 52, 36, {w: 84, h: 44, caption: "grossesse", size: 18});
      D.label(c, emb ? "EMBRYON" : "FŒTUS", 52, 72, {color: emb ? pal.amber : pal.violet, size: 11});
      D.text(c, "≈ " + fruit(sa.value), cx, 22, {size: 12, color: "#8a2a1a", weight: 800});
      /* règle verticale en vraie proportion (0–55 cm) */
      var rt = 98, rb = sh - 6, rxx = 40, hp = (rb - rt) * g.len / 55;
      D.line(c, rxx + 18, rt, rxx + 18, rb, "#8a95a3", 2); for (var m = 0; m <= 55; m += 5){ var yy = rb - (rb - rt) * m / 55; D.line(c, rxx + 14, yy, rxx + 22, yy, "#8a95a3", 1.5); if (m % 10 === 0) D.text(c, m, rxx + 33, yy, {size: 10, color: pal.grey, weight: 700}); }
      D.rrect(c, rxx - 8, rb - Math.max(3, hp), 22, Math.max(3, hp), 6); ctx.fillStyle = "rgba(192,50,29,.35)"; ctx.fill(); ctx.strokeStyle = pal.red; ctx.lineWidth = 2; ctx.stroke();
      D.text(c, "cm", rxx + 18, rt - 8, {size: 10, color: pal.grey, weight: 700});
      /* ---------- frise de masse ---------- */
      var gy = sh + 22; geo.gy = gy - 6;
      D.panel(c, 8, gy - 4, W - 16, H - gy - 4, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 4, x1: 41, y0: 0, y1: 3500, xl: "SA  ·  glisse le repère", stepX: 4, stepY: 1000, t: gy + 16, b: 36, l: 46, r: 18});
      geo.ax = ax; D.text(c, "masse (g)", 16, gy + 6, {size: 11, color: pal.grey, align: "left"});
      var pts = [], x; for (x = 4; x <= 40; x += 0.5) pts.push([x, grow(x).w]);
      ctx.fillStyle = "rgba(98,54,196,.09)"; ctx.fillRect(ax.X(4), ax.T, ax.X(10) - ax.X(4), ax.B - ax.T); D.text(c, "embryon", ax.X(7), ax.T + 10, {size: 10.5, color: pal.violet, weight: 800}); D.text(c, "fœtus", ax.X(25), ax.T + 10, {size: 10.5, color: pal.violet, weight: 800});
      D.area(c, ax, function(xx){ return grow(xx).w; }, 4, w, pal.violet, .16);
      B5.poly(c, ax, pts, pal.violet, 3);
      EVT.forEach(function(e){ if (e[0] <= 40) D.dot(c, ax.X(e[0]), ax.Y(grow(e[0]).w), 3.4, e[0] <= sa.value ? pal.amber : "#c9ced6"); });
      D.line(c, ax.X(sa.value), ax.T, ax.X(sa.value), ax.B, pal.ink, 1.3, [5, 4]); D.glow(c, ax.X(w), ax.Y(g.w), 18, pal.red, .5); D.dot(c, ax.X(w), ax.Y(g.w), 7, pal.red);
      var ev = EVT[0]; EVT.forEach(function(e){ if (sa.value >= e[0]) ev = e; });
      var st = sa.value < 10 ? "embryon" : "fœtus";
      ro.set(0, (sa.value - 2) + " sem."); ro.set(1, st); ro.set(2, g.len < 0.1 ? "< 1 mm" : S.fmt(g.len, 1) + " cm" + (sa.value < 20 ? " (tête–bassin)" : " (tête–talon)")); ro.set(3, g.w < 0.1 ? "< 0,1 g" : g.w < 10 ? S.fmt(g.w, 1) + " g" : S.fmt(g.w, 0) + " g");
      nt.set(ev[1] + "." + (sa.value >= 20 && sa.value <= 21 ? " Note : à partir de 20 SA on mesure de la tête au talon, d'où le saut de taille." : ""), "ok");
    });
  }
});

/* ---------- placenta ---------- */
function sat(P, p50){ var n = 2.7, a = Math.pow(P, n), b = Math.pow(p50, n); return a / (a + b); }
SFA.sim({
  id: "b5-c10-placenta", ch: "c10", tag: "Échanges",
  titre: "Le placenta : diffusion de l'oxygène et hémoglobine fœtale",
  resume: "Villosité choriale : surface, épaisseur, PO₂ des deux sangs, CO → flux d'O₂ et saturation des hémoglobines.",
  but: "Le sang de la mère baigne les villosités ; le sang du fœtus circule dans leurs capillaires : l'O₂ diffuse à travers la barrière sans que les sangs se mélangent. Règle la surface et l'épaisseur, et glisse les points des deux courbes de saturation pour changer les PO₂. Défi : avec une barrière d'au moins 15 µm (placenta abîmé), obtiens un flux d'au moins 100 % et une saturation fœtale d'au moins 70 %.",
  aRetenir: "Les échanges respectent la loi de diffusion : flux ≈ surface × différence de pression / épaisseur. Plus la surface est grande, la barrière fine, le gradient fort, plus le flux est élevé. L'hémoglobine fœtale a plus d'affinité pour l'O₂ que l'hémoglobine maternelle (courbe décalée vers la gauche) : à PO₂ égale, elle capte davantage d'O₂.",
  piege: "Le sang de la mère et celui du fœtus ne se mélangent pas (ils sont séparés par la barrière placentaire, sauf accident). Le fœtus ne respire pas par ses poumons : le sang oxygéné arrive par la veine ombilicale. Modèle simplifié : P50 = 27 mmHg (HbA) et 19 mmHg (HbF), exposant 2,7.",
  build: function(k, S){
    var c = k.canvas(590), pal = S.draw.palette, D = S.draw;
    var sf = k.slider("Surface d'échange du placenta", 2, 14, 1, 12, "m²");
    var ep = k.slider("Épaisseur de la barrière", 2, 25, 1, 5, "µm");
    var pm = k.slider("PO₂ du sang maternel (espace intervilleux)", 25, 60, 1, 40, "mmHg");
    var pf = k.slider("PO₂ du sang fœtal à la sortie du placenta", 12, 40, 1, 30, "mmHg");
    var co = k.slider("Monoxyde de carbone (tabagisme) : Hb fœtale occupée", 0, 15, 1, 0, "%");
    var ro = k.readouts(["Flux d'O₂ (référence = 100 %)", "Saturation mère (HbA)", "Saturation fœtus (HbF)", "O₂ transporté (fœtus)"]);
    var nt = k.note("", "");
    var an = 0, geo = {}, drag = 0, rnd = B5.rng(12), Q = [], i;
    for (i = 0; i < 60; i++) Q.push({o: rnd(), u: rnd(), v: rnd()});
    var lp = k.loop(function(dt){ an += dt; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){ drag = 0; if (geo.ax && p.y > geo.gy){ var dM = Math.abs(p.x - geo.ax.X(pm.value)), dF = Math.abs(p.x - geo.ax.X(pf.value)); drag = dM <= dF ? 1 : 2; } }
      if (drag && (t === "down" || t === "drag")){ var v = Math.round(geo.ax.ix(p.x)); if (drag === 1) pm.set(B5.cl(v, 25, 60)); else pf.set(B5.cl(v, 12, 40)); }
      if (t === "up") drag = 0;
    });
    k.draw(function(){
      var sM = sat(pm.value, 27), sF = sat(pf.value, 19), flux = Math.max(0, (sf.value / 12) * ((pm.value - pf.value) / 10) / (ep.value / 5) * 100);
      var cM = 1.34 * 12.5 * sM + 0.003 * pm.value, cF = (1.34 * 16 * sF + 0.003 * pf.value) * (1 - co.value / 100);
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 262;
      /* espace intervilleux : sang maternel */
      D.rrect(c, 6, 6, W - 12, sh, 12); var gm = ctx.createLinearGradient(0, 40, 0, sh); gm.addColorStop(0, "#f7c6c0"); gm.addColorStop(1, "#ef9f95"); ctx.fillStyle = gm; ctx.fill();
      ctx.save(); D.rrect(c, 6, 6, W - 12, sh, 12); ctx.clip();
      var sw = Math.min(W - 150, 330), x0 = 6;
      for (i = 0; i < 18; i++){ var q = Q[i], rx = x0 + 10 + ((q.o * sw + an * 10 * (0.5 + q.v)) % sw), ry = 60 + q.u * (sh - 80); ctx.fillStyle = "rgba(192,50,29,.45)"; ctx.beginPath(); ctx.ellipse(rx, ry, 7, 4.5, q.v * 3, 0, 6.283); ctx.fill(); }
      /* plaque choriale (côté fœtus) */
      ctx.fillStyle = "#e2d6f2"; ctx.fillRect(6, 6, W - 12, 34); ctx.strokeStyle = "#9a7bb8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(6, 40); ctx.lineTo(W - 6, 40); ctx.stroke();
      ctx.restore();
      D.text(c, "côté fœtus : cordon ombilical ↑", 16, 22, {align: "left", size: 10.5, color: "#5a3f8a", weight: 800});
      /* villosité choriale */
      var vx = 6 + sw * 0.5, vw = Math.min(64, sw * 0.24), vtop = 40, vbot = sh - 38, bt = 3 + (ep.value - 2) / 23 * 13;
      function finger(off){ ctx.beginPath(); ctx.moveTo(vx - vw + off, vtop); ctx.lineTo(vx - vw + off, vbot - vw + off); ctx.arc(vx, vbot - vw + off, vw - off, Math.PI, 0, true); ctx.lineTo(vx + vw - off, vtop); ctx.closePath(); }
      finger(0); ctx.fillStyle = "#c9a6d9"; ctx.fill(); ctx.strokeStyle = "#7a4f96"; ctx.lineWidth = 2; ctx.stroke();
      finger(bt); ctx.fillStyle = "#f4ecf8"; ctx.fill();
      D.text(c, "barrière " + ep.value + " µm", vx - vw - 4, vbot - 20, {size: 9.5, color: "#5a3f8a", weight: 800, align: "right"});
      /* capillaire fœtal en boucle */
      var cw = Math.max(6, (vw - bt) * 0.28), cl = vx - (vw - bt) * 0.45, cr = vx + (vw - bt) * 0.45, cb = vbot - vw * 0.6;
      ctx.strokeStyle = "#9b3b6b"; ctx.lineWidth = cw + 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cl, vtop - 8); ctx.lineTo(cl, cb); ctx.arc(vx, cb, (cr - cl) / 2, Math.PI, 0, true); ctx.lineTo(cr, vtop - 8); ctx.stroke();
      ctx.strokeStyle = "rgb(" + Math.round(150 + 60 * sF) + ",60," + Math.round(140 - 40 * sF) + ")"; ctx.lineWidth = cw; ctx.beginPath(); ctx.moveTo(cl, vtop - 8); ctx.lineTo(cl, cb); ctx.arc(vx, cb, (cr - cl) / 2, Math.PI, 0, true); ctx.lineTo(cr, vtop - 8); ctx.stroke();
      D.arrow(c, cl, vtop + 22, cl, vtop + 44, "#fff", 1.6); D.arrow(c, cr, vtop + 44, cr, vtop + 22, "#fff", 1.6);
      D.text(c, "sang fœtal", vx + vw + 6, vtop + 12, {size: 9.5, color: "#5a3f8a", weight: 800, align: "left"});
      /* O₂ maternel, diffusion, O₂ fœtal */
      var nO = Math.round(pm.value / 60 * 26);
      for (i = 0; i < nO; i++){ var q2 = Q[i + 20], ox = x0 + 14 + ((q2.u * sw + an * 14 * (0.4 + q2.o)) % (sw - 10)), oy = 52 + q2.v * (sh - 70); if (Math.abs(ox - vx) < vw + 6 && oy > vtop && oy < vbot + 6) continue; B5.circ(c, ox, oy, 2.8, "#2f7fd1", "#fff", 0.8); }
      var nd = Math.round(B5.cl(flux / 200, 0, 1) * 10);
      for (i = 0; i < nd; i++){ var q3 = Q[i + 40], fdif = (q3.o + an * 0.7) % 1, side = i % 2 ? 1 : -1, yy = vtop + 40 + q3.u * (vbot - vw - vtop - 40), xa = vx + side * (vw + 14), xb = side > 0 ? cr : cl; B5.circ(c, xa + (xb - xa) * fdif, yy, 2.8, "#2f7fd1", "#fff", 0.8); }
      var nfo = Math.round(sF * 10);
      for (i = 0; i < nfo; i++){ var fo = (Q[i].u + an * 0.25) % 1, py = cb - fo * (cb - vtop + 8); B5.circ(c, cr, py, 2.6, "#2f7fd1", "#fff", 0.8); }
      var nco = Math.round(co.value / 15 * 5);
      for (i = 0; i < nco; i++){ var fc = (Q[i + 10].v + an * 0.25) % 1, pyc = cb - fc * (cb - vtop + 8); B5.circ(c, cl, pyc, 3, "#5f6b7a", "#fff", 0.8); }
      if (nco) D.text(c, "CO", cl - cw - 8, cb - 20, {size: 9.5, color: "#3a4656", weight: 900, align: "right"});
      D.text(c, "sang maternel", x0 + 14, sh - 22, {align: "left", size: 10, color: "#8a1d10", weight: 800});
      D.text(c, "• O₂", x0 + 14, sh - 8, {align: "left", size: 10, color: "#2f7fd1", weight: 900});
      /* panneau de mesures */
      var px = 6 + sw + 8, pw = W - px - 14;
      D.panel(c, px, 60, pw, sh - 66, {shadow: false, fill: "rgba(255,255,255,.93)"});
      D.text(c, "Flux d'O₂ : " + S.fmt(flux, 0) + " %", px + pw / 2, 76, {size: 11, color: flux < 70 ? pal.red : pal.green, weight: 900});
      D.rrect(c, px + 10, 86, pw - 20, 12, 6); ctx.fillStyle = "#e3e7ed"; ctx.fill(); var fw = (pw - 20) * B5.cl(flux / 200, 0, 1); if (fw > 1){ D.rrect(c, px + 10, 86, Math.max(6, fw), 12, 6); ctx.fillStyle = flux < 70 ? pal.red : pal.green; ctx.fill(); }
      D.line(c, px + 10 + (pw - 20) / 2, 82, px + 10 + (pw - 20) / 2, 102, pal.ink, 1.4); D.text(c, "100 %", px + pw / 2, 110, {size: 9, color: pal.grey});
      D.display(c, S.fmt(sM * 100, 0) + " %", px + pw / 2, 142, {w: Math.min(110, pw - 12), h: 38, size: 14, caption: "sat. mère (HbA)", color: "#a31d0e"});
      D.display(c, S.fmt(sF * 100, 0) + " %", px + pw / 2, 186, {w: Math.min(110, pw - 12), h: 38, size: 14, caption: "sat. fœtus (HbF)", color: "#5a3f8a"});
      D.text(c, "O₂ fœtal : " + S.fmt(cF, 1) + " mL/dL", px + pw / 2, 224, {size: 9.5, color: "#5a3f8a", weight: 800});
      /* ---------- courbes de saturation ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 80, y0: 0, y1: 100, xl: "PO₂ (mmHg) · glisse les points", stepX: 10, stepY: 25, t: gy + 24, b: 34, l: 40, r: 16}); geo.ax = ax;
      D.text(c, "saturation de l'hémoglobine (%)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(36,119,90,.08)"; ctx.fillRect(ax.X(pf.value), ax.T, ax.X(Math.max(pf.value, pm.value)) - ax.X(pf.value), ax.B - ax.T);
      if (pm.value > pf.value) D.text(c, "gradient " + (pm.value - pf.value) + " mmHg", (ax.X(pm.value) + ax.X(pf.value)) / 2, ax.B - 10, {size: 9.5, color: pal.green});
      var a = [], b = [], x;
      for (x = 0; x <= 80; x += 1){ a.push([x, 100 * sat(x, 27)]); b.push([x, 100 * sat(x, 19)]); }
      B5.poly(c, ax, a, pal.red, 2.6); B5.poly(c, ax, b, pal.violet, 2.6);
      D.legend(c, [[pal.red, "HbA (mère)"], [pal.violet, "HbF (fœtus)"]], ax.R - 2, ax.Y(42), {align: "right"});
      D.line(c, ax.X(pm.value), ax.Y(0), ax.X(pm.value), ax.Y(100 * sM), pal.red, 1, [3, 3]); D.line(c, ax.X(pf.value), ax.Y(0), ax.X(pf.value), ax.Y(100 * sF), pal.violet, 1, [3, 3]);
      D.dot(c, ax.X(pm.value), ax.Y(100 * sM), 8, pal.red); D.dot(c, ax.X(pf.value), ax.Y(100 * sF), 8, pal.violet);
      ro.set(0, pm.value > pf.value ? S.fmt(flux, 0) + " %" : "nul ou inversé"); ro.set(1, S.fmt(sM * 100, 0) + " %"); ro.set(2, S.fmt(sF * 100, 0) + " %"); ro.set(3, S.fmt(cF, 1) + " mL / 100 mL");
      var defi = ep.value >= 15 && flux >= 100 && sF >= 0.7;
      if (pm.value <= pf.value) nt.set("Pas de gradient de pression (PO₂ maternelle ≤ fœtale) : l'O₂ ne diffuse plus de la mère vers le fœtus.", "warn");
      else if (defi) nt.set("Défi réussi : malgré une barrière de " + ep.value + " µm, flux de " + S.fmt(flux, 0) + " % et HbF saturée à " + S.fmt(sF * 100, 0) + " %. Il a fallu une grande surface et un fort gradient : c'est le compromis de la diffusion.", "ok");
      else if (flux < 70) nt.set("Flux réduit à " + S.fmt(flux, 0) + " % de la référence : surface trop petite, barrière trop épaisse ou gradient trop faible (hypoxie fœtale possible).", "warn");
      else nt.set("À PO₂ du fœtus de " + pf.value + " mmHg, l'HbF est saturée à " + S.fmt(sF * 100, 0) + " % alors que l'HbA le serait à " + S.fmt(sat(pf.value, 27) * 100, 0) + " % : l'hémoglobine fœtale capte mieux l'O₂ à faible pression." + (co.value > 0 ? " Le CO occupe " + co.value + " % de l'Hb fœtale : moins d'O₂ transporté." : "") + (ep.value < 15 ? " Défi : épaissis la barrière à 15 µm ou plus et compense." : ""), "ok");
    });
  }
});

/* ---------- embryon et fœtus dessinés en planche (communs au chapitre) ---------- */
var PL_EDGE = "#8f7566";
function plGrad(ctx, x, y, r){ var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.25); g.addColorStop(0, "#f1e4dc"); g.addColorStop(1, "#d2b7a8"); return g; }
/* plusieurs formes (fonctions qui tracent un chemin) réunies sous un seul contour fin */
function plShapes(ctx, shapes, fill, lw){
  ctx.save(); ctx.lineJoin = "round"; ctx.strokeStyle = PL_EDGE; ctx.lineWidth = (lw || 1.1) * 2;
  shapes.forEach(function(s){ s(); ctx.stroke(); }); ctx.fillStyle = fill; shapes.forEach(function(s){ s(); ctx.fill(); }); ctx.restore();
}
/* bâtonnet effilé (membre) */
function plCap(ctx, x1, y1, x2, y2, r1, r2){ var a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.arc(x1, y1, r1, a + Math.PI / 2, a - Math.PI / 2); ctx.arc(x2, y2, r2, a - Math.PI / 2, a + Math.PI / 2); ctx.closePath(); }
/* embryon de profil, semaines 3,5 à 8,5 après la fécondation ; le ventre regarde vers la droite */
function embryo(c, w, cx, cy, Rb, o){
  o = o || {}; var ctx = c.ctx, A = {}, I = B5.interp;
  var DEL = I([[3.5, 250], [5, 245], [8, 215]], w) * Math.PI / 180, a0 = (o.a0 === undefined ? -0.15 : o.a0) * Math.PI;
  var hr = I([[3.5, 0.4], [5, 0.58], [8, 0.72]], w) * Rb, th = I([[3.5, 0.3], [5, 0.47], [8, 0.52]], w) * Rb, send = I([[6, 1], [8.5, 0.8]], w);
  function sp(s){ var a = a0 - s * DEL; return {x:cx + Rb * Math.cos(a), y:cy + Rb * Math.sin(a), nx:Math.cos(a), ny:Math.sin(a), tx:Math.sin(a), ty:-Math.cos(a)}; }
  function rad(s){ var k = s < 0.5 ? 1 : Math.max(0.1, 1 - (s - 0.5) / (send - 0.5) * 0.9); return th * k; }
  var N = 46, Lp = [], Rp = [], i;
  for (i = 0; i <= N; i++){ var s = 0.05 + (send - 0.05) * i / N, p = sp(s), r = rad(s); Lp.push([p.x + p.nx * r, p.y + p.ny * r]); Rp.push([p.x - p.nx * r, p.y - p.ny * r]); }
  var p0 = sp(0.03), hcx = p0.x - p0.tx * hr * 0.45 - p0.nx * hr * 0.05, hcy = p0.y - p0.ty * hr * 0.45 - p0.ny * hr * 0.05;
  var hp = sp(0.2), hrr = rad(0.2), hx = hp.x - hp.nx * hrr * 0.95, hy = hp.y - hp.ny * hrr * 0.95, hs = hrr * I([[3.5, 0.5], [5, 0.62], [8, 0.45]], w);
  var lv = sp(0.36), lr = rad(0.36), lx = lv.x - lv.nx * lr * 0.9, ly = lv.y - lv.ny * lr * 0.9, ls = lr * I([[4.5, 0], [5.5, 0.45], [8, 0.4]], w);
  var shapes = [function(){ ctx.beginPath(); ctx.moveTo(Lp[0][0], Lp[0][1]); for (var q = 1; q <= N; q++) ctx.lineTo(Lp[q][0], Lp[q][1]); for (q = N; q >= 0; q--) ctx.lineTo(Rp[q][0], Rp[q][1]); ctx.closePath(); },
    function(){ ctx.beginPath(); ctx.arc(hcx, hcy, hr, 0, 7); }, function(){ ctx.beginPath(); ctx.arc(hx, hy, hs, 0, 7); }];
  if (ls > 1) shapes.push(function(){ ctx.beginPath(); ctx.arc(lx, ly, ls, 0, 7); });
  plShapes(ctx, shapes, plGrad(ctx, cx - Rb * 0.3, cy - Rb * 0.3, Rb * 1.4));
  /* relief : renflement cardiaque plus rosé, somites, arcs pharyngiens */
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = "#c98a84"; ctx.beginPath(); ctx.arc(hx, hy, hs * 0.72, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(143,117,102,.45)"; ctx.lineWidth = 1;
  if (w < 7.5) for (i = 4; i < 26; i++){ var ss = 0.1 + i * 0.028; if (ss > send - 0.05) break; var q = sp(ss), rq = rad(ss); ctx.beginPath(); ctx.moveTo(q.x + q.nx * rq * 0.45, q.y + q.ny * rq * 0.45); ctx.lineTo(q.x + q.nx * rq * 0.85, q.y + q.ny * rq * 0.85); ctx.stroke(); }
  if (w < 6.5) for (i = 0; i < 3; i++){ var pa = sp(0.06 + i * 0.035), ra = rad(0.06 + i * 0.035); ctx.beginPath(); ctx.arc(pa.x - pa.nx * ra * 0.75, pa.y - pa.ny * ra * 0.75, ra * 0.25, 0, 7); ctx.stroke(); }
  ctx.restore();
  A.heart = {x:hx, y:hy};
  /* vésicule optique (pas de pupille), placode de l'oreille */
  var fx = -p0.nx * 0.5 + p0.tx * 0.85, fy = -p0.ny * 0.5 + p0.ty * 0.85, fn = Math.hypot(fx, fy); fx /= fn; fy /= fn;
  var ex = hcx + fx * hr * 0.42, ey = hcy + fy * hr * 0.42;
  if (w >= 4.5){ ctx.save(); ctx.fillStyle = w >= 6.5 ? "rgba(150,110,95,.45)" : "rgba(255,255,255,.45)"; ctx.strokeStyle = "rgba(143,117,102,.8)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, ey, hr * 0.17, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  A.eye = {x:ex, y:ey};
  var ox = hcx - fx * hr * 0.15 + p0.nx * hr * 0.1, oy = hcy + hr * 0.35;
  if (w >= 5){ ctx.save(); ctx.strokeStyle = "rgba(143,117,102,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ox, oy, hr * 0.12, -1.3, 2.2); ctx.stroke(); ctx.restore(); }
  A.ear = {x:ox, y:oy}; A.brain = {x:hcx + p0.nx * hr * 0.3, y:hcy + p0.ny * hr * 0.3}; A.palate = {x:hcx + fx * hr * 0.78, y:hcy + fy * hr * 0.78};
  /* membres : bourgeons sur le flanc, puis palettes et rayons des doigts */
  function limb(s, L, lower){
    if (L < 1) return null;
    var p = sp(s), r = rad(s), bx = p.x - p.nx * r * 0.05, by = p.y - p.ny * r * 0.05;
    var dx = -p.nx * 0.55 + p.tx * 0.83, dy = -p.ny * 0.55 + p.ty * 0.83, n = Math.hypot(dx, dy); dx /= n; dy /= n;
    var ex2 = bx + dx * L, ey2 = by + dy * L, wd = Math.max(3, r * 0.42);
    plShapes(ctx, [function(){ plCap(ctx, bx, by, ex2, ey2, wd, wd * (w >= 6 ? 1.15 : 0.8)); }], plGrad(ctx, bx, by, L));
    if (w >= 7){ ctx.save(); ctx.strokeStyle = "rgba(143,117,102,.6)"; ctx.lineWidth = 1; var ang = Math.atan2(dy, dx); for (var f = -2; f <= 2; f++){ var aa = ang + f * 0.3; ctx.beginPath(); ctx.moveTo(ex2 + Math.cos(aa) * wd * 0.3, ey2 + Math.sin(aa) * wd * 0.3); ctx.lineTo(ex2 + Math.cos(aa) * wd * 1.05, ey2 + Math.sin(aa) * wd * 1.05); ctx.stroke(); } ctx.restore(); }
    return {x:(bx + ex2) / 2, y:(by + ey2) / 2};
  }
  var cs = sp(0.52), cr2 = rad(0.52); A.cord = {x:cs.x - cs.nx * cr2 * 0.95, y:cs.y - cs.ny * cr2 * 0.95};
  if (o.beforeLimbs) o.beforeLimbs(A.cord);
  var LU = I([[4.3, 0], [5, 0.22], [6, 0.4], [8, 0.62]], w) * Rb, LL = I([[4.7, 0], [5.5, 0.2], [6.5, 0.36], [8, 0.56]], w) * Rb;
  var lu = limb(0.31, LU, false), ll = limb(0.74 * send, LL, true);
  A.limbs = lu || sp(0.31);
  var gp = sp(0.8 * send), gr = rad(0.8 * send); A.genital = {x:gp.x - gp.nx * gr * 0.9, y:gp.y - gp.ny * gr * 0.9};
  A.head = {x:hcx, y:hcy, r:hr};
  return A;
}
/* fœtus de profil (à partir de 8,5 semaines après la fécondation), sans traits du visage, ventre à droite */
function fetus(c, w, cx, cy, u, o){
  o = o || {}; var ctx = c.ctx, A = {}, ph = o.phase || 0;
  var hr = B5.interp([[8.5, 0.5], [12, 0.44], [16, 0.38]], w) * u, rot = -0.12 + 0.04 * Math.sin(ph);
  function P(x, y){ var X = x * u, Y = y * u; return {x:cx + X * Math.cos(rot) - Y * Math.sin(rot), y:cy + X * Math.sin(rot) + Y * Math.cos(rot)}; }
  var H = P(0.12, -0.5 + (0.5 - hr / u) * 0.6), T = P(-0.04, 0.2), chin = P(0.12 + hr / u * 0.72, -0.5 + hr / u * 0.55);
  var trx = 0.33 * u, try_ = 0.47 * u;
  /* membres éloignés (plus sombres, derrière) */
  var sh = P(0.12, -0.08), el = P(0.36, 0.12), ha = P(0.5, -0.08), hip = P(0.02, 0.5), kn = P(0.42, 0.38), ft = P(0.4, 0.76);
  var swing = 0.03 * Math.sin(ph * 1.3);
  ctx.save(); ctx.globalAlpha *= 0.85;
  plShapes(ctx, [function(){ plCap(ctx, sh.x - 4, sh.y, el.x - 6, el.y + 4, 0.07 * u, 0.06 * u); }, function(){ plCap(ctx, el.x - 6, el.y + 4, ha.x - 8, ha.y + 6, 0.06 * u, 0.05 * u); },
    function(){ plCap(ctx, hip.x - 4, hip.y, kn.x - 6, kn.y, 0.1 * u, 0.075 * u); }, function(){ plCap(ctx, kn.x - 6, kn.y, ft.x - 8, ft.y, 0.075 * u, 0.055 * u); }], "#cfb3a4");
  ctx.restore();
  /* tête, menton et tronc sous un seul contour */
  plShapes(ctx, [function(){ ctx.beginPath(); ctx.arc(H.x, H.y, hr, 0, 7); }, function(){ ctx.beginPath(); ctx.ellipse(chin.x, chin.y, hr * 0.3, hr * 0.24, rot, 0, 7); },
    function(){ ctx.beginPath(); ctx.ellipse(T.x, T.y, trx, try_, rot - 0.3, 0, 7); }, function(){ var n1 = P(0.06, -0.2); plCap(ctx, H.x - hr * 0.1, H.y + hr * 0.5, n1.x, n1.y, hr * 0.3, trx * 0.5); }],
    plGrad(ctx, H.x, H.y, u * 1.1));
  /* membres proches : bras replié, jambe fléchie */
  var el2 = P(0.38 + swing, 0.14), ha2 = P(0.52, -0.06 + swing), kn2 = P(0.44, 0.4), ft2 = P(0.44 + swing, 0.78);
  plShapes(ctx, [function(){ plCap(ctx, sh.x, sh.y, el2.x, el2.y, 0.075 * u, 0.06 * u); }, function(){ plCap(ctx, el2.x, el2.y, ha2.x, ha2.y, 0.06 * u, 0.055 * u); }], plGrad(ctx, el2.x, el2.y, 0.4 * u));
  plShapes(ctx, [function(){ plCap(ctx, hip.x, hip.y, kn2.x, kn2.y, 0.11 * u, 0.08 * u); }, function(){ plCap(ctx, kn2.x, kn2.y, ft2.x, ft2.y, 0.08 * u, 0.06 * u); },
    function(){ ctx.beginPath(); ctx.ellipse(ft2.x + 0.06 * u, ft2.y + 0.02 * u, 0.09 * u, 0.045 * u, rot, 0, 7); }], plGrad(ctx, kn2.x, kn2.y, 0.5 * u));
  A.heart = P(0.06, -0.02); A.brain = {x:H.x - hr * 0.1, y:H.y - hr * 0.25}; A.eye = {x:H.x + hr * 0.55, y:H.y - hr * 0.05}; A.ear = {x:H.x - hr * 0.05, y:H.y + hr * 0.2};
  A.palate = {x:chin.x - hr * 0.1, y:chin.y - hr * 0.15}; A.limbs = el2; A.genital = P(0.14, 0.58); A.cord = P(0.26, 0.3); A.head = {x:H.x, y:H.y, r:hr};
  return A;
}
/* cordon ombilical : torsade discrète */
function plCord(ctx, x1, y1, cx, cy, x2, y2, wd){
  ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = PL_EDGE; ctx.lineWidth = wd + 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
  ctx.strokeStyle = "#d9b2ad"; ctx.lineWidth = wd; ctx.stroke(); ctx.strokeStyle = "rgba(160,70,80,.45)"; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.restore();
}
/* utérus en coupe : paroi en dégradé et cavité */
function plUterus(ctx, x, y, rx, ry){
  ctx.save(); ctx.shadowColor = "rgba(110,40,40,.2)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
  var g = ctx.createRadialGradient(x, y, Math.min(rx, ry) * 0.75, x, y, Math.max(rx, ry)); g.addColorStop(0, "#e4b3aa"); g.addColorStop(1, "#bf8a82");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
  var g2 = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry) * 0.86); g2.addColorStop(0, "#f6e1dc"); g2.addColorStop(1, "#ecc7c0");
  ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.86, ry * 0.86, 0, 0, 7); ctx.fill();
}
/* placenta en volume (disque lobé) posé sur la paroi, centré à l'angle ang du sac (x, y, r) */
function plPlacenta(ctx, x, y, r, ang, span, th){
  ctx.save();
  var g = ctx.createRadialGradient(x + Math.cos(ang) * r, y + Math.sin(ang) * r, r * 0.05, x + Math.cos(ang) * r, y + Math.sin(ang) * r, r * span * 0.9);
  g.addColorStop(0, "#b4505c"); g.addColorStop(1, "#7d2b39");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r + th, ang - span / 2, ang + span / 2); ctx.arc(x, y, r - th * 0.15, ang + span / 2, ang - span / 2, true); ctx.closePath(); ctx.fill();
  /* lobes (cotylédons) */
  ctx.strokeStyle = "rgba(90,20,30,.45)"; ctx.lineWidth = 1;
  for (var i = 1; i < 6; i++){ var a = ang - span / 2 + span * i / 6; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * (r + th * 0.6), y + Math.sin(a) * (r + th * 0.6)); ctx.stroke(); }
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.beginPath(); ctx.arc(x, y, r + th * 0.25, ang - span / 2, ang + span / 2); ctx.arc(x, y, r, ang + span / 2, ang - span / 2, true); ctx.fill();
  ctx.restore();
}
/* poche amniotique (amnios) */
function plSac(ctx, x, y, rx, ry, col, lw){
  var g = ctx.createRadialGradient(x - rx * .3, y - ry * .35, 2, x, y, Math.max(rx, ry)); g.addColorStop(0, "rgba(244,249,252,.97)"); g.addColorStop(1, "rgba(214,230,240,.95)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = col || "#5d8fb8"; ctx.lineWidth = lw || 1.5; ctx.stroke();
}

/* ---------- tératogènes ---------- */
var ORG = [["Système nerveux", 3, 16, 3, 5], ["Cœur", 3, 8, 3, 6], ["Membres", 4, 8, 4, 6], ["Yeux", 4, 16, 5, 7], ["Oreilles", 4, 16, 5, 8], ["Palais", 6, 12, 6, 9], ["Organes génitaux ext.", 7, 16, 7, 9]];
var ORGL = ["Système nerveux", "Cœur", "Membres", "Yeux", "Oreilles", "Palais", "Organes génitaux"], ORGK = ["brain", "heart", "limbs", "eye", "ear", "palate", "genital"];
var AG = {
  a: {nom: "Alcool", col: "#7a4bb0", w: [1.0, 0.4, 0.1, 0.4, 0.1, 0.3, 0.1], txt: "L'alcool traverse le placenta : le système nerveux reste vulnérable toute la grossesse ; il n'existe pas de dose sûre connue."},
  r: {nom: "Rubéole (infection maternelle)", col: "#2a7f60", w: [0.6, 0.9, 0, 1.0, 1.0, 0, 0], txt: "Le virus de la rubéole atteint l'embryon : cataracte, surdité, malformation cardiaque, surtout en début de grossesse. La vaccination prévient."},
  t: {nom: "Thalidomide (médicament)", col: "#b85f0a", w: [0.1, 0.5, 1.0, 0.5, 0.7, 0, 0], win: {2: [3, 5]}, txt: "Le thalidomide (années 1950–60) a provoqué des malformations des membres : il agit sur une fenêtre étroite, ≈ semaines 3 à 5 après la fécondation pour les membres (cadre orange sur le calendrier)."},
  v: {nom: "Rétinoïdes (acné sévère)", col: "#b42318", w: [0.9, 0.8, 0, 0.5, 0.9, 0.5, 0], txt: "Ces dérivés de la vitamine A, très tératogènes, sont contre-indiqués pendant la grossesse (contraception obligatoire)."}
};
function sens(o, w, a){ var Wn = a && AG[a].win && AG[a].win[o]; if (Wn) return w >= Wn[0] && w <= Wn[1] ? 2 : 0; var O = ORG[o]; if (w < O[1] || w > O[2]) return 0; return (w >= O[3] && w <= O[4]) ? 2 : 1; }
function teraRisk(a, w, dose){ var A = AG[a], out = [], best = -1, bi = -1; for (var i = 0; i < ORG.length; i++){ var sc = sens(i, w, a) * A.w[i] * dose / 2; out.push(sc); if (sc > best){ best = sc; bi = i; } } return {sc:out, best:best, bi:bi}; }
/* prochaine fenêtre de vulnérabilité maximale d'un organe touché par l'agent, après la semaine w */
function teraNext(a, w){ var A = AG[a], best = null; for (var i = 0; i < ORG.length; i++){ if (!(A.w[i] > 0)) continue; var st = A.win && A.win[i] ? A.win[i][0] : ORG[i][3]; if (st > w && (!best || st < best[1])) best = [i, st]; } return best; }
SFA.sim({
  id: "b5-c10-teratogenes", ch: "c10", tag: "Périodes critiques",
  titre: "Tératogènes : tout dépend du moment",
  resume: "Agent, dose et semaine d'exposition → l'embryon de cette semaine et ses organes en formation à risque.",
  but: "Les semaines défilent : l'embryon grandit dans l'utérus, relié au placenta par le cordon. La substance passe du placenta à l'embryon et l'organe en formation le plus touché s'allume. Choisis une substance et une intensité d'exposition, puis glisse la semaine sur le calendrier du bas (en semaines après la fécondation) pour t'arrêter. Compare avec les fenêtres de vulnérabilité de chaque organe.",
  aRetenir: "Un tératogène est un agent qui perturbe le développement de l'embryon. L'effet dépend de la substance, de la dose et surtout du moment : un organe est vulnérable pendant sa formation (organogenèse, surtout entre les semaines 3 et 8 après la fécondation). Pendant les deux premières semaines (avant et pendant la nidation), c'est le « tout ou rien » : soit la grossesse s'interrompt, soit l'embryon se développe normalement.",
  piege: "« Une petite quantité ne peut pas faire de mal » est faux pour l'alcool (aucune dose sûre connue). Et le tératogène n'a pas le même effet à toutes les semaines : une exposition tardive à un médicament qui malforme le cœur n'a plus cet effet, mais peut affecter d'autres organes. Fenêtres de vulnérabilité simplifiées (d'après des schémas classiques d'embryologie), indices de risque qualitatifs (sur 100) ; l'embryon est dessiné agrandi.",
  build: function(k, S){
    var c = k.canvas(570), pal = S.draw.palette, D = S.draw;
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w0 = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return (w0 < 480 ? 650 : 570) / Math.max(260, w0); }}); c.resize(); } catch (e){}
    var ag = k.select("Agent", [["a", AG.a.nom], ["r", AG.r.nom], ["t", AG.t.nom], ["v", AG.v.nom]], "t");
    var w = k.slider("Semaine d'exposition (après fécondation)", 1, 16, 1, 5, "", function(){ demo = null; });
    var dose = k.slider("Intensité de l'exposition", 10, 100, 10, 80, "%");
    var ro = k.readouts(["Organe le plus à risque", "Indice de risque", "Période", "Prochaine fenêtre sensible"]);
    var nt = k.note("", "");
    var tm = 0, wv = 1, sel = -1, demo = 0, G = {}, rnd = B5.rng(3), PART = [], i;
    for (i = 0; i < 26; i++) PART.push({u: rnd(), s: 0.7 + rnd() * 0.6, o: rnd() - 0.5});
    /* démo : les semaines 1 à 16 défilent (1,2 s chacune) tant qu'on n'a pas touché à la semaine */
    var lp = k.loop(function(dt){ tm += dt; if (demo !== null){ demo = (demo + dt) % 21; w.set(Math.min(16, 1 + Math.floor(demo / 1.2))); } wv += (w.value - wv) * Math.min(1, dt * 5); if (Math.abs(w.value - wv) < 0.01) wv = w.value; k.redraw(); }); lp.play();
    k.button("▶ Faire défiler les semaines", function(){ demo = 0; });
    c.cv.style.touchAction = "none";
    var drag = false;
    c.pointer(function(t, p){
      if (t === "down"){
        drag = p.y > G.ty0 && p.x > G.X0 - 4;
        if (!drag && p.x < G.X0 && p.y > G.ty0){ var r = Math.floor((p.y - G.ry0) / G.rh); sel = r >= 0 && r < 7 ? (sel === r ? -1 : r) : -1; }
      }
      if (drag && (t === "down" || t === "drag")){ demo = null; var v = Math.round((p.x - G.X0) / G.cw + 0.5); w.set(Math.max(1, Math.min(16, v))); k.redraw(); }
      if (t === "up") drag = false;
    });
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, A = AG[ag.value], wk = w.value, R = teraRisk(ag.value, wk, dose.value);
      c.clear();
      var topH = H - 205; G.ty0 = topH;
      var bg = ctx.createLinearGradient(0, 0, 0, topH); bg.addColorStop(0, "#faf5f3"); bg.addColorStop(1, "#f1e6e3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, topH);
      /* poche à gauche, étiquettes à droite */
      var sr = ph ? Math.min((W - 165) / 2, topH * 0.33) : Math.min(topH * 0.34, W * 0.24), sx = ph ? sr + 16 : W * 0.33, sy = topH * 0.57;
      plUterus(ctx, sx, sy, sr * 1.3, sr * 1.24);
      var pa = 0.5, cpx, cpy;
      var anc = {}, bob = Math.sin(tm * 1.3) * 1.5;
      if (wv <= 2.5){
        var br = sr * 0.42, bx = sx + sr * 0.15, by = sy - sr * 1.07 + br * 0.75;
        ctx.save(); ctx.beginPath(); ctx.ellipse(sx, sy, sr * 1.3 * 0.86, sr * 1.24 * 0.86, 0, 0, 7); ctx.clip();
        var bg2 = ctx.createRadialGradient(bx - br * .3, by - br * .3, 2, bx, by, br); bg2.addColorStop(0, "#fbf3ef"); bg2.addColorStop(1, "#e3c9be");
        ctx.fillStyle = bg2; ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill(); ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#d8b6a8"; ctx.beginPath(); ctx.ellipse(bx - br * 0.2, by + br * 0.45, br * 0.45, br * 0.32, 0.2, 0, 7); ctx.fill(); ctx.stroke();
        ctx.restore();
        anc = {blast: {x: bx, y: by, r: br}};
        D.text(c, wk === 1 ? "blastocyste : il arrive dans l'utérus" : "blastocyste : il s'implante (nidation)", sx, by + br + 20, {size: 12, color: "#5a1f2c", weight: 800});
        D.text(c, "« tout ou rien »", sx, sy + sr * 0.2, {size: 18, color: "#5a1f2c", weight: 900});
        D.text(c, "pas encore d'organes :", sx, sy + sr * 0.2 + 24, {size: 12, color: "#5a1f2c", weight: 700});
        D.text(c, "l'œuf meurt ou se répare", sx, sy + sr * 0.2 + 40, {size: 12, color: "#5a1f2c", weight: 700});
      } else {
        plPlacenta(ctx, sx, sy, sr, pa, 1.25, sr * 0.16);
        plSac(ctx, sx, sy, sr, sr);
        cpx = sx + Math.cos(pa) * sr * 0.97; cpy = sy + Math.sin(pa) * sr * 0.97;
        var cordFn = function(a){ var mx = (cpx + a.x) / 2 + sr * 0.05, my = (cpy + a.y) / 2 + sr * 0.15; plCord(ctx, cpx, cpy, mx, my, a.x, a.y, Math.max(4, sr * 0.05)); G.cord = [cpx, cpy, mx, my, a.x, a.y]; };
        if (wv < 3.5){
          var dr = sr * 0.6, dx = sx - sr * 0.05, dy = sy + bob;
          ctx.fillStyle = "rgba(236,214,160,.9)"; ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(dx, dy + dr * 0.42, dr * 0.36, 0, 7); ctx.fill(); ctx.stroke();
          plShapes(ctx, [function(){ ctx.beginPath(); ctx.ellipse(dx, dy, dr, dr * 0.2, 0, 0, 7); }], plGrad(ctx, dx, dy, dr));
          ctx.strokeStyle = "rgba(143,117,102,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(dx - dr * 0.7, dy - 1); ctx.lineTo(dx + dr * 0.45, dy - 1); ctx.stroke();
          anc = {brain: {x: dx - dr * 0.35, y: dy - 2}, heart: {x: dx - dr * 0.8, y: dy + 3}, cord: {x: dx + dr * 0.95, y: dy}};
          ORGK.forEach(function(kk){ if (!anc[kk]) anc[kk] = {x: dx, y: dy}; });
          cordFn(anc.cord);
        } else if (wv < 8.6){
          var Rb = sr * B5.interp([[3.5, 0.62], [8, 0.54]], wv);
          anc = embryo(c, wv, sx - Rb * 0.18, sy - Rb * 0.05 + bob, Rb, {beforeLimbs: cordFn});
        } else {
          var Uf = sr * B5.interp([[9, 0.74], [16, 0.78]], wv);
          ctx.save(); ctx.globalAlpha = 0; var a1 = fetus(c, wv, sx - Uf * 0.22, sy + Uf * 0.02 + bob, Uf, {phase: tm}); ctx.restore();
          cordFn(a1.cord); anc = fetus(c, wv, sx - Uf * 0.22, sy + Uf * 0.02 + bob, Uf, {phase: tm});
        }
      }
      /* la substance : du placenta, par le cordon, jusqu'à l'organe le plus touché */
      var npart = Math.round(PART.length * dose.value / 100), target = R.best > 0 ? anc[ORGK[R.bi]] : null;
      for (i = 0; i < npart; i++){
        var P = PART[i], u = (P.u + tm * 0.22 * P.s) % 1, xx, yy;
        if (G.cord && wv > 2.5){
          var cd = G.cord;
          if (u < 0.65 || !target){ var v = Math.min(1, u / 0.65); xx = (1 - v) * (1 - v) * cd[0] + 2 * v * (1 - v) * cd[2] + v * v * cd[4]; yy = (1 - v) * (1 - v) * cd[1] + 2 * v * (1 - v) * cd[3] + v * v * cd[5]; }
          else { var v2 = (u - 0.65) / 0.35; xx = cd[4] + (target.x - cd[4]) * v2; yy = cd[5] + (target.y - cd[5]) * v2; }
        } else if (anc.blast){ var an = P.o * 5, rb = anc.blast.r; xx = anc.blast.x + Math.cos(an) * rb * (2 - 1.1 * u); yy = anc.blast.y - Math.abs(Math.sin(an)) * rb * (1.6 - 0.8 * u); }
        else continue;
        ctx.fillStyle = A.col; ctx.beginPath(); ctx.arc(xx, yy, 2.2, 0, 7); ctx.fill();
      }
      /* organes touchés : teinte douce + petit point ; le plus touché pulse en rouge. À droite : lui en grand + les 2 suivants */
      var lab = [];
      if (wv > 2.5) ORGK.forEach(function(kk, o){ var sc = R.sc[o], a = anc[kk]; if (!a || !(sc > 0 || sel === o)) return; lab.push({o: o, a: a, sc: sc}); });
      lab.sort(function(a, b){ return b.sc - a.sc; });
      var top3 = lab.slice(0, 3); if (sel >= 0 && !top3.some(function(l){ return l.o === sel; })){ var sl = lab.filter(function(l){ return l.o === sel; })[0]; if (sl) top3.push(sl); }
      lab.forEach(function(l){
        var best = l.o === R.bi && l.sc > 0, pu = 0.5 + 0.5 * Math.sin(tm * 4);
        ctx.save(); ctx.globalAlpha = best ? 0.3 + 0.25 * pu : 0.22; ctx.fillStyle = best ? "#d0261a" : "#d9893a"; ctx.beginPath(); ctx.arc(l.a.x, l.a.y, best ? 8 + 4 * pu : 7, 0, 7); ctx.fill(); ctx.restore();
        B5.circ(c, l.a.x, l.a.y, 2.4, best ? "#c0210f" : "#9a5208");
      });
      top3.sort(function(a, b){ return a.a.y - b.a.y; });
      var lx = sx + sr * 1.3 + (ph ? 8 : 14), yPrev = -99, gapOf = function(l){ return l.o === R.bi ? 44 : 34; };
      top3.forEach(function(l){ l.y = Math.max(l.a.y, yPrev + gapOf(l), 62); yPrev = l.y; });
      for (i = top3.length - 1; i >= 0; i--){ var lim = i === top3.length - 1 ? topH - 22 : top3[i + 1].y - gapOf(top3[i + 1]); if (top3[i].y > lim) top3[i].y = lim; }
      top3.forEach(function(l){
        var best = l.o === R.bi && l.sc > 0, col = best ? "#a8200f" : l.sc > 0 ? "#7a4208" : "#4a5668";
        D.line(c, l.a.x + 3, l.a.y, lx - 4, l.y, "rgba(60,70,85,.5)", 1);
        D.text(c, ORGL[l.o], lx, l.y - (best ? 9 : 7), {size: best ? (ph ? 14 : 16) : (ph ? 11 : 12), color: col, weight: 900, align: "left"});
        D.text(c, l.sc > 0 ? (best && !ph ? "le plus touché · " : "") + "risque " + S.fmt(l.sc, 0) + "/100" : "hors fenêtre", lx, l.y + (best ? 10 : 9), {size: 11, color: "#2c3a4e", weight: 700, align: "left"});
      });
      /* en-tête : semaine, taille réelle, agent */
      var SA = wk + 2, Lcm = B5.interp([[5, 0.2], [6, 0.45], [7, 1.0]].concat(GROW.filter(function(g){ return g[0] >= 8; }).map(function(g){ return [g[0], g[1]]; })), SA);
      var sizeTxt = wk <= 2 ? "≈ 0,1 mm" : wk <= 3 ? "1 à 2 mm" : Lcm < 1 ? "≈ " + S.fmt(Math.round(Lcm * 10), 0) + " mm" : "≈ " + S.fmt(Math.round(Lcm), 0) + " cm";
      D.text(c, "semaine " + wk, 10, 18, {size: 20, color: "#5a1f2c", weight: 900, align: "left"});
      D.text(c, ph ? SA + " SA · taille " + sizeTxt : "après la fécondation (" + SA + " SA) · taille réelle " + sizeTxt, 10, 39, {size: 11, color: "#4a2a33", weight: 700, align: "left"});
      D.text(c, A.nom.replace(/ \(.*\)/, ""), W - 10, 16, {size: 12.5, color: A.col, weight: 900, align: "right"});
      D.text(c, wk <= 2 ? "● par l'utérus" : "● par le placenta", W - 10, 33, {size: 11, color: "#2c3a4e", weight: 700, align: "right"});
      if (!(R.best > 0) && wv > 2.5){ D.text(c, "aucun organe en formation", W - 10, topH - 30, {size: 13, color: "#1d6a4f", weight: 900, align: "right"}); D.text(c, "n'est sensible à cet agent", W - 10, topH - 13, {size: 11, color: "#2c3a4e", weight: 700, align: "right"}); }
      /* ---------- calendrier des fenêtres de vulnérabilité ---------- */
      var y0 = topH; ctx.fillStyle = "#f8f9fc"; ctx.fillRect(0, y0, W, H - y0); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(0, y0, W, 1);
      ctx.font = "700 " + (ph ? 11 : 11.5) + "px Mulish, system-ui, sans-serif"; var lw0 = 0; for (var q = 0; q < 7; q++) lw0 = Math.max(lw0, ctx.measureText(ORGL[q]).width);
      var X0 = Math.ceil(lw0) + 16, X1 = W - 10, cw = (X1 - X0) / 16, rh = 15, ry0 = y0 + 38;
      G.X0 = X0; G.cw = cw; G.rh = rh; G.ry0 = ry0;
      var PER = [[1, 2, "tout ou rien", "#4a5668", "rgba(138,149,163,.12)"], [3, 8, "organogenèse", "#a8200f", "rgba(192,50,29,.08)"], [9, 16, "période fœtale", "#1f4b9e", "rgba(31,75,158,.06)"]];
      PER.forEach(function(p){ var xa = X0 + (p[0] - 1) * cw, xb = X0 + p[1] * cw; ctx.fillStyle = p[4]; ctx.fillRect(xa, y0 + 8, xb - xa, H - y0 - 14);
        if (p[0] === 1) D.text(c, p[2], xb - 3, y0 + 21, {size: 11, color: p[3], weight: 800, align: "right"});
        else D.text(c, p[2], (xa + xb) / 2, y0 + 21, {size: 11, color: p[3], weight: 800}); });
      for (var o = 0; o < 7; o++){
        var yy2 = ry0 + o * rh + rh / 2, isSel = sel === o, O = ORG[o];
        D.text(c, ORGL[o], X0 - 8, yy2, {size: ph ? 11 : 11.5, color: isSel ? "#000" : "#2c3a4e", weight: isSel ? 900 : 700, align: "right"});
        ctx.globalAlpha = A.w[o] > 0 ? 1 : 0.3;
        var xa = X0 + (O[1] - 1) * cw, xb = X0 + O[2] * cw, xc = X0 + (O[3] - 1) * cw, xd = X0 + O[4] * cw;
        D.rrect(c, xa + 1, yy2 - 3, xb - xa - 2, 6, 3); ctx.fillStyle = "rgba(98,54,196,.28)"; ctx.fill();
        var gr2 = ctx.createLinearGradient(0, yy2 - 5, 0, yy2 + 5); gr2.addColorStop(0, "#8a63e0"); gr2.addColorStop(1, "#4b23a0");
        D.rrect(c, xc + 1, yy2 - 5, xd - xc - 2, 10, 5); ctx.fillStyle = gr2; ctx.fill();
        ctx.globalAlpha = 1;
        var Wn = A.win && A.win[o]; if (Wn){ ctx.strokeStyle = A.col; ctx.lineWidth = 2; ctx.strokeRect(X0 + (Wn[0] - 1) * cw + 1, yy2 - 6.5, (Wn[1] - Wn[0] + 1) * cw - 2, 13); }
        if (isSel){ ctx.strokeStyle = "#13233a"; ctx.lineWidth = 1; ctx.strokeRect(2, yy2 - rh / 2, W - 4, rh); }
      }
      var ya = ry0 + 7 * rh + 6;
      D.line(c, X0, ya, X1, ya, "#a3adba", 1);
      for (var j = 1; j <= 16; j++){ var xj = X0 + (j - 0.5) * cw; if (cw >= 22 || j % 2 === 1 || j === wk) D.text(c, String(j), xj, ya + 11, {size: 11, color: j === wk ? "#a8200f" : "#4a5668", weight: j === wk ? 900 : 700}); }
      D.text(c, ph ? "semaines après fécondation · glisse" : "semaines après la fécondation · glisse le repère · touche un organe", (X0 + X1) / 2, ya + 28, {size: 11, color: "#4a5668", weight: 700});
      var xw = X0 + (wv - 0.5) * cw;
      ctx.fillStyle = "rgba(192,50,29,.14)"; ctx.fillRect(xw - cw / 2, ry0 - 4, cw, 7 * rh + 8);
      D.line(c, xw, ry0 - 6, xw, ya, "#a8200f", 2);
      ctx.save(); ctx.fillStyle = "#a8200f"; ctx.beginPath(); ctx.moveTo(xw - 6, ry0 - 12); ctx.lineTo(xw + 6, ry0 - 12); ctx.lineTo(xw, ry0 - 4); ctx.closePath(); ctx.fill(); ctx.restore();
      /* lectures */
      var per = wk <= 2 ? "tout ou rien (avant et pendant la nidation)" : wk <= 8 ? "organogenèse : période la plus sensible" : "période fœtale : croissance et maturation";
      var nx = teraNext(ag.value, wk);
      ro.set(0, R.best > 0 ? ORG[R.bi][0] : "aucun"); ro.set(1, S.fmt(R.best, 0) + " / 100"); ro.set(2, per); ro.set(3, nx ? ORGL[nx[0]] + " (semaine " + nx[1] + ")" : "aucune");
      nt.set((wk <= 2 ? "Semaines 1 à 2 : une exposition à cette période a un effet « tout ou rien » : mort de l'embryon ou développement normal. " : "") + A.txt, R.best > 50 ? "warn" : "ok");
    });
  }
});

/* ---------- jumeaux ---------- */
/* stade de l'œuf au jour d, dans un disque de rayon r ; sp = séparation (0 à 1) */
function twinStage(c, d, x, y, r, sp, mode){
  var ctx = c.ctx, i;
  function cell(cx, cy, rr){ var g = ctx.createRadialGradient(cx - rr * .35, cy - rr * .4, rr * .1, cx, cy, rr); g.addColorStop(0, "#f8eee9"); g.addColorStop(1, "#d6bcae"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill(); ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 0.9; ctx.stroke(); }
  function morula(cx, cy, rr, n){ var pts = n === 1 ? [[0, 0]] : n === 2 ? [[-.45, 0], [.45, 0]] : n === 4 ? [[-.42, -.3], [.42, -.3], [-.42, .32], [.42, .32]] : null;
    if (pts){ var cr = n === 1 ? rr * 0.85 : n === 2 ? rr * 0.5 : rr * 0.42; pts.forEach(function(p){ cell(cx + p[0] * rr, cy + p[1] * rr, cr); }); return; }
    for (var k = 0; k < 13; k++){ var a = k * 2.4, q = Math.sqrt((k + .5) / 13) * rr * 0.62; cell(cx + Math.cos(a) * q, cy + Math.sin(a) * q, rr * 0.3); } }
  function zona(cx, cy, rr){ ctx.strokeStyle = "rgba(205,185,150,.9)"; ctx.lineWidth = Math.max(2, rr * 0.08); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); }
  /* blastocyste : enveloppe de cellules aplaties (trophoblaste), cavité, bouton embryonnaire en masse dense */
  function blasto(cx, cy, rr, icm){
    var g = ctx.createRadialGradient(cx - rr * .3, cy - rr * .3, rr * .2, cx, cy, rr); g.addColorStop(0, "rgba(252,248,245,.95)"); g.addColorStop(1, "rgba(238,222,214,.95)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill();
    ctx.strokeStyle = PL_EDGE; ctx.lineWidth = rr * 0.09; ctx.globalAlpha = 0.35; ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, rr * 0.9, 0, 7); ctx.stroke();
    for (var k = 0; k < 16; k++){ var a = k / 16 * 6.283; ctx.fillStyle = "rgba(143,117,102,.7)"; ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * rr * 0.95, cy + Math.sin(a) * rr * 0.95, rr * 0.07, rr * 0.025, a + Math.PI / 2, 0, 7); ctx.fill(); }
    icm.forEach(function(p){
      var mx = cx + p * rr, my = cy - rr * 0.56, mw = rr * (icm.length > 1 ? 0.24 : 0.36), mh = rr * 0.26;
      var gi = ctx.createRadialGradient(mx - mw * .3, my - mh * .3, 1, mx, my, mw * 1.2); gi.addColorStop(0, "#e9cdc1"); gi.addColorStop(1, "#c39a8a");
      ctx.fillStyle = gi; ctx.beginPath(); ctx.ellipse(mx, my, mw, mh, 0, 0, 7); ctx.fill(); ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 1; ctx.stroke();
      for (var j = 0; j < 7; j++){ ctx.fillStyle = "rgba(120,80,70,.45)"; ctx.beginPath(); ctx.arc(mx + (j % 3 - 1) * mw * 0.45, my + (Math.floor(j / 3) - 0.8) * mh * 0.55, rr * 0.03, 0, 7); ctx.fill(); }
    });
  }
  function disc(cx, cy, rr, n, joined){
    ctx.fillStyle = "rgba(214,230,240,.95)"; ctx.strokeStyle = "#5d8fb8"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy - rr * 0.1, rr * 0.8, rr * 0.55, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    var w0 = rr * 1.5, gap = n === 2 ? rr * 0.18 * (joined ? 0.25 : 1) : 0, wd = (w0 - gap) / n;
    for (var k = 0; k < n; k++){ var x0 = cx - w0 / 2 + k * (wd + gap); ctx.fillStyle = "#e0c4b7"; ctx.fillRect(x0, cy - rr * 0.1, wd, rr * 0.14); ctx.fillStyle = "#ead9b8"; ctx.fillRect(x0, cy + rr * 0.04, wd, rr * 0.12); ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 0.9; ctx.strokeRect(x0, cy - rr * 0.1, wd, rr * 0.26); }
    if (joined){ ctx.fillStyle = "#e0c4b7"; ctx.fillRect(cx - gap, cy - rr * 0.1, gap * 2, rr * 0.14); }
    ctx.fillStyle = "rgba(236,214,160,.9)"; ctx.beginPath(); ctx.ellipse(cx, cy + rr * 0.45, rr * 0.5, rr * 0.3, 0, 0, Math.PI); ctx.lineTo(cx - rr * 0.5, cy + rr * 0.45); ctx.fill();
  }
  if (mode === "dz"){ var o = r * 0.5; [-1, 1].forEach(function(s){ zona(x + s * o, y, r * 0.42); morula(x + s * o, y, r * 0.36, 1); }); return; }
  var sep = sp * r * 0.52;
  if (d <= 3){
    var n = d < 1 ? 1 : d < 2 ? 2 : d < 3 ? 4 : 13;
    if (sp < 0.02){ zona(x, y, r * 0.8); morula(x, y, r * 0.7, n); }
    else { zona(x, y, r * 0.8); [-1, 1].forEach(function(s){ morula(x + s * sp * r * 0.36, y, r * 0.7 * (1 - sp * 0.45), n <= 2 ? 1 : n === 4 ? 2 : 13); }); }   /* une seule zone pellucide */
  } else if (d <= 8){ var off = sp * 0.3; blasto(x, y, r * 0.84, sp < 0.02 ? [0] : [-off, off]); }
  else disc(x, y + r * 0.1, r * 0.95, sp < 0.02 ? 1 : 2, d >= 13);
}
SFA.sim({
  id: "b5-c10-jumeaux", ch: "c10", tag: "Original",
  titre: "Jumeaux : à quel moment l'embryon se divise-t-il ?",
  resume: "Jour de la division ou deux ovocytes → ce qui se sépare dans l'œuf, placentas et poches amniotiques ; estimation de Weinberg.",
  but: "La démo s'arrête sur j2, j5, j10 et j13 : à chaque arrêt, la loupe montre ce qui se sépare dans l'œuf ce jour-là, et l'utérus, vers 10 SA, le nombre de placentas et de poches amniotiques qui en résulte. Glisse toi-même le repère sur la frise, ou choisis des jumeaux venant de deux ovocytes fécondés (dizygotes). Utilise enfin la proportion de jumeaux monozygotes pour estimer le nombre de paires de sexes différents.",
  aRetenir: "Jumeaux dizygotes (« faux jumeaux ») : deux ovocytes fécondés par deux spermatozoïdes, génétiquement comme des frères et sœurs (50 % en commun), sexes pouvant différer. Jumeaux monozygotes : un zygote qui se divise ; génome identique, même sexe. Le moment de la division détermine placentas et poches : plus la division est tardive, plus les structures sont partagées.",
  piege: "Des jumeaux de sexes différents sont toujours dizygotes ; des jumeaux de même sexe ne sont pas forcément monozygotes (la moitié des dizygotes est du même sexe). Les chiffres sont des ordres de grandeur ; la naissance de jumeaux monozygotes (≈ 3 à 4 pour 1 000 naissances) est quasi constante dans le monde, celle de dizygotes varie. Fœtus dessinés agrandis. Les deux placentas de jumeaux bichoriaux peuvent fusionner et n'en former qu'un en apparence. Si la division est très précoce, les deux embryons restent d'abord dans une seule zone pellucide.",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    var typ = k.seg("Origine", [["mz", "Un zygote (monozygotes)"], ["dz", "Deux zygotes (dizygotes)"]], "mz", function(){ demo = null; });
    var dj = k.slider("Jour de la division du zygote", 1, 14, 1, 5, "j", function(){ demo = null; });
    var pm = k.slider("Part de monozygotes parmi les paires de jumeaux", 10, 60, 1, 33, "%");
    var ro = k.readouts(["Type", "Placentas / poches amniotiques", "Paires de sexes différents (sur 1 000)", "Estimation de Weinberg des monozygotes"]);
    var nt = k.note("", "");
    function struct(){
      if (typ.value === "dz") return {t: "dizygotes", pl: 2, am: 2, gen: "50 % comme des frères et sœurs", st: "bichoriale biamniotique", k: "dd"};
      var d = dj.value;
      if (d <= 3) return {t: "monozygotes", pl: 2, am: 2, gen: "identique", st: "bichoriale biamniotique (≈ 30 %)", k: "dd"};
      if (d <= 8) return {t: "monozygotes", pl: 1, am: 2, gen: "identique", st: "monochoriale biamniotique (≈ 65–70 %)", k: "md"};
      if (d <= 12) return {t: "monozygotes", pl: 1, am: 1, gen: "identique", st: "monochoriale monoamniotique (≈ 1–2 %)", k: "mm"};
      return {t: "monozygotes", pl: 1, am: 1, gen: "identique, jumeaux conjoints (très rare)", st: "conjoints", k: "cj"};
    }
    var tm = 0, G = {}, drag = false, demo = 0, last = -1, tSplit = 0;
    /* démo : arrêts de 2,5 s sur j2, j5, j10 et j13, en boucle */
    var lp = k.loop(function(dt){ tm += dt; if (demo !== null && typ.value === "mz"){ demo = (demo + dt) % 10; dj.set([2, 5, 10, 13][Math.min(3, Math.floor(demo / 2.5))]); } if (dj.value !== last){ last = dj.value; tSplit = tm; } k.redraw(); }); lp.play();
    k.button("▶ Faire défiler les jours", function(){ demo = 0; typ.set("mz"); });
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = p.y < G.fy1 && p.y > 0;
      if (drag && (t === "down" || t === "drag") && typ.value === "mz"){ demo = null; var v = Math.round((p.x - G.X0) / G.TW * 16); dj.set(Math.max(1, Math.min(14, v))); k.redraw(); }
      if (t === "up") drag = false;
    });
    function mirror(ctx, x, fn){ ctx.save(); ctx.translate(2 * x, 0); ctx.scale(-1, 1); var a = fn(); ctx.restore(); return a; }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, s = struct(), mz = typ.value === "mz", d = dj.value;
      c.clear();
      /* ---------- frise des premiers jours : texte dans les bandes, repère dessous ---------- */
      var fy1 = 86; G.fy1 = fy1 + 6;
      ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, fy1);
      var X0 = 14, TW = W - 28; G.X0 = X0; G.TW = TW;
      var seg = [[0, 3.5, "#d7e7f4", "#164a73", "2 placentas", "2 poches"], [3.5, 8.5, "#e6dcf6", "#4a2096", "1 placenta", "2 poches"], [8.5, 12.5, "#fbe1d4", "#86360f", "1 placenta", "1 poche"], [12.5, 16, "#f6cccc", "#7f1414", "conjoints", ""]];
      seg.forEach(function(g){ var xa = X0 + TW * g[0] / 16, xb = X0 + TW * g[1] / 16, on = mz && d >= g[0] && d < g[1]; ctx.fillStyle = mz ? g[2] : "#eef0f4"; D.rrect(c, xa + 1, 20, xb - xa - 2, 34, 6); ctx.fill();
        if (on){ ctx.strokeStyle = g[3]; ctx.lineWidth = 1.6; D.rrect(c, xa + 1, 20, xb - xa - 2, 34, 6); ctx.stroke(); }
        var cl = mz ? g[3] : "#8a95a3"; D.text(c, g[4], (xa + xb) / 2, g[5] ? 30 : 37, {size: 11, color: cl, weight: 800, maxW: xb - xa - 4}); if (g[5]) D.text(c, g[5], (xa + xb) / 2, 44, {size: 11, color: cl, weight: 800, maxW: xb - xa - 4}); });
      D.text(c, mz ? "jour de la division après la fécondation" : "deux ovocytes, deux spermatozoïdes : rien ne se divise", X0, 10, {size: 11, color: "#2c3a4e", weight: 700, align: "left"});
      for (var j = 0; j <= 16; j += 2) D.text(c, "j" + j, X0 + TW * j / 16, 76, {size: 11, color: "#4a5668", weight: 700});
      if (mz){ var xd = X0 + TW * d / 16; ctx.fillStyle = "#a8200f"; ctx.beginPath(); ctx.moveTo(xd, 57); ctx.lineTo(xd - 6, 66); ctx.lineTo(xd + 6, 66); ctx.closePath(); ctx.fill(); D.label(c, "j" + d, xd, 76, {size: 11, color: "#a8200f", fill: "#ffffff"}); }
      /* ---------- loupe ---------- */
      var ly = fy1 + 6, lh = Math.round(H * 0.25), lr = Math.min(lh * 0.46, W * 0.16), lcx = 14 + lr, lcy = ly + lh / 2;
      var spv = mz ? Math.max(0, Math.min(1, (tm - tSplit - 0.3) / 0.9)) : 0; spv = spv * spv * (3 - 2 * spv);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
      var lg = ctx.createRadialGradient(lcx - lr * .3, lcy - lr * .3, lr * .1, lcx, lcy, lr); lg.addColorStop(0, "#ffffff"); lg.addColorStop(1, "#edf1f5");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lcx, lcy, lr, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#6b7686"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(lcx, lcy, lr, 0, 7); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(lcx, lcy, lr - 2, 0, 7); ctx.clip();
      twinStage(c, mz ? d : 0, lcx, lcy, lr * 0.8, s.k === "cj" ? Math.min(spv, 0.5) : spv, mz ? "mz" : "dz");
      ctx.restore();
      var tx = lcx + lr + 16, head = !mz ? "2 ovocytes : 2 placentas, 2 poches" : "Jour " + d + " : " + (s.k === "dd" ? "2 placentas, 2 poches" : s.k === "md" ? "1 placenta, 2 poches" : s.k === "mm" ? "1 placenta, 1 poche" : "jumeaux conjoints");
      var stage = !mz ? "deux œufs distincts" : d <= 3 ? "l'œuf se sépare avant le blastocyste" : d <= 8 ? "le bouton embryonnaire se scinde" : d <= 12 ? "le disque se scinde sous un même amnios" : "séparation incomplète";
      var yl = B5.wrap(c, head, tx, lcy - 14, W - tx - 10, 20, {size: ph ? 15 : 17, color: "#13233a", weight: 900});
      B5.wrap(c, stage, tx, yl + 24, W - tx - 10, 15, {size: 12, color: "#2c3a4e", weight: 700});
      /* ---------- utérus vers 10 SA ---------- */
      var uy0 = ly + lh + 6, uh = H - uy0;
      var bg = ctx.createLinearGradient(0, uy0, 0, H); bg.addColorStop(0, "#faf5f3"); bg.addColorStop(1, "#f1e6e3"); ctx.fillStyle = bg; ctx.fillRect(0, uy0, W, uh);
      var ux = ph ? W * 0.44 : W * 0.39, uyc = uy0 + uh * 0.52, ury = uh * 0.44, urx = Math.min(ph ? W * 0.43 : W * 0.34, ury * 1.35);
      plUterus(ctx, ux, uyc, urx, ury);
      var crx = urx * 0.84, cry = ury * 0.82, CHO = "#6a3fb0", AMN = "#4f86b8";
      var breathe = 1 + 0.012 * Math.sin(tm * 1.1);
      function chorion(x, y, rx, ry){ ctx.fillStyle = "rgba(236,228,246,.9)"; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = CHO; ctx.lineWidth = 2.6; ctx.stroke(); }
      var U = Math.min(crx * 0.36, cry * 0.5), py = uyc - cry, xA = ux - crx * 0.43, xB = ux + crx * 0.43, fy = uyc + cry * 0.1;
      var call = [];   /* étiquettes : [x, y de la cible, texte, couleur] */
      if (s.k === "dd"){
        [xA, xB].forEach(function(x){ plPlacenta(ctx, x, uyc + cry * 0.05, cry * 0.85, -Math.PI / 2, 0.9, cry * 0.13); });
        [xA, xB].forEach(function(x){ chorion(x, uyc + cry * 0.06, crx * 0.48, cry * 0.84); plSac(ctx, x, uyc + cry * 0.1, crx * 0.42 * breathe, cry * 0.74 * breathe, AMN); });
        call = [[xB + crx * 0.47, uyc - cry * 0.1, "2 chorions", CHO], [xB + crx * 0.4, uyc + cry * 0.4, "2 poches (amnios)", AMN], [xB + crx * 0.1, uyc - cry * 0.86, "2 placentas", "#7d2b39"]];
      } else if (s.k === "md"){
        plPlacenta(ctx, ux, uyc + cry * 0.05, cry * 0.85, -Math.PI / 2, 1.5, cry * 0.13);
        chorion(ux, uyc + cry * 0.06, crx * 0.97, cry * 0.86);
        plSac(ctx, xA, uyc + cry * 0.1, crx * 0.46 * breathe, cry * 0.74 * breathe, AMN); plSac(ctx, xB, uyc + cry * 0.1, crx * 0.46 * breathe, cry * 0.74 * breathe, AMN);
        call = [[ux + crx * 0.96, uyc - cry * 0.15, "1 chorion", CHO], [xB + crx * 0.44, uyc + cry * 0.4, "2 poches (amnios)", AMN], [ux + crx * 0.3, uyc - cry * 0.84, "1 placenta", "#7d2b39"]];
      } else {
        plPlacenta(ctx, ux, uyc + cry * 0.05, cry * 0.85, -Math.PI / 2, 1.5, cry * 0.13);
        chorion(ux, uyc + cry * 0.06, crx * 0.97, cry * 0.86); plSac(ctx, ux, uyc + cry * 0.08, crx * 0.9 * breathe, cry * 0.78 * breathe, AMN);
        call = [[ux + crx * 0.96, uyc - cry * 0.15, "1 chorion", CHO], [ux + crx * 0.88, uyc + cry * 0.4, "1 seule poche", AMN], [ux + crx * 0.3, uyc - cry * 0.84, "1 placenta", "#7d2b39"]];
      }
      /* deux fœtus, cordons attachés à l'abdomen */
      var cj = s.k === "cj", oA = cj ? crx * 0.15 : crx * 0.43, ph1 = tm * 0.9, ph2 = tm * 0.9 + 2.1;
      var fA = function(){ return fetus(c, 8.6, ux - oA, fy, U, {phase: ph1}); }, bX = ux + oA, fB = function(){ return fetus(c, 8.6, bX, fy, U, {phase: cj ? ph1 : ph2}); };
      var plx = s.k === "dd" ? [xA, xB] : [ux - crx * 0.12, ux + crx * 0.12], ply = uyc - cry * 0.72;
      /* on calcule d'abord les points d'attache (dessin hors champ), puis cordons, puis fœtus */
      var aA = fA(), aB = mirror(ctx, bX, fB);
      var cA = aA.cord, cB = {x: 2 * bX - aB.cord.x, y: aB.cord.y};
      /* cordons : du placenta, passent devant le visage puis entrent dans l'abdomen (entre bras et genoux) */
      function cord2(x1, y1, x2, y2, side){
        var c1x = x2 + side * U * 0.95, c1y = y1 + (y2 - y1) * 0.25, c2x = x2 + side * U * 0.7, c2y = y2 + U * 0.05;
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = PL_EDGE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x2, y2); ctx.stroke();
        ctx.strokeStyle = "#d9b2ad"; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = "rgba(160,70,80,.45)"; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.restore();
      }
      cord2(plx[0], ply, cA.x, cA.y, 1); cord2(plx[1], ply, cB.x, cB.y, -1);
      /* étiquettes à droite de l'utérus, avec ligne de rappel */
      var lx = ux + urx + 10, lyy = [uyc - ury * 0.55, uyc, uyc + ury * 0.55];
      if (ph){ lx = W - 8; }
      call.sort(function(a, b){ return a[1] - b[1]; });
      call.forEach(function(cl, q){
        var y = lyy[q];
        if (ph){ D.line(c, cl[0], cl[1], W - 70, y, "rgba(60,70,85,.6)", 1); B5.circ(c, cl[0], cl[1], 2.4, cl[3]); D.label(c, cl[2], W - 6, y, {size: 11, color: cl[3], align: "right", fill: "rgba(255,255,255,.95)"}); }
        else { D.line(c, cl[0], cl[1], lx - 4, y, "rgba(60,70,85,.6)", 1); B5.circ(c, cl[0], cl[1], 2.4, cl[3]); var pp = cl[2].split(" ("); D.text(c, pp[0], lx, y - (pp[1] ? 7 : 0), {size: 12, color: cl[3], weight: 900, align: "left"}); if (pp[1]) D.text(c, "(" + pp[1], lx, y + 8, {size: 12, color: cl[3], weight: 900, align: "left"}); }
      });
      D.text(c, "vers 10 SA · génome " + (mz ? "identique" : "différent (50 % en commun)"), W / 2, H - 10, {size: 11.5, color: "#5a1f2c", weight: 800});
      /* lectures */
      var p = pm.value / 100, ps = 1000 * (1 - p) / 2, same = 1000 * p + 1000 * (1 - p) / 2, ws = (same - ps) / 10;
      ro.set(0, s.t); ro.set(1, s.pl + " / " + s.am); ro.set(2, S.fmt(ps, 0)); ro.set(3, S.fmt(ws, 0) + " %");
      nt.set(!mz ? "Deux ovocytes, deux spermatozoïdes, deux placentas : génétiquement des frères et sœurs nés ensemble. Si " + pm.value + " % des paires sont monozygotes : " + S.fmt(ps, 0) + " paires sur 1 000 sont de sexes différents (toutes dizygotes)." : "Division au jour " + d + " : " + s.st + ". Génome " + s.gen + ". Estimation de Weinberg : (paires de même sexe − paires de sexes différents) / total = " + S.fmt(ws, 0) + " % de monozygotes, égale à la valeur choisie.", "ok");
    });
  }
});

})();
