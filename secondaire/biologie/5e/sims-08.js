/* Chapitre 8 · Appareils reproducteurs et gamétogenèse */
(function(){
/* stock d'ovocytes (nombre dans les deux ovaires), valeurs moyennes d'ordre de grandeur */
var OV = [[0, 1.0e6], [12, 3.5e5], [25, 1.2e5], [37, 2.5e4], [45, 6e3], [51, 1e3], [60, 2e2]];
function ovo(a){ return Math.pow(10, B5.interp(OV.map(function(p){ return [p[0], Math.log10(p[1])]; }), a)); }
function sper(a){ return a <= 13 ? 0 : 1e8 * 365 * (a - 13); }

SFA.sim({
  id: "b5-c08-gametes-age", ch: "c08", tag: "Ordres de grandeur",
  titre: "Ovocytes et spermatozoïdes : un stock contre une production",
  resume: "Âge → follicules restants dans l'ovaire, production continue du testicule, ovulations cumulées.",
  but: "Glisse l'âge sur le graphique (ou avec le curseur). À gauche, l'ovaire : chaque point représente 10 000 ovocytes, et un follicule mûrit puis libère son ovocyte à chaque cycle. À droite, le testicule produit des spermatozoïdes en continu dès la puberté (le compteur tourne en temps réel). Défi : trouve le premier âge où il reste moins de 1 % du stock de naissance.",
  aRetenir: "Les ovocytes sont formés avant la naissance (≈ 1 à 2 millions) puis disparaissent peu à peu : il en reste ≈ 300 000 à la puberté et ≈ 1 000 à la ménopause. Seuls ≈ 400 à 500 sont ovulés dans une vie. Les spermatozoïdes, eux, sont produits en continu depuis la puberté : de l'ordre de 100 millions par jour (≈ 1 000 par seconde).",
  piege: "Ovule et ovocyte ne sont pas la même chose : ce qui est libéré à l'ovulation est un ovocyte II, qui ne devient un ovule qu'à la fécondation. Et les ovaires ne fabriquent pas de nouveaux ovocytes à l'âge adulte : presque tous les ovocytes disparaissent sans jamais être ovulés. Valeurs moyennes arrondies ; il existe de grandes variations individuelles.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var a = k.slider("Âge", 0, 60, 1, 30, "ans");
    var ro = k.readouts(["Ovocytes restants", "Ovulations cumulées (≈ 12/an)", "Spermatozoïdes produits depuis la puberté", "Part du stock de naissance ovulée"]);
    var nt = k.note("", "");
    var an = 0, geo = {}, drag = false, rnd = B5.rng(17), F = [], T = [], i, seen = 0;
    for (i = 0; i < 100; i++){ var ang = rnd() * 6.283, rr = Math.sqrt(rnd()) * 0.86; F.push({x: Math.cos(ang) * rr, y: Math.sin(ang) * rr * 0.62, r: rnd()}); }
    for (i = 0; i < 30; i++) T.push({o: rnd(), u: rnd(), v: rnd()});
    var lp = k.loop(function(dt){ an += dt; if (a.value > 13) seen += dt * 1000; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.y > geo.gy;
      if (drag && (t === "down" || t === "drag")) a.set(B5.cl(Math.round(geo.ax.ix(p.x)), 0, 60));
      if (t === "up") drag = false;
    });
    var first = 0; for (i = 0; i <= 60; i++) if (ovo(i) < 1e4){ first = i; break; }
    k.draw(function(){
      var A = a.value, o = ovo(A), s = sper(A), ov = A < 12 ? 0 : Math.min(450, 12 * (Math.min(A, 51) - 12)), fertile = A >= 12 && A < 51;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 256, half = (W - 30) / 2;
      /* ---------- ovaire ---------- */
      var ox = 12, ow = half;
      D.panel(c, ox, 8, ow, sh - 8, {shadow: false, fill: "#fdf3f4"});
      D.text(c, "ovaire (coupe)", ox + ow / 2, 24, {size: 11.5, color: "#9b2c4a", weight: 900});
      var ocx = ox + ow / 2, ocy = 104, orx = ow / 2 - 14, ory = 62;
      ctx.fillStyle = "#f6cdd4"; ctx.strokeStyle = "#c27a8a"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(ocx, ocy, orx, ory, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(ocx, ocy, orx * 0.55, ory * 0.5, 0, 0, 2 * Math.PI); ctx.fill();
      var nd = o / 1e4;
      for (i = 0; i < Math.min(100, Math.ceil(nd)); i++){ var f = F[i], al = i + 1 <= nd ? 1 : nd - i; ctx.globalAlpha = Math.max(0.25, al); B5.circ(c, ocx + f.x * orx, ocy + f.y * ory * 1.45, 3.2, "#fff6d8", "#c99a3a", 1.2); B5.circ(c, ocx + f.x * orx, ocy + f.y * ory * 1.45, 1.2, "#9b2c4a"); ctx.globalAlpha = 1; }
      if (fertile){
        var cyc = (an / 3.2) % 1, fr = 6 + 18 * Math.min(1, cyc / 0.7), fxp = ocx + orx * 0.55, fyp = ocy - ory * 0.35;
        if (cyc < 0.72){ B5.circ(c, fxp, fyp, fr, "rgba(255,248,225,.95)", "#c99a3a", 2); B5.circ(c, fxp + fr * 0.3, fyp - fr * 0.2, 4, "#f4b6c2", "#9b2c4a", 1.4); D.text(c, "follicule mûr", fxp, fyp + fr + 9, {size: 9.5, color: "#8a5a10", weight: 800}); }
        else { var e = (cyc - 0.72) / 0.28; B5.circ(c, fxp, fyp, 10, "#f0d48a", "#c99a3a", 1.5); B5.circ(c, fxp + 14 + e * 40, fyp - 10 - e * 30, 4.5, "#f4b6c2", "#9b2c4a", 1.4); D.label(c, "ovulation", fxp + 6, fyp - 30, {color: "#9b2c4a", size: 9.5}); }
      }
      D.text(c, "• = 10 000 ovocytes", ox + ow / 2, ocy + ory + 16, {size: 10, color: "#8a5a10", weight: 800});
      D.display(c, B5.sci(Math.round(o), 1), ox + ow / 2, sh - 34, {w: Math.min(120, ow - 16), h: 40, size: 15, caption: "stock restant", color: "#9b2c4a"});
      /* ---------- testicule ---------- */
      var tx = 18 + half, tw = half;
      D.panel(c, tx, 8, tw, sh - 8, {shadow: false, fill: "#eef5fb"});
      D.text(c, "testicule (coupe)", tx + tw / 2, 24, {size: 11.5, color: "#1f5fa8", weight: 900});
      var tcx = tx + tw / 2, tcy = 104, trx = tw / 2 - 14, try_ = 62, act = A > 13;
      ctx.fillStyle = "#d7e6f5"; ctx.strokeStyle = "#6b8fb8"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(tcx, tcy, trx, try_, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      var tubes = [[-0.45, -0.3], [0.1, -0.42], [0.5, -0.05], [-0.25, 0.35], [0.25, 0.42], [-0.62, 0.15]], rt = Math.min(trx, try_) * 0.32;
      tubes.forEach(function(q, j){
        var X = tcx + q[0] * trx, Y = tcy + q[1] * try_ * 1.25;
        B5.circ(c, X, Y, rt, "#f3e3ef", "#9a7bb8", 1.6);
        for (var g = 0; g < 10; g++){ var ag = g / 10 * 6.283; B5.circ(c, X + Math.cos(ag) * rt * 0.78, Y + Math.sin(ag) * rt * 0.78, rt * 0.16, act ? "#c9b6ef" : "#ddd5ea"); }
        B5.circ(c, X, Y, rt * 0.42, "#fff", null);
        if (act) for (var z = 0; z < 3; z++){ var az = an * 2 + z * 2.1 + j, zx = X + Math.cos(az) * rt * 0.22, zy = Y + Math.sin(az) * rt * 0.22; B5.circ(c, zx, zy, 1.6, "#1f5fa8"); D.line(c, zx, zy, zx - Math.cos(az) * 5, zy - Math.sin(az) * 5, "#1f5fa8", 0.9); }
      });
      if (act){ for (i = 0; i < 12; i++){ var q = T[i], f2 = (q.o + an * 0.5) % 1, sx = tcx + trx * 0.2 + f2 * (trx * 0.85), sy = tcy + try_ + 6 - Math.sin(f2 * 3.14) * 10 + (q.u - 0.5) * 6; if (sx > tx + tw - 8) continue; B5.circ(c, sx, sy, 1.8, "#1f5fa8"); ctx.strokeStyle = "#1f5fa8"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 4, sy + 2 * Math.sin(an * 20 + i), sx - 8, sy); ctx.stroke(); } }
      D.text(c, act ? "≈ 1 000 / seconde" : "pas encore de production", tx + tw / 2, tcy + try_ + 16 + (act ? 4 : 0), {size: 10, color: "#1f5fa8", weight: 800});
      D.display(c, act ? B5.sci(s, 1) : "0", tx + tw / 2, sh - 34, {w: Math.min(120, tw - 16), h: 40, size: 15, caption: "produits depuis 13 ans", color: "#1f5fa8"});
      if (act) D.text(c, "+" + S.fmt(Math.floor(seen), 0) + " depuis que tu regardes", tx + tw / 2, sh - 6 + 0, {size: 9, color: pal.grey, weight: 700});
      /* ---------- courbe ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 60, y0: 0, y1: 14, xl: "âge (ans) · glisse", stepX: 10, stepY: 2, t: gy + 24, b: 34, l: 40, r: 16}); geo.ax = ax;
      D.text(c, "log₁₀ du nombre de cellules", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(155,44,74,.08)"; ctx.fillRect(ax.L, ax.Y(4), ax.R - ax.L, ax.B - ax.Y(4));
      D.line(c, ax.L, ax.Y(4), ax.R, ax.Y(4), "#9b2c4a", 1.2, [5, 4]); D.text(c, "1 % du stock de naissance (10⁴)", ax.L + 6, ax.Y(4) + 10, {align: "left", size: 10, color: "#9b2c4a"});
      var po = [], ps2 = [], t;
      for (t = 0; t <= 60; t += 0.5){ po.push([t, Math.log10(ovo(t))]); if (t > 13) ps2.push([t, Math.log10(sper(t))]); }
      B5.poly(c, ax, po, "#c0321d", 2.8); B5.poly(c, ax, ps2, "#1f5fa8", 2.8);
      D.legend(c, [["#c0321d", "ovocytes (stock)"], ["#1f5fa8", "spermatozoïdes (cumul)"]], ax.R - 2, ax.Y(9.6), {align: "right"});
      D.line(c, ax.X(A), ax.T, ax.X(A), ax.B, pal.ink, 1.3, [5, 4]);
      D.dot(c, ax.X(A), ax.Y(Math.log10(o)), 6, "#c0321d"); if (s > 0) D.dot(c, ax.X(A), ax.Y(Math.log10(s)), 6, "#1f5fa8");
      D.label(c, A + " ans", ax.X(A), ax.T - 8, {size: 10.5, color: pal.ink});
      ro.set(0, S.sci(Math.round(o), 2) + " (" + S.fmt(100 * o / OV[0][1], o < 1e4 ? 2 : 1) + " %)"); ro.set(1, S.fmt(ov, 0)); ro.set(2, s > 0 ? S.sci(s, 2) : "aucun"); ro.set(3, A >= 12 ? S.fmt(100 * ov / OV[0][1], 3) + " % (" + S.fmt(ov, 0) + " sur " + S.sci(OV[0][1], 2) + ")" : "—");
      if (A === first) nt.set("Défi réussi : à " + A + " ans, il reste ≈ " + S.sci(Math.round(o), 2) + " ovocytes, moins de 1 % du million de la naissance (un an plus tôt : " + S.sci(Math.round(ovo(A - 1)), 2) + "). Pendant ce temps, ≈ " + S.sci(s, 2) + " spermatozoïdes ont été produits.", "ok");
      else if (A <= 13) nt.set("Avant la puberté, il n'y a pas encore de production de spermatozoïdes ; le stock d'ovocytes est déjà en place depuis la naissance et diminue déjà. Défi : trouve l'âge où il en reste moins de 1 %.", "");
      else nt.set("À " + A + " ans : il reste ≈ " + S.sci(Math.round(o), 2) + " ovocytes (" + S.fmt(100 * o / OV[0][1], 1) + " % du stock de naissance), alors que ≈ " + S.sci(s, 2) + " spermatozoïdes ont été produits en " + (A - 13) + " ans (≈ 10⁸ par jour)." + (A < first ? " Défi : avance encore." : " Défi : tu as dépassé l'âge cherché, recule."), "");
    });
  }
});

/* ---------- gamétogenèse ---------- */
SFA.sim({
  id: "b5-c08-gametogenese", ch: "c08", tag: "Tableau",
  titre: "Spermatogenèse ou ovogenèse : 4 gamètes contre 1",
  resume: "Une cellule mère de chaque sexe entre en méiose : 4 spermatozoïdes d'un côté, 1 ovule et des globules polaires de l'autre.",
  but: "Regarde les deux méioses se dérouler en même temps : en haut dans le testicule, en bas dans l'ovaire. Suis les chromosomes (2n = 46, quatre seulement sont dessinés) et compte les cellules obtenues. Glisse la barre du film pour revenir à une étape, active ou non la fécondation, et choisis le nombre de cellules mères qui entrent en méiose.",
  aRetenir: "Une cellule mère donne 4 spermatozoïdes (divisions égales) mais un seul ovule : les autres cellules sont de petits globules polaires qui dégénèrent, ce qui réserve presque tout le cytoplasme à l'ovule. Chez la femme, la méiose est bloquée en prophase I (jusqu'à l'ovulation) puis en métaphase II (jusqu'à la fécondation).",
  piege: "Il n'y a pas « un ovule par ovocyte I et par ovocyte II » : à partir d'un ovocyte I, un seul ovule (et seulement s'il y a fécondation). Le gamète libéré à l'ovulation est l'ovocyte II (souvent appelé « ovule ») : la méiose II ne s'achève que si un spermatozoïde le féconde, et il devient alors la cellule-œuf. Tailles non respectées : l'ovocyte est en réalité bien plus gros qu'un spermatozoïde (≈ 0,1 mm contre une tête de ≈ 5 µm).",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    var n = k.slider("Cellules mères qui entrent en méiose (de chaque sexe)", 1, 10, 1, 1, "");
    var fec = k.toggle("Fécondation de l'ovocyte II", true, function(){ if (tf > 4.8) tf = 4.8; });
    var ro = k.readouts(["Spermatozoïdes", "Ovules", "Ovocytes II non fécondés", "Globules polaires (au plus)"]);
    var nt = k.note("", "");
    var T = 12, tf = 0, G = {}, drag = false;
    var lp = k.loop(function(dt){ if (!drag) tf = (tf + dt) % T; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = Math.abs(p.y - G.by) < 16;
      if (drag && (t === "down" || t === "drag")) tf = Math.max(0, Math.min(T - 0.01, (p.x - G.bx0) / (G.bx1 - G.bx0) * T));
      if (t === "up") drag = false;
    });
    function sm(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function lerp(a, b, u){ return a + (b - a) * u; }
    var MAT = "#c43a7a", PAT = "#2f6fc4";
    function chromatid(ctx, x, y, h, col, rot){ var w = Math.max(2.6, h * 0.28); ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = col; D.rrect(c, -w / 2, -h / 2, w, h, w / 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(-w / 2 + w * 0.2, -h / 2 + w * 0.4, w * 0.25, h - w * 0.8); ctx.restore(); }
    /* contenu chromosomique : 2n dupliqués (4 X), n dupliqués (2 X), n simples (2 bâtonnets) */
    function chromo(ctx, x, y, r, kind, seed){
      var h = 19 * Math.min(1, c.W / 520), list = kind === "2n" ? [[MAT, -1, -1], [PAT, 1, -1], [MAT, -1, 1], [PAT, 1, 1]] : (seed % 2 ? [[PAT, 0, -1], [MAT, 0, 1]] : [[MAT, 0, -1], [PAT, 0, 1]]);
      if (kind !== "2n" && (seed >> 1) % 2) list = [[list[0][0], 0, -1], [list[1][0] === MAT ? PAT : MAT, 0, 1]];
      list.forEach(function(L, i){
        var hx = kind === "2n" ? x + L[1] * h * 0.55 : x + L[2] * h * 0.42, hy = kind === "2n" ? y + L[2] * h * 0.62 : y + (L[2] < 0 ? 0 : h * 0.12), hh = L[2] < 0 ? h : h * 0.75;
        if (kind === "n1"){ chromatid(ctx, hx, hy, hh, L[0], 0.15); }
        else { chromatid(ctx, hx - h * 0.12, hy, hh, L[0], 0.3); chromatid(ctx, hx + h * 0.12, hy, hh, L[0], -0.3); }
      });
    }
    function cell(ctx, x, y, r, kind, tint, al, seed){
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al;
      ctx.shadowColor = "rgba(60,30,60,.2)"; ctx.shadowBlur = r * 0.35; ctx.shadowOffsetY = r * 0.08;
      var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, "#fffdfb"); g.addColorStop(.7, tint[0]); g.addColorStop(1, tint[1]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = tint[2]; ctx.lineWidth = 1.2; ctx.stroke();
      if (kind && r > 10){ ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, 7); ctx.fill(); chromo(ctx, x, y, r, kind, seed || 0); }
      ctx.restore();
    }
    function sperm(ctx, x, y, s, t, al, ang){
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.translate(x, y); ctx.rotate(ang || 0);
      ctx.strokeStyle = "#9a7a52"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.beginPath();
      for (var q = 0; q <= 30; q++){ var xx = s * 0.9 + q * s * 0.12, yy = Math.sin(q * 0.55 - t * 12) * s * 0.22 * (q / 30); if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
      ctx.fillStyle = "#c9a56d"; D.rrect(c, s * 0.5, -s * 0.16, s * 0.5, s * 0.32, s * 0.16); ctx.fill();
      var g = ctx.createRadialGradient(-s * 0.15, -s * 0.15, 1, 0, 0, s * 0.6); g.addColorStop(0, "#fff6e6"); g.addColorStop(1, "#b98c4e");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.6, s * 0.42, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(120,80,30,.6)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(-s * 0.28, 0, s * 0.22, s * 0.3, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
    function tissue(ctx, x, y, w, h, base, seed){
      var r = B5.rng(seed); ctx.save();
      for (var i = 0; i < 46; i++){ var cx = x + r() * w, cy = y + r() * h, rr = 7 + r() * 9; ctx.fillStyle = base + "0.10)"; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill(); ctx.fillStyle = base + "0.16)"; ctx.beginPath(); ctx.arc(cx + rr * 0.1, cy, rr * 0.38, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    function zona(ctx, x, y, r, al){ ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(200,140,160,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * 1.16, 0, 7); ctx.stroke(); ctx.restore(); }
    var TS = ["#f3e6d2", "#dcc39e", "rgba(150,110,60,.6)"], TO = ["#fbe0e6", "#e7a9b8", "rgba(170,70,100,.6)"], TP = ["#eceff3", "#c3cad3", "rgba(110,120,135,.6)"];
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, f = fec.value, t = tf, nn = n.value;
      c.clear();
      var L1 = 0, L1h = Math.round(H * 0.44), L2 = L1h, L2h = Math.round(H * 0.44), by = H - 38; G.by = by;
      /* fonds : tube séminifère et ovaire */
      var g1 = ctx.createLinearGradient(0, L1, 0, L1 + L1h); g1.addColorStop(0, "#fbf6ee"); g1.addColorStop(1, "#f3e8d6"); ctx.fillStyle = g1; ctx.fillRect(0, L1, W, L1h);
      ctx.strokeStyle = "rgba(190,150,90,.25)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, L1 + L1h - 8); ctx.bezierCurveTo(W * 0.3, L1 + L1h - 2, W * 0.7, L1 + L1h - 14, W, L1 + L1h - 8); ctx.stroke();
      var g2 = ctx.createLinearGradient(0, L2, 0, L2 + L2h); g2.addColorStop(0, "#fcf1f3"); g2.addColorStop(1, "#f5e1e6"); ctx.fillStyle = g2; ctx.fillRect(0, L2, W, L2h);
      ctx.fillStyle = "#f6f7fa"; ctx.fillRect(0, L2 + L2h, W, H - L2 - L2h);
      ctx.fillStyle = "rgba(15,27,45,.08)"; ctx.fillRect(0, L2, W, 1);
      D.text(c, ph ? "SPERMATOGENÈSE" : "SPERMATOGENÈSE · testicule, dès la puberté", 10, L1 + 16, {size: ph ? 11 : 12, color: "#8a5a1f", weight: 900, align: "left"});
      D.text(c, ph ? "OVOGENÈSE" : "OVOGENÈSE · ovaire, dès avant la naissance", 10, L2 + 16, {size: ph ? 11 : 12, color: "#a3305e", weight: 900, align: "left"});
      var X = ph ? [W * 0.14, W * 0.385, W * 0.635, W * 0.875] : [W * 0.11, W * 0.36, W * 0.62, W * 0.87], sc = Math.min(1, W / 520);
      /* ---------- spermatogenèse ---------- */
      var cy1 = L1 + L1h * 0.5, sp = L1h * 0.17;
      var u1 = sm((t - 0.8) / 1.4), u2 = sm((t - 2.6) / 1.4), u3 = sm((t - 4.2) / 1.4);
      var R = [36 * sc, 30 * sc, 21 * sc];
      var Y2 = [cy1 - sp, cy1 + sp], Y4 = [cy1 - sp * 1.5, cy1 - sp * 0.5, cy1 + sp * 0.5, cy1 + sp * 1.5];
      /* liens de filiation */
      ctx.strokeStyle = "rgba(150,110,60,.3)"; ctx.lineWidth = 1.5;
      if (u1 > 0) Y2.forEach(function(y){ ctx.beginPath(); ctx.moveTo(X[0] + R[0], cy1); ctx.lineTo(lerp(X[0], X[1], u1) - R[1], lerp(cy1, y, u1)); ctx.stroke(); });
      if (u2 > 0) Y4.forEach(function(y, i){ var py = Y2[i >> 1]; ctx.beginPath(); ctx.moveTo(X[1] + R[1], py); ctx.lineTo(lerp(X[1], X[2], u2) - R[2], lerp(py, y, u2)); ctx.stroke(); });
      cell(ctx, X[0], cy1, R[0], "2n", TS, u1 > 0.5 ? 0.45 : 1);
      if (u1 > 0) Y2.forEach(function(y, i){ cell(ctx, lerp(X[0], X[1], u1), lerp(cy1, y, u1), lerp(R[0] * 0.7, R[1], u1), "n2", TS, u2 > 0.5 ? 0.45 : 1, i); });
      if (u2 > 0) Y4.forEach(function(y, i){ var py = Y2[i >> 1], xx = lerp(X[1], X[2], u2), yy = lerp(py, y, u2), rr = lerp(R[1] * 0.7, R[2], u2);
        if (u3 > 0.02){ cell(ctx, xx, yy, rr, "n1", TS, 0.45, i >> 1); sperm(ctx, lerp(xx, X[3] + 22 * sc, u3), yy + Math.sin(t * 2 + i) * 2 * u3, (12 + 9 * u3) * sc, t + i, 1, Math.PI); }
        else cell(ctx, xx, yy, rr, "n1", TS, 1, i >> 1); });
      var labS = ph ? [["spermatocyte I", "2n = 46"], ["spermatocyte II", "n = 23"], ["spermatide", "n = 23"], ["spermatozoïde", "n = 23"]] : [["spermatocyte I", "2n = 46"], ["2 spermatocytes II", "n = 23"], ["4 spermatides", "n = 23"], ["4 spermatozoïdes", "n = 23"]];
      labS.forEach(function(l, i){ var on = i === 0 || (i === 1 && u1 > 0.5) || (i === 2 && u2 > 0.5) || (i === 3 && u3 > 0.5);
        D.text(c, l[0], X[i], L1 + L1h - 30, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 800});
        D.text(c, l[1], X[i], L1 + L1h - 15, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 700}); });
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * u3;
      D.text(c, (4 * nn) + " spermatozoïdes", W - 10, L1 + 18, {size: ph ? 17 : 20, color: "#7a4a10", weight: 900, align: "right"});
      ctx.restore();
      /* ---------- ovogenèse ---------- */
      var cy2 = L2 + L2h * 0.48, o1 = sm((t - 0.8) / 1.4), o2 = f ? sm((t - 6.0) / 1.4) : 0, sIn = f ? sm((t - 4.8) / 1.2) : 0, deg = f ? 0 : sm((t - 8.6) / 1.4), fol = 1 - sm((t - 4.2) / 0.6);
      var RO = [56 * sc, 50 * sc, 48 * sc], gp = 11 * sc, XO = [Math.max(X[0], RO[0] * 1.3 + 10), X[1] + (ph ? 8 : 0), (X[2] + X[3]) / 2];
      /* follicule autour de l'ovocyte I */
      ctx.save(); ctx.globalAlpha = fol * (1 - o1 * 0.5);
      for (var q = 0; q < 24; q++){ var a = q / 24 * 6.283; B5.circ(c, XO[0] + Math.cos(a) * RO[0] * 1.3, cy2 + Math.sin(a) * RO[0] * 1.3, 7 * sc, "#f4d9a8", "rgba(170,130,60,.5)", 0.8); }
      ctx.restore();
      cell(ctx, XO[0], cy2, RO[0], "2n", TO, o1 > 0.5 ? 0.45 : 1);
      if (o1 < 0.5) D.label(c, "bloqué en prophase I", Math.max(6, XO[0] - RO[0] * 0.5), cy2 - RO[0] * 1.3 - 14, {size: 11, color: "#8a2450", align: "left"});
      if (o1 > 0){
        ctx.strokeStyle = "rgba(170,70,100,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(XO[0] + RO[0], cy2); ctx.lineTo(lerp(XO[0], XO[1], o1) - RO[1], cy2); ctx.stroke();
        var ox = lerp(XO[0], XO[1], o1), oal = o2 > 0.5 ? 0.45 : 1 - deg * 0.55;
        zona(ctx, ox, cy2, lerp(RO[0] * 0.9, RO[1], o1), oal);
        cell(ctx, ox, cy2, lerp(RO[0] * 0.9, RO[1], o1), "n2", TO, oal, 0);
        cell(ctx, ox + RO[1] * 0.72, cy2 - RO[1] * 0.72, gp * o1, "", TP, oal);   /* 1er globule polaire */
        if (o1 > 0.8) D.text(c, "1er GP", ox + RO[1] * 0.72 - gp - 4, cy2 - RO[1] * 0.72 - gp - 6, {size: 11, color: "#2c3a4e", weight: 800, align: "right"});
        if (o1 > 0.9 && o2 < 0.5 && deg < 0.5) D.label(c, f && sIn > 0.6 ? "un spermatozoïde entre" : "bloqué en métaphase II", ox, cy2 + RO[1] + 18, {size: 11, color: "#8a2450"});
        if (deg > 0.3) D.label(c, "pas de fécondation : il dégénère", ox, cy2 + RO[1] + 18, {size: 11, color: "#2c3a4e"});
      }
      if (f && sIn > 0 && o2 < 0.95) sperm(ctx, lerp(W + 30, XO[1] + RO[1] * 0.95, sIn), cy2 + RO[1] * 0.35 * sIn + 30 * (1 - sIn), 13 * sc, t, 1, -0.25 * (1 - sIn));
      if (o2 > 0){
        ctx.strokeStyle = "rgba(170,70,100,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(XO[1] + RO[1], cy2); ctx.lineTo(lerp(XO[1], XO[2], o2) - RO[2], cy2); ctx.stroke();
        var zx = lerp(XO[1], XO[2], o2);
        zona(ctx, zx, cy2, RO[2], 1);
        cell(ctx, zx, cy2, RO[2], "n1", TO, 1, 1);
        /* les 3 globules polaires restent contre l'ovule : 2e GP + 1er GP divisé en deux */
        var gpa = [[-0.95, 0.72], [-0.62, 0.92], [-0.28, 1.0]];
        gpa.forEach(function(g, q){ cell(ctx, zx + RO[2] * g[0] * 0.98 * (q === 0 ? -1 : -1) * -1, cy2 - RO[2] * g[1] * 0.98, gp * 0.85 * o2, "", TP, 1); });
        if (o2 > 0.8) D.text(c, ph ? "3 GP" : "3 globules polaires", zx + RO[2] * 0.6, cy2 - RO[2] * 1.32, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
      }
      /* bilan à droite */
      var ok = f && o2 > 0.6;
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * (f ? o2 : deg);
      D.text(c, (f ? nn : 0) + (f && nn > 1 ? " ovules" : " ovule"), W - 10, L2 + 18, {size: ph ? 17 : 20, color: "#8a2450", weight: 900, align: "right"});
      ctx.restore();
      D.text(c, ph ? "tailles non respectées" : "tailles non respectées : l'ovocyte (≈ 0,1 mm) est bien plus gros", W - 10, by - 13, {size: 11, color: "#4a5668", weight: 700, align: "right"});
      var labO = ph ? [["ovocyte I", "2n = 46"], ["ovocyte II", "n = 23"], [f ? "ovule" : "pas d'ovule", "n = 23"]] : [["ovocyte I", "2n = 46"], ["ovocyte II + 1er GP", "n = 23"], [f ? "ovule + 2e GP" : "pas d'ovule", "n = 23"]];
      labO.forEach(function(l, i){ var on = i === 0 || (i === 1 && o1 > 0.5) || (i === 2 && o2 > 0.5);
        D.text(c, l[0], XO[i], L2 + L2h - 34, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 800});
        if (!(i === 2 && !f)) D.text(c, l[1], XO[i], L2 + L2h - 19, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 700}); });
      /* ×n */
      if (nn > 1){ D.text(c, "pour " + nn + " cellules mères", W - 10, L1 + 38, {size: 11, color: "#2c3a4e", weight: 700, align: "right"}); }
      /* barre du film */
      var bx0 = 12, bx1 = W - 12; G.bx0 = bx0; G.bx1 = bx1;
      ctx.fillStyle = "#e3e7ed"; D.rrect(c, bx0, by - 3, bx1 - bx0, 6, 3); ctx.fill();
      ctx.fillStyle = "#8e5aa8"; D.rrect(c, bx0, by - 3, (bx1 - bx0) * tf / T, 6, 3); ctx.fill();
      [[0.8, "méiose I"], [2.6, "méiose II"], [4.5, "ovulation"], [f ? 6.0 : 8.6, f ? "fécondation" : "dégénérescence"]].forEach(function(m, q){ var xm = bx0 + (bx1 - bx0) * m[0] / T; ctx.fillStyle = "#fff"; ctx.fillRect(xm - 1, by - 3, 2, 6); D.text(c, m[1], xm, by + (q % 2 ? 26 : 14), {size: 11, color: "#2c3a4e", weight: 700}); });
      B5.circ(c, bx0 + (bx1 - bx0) * tf / T, by, 7, "#fff", "#8e5aa8", 2.5);
      D.text(c, "glisse le film", bx0, by - 13, {size: 11, color: "#4a5668", weight: 700, align: "left"});
      /* lectures */
      ro.set(0, String(4 * nn)); ro.set(1, f ? String(nn) : "0"); ro.set(2, f ? "0" : String(nn)); ro.set(3, f ? String(3 * nn) + " (1er GP divisé)" : String(nn) + " (1er GP seul)");
      nt.set(f ? "Chaque ovocyte I donne 1 ovule et jusqu'à 3 globules polaires, et chaque spermatocyte I donne 4 spermatozoïdes : " + (4 * nn) + " spermatozoïdes pour " + nn + " ovule" + (nn > 1 ? "s" : "") + "." : "Sans fécondation, la méiose II de l'ovocyte II n'est pas achevée : il n'y a pas d'ovule (ni de 2e globule polaire) ; seul le 1er globule polaire existe.", "ok");
    });
  }
});

/* ---------- puberté ---------- */
/* taille : vitesse de croissance = croissance d'enfance qui s'arrête après la puberté + poussée pubertaire,
   paramètres ajustés sur les tailles médianes de l'OMS (2007) pour un démarrage à 10,5 ans (fille) et 11,5 ans (garçon) */
var PUBG = {f: [115.1, 5.8, 3.0, 1.1, 2.0, 1.6, 0.9, 163.1, 10.5], g: [116.0, 5.6, 3.6, 1.1, 3.5, 2.6, 1.0, 176.1, 11.5]};
function pubInt(P, age, on){
  var h = P[0], t = 6, dt = 0.05;
  while (t < age - 1e-9){ var st = Math.min(dt, age - t), m = t + st / 2; h += (P[1] / (1 + Math.exp((m - (on + P[2])) / P[3])) + P[4] * Math.exp(-0.5 * Math.pow((m - (on + P[5])) / P[6], 2))) * st; t += st; }
  return h;
}
/* la poussée pubertaire est ajustée pour que la taille adulte varie peu avec l'âge de démarrage (≈ 1 cm de moins par année d'avance) */
/* table de taille (pas de 0,05 an) pour un sexe et un âge de démarrage, mise en cache ;
   plafond réaliste de la vitesse de croissance (10 cm/an au pic) : au-delà, la croissance est étalée dans le temps */
var PUB_VMAX = 10, PUB_CACHE = {};
function pubTable(sex, on){
  var key = sex + on; if (PUB_CACHE[key]) return PUB_CACHE[key];
  var P = PUBG[sex], tgt = P[7] - (P[8] - on), corr = tgt - pubInt(P, 18, on), dt = 0.05, n = Math.round(12 / dt), raw = [P[0]], hi = P[0], i;
  for (i = 0; i < n; i++){ var m = 6 + (i + 0.5) * dt; hi += (P[1] / (1 + Math.exp((m - (on + P[2])) / P[3])) + P[4] * Math.exp(-0.5 * Math.pow((m - (on + P[5])) / P[6], 2))) * dt;
    var a = 6 + (i + 1) * dt, u = Math.max(0, Math.min(1, (a - on) / 4)); raw.push(hi + corr * u * u * (3 - 2 * u)); }
  var out = [raw[0]], debt = 0;
  for (i = 1; i <= n; i++){ var dh = raw[i] - raw[i - 1] + debt, mx = PUB_VMAX * dt; if (dh > mx){ debt = dh - mx; dh = mx; } else debt = 0; out.push(out[i - 1] + dh); }
  return (PUB_CACHE[key] = out);
}
function pubHeight(sex, age, on){ var T = pubTable(sex, on), x = (Math.max(6, Math.min(18, age)) - 6) / 0.05, i = Math.min(T.length - 2, Math.floor(x)); return T[i] + (T[i + 1] - T[i]) * (x - i); }
SFA.sim({
  id: "b5-c08-puberte", ch: "c08", tag: "Hormones",
  titre: "Puberté : les hormones sexuelles et les premiers signes",
  resume: "Âge de démarrage et âge observé → glandes actives, taux hormonal, caractères sexuels présents et taille.",
  but: "Le corps grandit de 6 à 18 ans sur la toise : suis la cascade hypothalamus → hypophyse → gonades et regarde les caractères sexuels secondaires apparaître dans l'ordre quand l'hormone monte. Choisis le sexe et l'âge de démarrage de la puberté (il varie d'une personne à l'autre) ; glisse l'âge sur la courbe pour t'arrêter à un âge.",
  aRetenir: "À la puberté, l'hypothalamus et l'hypophyse activent les gonades (FSH, LH) : elles sécrètent les hormones sexuelles (œstrogènes chez la fille, testostérone chez le garçon) qui provoquent les caractères sexuels secondaires. Le moment de démarrage varie de plusieurs années d'une personne à l'autre, mais l'ordre d'apparition est assez constant.",
  piege: "« Être en avance ou en retard » n'est pas anormal tant que le démarrage reste dans la fourchette habituelle (environ 8–13 ans pour les filles, 9–14 ans pour les garçons). Courbe hormonale théorique simplifiée, âges indicatifs ; taille : modèle simplifié de vitesse de croissance ajusté sur les tailles médianes de l'OMS (ordre de grandeur).",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return 600 / Math.max(260, w); }}); c.resize(); } catch (e){}
    var sx = k.seg("Sexe", [["f", "Fille"], ["g", "Garçon"]], "f", function(v){ on.set(v === "f" ? 10.5 : 11.5); });
    var on = k.slider("Âge de démarrage de la puberté", 8, 14, 0.5, 10.5, "ans");
    var ag = k.slider("Âge observé", 6, 18, 0.5, 12, "ans", function(){ grow = null; });
    var ro = k.readouts(["Niveau de l'hormone", "Hormone", "Signes présents", "Prochain signe"]);
    var nt = k.note("", "");
    /* [nom, seuil hormonal, repère, libellé ordinateur (2 lignes), libellé téléphone] ; le pic de croissance est repéré sur la toise */
    var F = [["développement des seins", 0.10, "chest", "développement", "des seins", "seins"], ["pilosité pubienne", 0.20, "pubis", "pilosité", "pubienne", "pilosité"], ["pic de croissance", 0.35, "toise"], ["premières règles", 0.55, "pelvis", "premières", "règles", "règles"]];
    var Gs = [["augmentation du volume des testicules", 0.10, "gonad", "volume des", "testicules ↑", "testicules"], ["pilosité pubienne", 0.25, "pubis", "pilosité", "pubienne", "pilosité"], ["pic de croissance", 0.50, "toise"], ["mue de la voix", 0.60, "throat", "mue de", "la voix", "voix"], ["barbe", 0.75, "chin", "barbe", "", "barbe"]];
    var ORDER = ["chin", "throat", "chest", "pelvis", "pubis", "gonad"];
    function lev(t){ return 1 / (1 + Math.exp(-(t - (on.value + 2.2)) / 1.0)); }
    function tAt(h){ return on.value + 2.2 + Math.log(h / (1 - h)); }
    function half(x){ return S.fmt(Math.round(x * 2) / 2, 1); }
    var geo = {}, drag = false, tm = 0, grow = 0, i;
    /* démo en boucle dès l'ouverture : de 6 à 18 ans en 12 s, pause de 2 s */
    var lp = k.loop(function(dt){ tm += dt; if (grow !== null){ grow = (grow + dt) % 14; ag.set(Math.min(18, 6 + Math.round(grow * 2) / 2)); } k.redraw(); }); lp.play();
    k.button("▶ Rejouer : grandir de 6 à 18 ans", function(){ grow = 0; });
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.x > geo.ax.L - 10 && p.x < geo.ax.R + 10 && p.y > geo.ax.T - 10 && p.y < geo.ax.B + 30;
      if (drag && (t === "down" || t === "drag")){ grow = null; ag.set(Math.max(6, Math.min(18, Math.round(geo.ax.ix(p.x) * 2) / 2))); k.redraw(); }
      if (t === "up") drag = false;
    });
    function lerp(a, b, u){ return a + (b - a) * u; }
    /* silhouette de planche anatomique, de face, symétrique ; renvoie les points d'ancrage */
    function body(ctx, cx, top, floor, Hp, isF, mat, pu){
      var nH = B5.interp([[6, 6], [12, 7], [18, 7.5]], 6 + mat * 12), hh = Hp / nH, hw = hh * 0.39;
      var A = function(c0, f0, g0){ var ad = isF ? f0 : g0; return lerp(c0, ad, pu); };   /* enfant → adulte selon l'avancement pubertaire */
      var yChin = top + hh, yNb = yChin + hh * 0.24, ySh = yNb + hh * 0.1;
      var yAp = top + Hp * lerp(0.255, 0.235, mat), yWa = top + Hp * lerp(0.4, 0.385, mat), yHip = top + Hp * 0.47, yCr = top + Hp * lerp(0.54, 0.5, mat), yKn = top + Hp * lerp(0.765, 0.735, mat), yAn = floor - Hp * 0.035;
      var shH = Hp * A(0.112, 0.114, 0.13), waH = Hp * A(0.078, 0.07, 0.082), hiH = Hp * A(0.084, 0.102, 0.088), nk = hh * (isF ? 0.17 : lerp(0.17, 0.21, pu));
      var knH = Hp * 0.03, anH = Hp * 0.017, armT = Hp * 0.026, armE = Hp * 0.02, armW = Hp * 0.015;
      var yEl = top + Hp * lerp(0.4, 0.385, mat), yWr = top + Hp * lerp(0.53, 0.5, mat);
      var parts = [];
      /* tronc */
      parts.push(function(){ ctx.beginPath();
        ctx.moveTo(cx - nk, yNb - hh * 0.05); ctx.quadraticCurveTo(cx - nk, ySh - hh * 0.02, cx - shH * 0.55, ySh); ctx.quadraticCurveTo(cx - shH, ySh, cx - shH, ySh + hh * 0.35);
        ctx.quadraticCurveTo(cx - shH + armT * 0.8, yAp, cx - waH - (shH - waH) * 0.4, yAp + Hp * 0.03); ctx.quadraticCurveTo(cx - waH, yWa - Hp * 0.04, cx - waH, yWa);
        ctx.quadraticCurveTo(cx - hiH, yWa + Hp * 0.04, cx - hiH, yHip); ctx.lineTo(cx - hiH * 0.98, yCr);
        ctx.lineTo(cx + hiH * 0.98, yCr); ctx.lineTo(cx + hiH, yHip); ctx.quadraticCurveTo(cx + hiH, yWa + Hp * 0.04, cx + waH, yWa);
        ctx.quadraticCurveTo(cx + waH, yWa - Hp * 0.04, cx + waH + (shH - waH) * 0.4, yAp + Hp * 0.03); ctx.quadraticCurveTo(cx + shH - armT * 0.8, yAp, cx + shH, ySh + hh * 0.35);
        ctx.quadraticCurveTo(cx + shH, ySh, cx + shH * 0.55, ySh); ctx.quadraticCurveTo(cx + nk, ySh - hh * 0.02, cx + nk, yNb - hh * 0.05); ctx.closePath(); });
      /* jambes */
      [-1, 1].forEach(function(s){ parts.push(function(){ ctx.beginPath();
        var xo = cx + s * hiH, xi = cx + s * Hp * 0.006, xk = cx + s * (hiH * 0.55), xa = cx + s * hiH * 0.5;
        ctx.moveTo(xo, yHip); ctx.quadraticCurveTo(xo + s * Hp * 0.004, (yHip + yKn) / 2, xk + s * knH, yKn); ctx.quadraticCurveTo(xk + s * knH * 1.25, (yKn + yAn) / 2 - Hp * 0.04, xa + s * anH, yAn);
        ctx.lineTo(xa - s * anH, yAn); ctx.quadraticCurveTo(xk - s * knH * 0.9, (yKn + yAn) / 2 - Hp * 0.04, xk - s * knH, yKn); ctx.quadraticCurveTo(xi + s * Hp * 0.01, (yCr + yKn) / 2, xi, yCr); ctx.lineTo(xo, yCr - Hp * 0.04); ctx.closePath(); });
        parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx + s * (hiH * 0.5 + Hp * 0.008), floor - Hp * 0.014, Hp * 0.026, Hp * 0.015, 0, 0, 7); }); });
      /* bras le long du corps */
      [-1, 1].forEach(function(s){ parts.push(function(){ ctx.beginPath();
        var x0 = cx + s * (shH - armT * 0.6), xe = cx + s * (waH + (shH - waH) * 0.55 + armE * 1.2), xw = cx + s * (hiH + armW * 1.6);
        ctx.moveTo(x0 - s * armT * 0.6, ySh + hh * 0.2); ctx.quadraticCurveTo(cx + s * (shH + armT * 0.5), ySh + hh * 0.05, x0 + s * armT, ySh + hh * 0.45);
        ctx.lineTo(xe + s * armE, yEl); ctx.lineTo(xw + s * armW, yWr); ctx.lineTo(xw - s * armW, yWr); ctx.lineTo(xe - s * armE, yEl); ctx.closePath(); });
        parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx + s * (hiH + armW * 1.6), yWr + Hp * 0.032, armW * 0.95, Hp * 0.036, 0, 0, 7); }); });
      /* cou et tête */
      parts.push(function(){ ctx.beginPath(); ctx.rect(cx - nk, yChin - hh * 0.15, nk * 2, yNb - yChin + hh * 0.15); });
      parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx, top + hh * 0.5, hw, hh * 0.5, 0, 0, 7); });
      /* contour unique : on trace tous les bords épais, puis on remplit par-dessus */
      ctx.save(); ctx.strokeStyle = "#8f7566"; ctx.lineWidth = 2.2; ctx.lineJoin = "round";
      parts.forEach(function(p){ p(); ctx.stroke(); });
      var g = ctx.createLinearGradient(cx - shH * 1.3, 0, cx + shH * 1.3, 0); g.addColorStop(0, "#cdb6a8"); g.addColorStop(0.42, "#e8dad0"); g.addColorStop(1, "#c6ad9f");
      ctx.fillStyle = g; parts.forEach(function(p){ p(); ctx.fill(); });
      ctx.restore();
      return {yChin: yChin, hh: hh, hw: hw, yAp: yAp, yWa: yWa, yHip: yHip, yCr: yCr, yKn: yKn, shH: shH, hiH: hiH, knH: knH, nk: nk,
        hyp: [cx, top + hh * 0.46], hpo: [cx, top + hh * 0.6], half: Math.max(shH + armT, hiH + armW * 2.8)};
    }
    function dotL(ctx, x, y, col, lv){ ctx.save(); ctx.fillStyle = col; ctx.globalAlpha = 0.18 + 0.25 * lv; ctx.beginPath(); ctx.arc(x, y, 6 + 3 * lv, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }
    /* pic de croissance : l'année où la taille augmente le plus (modèle) */
    function peak(sxv, onv){ var best = [0, 6.5]; for (var a = 6.5; a <= 17.5; a += 0.1){ var v = pubHeight(sxv, a + 0.5, onv) - pubHeight(sxv, a - 0.5, onv); if (v > best[0]) best = [v, a]; } return best; }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, isF = sx.value === "f", L = isF ? F : Gs, age = ag.value, h = lev(age), col = isF ? "#b03a6e" : "#0e6f84";
      c.clear();
      var bw = Math.round(W * (ph ? 0.6 : 0.57)), bh = H;
      var bg = ctx.createLinearGradient(0, 0, 0, bh); bg.addColorStop(0, "#f7f7f9"); bg.addColorStop(1, "#ebeef3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, bw, bh);
      var floor = bh - 40; ctx.fillStyle = "#dfe4ec"; ctx.fillRect(0, floor, bw, bh - floor); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, floor, bw, 1.5);
      /* toise */
      var hcm = pubHeight(sx.value, age, on.value), pxcm = ph ? 420 / 185 : (floor - 70) / 185, tx = ph ? 2 : 8, tw = ph ? 14 : 20;
      var tg = ctx.createLinearGradient(tx, 0, tx + tw, 0); tg.addColorStop(0, "#e9dcc2"); tg.addColorStop(1, "#cbb892"); ctx.fillStyle = tg; ctx.fillRect(tx, floor - 185 * pxcm, tw, 185 * pxcm);
      var Hp = hcm * pxcm, top = floor - Hp;
      for (var cm = 0; cm <= 180; cm += 10){ var yy = floor - cm * pxcm; D.line(c, tx + (cm % 50 ? tw * 0.55 : 2), yy, tx + tw, yy, "#7a5b2a", cm % 50 ? 1 : 1.6); }
      /* pic de croissance : accolade sur la toise */
      var pk = peak(sx.value, on.value), pkOn = h >= L.filter(function(e){ return e[2] === "toise"; })[0][1];
      var x0b = tx + tw + 3;
      if (pkOn){
        var ya = floor - pubHeight(sx.value, pk[1] - 0.5, on.value) * pxcm, yb2 = floor - pubHeight(sx.value, pk[1] + 0.5, on.value) * pxcm;
        ctx.fillStyle = "rgba(36,119,90,.25)"; ctx.fillRect(tx, yb2, tw, ya - yb2);
        ctx.strokeStyle = "#1d6a4f"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0b, ya); ctx.quadraticCurveTo(x0b + 5, ya, x0b + 5, (ya + yb2) / 2 + 3); ctx.lineTo(x0b + 8, (ya + yb2) / 2); ctx.lineTo(x0b + 5, (ya + yb2) / 2 - 3); ctx.quadraticCurveTo(x0b + 5, yb2, x0b, yb2); ctx.stroke();
        var ym = Math.max(top + 90, Math.min(floor - 90, (ya + yb2) / 2));
        ctx.save(); ctx.translate(x0b + (ph ? 13 : 16), ym); ctx.rotate(-Math.PI / 2); ctx.font = "800 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#13233a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("pic de croissance : + " + S.fmt(Math.round(pk[0]), 0) + " cm/an", 0, 0); ctx.restore();
      }
      /* corps */
      var cx = ph ? x0b + 76 : 42 + (bw - 42) * 0.33, mat = Math.max(0, Math.min(1, (age - 6) / 12));
      if (!ph) cx = Math.max(cx, x0b + 26 + 185 * pxcm * 0.135);
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.1)"; ctx.beginPath(); ctx.ellipse(cx, floor + 2, Hp * 0.12, 5, 0, 0, 7); ctx.fill(); ctx.restore();
      var Bd = body(ctx, cx, top, floor, Hp, isF, mat, h);
      /* cheveux : masse simple et sobre, sans visage */
      var hcy = top + Bd.hh * 0.5, hrx = Bd.hw, hry = Bd.hh * 0.5;
      ctx.save(); ctx.fillStyle = "#857164"; ctx.strokeStyle = "#5f4e44"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(cx, hcy - hry * 0.08, hrx * 1.06, hry * 1.02, 0, Math.PI * (isF ? 0.92 : 1.02), Math.PI * (isF ? 2.08 : 1.98));
      if (isF){ ctx.lineTo(cx + hrx * 1.08, hcy + hry * 0.75); ctx.quadraticCurveTo(cx + hrx * 0.95, hcy + hry * 0.95, cx + hrx * 0.8, hcy + hry * 0.6); ctx.quadraticCurveTo(cx, hcy - hry * 0.55, cx - hrx * 0.8, hcy + hry * 0.6); ctx.quadraticCurveTo(cx - hrx * 0.95, hcy + hry * 0.95, cx - hrx * 1.08, hcy + hry * 0.75); }
      else ctx.quadraticCurveTo(cx, hcy - hry * 0.45, cx - hrx * 1.0, hcy - hry * 0.05);
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      /* glandes, vaisseau, flux hormonal (ligne fine et quelques particules) */
      var gy = isF ? Bd.yHip - Hp * 0.01 : Bd.yCr - Hp * 0.012, gx = isF ? Bd.hiH * 0.5 : Hp * 0.014, yb = gy - Hp * 0.04;
      var l1 = Math.min(1, h * 1.6 + 0.1), l2 = Math.min(1, h * 1.3 + 0.1), l3 = h;
      ctx.strokeStyle = "rgba(160,60,50,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, Bd.hyp[1]); ctx.lineTo(cx, yb); ctx.lineTo(cx - gx, gy); ctx.moveTo(cx, yb); ctx.lineTo(cx + gx, gy); ctx.stroke();
      var sp = 0.12 + 0.3 * l2;
      for (i = 0; i < 3; i++){
        var u = (tm * sp + i / 3) % 1, x, y, cc;
        if (u < 0.12){ x = cx; y = lerp(Bd.hyp[1], Bd.hpo[1], u / 0.12); cc = pal.violet; }
        else if (u < 0.88){ x = cx; y = lerp(Bd.hpo[1], yb, (u - 0.12) / 0.76); cc = pal.acc; }
        else { var v = (u - 0.88) / 0.12; x = cx + (i % 2 ? 1 : -1) * gx * v; y = lerp(yb, gy, v); cc = pal.acc; }
        ctx.globalAlpha = 0.35 + 0.65 * l2; B5.circ(c, x, y, 2.4, cc, "#fff", 0.8); ctx.globalAlpha = 1;
      }
      dotL(ctx, Bd.hyp[0], Bd.hyp[1], pal.violet, l1); dotL(ctx, Bd.hpo[0], Bd.hpo[1], pal.acc, l2);
      [-1, 1].forEach(function(s){ dotL(ctx, cx + s * gx, gy, col, l3); });
      /* noms des signes apparus, à droite du corps, ordre fixe de haut en bas */
      var tgt = {chest: [cx + Bd.shH * 0.45, Bd.yAp + Hp * 0.02], pubis: [cx + Hp * 0.006, Bd.yCr - Hp * 0.028], pelvis: [cx + Hp * 0.006, Bd.yHip - Hp * 0.02], gonad: [cx + gx + Hp * 0.006, gy + Hp * 0.006], throat: [cx + Bd.nk * 0.3, Bd.yChin + Bd.hh * 0.12], chin: [cx + Bd.hw * 0.45, Bd.yChin - Bd.hh * 0.12]};
      var lx = Math.min(bw - (ph ? 56 : 92), cx + Bd.half + (ph ? 8 : 16)), shown = [];
      ORDER.forEach(function(k2){ L.forEach(function(e){ if (e[2] === k2 && h >= e[1]) shown.push({e: e, t: tgt[k2]}); }); });
      var gap = ph ? 18 : 34, prevY = -99;
      shown.forEach(function(sw){ sw.y = Math.max(sw.t[1], prevY + gap, 20); prevY = sw.y; });
      for (i = shown.length - 1; i >= 0; i--){ var lim = (i === shown.length - 1 ? floor - 20 : shown[i + 1].y - gap); if (shown[i].y > lim) shown[i].y = lim; }
      shown.forEach(function(sw){
        D.line(c, sw.t[0], sw.t[1], lx - 4, sw.y, "#5c6b7e", 1);
        B5.circ(c, sw.t[0], sw.t[1], 2.6, "#1d6a4f", "#fff", 0.8);
        if (ph) D.text(c, sw.e[5], lx, sw.y, {size: 11, color: "#13233a", weight: 800, align: "left"});
        else { D.text(c, sw.e[3], lx, sw.y - 7, {size: 12, color: "#13233a", weight: 800, align: "left"}); if (sw.e[4]) D.text(c, sw.e[4], lx, sw.y + 8, {size: 12, color: "#13233a", weight: 800, align: "left"}); }
      });
      /* taille (à droite de la toise) et âge */
      D.line(c, x0b, top, cx - Bd.hw - 3, top, "rgba(122,91,42,.6)", 1, [3, 3]);
      D.text(c, "≈ " + S.fmt(Math.round(hcm), 0) + " cm", x0b + 2, top - 10, {size: 12, color: "#6b5024", weight: 900, align: "left"});
      D.text(c, S.fmt(age, 1) + " ans", cx, floor + 20, {size: 17, color: "#13233a", weight: 900});
      /* ---------- panneau de droite : cascade, courbe, bilan ---------- */
      var rx0 = bw + (ph ? 8 : 12), rw = W - rx0 - 6;
      ctx.fillStyle = "#fff"; ctx.fillRect(bw, 0, W - bw, H); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(bw, 0, 1, H);
      var steps = [["Hypothalamus", "GnRH", pal.violet, l1], ["Hypophyse", "FSH + LH", pal.acc, l2], [isF ? "Ovaires" : "Testicules", isF ? "œstrogènes" : "testostérone", col, l3]];
      var stp = ph ? 36 : 40;
      steps.forEach(function(s2, q){
        var x = rx0, y = 22 + q * stp, bwid = Math.min(90, rw - 20);
        dotL(ctx, x + 6, y, s2[2], s2[3]);
        D.text(c, s2[0], x + 16, y - 6, {size: ph ? 11.5 : 12, color: s2[2], weight: 900, align: "left"});
        D.text(c, "→ " + s2[1], x + 16, y + 8, {size: 11, color: "#2c3a4e", weight: 700, align: "left"});
        ctx.fillStyle = "#e3e7ed"; ctx.fillRect(x + 16, y + 17, bwid, 3); ctx.fillStyle = s2[2]; ctx.fillRect(x + 16, y + 17, bwid * s2[3], 3);
        if (q < 2) D.line(c, x + 6, y + 8, x + 6, y + stp - 8, s2[2], 1);
      });
      var gt = ph ? 160 : 166, gb = ph ? 380 : 400;
      var ax = D.axes(c, {x0: 6, x1: 18, y0: 0, y1: 1, xl: "âge (ans)", stepX: 4, stepY: 0.5, t: gt, b: H - gb, l: rx0 + (ph ? 22 : 28), r: ph ? 8 : 10});
      geo.ax = ax;
      D.text(c, (isF ? "œstrogènes" : "testostérone") + " (relatif)", rx0, gt - 30, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
      var r0 = isF ? 8 : 9, r1 = isF ? 13 : 14; ctx.fillStyle = "rgba(244,197,66,.2)"; ctx.fillRect(ax.X(r0), ax.T, ax.X(r1) - ax.X(r0), ax.B - ax.T);
      D.text(c, ph ? "démarrage" : "démarrage habituel", ax.X((r0 + r1) / 2), ax.T - 10, {size: 11, color: "#8a4b08", weight: 800});
      var pts = []; for (var t2 = 6; t2 <= 18; t2 += 0.1) pts.push([t2, lev(t2)]);
      D.area(c, ax, lev, 6, age, col, .14); B5.poly(c, ax, pts, col, 2.6);
      L.forEach(function(e){ var ta = tAt(e[1]), done = h >= e[1]; if (ta < 6 || ta > 18) return; B5.circ(c, ax.X(ta), ax.Y(e[1]), 4, done ? "#1d6a4f" : "#fff", done ? "#fff" : "#8a95a3", 1.4); });
      D.line(c, ax.X(age), ax.T, ax.X(age), ax.B, pal.ink, 1.2, [4, 4]); dotL(ctx, ax.X(age), ax.Y(h), pal.ink, 0.5);
      D.text(c, "glisse sur la courbe", (ax.L + ax.R) / 2 - (ph ? 0 : 20), gb + 40, {size: 11, color: "#4a5668", weight: 700});
      var have = L.filter(function(e){ return h >= e[1]; }), nxt = L.filter(function(e){ return h < e[1]; })[0];
      var sy = gb + 82;
      D.text(c, have.length + " / " + L.length, rx0, sy, {size: ph ? 22 : 26, color: "#1d6a4f", weight: 900, align: "left"});
      if (ph){ D.text(c, "caractères sexuels", rx0, sy + 20, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); D.text(c, "secondaires présents", rx0, sy + 34, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); sy += 30; }
      else { D.text(c, "caractères sexuels", rx0 + 72, sy - 7, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); D.text(c, "secondaires présents", rx0 + 72, sy + 8, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); }
      if (nxt){ D.text(c, "prochain :", rx0, sy + 36, {size: 11, color: "#4a5668", weight: 700, align: "left"}); B5.wrap(c, nxt[0] + " (≈ " + half(tAt(nxt[1])) + " ans)", rx0, sy + 53, rw, 15, {size: 11.5, color: "#13233a", weight: 800}); }
      else D.text(c, "tous sont apparus", rx0, sy + 36, {size: 12, color: "#1d6a4f", weight: 800, align: "left"});
      /* lectures */
      ro.set(0, S.fmt(h * 100, 0) + " %"); ro.set(1, isF ? "œstradiol" : "testostérone"); ro.set(2, String(have.length) + " / " + L.length); ro.set(3, nxt ? "≈ " + half(tAt(nxt[1])) + " ans" : "tous présents");
      var lines = have.length ? "Présents : " + have.map(function(e){ return e[0]; }).join(", ") + "." : "Aucun signe pubertaire visible pour l'instant.";
      nt.set(lines + (nxt ? " Prochain : " + nxt[0] + " vers " + half(tAt(nxt[1])) + " ans." : "") + " Taille ≈ " + S.fmt(Math.round(hcm), 0) + " cm (modèle, ordre de grandeur).", "ok");
    });
  }
});

/* ---------- course de spermatozoïdes ---------- */
SFA.sim({
  id: "b5-c08-course", ch: "c08", tag: "Animation",
  titre: "Course de spermatozoïdes : combien arrivent à l'ovocyte ?",
  resume: "Concentration, mobilité, morphologie, pH → nombre de spermatozoïdes qui arrivent et course animée.",
  but: "Règle les paramètres du spermogramme et le pH rencontré. Lance la course : 80 spermatozoïdes (échantillon illustratif) remontent les voies génitales de la femme ; les gris sont détruits. Lis ensuite la perte à chaque étape dans l'entonnoir.",
  aRetenir: "Sur des centaines de millions de spermatozoïdes éjaculés, seuls quelques centaines arrivent près de l'ovocyte. Les spermatozoïdes sont détruits par l'acidité du vagin (pH ≈ 4) ; la glaire cervicale, plus alcaline en période d'ovulation, les laisse passer ; seuls les mobiles et bien formés progressent. Un spermogramme évalue concentration, mobilité et morphologie (valeurs de référence OMS : ≥ 16 millions/mL, mobilité progressive ≥ 30 %, formes normales ≥ 4 %).",
  piege: "Une valeur sous la référence n'est pas un diagnostic : l'infertilité a des causes multiples (masculines, féminines, ou les deux) et un seul spermogramme ne suffit pas. Modèle pédagogique : les coefficients de perte sont arbitraires, seules les tendances sont réalistes.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var conc = k.slider("Concentration", 2, 100, 2, 60, "millions/mL");
    var mob = k.slider("Spermatozoïdes mobiles progressifs", 5, 80, 5, 40, "%");
    var morph = k.slider("Formes normales", 2, 30, 1, 15, "%");
    var ph = k.slider("pH du milieu (vagin ≈ 4, glaire ≈ 7)", 4, 8, 0.5, 7, "");
    var ro = k.readouts(["Éjaculat (3 mL)", "Survivants à l'acidité", "Passent la glaire", "Arrivent à l'ampoule"]);
    var nt = k.note("", "");
    function calc(){
      var tot = conc.value * 3e6, fS = Math.min(0.6, Math.max(0.02, 0.02 + 0.5 * (ph.value - 4) / 3.5)), s1 = tot * fS, s2 = s1 * (mob.value / 100) * 0.5, s3 = s2 * 2e-5 * Math.min(1.5, morph.value / 15);
      return {tot: tot, fS: fS, s1: s1, s2: s2, s3: s3};
    }
    var dots = [], tt = 0, started = false;
    function init(){
      var r = B5.rng(Math.floor(Math.random() * 1e6) + 1); dots = [];
      for (var i = 0; i < 80; i++){ var mobile = r() < mob.value / 100 * 1.2, normal = r() < Math.min(1, morph.value / 15); dots.push({x: 0.01, y: 0.1 + 0.8 * r(), v: mobile ? (normal ? 0.09 + 0.05 * r() : 0.04 + 0.03 * r()) : 0.004, alive: true, done: false, ph: r() * 6.3}); }
      tt = 0; started = true;
    }
    var lp = k.loop(function(dt){
      tt += dt; var m = calc(), die = (1 - m.fS) * 0.35;
      dots.forEach(function(d){
        if (!d.alive || d.done) return;
        d.x += d.v * dt; d.y += (Math.random() - 0.5) * 0.08 * dt * 10; d.y = Math.max(0.05, Math.min(0.95, d.y));
        if (d.x < 0.5 && Math.random() < die * dt) d.alive = false;
        if (d.x >= 0.97){ d.done = true; }
      });
      if (tt > 16 || dots.every(function(d){ return !d.alive || d.done; })){ lp.pause(); }
      k.redraw();
    });
    k.button("Lancer la course", function(){ init(); lp.play(); }, true);
    k.draw(function(){
      c.clear(); var m = calc(), W = c.W, ctx = c.ctx, sh = 340, sw = W - 16;
      D.rrect(c, 8, 8, sw, sh, 12); ctx.fillStyle = "#fdf4f2"; ctx.fill();
      function X(u){ return 8 + u * sw; } function Y(v){ return 8 + v * sh; }
      /* voies génitales */
      ctx.save(); D.rrect(c, 8, 8, sw, sh, 12); ctx.clip();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* trompes */
      [[.5, 1], [.5, -1]].forEach(function(t){
        var sg = t[1], xs = .5 + sg * .15;
        ctx.beginPath(); ctx.moveTo(X(.5 + sg * .13), Y(.40)); ctx.bezierCurveTo(X(.5 + sg * .28), Y(.38), X(.5 + sg * .34), Y(.30), X(.5 + sg * .36), Y(.22));
        ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = "#fbe4df"; ctx.lineWidth = 9; ctx.stroke();
        B5.circ(c, X(.5 + sg * .43), Y(.30), 15, "#f7d9a8", "#c9954a", 2);   /* ovaire */
      });
      /* utérus */
      ctx.beginPath(); ctx.moveTo(X(.35), Y(.34)); ctx.bezierCurveTo(X(.34), Y(.5), X(.44), Y(.58), X(.46), Y(.68)); ctx.lineTo(X(.54), Y(.68)); ctx.bezierCurveTo(X(.56), Y(.58), X(.66), Y(.5), X(.65), Y(.34)); ctx.bezierCurveTo(X(.58), Y(.3), X(.42), Y(.3), X(.35), Y(.34)); ctx.closePath();
      ctx.fillStyle = "#fbe4df"; ctx.fill(); ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 4; ctx.stroke();
      /* col + glaire */
      ctx.fillStyle = "#e7dcfa"; ctx.fillRect(X(.46), Y(.64), X(.08) - X(0), Y(.16) - Y(0)); ctx.strokeStyle = "#8d77cf"; ctx.lineWidth = 3; ctx.strokeRect(X(.46), Y(.64), X(.08) - X(0), Y(.16) - Y(0));
      /* vagin */
      ctx.fillStyle = "#faecc9"; ctx.fillRect(X(.44), Y(.80), X(.12) - X(0), sh); ctx.strokeStyle = "#d9a441"; ctx.strokeRect(X(.44), Y(.80), X(.12) - X(0), sh);
      ctx.restore();
      /* trajet des spermatozoïdes : segments [x, y] */
      var PATH = [[.5, .98], [.5, .74], [.5, .56], [.57, .44], [.70, .36], [.84, .27], [.86, .23]], L = [0], j;
      for (j = 1; j < PATH.length; j++) L.push(L[j - 1] + Math.hypot(PATH[j][0] - PATH[j - 1][0], PATH[j][1] - PATH[j - 1][1]) * (j === 1 || j === 2 ? 1 : 1));
      var TL = L[L.length - 1];
      function at(s){ var d = Math.min(1, Math.max(0, s)) * TL, q = 1; while (q < L.length - 1 && L[q] < d) q++; var f = (d - L[q - 1]) / (L[q] - L[q - 1] || 1), a = PATH[q - 1], b = PATH[q], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return {x: X(a[0] + dx * f), y: Y(a[1] + dy * f), nx: -dy / l, ny: dx / l, tx: dx / l, ty: dy / l}; }
      /* ovocyte */
      var oc = at(1); D.glow(c, oc.x + 10, oc.y - 6, 40, pal.red, .35); B5.circ(c, oc.x + 10, oc.y - 6, 14, "#fff1ef", pal.red, 2.5); B5.circ(c, oc.x + 10, oc.y - 6, 4, "#f2b8ad");
      D.text(c, "ovocyte", oc.x + 10, oc.y - 28, {size: 11, color: pal.red, weight: 800});
      D.label(c, "vagin (acide, pH ≈ 4)", X(.58), Y(.92), {size: 10.5, color: pal.amber, align: "left"});
      D.label(c, "glaire cervicale", X(.58), Y(.71), {size: 10.5, color: pal.violet, align: "left"});
      D.label(c, "utérus", X(.38), Y(.45), {size: 10.5, color: "#a5463a", align: "right"});
      D.label(c, "trompe de Fallope (ampoule)", X(.99), Y(.07), {size: 10.5, color: "#a5463a", align: "right"});
      /* spermatozoïdes */
      var arr = 0, mortt = 0;
      dots.forEach(function(d){
        if (d.done) arr++; if (!d.alive) mortt++;
        var p = at(d.x), off = (d.y - 0.5) * (d.x < .3 ? 56 : d.x < .5 ? 16 : 22);
        var px = p.x + p.nx * off, py = p.y + p.ny * off, ang = Math.atan2(-p.ty, -p.tx);
        var col = d.alive ? (d.done ? pal.green : pal.violet) : "#b9c0cc";
        ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.beginPath();
        for (var q = 0; q <= 6; q++){ var u = q / 6 * 11, w = d.alive && !d.done ? Math.sin(tt * 18 + d.ph - q) * 1.8 : 0; ctx.lineTo(px - p.tx * u + p.nx * w, py - p.ty * u + p.ny * w); }
        ctx.stroke(); B5.circ(c, px, py, 2.8, col);
      });
      if (started) D.display(c, arr + " / 80", 62, sh - 26, {w: 96, h: 44, caption: "arrivés (échantillon)", size: 16});
      if (started) D.label(c, mortt + " détruits", 62, sh - 62, {color: pal.grey, size: 10.5});
      /* entonnoir logarithmique */
      var gy = sh + 22, hh0 = c.H - gy - 8; D.panel(c, 8, gy - 4, sw, hh0 + 4, {shadow: false, fill: "#fbfcfe"});
      var vals = [m.tot, m.s1, m.s2, m.s3], nm = ["éjaculat", "acidité", "glaire", "ampoule"], i, bw = (sw - 16) / 4;
      D.text(c, "Spermatozoïdes restants (échelle log)", 18, gy + 10, {align: "left", size: 11.5, color: pal.grey});
      for (i = 0; i < 4; i++){
        var fr = Math.log10(Math.max(1, vals[i])) / 9, hh = Math.max(3, (hh0 - 70) * fr), bx = 16 + i * bw + 12;
        var gr = ctx.createLinearGradient(0, gy + hh0 - 30 - hh, 0, gy + hh0 - 30); gr.addColorStop(0, i === 3 ? "#3fa77c" : "#8a68e0"); gr.addColorStop(1, i === 3 ? "#24775a" : "#6236c4");
        D.rrect(c, bx, gy + hh0 - 30 - hh, bw - 24, hh, 4); ctx.fillStyle = gr; ctx.fill();
        D.text(c, B5.sci(vals[i], 1), bx + (bw - 24) / 2, gy + hh0 - 30 - hh - 10, {size: 11.5, color: pal.ink, weight: 800});
        D.text(c, nm[i], bx + (bw - 24) / 2, gy + hh0 - 14, {size: 11.5, color: pal.ink});
      }
      ro.set(0, S.sci(m.tot, 2)); ro.set(1, S.sci(m.s1, 2)); ro.set(2, S.sci(m.s2, 2)); ro.set(3, S.fmt(m.s3, 0));
      var low = []; if (conc.value < 16) low.push("concentration"); if (mob.value < 30) low.push("mobilité"); if (morph.value < 4) low.push("morphologie");
      nt.set(low.length ? "Sous les valeurs de référence : " + low.join(", ") + ". Ce n'est qu'un indice, à interpréter par un médecin avec d'autres examens." : "Paramètres dans les valeurs de référence : ≈ " + S.fmt(m.s3, 0) + " spermatozoïdes atteignent l'ampoule (modèle illustratif).", low.length ? "warn" : "ok");
    });
  }
});
})();
