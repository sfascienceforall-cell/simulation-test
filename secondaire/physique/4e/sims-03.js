/* Physique 4e · chapitre 3 · Chute libre et graphes du mouvement */
(function(){
var G = 9.8;
function lnch(u){ u = Math.abs(u); return u + Math.log1p(Math.exp(-2 * u)) - Math.LN2; }
/* chute avec résistance de l'air : v = vt·tanh(g·t/vt) ; x = (vt²/g)·ln cosh(g·t/vt). vt = Infinity : chute libre. */
function posFall(vt, t){ return isFinite(vt) ? vt * vt / G * lnch(G * t / vt) : 0.5 * G * t * t; }
function velFall(vt, t){ return isFinite(vt) ? vt * Math.tanh(G * t / vt) : G * t; }
function timeFall(vt, h){
  if (!isFinite(vt)) return Math.sqrt(2 * h / G);
  var lo = 0, hi = Math.sqrt(2 * h / G) + h / Math.max(0.01, vt) * 2 + 1, i;
  for (i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (posFall(vt, m) < h) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
window.P4chute = {posFall:posFall, velFall:velFall, timeFall:timeFall};

var OBJ = {
  /* boule de bowling : m ≈ 7 kg, Ø ≈ 22 cm, Cx ≈ 0,47, ρair = 1,2 kg/m³ → vlim = √(2mg/(ρ·Cx·S)) ≈ 80 m/s */
  bowling:{n:"Boule de bowling", vt:80, r:12, col:"#27305e"},
  acier:{n:"Bille d'acier", vt:120, r:8, col:"#5f6b7a"},
  tennis:{n:"Balle de tennis", vt:25, r:11, col:"#a3b81a"},
  papier:{n:"Feuille de papier à plat", vt:3, r:0, col:"#8a95a3", shape:"sheet"},
  boule:{n:"Feuille froissée", vt:12, r:7, col:"#b8c0cc"},
  plume:{n:"Plume", vt:1.5, r:0, col:"#b45309", shape:"feather"}
};
function drawObj(c, o, x, y){
  var ctx = c.ctx; ctx.save(); ctx.fillStyle = o.col; ctx.strokeStyle = "#13233a"; ctx.lineWidth = 1.5;
  if (o.shape === "sheet"){ ctx.fillRect(x - 16, y - 12, 32, 4); ctx.strokeRect(x - 16, y - 12, 32, 4); }
  else if (o.shape === "feather"){ ctx.beginPath(); ctx.ellipse(x, y - 11, 4, 13, 0.5, 0, 6.2832); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y - o.r, o.r, 0, 6.2832); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}

SFA.sim({
  id:"p4-c03-tube-vide", ch:"c03", tag:"Classique",
  titre:"Tube à vide : qui tombe le premier ?",
  resume:"Lâche deux objets dans un tube dont tu règles la quantité d'air.",
  but:"Choisis deux objets (ou touche-les pour en changer), la hauteur et la pression de l'air dans le tube (100 % = air normal, 0 % = vide). Lance la chute : les points successifs sont pris à intervalles de temps égaux.",
  aRetenir:"Dans le vide, tous les objets tombent avec la même accélération g ≈ 9,8 m/s², quelle que soit leur masse. Dans l'air, la résistance dépend de la forme et de la surface : elle ralentit surtout les objets légers et « étalés ».",
  piege:"Ce n'est pas la masse qui fait tomber plus vite : dans le vide, la plume et la bille arrivent ensemble. (Les vitesses limites utilisées ici sont des ordres de grandeur pour un modèle simplifié.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.92, 1.3), st = {t:0, run:false, tt:0};
    var keys = Object.keys(OBJ), opts = keys.map(function(i){ return [i, OBJ[i].n]; });
    var selA = k.select("Objet A (à gauche)", opts, "bowling"), selB = k.select("Objet B (à droite)", opts, "plume");
    var h = k.slider("Hauteur de chute", 2, 50, 1, 10, "m");
    var p = k.slider("Air dans le tube", 0, 100, 10, 100, "%");
    var sp = k.seg("Animation", [[1,"×1"],[3,"×3"]], 1);
    var ro = k.readouts(["Temps de A", "Temps de B", "Vitesse au sol de A", "Vitesse au sol de B"]);
    var nt = k.note("", "");
    var mol = [], seed = 11, i;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 110; i++) mol.push({x:rnd(), y:rnd(), vx:(rnd() - 0.5) * 0.22, vy:(rnd() - 0.5) * 0.22});
    var lp = k.loop(function(dt){
      st.tt += dt;
      mol.forEach(function(m){ m.x += m.vx * dt; m.y += m.vy * dt; if (m.x < 0 || m.x > 1) m.vx = -m.vx; if (m.y < 0 || m.y > 1) m.vy = -m.vy; m.x = Math.max(0, Math.min(1, m.x)); m.y = Math.max(0, Math.min(1, m.y)); });
      if (st.run) st.t += dt * sp.value;
      k.redraw();
    });
    lp.play();
    k.button("▶ Lâcher", function(){ st.t = 0; st.run = true; }, true);
    k.button("↺ Remettre en haut", function(){ st.run = false; st.t = 0; });
    function vtOf(o){ var pp = p.value / 100; return pp <= 0 ? Infinity : o.vt / Math.sqrt(pp); }
    var L = {};   /* géométrie, pour la saisie */
    c.pointer(function(type, q){
      if (type !== "down" || st.t > 0) return;
      if (Math.abs(q.y - L.y0) < 34){
        var side = q.x < c.W / 2 ? selA : selB, cur = keys.indexOf(side.value);
        if (Math.abs(q.x - (q.x < c.W / 2 ? L.xa : L.xb)) < 40){ side.set(keys[(cur + 1) % keys.length]); k.redraw(); }
      }
    });
    function drawObj2(o, x, y, tt, air, flying){
      var ctx = c.ctx, R = Math.max(9, c.W / 40), ph = o === OBJ.plume ? 1.3 : 0;
      ctx.save(); ctx.translate(x, y);
      var fl = flying ? Math.sin(tt * 5 + ph) * air : 0;
      if (o.shape === "sheet"){ ctx.translate(fl * 9, 0); ctx.rotate(fl * 0.45); ctx.fillStyle = "#fdfdf7"; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; PX.rr(ctx, -R * 1.5, -2, R * 3, 4, 1.5); ctx.fill(); ctx.stroke(); }
      else if (o.shape === "feather"){ ctx.translate(fl * 10, 0); ctx.rotate(0.3 + fl * 0.6); ctx.fillStyle = "#d9822b"; ctx.strokeStyle = "#8a4b0f"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.42, R * 1.35, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -R * 1.5); ctx.lineTo(0, R * 1.6); ctx.stroke(); }
      else if (o === OBJ.boule){ ctx.beginPath(); for (var a = 0; a < 9; a++){ var ang = a / 9 * 6.2832, rr = R * (0.78 + 0.18 * ((a * 7) % 3) / 2); a ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); } ctx.closePath(); ctx.fillStyle = "#e4e8ee"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.stroke(); }
      else if (o === OBJ.bowling){ var Rb = R * 1.25; PX.ball(c, 0, 0, Rb, o.col); ctx.rotate(flying ? tt * 0.8 : 0.4); ctx.fillStyle = "rgba(220,230,255,.18)"; ctx.beginPath(); ctx.ellipse(Rb * 0.15, Rb * 0.1, Rb * 0.55, Rb * 0.32, 0.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#0b1024"; [[-0.32, -0.42, 0.13], [0.0, -0.5, 0.13], [-0.12, -0.12, 0.16]].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0] * Rb, q[1] * Rb, q[2] * Rb, 0, 6.2832); ctx.fill(); }); }
      else { PX.ball(c, 0, 0, o === OBJ.acier ? R * 0.8 : R, o.col); if (o === OBJ.tennis){ ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(-R * 1.1, 0, R * 0.95, -0.9, 0.9); ctx.stroke(); } }
      ctx.restore();
    }
    k.draw(function(){
      var H = h.value, oA = OBJ[selA.value], oB = OBJ[selB.value], vA = vtOf(oA), vB = vtOf(oB), air = p.value / 100;
      var tA = timeFall(vA, H), tB = timeFall(vB, H), tm = Math.max(tA, tB);
      if (st.run && st.t > tm + 0.8) st.run = false;
      var ph = PX.phone(c), x0 = 52, x1 = c.W - 14, yT = 58, yB = c.H - (ph ? 124 : 80);
      var y0 = yT + 20, y1 = yB - 14, sc = (y1 - y0) / H;
      L.y0 = y0; L.xa = x0 + (x1 - x0) * 0.3; L.xb = x0 + (x1 - x0) * 0.7;
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#f3f6fb", "#e3e9f2");
      /* tube de verre */
      ctx.save();
      ctx.fillStyle = PX.lin(c, x0, 0, x1, 0, [[0, "rgba(190,210,240," + (0.1 + 0.35 * air) + ")"], [0.5, "rgba(235,243,255," + (0.18 + 0.3 * air) + ")"], [1, "rgba(190,210,240," + (0.1 + 0.35 * air) + ")"]]);
      PX.rr(ctx, x0, yT - 10, x1 - x0, yB - yT + 20, 12); ctx.fill(); ctx.strokeStyle = "rgba(95,107,122,.8)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.55)"; PX.rr(ctx, x0 + 8, yT, 5, yB - yT - 6, 3); ctx.fill();
      /* molécules d'air */
      ctx.fillStyle = "rgba(47,127,209,.55)";
      var n = Math.round(air * mol.length);
      for (var j = 0; j < n; j++){ ctx.beginPath(); ctx.arc(x0 + 12 + mol[j].x * (x1 - x0 - 24), yT - 2 + mol[j].y * (yB - yT), 1.9, 0, 6.2832); ctx.fill(); }
      ctx.restore();
      /* bouchon du haut (support de largage) et socle */
      ctx.fillStyle = PX.lin(c, 0, yT - 24, 0, yT - 8, [[0, "#6b7787"], [1, "#3c4756"]]); PX.rr(ctx, x0 - 4, yT - 26, x1 - x0 + 8, 18, 6); ctx.fill();
      ctx.fillStyle = PX.lin(c, 0, yB + 4, 0, yB + 20, [[0, "#6b7787"], [1, "#3c4756"]]); PX.rr(ctx, x0 - 6, yB + 4, x1 - x0 + 12, 18, 6); ctx.fill();
      PX.vruler(c, x0 - 8, y1, y0, 0, H, P4.nice(H / 6), "m");
      /* chronophotographie : un point toutes les dtS secondes */
      var dtS = P4.nice(Math.min(tA, tB) / 5), cnt = 0;
      [[oA, L.xa, vA, tA], [oB, L.xb, vB, tB]].forEach(function(q){
        ctx.save(); ctx.globalAlpha = 0.22;
        for (var s = dtS; s < Math.min(st.t, q[3]) && cnt < 120; s += dtS, cnt++) drawObj2(q[0], q[1], y0 + posFall(q[2], s) * sc, 0, 0, false);
        ctx.restore();
        var done = st.t >= q[3], yy = y0 + Math.min(H, posFall(q[2], Math.min(st.t, q[3]))) * sc;
        drawObj2(q[0], q[1], yy, st.tt, air, st.run && !done);
        S.draw.label(c, q[0].n, q[1], 16, {color:P.acc, size:PX.fs(c, 12)});
        var tl = Math.min(st.t, q[3]);
        S.draw.label(c, S.fmt(tl, 2) + " s", q[1], yB + (ph ? 40 : 42), {color:done ? P.red : "#2c3a4e", size:13});
        if (done && st.t > 0) S.draw.label(c, "arrivé", q[1], yB - 4, {color:P.green, size:11});
      });
      if (st.t === 0){ S.draw.label(c, "touche un objet pour le changer", c.W / 2, y0 + 30, {color:P.grey, size:11}); }
      S.draw.display(c, p.value === 0 ? "VIDE" : S.fmt(p.value, 0) + " %", c.W / 2, yB + (ph ? 90 : 52), {w:ph ? 84 : 96, h:ph ? 36 : 42, caption:"AIR DANS LE TUBE", size:ph ? 15 : 18});
      S.draw.label(c, "● toutes les " + S.fmt(dtS, 2) + " s", x1 - 6, yT + 6, {color:P.grey, size:11, align:"right"});
      ro.set(0, S.fmt(tA, 2) + " s"); ro.set(1, S.fmt(tB, 2) + " s");
      ro.set(2, S.fmt(velFall(vA, tA), 1) + " m/s"); ro.set(3, S.fmt(velFall(vB, tB), 1) + " m/s");
      var d = Math.abs(tA - tB);
      if (p.value === 0) nt.set("Vide : t = √(2h/g) = " + S.fmt(Math.sqrt(2 * H / G), 2) + " s pour tout le monde. Même accélération, même temps.", "");
      else if (d < 0.02) nt.set("Arrivée simultanée (à 0,02 s près) : la résistance de l'air est négligeable pour ces deux objets sur cette hauteur.", "");
      else nt.set((tA < tB ? oA.n : oB.n) + " arrive en premier (écart " + S.fmt(d, 2) + " s). Réduis l'air dans le tube : l'écart diminue.", "warn");
    });
  }
});

SFA.sim({
  id:"p4-c03-lancer-vertical", ch:"c03", tag:"Graphes",
  titre:"Lancer vertical : montée, sommet, descente",
  resume:"Une balle lancée vers le haut : hauteur max., durée de vol et graphiques.",
  but:"Choisis la vitesse de lancer ou tire sur la ligne verte (hauteur max.) pour la régler. Observe la balle et les graphiques y(t) et v(t). Défi : choisis la cible et atteins-la.",
  aRetenir:"Pendant tout le vol (montée, sommet, descente), l'accélération vaut −g (vers le bas). Au sommet, v = 0 mais a ≠ 0. h<sub>max</sub> = v₀²/(2g) ; durée de vol = 2·v₀/g ; on repasse au sol à la même vitesse (en sens inverse).",
  piege:"« Au sommet, l'accélération est nulle » : FAUX. C'est la vitesse qui est nulle un instant, pas l'accélération. Sans air, la montée dure autant que la descente.",
  build:function(k,S){
    var P = S.draw.palette, sc = PX.canvas(k, 0.78, 1.05), gy = PX.canvas(k, 0.32, 0.55), gv = PX.canvas(k, 0.32, 0.55), st = {t:0.8, hint:true}, A = {};
    var v0 = k.slider("Vitesse de lancer", 1, 40, 1, 15, "m/s", function(){ st.hint = false; });
    var tgt = k.select("Défi : hauteur max. visée", [[0,"Libre"],[10,"10 m"],[20,"20 m"],[40,"40 m"]], 0);
    var ts = k.slider("Instant t", 0, 8.2, 0.05, 0.8, "s", function(val){ st.t = val; });
    var ro = k.readouts(["Hauteur max.", "Durée de vol", "y(t)", "v(t)"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t += dt; var tv = 2 * v0.value / G; if (st.t >= tv){ st.t = tv; lp.pause(); } ts.set(st.t); k.redraw(); });
    k.button("▶ Lancer", function(){ st.t = 0; ts.set(0); lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    var geo = {};
    PX.drag(k, sc, function(){ return [{x:geo.hx, y:geo.hy, r:11, set:function(px, py){ st.hint = false; var hm = Math.max(0.6, (geo.gnd - py) / geo.sc); v0.set(Math.max(1, Math.min(40, Math.round(Math.sqrt(2 * G * hm))))); }}]; });
    [[gy, "y"], [gv, "v"]].forEach(function(q){ var g = q[0]; g.pointer(function(type, p){ if (type === "up" || type === "move" || !A.ax) return; var tv = 2 * v0.value / G; st.t = Math.max(0, Math.min(tv, A.ax.ix(p.x))); lp.pause(); ts.set(st.t); k.redraw(); }); });
    k.draw(function(){
      var V0 = v0.value, tv = 2 * V0 / G, hm = V0 * V0 / (2 * G), T = Math.min(st.t, tv), tg = +tgt.value;
      var y = V0 * T - 0.5 * G * T * T, v = V0 - G * T, ph = PX.phone(sc);
      var yTop = 26, gnd = sc.H - 38, Hs = Math.max(hm * 1.12, tg * 1.1, 6), scl = (gnd - yTop) / Hs, xm = sc.W * 0.56;
      geo.gnd = gnd; geo.sc = scl;
      sc.clear(); var ctx = sc.ctx;
      PX.bg(sc, "#cfe3f7", "#eef5fc"); PX.cloud(sc, sc.W * 0.2, 56, 0.9, 0.7); PX.cloud(sc, sc.W * 0.8, 98, 0.7, 0.6);
      PX.ground(sc, gnd, "#8fb87a", 38);
      var Ym = PX.vruler(sc, 40, gnd, yTop, 0, Hs, P4.nice(Hs / 6), "m");
      PX.person(sc, sc.W * 0.28, gnd + 8, ph ? 54 : 70, {col:P.acc, armX:12, armY:T > 0 && T < 0.25 ? -92 : -56});
      /* cible et sommet */
      if (tg > 0){ var yt = Ym(tg), ok = Math.abs(hm - tg) < 0.5; S.draw.line(sc, 44, yt, sc.W - 14, yt, ok ? P.green : P.red, 2, [2, 4]); S.draw.label(sc, "cible " + tg + " m", 80, yt - 12, {color:ok ? P.green : P.red, size:11.5}); if (ok) S.draw.glow(sc, xm, yt, 60, P.green, 0.45); }
      var yh = Ym(hm); geo.hx = sc.W - 34; geo.hy = yh;
      S.draw.line(sc, 44, yh, sc.W - 40, yh, P.green, 1.6, [6, 4]);
      S.draw.label(sc, "h max = " + S.fmt(hm, 1) + " m", sc.W - 62, yh - 13, {color:P.green, align:"right", size:11.5});
      PX.grip(sc, geo.hx, yh, P.green, st.hint ? "tire" : null, 8);
      /* chronophotographie : montée à gauche, descente à droite */
      var dtS = P4.nice(tv / 9);
      ctx.save();
      for (var s = dtS; s < Math.min(T, tv) - 1e-6; s += dtS){ var ys = V0 * s - 0.5 * G * s * s, up = s <= V0 / G; ctx.fillStyle = up ? "rgba(36,119,90,.45)" : "rgba(194,106,12,.5)"; ctx.beginPath(); ctx.arc(xm + (up ? -26 : 26), Ym(ys), 5, 0, 6.2832); ctx.fill(); }
      ctx.restore();
      S.draw.label(sc, "montée", xm - 26, gnd - 12, {color:P.green, size:10.5}); S.draw.label(sc, "descente", xm + 28, gnd - 12, {color:P.amber, size:10.5});
      var yb = Ym(y);
      PX.ball(sc, xm, yb - 9, 9, P.acc, {shadowY:gnd + 2, shadowA:0.2});
      if (Math.abs(v) > 0.05) S.draw.arrow(sc, xm + 18, yb - 9, xm + 18, yb - 9 - Math.sign(v) * Math.min(70, 8 + Math.abs(v) * 1.6), P.amber, 3);
      S.draw.arrow(sc, xm - 18, yb - 9, xm - 18, yb - 9 + 30, P.red, 3);
      S.draw.label(sc, "v", xm + 32, yb - 9 - Math.sign(v || 1) * 18, {color:P.amber, size:12}); S.draw.label(sc, "g", xm - 32, yb + 14, {color:P.red, size:12});
      if (Math.abs(v) < 0.2) S.draw.label(sc, "sommet : v = 0, a = −g", xm, yb - 34, {color:P.ink, size:11.5});
      /* graphiques */
      gy.clear(); var a1 = S.draw.axes(gy, {x0:0, x1:tv, y0:0, y1:hm * 1.15, yl:"y (m)"}); A.ax = a1;
      S.draw.area(gy, a1, function(t){ return V0 * t - 0.5 * G * t * t; }, 0, T, P.acc, 0.13);
      S.draw.fn(gy, a1, function(t){ return V0 * t - 0.5 * G * t * t; }, P.acc, 3); S.draw.dot(gy, a1.X(T), a1.Y(y), 6, P.red);
      S.draw.dot(gy, a1.X(V0 / G), a1.Y(hm), 4.5, P.green);
      gv.clear(); var a2 = S.draw.axes(gv, {x0:0, x1:tv, y0:-V0 * 1.1, y1:V0 * 1.1, xl:"t (s)", yl:"v (m/s)"});
      S.draw.line(gv, a2.X(0), a2.Y(V0), a2.X(tv), a2.Y(-V0), P.green, 3); S.draw.dot(gv, a2.X(T), a2.Y(v), 6, P.red);
      S.draw.label(gv, "pente = −g", a2.X(tv * 0.74), a2.Y(V0 * 0.4), {color:P.green, size:11.5});
      ro.set(0, S.fmt(hm, 1) + " m"); ro.set(1, S.fmt(tv, 2) + " s"); ro.set(2, S.fmt(y, 1) + " m"); ro.set(3, S.fmt(v, 1) + " m/s");
      if (tg > 0) nt.set(Math.abs(hm - tg) < 0.5 ? "Cible atteinte : h max = " + S.fmt(hm, 1) + " m. Vitesse de lancer nécessaire : √(2·g·h) = " + S.fmt(Math.sqrt(2 * G * tg), 1) + " m/s." : "h max = " + S.fmt(hm, 1) + " m : " + (hm < tg ? "trop bas, lance plus vite." : "trop haut, lance moins vite."), Math.abs(hm - tg) < 0.5 ? "" : "warn");
      else nt.set(Math.abs(v) < 0.2 ? "Sommet : v ≈ 0, mais a = −g ≠ 0." : v > 0 ? "Montée : v > 0 et diminue de 9,8 m/s chaque seconde." : "Descente : v < 0, |v| augmente de 9,8 m/s chaque seconde.", "");
    });
  }
});

var ASTRES = [["Lune", 1.62, "#8a95a3"], ["Mars", 3.71, "#b45309"], ["Vénus", 8.87, "#b8860b"], ["Terre", 9.8, "#1e3f8f"], ["Jupiter", 24.8, "#b42318"]];
SFA.sim({
  id:"p4-c03-astres", ch:"c03", tag:"Comparaison",
  titre:"Chute sur d'autres astres",
  resume:"Le même objet lâché sur la Lune, Mars, Vénus, la Terre et Jupiter.",
  but:"Lâche un objet de la même hauteur sur cinq astres (touche un astre pour l'étudier). Change sa masse : le temps de chute ne bouge pas, son poids oui.",
  aRetenir:"L'accélération de chute g dépend de l'astre (Lune 1,6 ; Terre 9,8 ; Jupiter 24,8 m/s²), pas de l'objet. Le temps de chute est t = √(2h/g). Masse (kg) et poids (N, P = m·g) sont deux grandeurs différentes.",
  piege:"La masse ne change pas d'un astre à l'autre ; le poids, si. Un objet de 10 kg reste de 10 kg sur la Lune mais pèse environ six fois moins. (Chute sans atmosphère, modèle simplifié.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.95, 1.4), st = {t:0};
    var h = k.slider("Hauteur de chute", 2, 100, 1, 20, "m");
    var m = k.slider("Masse de l'objet", 1, 100, 1, 10, "kg");
    var sel = k.select("Astre étudié", ASTRES.map(function(a){ return [a[0], a[0] + " (g = " + S.fmt(a[1], 2) + ")"]; }), "Terre");
    var ro = k.readouts(["g de l'astre", "Temps de chute", "Vitesse à l'arrivée", "Poids de l'objet"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t += dt; k.redraw(); });
    k.button("▶ Lâcher", function(){ st.t = 0; lp.play(); }, true);
    k.button("↺ Remettre en haut", function(){ lp.pause(); st.t = 0; });
    var X0 = 44;
    c.pointer(function(type, p){ if (type !== "down") return; var i = Math.floor((p.x - X0) / ((c.W - X0 - 6) / 5)); if (i >= 0 && i < 5){ sel.set(ASTRES[i][0]); k.redraw(); } });
    function planet(x, gnd, w, a, i){
      var ctx = c.ctx, R = w * 0.78, cy = gnd + R * 0.72;
      ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, gnd - 12, w, c.H); ctx.clip();
      var g = ctx.createRadialGradient(x - R * 0.2, cy - R * 0.9, R * 0.1, x, cy, R * 1.1); g.addColorStop(0, PX.shade(a[2], 0.35)); g.addColorStop(1, PX.shade(a[2], -0.35));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, cy, R, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,.14)";
      if (i === 0){ [[-0.3, 7, 6], [0.15, 13, 8], [0.32, 6, 4]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(x + q[0] * w, gnd + q[1], q[2], q[2] * 0.4, 0, 0, 6.2832); ctx.fill(); }); }
      if (i === 3){ ctx.fillStyle = "rgba(60,150,90,.8)"; ctx.beginPath(); ctx.ellipse(x - w * 0.12, gnd + 9, w * 0.2, 5, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + w * 0.25, gnd + 15, w * 0.1, 4, 0, 0, 6.2832); ctx.fill(); }
      if (i === 4){ ctx.fillStyle = "rgba(255,240,220,.35)"; [8, 17, 26].forEach(function(dy, j){ ctx.fillRect(x - w / 2, gnd + dy, w, 3 + (j % 2)); }); }
      ctx.restore();
    }
    k.draw(function(){
      var H = h.value, M = m.value, ph = PX.phone(c), top = 70, gnd = c.H - (ph ? 92 : 84), scl = (gnd - top) / H, cw = (c.W - X0 - 6) / 5, tmax = 0;
      var tfs = ASTRES.map(function(a){ return Math.sqrt(2 * H / a[1]); }), dtS = P4.nice(Math.max.apply(null, tfs) / 10);
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#101b33", "#26365a");
      ctx.fillStyle = "rgba(255,255,255,.7)"; for (var i = 0; i < 46; i++){ ctx.fillRect((i * 97.3) % c.W, (i * 53.7) % (gnd - 20), 1.4, 1.4); }
      PX.vruler(c, X0 - 8, gnd, top, 0, H, P4.nice(H / 6), "m", {col:"#aeb9cc"});
      S.draw.line(c, X0 - 4, top, c.W - 6, top, "rgba(255,255,255,.35)", 1.4, [5, 4]);
      var order = tfs.map(function(t, j){ return [t, j]; }).sort(function(a, b){ return a[0] - b[0]; }), rank = {}; order.forEach(function(o, r){ rank[o[1]] = r + 1; });
      ASTRES.forEach(function(a, i){
        var g = a[1], tf = tfs[i], x = X0 + cw * (i + 0.5), d = Math.min(H, 0.5 * g * st.t * st.t), on = a[0] === sel.value, r = 6 + 7 * Math.sqrt(M / 100);
        tmax = Math.max(tmax, tf);
        if (on){ ctx.fillStyle = "rgba(244,197,66,.10)"; ctx.fillRect(x - cw / 2 + 2, 30, cw - 4, gnd - 30 + 6); }
        planet(x, gnd, cw - 6, a, i);
        ctx.save(); ctx.fillStyle = "rgba(255,255,255,.28)";
        for (var s = dtS; s < Math.min(st.t, tf) - 1e-6; s += dtS){ ctx.beginPath(); ctx.arc(x, top + 0.5 * g * s * s * scl, r * 0.55, 0, 6.2832); ctx.fill(); }
        ctx.restore();
        PX.ball(c, x, top + d * scl - 0, r, on ? "#f4c542" : "#e8edf5");
        S.draw.label(c, a[0], x, 16, {color:on ? P.yellow : "#e8edf5", fill:"rgba(255,255,255,.12)", size:PX.fs(c, 12.5)});
        S.draw.label(c, "g = " + S.fmt(g, 1), x, 42, {color:"#aeb9cc", fill:"rgba(255,255,255,.08)", size:10.5});
        var done = st.t >= tf;
        S.draw.label(c, S.fmt(Math.min(st.t, tf), 2) + " s", x, gnd + (ph ? 40 : 38), {color:done ? P.red : "#2c3a4e", fill:"rgba(255,255,255,.93)", size:12});
        S.draw.label(c, "P = " + S.fmt(M * g, 0) + " N", x, gnd + (ph ? 64 : 62), {color:"#2c3a4e", fill:"rgba(255,255,255,.88)", size:10.5});
        if (st.t >= tmax && st.t > 0) S.draw.label(c, rank[i] + (rank[i] === 1 ? "ᵉʳ" : "ᵉ"), x, gnd + (ph ? 80 : 80), {color:P.yellow, fill:"rgba(255,255,255,.1)", size:11});
      });
      if (st.t > tmax + 0.8) lp.pause();
      var g0 = ASTRES.filter(function(a){ return a[0] === sel.value; })[0][1], t0 = Math.sqrt(2 * H / g0);
      ro.set(0, S.fmt(g0, 2) + " m/s²"); ro.set(1, S.fmt(t0, 2) + " s"); ro.set(2, S.fmt(g0 * t0, 1) + " m/s"); ro.set(3, S.fmt(M * g0, 1) + " N");
      nt.set("Masse : " + M + " kg partout. Rapport Terre/" + sel.value + " pour le poids : " + S.fmt(9.8 / g0, 2) + ". Temps de chute indépendant de la masse.", "");
    });
  }
});

/* =====================  Le parachutiste et la vitesse limite  ===================== */
/* ---------- physique du saut complet (modèle vertical) ---------- */
var PJ_RHO = 1.2, PJ_DT = 0.01, PJ_TD = 3, PJ_TPOS = 1, PJ_SPLAT = 0.52, PJ_STETE = 0.2, PJ_INTRO = 1.6;
/* surface efficace en chute libre : S0 au départ ; chaque changement de position {t, S, from} se fait en PJ_TPOS s */
function pjSfree(S0, ev, t){
  for (var i = ev.length - 1; i >= 0; i--) if (t >= ev[i].t) return ev[i].from + (ev[i].S - ev[i].from) * Math.min(1, (t - ev[i].t) / PJ_TPOS);
  return S0;
}
/* Saut complet. Axe vertical orienté vers le bas pour v et a : dv/dt = g − ρ·S(t)·v²/(2m) ; dh/dt = −v.
   RK4, pas de 0,01 s. Ouverture quand h ≤ Hopen (ou dès t ≥ tMan) : S passe de S(t_ouv) à Sc en PJ_TD s, selon (τ/TD)³
   (extraction du sac et des suspentes, puis gonflage de la voile). */
function pjJump(o){
  var ev = o.ev || [], m = o.m, tO = null, S1 = 0, iO = 0;
  function S(t){ if (tO === null || t < tO) return pjSfree(o.Sff, ev, t); var x = (t - tO) / PJ_TD; return x >= 1 ? o.Sc : S1 + (o.Sc - S1) * x * x * x; }
  function acc(t, v){ return G - PJ_RHO * S(t) * v * v / (2 * m); }
  var T = [], Hh = [], V = [], A = [], SS = [], n = 0, t = 0, h = o.H0, v = 0, amin = 0, tMin = 0;
  for (;;){
    if (tO === null && (h <= o.Hopen || (o.tMan != null && t >= o.tMan))){ tO = t; S1 = pjSfree(o.Sff, ev, t); iO = n; }
    var a = acc(t, v);
    T.push(t); Hh.push(h); V.push(v); A.push(a); SS.push(S(t));
    if (tO !== null && a < amin){ amin = a; tMin = t; }
    var k1 = a, k2 = acc(t + PJ_DT / 2, v + PJ_DT / 2 * k1), k3 = acc(t + PJ_DT / 2, v + PJ_DT / 2 * k2), k4 = acc(t + PJ_DT, v + PJ_DT * k3);
    var nv = v + PJ_DT / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
    var nh = h - PJ_DT / 6 * (v + 2 * (v + PJ_DT / 2 * k1) + 2 * (v + PJ_DT / 2 * k2) + (v + PJ_DT * k3));
    if (nh <= 0 || n > 300000){ var f = h / (h - nh), tl = t + f * PJ_DT, vl = v + f * (nv - v); T.push(tl); Hh.push(0); V.push(vl); A.push(acc(tl, vl)); SS.push(S(tl)); break; }
    n++; t = n * PJ_DT; h = nh; v = nv;
  }
  var N = T.length;
  return {T:T, H:Hh, V:V, A:A, S:SS, N:N, m:m, o:o, tOpen:tO, hOpen:Hh[iO], vOpen:V[iO], amin:amin, tMin:tMin, tLand:T[N - 1], vLand:V[N - 1]};
}
/* état interpolé à l'instant t */
function pjAt(J, t){
  var N = J.N;
  if (!(t > 0)) return {t:0, h:J.H[0], v:0, a:J.A[0], S:J.S[0]};
  if (t >= J.tLand) return {t:J.tLand, h:0, v:J.vLand, a:J.A[N - 1], S:J.S[N - 1]};
  var i = Math.min(N - 2, Math.floor(t / PJ_DT)), f = Math.max(0, Math.min(1, (t - J.T[i]) / (J.T[i + 1] - J.T[i])));
  function L(X){ return X[i] + (X[i + 1] - X[i]) * f; }
  return {t:t, h:L(J.H), v:L(J.V), a:L(J.A), S:L(J.S)};
}
function pjVlim(m, S){ return Math.sqrt(2 * m * G / (PJ_RHO * S)); }
window.P4para = {jump:pjJump, at:pjAt, vlim:pjVlim, sfree:pjSfree};

/* ---------- petite 3D faite main : vecteurs, caméra, primitives triées (peintre) ---------- */
function q3a(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function q3s(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function q3m(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; }
function q3d(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function q3c(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function q3n(a){ var l = Math.sqrt(q3d(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function q3l(a, b, f){ return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
function pjEase(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
var PJ_NEAR = 0.25, PJ_LIGHT = q3n([-0.35, 0.85, 0.45]);
function pjCam(C, L, f, cx, cy){ var F = q3n(q3s(L, C)), R = q3n(q3c(F, [0, 1, 0])), U = q3c(R, F); return {C:C, F:F, R:R, U:U, f:f, cx:cx, cy:cy}; }
function pjDepth(cam, p){ return q3d(q3s(p, cam.C), cam.F); }
function pjP(cam, p){ var d = q3s(p, cam.C), z = q3d(d, cam.F); if (z < PJ_NEAR) return null; return {x:cam.cx + cam.f * q3d(d, cam.R) / z, y:cam.cy - cam.f * q3d(d, cam.U) / z, z:z}; }
/* cylindre arrondi (membre, fuselage) entre A et B, rayons rA, rB en mètres */
function pjCap(L, cam, A, B, rA, rB, col, o){
  var dA = pjDepth(cam, A), dB = pjDepth(cam, B);
  if (dA < PJ_NEAR && dB < PJ_NEAR) return;
  if (dA < PJ_NEAR) A = q3l(A, B, (PJ_NEAR + 0.01 - dA) / (dB - dA)); else if (dB < PJ_NEAR) B = q3l(B, A, (PJ_NEAR + 0.01 - dB) / (dA - dB));
  var a = pjP(cam, A), b = pjP(cam, B); if (!a || !b) return;
  L.push({k:"cap", a:a, b:b, ra:cam.f * rA / a.z, rb:cam.f * rB / b.z, col:col, z:(a.z + b.z) / 2 + (o && o.dz || 0), sh:o && o.sh});
}
function pjSph(L, cam, P, r, col, o){ var p = pjP(cam, P); if (!p) return; L.push({k:"sph", p:p, r:cam.f * r / p.z, col:col, z:p.z + (o && o.dz || 0)}); }
/* polygone plan (coupé au plan proche) ; n = normale extérieure (monde) pour l'ombrage */
function pjPoly(L, cam, pts, col, n, o){
  var i, d = pts.map(function(p){ return pjDepth(cam, p); }), out = [], zs = 0;
  for (i = 0; i < pts.length; i++){
    var j = (i + 1) % pts.length, A = pts[i], B = pts[j], da = d[i], db = d[j];
    if (da >= PJ_NEAR) out.push(A);
    if ((da >= PJ_NEAR) !== (db >= PJ_NEAR)) out.push(q3l(A, B, (PJ_NEAR + 0.002 - da) / (db - da)));
  }
  if (out.length < 3) return;
  var sp = out.map(function(p){ var dd = q3s(p, cam.C), z = Math.max(PJ_NEAR, q3d(dd, cam.F)); zs += z; return {x:cam.cx + cam.f * q3d(dd, cam.R) / z, y:cam.cy - cam.f * q3d(dd, cam.U) / z, z:z}; });
  var c = col;
  if (n){ var br = q3d(n, PJ_LIGHT), fc = q3d(n, cam.F) > 0; c = PX.shade(col, Math.max(-0.6, Math.min(0.35, 0.28 * br - 0.08 - (fc ? 0.18 : 0) + (o && o.off || 0)))); }
  L.push({k:"poly", s:sp, col:c, z:zs / sp.length + (o && o.dz || 0), st:o && o.st, a:o && o.a});
}
function pjLine(L, cam, pts, col, w, o){
  var sp = [], zs = 0; for (var i = 0; i < pts.length; i++){ var q = pjP(cam, pts[i]); if (!q) return; sp.push(q); zs += q.z; }
  L.push({k:"line", s:sp, col:col, w:w, z:zs / sp.length + (o && o.dz || 0)});
}
function pjDraw(ctx, L){
  L.sort(function(a, b){ return b.z - a.z; });
  L.forEach(function(q){
    var g, i;
    if (q.k === "cap"){
      var a = q.a, b = q.b, ra = Math.max(0.6, q.ra), rb = Math.max(0.6, q.rb), dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy);
      ctx.beginPath();
      if (len <= Math.abs(ra - rb) + 0.01){ var rr = Math.max(ra, rb), cc = ra > rb ? a : b; ctx.arc(cc.x, cc.y, rr, 0, 6.2832); dx = 1; dy = 0; len = 1; }
      else {
        var ux = dx / len, uy = dy / len, kk = (ra - rb) / len, s = Math.sqrt(Math.max(0, 1 - kk * kk)), nx = -uy, ny = ux;
        var m1x = kk * ux + s * nx, m1y = kk * uy + s * ny, m2x = kk * ux - s * nx, m2y = kk * uy - s * ny;
        ctx.moveTo(a.x + ra * m1x, a.y + ra * m1y); ctx.lineTo(b.x + rb * m1x, b.y + rb * m1y);
        ctx.arc(b.x, b.y, rb, Math.atan2(m1y, m1x), Math.atan2(m2y, m2x), true);
        ctx.lineTo(a.x + ra * m2x, a.y + ra * m2y);
        ctx.arc(a.x, a.y, ra, Math.atan2(m2y, m2x), Math.atan2(m1y, m1x), true);
      }
      ctx.closePath();
      var nx2 = -dy / len, ny2 = dx / len, R = Math.max(ra, rb); if (nx2 * -0.6 + ny2 * -0.8 < 0){ nx2 = -nx2; ny2 = -ny2; }
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      g = ctx.createLinearGradient(mx + nx2 * R, my + ny2 * R, mx - nx2 * R, my - ny2 * R);
      g.addColorStop(0, PX.shade(q.col, 0.32)); g.addColorStop(0.3, q.col); g.addColorStop(1, PX.shade(q.col, q.sh || -0.45));
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 0.7; ctx.strokeStyle = "rgba(15,27,45,.28)"; ctx.stroke();
    } else if (q.k === "sph"){
      var p = q.p, r = Math.max(0.6, q.r);
      g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.42, r * 0.08, p.x, p.y, r * 1.04);
      g.addColorStop(0, PX.shade(q.col, 0.6)); g.addColorStop(0.4, q.col); g.addColorStop(1, PX.shade(q.col, -0.45));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill(); ctx.lineWidth = 0.6; ctx.strokeStyle = "rgba(15,27,45,.25)"; ctx.stroke();
    } else if (q.k === "poly"){
      ctx.beginPath(); ctx.moveTo(q.s[0].x, q.s[0].y); for (i = 1; i < q.s.length; i++) ctx.lineTo(q.s[i].x, q.s[i].y); ctx.closePath();
      if (q.a != null) ctx.globalAlpha = q.a;
      ctx.fillStyle = q.col; ctx.fill(); if (q.st){ ctx.lineWidth = 0.7; ctx.strokeStyle = q.st; ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath(); ctx.moveTo(q.s[0].x, q.s[0].y); for (i = 1; i < q.s.length; i++) ctx.lineTo(q.s[i].x, q.s[i].y);
      ctx.lineWidth = q.w; ctx.strokeStyle = q.col; ctx.lineCap = "round"; ctx.stroke();
    }
  });
}

/* ---------- le parachutiste : squelette, poses ---------- */
/* repère du corps : x vers sa droite, y vers la tête, z vers le ventre ; origine au centre de masse */
var PJ_POSE = {
  door:{ua:[0.3, -0.5, 0.81], fa:[0.06, -0.1, 1], th:[0.14, -0.45, 0.88], sh:[0.02, -0.93, -0.36], hp:0.25, tilt:-0.3},
  box:{ua:[0.9, 0.26, -0.34], fa:[0.2, 0.96, -0.2], th:[0.42, -0.88, -0.22], sh:[0.2, -0.22, -0.95], hp:1.05, tilt:-Math.PI / 2},
  head:{ua:[0.96, -0.1, 0.26], fa:[0.72, 0.45, 0.5], th:[0.17, -0.98, 0.06], sh:[0.08, -0.99, -0.04], hp:-0.15, tilt:-Math.PI},
  pull:{ua:[0.55, -0.55, -0.62], fa:[0.05, -0.75, -0.66], uaL:[-0.45, 0.86, -0.24], faL:[-0.1, 0.99, -0.1], th:[0.42, -0.88, -0.22], sh:[0.2, -0.22, -0.95], hp:1.05, tilt:-Math.PI / 2},
  can:{ua:[0.32, 0.93, 0.14], fa:[0.06, 0.98, 0.2], th:[0.15, -0.8, 0.58], sh:[0.05, -0.97, -0.24], hp:-0.25, tilt:0.1},
  flare:{ua:[0.36, -0.7, 0.62], fa:[0.1, -0.32, 0.94], th:[0.09, -0.86, 0.5], sh:[0.03, -0.96, -0.3], hp:-0.1, tilt:0.04},
  stand:{ua:[0.22, -0.96, 0.15], fa:[0.14, -0.72, 0.68], th:[0.1, -0.99, 0.06], sh:[0.06, -0.99, -0.06], hp:0, tilt:0}
};
function pjMix(A, B, w){
  if (w <= 0) return A; if (w >= 1) return B;
  var o = {hp:A.hp + (B.hp - A.hp) * w, tilt:A.tilt + (B.tilt - A.tilt) * w};
  ["ua", "fa", "th", "sh"].forEach(function(k){ o[k] = q3n(q3l(A[k], B[k], w)); });
  ["uaL", "faL"].forEach(function(k){ var a = A[k] || PJ_MIRROR(A[k.slice(0, 2)]), b = B[k] || PJ_MIRROR(B[k.slice(0, 2)]); o[k] = q3n(q3l(a, b, w)); });
  return o;
}
function PJ_MIRROR(v){ return [-v[0], v[1], v[2]]; }
/* corps → monde : debout, l'avant (z) regarde +X, la tête (y) vers +Y, la droite (x) vers +Z ; puis bascule « tilt » autour de Z */
function pjB2W(p, tilt, O){
  var X = p[2], Y = p[1], Z = p[0], c = Math.cos(tilt), s = Math.sin(tilt);
  return [O[0] + X * c - Y * s, O[1] + X * s + Y * c, O[2] + Z];
}
var PJ_SUIT = "#f2b51d", PJ_SUIT2 = "#27365a", PJ_RIG = "#2b3446", PJ_STRAP = "#161b24";
function pjBody(L, cam, P, O, flap){
  var tl = P.tilt, W = function(p){ return pjB2W(p, tl, O); }, i;
  var sh = [[0.19, 0.42, -0.01], [-0.19, 0.42, -0.01]], hip = [[0.095, -0.1, 0], [-0.095, -0.1, 0]];
  var ua = [P.ua, P.uaL || PJ_MIRROR(P.ua)], fa = [P.fa, P.faL || PJ_MIRROR(P.fa)], th = [P.th, PJ_MIRROR(P.th)], sk = [P.sh, PJ_MIRROR(P.sh)];
  /* tronc, cou, tête, casque, lunettes */
  pjCap(L, cam, W([0, -0.1, 0.01]), W([0, 0.36, 0]), 0.15, 0.165, PJ_SUIT);
  var hc = [0, 0.6 + 0.02 * Math.cos(P.hp), -0.02 - 0.05 * Math.sin(P.hp) * 0.4], fd = [0, Math.sin(P.hp), Math.cos(P.hp)];
  pjCap(L, cam, W([0, 0.44, 0]), W(hc), 0.055, 0.05, "#e7b48f");
  var hu = [0, Math.cos(P.hp), -Math.sin(P.hp)];   /* « haut » de la tête */
  pjSph(L, cam, W(q3a(hc, q3a(q3m(fd, -0.025), q3m(hu, 0.015)))), 0.132, "#f6f7f9", {dz:0.01});
  pjSph(L, cam, W(q3a(hc, q3a(q3m(fd, 0.05), q3m(hu, -0.035)))), 0.082, "#e9b48c", {dz:-0.004});
  var gl = q3a(hc, q3a(q3m(fd, 0.1), q3m(hu, 0.02)));
  pjCap(L, cam, W(q3a(gl, [0.075, 0, -0.02])), W(q3a(gl, [-0.075, 0, -0.02])), 0.04, 0.04, "#22345a", {dz:-0.03, sh:-0.1});
  pjCap(L, cam, W(q3a(hc, q3a(q3m(fd, -0.01), q3m(hu, 0.09)))), W(q3a(hc, q3a(q3m(fd, -0.12), q3m(hu, 0.06)))), 0.02, 0.02, "#c0321d", {dz:-0.005});
  /* sac (conteneur) sur le dos : boîte */
  var bc = [0, 0.2, -0.2], bs = [0.165, 0.25, 0.075], bx = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (i = 0; i < 6; i++){
    var ax = i >> 1, sg = i & 1 ? -1 : 1, nb = [0, 0, 0]; nb[ax] = sg;
    var u = bx[(ax + 1) % 3], v = bx[(ax + 2) % 3], ctr = q3a(bc, q3m(nb, bs[ax])), su = bs[(ax + 1) % 3], sv = bs[(ax + 2) % 3];
    var pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function(q){ return W(q3a(ctr, q3a(q3m(u, q[0] * su), q3m(v, q[1] * sv)))); });
    var nw = q3s(W(nb), W([0, 0, 0]));
    if (q3d(nw, cam.F) < 0.05) pjPoly(L, cam, pts, PJ_RIG, nw, {st:"rgba(10,14,22,.5)", dz:i === 5 ? 0.02 : 0});
  }
  pjCap(L, cam, W([0, -0.02, -0.27]), W([0, -0.02, -0.3]), 0.05, 0.04, "#c0321d");   /* poignée de la voile extractrice */
  /* sangles du harnais */
  [1, -1].forEach(function(sx){
    pjLine(L, cam, [W([0.12 * sx, 0.45, -0.13]), W([0.13 * sx, 0.49, 0.06]), W([0.1 * sx, 0.3, 0.165]), W([0.09 * sx, -0.06, 0.155])], PJ_STRAP, Math.max(1.2, cam.f * 0.03 / Math.max(1, pjDepth(cam, O))), {dz:-0.12});
    pjLine(L, cam, [W([0.09 * sx, -0.06, 0.155]), W([0.17 * sx, -0.16, 0.06]), W([0.12 * sx, -0.18, -0.1]), W([0.1 * sx, 0.0, -0.16])], PJ_STRAP, Math.max(1.2, cam.f * 0.03 / Math.max(1, pjDepth(cam, O))), {dz:-0.1});
  });
  pjLine(L, cam, [W([0.1, 0.3, 0.168]), W([-0.1, 0.3, 0.168])], PJ_STRAP, Math.max(1, cam.f * 0.022 / Math.max(1, pjDepth(cam, O))), {dz:-0.14});
  /* bras et jambes (le tissu de la combinaison bat un peu avec le vent : flap) */
  for (i = 0; i < 2; i++){
    var e = q3a(sh[i], q3m(ua[i], 0.29)), w = q3a(e, q3m(fa[i], 0.27)), k = q3a(hip[i], q3m(th[i], 0.43)), an = q3a(k, q3m(sk[i], 0.43));
    var ft = q3n(q3a([0, 0, 1], q3m(sk[i], -q3d([0, 0, 1], sk[i])))), fl = flap * (i ? 1 : -1) * 0.012;
    pjCap(L, cam, W(sh[i]), W(e), 0.068 + fl, 0.058, PJ_SUIT);
    pjCap(L, cam, W(e), W(w), 0.056, 0.045, PJ_SUIT2);
    pjSph(L, cam, W(q3a(w, q3m(fa[i], 0.05))), 0.048, "#1b1f27");
    pjCap(L, cam, W(hip[i]), W(k), 0.092 + fl, 0.07, PJ_SUIT);
    pjCap(L, cam, W(k), W(an), 0.066, 0.05, PJ_SUIT2);
    pjCap(L, cam, W(an), W(q3a(an, q3m(ft, 0.2))), 0.05, 0.045, "#3a3f4a");
  }
}

/* ---------- la voile (aile à caissons) ---------- */
var PJ_CELLS = ["#1f4b9e", "#f3f1ea", "#f2b51d", "#1f4b9e", "#c0321d", "#1f4b9e", "#f2b51d", "#f3f1ea", "#1f4b9e"];
var PJ_CH = [0, 0.08, 0.25, 0.5, 0.75, 1], PJ_TH = [0.55, 0.86, 1, 0.86, 0.5, 0.06];
/* q : gonflage (0 à 1) ; len : longueur des suspentes ; fr : {O, ex, ey, ez} repère de la voile (O = confluence des élévateurs) */
function pjCanopy(L, cam, q, len, fr, lines){
  var nc = PJ_CELLS.length, phi = 0.78 * (0.06 + 0.94 * q), Ra = len, ch = 2.7 * (0.3 + 0.7 * q), tm = 0.4 * q + 0.04, x0 = 0.95 * (0.3 + 0.7 * q);
  function P(s, c, off){ var a = phi * s, r = Ra + off, p = q3a(fr.O, q3a(q3m(fr.ex, x0 - c * ch), q3a(q3m(fr.ey, r * Math.cos(a)), q3m(fr.ez, r * Math.sin(a))))); if (fr.floor != null && p[1] < fr.floor) p[1] = fr.floor; return p; }
  function N(s){ var a = phi * s; return q3a(q3m(fr.ey, Math.cos(a)), q3m(fr.ez, Math.sin(a))); }
  function TH(j, rib){ return tm * PJ_TH[j] * (rib ? 0.84 : 1); }
  var i, j, ribs = [];
  for (i = 0; i <= nc; i++) ribs.push(-1 + 2 * i / nc);
  for (i = 0; i < nc; i++){
    var s0 = ribs[i], s1 = ribs[i + 1], sm = (s0 + s1) / 2, col = PJ_CELLS[i];
    /* dessous */
    pjPoly(L, cam, [P(s0, 0.02, 0.06 * tm), P(s1, 0.02, 0.06 * tm), P(s1, 1, 0), P(s0, 1, 0)], col, q3m(N(sm), -1), {st:"rgba(10,14,22,.25)", off:-0.12});
    /* bouche du caisson (bord d'attaque ouvert) */
    pjPoly(L, cam, [P(s0, 0.02, 0.06 * tm), P(s1, 0.02, 0.06 * tm), P(s1, 0, TH(0, true)), P(sm, 0, TH(0, false)), P(s0, 0, TH(0, true))], "#26170f", null, {dz:0.02});
    /* dessus bombé : deux demi-caissons × 5 tranches de corde */
    for (j = 0; j < PJ_CH.length - 1; j++){
      var c0 = PJ_CH[j], c1 = PJ_CH[j + 1];
      pjPoly(L, cam, [P(s0, c0, TH(j, true)), P(sm, c0, TH(j, false)), P(sm, c1, TH(j + 1, false)), P(s0, c1, TH(j + 1, true))], col, N((s0 + sm) / 2), {st:"rgba(10,14,22,.18)"});
      pjPoly(L, cam, [P(sm, c0, TH(j, false)), P(s1, c0, TH(j, true)), P(s1, c1, TH(j + 1, true)), P(sm, c1, TH(j + 1, false))], col, N((sm + s1) / 2), {st:"rgba(10,14,22,.18)"});
    }
  }
  /* stabilisateurs (côtés) */
  [-1, 1].forEach(function(sd){
    var pts = []; for (j = 0; j < PJ_CH.length; j++) pts.push(P(sd, PJ_CH[j], TH(j, true)));
    for (j = PJ_CH.length - 1; j >= 0; j--) pts.push(P(sd, PJ_CH[j], 0));
    pjPoly(L, cam, pts, "#1f4b9e", q3m(fr.ez, sd), {st:"rgba(10,14,22,.3)"});
  });
  /* suspentes : 4 rangées par nervure, vers les deux élévateurs */
  if (lines){
    var rL = lines[0], rR = lines[1];
    for (i = 0; i <= nc; i++) [0.06, 0.32, 0.58, 0.86].forEach(function(c){
      var a = P(ribs[i], c, 0); lines.out.push([ribs[i] < 0 ? rL : rR, a]);
    });
  }
  return {top:P(0, 0.3, tm), N:N};
}

/* ---------- l'avion (repère : X vers l'avant, Y vers le haut, Z côté porte) ---------- */
function pjPlane(L, cam, O, prop){
  function W(p){ return q3a(O, p); }
  var fz = -0.85, fy = 0.75, white = "#eef1f5";
  pjCap(L, cam, W([-7.2, fy + 0.45, fz]), W([-3.5, fy, fz]), 0.22, 0.86, white);
  pjCap(L, cam, W([-3.5, fy, fz]), W([5.2, fy, fz]), 0.86, 0.86, white);
  pjCap(L, cam, W([5.2, fy, fz]), W([7.8, fy - 0.12, fz]), 0.86, 0.42, white);
  /* bande rouge, porte, hublots (côté porte) */
  pjPoly(L, cam, [W([-5.6, 0.3, -0.12]), W([7.2, 0.3, -0.32]), W([7.2, 0.5, -0.3]), W([-5.6, 0.5, -0.08])], "#c0321d", null, {dz:-0.6});
  pjPoly(L, cam, [W([-0.65, 0.05, 0.0]), W([0.65, 0.05, 0.0]), W([0.65, 1.42, -0.12]), W([-0.65, 1.42, -0.12])], "#1a2232", null, {dz:-0.08, st:"#6b7787"});
  pjPoly(L, cam, [W([-0.65, 0.05, 0.02]), W([0.65, 0.05, 0.02]), W([0.65, 0.05, -0.6]), W([-0.65, 0.05, -0.6])], "#59626f", [0, 1, 0], {dz:-0.06});
  for (var x = -3.4; x < 4.6; x += 1.05) if (x < -1.1 || x > 1.0) pjPoly(L, cam, [W([x, 0.95, -0.16]), W([x + 0.5, 0.95, -0.16]), W([x + 0.5, 1.3, -0.3]), W([x, 1.3, -0.3])], "#2a3a52", null, {dz:-0.65});
  /* aile haute, haubans, moteurs, hélices */
  var wy = fy + 0.9;
  pjPoly(L, cam, [W([4.3, wy, fz - 9.8]), W([4.3, wy, fz + 9.8]), W([2.3, wy + 0.05, fz + 9.6]), W([2.3, wy + 0.05, fz - 9.6])], "#e6e9ee", [0, 1, 0], {st:"rgba(10,14,22,.25)"});
  pjPoly(L, cam, [W([4.3, wy, fz - 9.8]), W([4.3, wy, fz + 9.8]), W([4.25, wy - 0.18, fz + 9.8]), W([4.25, wy - 0.18, fz - 9.8])], "#c9ced6", [1, 0, 0]);
  [-1, 1].forEach(function(sd){
    pjCap(L, cam, W([3.0, 0.1, fz + sd * 0.7]), W([3.2, wy - 0.1, fz + sd * 3.0]), 0.05, 0.05, "#aab2bd");
    var ez = fz + sd * 3.2;
    pjCap(L, cam, W([2.0, wy - 0.25, ez]), W([5.6, wy - 0.3, ez]), 0.36, 0.3, white);
    var pc = W([5.75, wy - 0.3, ez]), pts = [];
    for (var a = 0; a < 18; a++) pts.push(q3a(pc, [0, 1.3 * Math.cos(a / 18 * 6.2832), 1.3 * Math.sin(a / 18 * 6.2832)]));
    pjPoly(L, cam, pts, "rgba(60,70,85,.22)", null, {dz:-0.1});
    var b = prop + sd; pjLine(L, cam, [q3a(pc, [0, 1.25 * Math.cos(b), 1.25 * Math.sin(b)]), q3a(pc, [0, -1.25 * Math.cos(b), -1.25 * Math.sin(b)])], "rgba(30,35,45,.45)", 2, {dz:-0.12});
  });
  /* empennage */
  pjPoly(L, cam, [W([-5.0, fy + 0.7, fz]), W([-6.8, fy + 0.7, fz]), W([-7.6, fy + 2.9, fz]), W([-6.6, fy + 2.9, fz])], "#e3e7ec", [0, 0, 1], {st:"rgba(10,14,22,.25)"});
  pjPoly(L, cam, [W([-6.4, fy + 1.6, fz - 3.1]), W([-6.4, fy + 1.6, fz + 3.1]), W([-7.5, fy + 1.6, fz + 3.0]), W([-7.5, fy + 1.6, fz - 3.0])], "#dfe3e8", [0, 1, 0], {st:"rgba(10,14,22,.25)"});
}

/* ---------- textures du décor (dessinées une fois, hors écran) ---------- */
function pjRnd(seed){ return function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
function pjTex(){
  if (pjTex.c) return pjTex.c;
  var N = 1024, cv = document.createElement("canvas"); cv.width = cv.height = N; var x = cv.getContext("2d"), r = pjRnd(9), i, j;
  var cols = ["#86ae63", "#7aa45a", "#95bd70", "#a6c27a", "#d3c27c", "#cdb66f", "#b39c74", "#6e9852", "#9ab96c", "#c6c08c", "#8cb36a", "#b8bf7a", "#a08a66"];
  x.fillStyle = "#86ad66"; x.fillRect(0, 0, N, N);
  /* parcelles : rangées de hauteurs variées, champs de largeurs variées, décalés d'une rangée à l'autre (la texture se raccorde) */
  function wrapRect(X, Y, w, h, fn){ fn(X, Y, w, h); if (X + w > N) fn(X - N, Y, w, h); }
  var yb = [0]; while (yb[yb.length - 1] < N - 60) yb.push(yb[yb.length - 1] + 36 + Math.floor(r() * 64)); yb[yb.length - 1] = N;
  for (j = 0; j < yb.length - 1; j++){
    var y0 = yb[j], hh = yb[j + 1] - y0, xo = Math.floor(r() * N), xx = 0;
    while (xx < N){
      var w = Math.min(N - xx, 30 + Math.floor(r() * 90)); if (N - xx - w < 24) w = N - xx;
      var split = hh > 50 && r() < 0.35, parts = split ? [[0, hh * (0.4 + 0.2 * r())], [0, 0]] : [[0, hh]];
      if (split) parts[1] = [parts[0][1], hh - parts[0][1]];
      parts.forEach(function(pp){
        var c = cols[Math.floor(r() * cols.length)];
        wrapRect(xo + xx, y0 + pp[0], w, pp[1], function(X, Y, W2, H2){ x.fillStyle = c; x.fillRect(X, Y, W2, H2); x.strokeStyle = "rgba(60,90,48,.6)"; x.lineWidth = 1.3; x.strokeRect(X + 0.5, Y + 0.5, W2 - 1, H2 - 1); });
        if (r() < 0.25) wrapRect(xo + xx, y0 + pp[0], w, pp[1], function(X, Y, W2, H2){ x.fillStyle = "rgba(255,255,240,.10)"; x.fillRect(X + 2, Y + 2, W2 * 0.5, H2 - 4); });
      });
      xx += w;
    }
  }
  /* bois, routes, rivière, villages (dessinés aussi décalés de ±N pour que la texture se raccorde) */
  function wrap(fn){ [-N, 0, N].forEach(function(dx){ [-N, 0, N].forEach(function(dy){ x.save(); x.translate(dx, dy); fn(); x.restore(); }); }); }
  var woods = []; for (i = 0; i < 18; i++) woods.push([r() * N, r() * N, 12 + 30 * r(), r()]);
  wrap(function(){
    woods.forEach(function(w){ for (var k = 0; k < 9; k++){ x.fillStyle = k % 3 ? "#4e7a42" : "#5a8a4b"; x.beginPath(); x.arc(w[0] + Math.cos(k * 2.4 + w[3] * 6) * w[2] * 0.8, w[1] + Math.sin(k * 1.7 + w[3] * 4) * w[2] * 0.55, w[2] * (0.45 + 0.2 * ((k * 7) % 3) / 2), 0, 6.2832); x.fill(); } });
    x.strokeStyle = "#d9d3c3"; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 300); x.lineTo(N, 300 + N); x.stroke();
  });
  x.strokeStyle = "#d9d3c3"; x.lineWidth = 2.2;
  [190, 700].forEach(function(p){ x.beginPath(); x.moveTo(0, p + 0.5); x.lineTo(N, p + 0.5); x.stroke(); });
  [430].forEach(function(p){ x.beginPath(); x.moveTo(p + 0.5, 0); x.lineTo(p + 0.5, N); x.stroke(); });
  x.strokeStyle = "#6e9cc4"; x.lineWidth = 4.5; x.lineJoin = "round"; x.beginPath();
  for (i = 0; i <= 96; i++){ var yy = i / 96 * N, xr = 820 + 70 * Math.sin(i / 96 * 6.2832 * 2) + 28 * Math.sin(i / 96 * 6.2832 * 5); i ? x.lineTo(xr, yy) : x.moveTo(xr, yy); }
  x.stroke();
  [[430, 190], [430, 700], [700, 400]].forEach(function(v){ for (var k = 0; k < 30; k++){ x.fillStyle = r() < 0.6 ? "#b5523b" : "#8d8f96"; x.fillRect(v[0] - 28 + r() * 56, v[1] - 22 + r() * 44, 3 + 3 * r(), 3 + 3 * r()); } });
  return pjTex.c = cv;
}
var PJ_TEX_M = 3000;   /* la texture couvre 3 000 m × 3 000 m */
/* versions réduites (moyennées) de la texture, pour le sol lointain : pas de scintillement */
function pjMips(tex){
  if (pjMips.l) return pjMips.l;
  var l = [tex], cur = tex;
  for (var i = 0; i < 4; i++){ var n = cur.width / 2, cv = document.createElement("canvas"); cv.width = cv.height = n; var x = cv.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(cur, 0, 0, n, n); l.push(cv); cur = cv; }
  return pjMips.l = l;
}
function pjSprite(kind){
  var key = "_" + kind; if (pjSprite[key]) return pjSprite[key];
  var cv = document.createElement("canvas"), x = cv.getContext("2d");
  if (kind === "puff"){
    cv.width = cv.height = 128;
    var g = x.createRadialGradient(56, 54, 6, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.55, "rgba(250,252,255,.92)"); g.addColorStop(0.8, "rgba(236,242,250,.55)"); g.addColorStop(1, "rgba(230,238,248,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    var g2 = x.createLinearGradient(0, 50, 0, 128); g2.addColorStop(0, "rgba(150,165,190,0)"); g2.addColorStop(1, "rgba(150,165,190,.35)");
    x.globalCompositeOperation = "source-atop"; x.fillStyle = g2; x.fillRect(0, 0, 128, 128);
  } else {
    cv.width = 64; cv.height = 96;
    x.fillStyle = "#6b4a2e"; x.fillRect(29, 58, 6, 36);
    [[32, 40, 24], [22, 50, 15], [42, 50, 15], [32, 26, 17]].forEach(function(b){ var g3 = x.createRadialGradient(b[0] - b[2] * 0.4, b[1] - b[2] * 0.4, 2, b[0], b[1], b[2]); g3.addColorStop(0, "#7fb35e"); g3.addColorStop(1, "#2f5a2a"); x.fillStyle = g3; x.beginPath(); x.arc(b[0], b[1], b[2], 0, 6.2832); x.fill(); });
  }
  return pjSprite[key] = cv;
}
/* nuages : amas de bouffées autour d'une couche (altitude relative dY) */
var PJ_PUFFS = (function(){
  var r = pjRnd(21), out = [], i, k;
  for (i = 0; i < 34; i++){
    var a = r() * 6.2832, d = 500 + 6500 * Math.sqrt(r()), cx = Math.cos(a) * d, cz = Math.sin(a) * d, n = 3 + Math.floor(r() * 4);
    for (k = 0; k < n; k++) out.push([cx + (r() - 0.5) * 360, (r() - 0.5) * 90, cz + (r() - 0.5) * 300, 70 + 110 * r()]);
  }
  /* amas tout près de la verticale du saut : on le traverse */
  [[30, 10, -14, 26], [-22, -16, -30, 32], [8, 34, -48, 22], [44, -30, 12, 18], [-40, 20, 20, 20], [16, -8, 26, 16]].forEach(function(p){ out.push(p); });
  return out;
})();

/* ---------- la simulation ---------- */
SFA.sim({
  id:"p4-c03-parachute", ch:"c03", tag:"Vitesse limite",
  titre:"Le parachutiste et la vitesse limite",
  resume:"Un saut complet : chute libre jusqu'à la vitesse limite, ouverture du parachute (il ralentit), puis nouvelle vitesse limite jusqu'au sol.",
  but:"Regarde le saut en entier, de la sortie de l'avion à l'atterrissage. Clique sur la scène (ou sur « Ouvrir le parachute ») pour ouvrir plus tôt, change de position en chute libre, et suis les deux forces : le poids P et la résistance de l'air R. Glisse sur la scène pour tourner la vue, et sur le graphique pour revoir un instant.",
  aRetenir:"La résistance de l'air R grandit avec la vitesse. Tant que R &lt; P, le parachutiste accélère ; quand R = P, les forces se compensent : d'après le principe d'inertie, il tombe à vitesse constante, la <b>vitesse limite</b> (≈ 50 m/s ≈ 180 km/h à plat pour 80 kg). Le parachute multiplie la surface (0,45 m² → 40 m²) : R devient bien plus grande que P, il ralentit jusqu'à une nouvelle vitesse limite d'environ 5,7 m/s (21 km/h).",
  piege:"À l'ouverture, le parachutiste <b>ne remonte pas</b> : sa vitesse reste vers le bas, mais elle diminue (accélération vers le haut, environ 3 à 4 g). Et « vitesse limite » ne veut pas dire « il s'arrête » : il continue de tomber, à vitesse constante. (Modèle simplifié : R = ½·ρ·S·v², ρ = 1,2 kg/m³, S = surface efficace ; mouvement vertical seulement.)",
  build:function(k, S){
    var P = S.draw.palette, c = PX.canvas(k, 0.86, 1.14), gr = PX.canvas(k, 0.44, 0.66);
    var st = {t:-PJ_INTRO, play:true, hold:0, yaw:0.62, pitch:0.1, ev:[], tMan:null, S0:PJ_SPLAT, mode:"v", zoom:false, sc:0, ro:0, note:"", prop:0};
    var bOpen = k.button("Ouvrir le parachute", function(){ openNow(); }, true);
    var bPause = k.button("❚❚ Pause", function(){ st.play = !st.play; });
    k.button("↺ Rejouer", function(){ restart(); });
    var pos = k.seg("Position en chute libre", [["plat", "À plat, bras écartés"], ["tete", "Tête en bas"]], "plat", function(v){
      var Sv = v === "tete" ? PJ_STETE : PJ_SPLAT;
      if (st.t > 0 && st.t < J.tOpen){ st.ev = st.ev.filter(function(e){ return e.t < st.t; }); st.ev.push({t:st.t, S:Sv, from:pjSfree(st.S0, st.ev, st.t)}); }
      else { st.S0 = Sv; st.ev = []; }
      rebuild();
    });
    var ro = k.readouts(["Altitude", "Vitesse v", "Accélération a", "Forces", "Vitesse limite (S actuelle)", "Durée de chute libre", "Décélération max.", "Vitesse à l'atterrissage"]);
    var nt = k.note("", "");
    var h0 = k.slider("Altitude de largage", 1500, 4500, 100, 3000, "m", function(){ if (hO.value > h0.value - 500) hO.set(h0.value - 500); replan(); });
    var hO = k.slider("Altitude d'ouverture", 600, 3000, 100, 1000, "m", function(){ if (hO.value > h0.value - 500) hO.set(h0.value - 500); replan(); });
    var ms = k.slider("Masse (avec équipement)", 50, 120, 5, 80, "kg", function(){ replan(); });
    var sc = k.slider("Surface efficace de la voile", 20, 60, 1, 40, "m²", function(){ replan(); });
    var rate = k.seg("Vitesse de lecture", [["auto", "Auto"], ["1", "×1"], ["5", "×5"], ["20", "×20"]], "auto");
    var J;
    function rebuild(){ J = pjJump({m:ms.value, H0:h0.value, Hopen:hO.value, Sff:st.S0, Sc:sc.value, ev:st.ev, tMan:st.tMan}); if (st.t > J.tLand) st.t = J.tLand; }
    function replan(){ st.S0 = pos.value === "tete" ? PJ_STETE : PJ_SPLAT; st.ev = []; st.tMan = null; rebuild(); }
    function restart(){ st.t = -PJ_INTRO; st.hold = 0; st.play = true; replan(); }
    function openNow(){ if (st.t > 0.3 && st.t < J.tOpen){ st.tMan = st.t; rebuild(); } }
    rebuild();
    /* lecture : « Auto » ralentit à la sortie, à l'ouverture et à l'atterrissage */
    function rateAt(t){
      if (rate.value !== "auto") return +rate.value;
      if (t < 0) return 1;
      var tO = J.tOpen, tL = J.tLand, RF = Math.max(5, (tO - 8) / 7), RC = Math.max(15, (tL - tO - 20) / 12);
      function rp(x, x0, x1, y0, y1){ var u = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return y0 + (y1 - y0) * u; }
      if (t < tO) return Math.max(1, Math.min(rp(t, 2.5, 5, 1, RF), rp(t, tO - 2, tO - 0.5, RF, 1)));
      if (t < tO + 4) return 1;
      return Math.max(1, Math.min(rp(t, tO + 4, tO + 8, 1, RC), rp(t, tL - 14, tL - 9, RC, 2)));
    }
    var lp = k.loop(function(dt){
      if (st.play){
        if (st.t < J.tLand){ var r0 = rateAt(st.t); st.t = st.t < 0 ? st.t + dt : Math.min(J.tLand, st.t + dt * r0); st.hold = 0; }
        else { st.hold += dt; if (st.hold > 3.4) restart(); }
        var vv = pjAt(J, st.t).v; st.sc += dt * (0.25 + vv / 18); st.prop += dt * 40;
      }
      k.redraw();
    });
    lp.play();
    /* scène : glisser = tourner la vue ; clic = ouvrir (en chute libre) ou pause */
    var drag = null;
    c.pointer(function(type, p){
      if (type === "down") drag = {x:p.x, y:p.y, yaw:st.yaw, pitch:st.pitch, moved:false};
      else if (type === "drag" && drag){
        var dx = p.x - drag.x, dy = p.y - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
        if (drag.moved){ st.yaw = drag.yaw - dx * 0.009; st.pitch = Math.max(-0.25, Math.min(0.75, drag.pitch + dy * 0.006)); k.redraw(); }
      } else if (type === "up" && drag){
        if (!drag.moved){ if (st.t > 0.3 && st.t < J.tOpen) openNow(); else if (st.t >= 0) st.play = !st.play; k.redraw(); }
        drag = null;
      }
      if (type === "move") c.cv.style.cursor = "grab";
    });
    /* graphique : onglets et curseur de temps qu'on fait glisser */
    var GA = {};
    gr.pointer(function(type, p){
      if (type === "move"){ gr.cv.style.cursor = p.y < 30 ? "pointer" : "ew-resize"; return; }
      if (type === "up") return;
      if (type === "down" && p.y < 30){
        (GA.tabs || []).forEach(function(tb){ if (p.x >= tb.x && p.x <= tb.x + tb.w){ if (tb.id === "zoom") st.zoom = !st.zoom; else st.mode = tb.id; } });
        k.redraw(); return;
      }
      if (!GA.ax || p.y < 30) return;
      st.play = false; st.hold = 0; st.t = Math.max(0, Math.min(J.tLand, GA.ax.ix(p.x))); k.redraw();
    });

    /* pose du parachutiste à l'instant t */
    function ffPose(t){
      var s = pjSfree(st.S0, st.ev, Math.min(t, J.tOpen)), w = (PJ_SPLAT - s) / (PJ_SPLAT - PJ_STETE);
      return pjMix(PJ_POSE.box, PJ_POSE.head, Math.max(0, Math.min(1, w)));
    }
    function poseAt(t){
      var tO = J.tOpen, tL = J.tLand, Pz;
      if (t < 0){ Pz = PJ_POSE.door; return {ua:Pz.ua, fa:Pz.fa, th:Pz.th, sh:Pz.sh, hp:Pz.hp, tilt:Pz.tilt - 0.08 * Math.sin((t + PJ_INTRO) * 5.5)}; }
      if (t < tO){ var w0 = pjEase(t / 1.4); return w0 < 1 ? pjMix(PJ_POSE.door, ffPose(t), w0) : ffPose(t); }
      var tau = t - tO, base = ffPose(tO);
      if (tau < 0.45) Pz = pjMix(base, PJ_POSE.pull, pjEase(tau / 0.45));
      else if (tau < 0.9) Pz = pjMix(PJ_POSE.pull, base, pjEase((tau - 0.45) / 0.45));
      else Pz = pjMix(base, PJ_POSE.can, pjEase((tau - 0.9) / 1.4));
      if (t > tL - 2.2) Pz = pjMix(Pz, PJ_POSE.flare, pjEase((t - (tL - 2.2)) / 1.2));
      if (t >= tL && st.hold > 0) Pz = pjMix(Pz, PJ_POSE.stand, pjEase(st.hold / 0.7));
      return Pz;
    }
    function fmtK(x){ var s = S.fmt(Math.round(x), 0); return s.length > 3 ? s.slice(0, s.length - 3) + " " + s.slice(-3) : s; }

    k.draw(function(){
      if (!J) return;
      var t = st.t, X = pjAt(J, Math.max(0, t)), M = ms.value, Pw = M * G, R = 0.5 * PJ_RHO * X.S * X.v * X.v;
      var tO = J.tOpen, tL = J.tLand, tau = t - tO, ph = PX.phone(c), W = c.W, H = c.H, ctx = c.ctx;
      var pose = poseAt(t), up = Math.max(0, Math.cos(pose.tilt)), comY = X.h + (t > tO ? 0.98 * up * pjEase((t - tO) / 2.3) : 0);
      var O = [0, comY, 0];
      /* déploiement : longueur des suspentes et gonflage */
      var dep = t >= tO, lenL = dep ? 5.0 * pjEase((tau - 0.75) / 0.8) : 0, qInf = dep ? Math.pow(pjEase((tau - 1.25) / 1.75), 0.8) : 0;
      var wc = dep ? pjEase((tau - 0.55) / 2.3) : 0;
      /* caméra : suit le centre du système ; s'écarte à l'ouverture ; descend au sol pour l'atterrissage */
      var f = 2.06 * W, Dff = 6.6, Dcan = 8.0 * f / (0.8 * H), Din = 13;
      var Dc = t < 0 ? Din : t < 2.5 ? Din + (Dff - Din) * pjEase(t / 2.5) : Dff;
      Dc = Dc + (Dcan - Dc) * wc;
      var wi = t < 0 ? 1 : 1 - pjEase(t / 2.5), yw = st.yaw - 0.45 * wi, pt = st.pitch - 0.06 * wi;
      var look = [0, comY + 3.0 * wc, 0], cb = Math.cos(pt), Cc = q3a(look, [Dc * cb * Math.sin(yw), Dc * Math.sin(pt), Dc * cb * Math.cos(yw)]);
      var hs = comY + 3.0 * wc, wl = dep ? pjEase((15 - X.h) / 11) : 0, C = Cc, Lk = look;
      if (wl > 0){
        var span = hs + 3.6, Lg = Math.max(Dcan, span * f / (0.84 * H)), Cg = [Lg * Math.sin(st.yaw), 1.7, Lg * Math.cos(st.yaw)], Lg2 = [0, span * 0.47, 0];
        C = q3l(Cc, Cg, wl); Lk = q3l(look, Lg2, wl);
      }
      var cam = pjCam(C, Lk, f, W * (ph ? 0.46 : 0.47), H * 0.5), hc = C[1];
      ctx.save();
      /* ciel : plus sombre en altitude */
      var alt = Math.min(1, hc / 4500), skyT = PX.shade("#2f6fc0", -0.35 * alt), skyH = "#d4e6f5";
      var hy = cam.cy + f * cam.F[1] / Math.sqrt(1 - cam.F[1] * cam.F[1]);
      ctx.fillStyle = PX.lin(c, 0, Math.min(0, hy - 260), 0, Math.max(hy, 40), [[0, skyT], [0.75, PX.shade("#7fb0e0", -0.15 * alt)], [1, skyH]]); ctx.fillRect(0, 0, W, H);
      S.draw.glow(c, W * 0.12, H * 0.08, W * 0.35, "#fff4c8", 0.55);
      /* sol : texture plaquée en perspective, bande par bande (et brume au loin) */
      var tex = pjTex(), mip = pjMips(tex), pats = c._pjPat || (c._pjPat = mip.map(function(m){ return ctx.createPattern(m, "repeat"); })), ts0 = tex.width / PJ_TEX_M;
      function gnd(x, y){
        var dx = (x - cam.cx) / f, dy = (cam.cy - y) / f, d = q3a(cam.F, q3a(q3m(cam.R, dx), q3m(cam.U, dy)));
        if (d[1] > -1e-5) return null; var s2 = -C[1] / d[1], gx = C[0] + d[0] * s2, gz = C[2] + d[2] * s2; return [gx * 0.94 - gz * 0.34, gx * 0.34 + gz * 0.94, s2 * Math.sqrt(q3d(d, d))];
      }
      var y = Math.max(0, Math.floor(hy) + 1);
      while (y < H){
        var bh = Math.max(0.75, Math.min(5, 0.035 * (y - hy))), ym = y + bh / 2, G0 = gnd(0, ym), G1 = gnd(W, ym), G2 = gnd(0, ym + 1);
        if (G0 && G1 && G2){
          var dist = G0[2], haze = 1 - Math.exp(-dist / 16000);
          if (dist < 60000){
            var ex0 = (G1[0] - G0[0]) / W, ex1 = (G1[1] - G0[1]) / W, ey0 = G2[0] - G0[0], ey1 = G2[1] - G0[1];
            var lv = Math.max(0, Math.min(mip.length - 1, Math.floor(Math.log(Math.max(1e-9, ts0 * Math.max(Math.abs(ex0) + Math.abs(ex1), Math.abs(ey0) + Math.abs(ey1)))) / Math.LN2 + 0.3))), pat = pats[lv], ts = ts0 / (1 << lv), oc = 512 / (1 << lv);
            var a11 = ts * ex0, a12 = ts * ey0, a21 = ts * ex1, a22 = ts * ey1, b1 = ts * (G0[0] - ym * ey0) + oc, b2 = ts * (G0[1] - ym * ey1) + oc, det = a11 * a22 - a12 * a21;
            if (Math.abs(det) > 1e-12){
              var p11 = a22 / det, p12 = -a12 / det, p21 = -a21 / det, p22 = a11 / det;
              pat.setTransform(new DOMMatrix([p11, p21, p12, p22, -(p11 * b1 + p12 * b2), -(p21 * b1 + p22 * b2)]));
              ctx.fillStyle = pat; ctx.fillRect(0, y, W, bh + 0.6);
            }
          }
          ctx.fillStyle = "rgba(205,222,238," + Math.min(1, haze * 1.05).toFixed(3) + ")"; ctx.fillRect(0, y, W, bh + 0.6);
        }
        y += bh;
      }
      /* terrain d'atterrissage (visible à basse altitude) : herbe tondue, cible, hangar, manche à air, haies */
      var gL = [], lowA = Math.max(0, Math.min(1, (900 - hc) / 600));
      if (lowA > 0){
        var gq = [];
        pjPoly(gq, cam, [[-150, 0, -150], [150, 0, -150], [150, 0, 150], [-150, 0, 150]], "#8cbf68", null);
        for (var sx = -150; sx < 150; sx += 20) pjPoly(gq, cam, [[sx, 0, -150], [sx + 10, 0, -150], [sx + 10, 0, 150], [sx, 0, 150]], "#7fb35e", null);
        [[14, "#f3f1ea"], [9.5, "#c0321d"], [5.5, "#f3f1ea"], [1.6, "#c0321d"]].forEach(function(rg){ var pts = []; for (var a = 0; a < 44; a++) pts.push([rg[0] * Math.cos(a / 44 * 6.2832), 0, rg[0] * Math.sin(a / 44 * 6.2832)]); pjPoly(gq, cam, pts, rg[1], null); });
        ctx.globalAlpha = lowA; gq.forEach(function(q){ q.z = 1e9; }); pjDraw(ctx, gq); ctx.globalAlpha = 1;
        /* ombre du système, de plus en plus nette près du sol */
        if (X.h < 80){ var sp2 = []; for (var a2 = 0; a2 < 24; a2++) sp2.push([1.4 * Math.cos(a2 / 24 * 6.2832) - 0.4, 0, 0.9 * Math.sin(a2 / 24 * 6.2832)]); pjPoly(gL, cam, sp2, "rgba(20,30,20,1)", null, {a:0.32 * (1 - X.h / 80)}); gL[gL.length - 1] && (gL[gL.length - 1].z = 1e8); }
        /* hangar */
        var hx = -120, hz = -95, hw = 24, hd2 = 14, hh = 7;
        pjPoly(gL, cam, [[hx, 0, hz + hd2], [hx + hw, 0, hz + hd2], [hx + hw, hh, hz + hd2], [hx, hh, hz + hd2]], "#c9cdd3", [0, 0, 1]);
        pjPoly(gL, cam, [[hx + hw, 0, hz], [hx + hw, 0, hz + hd2], [hx + hw, hh, hz + hd2], [hx + hw, hh, hz]], "#b9bec6", [1, 0, 0]);
        pjPoly(gL, cam, [[hx, hh, hz], [hx + hw, hh, hz], [hx + hw, hh + 3, hz + hd2 / 2], [hx, hh + 3, hz + hd2 / 2]], "#8b3a2a", [0, 0.6, -0.8]);
        pjPoly(gL, cam, [[hx, hh, hz + hd2], [hx + hw, hh, hz + hd2], [hx + hw, hh + 3, hz + hd2 / 2], [hx, hh + 3, hz + hd2 / 2]], "#a5452f", [0, 0.6, 0.8]);
        pjPoly(gL, cam, [[hx + 6, 0, hz + hd2 + 0.05], [hx + 17, 0, hz + hd2 + 0.05], [hx + 17, 5, hz + hd2 + 0.05], [hx + 6, 5, hz + hd2 + 0.05]], "#4a5361", null, {dz:-0.5});
        /* manche à air (le vent vient de +X : le parachutiste atterrit face au vent) */
        pjCap(gL, cam, [22, 0, -12], [22, 6.5, -12], 0.06, 0.05, "#9aa3ad");
        for (var si = 0; si < 4; si++) pjCap(gL, cam, [22 - si * 0.6, 6.3, -12], [22 - (si + 1) * 0.6, 6.25 - 0.08 * si, -12], 0.32 - si * 0.06, 0.26 - si * 0.06, si % 2 ? "#f3f1ea" : "#e0562f");
        /* haies et bosquets */
        var tr = pjSprite("tree"), trees = [], rr = pjRnd(5);
        for (var ti = 0; ti < 70; ti++){ var side = ti % 3, u2 = -160 + rr() * 320; trees.push(side === 0 ? [-165, u2, 9 + 6 * rr()] : side === 1 ? [u2, -165, 9 + 6 * rr()] : [165, u2, 9 + 6 * rr()]); }
        [[60, -60], [-120, 60], [90, 110]].forEach(function(b){ for (var j2 = 0; j2 < 6; j2++) trees.push([b[0] + (rr() - 0.5) * 24, b[1] + (rr() - 0.5) * 24, 10 + 5 * rr()]); });
        trees.forEach(function(tq){ var p0 = pjP(cam, [tq[0], 0, tq[1]]); if (!p0) return; var hpx = f * tq[2] / p0.z; if (hpx < 2 || p0.x < -hpx || p0.x > W + hpx) return; gL.push({k:"img", x:p0.x, y:p0.y, h:hpx, z:p0.z}); });
        ctx.globalAlpha = lowA;
        gL.sort(function(a, b){ return b.z - a.z; });
        gL.forEach(function(q){ if (q.k === "img") ctx.drawImage(tr, q.x - q.h * 0.33, q.y - q.h, q.h * 0.67, q.h); else pjDraw(ctx, [q]); });
        ctx.globalAlpha = 1;
      }
      /* nuages (bouffées) : derrière le parachutiste, puis devant lui */
      var cl = hO.value + 0.5 * (h0.value - hO.value), puff = pjSprite("puff"), dDiv = pjDepth(cam, O), near = [], white = 0;
      function drawPuff(q){ ctx.globalAlpha = q.a; ctx.drawImage(puff, q.x - q.r, q.y - q.r * 0.8, q.r * 2, q.r * 1.6); }
      ctx.save();
      PJ_PUFFS.map(function(p){ var Pp = [p[0], cl + p[1], p[2]], q = pjP(cam, Pp); if (!q || q.z < 1) { var dd = Math.sqrt(q3d(q3s(Pp, C), q3s(Pp, C))); if (dd < p[3]) white = Math.max(white, 0.9 * (1 - dd / p[3])); return null; }
        var r = f * p[3] / q.z; if (q.x < -r || q.x > W + r || q.y < -r || q.y > H + r) return null;
        var dd2 = Math.sqrt(q3d(q3s(Pp, C), q3s(Pp, C))); if (dd2 < p[3]) white = Math.max(white, 0.9 * (1 - dd2 / p[3]));
        return {x:q.x, y:q.y, r:r, z:q.z, a:Math.min(0.95, Math.exp(-q.z / 40000) * (0.75 + 0.25 * Math.min(1, r / 40)))};
      }).filter(Boolean).sort(function(a, b){ return b.z - a.z; }).forEach(function(q){ if (q.z < dDiv) near.push(q); else drawPuff(q); });
      ctx.restore();
      /* le système : avion, corps, voile, suspentes */
      var L = [], lines = null;
      if (t < 5){
        var ddx = t > 0 ? 45 * (t - 4 * (1 - Math.exp(-t / 4))) : 0, push = t > 0 ? 1.6 * (1 - Math.exp(-t / 0.5)) : 0;
        pjPlane(L, cam, [ddx - 0.1, J.H[0] - 0.66, -0.35 - push], st.prop);
      }
      var fr = {O:pjB2W([0, 0.62, -0.12], pose.tilt, O), ex:[1, 0, 0], ey:[0, 1, 0], ez:[0, 0, 1]};
      if (dep){
        var shR = pjB2W([0.19, 0.44, -0.05], pose.tilt, O), shL = pjB2W([-0.19, 0.44, -0.05], pose.tilt, O), col = st.hold > 0 ? pjEase(st.hold / 1.8) : 0;
        var top = q3a(fr.O, [0, 0.45, 0]), rR = q3a(top, [0, 0, 0.22]), rL = q3a(top, [0, 0, -0.22]);
        if (col > 0){ var ca = 1.25 * col, cc = Math.cos(ca), ss = Math.sin(ca); fr.ex = [cc, ss, 0]; fr.ey = [-ss, cc, 0]; qInf *= 1 - 0.7 * col; fr.floor = 0.06; }
        fr.O = top;
        if (lenL > 0.05){
          pjCap(L, cam, shR, rR, 0.025, 0.022, PJ_STRAP); pjCap(L, cam, shL, rL, 0.025, 0.022, PJ_STRAP);
          if (qInf > 0.001){ lines = [rL, rR]; lines.out = []; var cg = pjCanopy(L, cam, qInf, lenL, fr, lines); }
          else { var bag = q3a(top, [0, lenL, 0]); pjCap(L, cam, q3a(bag, [0, -0.15, 0]), q3a(bag, [0, 0.15, 0]), 0.14, 0.14, PJ_RIG); pjLine(L, cam, [rL, bag], "rgba(25,30,40,.7)", 1); pjLine(L, cam, [rR, bag], "rgba(25,30,40,.7)", 1); }
        }
        /* voile extractrice (petit parachute) et sa sangle */
        var hand = pjB2W(q3a([0.19, 0.42, -0.01], q3a(q3m(PJ_POSE.pull.ua, 0.29), q3m(PJ_POSE.pull.fa, 0.3))), pose.tilt, O);
        var pcEnd = qInf > 0.01 ? q3a(fr.O, q3a(q3m(fr.ey, lenL + 0.5 + 1.5 * (1 - col)), q3m(fr.ex, -0.6))) : q3a(top, [-0.5, Math.max(lenL, 0) + 2.2, 0]);
        var pcP = tau < 0.35 ? hand : q3l(hand, pcEnd, pjEase((tau - 0.35) / 0.55));
        if (col < 0.9){ pjSph(L, cam, pcP, 0.42 * Math.min(1, Math.max(0.25, (tau - 0.3) / 0.4)), "#f2b51d"); pjLine(L, cam, [pjB2W([0, 0.25, -0.25], pose.tilt, O), qInf > 0.01 ? q3a(fr.O, q3m(fr.ey, lenL + 0.4)) : pcP, pcP], "rgba(25,30,40,.55)", 1); }
      }
      pjBody(L, cam, pose, O, t > 0 && t < tO ? Math.sin(st.sc * 9) * Math.min(1, X.v / 40) : 0);
      if (lines){ lines.out.forEach(function(l){ pjLine(L, cam, l, "rgba(28,34,46,.5)", 0.75, {dz:0.6}); }); }
      pjDraw(ctx, L);
      /* nuages devant, voile blanc dans le nuage */
      ctx.save(); near.forEach(drawPuff); ctx.restore();
      if (white > 0.01){ ctx.fillStyle = "rgba(244,248,252," + white.toFixed(3) + ")"; ctx.fillRect(0, 0, W, H); }
      /* traînées de vent : plus nombreuses et plus longues quand v grandit */
      if (t > 0 && X.v > 8){
        ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.42, X.v / 150).toFixed(3) + ")"; ctx.lineWidth = 1.2;
        for (var i = 0; i < 12; i++){ var sx2 = ((i * 137.5) % 100) / 100 * W, sy = H - (((i * 61.3) / 100 + st.sc * 0.9) % 1.2) * H, ln = 8 + X.v * 0.55; ctx.beginPath(); ctx.moveTo(sx2, sy); ctx.lineTo(sx2, sy + ln); ctx.stroke(); }
      }
      /* forces sur le système (à l'échelle : P fait toujours la même longueur) */
      var cm = pjP(cam, O), Lp = Math.max(36, Math.min(54, 0.105 * H)), msg, mc;
      if (cm) cm = {x:cm.x + 26 * wc * (1 - 0.5 * wl), y:cm.y};
      if (cm && t >= 0){
        var lr = Lp * R / Pw, lim = cm.y - (ph ? 112 : 40), cut = lr > lim;
        function arr(x1, y1, x2, y2, col2){ S.draw.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", 7.5); S.draw.arrow(c, x1, y1, x2, y2, col2, 4); }
        arr(cm.x, cm.y, cm.x, cm.y + Lp, P.red);
        if (lr > 2) arr(cm.x, cm.y, cm.x, cm.y - Math.min(lr, lim), P.acc);
        if (cut){ ctx.save(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cm.x - 9, cm.y - lim * 0.55 + 4); ctx.lineTo(cm.x + 9, cm.y - lim * 0.55 - 4); ctx.moveTo(cm.x - 9, cm.y - lim * 0.55 + 10); ctx.lineTo(cm.x + 9, cm.y - lim * 0.55 + 2); ctx.stroke(); ctx.restore(); }
        var lx = cm.x + 14, fs = ph ? 11 : 12;
        S.draw.text(c, "P = " + fmtK(Pw) + " N", lx, cm.y + Lp - 4, {size:fs, color:P.red, align:"left", bg:"rgba(255,255,255,.9)"});
        S.draw.text(c, "R = " + fmtK(R) + " N" + (cut ? " (" + S.fmt(R / Pw, 1) + " × P)" : ""), lx, cm.y - Math.max(12, Math.min(lr, lim)) + 6, {size:fs, color:P.acc, align:"left", bg:"rgba(255,255,255,.9)"});
      }
      if (t < 0){ msg = "Sortie de l'avion à " + fmtK(h0.value) + " m"; mc = P.ink; }
      else if (t >= tL){ msg = "Posé à " + S.fmt(J.vLand * 3.6, 0) + " km/h"; mc = P.green; }
      else if (X.a > 0.02 * G){ msg = "R < P : il accélère"; mc = P.red; }
      else if (X.a < -0.02 * G){ msg = "R > P : il ralentit (il descend toujours)"; mc = P.acc; }
      else { msg = "R = P : vitesse constante"; mc = P.green; }
      /* HUD : chrono, vitesse, altitude */
      var px = 10, py = 10, pw = ph ? 128 : 150;
      S.draw.panel(c, px, py, pw, ph ? 64 : 70, {fill:"rgba(15,27,45,.72)", stroke:"rgba(255,255,255,.15)", shadow:false});
      S.draw.text(c, "t = " + S.fmt(Math.max(0, t), 1) + " s", px + 10, py + 13, {size:11, color:"#c9d6e8", align:"left"});
      S.draw.text(c, S.fmt(X.v * 3.6, 0) + " km/h", px + 10, py + 34, {size:ph ? 19 : 21, color:"#fff", align:"left", weight:800});
      S.draw.text(c, S.fmt(X.v, 1) + " m/s · " + fmtK(X.h) + " m", px + 10, py + (ph ? 53 : 56), {size:ph ? 10.5 : 11.5, color:"#c9d6e8", align:"left"});
      var my = ph ? py + 82 : 22, mx = ph ? px : px + pw + 12;
      S.draw.text(c, msg, mx, my, {size:ph ? 11.5 : 12.5, color:mc, align:"left", weight:800, bg:"rgba(255,255,255,.93)"});
      /* échelle d'altitude */
      var bx2 = W - 16, yb = H - 34, yt = 30, Hm = h0.value, Ya = function(v){ return yb - v / Hm * (yb - yt); };
      ctx.fillStyle = "rgba(15,27,45,.35)"; PX.rr(ctx, bx2 - 3, yt, 6, yb - yt, 3); ctx.fill();
      ctx.font = "700 " + (ph ? 9.5 : 10) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var hv = 0; hv <= Hm + 1; hv += 500){ var yy = Ya(hv); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillRect(bx2 - 6, yy - 0.75, 12, 1.5); if (hv % 1000 === 0){ ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(fmtK(hv), bx2 - 9, yy); ctx.fillText(fmtK(hv), bx2 - 9, yy); } }
      ctx.fillStyle = "#e0562f"; ctx.fillRect(bx2 - 7, Ya(J.hOpen) - 1.5, 14, 3);
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(bx2 - 5, Ya(cl + 45), 10, Math.max(2, Ya(cl - 45) - Ya(cl + 45)));
      var ya = Ya(Math.max(0, t < 0 ? Hm : X.h)); ctx.fillStyle = "#fff"; ctx.strokeStyle = P.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx2 - 13, ya); ctx.lineTo(bx2 - 4, ya - 6); ctx.lineTo(bx2 - 4, ya + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText("m", bx2, yt - 10); ctx.fillText("m", bx2, yt - 10);
      /* lecture, consigne */
      var rr2 = rateAt(Math.max(0, t)), rtxt = !st.play ? "❚❚ pause" : t >= tL ? "posé" : rr2 <= 1.01 && rate.value === "auto" && t > 0 ? "ralenti ×1" : "▶ lecture ×" + S.fmt(rr2, 0);
      S.draw.text(c, rtxt, 10, H - 14, {size:11, color:"#fff", align:"left", bg:"rgba(15,27,45,.62)"});
      var hint = t > 0.3 && t < tO ? (ph ? "clic : ouvrir · glisse : tourner" : "Clique pour ouvrir le parachute · glisse pour tourner la vue") : "glisse pour tourner la vue";
      S.draw.text(c, hint, ph ? W - 34 : W * 0.5, H - 14, {size:ph ? 10.5 : 11, color:"#13233a", align:ph ? "right" : "center", bg:"rgba(255,255,255,.8)"});
      ctx.restore();

      /* ---------- graphique ---------- */
      gr.clear(); var g = gr.ctx, gph = PX.phone(gr);
      var tabs = [["v", "v(t)"], ["h", "altitude(t)"], ["a", "a(t)"], ["zoom", "zoom ouverture"]], tx = gr.W - 8; GA.tabs = [];
      g.save(); g.font = "800 " + (gph ? 11 : 11.5) + "px Mulish, system-ui, sans-serif";
      for (var ti2 = tabs.length - 1; ti2 >= 0; ti2--){
        var tb = tabs[ti2], tw = g.measureText(tb[1]).width + 16, on = tb[0] === "zoom" ? st.zoom : st.mode === tb[0];
        tx -= tw; GA.tabs.push({id:tb[0], x:tx, w:tw});
        S.draw.rrect(gr, tx, 5, tw, 22, 11); g.fillStyle = on ? (tb[0] === "zoom" ? P.amber : P.acc) : "#eef1f5"; g.fill();
        g.fillStyle = on ? "#fff" : "#2c3a4e"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(tb[1], tx + tw / 2, 16.5);
        tx -= ti2 === 3 ? 10 : 5;
      }
      g.restore();
      var x0 = st.zoom ? Math.max(0, tO - 6) : 0, x1 = st.zoom ? Math.min(tL, tO + 14) : Math.ceil(tL / 10) * 10, fy, y0, y1, yl;
      var mode = st.mode, Tn = Math.max(0, Math.min(t, tL));
      if (mode === "v"){ fy = function(tt){ return pjAt(J, tt).v; }; var vm = 0; for (var ii = 0; ii < J.N; ii += 10) vm = Math.max(vm, J.V[ii]); y0 = 0; y1 = Math.max(10, vm * 1.15); yl = "v (m/s)"; }
      else if (mode === "h"){ fy = function(tt){ return pjAt(J, tt).h; }; y0 = 0; y1 = h0.value * 1.08; yl = "altitude (m)"; }
      else { fy = function(tt){ return pjAt(J, tt).a; }; y0 = Math.min(-5, J.amin * 1.15); y1 = G * 1.3; yl = "a (m/s²)"; }
      var ax = S.draw.axes(gr, {x0:x0, x1:x1, y0:y0, y1:y1, xl:"t (s)", t:36, l:gph ? 44 : 50}); GA.ax = ax;
      S.draw.text(gr, yl, 8, 16, {size:gph ? 11 : 11.5, color:"#2c3a4e", align:"left"});
      var lab = function(txt, x, y, col, al){ S.draw.text(gr, txt, x, y, {size:10.5, color:col, align:al || "left", bg:"rgba(255,255,255,.88)"}); };
      if (mode === "v"){
        S.draw.fn(gr, ax, function(tt){ return G * tt; }, "#b8c0cc", 1.8, [6, 5]);
        var tg = y1 * 0.25 / G; if (tg > x0 && tg < x1) lab("← sans air : v = g·t", ax.X(tg) + 12, ax.Y(G * tg), "#8a95a3");
        var segs = [[0, st.S0]].concat(st.ev.map(function(e){ return [e.t, e.S]; })).filter(function(sg){ return sg[0] < tO; });
        segs.forEach(function(sg, j){ var ta = sg[0], tb2 = j + 1 < segs.length ? segs[j + 1][0] : tO, vl = pjVlim(M, sg[1]);
          if (tb2 < x0 || ta > x1) return;
          S.draw.line(gr, ax.X(Math.max(x0, ta)), ax.Y(vl), ax.X(Math.min(x1, tb2)), ax.Y(vl), P.red, 1.6, [6, 4]);
          if (j === segs.length - 1) lab("v lim = " + S.fmt(vl, 1) + " m/s (chute libre)", tO < x1 - 5 ? ax.X(tO) + 6 : ax.X(Math.min(x1, tb2)) - 4, ax.Y(vl) - 10, P.red, tO < x1 - 5 ? "left" : "right"); });
        var vc = pjVlim(M, sc.value);
        S.draw.line(gr, ax.X(Math.max(x0, tO)), ax.Y(vc), ax.R, ax.Y(vc), P.green, 1.6, [6, 4]);
        lab("v lim = " + S.fmt(vc, 1) + " m/s (sous voile)", ax.R - 4, ax.Y(vc) - 11, P.green, "right");
      } else if (mode === "h"){
        S.draw.line(gr, ax.L, ax.Y(J.hOpen), ax.R, ax.Y(J.hOpen), P.amber, 1.4, [5, 4]);
        lab("ouverture : " + fmtK(Math.round(J.hOpen / 10) * 10) + " m", ax.R - 4, ax.Y(J.hOpen) - 10, P.amber, "right");
      } else {
        S.draw.line(gr, ax.L, ax.Y(G), ax.R, ax.Y(G), "#b8c0cc", 1.4, [5, 4]);
        lab("g = 9,8 m/s²", ax.R - 4, ax.Y(G) - 9, "#8a95a3", "right");
        lab("a > 0 : vers le bas (il accélère) · a < 0 : vers le haut (il ralentit)", ax.L + 6, ax.B - 10, "#5f6b7a");
        if (J.tMin >= x0 && J.tMin <= x1){ var xm2 = ax.X(J.tMin), rt = xm2 > ax.R - 200; S.draw.dot(gr, xm2, ax.Y(J.amin), 4.5, P.violet); lab(S.fmt(J.amin, 1) + " m/s² ≈ " + S.fmt(-J.amin / G, 1) + " g vers le haut", rt ? xm2 - 8 : xm2 + 8, ax.Y(J.amin) + 2, P.violet, rt ? "right" : "left"); }
      }
      if (tO >= x0 && tO <= x1){ S.draw.line(gr, ax.X(tO), ax.T, ax.X(tO), ax.B, P.amber, 1.4, [4, 4]); lab("ouverture", ax.X(tO) + 5, (ax.T + ax.B) / 2, P.amber); }
      S.draw.fn(gr, ax, fy, "#c9d3e3", 2.2);
      S.draw.fn(gr, ax, function(tt){ return tt <= Tn ? fy(tt) : NaN; }, mode === "a" ? P.violet : mode === "h" ? P.teal : P.acc, 3);
      if (Tn >= x0 && Tn <= x1){ var xp = ax.X(Tn); S.draw.line(gr, xp, ax.T, xp, ax.B, "rgba(194,106,12,.55)", 1.2); S.draw.dot(gr, xp, ax.Y(fy(Tn)), 6, P.amber); PX.grip(gr, xp, ax.B, P.amber, null, 6); }

      /* ---------- lectures et commentaire (10 fois par seconde) ---------- */
      var now = Date.now();
      if (now - st.ro > 100 || !st.play){
        st.ro = now;
        var U = function(x){ return '<br><span class="u">' + x + "</span>"; };
        ro.set(0, fmtK(t < 0 ? h0.value : X.h) + " m");
        ro.set(1, S.fmt(X.v, 1) + ' <span class="u">m/s</span>' + U(S.fmt(X.v * 3.6, 0) + " km/h"));
        ro.set(2, Math.abs(X.a) < 0.05 ? "0 m/s²" : S.fmt(Math.abs(X.a), 1) + ' <span class="u">m/s²</span> ' + (X.a > 0 ? "↓" : "↑") + U(S.fmt(Math.abs(X.a) / G, 2) + " g " + (X.a > 0 ? "vers le bas" : "vers le haut")));
        ro.set(3, "P = " + fmtK(Pw) + ' <span class="u">N</span><br>R = ' + fmtK(R) + ' <span class="u">N</span>');
        var vlNow = pjVlim(M, X.S); ro.set(4, S.fmt(vlNow, 1) + ' <span class="u">m/s</span>' + U("S = " + S.fmt(X.S, X.S < 2 ? 2 : X.S < 10 ? 1 : 0) + " m²"));
        ro.set(5, S.fmt(tO, 1) + ' <span class="u">s</span>' + U("jusqu'à " + fmtK(Math.round(J.hOpen / 10) * 10) + " m"));
        ro.set(6, S.fmt(-J.amin / G, 1) + ' <span class="u">g</span>' + U(S.fmt(-J.amin, 0) + " m/s² vers le haut"));
        ro.set(7, S.fmt(J.vLand, 1) + ' <span class="u">m/s</span>' + U("à t = " + S.fmt(tL, 0) + " s"));
        bOpen.disabled = !(t > 0.3 && t < tO); bOpen.textContent = t >= tO ? "Parachute ouvert" : "Ouvrir le parachute";
        bPause.textContent = st.play ? "❚❚ Pause" : "▶ Lecture";
        var n;
        if (t < 0) n = "Le parachutiste va sauter de " + fmtK(h0.value) + " m. Au départ v = 0 : la résistance de l'air R est nulle, seul le poids agit.";
        else if (t < tO){
          if (X.a > 0.02 * G) n = "R &lt; P : la somme des forces est vers le bas, il accélère. a = " + S.fmt(X.a, 1) + " m/s², moins que g, car l'air freine déjà, de plus en plus.";
          else if (X.a < -0.02 * G) n = "Il vient de changer de position : sa surface augmente, R &gt; P, il ralentit jusqu'à la nouvelle vitesse limite (" + S.fmt(vlNow, 1) + " m/s).";
          else n = "R = P : les forces se compensent. Principe d'inertie : il tombe à vitesse constante, la vitesse limite (" + S.fmt(X.v * 3.6, 0) + " km/h). Il ne s'arrête pas !";
        } else if (t < tL){
          if (X.a < -0.02 * G) n = "La voile s'ouvre : S passe de " + S.fmt(J.S[Math.round(tO / PJ_DT)], 2) + " à " + S.fmt(sc.value, 0) + " m². R &gt; P : la somme des forces est vers le haut, il <b>ralentit</b> (jusqu'à " + S.fmt(-J.amin / G, 1) + " g). Il descend toujours : il ne remonte pas.";
          else if (X.a > 0.02 * G) n = "R &lt; P : il accélère encore un peu vers la vitesse limite sous voile.";
          else n = "Sous voile, R = P de nouveau : nouvelle vitesse limite, " + S.fmt(pjVlim(M, sc.value), 1) + " m/s (" + S.fmt(pjVlim(M, sc.value) * 3.6, 0) + " km/h).";
        } else n = "Atterrissage à " + S.fmt(J.vLand, 1) + " m/s (" + S.fmt(J.vLand * 3.6, 0) + " km/h) : comme un saut d'une hauteur de " + S.fmt(J.vLand * J.vLand / (2 * G), 1) + " m. Il plie les jambes.";
        if (n !== st.note){ st.note = n; nt.set(n, t >= tO && t < tL && X.a < -0.02 * G ? "warn" : ""); }
      }
    });
  }
});
})();
