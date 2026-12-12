/* Physique 4e · chapitre 5 · Travail, puissance et rendement */
(function(){
var G = 9.8, D2R = Math.PI / 180;

SFA.sim({
  id:"p4-c05-valise", ch:"c05", tag:"Classique",
  titre:"Tirer une valise : le travail W = F·d·cos θ",
  resume:"Seule la partie de la force dans le sens du déplacement travaille.",
  but:"Règle la force, la distance et l'angle de la poignée (ou tire sur la poignée à la main). Lance l'animation : l'aire sous F·cos θ est le travail.",
  aRetenir:"Le travail d'une force constante est W = F·d·cos θ (joules). Dans le cas simple θ = 0° : W = F·d. Une force perpendiculaire au déplacement (θ = 90°) ne travaille pas. Sans déplacement, pas de travail.",
  piege:"« Plus je me fatigue, plus je travaille » : faux. Tenir une charge immobile fatigue les muscles, mais le travail physique de la force exercée sur la charge est nul (d = 0). Porter horizontalement : la force du bras est verticale, perpendiculaire au déplacement : W = 0.",
  build:function(k,S){
    var P = S.draw.palette, sc = PX.canvas(k, 0.5, 0.78), g1 = PX.canvas(k, 0.45, 0.62), st = {p:0.3, hint:true}, geo = {};
    var F = k.slider("Force F exercée", 10, 200, 10, 100, "N");
    var d = k.slider("Distance parcourue d", 1, 20, 1, 10, "m");
    var th = k.slider("Angle θ (force / déplacement)", 0, 90, 5, 30, "°", function(){ st.hint = false; });
    var ro = k.readouts(["Composante utile F·cos θ", "Travail W", "Part de F « perdue »"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.p = Math.min(1, st.p + dt / 3); if (st.p >= 1) lp.pause(); k.redraw(); });
    k.button("▶ Déplacer la valise", function(){ st.p = 0; st.hint = false; lp.play(); }, true);
    PX.drag(k, sc, function(){ return [{x:geo.hx, y:geo.hy, r:10, set:function(px, py){ st.hint = false; var a = Math.atan2(geo.ay - py, Math.max(1, px - geo.ax)) * 180 / Math.PI; th.set(Math.max(0, Math.min(90, Math.round(a / 5) * 5))); }}]; });
    k.draw(function(){
      var f = F.value, D = d.value, a = th.value, ar = a * D2R, Fx = a === 90 ? 0 : f * Math.cos(ar), Fy = f * Math.sin(ar), W = Fx * D, done = Fx * D * st.p, ph = PX.phone(sc);
      var u = ph ? 0.82 : 1, gy = sc.H - 34, Lh = 84 * u, run = sc.W - 200 * u, bx = 30 + st.p * run, ax = bx + 52 * u, ay = gy - 34 * u;
      var hx = ax + Lh * Math.cos(ar), hy = ay - Lh * Math.sin(ar);
      geo.ax = ax; geo.ay = ay; geo.hx = hx; geo.hy = hy;
      sc.clear(); var ctx = sc.ctx;
      PX.bg(sc, "#eef3fa", "#dde5f0");
      ctx.fillStyle = "#c3ccd8"; ctx.fillRect(0, gy, sc.W, sc.H - gy);
      ctx.fillStyle = "rgba(15,27,45,.25)"; var off = (st.p * D * 24) % 24; for (var q = -off; q < sc.W; q += 24){ ctx.fillRect(q, gy + 8, 2, 7); }
      ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.fillRect(0, gy, sc.W, 1.5);
      /* valise */
      ctx.save(); ctx.translate(bx, gy - 6);
      ctx.fillStyle = PX.lin(sc, 0, -40 * u, 0, 0, [[0, "#2f5cae"], [1, "#1a3a80"]]); PX.rr(ctx, 0, -42 * u, 56 * u, 40 * u, 6); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(14 * u, -38 * u); ctx.lineTo(14 * u, -6 * u); ctx.moveTo(42 * u, -38 * u); ctx.lineTo(42 * u, -6 * u); ctx.stroke();
      ctx.fillStyle = "#13233a"; [10, 46].forEach(function(qq){ ctx.beginPath(); ctx.arc(qq * u, 1, 5 * u, 0, 6.2832); ctx.fill(); }); ctx.restore();
      /* personne */
      var pxp = hx - 2, ph2 = 96 * u;
      PX.person(sc, pxp + 4 * u, gy + 2, ph2, {col:P.amber, armX:(hx - (pxp + 4 * u)) / (ph2 / 100), armY:(hy - gy - 2) / (ph2 / 100), step:Math.sin(st.p * D * 3.2) * 0.8 * (st.p > 0 && st.p < 1 ? 1 : 0)});
      /* poignée et force */
      S.draw.line(sc, ax, ay, hx, hy, "#46515f", 3.5);
      var len = 30 + f * 0.5;
      S.draw.arrow(sc, ax, ay, ax + len * Math.cos(ar), ay - len * Math.sin(ar), P.red, 3.4);
      S.draw.label(c2(sc), "F", ax + (len + 16) * Math.cos(ar) + 4, ay - (len + 16) * Math.sin(ar), {color:P.red, size:13});
      if (a > 0 && a < 90){
        S.draw.line(sc, ax, ay, ax + len * Math.cos(ar), ay, P.green, 2.2, [4, 3]); S.draw.line(sc, ax + len * Math.cos(ar), ay, ax + len * Math.cos(ar), ay - len * Math.sin(ar), P.amber, 2.2, [4, 3]);
        sc.ctx.strokeStyle = P.violet; sc.ctx.lineWidth = 1.6; sc.ctx.beginPath(); sc.ctx.arc(ax, ay, 26, -ar, 0); sc.ctx.stroke();
        S.draw.label(sc, "θ = " + a + "°", ax + 44, ay - 16 - 0, {color:P.violet, size:11.5});
      }
      if (st.hint) PX.grip(sc, hx, hy, P.red, "tire", 8); else PX.grip(sc, hx, hy, P.red, null, 6);
      S.draw.arrow(sc, 22, 22, sc.W - 22, 22, "#8a95a3", 2); S.draw.label(sc, "déplacement d = " + D + " m", sc.W / 2, 40, {color:P.mute || "#5f6b7a", size:11.5});
      S.draw.label(sc, "W = " + S.fmt(done, 0) + " J", sc.W - 12, sc.H - 14, {color:P.green, align:"right", size:13});
      g1.clear(); var ax2 = S.draw.axes(g1, {x0:0, x1:20, y0:0, y1:210, xl:"d (m)", yl:"force utile (N)", stepX:2, stepY:50});
      S.draw.area(g1, ax2, function(){ return Fx; }, 0, D * st.p, P.green, 0.28);
      S.draw.line(g1, ax2.X(0), ax2.Y(f), ax2.X(D), ax2.Y(f), "#b8c0cc", 1.5, [4, 4]); S.draw.label(g1, "F = " + f + " N", ax2.X(D) + 6, ax2.Y(f), {color:P.grey, align:"left", size:11});
      S.draw.line(g1, ax2.X(0), ax2.Y(Fx), ax2.X(D), ax2.Y(Fx), P.green, 3); S.draw.line(g1, ax2.X(D), ax2.Y(0), ax2.X(D), ax2.Y(Fx), P.green, 1.5, [3, 3]);
      S.draw.label(g1, "aire = W = " + S.fmt(done, 0) + " J", ax2.X(Math.max(D * 0.5, 5)), ax2.Y(Fx / 2 + 14), {color:P.green, size:12});
      ro.set(0, S.fmt(Fx, 1) + " N"); ro.set(1, S.fmt(W, 0) + " J"); ro.set(2, S.fmt(Fy, 1) + " N (verticale)");
      nt.set(a === 90 ? "θ = 90° : la force est perpendiculaire au déplacement, son travail est nul." : a === 0 ? "θ = 0° : toute la force sert à avancer, W = F·d = " + S.fmt(f * D, 0) + " J." : "Seule la composante F·cos θ = " + S.fmt(Fx, 1) + " N dans le sens du déplacement travaille. W = " + S.fmt(Fx, 1) + " N × " + D + " m = " + S.fmt(W, 0) + " J.", a === 90 ? "warn" : "");
    });
    function c2(x){ return x; }
  }
});

SFA.sim({
  id:"p4-c05-plan-incline", ch:"c05", tag:"Machine simple",
  titre:"Plan incliné : moins de force, plus de distance",
  resume:"Monter une charge d'une même hauteur par une rampe douce ou raide : le travail ne change pas.",
  but:"Glisse le sommet de la rampe pour changer l'angle. Change l'angle de la rampe, la hauteur à atteindre et la masse. Compare la force à fournir et la longueur de la rampe.",
  aRetenir:"Sans frottement, il faut une force F = m·g·sin α le long de la pente, sur une distance L = h / sin α. Le travail F·L = m·g·h est le même que pour soulever la charge verticalement : une machine simple change la force, pas le travail.",
  piege:"« La rampe me fait gagner de l'énergie » : non, elle me fait gagner de la FORCE en me faisant perdre de la DISTANCE. Avec des frottements, le travail à fournir est même plus grand.",
  build:function(k,S){
    var sc = PX.canvas(k, 0.52, 0.75), g1 = PX.canvas(k, 0.45, 0.62), Gi = {};
    var m = k.slider("Masse de la charge", 10, 100, 5, 50, "kg");
    var h = k.slider("Hauteur à atteindre", 0.5, 3, 0.5, 1.5, "m");
    var al = k.slider("Angle de la rampe α", 5, 60, 1, 20, "°");
    var ro = k.readouts(["Force sur la rampe", "Longueur de la rampe", "Travail sur la rampe", "Soulever tout droit"]);
    var nt = k.note("", "");
    PX.drag(k, sc, function(){ return [{x:Gi.x1, y:Gi.y1, r:14, set:function(px, py){ al.set(Math.max(5, Math.min(60, Math.round(Math.atan2(Gi.y0 - py, Math.max(10, px - Gi.x0)) * 180 / Math.PI)))); }}]; });
    k.draw(function(){
      var P = SFA.draw.palette, M = m.value, H = h.value, A = al.value * D2R, s = Math.sin(A);
      var Fp = M * G * s, L = H / s, Wm = M * G * H, Wp = Fp * L;
      sc.clear(); var base = H / Math.tan(A), scale = Math.min((sc.W - 60) / base, (sc.H - 50) / H), x0 = 30, y0 = sc.H - 24, x1 = x0 + base * scale, y1 = y0 - H * scale;
      Gi.x0 = x0; Gi.y0 = y0; Gi.x1 = x1; Gi.y1 = y1; var ctx = sc.ctx; PX.bg(sc, "#eef3fa", "#dfe7f2"); ctx.fillStyle = "#cdd6e2"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      var ux = Math.cos(A), uy = Math.sin(A), bxp = x0 + (x1 - x0) * 0.55, byp = y0 - (y0 - y1) * 0.55;
      ctx.save(); ctx.translate(bxp, byp); ctx.rotate(-A); ctx.fillStyle = PX.lin(sc, 0, -24, 0, 0, [[0, "#c98f4a"], [1, "#8a5a24"]]); PX.rr(ctx, -18, -24, 36, 24, 4); ctx.fill(); ctx.strokeStyle = "rgba(60,35,10,.6)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-18, -12); ctx.lineTo(18, -12); ctx.stroke(); ctx.restore();
      var cx = bxp - uy * 11, cy = byp - ux * 11;
      SFA.draw.arrow(sc, cx, cy, cx + ux * (14 + Fp * 0.12), cy - uy * (14 + Fp * 0.12), P.red, 3); P4.label(sc, "F", cx + ux * (24 + Fp * 0.12), cy - uy * (24 + Fp * 0.12) - 8, P.red);
      SFA.draw.arrow(sc, cx, cy, cx, cy + 14 + M * G * 0.12, P.amber, 3); P4.label(sc, "P", cx + 12, cy + 18 + M * G * 0.12, P.amber);
      S.draw.line(sc, x1 + 10, y0, x1 + 10, y1, P.green, 2); PX.grip(sc, x1, y1, P.red, null, 7); P4.label(sc, "h", x1 + 22, (y0 + y1) / 2, P.green);
      g1.clear(); var ax = S.draw.axes(g1, {x0:0, x1:65, y0:0, y1:6, xl:"α (°)", yl:"rapports", stepX:10, stepY:1});
      S.draw.fn(g1, ax, function(a){ return Math.sin(a * D2R); }, P.red, 3); S.draw.fn(g1, ax, function(a){ return 1 / Math.sin(a * D2R); }, P.acc, 3);
      S.draw.line(g1, ax.X(0), ax.Y(1), ax.X(65), ax.Y(1), P.green, 2, [6, 4]);
      P4.label(g1, "rouge : F / (m·g) = sin α", ax.X(17), ax.Y(5.55), P.red, "left"); P4.label(g1, "bleu : L / h = 1 / sin α", ax.X(17), ax.Y(4.85), P.acc, "left"); P4.label(g1, "vert : (F·L)/(m·g·h) = 1", ax.X(17), ax.Y(4.15), P.green, "left");
      S.draw.dot(g1, ax.X(al.value), ax.Y(s), 5, P.red); if (1 / s <= 6) S.draw.dot(g1, ax.X(al.value), ax.Y(1 / s), 5, P.acc); else P4.label(g1, "L / h = " + S.fmt(1 / s, 1) + " (hors graphique)", ax.X(al.value) + 8, ax.Y(5.9), P.acc, "left");
      ro.set(0, S.fmt(Fp, 0) + " N"); ro.set(1, S.fmt(L, 2) + " m"); ro.set(2, S.fmt(Wp, 0) + " J"); ro.set(3, S.fmt(M * G, 0) + " N sur " + S.fmt(H, 1) + " m = " + S.fmt(Wm, 0) + " J");
      nt.set("Pente douce : force " + S.fmt(Fp / (M * G) * 100, 0) + " % du poids, rampe " + S.fmt(L / H, 1) + " fois plus longue que la hauteur. Travail identique (sans frottement).", "");
    });
  }
});

/* ---- Grimper un escalier (refaite le 12/12/2026 en « schéma 2D ») : profil d'escalier, bloc qui monte, courbe P(t) dont l'aire est l'énergie ---- */
SFA.sim((function(){
/* --- aides de dessin, style « schéma 2D » / « labo épuré » (décision d'Enzo du 12/12/2026) --- */
var D = SFA.draw, P = D.palette, G = 9.8, PI2 = Math.PI * 2;
var INK = "#13233a", MUTED = "#5b6576", LINE = "#2b3646", SOFT = "#c9d1dc";
/* nombres : décimales fixes, virgule, signe −, espace insécable pour les milliers */
function F(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0, q = s.split("."), ip = q[0]; if (ip.length > 3) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + ip + (q[1] ? "," + q[1] : ""); }
function rnd(x, d){ var p = Math.pow(10, d || 0); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t){ return a + (b - a) * t; }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function rgb(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
function shade(col, f){ return "rgb(" + rgb(col).map(function(v){ return Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255)); }).join(",") + ")"; }
function alpha(col, a){ var r = rgb(col); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + a + ")"; }
function lg(g, x0, y0, x1, y1, st){ var gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ gr.addColorStop(s[0], s[1]); }); return gr; }
function rr(g, x, y, w, h, r){ g.beginPath(); if (!(w > 0 && h > 0)) return; r = clamp(r || 0, 0, Math.min(w, h) / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function poly(g, pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); }
function seg(g, a, b, w, col, dash){ g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
function disc(g, x, y, r, fill){ if (!(r > 0)) return; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = fill; g.fill(); }
function TX(c, s, x, y, o){ D.text(c, s, x, y, o || {}); }
function textW(c, s, size, weight){ var g = c.ctx; g.save(); g.font = (weight || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var w = g.measureText(s).width; g.restore(); return w; }
/* étiquette de force : texte coloré sur fond blanc */
function tag(c, s, x, y, col, size, align){ TX(c, s, x, y, {size:size || 13, color:col, weight:800, align:align || "center", bg:"rgba(255,255,255,.94)"}); }
/* flèche de force nette (liseré blanc facultatif quand elle passe sur un objet) */
function farrow(c, x1, y1, x2, y2, col, w, halo){ if (!(Math.hypot(x2 - x1, y2 - y1) >= 2)) return; w = w || 4; if (halo) D.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", w + 3); D.arrow(c, x1, y1, x2, y2, col, w); }
/* fond : style 3 (blanc, quadrillage très léger) ou style 1 (dégradé clair, quadrillage) */
/* palette de nuit du mode studio (S.studioDark) : dk(c) dit si elle est active ; NC = couleurs de décor posées telles quelles */
function dk(c){ return !!(c.dark && c.dark()); }
var NC = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)"};
function paper(c, labo, step){
  var g = c.ctx, W = c.W, H = c.H, s = step || 28;
  if (dk(c)){ c.clear(); c.raw(function(){ g.save(); g.strokeStyle = NC.grid; g.lineWidth = 1; g.beginPath(); for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); } for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); g.restore(); }); return; }
  if (labo){ g.fillStyle = lg(g, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e2e7ee"]]); } else g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = labo ? "rgba(20,40,70,.05)" : "rgba(20,40,70,.04)"; g.lineWidth = 1; g.beginPath();
  for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); }
  for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
}
/* cartouche blanc arrondi, ombre douce */
function card(c, x, y, w, h){ if (dk(c)){ var g = c.ctx; c.raw(function(){ g.save(); g.fillStyle = NC.card; rr(g, x, y, w, h, 12); g.fill(); g.strokeStyle = NC.edge; g.lineWidth = 1; rr(g, x + 0.5, y + 0.5, w - 1, h - 1, 12); g.stroke(); g.restore(); }); return; } D.panel(c, x, y, w, h, {fill:"#ffffff", stroke:"rgba(200,208,220,.9)", radius:12}); }
/* support hachuré (plafond : down = false, hachures au-dessus ; sol : down = true, hachures en dessous) */
function hatch(c, x0, x1, y, down, off){
  var g = c.ctx, d = down ? 1 : -1, o = ((off || 0) % 14 + 14) % 14;
  g.save(); g.strokeStyle = LINE; g.lineWidth = 2.6; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.save(); g.beginPath(); g.rect(x0, y - 12, x1 - x0, 24); g.clip();
  g.lineWidth = 1.4; g.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ g.moveTo(x, y); g.lineTo(x - 10, y + d * 10); } g.stroke(); g.restore(); g.restore();
}
/* poignée qu'on peut saisir : anneau fin qui pulse */
function grip(c, x, y, col, t){ var g = c.ctx, r = 10 + Math.sin((t || 0) * 4) * 1.6; g.save(); g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.lineWidth = 2; g.strokeStyle = col; g.setLineDash([4, 3]); g.stroke(); g.restore(); }
/* canevas : rapport hauteur/largeur rd sur grand écran, rm sur téléphone (hauteur ≤ 600 px) */
function mkc(k, rd, rm){ var c = k.canvas(0, {ratio:rd}); Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 500 ? Math.min(rm, 600 / Math.max(260, w)) : rd; }, configurable:true}); c.resize(); return c; }
/* graphe simple : repère dans le rectangle (x, y, w, h) ; renvoie {X, Y, L, R, T, B} */
function niceStep(span, n){ var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function plot(c, o){
  var g = c.ctx, L = o.x + (o.padL || 44), R = o.x + o.w - (o.padR || 12), T = o.y + (o.padT || 24), B = o.y + o.h - (o.padB || 22);
  var X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }, Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
  var sx = o.sx || niceStep(o.x1 - o.x0, 5), sy = o.sy || niceStep(o.y1 - o.y0, (B - T) > 110 ? 4 : 3), v;
  g.save(); g.lineWidth = 1;
  for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ g.strokeStyle = "rgba(120,135,155,.16)"; g.beginPath(); g.moveTo(Math.round(X(v)) + 0.5, T); g.lineTo(Math.round(X(v)) + 0.5, B); g.stroke();
    if (o.xlab !== false) TX(c, F(v, sx < 1 ? 1 : 0), X(v), B + 11, {size:12, color:MUTED, weight:700}); }
  for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy){ var z = Math.abs(v) < sy * 1e-6; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, Math.round(Y(v)) + 0.5); g.lineTo(R, Math.round(Y(v)) + 0.5); g.stroke();
    TX(c, F(z ? 0 : v, sy < 1 ? 1 : 0), L - 6, Y(v), {size:12, color:MUTED, weight:700, align:"right"}); }
  g.strokeStyle = "#5b6576"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L + 0.5, T - 4); g.lineTo(L + 0.5, B); if (o.y0 >= 0) g.lineTo(R + 4, B + 0.5); g.stroke();
  g.restore();
  if (o.ylab) TX(c, o.ylab, L + 6, o.y + 11, {size:12.5, color:o.ycol || INK, weight:900, align:"left"});
  if (o.xname) TX(c, o.xname, R, o.y + 11, {size:12, color:MUTED, weight:800, align:"right"});
  return {X:X, Y:Y, L:L, R:R, T:T, B:B};
}

function nice(v){ var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
return {
  id:"p4-c05-puissance-escalier", ch:"c05", tag:"Puissance",
  titre:"Grimper un escalier : énergie ou puissance ?",
  resume:"Monter en 20 s ou en 5 s : même énergie, mais pas la même puissance. L'aire sous P(t) est l'énergie.",
  but:"Le bloc qui gravit le profil d'escalier représente un élève de masse m. Choisis la masse, la hauteur et le temps de montée (glisse sur l'escalier pour revenir à un instant de la montée). Sur le graphique P(t), compare une montée lente et une montée rapide : même aire (même énergie), mais pas la même hauteur (puissance).",
  aRetenir:"L'énergie fournie contre la pesanteur (le travail du poids, au signe près) est E = m·g·h : elle ne dépend pas du temps. La puissance P = E/t mesure la rapidité du transfert (watt = joule par seconde) : monter 2 fois plus vite demande 2 fois plus de puissance. Sur le graphique P(t), l'aire sous la courbe est l'énergie.",
  piege:"Énergie (J) et puissance (W) ne sont pas la même chose : un watt, c'est un joule PAR seconde. Le corps humain produit en réalité beaucoup plus de puissance chimique que la puissance utile calculée ici (rendement musculaire d'environ 25 %).",
  build:function(k, S){
    var c = mkc(k, 1.15, 1.64), st = {auto:true, sc:0, el:0, hold:0, drag:false, tt:0, geo:null, runs:[], key:""};
    S.studioDark(c);   /* palette de nuit en mode studio */
    function user(){ st.auto = false; st.el = 0; st.hold = 0; }
    var m = k.slider("Masse", 40, 100, 5, 65, "kg", user);
    var h = k.slider("Hauteur à gravir", 3, 30, 1, 9, "m", user);
    var t = k.slider("Temps de montée", 3, 120, 1, 20, "s", user);
    var SC = [20, 5];
    k.button("▶ Démonstration", function(){ st.auto = true; st.sc = 0; m.set(65); h.set(9); t.set(20); st.el = 0; st.hold = 0; st.runs = []; }, true);
    k.button("Remonter depuis le bas", function(){ st.el = 0; st.hold = 0; });
    var ro = k.readouts(["Énergie fournie E = m·g·h", "Puissance moyenne P", "Équivalent en ampoules de 60 W"]);
    var nt = k.note("", "");
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(ty, p){
      var q = st.geo; if (!q) return;
      var inS = p.y > q.sTop && p.y < q.sBot + 10 && p.x > q.x0 - 30 && p.x < q.x1 + 30;
      if (ty === "move"){ c.cv.style.cursor = inS ? "ew-resize" : "default"; return; }
      if (ty === "down" && inS){ st.drag = true; st.auto = false; st.hold = 0; }
      if ((ty === "down" || ty === "drag") && st.drag){ st.el = clamp((p.x - q.x0) / (q.x1 - q.x0), 0, 1) * t.value; k.redraw(); }
      if (ty === "up") st.drag = false;
    });
    function speed(T){ return Math.max(4, Math.round(T / 8)); }
    var lp = k.loop(function(dt){
      st.tt += dt;
      var T = t.value, key = m.value + "/" + h.value;
      if (key !== st.key){ st.key = key; st.runs = []; }
      if (st.el > T) st.el = T;
      if (!st.drag){
        if (st.el < T){ st.el = Math.min(T, st.el + dt * speed(T)); if (st.el >= T){ var P0 = m.value * G * h.value / T; st.runs = st.runs.filter(function(r){ return r.T !== T; }); st.runs.push({T:T, P:P0}); if (st.runs.length > 2) st.runs.shift(); } }
        else { st.hold += dt; if (st.hold > 2.8){ st.hold = 0; if (st.auto){ st.sc = (st.sc + 1) % SC.length; t.set(SC[st.sc]); } st.el = 0; } }
      }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
      var W = c.W, H = c.H, g = c.ctx, mob = W < 500, M = m.value, Hh = h.value, T = t.value, E = M * G * Hh, Pw = E / T, el = Math.min(st.el, T), done = st.el >= T - 1e-9;
      /* valeurs affichées : W est un entier (m multiple de 5 → m·g entier) ; P arrondie à l'unité ; ampoules calculées avec P affichée */
      var Er = Math.round(E), Pr = Math.round(Pw), Enow = Math.round(E * el / T);
      paper(c, false);
      var ch = mob ? 68 : 66; card(c, 10, 10, W - 20, ch);
      TX(c, "P = " + F(Pr, 0) + " W", 24, 10 + 25, {size:mob ? 23 : 27, color:P.red, weight:900, align:"left"});
      TX(c, "E = m·g·h = " + F(Er, 0) + " J · durée " + F(T, 0) + " s", 24, 10 + ch - 15, {size:mob ? 12 : 13, color:INK, weight:800, align:"left"});
      TX(c, F(el, 1) + " s", W - 24, 10 + 22, {size:mob ? 17 : 19, color:INK, weight:900, align:"right"});
      TX(c, "accéléré ×" + F(speed(T), 0), W - 24, 10 + ch - 15, {size:12, color:MUTED, weight:800, align:"right"});
      /* phrase */
      var rs = st.runs.slice().sort(function(a2, b2){ return b2.T - a2.T; }), phr, pc = INK;
      if (done && rs.length === 2){ var r1 = rs[0].T / rs[1].T, r2 = rs[1].P / rs[0].P; phr = "même aire, " + F(r1, r1 % 1 ? 1 : 0) + " fois plus vite : " + F(r2, Math.abs(r2 - Math.round(r2)) > 0.04 ? 1 : 0) + " fois plus de puissance"; pc = P.red; }
      else if (done){ phr = "arrivé : " + F(Pr, 0) + " W ≈ " + F(Pr / 60, 1) + " ampoules de 60 W"; pc = P.red; }
      else phr = "énergie déjà fournie : " + F(Enow, 0) + " J";
      TX(c, phr, W / 2, 10 + ch + 20, {size:mob ? 13.5 : 15, color:pc, weight:900});
      /* profil d'escalier : hauteur à l'échelle (règle à gauche), marches schématiques */
      var gh = mob ? 214 : 230, sTop = 10 + ch + 74, sBot = H - gh - 30, x0 = mob ? 96 : 110, x1 = W - (mob ? 54 : 70), Hp = sBot - sTop, N = clamp(Math.round(Hh / 0.17), 4, 30), run = (x1 - x0) / N, rise = Hp / N;
      var Yh = function(y){ return sBot - y / Hh * Hp; };
      st.geo = {sTop:sTop, sBot:sBot, x0:x0, x1:x1};
      g.beginPath(); g.moveTo(14, sBot); g.lineTo(x0, sBot); for (var j = 0; j < N; j++){ g.lineTo(x0 + j * run, sBot - (j + 1) * rise); g.lineTo(x0 + (j + 1) * run, sBot - (j + 1) * rise); } g.lineTo(W - 14, sTop); g.lineTo(W - 14, sBot + 14); g.lineTo(14, sBot + 14); g.closePath();
      g.fillStyle = lg(g, 0, sTop, 0, sBot, [[0, "#e4e9f0"], [1, "#d3dae4"]]); g.fill();
      g.beginPath(); g.moveTo(14, sBot); g.lineTo(x0, sBot); for (j = 0; j < N; j++){ g.lineTo(x0 + j * run, sBot - (j + 1) * rise); g.lineTo(x0 + (j + 1) * run, sBot - (j + 1) * rise); } g.lineTo(W - 14, sTop); g.strokeStyle = LINE; g.lineWidth = 2.4; g.lineJoin = "round"; g.stroke();
      /* règle des hauteurs */
      var rx = 30, stp = [1, 3, 5, 10].filter(function(q){ return Hh / q <= 4 + 1e-9; })[0] || 10;
      seg(g, [rx, sBot], [rx, sTop], 1.4, MUTED);
      for (var yv = 0; yv <= Hh + 1e-9; yv += stp){ seg(g, [rx - 4, Yh(yv)], [rx + 4, Yh(yv)], 1.4, MUTED); TX(c, F(yv, stp < 1 ? 1 : 0), rx - 7, Yh(yv), {size:12, color:MUTED, weight:700, align:"right"}); }
      TX(c, "(m)", rx - 4, sTop - 16, {size:12, color:MUTED, weight:800, align:"right"});
      TX(c, "h = " + F(Hh, 0) + " m", W - 18, sTop + 44, {size:13, color:INK, weight:900, align:"right", bg:"rgba(255,255,255,.9)"});
      /* bloc : saute de marche en marche ; la hauteur gagnée y = h·t/T */
      var u = el / T, jj = u * N, js = Math.min(N - 1e-9, jj), ji = Math.floor(js), fr = js - ji, hop = ease(fr / 0.55);
      var bxp = x0 + (ji - 0.5 + ease(fr)) * run, byp = sBot - (ji + hop) * rise - Math.sin(clamp(fr / 0.55, 0, 1) * Math.PI) * rise * 0.6;
      if (u <= 0){ bxp = x0 - run * 0.5; byp = sBot; } if (done){ bxp = x1 + Math.min(40, (W - 14 - x1) * 0.5); byp = sTop; }
      var bs = clamp(run * 1.3, 18, 30), yNow = Hh * u;
      D.line(c, rx + 6, Yh(yNow), bxp - bs / 2 - 4, Yh(yNow), alpha(P.acc, 0.45), 1.4, [4, 4]);
      rr(g, bxp - bs / 2, byp - bs, bs, bs, 5); g.fillStyle = lg(g, 0, byp - bs, 0, byp, [[0, "#3f6fc0"], [1, "#2a539d"]]); g.fill();
      var yLab = "y = " + F(yNow, 1) + " m", yLy = Yh(yNow) - 11, yLw = textW(c, yLab, 12, 800), kLab = F(M, 0) + " kg", kLw = textW(c, kLab, 12.5, 800), kLx = bxp - bs / 2 - 8, kLy = byp - bs / 2 - (done ? 0 : 10);
      if (kLx - kLw - 6 < rx + 10 + yLw + 6 && Math.abs(kLy - yLy) < 24) kLy = Math.min(kLy, yLy - 24);
      tag(c, kLab, kLx, kLy, P.acc, 12.5, "right");
      if (!done && u > 0) farrow(c, bxp + bs / 2 + 6, byp - bs / 2 + 8, bxp + bs / 2 + 6, byp - bs / 2 - 14, P.green, 3);
      TX(c, yLab, rx + 10, yLy, {size:12, color:P.acc, weight:800, align:"left", bg:"rgba(255,255,255,.9)"});
      if (!st.drag && !st.auto) grip(c, bxp, byp - bs / 2, P.acc, st.tt);
      /* graphique P(t) : l'aire sous la courbe est l'énergie */
      var gy0 = H - gh - 8; card(c, 10, gy0, W - 20, gh);
      var tmax = 0, pmax = Pw; st.runs.forEach(function(r){ tmax = Math.max(tmax, r.T); pmax = Math.max(pmax, r.P); }); tmax = Math.max(tmax, T) * 1.12; pmax *= 1.25;
      var sx = niceStep(tmax, mob ? 4 : 6), sy = niceStep(pmax, 3);
      var pl = plot(c, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:Math.ceil(tmax / sx) * sx, y0:0, y1:Math.ceil(pmax / sy) * sy, sx:sx, sy:sy, ylab:"P (W)", ycol:P.red, xname:"t (s)", padL:mob ? 46 : 52, padR:16, padT:28, padB:24});
      g.save(); g.beginPath(); g.rect(pl.L, pl.T - 2, pl.R - pl.L, pl.B - pl.T + 4); g.clip();
      st.runs.forEach(function(r){ if (r.T === T) return; var xr = pl.X(r.T), yr = pl.Y(r.P); g.fillStyle = "rgba(31,75,158,.10)"; g.fillRect(pl.L, yr, xr - pl.L, pl.B - yr); g.setLineDash([5, 4]); g.strokeStyle = P.acc; g.lineWidth = 2; g.beginPath(); g.moveTo(pl.L, yr); g.lineTo(xr, yr); g.lineTo(xr, pl.B); g.stroke(); g.setLineDash([]); });
      var xe = pl.X(el), yP = pl.Y(Pw);
      g.fillStyle = "rgba(192,50,29,.16)"; g.fillRect(pl.L, yP, xe - pl.L, pl.B - yP);
      if (el > 0){ g.strokeStyle = P.red; g.lineWidth = 3.2; g.beginPath(); g.moveTo(pl.L, pl.B); g.lineTo(pl.L, yP); g.lineTo(xe, yP); if (done) g.lineTo(xe, pl.B); g.stroke(); }
      g.restore();
      if (el > 0) D.dot(c, xe, yP, 5.5, P.red);
      st.runs.forEach(function(r){ if (r.T === T) return; var s0 = F(r.T, 0) + " s : " + F(Math.round(r.P), 0) + " W", w0 = textW(c, s0, 12, 800), xr0 = Math.min(pl.X(r.T), pl.R), lft = xr0 - 4 - w0 >= pl.L + 4; TX(c, s0, lft ? xr0 - 4 : Math.min(xr0 + 6, pl.R - w0), pl.Y(r.P) - 11, {size:12, color:P.acc, weight:800, align:lft ? "right" : "left", bg:"rgba(255,255,255,.92)"}); });
      var al = "aire = " + F(Enow, 0) + " J", aw = textW(c, al, 12.5, 800);
      if (el > 0) TX(c, al, xe - pl.L > aw + 12 && pl.B - yP > 22 ? (pl.L + xe) / 2 : Math.min(xe + 8, pl.R - aw), xe - pl.L > aw + 12 && pl.B - yP > 22 ? (yP + pl.B) / 2 : yP - 13, {size:12.5, color:shade(P.red, -0.2), weight:800, align:xe - pl.L > aw + 12 && pl.B - yP > 22 ? "center" : "left", bg:"rgba(255,255,255,.92)"});
      ro.set(0, F(Er, 0) + " J"); ro.set(1, F(Pr, 0) + " W"); ro.set(2, F(Pr / 60, 1) + " ampoules");
      nt.set("E = m·g·h = " + F(M, 0) + " × 9,8 × " + F(Hh, 0) + " = " + F(Er, 0) + " J ; P = E / t = " + F(Er, 0) + " / " + F(T, 0) + " = " + F(Pr, 0) + " W, soit " + F(Pr / 60, 1) + " ampoules de 60 W. " + (Pw > 735 ? "Plus d'un cheval-vapeur (735 W) : un effort de sprint, impossible à tenir longtemps." : Pw < 100 ? "Moins de 100 W : une puissance qu'on peut soutenir des heures." : "Puissance soutenable seulement quelques minutes."), Pw > 735 ? "warn" : "");
    });
  }
};
})());

var DEV = [
  ["Centrale à gaz (cycle combiné)", 0.55, "électricité", "chaleur rejetée"],
  ["Centrale nucléaire", 0.33, "électricité", "chaleur rejetée"],
  ["Ligne haute tension + transformateurs", 0.93, "électricité livrée", "chaleur (effet Joule)"],
  ["Moteur électrique", 0.90, "énergie mécanique", "chaleur"],
  ["Lampe à incandescence", 0.05, "lumière", "chaleur"],
  ["Lampe LED", 0.40, "lumière", "chaleur"],
  ["Moteur d'une voiture à essence", 0.25, "mouvement", "chaleur"],
  ["Voiture électrique (batterie → roues)", 0.85, "mouvement", "chaleur"],
  ["Chaudière à condensation", 0.95, "chaleur utile", "chaleur perdue (fumées)"],
  ["Panneau solaire", 0.18, "électricité", "chaleur et réflexion"]
];
SFA.sim({
  id:"p4-c05-sankey", ch:"c05", tag:"Diagramme de Sankey",
  titre:"Chaîne énergétique et rendement global",
  resume:"Enchaîne jusqu'à trois appareils : les rendements se multiplient.",
  but:"Choisis des appareils à la suite (le deuxième et le troisième sont facultatifs) et l'énergie de départ. Touche un appareil pour en changer, tire sur la bande de gauche pour régler l'énergie de départ. Lis les pertes à chaque étape.",
  aRetenir:"Rendement η = énergie utile / énergie reçue, toujours inférieur à 100 %. Dans une chaîne, les rendements se multiplient : η<sub>total</sub> = η₁ × η₂ × η₃. Les pertes ne disparaissent pas : elles deviennent de l'énergie thermique dispersée.",
  piege:"Le rendement global n'est pas la moyenne des rendements : trois étages à 90 % ne donnent pas 90 % mais 73 %. (Valeurs de rendement : ordres de grandeur typiques, simplifiés.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.74, 1.05), st0 = {t:0, hint:true}, geo = {boxes:[]};
    var opts = DEV.map(function(x, i){ return [i, x[0] + " (η = " + S.fmt(x[1] * 100, 0) + " %)"]; });
    var optN = [["-1", "— (aucun)"]].concat(opts);
    var d1 = k.select("Appareil 1", opts, 0), d2 = k.select("Appareil 2", optN, 2), d3 = k.select("Appareil 3", optN, 5);
    var e0 = k.slider("Énergie de départ", 10, 100, 5, 100, "MJ", function(){ st0.hint = false; });
    var ro = k.readouts(["Rendement total", "Énergie utile finale", "Énergie dissipée"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st0.t += dt; k.redraw(); }); lp.play();
    var sels = [d1, d2, d3];
    c.pointer(function(type, p){
      if (type !== "down") return;
      geo.boxes.forEach(function(b, i){ if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h){ var el = sels[i].el; el.selectedIndex = (el.selectedIndex + 1) % el.options.length; st0.hint = false; k.redraw(); } });
    });
    PX.drag(k, c, function(){ return [{x:geo.hx, y:geo.hy, r:11, set:function(px, py){ st0.hint = false; e0.set(Math.max(10, Math.min(100, Math.round((py - geo.top) / geo.sc / 5) * 5))); }}]; });
    function chev(x0, y0, x1, y1, th, t, col){   /* petits chevrons qui défilent dans une bande */
      var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0) || th, Math.abs(y1 - y0) || th); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 2; var hz = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
      for (var s = -20; s < 600; s += 22){ var q = (s + t * 36) % 600; if (hz){ var x = x0 + q; if (x > x1) continue; for (var yy = y0 + 10; yy < y0 + th - 6; yy += 16){ ctx.beginPath(); ctx.moveTo(x - 4, yy - 4); ctx.lineTo(x, yy); ctx.lineTo(x - 4, yy + 4); ctx.stroke(); } } else { var y = y0 + q; if (y > y1) continue; for (var xx = x0 + 8; xx < x0 + th - 4; xx += 14){ ctx.beginPath(); ctx.moveTo(xx - 4, y - 4); ctx.lineTo(xx, y); ctx.lineTo(xx + 4, y - 4); ctx.stroke(); } } }
      ctx.restore();
    }
    function wrap(txt, n){ var w = txt.split(" "), out = [], cur = ""; w.forEach(function(x){ if ((cur + " " + x).trim().length > n && cur){ out.push(cur); cur = x; } else cur = (cur + " " + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 3); }
    k.draw(function(){
      var st = [d1.value, d2.value, d3.value].filter(function(v){ return +v >= 0; }).map(function(v){ return DEV[+v]; }), ph = PX.phone(c);
      var E = [e0.value], i; st.forEach(function(s){ E.push(E[E.length - 1] * s[1]); });
      var n = st.length, sc = (c.H * 0.34) / 100, top = 70, bw = ph ? 48 : 64, x0 = 10, srcW = ph ? 26 : 34, outW = ph ? 52 : 66;
      var gap = n ? (c.W - x0 - srcW - n * bw - outW) / n : 0, T = st0.t, boxH = 100 * sc + 16, yb = top + boxH;
      geo.sc = sc; geo.top = top; geo.boxes = [];
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#f7f9fc", "#eaeff6");
      var BL = "rgba(63,110,200,.92)", CH = "rgba(255,255,255,.38)", cx = x0 + srcW, bxs = [];
      for (i = 0; i < n; i++){ bxs.push(cx + gap); cx = cx + gap + bw; }
      /* boîtes des appareils (derrière les flux) */
      bxs.forEach(function(bx, j){
        ctx.fillStyle = PX.lin(c, 0, top - 14, 0, yb + 6, [[0, "#26405f"], [1, "#101d30"]]); PX.rr(ctx, bx, top - 14, bw, boxH + 22, 10); ctx.fill();
        geo.boxes.push({x:bx, y:top - 14, w:bw, h:boxH + 22});
        wrap(st[j][0].replace(/ \(.*\)/, ""), ph ? 9 : 12).forEach(function(l, q, arr){ S.draw.text(c, l, bx + bw / 2, 14 + q * 12.5, {size:ph ? 10 : 10.5, color:P.ink, weight:700}); });
        if (st0.hint && j === 0) S.draw.label(c, "touche", bx + bw / 2, yb + 4, {color:"#fff", fill:"rgba(255,255,255,.2)", size:10});
      });
      /* flux */
      var xsrc = x0, prevR = x0 + srcW;
      ctx.fillStyle = BL; ctx.fillRect(xsrc, top, srcW + (n ? gap : 0) + 1, E[0] * sc);
      chev(xsrc, top, xsrc + srcW + (n ? gap : 0), top + E[0] * sc, E[0] * sc, T, CH);
      S.draw.label(c, S.fmt(E[0], 0) + " MJ", xsrc + 2, top - 16, {color:P.acc, align:"left", size:PX.fs(c, 11.5)});
      geo.hx = xsrc + srcW / 2; geo.hy = top + E[0] * sc;
      for (i = 0; i < n; i++){
        var bx = bxs[i], yIn = E[i] * sc, yOut = E[i + 1] * sc, loss = E[i] - E[i + 1], lw = Math.max(3, loss * sc);
        var xl = Math.min(bx + bw * 0.5 - lw / 2, bx + bw + gap * 0.2 - lw), xr = xl + lw, xe = bx + bw + (i < n - 1 ? gap : outW) + 1;
        xl = Math.max(bx + 4, xl); xr = xl + lw;
        /* flux utile (reste en haut) */
        ctx.fillStyle = BL; ctx.fillRect(bx, top, xe - bx, yOut);
        chev(bx, top, xe, top + yOut, yOut, T, CH);
        if (i < n - 1) S.draw.label(c, S.fmt(E[i + 1], 1) + " MJ", bx + bw + gap / 2, top - 16 + 4, {color:P.acc, size:PX.fs(c, 11)});
        /* perte : se détache par le bas et part vers l'environnement */
        var ex = c.H - (ph ? 76 : 66);
        ctx.fillStyle = PX.lin(c, 0, top, 0, ex, [[0, "rgba(224,86,47,.95)"], [1, "rgba(224,86,47,.28)"]]);
        ctx.beginPath(); ctx.moveTo(bx, top + yOut);
        ctx.bezierCurveTo(bx + bw * 0.55, top + yOut, xr, top + yOut + 20, xr, yb);
        ctx.lineTo(xr, ex); ctx.lineTo(xl, ex); ctx.lineTo(xl, yb);
        ctx.bezierCurveTo(xl, top + yIn + 10, bx + bw * 0.3, top + yIn, bx, top + yIn); ctx.closePath(); ctx.fill();
        ctx.fillStyle = BL; ctx.beginPath(); ctx.moveTo(bx - 1, top); ctx.lineTo(bx + 1, top); ctx.lineTo(bx + 1, top + yIn); ctx.lineTo(bx - 1, top + yIn); ctx.fill();
        chev(xl, yb, xr, ex, lw, T, CH);
        S.draw.label(c, "−" + S.fmt(loss, 1) + " MJ", (xl + xr) / 2, ex + 14, {color:P.red, size:PX.fs(c, 11.5)});
        S.draw.label(c, st[i][3] || "chaleur", (xl + xr) / 2, ex + 34, {color:P.red, size:10.5, fill:"rgba(255,255,255,.0)"});
        /* flux entrant (prolonge celui de l'étage précédent) */
        if (i > 0){ ctx.fillStyle = BL; ctx.fillRect(bxs[i - 1] + bw - 1, top, bx - (bxs[i - 1] + bw) + 2, yIn); }
      }
      bxs.forEach(function(bx, j){
        S.draw.text(c, "η = " + S.fmt(st[j][1] * 100, 0) + " %", bx + bw / 2, 63, {size:PX.fs(c, 12), color:"#fff", weight:800});
      });
      ctx.fillStyle = PX.lin(c, 0, top, 0, top + E[n] * sc, [[0, "#3aa77f"], [1, "#24775a"]]); var ux = n ? bxs[n - 1] + bw : x0 + srcW; ctx.fillRect(ux + 1, top, c.W - ux - 6, E[n] * sc); chev(ux, top, c.W - 6, top + E[n] * sc, E[n] * sc, T, CH);
      S.draw.label(c, "utile : " + S.fmt(E[n], 1) + " MJ", c.W - 8, top - 16, {color:P.green, align:"right", size:PX.fs(c, 12)});
      if (n) S.draw.label(c, st[n - 1][2], c.W - 8, top + E[n] * sc + 16, {color:P.green, align:"right", size:11});
      if (st0.hint) PX.grip(c, geo.hx, geo.hy, P.acc, "tire", 7);
      var eta = E[n] / E[0];
      ro.set(0, S.fmt(eta * 100, 1) + " %"); ro.set(1, S.fmt(E[n], 1) + " MJ (" + S.fmt(E[n] / 3.6, 2) + " kWh)"); ro.set(2, S.fmt(E[0] - E[n], 1) + " MJ");
      nt.set(n === 0 ? "Choisis au moins un appareil." : "η total = " + st.map(function(s){ return S.fmt(s[1], 2); }).join(" × ") + " = " + S.fmt(eta, 3) + ". Sur " + S.fmt(E[0], 0) + " MJ de départ, " + S.fmt(E[0] - E[n], 1) + " MJ finissent en chaleur dans l'environnement.", "");
    });
  }
});
})();
