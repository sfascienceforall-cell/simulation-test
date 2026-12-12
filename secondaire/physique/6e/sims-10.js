/* Chapitre 10 · Physique et santé ; climat et énergie */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
SFA.sim({
  id: "p6-c10-echographie", ch: "c10", tag: "Imagerie",
  titre: "Échographie : temps d'écho, fréquence et profondeur",
  resume: "Un ultrason part, se réfléchit sur une interface et revient : t = 2d/v. Fréquence plus haute = image plus fine, mais portée plus courte. Défi : la fréquence maximale.",
  but: "Une impulsion descend sous la sonde, se réfléchit sur l'interface et remonte. Glisse l'interface pour changer sa profondeur, choisis ce qui est derrière, la fréquence et le gel de contact. Lis le temps d'écho, le niveau de l'écho (dB) et regarde l'image obtenue.",
  aRetenir: "L'échographie utilise des ultrasons (f > 20 kHz, typiquement 2 à 15 MHz), pas des rayons. La profondeur se déduit du temps d'écho : d = v·t/2, avec v ≈ 1 540 m/s dans les tissus mous. Une interface réfléchit d'autant plus que les impédances acoustiques Z = ρ·v diffèrent. La résolution est de l'ordre de λ = v/f : une fréquence plus élevée donne une image plus fine, mais l'atténuation (≈ 0,5 dB par cm et par MHz dans chaque sens) limite la profondeur.",
  piege: "L'échographie n'utilise ni rayons X ni rayonnement ionisant : ce sont des ondes mécaniques. Sans gel, l'air entre la sonde et la peau réfléchit presque tout : on ne voit rien. L'os et les poumons (air) bloquent les ultrasons. Valeurs d'ordre de grandeur (milieu homogène, interface plane).",
  build: function(k, S){
    var c = k.canvas(320), g = k.canvas(200), P = S.draw.palette, Pm = window.PH6, V = 1540, Z1 = 1.63;
    var d = k.slider("Profondeur de l'interface", 1, 20, 0.5, 8, "cm");
    var tg = k.select("Ce qui est derrière l'interface", [["gr", "Graisse (Z = 1,38)"], ["mu", "Muscle (Z = 1,70)"], ["os", "Os (Z = 7,8)"], ["ai", "Air / poumon (Z = 0,0004)"]], "gr");
    var f = k.slider("Fréquence de la sonde", 1, 15, 0.5, 5, "MHz");
    var gel = k.toggle("Gel de contact", true);
    var goal = false, clock = 0, geo = {}, noise = [];
    for (var q = 0; q < 700; q++) noise.push([Math.random(), Math.random(), Math.random()]);
    k.button("Défi : la fréquence la plus haute qui voit encore l'interface", function(){
      goal = true; d.set(6 + Math.round(Math.random() * 24) / 2); tg.set(["gr", "mu", "os"][Math.floor(Math.random() * 3)]); gel.set(true); f.set(2);
    }, true);
    var ro = k.readouts(["Temps d'écho t = 2d/v", "Longueur d'onde (≈ résolution)", "Réflexion R de l'interface", "Niveau de l'écho reçu"]);
    var nt = k.note("", "ok");
    var Zs = {gr: 1.38, mu: 1.70, os: 7.8, ai: 0.0004}, THR = -90;
    var lp = k.loop(function(dt){ clock += dt; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "ns-resize";
    c.pointer(function(tp, p){ if ((tp === "down" || tp === "drag") && geo.y0 !== undefined){ d.set(Math.round(Math.max(1, Math.min(20, (p.y - geo.y0) / geo.sc)) * 2) / 2); } });
    function levelOf(dd, ff, tgv, gl){ var Z2 = Zs[tgv], R = Math.pow((Z2 - Z1) / (Z2 + Z1), 2); return 10 * Math.log10(R) - ff * dd - (gl ? 0 : 60); }
    k.draw(function(){
      c.clear(); g.clear(); var ctx = c.ctx, W = c.W, H = c.H, t = 2 * (d.value / 100) / V * 1e6, Z2 = Zs[tg.value], R = Math.pow((Z2 - Z1) / (Z2 + Z1), 2);
      var lev = levelOf(d.value, f.value, tg.value, gel.value), lam = V / (f.value * 1e6) * 1000, seen = lev > THR;
      /* scène : coupe de tissus sous la sonde */
      var y0 = 62, sc = (H - y0 - 20) / 20, sw = W - Math.max(124, W * 0.2 + 60), x0 = 40; geo.y0 = y0; geo.sc = sc;
      Pm.bg(c, "#f7f9fc", "#eef2f8");
      var yi = y0 + d.value * sc;
      var below = {gr: ["#f3dc8a", "#e8c860"], mu: ["#d9777a", "#b8545a"], os: ["#f4f1e8", "#cfc8b6"], ai: ["#dff0fb", "#bcdcf0"]}[tg.value];
      var gt = ctx.createLinearGradient(0, y0, 0, yi); gt.addColorStop(0, "#f6c9b8"); gt.addColorStop(1, "#e8a894"); ctx.fillStyle = gt; ctx.fillRect(x0, y0, sw, yi - y0);
      var gb = ctx.createLinearGradient(0, yi, 0, H); gb.addColorStop(0, below[0]); gb.addColorStop(1, below[1]); ctx.fillStyle = gb; ctx.fillRect(x0, yi, sw, H - yi - 8);
      ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, sw, H - y0 - 8);
      for (var dd = 0; dd <= 20; dd += 5){ S.draw.line(c, x0 - 5, y0 + dd * sc, x0, y0 + dd * sc, P.grey, 1.2); S.draw.text(c, dd + " cm", x0 - 8, y0 + dd * sc + (dd === 0 ? 8 : 0), {size: 10.5, color: P.grey, align: "right", weight: 600}); }
      /* sonde et gel */
      var px = x0 + sw / 2;
      if (gel.value){ ctx.fillStyle = "rgba(140,200,235,.7)"; ctx.fillRect(px - 30, y0 - 7, 60, 7); } else { ctx.fillStyle = "#fff"; ctx.fillRect(px - 30, y0 - 7, 60, 7); S.draw.text(c, "air", px + 44, y0 - 4, {size: 10.5, color: P.red}); }
      Pm.metal(c, px - 30, y0 - 38, 60, 31, 6, "#3d4a60"); ctx.strokeStyle = "#3d4a60"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, y0 - 38); ctx.lineTo(px, 14); ctx.stroke();
      S.draw.text(c, "sonde", px - 42, y0 - 24, {size: 11, color: P.grey, align: "right"});
      /* impulsion : descend, se réfléchit, remonte (ralenti) */
      var cyc = 3.6, u = (clock % cyc) / 2.8, z = u <= 1 ? u * d.value * 2 : -1;   /* z : trajet parcouru en cm (aller-retour = 2d) */
      if (z >= 0){
        var depthNow = z <= d.value ? z : 2 * d.value - z, going = z <= d.value, alpha = going ? (gel.value ? 1 : 0.35) : (seen ? Math.max(0.3, (lev + 110) / 110) : 0.1);
        var nW = 4, lamPx = Math.max(5, lam * 2.4);
        for (var w = 0; w < nW; w++){ var yy = y0 + (depthNow - (going ? 1 : -1) * w * lamPx / sc * 0.5) * sc; if (yy < y0 || yy > yi + 1) continue; ctx.beginPath(); ctx.ellipse(px, yy, 18 + yy * 0.12, 6, 0, going ? 0 : Math.PI, going ? Math.PI : 2 * Math.PI); ctx.strokeStyle = (going ? "rgba(31,75,158," : "rgba(36,119,90,") + (alpha * (1 - w * 0.22)) + ")"; ctx.lineWidth = 3; ctx.stroke(); }
      }
      /* interface : poignée */
      S.draw.line(c, x0, yi, x0 + sw, yi, "#13233a", 1.6, [6, 4]); S.draw.dot(c, x0 + sw - 6, yi, 7, P.red);
      S.draw.label(c, "d = " + S.fmt(d.value, 1) + " cm — glisse", x0 + 6, yi - 9, {align: "left", color: P.red, size: 11.5});
      /* image échographique (mode B simulé) */
      var bx = x0 + sw + 12, bw = Math.max(64, Math.min(110, W * 0.2)), bh = H - y0 - 8;
      S.draw.text(c, "image", bx + bw / 2, y0 - 14, {size: 11.5, color: P.ink});
      ctx.fillStyle = "#0b1220"; ctx.fillRect(bx, y0, bw, bh);
      var gain = Math.max(0, (lev + 110) / 110), blur = Math.max(1.2, Math.min(9, lam * 1.1));
      ctx.save(); ctx.beginPath(); ctx.rect(bx, y0, bw, bh); ctx.clip();
      for (var s = 0; s < noise.length; s++){ var nx = noise[s][0], ny = noise[s][1], inten = noise[s][2], yd = y0 + ny * bh, depthCm = (yd - y0) / sc, tiss = Math.pow(10, -(f.value * depthCm * 0.5) / 20) * (gel.value ? 1 : 0.04) * (depthCm < d.value ? 0.45 : (tg.value === "ai" || tg.value === "os" ? 0.03 : 0.25)); ctx.fillStyle = "rgba(210,220,235," + Math.min(0.6, tiss * inten * 0.9) + ")"; ctx.fillRect(bx + nx * bw, yd, Math.max(1, 2.4 - lam * 0.5), Math.max(1, 3 - lam * 0.5)); }
      if (seen){ var lg = ctx.createLinearGradient(0, yi - blur, 0, yi + blur); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,255,255," + Math.min(1, 0.35 + gain * 0.9) + ")"); lg.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = lg; ctx.fillRect(bx, yi - blur, bw, 2 * blur); }
      ctx.restore(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.strokeRect(bx, y0, bw, bh);
      S.draw.label(c, seen ? "visible" : "invisible", bx + bw / 2, y0 + 12, {color: seen ? P.green : P.red, size: 10.5});
      /* A-mode */
      var ax = S.draw.axes(g, {x0: 0, x1: 320, y0: -110, y1: -0.001, xl: "t (µs)", yl: "dB", l: 52, t: 22, stepX: 50, stepY: 25});
      S.draw.line(g, ax.X(0), ax.Y(-110), ax.X(0), ax.Y(0), P.acc, 4); S.draw.label(g, "émission", ax.X(0) + 12, ax.T + 14, {align: "left", color: P.acc, size: 11});
      S.draw.line(g, ax.L, ax.Y(THR), ax.R, ax.Y(THR), P.red, 1.5, [6, 4]); S.draw.label(g, "seuil de détection ≈ −90 dB", ax.R - 4, ax.Y(THR) - 12, {align: "right", color: P.red, size: 11});
      var tt = Math.min(t, 320), yv = Math.max(-110, lev);
      S.draw.line(g, ax.X(tt), ax.Y(-110), ax.X(tt), ax.Y(yv), seen ? P.green : P.grey, 6);
      S.draw.label(g, "écho " + S.fmt(t, 0) + " µs", ax.X(tt), Math.max(ax.T + 28, ax.Y(yv) - 14), {color: seen ? P.green : P.grey, size: 11.5});
      /* curseur de temps */
      var tcur = z >= 0 ? (z / (2 * d.value)) * t : -1; if (tcur >= 0 && tcur <= 320) S.draw.line(g, ax.X(tcur), ax.T, ax.X(tcur), ax.B, "rgba(31,75,158,.5)", 1.5);
      ro.set(0, S.fmt(t, 1) + " µs"); ro.set(1, S.fmt(lam, 2) + " mm"); ro.set(2, R > 0.01 ? S.fmt(R * 100, 1) + " %" : S.fmt(R * 100, 2) + " %"); ro.set(3, S.fmt(lev, 1) + " dB");
      if (goal){ var okG = seen && levelOf(d.value, f.value + 0.5, tg.value, true) <= THR; var maxF = (10 * Math.log10(R) - THR) / d.value;
        nt.set("<b>Défi :</b> règle la fréquence la plus haute (par pas de 0,5 MHz) pour voir encore l'interface. " + (okG ? "Réussi : " + S.fmt(f.value, 1) + " MHz, et à " + S.fmt(f.value + 0.5, 1) + " MHz l'écho passerait sous le seuil." : (seen ? "Tu peux encore monter la fréquence : l'image sera plus fine." : "Trop haut : l'écho est sous le seuil. Baisse la fréquence.")), okG ? "ok" : "warn"); }
      else nt.set(!gel.value ? "Sans gel : l'air coincé entre la sonde et la peau réfléchit presque tout, l'écho est perdu dans le bruit." : !seen ? "Écho trop faible : diminue la fréquence (moins d'atténuation) ou rapproche l'interface." : tg.value === "ai" ? "Presque tout est réfléchi : l'air et les poumons empêchent de voir derrière. " : tg.value === "os" ? "L'os réfléchit fortement (~43 %) : écho net, mais on ne voit pas derrière lui." : "Interface visible. Une fréquence plus haute affine l'image mais l'écho s'affaiblit.", (!gel.value || !seen) ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id: "p6-c10-radiographie", ch: "c10", tag: "Imagerie",
  titre: "Radiographie : atténuation, énergie des rayons X et contraste",
  resume: "I = I₀·e^(−μ·x) : l'os absorbe plus que les tissus, surtout à basse énergie.",
  but: "Des rayons X traversent une main et un avant-bras posés sur le détecteur. Règle l'énergie, l'épaisseur de tissu et l'épaisseur d'os, puis prends la radio : l'os ressort en blanc, d'autant plus que le contraste est grand. Promène la souris (ou le doigt) sur le cliché pour lire la transmission de l'air, des tissus ou de l'os.",
  aRetenir: "Un faisceau de rayons X traversant une épaisseur x d'un matériau est atténué : I = I₀·e^(−μ·x). Le coefficient μ dépend du matériau (os > tissus mous > air) et de l'énergie des photons. À basse énergie (30 à 50 keV), l'os absorbe beaucoup plus que les tissus : fort contraste, mais le patient absorbe plus d'énergie. À haute énergie, le faisceau traverse mieux, au prix d'un contraste plus faible. La radiographie utilise un rayonnement ionisant : on applique le principe ALARA (dose aussi basse que raisonnablement possible).",
  piege: "Sur un cliché, une zone claire est une zone qui a reçu peu de rayons X : l'os « blanc » est l'os qui absorbe ; l'air, qui laisse tout passer, est noir. Les valeurs de μ sont tirées de tables usuelles (eau et os cortical) ; le modèle ignore la diffusion et le rayonnement secondaire et prend la même épaisseur de tissu partout. Cliché simulé : exposition réglée pour que les tissus soient gris foncé, la clarté de l'os traduit le contraste calculé.",
  build: function(k, S){
    var P = S.draw.palette;
    function rcv(desk, phone){
      var cv = k.canvas(0, {ratio: desk});
      Object.defineProperty(cv, "ratio", {get: function(){ var w = cv.cv.parentNode ? cv.cv.parentNode.clientWidth : 600; return w < 460 ? phone : desk; }, configurable: true});
      cv.resize(); return cv;
    }
    var c = rcv(0.78, 1.5);
    var en = k.select("Énergie des rayons X", [["30", "30 keV"], ["40", "40 keV"], ["50", "50 keV"], ["60", "60 keV"], ["80", "80 keV"], ["100", "100 keV"]], "60", function(){ dev = 0; });
    var tis = k.slider("Épaisseur de tissus mous", 5, 25, 1, 15, "cm", function(){ dev = Math.min(dev, 0.6); });
    var os = k.slider("Épaisseur d'os", 0, 4, 0.25, 2, "cm", function(){ dev = Math.min(dev, 0.6); });
    k.button("▶ Prendre la radio", function(){ dev = 0; flash = 1; }, true);
    var ro = k.readouts(["Transmission : tissus seuls", "Transmission : tissus + os", "Contraste os / tissus", "Absorbé par les tissus"]);
    var nt = k.note("", "ok");
    var tab = {"30": [0.3756, 1.331], "40": [0.2683, 0.6655], "50": [0.2269, 0.4242], "60": [0.2059, 0.3148], "80": [0.1837, 0.2229], "100": [0.1707, 0.1855]};
    var RHOB = 1.92;
    function tr(e, tcm, ocm){ var t = tab[e]; return {mu1: t[0] * 1.0, mu2: t[1] * RHOB, a: Math.exp(-t[0] * tcm), b: Math.exp(-t[0] * (tcm - ocm) - t[1] * RHOB * ocm)}; }
    /* main et avant-bras : capsules (segment + rayon), unité = longueur de la main + avant-bras */
    var TIS = [[0, 1.08, 0, 0.5, 0.135], [-0.075, 0.21, 0.08, 0.21, 0.12], [-0.075, 0.37, 0.075, 0.37, 0.13], [0, 0.22, 0, 0.4, 0.15]], BON = [];
    var FG = [[-0.125, -0.13, 0.31], [-0.04, -0.035, 0.345], [0.045, 0.05, 0.32], [0.125, 0.15, 0.25]];
    FG.forEach(function(q){ var dx = Math.sin(q[1]), dy = -Math.cos(q[1]), L = q[2], x = q[0], y = 0.16;
      TIS.push([x, y + 0.03, x + dx * L, y + dy * L, 0.048]);
      BON.push([x * 0.55, 0.385, x, 0.175, 0.017]);
      [[0.03, 0.41], [0.46, 0.72], [0.77, 0.93]].forEach(function(s){ BON.push([x + dx * L * s[0], y + dy * L * s[0], x + dx * L * s[1], y + dy * L * s[1], 0.0145 - s[0] * 0.005]); });
    });
    (function(){ var x = -0.15, y = 0.39, a = -0.8, dx = Math.sin(a), dy = -Math.cos(a), L = 0.32;
      TIS.push([x, y, x + dx * L, y + dy * L, 0.054]);
      [[0.04, 0.36], [0.42, 0.67], [0.72, 0.9]].forEach(function(s, i){ BON.push([x + dx * L * s[0], y + dy * L * s[0], x + dx * L * s[1], y + dy * L * s[1], i ? 0.016 : 0.019]); });
    })();
    BON.push([-0.05, 1.1, -0.056, 0.53, 0.031], [0.058, 1.1, 0.062, 0.54, 0.025], [-0.056, 0.515, -0.056, 0.515, 0.046], [0.062, 0.525, 0.062, 0.525, 0.032]);
    [[-0.078, 0.468], [-0.027, 0.474], [0.024, 0.474], [0.072, 0.466], [-0.074, 0.424], [-0.024, 0.43], [0.028, 0.43], [0.077, 0.423]].forEach(function(p){ BON.push([p[0], p[1], p[0], p[1], 0.023]); });
    function dseg(px, py, s){ var vx = s[2] - s[0], vy = s[3] - s[1], l2 = vx * vx + vy * vy, u = l2 ? Math.max(0, Math.min(1, ((px - s[0]) * vx + (py - s[1]) * vy) / l2)) : 0, dx = px - s[0] - u * vx, dy = py - s[1] - u * vy; return Math.sqrt(dx * dx + dy * dy); }
    function inside(list, x, y){ for (var i = 0; i < list.length; i++) if (dseg(x, y, list[i]) < list[i][4]) return true; return false; }
    function caps(ctx, list, M, col){ ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round";
      list.forEach(function(s){ var a = M(s[0], s[1]), b = M(s[2], s[3]); ctx.lineWidth = 2 * s[4] * M.u; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + 0.01, b[1]); ctx.stroke(); });
      ctx.restore(); }
    var dev = 0, flash = 1, t = 0, phot = [], probe = null, G = {}, seed = 5;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var lp = k.loop(function(dt){
      t += dt; dev = Math.min(1, dev + dt / 1.1); flash = Math.max(0, flash - dt * 2.5);
      if (phot.length < 46 && Math.random() < dt * 60) phot.push({u: Math.random() * 2 - 1, y: 0, hit: -1});
      phot.forEach(function(p){ p.y += dt * 1.25; }); phot = phot.filter(function(p){ return p.y < 1.25; });
      k.redraw();
    });
    lp.play();
    c.pointer(function(tp, p){
      if (!G.rw) return;
      if (p.x > G.rx && p.x < G.rx + G.rw && p.y > G.ry && p.y < G.ry + G.rh) probe = {x: p.x, y: p.y};
      else if (tp === "move" || tp === "down") probe = null;
    });
    /* notation scientifique lisible au canevas (S.sci renvoie du HTML avec <sup>) */
    function sciTxt(x){ var SUP = {"0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "−": "⁻", "-": "⁻"}; return String(S.sci(x)).replace(/<sup>(.*?)<\/sup>/g, function(m, q){ return q.split("").map(function(ch){ return SUP[ch] || ch; }).join(""); }).replace(/<[^>]+>/g, ""); }
    function gray(v){ var g = Math.round(12 + 243 * Math.max(0, Math.min(1, v))); return "rgb(" + g + "," + g + "," + Math.min(255, g + 6) + ")"; }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, ph = W < 460, T = tr(en.value, tis.value, os.value), E = parseFloat(en.value);
      var contrast = 1 - T.b / T.a;
      /* niveaux de gris du cliché (exposition réglée sur les tissus) */
      var gT = 0.2 + 0.25 * Math.min(1, -Math.log(T.a) / Math.LN10 / 3), gB = gT + (1 - gT) * Math.pow(Math.max(0, contrast), 0.7);
      /* --- zones --- */
      var sx0, sx1, sy0, sy1, rx, ry, rw, rh, by0;
      if (ph){ sx0 = 0; sx1 = W; sy0 = 0; sy1 = H * 0.37; rx = W * 0.14; rw = W * 0.72; ry = H * 0.4; rh = H * 0.39; by0 = H * 0.86; }
      else { sx0 = 0; sx1 = W * 0.52; sy0 = 0; sy1 = H * 0.8; rx = W * 0.56; rw = W * 0.41; ry = H * 0.09; rh = H * 0.68; by0 = H * 0.84; }
      G.rx = rx; G.ry = ry; G.rw = rw; G.rh = rh;
      /* salle de radiologie */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#e9eef4"); bg.addColorStop(1, "#d5dde7"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#c3ccd8"; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = "#aab5c3"; ctx.fillRect(0, 8, W, 3);
      /* tube à rayons X suspendu */
      var tx = (sx0 + sx1) / 2, tyTop = sy0 + 11, tH = (sy1 - sy0) * 0.2, tW = Math.min(110, (sx1 - sx0) * 0.42), tY = tyTop + (sy1 - sy0) * 0.1;
      ctx.fillStyle = "#8f9aab"; ctx.fillRect(tx - 5, tyTop, 10, tY - tyTop);
      var gt = ctx.createLinearGradient(0, tY, 0, tY + tH); gt.addColorStop(0, "#f2f4f7"); gt.addColorStop(1, "#a9b3c1");
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; S.draw.rrect(c, tx - tW / 2, tY, tW, tH, tH / 2.4); ctx.fillStyle = gt; ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#7b8798"; ctx.lineWidth = 1; S.draw.rrect(c, tx - tW / 2, tY, tW, tH, tH / 2.4); ctx.stroke();
      ctx.fillStyle = "#f4c542"; ctx.beginPath(); ctx.arc(tx + tW / 2 - tH * 0.32, tY + tH * 0.5, tH * 0.13, 0, 7); ctx.fill(); ctx.strokeStyle = "#13233a"; ctx.stroke();
      S.draw.text(c, "tube à rayons X", tx - tW / 2 + 10, tY + tH * 0.5, {size: 9.5, color: "#2c3a4e", weight: 800, align: "left"});
      var cTop = tY + tH, cW = tW * 0.32; ctx.fillStyle = "#5f6b7a"; ctx.beginPath(); ctx.moveTo(tx - cW / 2, cTop); ctx.lineTo(tx + cW / 2, cTop); ctx.lineTo(tx + cW * 0.32, cTop + tH * 0.45); ctx.lineTo(tx - cW * 0.32, cTop + tH * 0.45); ctx.closePath(); ctx.fill();
      /* table et détecteur */
      var tabY = sy1 - (sy1 - sy0) * 0.2, tabX0 = sx0 + 10, tabX1 = sx1 - 10;
      var gd = ctx.createLinearGradient(0, tabY, 0, tabY + 16); gd.addColorStop(0, "#3a4658"); gd.addColorStop(1, "#1d2735"); ctx.fillStyle = gd; S.draw.rrect(c, tabX0, tabY, tabX1 - tabX0, 16, 4); ctx.fill();
      ctx.fillStyle = "#7b8798"; ctx.fillRect(tabX0 + 20, tabY + 16, 10, sy1 - tabY - 16); ctx.fillRect(tabX1 - 30, tabY + 16, 10, sy1 - tabY - 16);
      S.draw.text(c, "détecteur (plaque sous la main)", (tabX0 + tabX1) / 2, tabY + 28, {size: 9.5, color: "#4b5a70", weight: 800});
      /* faisceau */
      var bTop = cTop + tH * 0.45, bHalf = (tabX1 - tabX0) * 0.36;
      var gb = ctx.createLinearGradient(0, bTop, 0, tabY); gb.addColorStop(0, "rgba(244,197,66," + (0.38 + 0.4 * flash) + ")"); gb.addColorStop(1, "rgba(244,197,66," + (0.1 + 0.3 * flash) + ")");
      ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(tx - cW * 0.3, bTop); ctx.lineTo(tx + cW * 0.3, bTop); ctx.lineTo(tx + bHalf, tabY); ctx.lineTo(tx - bHalf, tabY); ctx.closePath(); ctx.fill();
      /* main posée sur le détecteur (vue d'en haut, en perspective) : doigts vers la droite */
      var hu = Math.min((tabX1 - tabX0) / 1.3, (sy1 - sy0) * 1.2), hcx = tx - hu * 0.2, hcy = tabY - 2;
      var Ms = function(x, y){ return [hcx - (y - 0.45) * hu, hcy + x * hu * 0.5]; }; Ms.u = hu * 0.44;
      var Msh = function(x, y){ return [hcx - (y - 0.45) * hu + 3, hcy + x * hu * 0.5 + 5]; }; Msh.u = hu * 0.44;
      ctx.save(); ctx.globalAlpha = 0.22; caps(ctx, TIS, Msh, "#13233a"); ctx.restore();
      Ms.u = hu * 0.44; caps(ctx, TIS, Ms, "#c98f6b"); Ms.u = hu * 0.37; caps(ctx, TIS, Ms, "#f2c7a5");
      /* photons : la plupart sont absorbés dans la main */
      phot.forEach(function(p){
        var y = bTop + p.y * (tabY - bTop), x = tx + p.u * (cW * 0.3 + (bHalf - cW * 0.3) * p.y);
        if (y > tabY - 10){
          if (p.hit < 0){ var onHand = Math.abs(x - hcx) < hu * 0.75; p.hit = onHand && Math.random() > T.a ? 1 : 0; }
          if (p.hit === 1){ S.draw.glow(c, x, tabY - 8, 7, "#ffffff", 0.6); return; }
        }
        if (y > tabY) return;
        ctx.fillStyle = "rgba(196,120,10,.85)"; ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill();
      });
      if (flash > 0) S.draw.glow(c, tx, cTop, 60, "#fff6c8", 0.8 * flash);
      /* négatoscope et cliché */
      var fr = 8; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
      ctx.fillStyle = "#e6eaf0"; S.draw.rrect(c, rx - fr, ry - fr, rw + 2 * fr, rh + 2 * fr + 14, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#b8c2cf"; 
      ctx.fillStyle = gray(0); ctx.fillRect(rx, ry, rw, rh);
      var U = Math.min(rw / 0.72, rh / 1.36), ox = rx + rw / 2 + 0.02 * U, oy = ry + 0.27 * U;
      var Mr = function(x, y){ return [ox + x * U, oy + y * U]; }; Mr.u = U;
      ctx.save(); ctx.beginPath(); ctx.rect(rx, ry, rw, rh); ctx.clip();
      ctx.globalAlpha = dev; caps(ctx, TIS, Mr, gray(gT));
      if (os.value > 0){ ctx.shadowColor = gray(gB); ctx.shadowBlur = 4; caps(ctx, BON, Mr, gray(gB)); ctx.shadowBlur = 0; }
      ctx.globalAlpha = 1;
      /* grain du film */
      seed = 5; ctx.fillStyle = "rgba(255,255,255,.05)"; for (var q = 0; q < 140; q++) ctx.fillRect(rx + rnd() * rw, ry + rnd() * rh, 1.5, 1.5);
      ctx.restore();
      S.draw.text(c, "R", rx + 10, ry + 12, {size: 12, color: "rgba(255,255,255,.7)", weight: 800});
      S.draw.text(c, E + " keV", rx + rw - 8, ry + 12, {size: 10.5, color: "rgba(255,255,255,.75)", align: "right", weight: 700, mono: true});
      S.draw.text(c, "blanc = rayons X absorbés · noir = air", rx + rw / 2, ry + rh + 11, {size: rw < 230 ? 9 : 10, color: "#3d4a5c", weight: 700});
      /* sonde sur le cliché */
      if (probe){
        var lxp = (probe.x - ox) / U, lyp = (probe.y - oy) / U, isB = os.value > 0 && inside(BON, lxp, lyp), isT = inside(TIS, lxp, lyp);
        var lab = isB ? "os + tissus : " + sciTxt(T.b * 100) + " %" : isT ? "tissus seuls : " + sciTxt(T.a * 100) + " %" : "air : 100 %";
        ctx.strokeStyle = "#f4c542"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(probe.x, probe.y, 9, 0, 7); ctx.moveTo(probe.x - 14, probe.y); ctx.lineTo(probe.x - 5, probe.y); ctx.moveTo(probe.x + 5, probe.y); ctx.lineTo(probe.x + 14, probe.y); ctx.stroke();
        S.draw.label(c, "transmis — " + lab, Math.max(rx + 70, Math.min(rx + rw - 70, probe.x)), probe.y > ry + 30 ? probe.y - 22 : probe.y + 22, {size: 10.5, color: isB ? "#7a5a00" : P.ink, fill: "rgba(255,248,220,.95)"});
      } else S.draw.text(c, "promène la souris sur le cliché", rx + 8, ry + rh - 14, {size: 9.5, color: "rgba(255,255,255,.6)", weight: 600, align: "left"});
      /* barres de transmission */
      var bx = 16, bw = W - 32, bh = ph ? 9 : 11, g1 = by0 + (ph ? 6 : 10), g2 = g1 + (ph ? 26 : 30);
      ctx.fillStyle = "rgba(255,255,255,.7)"; S.draw.rrect(c, 8, by0 - 6, W - 16, H - by0, 8); ctx.fill();
      [[T.a, P.acc, "tissus seuls : " + sciTxt(T.a * 100) + " %", g1], [T.b, P.red, "tissus + os : " + sciTxt(T.b * 100) + " %", g2]].forEach(function(r){
        ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, bx, r[3] + 8, bw, bh, bh / 2); ctx.fill();
        ctx.fillStyle = r[1]; S.draw.rrect(c, bx, r[3] + 8, Math.max(bh, bw * r[0]), bh, bh / 2); ctx.fill();
        S.draw.text(c, r[2], bx, r[3], {size: 11.5, align: "left", color: P.ink});
      });
      S.draw.text(c, "part des rayons X transmise", W - 16, g1, {size: 10.5, align: "right", color: P.grey, weight: 600});
      ro.set(0, S.sci(T.a * 100) + " %"); ro.set(1, S.sci(T.b * 100) + " %"); ro.set(2, S.fmt(contrast * 100, 0) + " %"); ro.set(3, S.fmt((1 - T.a) * 100, 1) + " %");
      nt.set(os.value === 0 ? "Sans os, les deux plages sont identiques : pas de contraste." : (en.value === "30" || en.value === "40") ? "Basse énergie : l'os absorbe beaucoup plus que les tissus (fort contraste), mais les tissus absorbent aussi plus : dose plus élevée pour le patient." : en.value === "100" ? "Haute énergie : le faisceau traverse presque aussi bien l'os que les tissus : contraste faible." : "Énergie intermédiaire : compromis courant en radiographie.", "ok");
    });
  }
});

SFA.sim({
  id: "p6-c10-doses", ch: "c10", tag: "Niche · Doses",
  titre: "Ma dose annuelle : examens, vols et rayonnement naturel",
  resume: "Une année au dosimètre : le rayonnement naturel s'accumule chaque jour, un vol ou un examen médical ajoute sa dose d'un coup. Compare en mSv.",
  but: "Regarde la courbe de l'année se tracer : la dose due au rayonnement naturel (rayons cosmiques, radon venu du sol…) monte jour après jour, et chaque examen ou vol ajoute sa dose d'un coup (une marche). Compose ton année avec les curseurs (nombre d'examens et de vols), puis compare le total à la dose naturelle moyenne et aux limites réglementaires. Glisse sur le graphique pour revenir à une date.",
  aRetenir: "La dose efficace se mesure en sievert (Sv), souvent en mSv. Le rayonnement naturel (radon, sol, rayons cosmiques, alimentation) représente en moyenne mondiale ≈ 2,4 mSv par an. Un examen médical a un bénéfice diagnostique : on l'utilise quand il est justifié et avec la plus faible dose raisonnable. Une radio dentaire ou un vol sont de l'ordre de quelques µSv à quelques dizaines de µSv ; un scanner de plusieurs mSv. Limites annuelles (hors médical et naturel) : 1 mSv pour le public, 20 mSv pour les travailleurs exposés.",
  piege: "Toutes les radiations ne se valent pas : on compare des doses efficaces, pas le nombre d'examens. Un scanner n'est pas « 350 radios » à proportion fixe pour tous. Et les limites réglementaires ne s'appliquent pas aux doses médicales (décidées au cas par cas par le médecin). Valeurs : ordres de grandeur moyens, qui varient selon l'appareil, le patient et le protocole (UNSCEAR, rapport 2008, pour la moyenne mondiale de 2,4 mSv/an ; en France, l'IRSN estime l'exposition moyenne totale à environ 4,5 mSv/an, radon et examens médicaux compris, rapport 2021 ; limites : directive Euratom 2013/59).",
  build: function(k, S){
    var D = LABC, c = k.canvas(480, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(600, Math.round(w * 1.36)) : Math.round(w * 0.84); });
    var items = [
      {id: "den", n: "Radios dentaires", short: "radio dentaire", d: 0.005, max: 10, col: "#0e7490"},
      {id: "tho", n: "Radios du thorax", short: "radio du thorax", d: 0.02, max: 10, col: "#1e3f8f"},
      {id: "mam", n: "Mammographies", short: "mammographie", d: 0.4, max: 2, col: "#6236c4"},
      {id: "sca", n: "Scanners du thorax", short: "scanner du thorax", d: 7, max: 3, col: "#b42318"},
      {id: "vol", n: "Vols Paris–New York (aller)", short: "vol Paris–New York", d: 0.04, max: 20, col: "#B45309"}
    ];
    function stop(){ demo.stop(); }
    var sl = {}; items.forEach(function(it){ sl[it.id] = k.slider(it.n + " (" + S.fmt(it.d, 3) + " mSv chacun)", 0, it.max, 1, it.id === "tho" ? 1 : it.id === "vol" ? 2 : 0, "", stop); });
    var nat = k.toggle("Ajouter le rayonnement naturel moyen (2,4 mSv/an)", true, stop);
    var demo = D.demo(k, function(){ st.year = 0; st.y = 0; st.hold = 0; sl.sca.set(1); });
    sl.sca.set(1);   /* démonstration : un scanner la première année, pour voir une vraie marche ; aucun l'année suivante */
    var ro = k.readouts(["Dose ajoutée par ces actes", "Total de l'année", "Équivalent en jours de rayonnement naturel", "Comparé à la dose naturelle annuelle (2,4 mSv)"]);
    var nt = k.note("", "ok");
    var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], INI = ["j", "f", "m", "a", "m", "j", "j", "a", "s", "o", "n", "d"], ABR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
    var COLN = "#8d97a5", COLM = "#c8372d", COLV = "#d98a1a";
    var st = {T:0, y:0, pause:0, pdur:1, hold:0, year:0, scrub:0, drag:false, blink:0}, G = null;
    /* calendrier : les actes répartis régulièrement dans l'année, types mélangés */
    function schedule(){ var L = []; items.forEach(function(it){ for (var i = 0; i < sl[it.id].value; i++) L.push({it:it, i:i}); });
      L.sort(function(a, b){ return (a.i + 0.5) / sl[a.it.id].value - (b.i + 0.5) / sl[b.it.id].value || a.it.d - b.it.d; });
      return L.map(function(e, j){ return {it:e.it, t:(j + 0.5) / L.length, key:e.it.id + e.i}; }); }
    c.pointer(function(type, p){
      if (!G) return;
      var on = p.x >= G.L - 10 && p.x <= G.R + 10 && p.y >= G.T - 10 && p.y <= G.B + 24;
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ st.drag = true; demo.stop(); }
      if ((type === "down" || type === "drag") && st.drag){ st.y = D.clamp((p.x - G.L) / (G.R - G.L), 0, 0.999); st.scrub = 3; st.pause = 0; st.hold = 0; render(); }
      if (type === "up") st.drag = false;
    });
    function dTxt(d){ return d < 0.1 ? "+" + Math.round(d * 1000) + " µSv" : "+" + d.toFixed(2).replace(".", ",") + " mSv"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i, sch = schedule(), base = nat.value ? 2.4 : 0;
      var add = 0; items.forEach(function(it){ add += sl[it.id].value * it.d; });
      var tot = add + base, y = st.hold > 0 ? 1 : st.y, cur = null;
      /* couches cumulées à la date t : naturel, médical, vols */
      function layers(t){ var m = 0, v = 0; sch.forEach(function(e){ if (e.t <= t + 1e-9){ if (e.it.id === "vol") v += e.it.d; else m += e.it.d; } }); return [base * t, m, v]; }
      var Ly = layers(y), cum = Ly[0] + Ly[1] + Ly[2];
      if (st.last && st.T - st.last.T < 2.4 && st.last.e.t <= y + 1e-9 && st.hold <= 0) cur = st.last.e;
      c.clear(); D.paper(ctx, W, H);
      /* carte du haut : le dosimètre */
      var ch = mob ? 76 : 60, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], dd = Math.min(364, Math.floor(y * 365)), mo = 0; while (dd >= ML[mo]){ dd -= ML[mo]; mo++; }
      var l1 = st.hold > 0 ? "bilan de l'année" : "dose cumulée au " + (dd === 0 ? "1er" : dd + 1) + " " + MOIS[mo], l2 = "total de l'année : " + tot.toFixed(2).replace(".", ",") + " mSv";
      if (mob){ D.card(ctx, 10, 10, W - 20, ch); D.T(ctx, cum.toFixed(2).replace(".", ",") + " mSv", 26, 10 + 22, {s:22, w:800, a:"left"}); D.T(ctx, l1, 26, 10 + 46, {s:12, w:600, a:"left", c:D.MUT}); D.T(ctx, l2, 26, 10 + 62, {s:12, w:600, a:"left", c:D.MUT}); }
      else { D.head(ctx, 10, 10, W - 20, ch, cum.toFixed(2).replace(".", ",") + " mSv", l1 + " · " + l2, {bs:24}); D.T(ctx, cur ? cur.it.short + " : " + dTxt(cur.it.d) : "dosimètre", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:cur ? (cur.it.id === "vol" ? COLV : COLM) : D.MUT}); }
      /* graphique */
      var L = 46, R = W - 18, T = 10 + ch + 34, B = H - (mob ? 92 : 64);
      G = {L:L, R:R, T:T, B:B};
      var ym = Math.max(3, Math.ceil(tot)), stp = ym <= 4 ? 0.5 : ym <= 10 ? 1 : ym <= 20 ? 2 : 5;
      function X(t){ return L + t * (R - L); } function Y(v){ return B - v / ym * (B - T); }
      ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1; ctx.beginPath();
      for (var v = stp; v <= ym + 1e-9; v += stp){ ctx.moveTo(L, Math.round(Y(v)) + 0.5); ctx.lineTo(R, Math.round(Y(v)) + 0.5); }
      for (i = 1; i < 12; i++){ ctx.moveTo(Math.round(X(i / 12)) + 0.5, T); ctx.lineTo(Math.round(X(i / 12)) + 0.5, B); } ctx.stroke();
      for (v = 0; v <= ym + 1e-9; v += stp) D.T(ctx, S.fmt(v, 1), L - 7, Y(v), {s:11, w:700, c:D.MUT, a:"right"});
      D.T(ctx, "dose cumulée (mSv)", L - 36, T - 18, {s:12, w:800, c:D.MUT, a:"left"});
      D.T(ctx, "● acte passé · ○ à venir", R, T - 18, {s:11, w:700, c:D.MUT, a:"right"});
      for (i = 0; i < 12; i++) D.T(ctx, mob ? INI[i] : ABR[i], X((i + 0.5) / 12), B + 11, {s:11, w:700, c:i === mo ? D.INK : D.MUT});
      /* repère : rayonnement naturel seul sur l'année */
      if (base > 0){ D.line(ctx, [[X(0), Y(0)], [X(1), Y(base)]], "rgba(95,107,122,.75)", 1.5, [5, 4]); D.T(ctx, "naturel seul : 2,4 mSv/an", X(1) - 4, Y(base) - 11, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"}); }
      /* aires empilées tracées jusqu'à la date : naturel, médical, vols */
      var ts = [0]; sch.forEach(function(e){ if (e.t <= y) ts.push(e.t); }); ts.push(y);
      function poly(lo, hi, col){ ctx.fillStyle = col; ctx.beginPath(); var j, q;
        for (j = 0; j < ts.length; j++){ q = ts[j]; var pre = layers(q - 1e-7), post = layers(q); if (j) ctx.lineTo(X(q), Y(hi(pre))); else ctx.moveTo(X(q), Y(hi(pre))); ctx.lineTo(X(q), Y(hi(post))); }
        for (j = ts.length - 1; j >= 0; j--){ q = ts[j]; var pre2 = layers(q - 1e-7), post2 = layers(q); ctx.lineTo(X(q), Y(lo(post2))); ctx.lineTo(X(q), Y(lo(pre2))); }
        ctx.closePath(); ctx.fill(); }
      poly(function(){ return 0; }, function(l){ return l[0]; }, D.rgba(COLN, 0.35));
      poly(function(l){ return l[0]; }, function(l){ return l[0] + l[1]; }, D.rgba(COLM, 0.45));
      poly(function(l){ return l[0] + l[1]; }, function(l){ return l[0] + l[1] + l[2]; }, D.rgba(COLV, 0.55));
      var line = []; ts.forEach(function(q){ var pre = layers(q - 1e-7), post = layers(q); line.push([X(q), Y(pre[0] + pre[1] + pre[2])]); line.push([X(q), Y(post[0] + post[1] + post[2])]); });
      D.line(ctx, line, D.INK, 2.6);
      /* marches à venir : petits repères sur l'axe */
      sch.forEach(function(e){ var ex = X(e.t), past = e.t <= y, tc = e.it.id === "vol" ? COLV : COLM; ctx.fillStyle = past ? tc : "#ffffff"; ctx.strokeStyle = tc; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, B - 6, e.it.id === "sca" ? 5 : 3.6, 0, 6.2832); ctx.fill(); ctx.stroke(); });
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, B + 0.5); ctx.lineTo(R, B + 0.5); ctx.moveTo(L - 0.5, T - 6); ctx.lineTo(L - 0.5, B); ctx.stroke();
      /* curseur de date */
      var cx = X(y), cy = Y(cum);
      ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(cx, T - 4); ctx.lineTo(cx, B); ctx.stroke(); ctx.setLineDash([]);
      if (st.blink > 0.02) D.glow(ctx, cx, cy, 14 + 20 * st.blink, cur ? cur.it.col : D.INK, 0.6 * st.blink);
      D.ball(ctx, cx, cy, 5.5, D.INK);
      if (cur){ var lab = cur.it.short + " : " + dTxt(cur.it.d), lw = D.tagW(ctx, lab, {s:12}); var ex2 = X(cur.t), ey2 = Y(layers(cur.t)[0] + layers(cur.t)[1] + layers(cur.t)[2]), fa = Math.min(1, (2.4 - (st.T - st.last.T)) / 0.5); ctx.save(); ctx.globalAlpha = fa; D.tag(ctx, lab, D.clamp(ex2, L + lw / 2, R - lw / 2), Math.max(T + 10, ey2 - 24), {s:12, c:"#ffffff", bg:cur.it.id === "vol" ? COLV : COLM, stroke:"rgba(0,0,0,0)"}); ctx.restore(); }
      if (!demo.on && st.scrub <= 0 && st.y < 0.02) D.tag(ctx, "glisse sur le graphique pour changer de date", (L + R) / 2, T + 10, {s:12, c:D.MUT});
      /* légende : les trois parts à la date affichée */
      var lgY = B + 34, parts = [["naturel", Ly[0], COLN, 0], ["examens", Ly[1], COLM, 1], ["vols", Ly[2], COLV, 1]];
      function sw(x, y, p){ ctx.fillStyle = D.rgba(p[2], 0.75); D.rr(ctx, x, y - 5, 10, 10, 2); ctx.fill(); if (p[3]){ ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(x + 17, y, 3.8, 0, 6.2832); ctx.fill(); return 26; } return 15; }
      if (mob){ parts.forEach(function(p, j){ var lx = 14 + j * (W - 28) / 3, o = sw(lx, lgY, p); D.T(ctx, p[0], lx + o, lgY, {s:11, w:700, c:D.MUT, a:"left"}); D.T(ctx, p[1].toFixed(p[1] < 0.1 && p[1] > 0 ? 3 : 2).replace(".", ",") + " mSv", lx, lgY + 17, {s:12, w:800, a:"left"}); }); }
      else { var lx2 = L; parts.forEach(function(p){ var o = sw(lx2, lgY, p), t = p[0] + " " + p[1].toFixed(p[1] < 0.1 && p[1] > 0 ? 3 : 2).replace(".", ",") + " mSv"; lx2 += o + 14 + D.T(ctx, t, lx2 + o, lgY, {s:12, w:700, a:"left"}); }); }
      ro.set(0, S.fmt(add, 3) + " mSv"); ro.set(1, S.fmt(tot, 2) + " mSv"); ro.set(2, S.fmt(add / (2.4 / 365), 0) + " jours"); ro.set(3, S.fmt(add / 2.4 * 100, 0) + " %");
      nt.set(add === 0 ? "Choisis des examens ou des vols." : "Total de l'année : " + S.fmt(tot, 2) + " mSv. Les actes choisis ajoutent " + S.fmt(add, 3) + " mSv, soit l'équivalent d'environ " + S.fmt(add / (2.4 / 365), 0) + " jours de rayonnement naturel (" + S.fmt(add / 2.4 * 100, 0) + " % de la dose naturelle annuelle moyenne). Les limites réglementaires (1 mSv par an pour le public, 20 mSv pour les travailleurs exposés) ne s'appliquent ni aux doses médicales ni au rayonnement naturel : un examen est décidé au cas par cas, quand son bénéfice dépasse le risque.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.blink = Math.max(0, st.blink - dt * 1.6);
      if (st.scrub > 0){ if (!st.drag) st.scrub -= dt; }
      else if (st.hold > 0){ st.hold -= dt; if (st.hold <= 0){ st.y = 0; st.year++; if (demo.on) sl.sca.set(st.year % 2 ? 0 : 1); } }
      else if (st.pause > 0){ st.pause -= dt; }
      else {
        var sch = schedule(), y0 = st.y, y1 = y0 + dt / 16;
        var hit = sch.filter(function(e){ return e.t > y0 && e.t <= y1; })[0];
        if (hit){ st.y = hit.t; st.blink = 1; st.last = {e:hit, T:st.T}; st.pdur = Math.min(2.2, 14 / Math.max(1, sch.length)); st.pause = st.pdur; }
        else if (y1 >= 1){ st.y = 0.999; st.hold = 3; }
        else st.y = y1;
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p6-c10-effet-serre", ch: "c10", tag: "Climat",
  titre: "L'effet de serre : un modèle à une couche",
  resume: "Le schéma des flux d'énergie : la lumière du Soleil chauffe le sol, le sol rayonne de l'infrarouge que l'atmosphère renvoie en partie. Sans atmosphère −18 °C, avec elle environ +14 °C.",
  but: "Le Soleil apporte 340 W/m² en moyenne ; une partie est réfléchie (albédo). La surface émet de l'infrarouge (rouge), que l'atmosphère absorbe en partie (opacité ε) et réémet vers le haut (orange) et vers le bas (violet). La largeur de chaque flèche est proportionnelle au flux. Règle ε (ou glisse verticalement sur l'atmosphère) et l'albédo, et lis les flux et la température de surface. En bas, une estimation du réchauffement pour une concentration de CO₂ donnée.",
  aRetenir: "À l'équilibre, ce que la Terre reçoit (S/4)·(1 − albédo) ≈ 238 W/m² est égal à ce qu'elle renvoie dans l'espace. Une atmosphère qui absorbe l'infrarouge renvoie une partie de l'énergie vers le sol : la surface doit alors être plus chaude pour évacuer la même puissance. Sans atmosphère : ≈ −18 °C ; avec l'effet de serre naturel : environ +14 °C dans ce modèle. Augmenter les gaz à effet de serre (CO₂, CH₄…) renforce l'effet de serre et réchauffe le climat.",
  piege: "L'effet de serre n'est pas un « problème » en soi : sans lui, la Terre serait gelée. C'est son renforcement par l'activité humaine qui modifie le climat. Il ne faut pas le confondre avec le trou de la couche d'ozone (UV), phénomène distinct. Modèle simplifié (une seule couche, pas de convection, pas de nuages ni d'océans) : à utiliser pour comprendre, pas pour prévoir. Les grains de lumière dessinés illustrent les flux ; leur nombre n'est qu'à peu près proportionnel aux valeurs.",
  build: function(k, S){
    var D = LABC, c = k.canvas(480, {studio:true}), SIG = 5.670e-8, S0 = 1361;
    S.studioDark(c, {"#b9a37a":"#4d4130", "#9c8560":"#3a3125", "#7f9a5a":"#5e7a45"});   /* studio : sol en terre sombre */
    D.adapt(c, function(w){ return w < 460 ? Math.min(600, Math.round(w * 1.36)) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    var preset = k.select("Atmosphère", [["", "— régler soi-même —"], ["0", "Aucune atmosphère (ε = 0)"], ["0.77", "Terre actuelle (ε ≈ 0,77)"], ["1", "Atmosphère totalement opaque à l'IR (ε = 1)"]], "", function(v){ demo.stop(); if (v !== "") eps.set(parseFloat(v)); });
    var eps = k.slider("Opacité infrarouge de l'atmosphère ε", 0, 1, 0.01, 0.77, "", stop);
    var alb = k.slider("Albédo (part réfléchie)", 0.1, 0.5, 0.01, 0.3, "", stop);
    var co2 = k.slider("Concentration en CO₂ (pour l'estimation)", 280, 1120, 10, 420, "ppm", stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Température de surface", "Température sans atmosphère", "Effet de serre (écart)", "Émission de la surface σT⁴", "Température de la couche"]);
    var nt = k.note("", "ok");
    var st = {T:0, dt:0, drag:null, touched:false}, G = null, SEQ = [[0, 0.77], [6, 0], [11, 0.77], [16, 1], [21, 0.77], [26, 0.77]];
    function model(){ var e = eps.value, a = alb.value, inc = S0 / 4, refl = a * inc, abs = inc - refl, surf = abs / (1 - e / 2), Ts = Math.pow(surf / SIG, 0.25), Te = Math.pow(abs / SIG, 0.25), Ta = Ts / Math.pow(2, 0.25);
      return {e:e, a:a, inc:inc, refl:refl, abs:abs, surf:surf, Ts:Ts, Te:Te, Ta:Ta, olr:(1 - e / 2) * surf, down:e * surf / 2, up:e * surf / 2, gone:(1 - e) * surf}; }
    c.pointer(function(type, p){
      if (!G) return;
      var onA = p.y > G.a0 - 12 && p.y < G.a1 + 12 && p.x < G.xT - 20;
      if (type === "move"){ c.cv.style.cursor = onA ? "ns-resize" : "default"; return; }
      if (type === "down" && onA){ st.drag = {y:p.y, e:eps.value}; st.touched = true; demo.stop(); preset.set(""); }
      if (type === "drag" && st.drag){ eps.set(Math.round(D.clamp(st.drag.e + (st.drag.y - p.y) / 160, 0, 1) * 100) / 100); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* flèche large (bande) de A vers B, largeur w, avec pointe */
    function band(ctx, A, B, w, col, al){ if (w < 0.6) return; var L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = -uy, ny = ux, hw = w / 2, hl = Math.min(L * 0.4, Math.max(10, w * 0.55)), hb = hw + Math.max(5, w * 0.25);
      var Bx = B[0] - ux * hl, By = B[1] - uy * hl;
      ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.fillStyle = col; ctx.beginPath();
      ctx.moveTo(A[0] + nx * hw, A[1] + ny * hw); ctx.lineTo(Bx + nx * hw, By + ny * hw); ctx.lineTo(Bx + nx * hb, By + ny * hb); ctx.lineTo(B[0], B[1]); ctx.lineTo(Bx - nx * hb, By - ny * hb); ctx.lineTo(Bx - nx * hw, By - ny * hw); ctx.lineTo(A[0] - nx * hw, A[1] - ny * hw); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* petites ondes régulières le long de l'axe d'une flèche, de la couleur de la flèche (plus foncée) : n ∝ flux */
    function grains(ctx, A, B, flux, col, wavy, sp){ var n = Math.round(flux / 60); if (n < 1) return; var L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
      ctx.save(); ctx.strokeStyle = D.shade(col, -0.28); ctx.lineWidth = 1.8; ctx.lineCap = "round";
      for (var j = 0; j < n; j++){ var f = (st.T * (sp || 0.3) + j / n) % 1, x = A[0] + ux * L * (0.06 + f * 0.8), y = A[1] + uy * L * (0.06 + f * 0.8);
        ctx.beginPath(); for (var q = 0; q <= 12; q++){ var t = q / 12, s2 = wavy ? Math.sin(t * Math.PI * 4) * 2.4 : 0, xx = x - ux * 18 * t - uy * s2, yy = y - uy * 18 * t + ux * s2; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); }
      ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, M = model(), tC = M.Ts - 273.15, i;
      c.clear(); D.paper(ctx, W, H);
      var ch = mob ? 74 : 60, strip = 10 + ch + 8, top = strip + 22, yG = H - (mob ? 34 : 34), a1 = top + (yG - top) * 0.52, th = 36, a0 = a1 - th, kk = (mob ? 40 : 50) / 480;
      var xT = W - (mob ? 30 : 40);
      G = {a0:a0, a1:a1, xT:xT};
      /* espace, atmosphère, sol */
      ctx.fillStyle = D.lin(ctx, 0, top, 0, a0, [[0, "#eef2f8"], [1, "#f7f9fc"]]); ctx.fillRect(0, top, W, a0 - top);
      ctx.fillStyle = D.rgba("#5b8fd6", 0.08 + 0.32 * M.e); ctx.fillRect(0, a0, W, th);
      ctx.strokeStyle = D.rgba("#3a6db5", 0.35 + 0.4 * M.e); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, a0 + 0.5); ctx.lineTo(W, a0 + 0.5); ctx.moveTo(0, a1 + 0.5); ctx.lineTo(W, a1 + 0.5); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, yG, 0, H, [[0, "#b9a37a"], [1, "#9c8560"]]); ctx.fillRect(0, yG, W, H - yG);
      ctx.fillStyle = "#7f9a5a"; ctx.fillRect(0, yG, W, 3);
      D.T(ctx, "espace", W - 12, a0 - 12, {s:11, w:800, c:D.MUT, a:"right", halo:"#ffffff"});
      if (D.dk(ctx)) D.raw(ctx, function(){ D.T(ctx, "sol", 12, yG + (H - yG) / 2 + 1, {s:12, w:800, c:"#e9dfcb", a:"left"}); });
      else D.T(ctx, "sol", 12, yG + (H - yG) / 2 + 1, {s:12, w:800, c:"#ffffff", a:"left"});
      /* flux, largeur ∝ W/m² */
      var sun = [mob ? 28 : 36, top + 24], pin = [W * 0.24, yG], xB = W * 0.5, xC = W * 0.64, xD = W * 0.77;
      var rTop = [W * 0.34, top + 4], rBot = [W * 0.255 + 4, yG - 6];
      band(ctx, [sun[0] + 10, sun[1] + 12], pin, M.inc * kk, "#f2c230", 0.85);
      band(ctx, rBot, rTop, M.refl * kk, "#f6dc80", 0.95);
      ctx.fillStyle = D.rgba("#e0533c", 0.88); ctx.fillRect(xB - M.surf * kk / 2, a1, M.surf * kk, yG - a1);   /* l'IR du sol monte jusqu'à la couche */
      if (M.gone > 1) band(ctx, [xB, a1], [xB, top + 4], M.gone * kk, "#e0533c", 0.88);   /* la part non absorbée continue, sans coupure */
      if (M.up > 1) band(ctx, [xC, a0], [xC, top + 4], M.up * kk, "#f08a52", 0.9);
      if (M.down > 1) band(ctx, [xD, a1], [xD, yG - 1], M.down * kk, "#9a5cc8", 0.85);
      grains(ctx, [sun[0] + 10, sun[1] + 12], pin, M.inc, "#f2c230", false, 0.3);
      grains(ctx, rBot, rTop, M.refl, "#f6dc80", false, 0.3);
      grains(ctx, [xB, yG], [xB, a1], M.surf, "#e0533c", true, 0.4);
      if (M.gone > 1) grains(ctx, [xB, a1], [xB, top], M.gone, "#e0533c", true, 0.4);
      if (M.up > 1) grains(ctx, [xC, a0], [xC, top], M.up, "#f08a52", true, 0.4);
      if (M.down > 1) grains(ctx, [xD, a1], [xD, yG], M.down, "#9a5cc8", true, 0.4);
      D.T(ctx, "atmosphère · ε = " + S.fmt(M.e, 2), 12, a0 + th / 2, {s:12, w:800, c:"#24477a", a:"left", halo:"rgba(255,255,255,.95)", hw:4});
      /* Soleil */
      ctx.fillStyle = "#f5b82e"; ctx.beginPath(); ctx.arc(sun[0], sun[1], 14, 0, 6.2832); ctx.fill();
      /* étiquettes (W/m²) posées sur leur flèche */
      function on(A, B, f){ return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; }
      var LB = [], ps = on([sun[0] + 10, sun[1] + 12], pin, mob ? 0.2 : 0.16), pr = on(rBot, rTop, mob ? 0.86 : 0.84);
      LB.push([ps[0], ps[1], "Soleil " + S.fmt(M.inc, 0), "#7a5200"]);
      LB.push([pr[0], pr[1], "réfléchi " + S.fmt(M.refl, 0), "#7a5a00"]);
      LB.push([xB, yG - 16, "IR du sol " + S.fmt(M.surf, 0), "#a02a18"]);
      if (M.gone > 1) LB.push([xB, top + (mob ? 84 : 34), "traverse " + S.fmt(M.gone, 0), "#a02a18"]);
      if (M.up > 1) LB.push([xC, a0 - 18, "réémis " + S.fmt(M.up, 0), "#a8451a"]);
      if (M.down > 1) LB.push([xD, yG - (mob ? 46 : 42), "retour " + S.fmt(M.down, 0), "#5b2d86"]);
      LB.forEach(function(L){ var w = D.tagW(ctx, L[2]); D.tag(ctx, L[2], D.clamp(L[0], w / 2 + 4, W - w / 2 - 4), L[1], {c:L[3]}); });
      /* bilan en haut à droite */
      D.T(ctx, "bilan : vers l'espace " + S.fmt(M.olr, 0) + " W/m² = absorbé " + S.fmt(M.abs, 0) + " W/m²", W / 2, strip + 10, {s:mob ? 11 : 12, w:800, c:D.MUT});
      /* thermomètre posé sur le sol */
      var tb = yG - 2, tt = Math.max(top + 30, a1 + 14), tw = 7, tmin = -40, tmax = 60;
      if (mob) tt = a1 + 22;
      D.shadow(ctx, xT + 3, tb + 4, 12, 3, 0.3);
      ctx.fillStyle = "#ffffff"; D.rr(ctx, xT - tw, tt, tw * 2, tb - tt, tw); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      var lvl = tb - 12 - (D.clamp(tC, tmin, tmax) - tmin) / (tmax - tmin) * (tb - tt - 22);
      ctx.fillStyle = "#d8402c"; D.rr(ctx, xT - 3, lvl, 6, tb - 6 - lvl, 3); ctx.fill(); D.ball(ctx, xT, tb - 8, 8, "#d8402c");
      [-40, 0, 40].forEach(function(v){ var yv = tb - 12 - (v - tmin) / (tmax - tmin) * (tb - tt - 22); ctx.strokeStyle = D.MUT; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xT - tw - 5, yv); ctx.lineTo(xT - tw, yv); ctx.stroke(); D.T(ctx, String(v).replace("-", "−"), xT - tw - 8, yv, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"}); });
      D.T(ctx, "°C", xT, tt - 10, {s:11, w:800, c:D.MUT});
      /* carte : la température et l'effet de serre en grand */
      var dT = M.Ts - M.Te;
      D.card(ctx, 10, 10, W - 20, ch);
      D.T(ctx, "surface : " + S.fmt(tC, 1) + " °C", 26, 10 + (mob ? 24 : 23), {s:mob ? 21 : 24, w:800, a:"left", c:tC > 25 ? "#b42318" : tC < 0 ? D.BLUE : D.INK});
      var sTxt = "effet de serre : +" + S.fmt(dT, 0) + " °C", s2 = "sans atmosphère : " + S.fmt(M.Te - 273.15, 1) + " °C";
      if (mob){ D.T(ctx, sTxt, 26, 10 + 46, {s:13, w:800, a:"left", c:"#9a4a08"}); D.T(ctx, s2, 26, 10 + 63, {s:12, w:600, a:"left", c:D.MUT}); }
      else { D.T(ctx, sTxt + " · " + s2, 26, 10 + 45, {s:13, w:600, a:"left", c:D.MUT}); D.T(ctx, "+" + S.fmt(dT, 0) + " °C", W - 26, 10 + ch / 2, {s:20, w:800, a:"right", c:"#9a4a08"}); }
      if (!demo.on && !st.touched) D.tag(ctx, "glisse verticalement sur l'atmosphère", W * 0.42, a1 + 16, {s:12, c:D.MUT});
      ro.set(0, S.fmt(tC, 1) + " °C (" + S.fmt(M.Ts, 0) + " K)"); ro.set(1, S.fmt(M.Te - 273.15, 1) + " °C"); ro.set(2, "+" + S.fmt(M.Ts - M.Te, 1) + " K"); ro.set(3, S.fmt(M.surf, 0) + " W/m²"); ro.set(4, S.fmt(M.Ta - 273.15, 0) + " °C");
      var dF = 5.35 * Math.log(co2.value / 280), dTc = 0.8 * dF;
      nt.set("Flux en W/m² : " + S.fmt(M.gone, 0) + " passent sans être absorbés. Estimation indicative (à l'équilibre, autres facteurs fixes) pour " + S.fmt(co2.value, 0) + " ppm de CO₂ : forçage ΔF = 5,35·ln(C/280) = " + S.fmt(dF, 2) + " W/m², soit un réchauffement d'équilibre d'environ 0,8 × ΔF ≈ " + S.fmt(dTc, 1) + " °C. Le réchauffement observé est plus faible car les océans mettent des décennies à s'équilibrer et les aérosols refroidissent.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var tt = st.dt % 26, j = 0; while (j < SEQ.length - 2 && tt >= SEQ[j + 1][0]) j++;
        var u = D.ease((tt - (SEQ[j + 1][0] - 1.6)) / 1.6); eps.set(Math.round(D.lerp(SEQ[j][1], SEQ[j + 1][1], u) * 100) / 100); }
      render();
    });
    lp.play();
  }
});
