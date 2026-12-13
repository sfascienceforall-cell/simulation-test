/* Chapitre 8 · Champ et force électriques */
(function(){
var K = 9.0e9, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27;

function Efield(ch, x, y){
  var ex = 0, ey = 0;
  ch.forEach(function(c){ var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-9, r = Math.sqrt(r2), q = K * c.q / (r2 * r); ex += q * dx; ey += q * dy; });
  return [ex, ey];
}
/* ligne de champ partant de (x0,y0) ; sens +1 (suit E) ou −1 */
function trace(ch, x0, y0, sgn, bnd){
  var pts = [[x0, y0]], x = x0, y = y0, ds = 0.012;
  for (var i = 0; i < 1200; i++){
    var e = Efield(ch, x, y), n = Math.hypot(e[0], e[1]); if (n < 1e-9) break;
    var mx = x + sgn * e[0] / n * ds / 2, my = y + sgn * e[1] / n * ds / 2, e2 = Efield(ch, mx, my), n2 = Math.hypot(e2[0], e2[1]); if (n2 < 1e-9) break;
    x += sgn * e2[0] / n2 * ds; y += sgn * e2[1] / n2 * ds; pts.push([x, y]);
    if (x < bnd.x0 || x > bnd.x1 || y < bnd.y0 || y > bnd.y1) break;
    var stop = false; ch.forEach(function(c){ if (c.q * sgn < 0 && Math.hypot(x - c.x, y - c.y) < 0.045) stop = true; if (c.q * sgn > 0 && false) stop = false; });
    if (stop) break;
  }
  return pts;
}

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
  id: "p5-c08-deux-charges", ch: "c08", tag: "Classique",
  titre: "Deux charges : force de Coulomb et lignes de champ",
  resume: "Deux charges qu'on déplace à la souris : lignes de champ, forces de Coulomb égales et opposées, et une petite charge test qui suit les lignes.",
  but: "Attrape une charge et déplace-la : les lignes de champ se redessinent et la distance d change. Regarde la petite charge test (positive) : elle glisse le long d'une ligne de champ, dans le sens du vecteur champ E. Que devient la force quand d double ? Règle aussi le signe et la valeur des charges.",
  aRetenir: "Loi de Coulomb : F = k·|q₁·q₂|/d² avec k = 9,0·10⁹ N·m²/C². Même signe : répulsion ; signes contraires : attraction. Les deux forces ont toujours la même valeur (F<sub>1/2</sub> = F<sub>2/1</sub>), même si les charges sont différentes. Si d double, F est divisée par 4. Le champ s'exprime en N/C, c'est-à-dire en V/m (1 N/C = 1 V/m, l'unité utilisée avec le potentiel). Les lignes de champ partent des charges + et arrivent sur les charges − ; le vecteur champ E leur est tangent.",
  piege: "Les lignes de champ ne sont pas des trajectoires : ici la charge test est guidée le long d'une ligne pour montrer la direction de E, mais une charge réellement libre, qui a de l'inertie, s'en écarterait dès que la ligne est courbe. Et la plus grande charge ne subit pas une plus grande force : les deux forces ont la même valeur.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(640, Math.round(w * 1.42)) : Math.round(w * 0.9); });
    var KC = 9.0e9;
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 3, "µC", stop);
    var q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, -3, "µC", stop);
    var d = k.slider("Distance entre les charges", 0.2, 2, 0.05, 1, "m", function(){ stop(); place(); });
    var grid = k.toggle("Vecteurs champ sur une grille", false);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Force sur chaque charge", "Nature", "F si d double", "F si d/2", "Champ E à la charge test"]);
    var nt = k.note("", "");
    /* positions en mètres ; P1 à gauche, P2 à droite au départ */
    var st = {T:0, dt:0, drag:null, P:[[-0.5, 0], [0.5, 0]], tp:null, trail:[], line:0, src:0, age:0, cache:null}, G = null;
    function place(){ var a = st.P[0], b = st.P[1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, h = d.value / 2;
      st.P[0] = [mx - dx / L * h, my - dy / L * h]; st.P[1] = [mx + dx / L * h, my + dy / L * h]; st.cache = null; }
    function charges(){ return [{x:st.P[0][0], y:st.P[0][1], q:q1.value}, {x:st.P[1][0], y:st.P[1][1], q:q2.value}].filter(function(z){ return z.q !== 0; }); }
    /* champ en N/C, charges en µC */
    function Ef(ch, x, y){ var ex = 0, ey = 0; ch.forEach(function(z){ var dx = x - z.x, dy = y - z.y, r2 = dx * dx + dy * dy + 1e-12, r = Math.sqrt(r2), a = KC * z.q * 1e-6 / (r2 * r); ex += a * dx; ey += a * dy; }); return [ex, ey]; }
    /* écriture scientifique : 8,10·10⁻² ; html : avec <sup> */
    var SUP = {"-":"⁻", "0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹"};
    function sci(x, html){ if (!isFinite(x) || x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995){ m /= 10; e++; }
      if (e >= -1 && e <= 2) return S.fmt(x, 2 - e);
      var ms = m.toFixed(2).replace(".", ","); if (e === 0) return ms; var es = String(e); return ms + "·10" + (html ? "<sup>" + es.replace("-", "−") + "</sup>" : es.split("").map(function(ch){ return SUP[ch]; }).join("")); }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    /* ligne de champ (monde) à partir de (x0,y0) ; sg = +1 suit E, −1 remonte E ; s'arrête sur une charge de signe opposé au sens */
    function trace(ch, x0, y0, sg, B, ds){
      var pts = [[x0, y0]], x = x0, y = y0, end = null;
      for (var i = 0; i < 900; i++){
        var e = Ef(ch, x, y), n = Math.hypot(e[0], e[1]); if (n < 1e-3) break;
        var mx = x + sg * e[0] / n * ds / 2, my = y + sg * e[1] / n * ds / 2, e2 = Ef(ch, mx, my), n2 = Math.hypot(e2[0], e2[1]); if (n2 < 1e-3) break;
        x += sg * e2[0] / n2 * ds; y += sg * e2[1] / n2 * ds; pts.push([x, y]);
        if (x < B[0] || x > B[1] || y < B[2] || y > B[3]){ end = "bord"; break; }
        for (var j = 0; j < ch.length; j++) if (ch[j].q * sg < 0 && Math.hypot(x - ch[j].x, y - ch[j].y) < B[4]){ end = j; pts.push([ch[j].x, ch[j].y]); break; }
        if (end !== null) break;
      }
      return {pts:pts, end:end};
    }
    function lines(L){
      var key = [q1.value, q2.value, st.P[0][0], st.P[0][1], st.P[1][0], st.P[1][1], L.s, L.bw, L.bh].join("|");
      if (st.cache && st.cache.key === key) return st.cache;
      var ch = charges(), B = [-L.bw - 0.05, L.bw + 0.05, -L.bh - 0.05, L.bh + 0.05, 12 / L.s], r0 = 17 / L.s, ds = 3 / L.s, out = [], starts = [];
      ch.forEach(function(z, i){
        var n = Math.max(2, Math.round(4 * Math.abs(z.q))), o = ch[1 - i], base = o ? Math.atan2(o.y - z.y, o.x - z.x) : 0, sg = z.q > 0 ? 1 : -1;
        for (var j = 0; j < n; j++){
          var a = base + 2 * Math.PI * (j + 0.5) / n, x0 = z.x + r0 * Math.cos(a), y0 = z.y + r0 * Math.sin(a), t = trace(ch, x0, y0, sg, B, ds);
          if (sg < 0 && typeof t.end === "number") continue;   /* déjà tracée depuis la charge + */
          if (sg < 0) t.pts.reverse();   /* toujours dans le sens de E */
          out.push(t.pts); var rel = Math.atan2(Math.sin(a - base), Math.cos(a - base)); starts.push({pts:t.pts, sg:sg, toq:typeof t.end === "number", off:Math.abs(rel) > 0.55});
        }
      });
      st.cache = {key:key, L:out, starts:starts, ch:ch}; return st.cache;
    }
    function spawn(){ var cc = st.cache; st.trail = []; st.age = 0; if (!cc || !cc.starts.length){ st.tp = null; return; }
      /* on part du début d'une ligne déjà tracée : la charge test suit exactement cette ligne */
      var pool = cc.starts.filter(function(z){ return z.sg > 0 && z.toq && z.off; }); if (!pool.length) pool = cc.starts.filter(function(z){ return z.sg > 0 && z.toq; }); if (!pool.length) pool = cc.starts.filter(function(z){ return z.sg > 0; }); if (!pool.length) pool = cc.starts; var n = pool.length; st.k = (st.k || 0) + 1; st.line = Math.floor(((st.k * 0.618034 + 0.31) % 1) * n); var s0 = pool[st.line].pts[0]; st.tp = [s0[0], s0[1]]; }
    c.pointer(function(type, p){
      if (!G) return;
      var hit = null, i;
      if (st.tp){ var t0p = G.w2s(st.tp); if (Math.hypot(p.x - t0p[0], p.y - t0p[1]) < 13) hit = "t"; }
      for (i = 0; i < 2 && !hit; i++){ var sp = G.w2s(st.P[i]); if (Math.hypot(p.x - sp[0], p.y - sp[1]) < 24) hit = "q" + i; }
      if (!hit && st.tp){ var tp = G.w2s(st.tp); if (Math.hypot(p.x - tp[0], p.y - tp[1]) < 20) hit = "t"; }
      if (!hit && inR(p, G.gr)) hit = "g";
      if (type === "move"){ c.cv.style.cursor = hit === "g" ? "ew-resize" : hit ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = hit; if (hit) demo.stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        if (st.drag === "g"){ d.set(Math.round(D.clamp((p.x - G.gl) / (G.gr2 - G.gl) * 2, 0.2, 2) * 20) / 20); place(); }
        else {
          var w = G.s2w(p.x, p.y); w[0] = D.clamp(w[0], -G.bw + 0.12, G.bw - 0.12); w[1] = D.clamp(w[1], -G.bh + 0.12, G.bh - 0.12);
          if (st.drag === "t"){ st.tp = w; st.trail = []; st.age = 0; }
          else { var j = st.drag === "q0" ? 0 : 1, o = st.P[1 - j], dx = w[0] - o[0], dy = w[1] - o[1], L = Math.hypot(dx, dy) || 1e-6, dd = D.clamp(L, 0.2, 2);
            st.P[j] = [o[0] + dx / L * dd, o[1] + dy / L * dd]; d.set(Math.round(dd * 100) / 100); st.cache = null; }
        }
        k.redraw();
      }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i;
      c.clear(); D.bg(ctx, W, H, 24);
      var a = q1.value, b = q2.value, dd = d.value, F = KC * Math.abs(a * b) * 1e-12 / (dd * dd), attr = a * b < 0;
      /* carte du haut */
      var phase = st.ph || "", th = hdrThree(ctx, W, ["F = 9,99·10⁻² N"], ["répulsion · F = k·|q₁·q₂|/d² · d = 0,45 m"], ["d × 2 → F ÷ 4"]);
      var ch = hdrDraw(ctx, W, th, F > 0 ? "F = " + sci(F) + " N" : "F = 0 N", F > 0 ? (attr ? "attraction" : "répulsion") + " · F = k·|q₁·q₂|/d² · d = " + S.fmt(dd, 2) + " m" : "une charge est nulle : aucune force", phase, {ms:15});
      /* zones : carte du champ, puis graphique F(d) */
      var gh = mob ? 138 : Math.max(118, Math.round(H * 0.25)), fx = 10, fy = 10 + ch + 10, fw = W - 20, fh = H - fy - 10 - gh - 10;
      D.card(ctx, fx, fy, fw, fh, {fill:"rgba(255,255,255,.92)"});
      var s = Math.min(fw / 3.5, fh / 2.25), cx = fx + fw / 2, cy = fy + fh / 2, bw = (fw / 2 - 6) / s, bh = (fh / 2 - 6) / s;
      function w2s(q){ return [cx + q[0] * s, cy - q[1] * s]; }
      G = {w2s:w2s, s2w:function(x, y){ return [(x - cx) / s, (cy - y) / s]; }, bw:bw, bh:bh};
      /* les charges restent dans le cadre (changement de taille du canevas) */
      for (i = 0; i < 2; i++){ var P = st.P[i]; if (Math.abs(P[0]) > bw - 0.1 || Math.abs(P[1]) > bh - 0.1){ st.P[i] = [D.clamp(P[0], -bw + 0.1, bw - 0.1), D.clamp(P[1], -bh + 0.1, bh - 0.1)]; st.cache = null; } }
      var LL = lines({s:s, bw:bw, bh:bh}), chs = LL.ch;
      ctx.save(); D.rr(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 11); ctx.clip();
      /* grille de vecteurs champ (facultative) */
      if (grid.value && chs.length){ var stp = mob ? 34 : 38;
        for (var gx0 = fx + stp / 2; gx0 < fx + fw; gx0 += stp) for (var gy0 = fy + stp / 2; gy0 < fy + fh; gy0 += stp){
          var ww = G.s2w(gx0, gy0), near = chs.some(function(z){ return Math.hypot(ww[0] - z.x, ww[1] - z.y) < 22 / s; }); if (near) continue;
          var e = Ef(chs, ww[0], ww[1]), en = Math.hypot(e[0], e[1]); if (en < 1) continue;
          var al = D.clamp(0.25 + 0.18 * Math.log10(en / 1e3), 0.2, 0.9), Lg = stp * 0.36;
          D.arrow(ctx, gx0 - e[0] / en * Lg, gy0 + e[1] / en * Lg, gx0 + e[0] / en * Lg, gy0 - e[1] / en * Lg, "rgba(15,122,92," + al.toFixed(2) + ")", 1.6, 6); } }
      /* lignes de champ : traits continus, une flèche au milieu */
      LL.L.forEach(function(pts){
        if (pts.length < 3) return;
        var sp = pts.map(w2s); D.line(ctx, sp, "#7d8ba0", 1.4);
        var tot = 0, seg = []; for (var j = 1; j < sp.length; j++){ var l = Math.hypot(sp[j][0] - sp[j - 1][0], sp[j][1] - sp[j - 1][1]); seg.push(l); tot += l; }
        if (tot < 40) return;
        var tgt = tot * 0.5, acc = 0; for (j = 0; j < seg.length; j++){ if (acc + seg[j] >= tgt){ var A = sp[j], Bq = sp[j + 1], an = Math.atan2(Bq[1] - A[1], Bq[0] - A[0]); ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(an); ctx.fillStyle = "#5f6b7a"; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -4.2); ctx.lineTo(-4, 4.2); ctx.closePath(); ctx.fill(); ctx.restore(); break; } acc += seg[j]; }
      });
      /* trace de la charge test */
      if (st.trail.length > 1){ for (i = 1; i < st.trail.length; i++){ var t0 = w2s(st.trail[i - 1]), t1 = w2s(st.trail[i]); ctx.strokeStyle = "rgba(196,176,110," + ((0.12 + 0.45 * i / st.trail.length) * (st.ph ? 0.4 : 1)).toFixed(3) + ")"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.stroke(); } ctx.lineCap = "butt"; }
      ctx.restore();
      /* forces de Coulomb : même valeur, sens opposés ; longueur ∝ F (référence : F à d = 0,7 m) */
      var p1 = w2s(st.P[0]), p2 = w2s(st.P[1]), ux = (p2[0] - p1[0]) / (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1), uy = (p2[1] - p1[1]) / (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1);
      var sep = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), rb = D.clamp(sep / 2 - 2, 7, 14);
      /* forces de Coulomb : longueur proportionnelle à F (30 px pour 0,081 N), F₂/₁ sous l'axe, F₁/₂ au-dessus ; au-delà de 130 px, flèche plafonnée */
      var unsc = false;
      if (F > 0){ var ks = s / 118, Lf = 30 * F / 0.081 * ks, sg1 = attr ? 1 : -1, nx = -uy, ny = ux, off = 26;
        if (ny < 0){ nx = -nx; ny = -ny; }
        if (Lf > 130 * ks){ Lf = 130 * ks; unsc = true; } if (Lf < 6){ Lf = 6; unsc = true; }
        [[p1, sg1, "F_{2/1}", p2, 1], [p2, -sg1, "F_{1/2}", p1, -1]].forEach(function(f){ var o2 = off * f[4], x0 = f[0][0] + nx * o2, y0 = f[0][1] + ny * o2, x1 = x0 + ux * f[1] * Lf, y1 = y0 + uy * f[1] * Lf;
          D.arrow(ctx, x0, y0, x1, y1, D.ORANGE, 3.4, Math.min(11, Lf * 0.9));
          /* étiquette : au bout le plus éloigné de l'autre charge, un peu plus loin de l'axe */
          var far = Math.hypot(x0 - f[3][0], y0 - f[3][1]) > Math.hypot(x1 - f[3][0], y1 - f[3][1]) ? [x0, y0] : [x1, y1], away = far[0] === x0 && far[1] === y0 ? -f[1] : f[1];
          var tx = far[0] + ux * away * 22 + nx * f[4] * 12, ty = far[1] + uy * away * 22 + ny * f[4] * 12;
          D.T(ctx, f[2], tx, ty + 1, {s:13, w:800, c:"#b45309", halo:"#ffffff"}); }); }
      /* charge test et vecteur champ */
      var Et = 0;
      if (st.tp){ var tp = w2s(st.tp), e2 = Ef(chs, st.tp[0], st.tp[1]); Et = Math.hypot(e2[0], e2[1]);
        ctx.save(); if (st.ph) ctx.globalAlpha = 0.35;
        if (Et > 0){ var ex = tp[0] + e2[0] / Et * 46, ey = tp[1] - e2[1] / Et * 46, lx = tp[0] + e2[0] / Et * 60, ly = tp[1] - e2[1] / Et * 60;
          D.arrow(ctx, tp[0], tp[1], ex, ey, D.GREEN, 2.8, 10);
          var nearQ = [p1, p2].some(function(q){ return Math.hypot(lx - q[0], ly - q[1]) < 58; });
          if (!nearQ && lx > fx + 10 && lx < fx + fw - 10 && ly > fy + 10 && ly < fy + fh - 10) D.T(ctx, "E", lx, ly, {s:14, w:800, c:D.GREEN, halo:"#ffffff"}); }
        D.shadow(ctx, tp[0] + 1, tp[1] + 9, 8, 2.5, 0.2); D.ball(ctx, tp[0], tp[1], 8, "#e8b21e"); D.raw(ctx, function(){ D.T(ctx, "+", tp[0], tp[1] + 0.5, {s:11, w:800, c:"#5a3d00"}); });
        ctx.restore(); G.tpS = tp; }
      /* charges : boules en volume */
      [[st.P[0], a, "q₁"], [st.P[1], b, "q₂"]].forEach(function(z){ var p = w2s(z[0]), col = z[1] > 0 ? D.RED : z[1] < 0 ? D.BLUE : "#8a95a3";
        D.shadow(ctx, p[0] + 2, p[1] + rb + 2, rb + 1, 4, 0.22); D.ball(ctx, p[0], p[1], rb, col);
        D.raw(ctx, function(){ D.T(ctx, z[1] > 0 ? "+" : z[1] < 0 ? "−" : "0", p[0], p[1] + 1, {s:17, w:800, c:"#ffffff"}); });
        var lab = z[2] + " = " + S.fmt(z[1], 1) + " µC", up = z[2] === "q₁", ly = up ? (p[1] - 50 < fy + 12 ? p[1] + 52 : p[1] - 50) : (p[1] + 52 > fy + fh - 10 ? p[1] - 50 : p[1] + 52);
        D.tag(ctx, lab, D.clamp(p[0], fx + D.tagW(ctx, lab, {s:11}) / 2 + 4, fx + fw - D.tagW(ctx, lab, {s:11}) / 2 - 4), ly, {s:11, c:col === "#8a95a3" ? D.MUT : z[1] > 0 ? "#a3271f" : D.BLUE}); });
      /* légende de la carte */
      var lg = "E est tangent aux lignes de champ";
      D.tag(ctx, st.tp && Et > 0 ? (mob ? "" : "charge test : ") + "E = " + sci(Et) + " N/C" : "pas de champ", fx + 8, fy + 16, {s:11, a:"left", c:D.GREEN, dot:"#e8b21e"});
      if (!mob) D.T(ctx, lg, fx + fw - 10, fy + fh - 12, {s:11, w:700, a:"right", c:D.MUT});
      if (unsc) D.T(ctx, "flèches F non à l'échelle", fx + 10, fy + fh - 12, {s:11, w:700, a:"left", c:"#9a5a0e"});
      if (!demo.on && !st.drag && !st.touched) D.T(ctx, mob ? "attrape une charge" : "attrape une charge ou la charge test", fx + fw - 10, fy + 16, {s:11, w:700, a:"right", c:D.MUT});
      /* graphique F(d) */
      var gx = 10, gy = fy + fh + 10, gw = W - 20;
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 66, gr2 = gx + gw - 18, gt = gy + 32, gb = gy + gh - 24, F1 = KC * Math.abs(a * b) * 1e-12, Fmax = Math.max(F1 * 4.4, F * 1.2);
      G.gr = [gx, gy, gw, gh]; G.gl = gl; G.gr2 = gr2;
      function GX(x){ return gl + x / 2 * (gr2 - gl); } function GY(f){ return gb - f / Fmax * (gb - gt); }
      D.T(ctx, "F (N) selon la distance d (m)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl, gb + 0.5); ctx.lineTo(gr2, gb + 0.5); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      [0, 0.5, 1, 1.5, 2].forEach(function(x){ D.T(ctx, S.fmt(x, x % 1 ? 1 : 0), GX(x), gb + 11, {s:11, w:700, c:D.MUT, a:x === 2 ? "right" : "center"}); });
      if (F1 > 0){
        D.T(ctx, sci(Fmax), gl - 5, gt, {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", gl - 5, gb, {s:11, w:700, c:D.MUT, a:"right"});
        ctx.save(); ctx.beginPath(); ctx.rect(gl, gt - 2, gr2 - gl, gb - gt + 2); ctx.clip();
        var cv = []; for (i = 0; i <= 90; i++){ var x = 0.2 + 1.8 * i / 90; cv.push([GX(x), GY(F1 / (x * x))]); } D.line(ctx, cv, D.ORANGE, 2.4); ctx.restore();
        if (2 * dd <= 2.001){ D.line(ctx, [[GX(2 * dd), gb], [GX(2 * dd), GY(F / 4)]], "rgba(26,95,168,.55)", 1.2, [3, 3]); D.ball(ctx, GX(2 * dd), GY(F / 4), 4, D.BLUE);
          D.T(ctx, "2d : F ÷ 4", GX(2 * dd) + (GX(2 * dd) > gr2 - 70 ? -6 : 6), GY(F / 4) - 12, {s:11, w:800, c:D.BLUE, a:GX(2 * dd) > gr2 - 70 ? "right" : "left", halo:"#ffffff"}); }
        var yF = Math.max(gt, GY(F)); D.line(ctx, [[GX(dd), gb], [GX(dd), yF]], "rgba(224,138,30,.6)", 1.2, [3, 3]); D.grip(ctx, GX(dd), yF, D.ORANGE, 6.5);
        var dl = "d = " + S.fmt(dd, 2) + " m", dlw = D.tagW(ctx, dl, {s:11}), dlx = D.clamp(GX(dd), gl + dlw / 2, gr2 - dlw / 2), dly = yF - 18 < gy + 26 ? yF + 18 : yF - 18; D.tag(ctx, dl, dlx, dly, {s:11, c:"#9a5a0e"});
      } else D.T(ctx, "une charge est nulle : F = 0 quelle que soit d", (gl + gr2) / 2, (gt + gb) / 2, {s:12, w:700, c:D.MUT});
      /* lectures */
      ro.set(0, F > 0 ? sci(F, true) + " N" : "0 N"); ro.set(1, F === 0 ? "—" : attr ? "attraction" : "répulsion");
      ro.set(2, F > 0 ? sci(F / 4, true) + " N" : "0 N"); ro.set(3, F > 0 ? sci(F * 4, true) + " N" : "0 N"); ro.set(4, st.tp && Et > 0 ? sci(Et, true) + " N/C" : "—");
      nt.set(F === 0 ? "Une des charges est nulle : aucune force, et seule l'autre charge crée un champ." : "F = k·|q₁·q₂|/d² = 9,0·10⁹ × " + S.fmt(Math.abs(a * b), 2) + "·10<sup>−12</sup> / " + S.fmt(dd, 2) + "² = " + sci(F, true) + " N, la même sur les deux charges." + (Math.abs(a) !== Math.abs(b) ? " Les charges sont inégales : il part plus de lignes de la plus grande, mais les deux forces ont la même valeur." : ""), "");
    }
    k.draw(render);
    /* démonstration : d = 1 m, puis 2 m (F ÷ 4), puis 0,5 m (F × 4) ; la charge test suit les lignes en continu */
    function dAt(t){ if (t < 3) return 1; if (t < 5) return D.lerp(1, 2, D.ease((t - 3) / 2)); if (t < 8.5) return 2; if (t < 10.5) return D.lerp(2, 0.5, D.ease((t - 8.5) / 2)); if (t < 14) return 0.5; if (t < 16) return D.lerp(0.5, 1, D.ease((t - 14) / 2)); return 1; }
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var cy = st.dt % 17, nv = Math.round(dAt(cy) * 100) / 100;
        if (Math.abs(nv - d.value) > 1e-9){ d.set(nv); place(); }
        st.ph = cy >= 5 && cy < 8.5 ? "d × 2 → F ÷ 4" : cy >= 10.5 && cy < 14 ? "d ÷ 2 → F × 4" : ""; }
      else st.ph = "";
      if (st.drag && st.drag !== "g") st.touched = true;
      /* charge test : avance le long de E (vitesse d'affichage constante), repart d'une charge + au bout de la ligne */
      if (G && st.cache && st.drag !== "t"){
        var chs = st.cache.ch, sp = 0.85 * Math.min(1, 140 / (G.w2s([1, 0])[0] - G.w2s([0, 0])[0])), n = 6, ok = true;
        if (!st.tp) spawn();
        if (st.tp){
          for (var i = 0; i < n && ok; i++){ var e = Ef(chs, st.tp[0], st.tp[1]), en = Math.hypot(e[0], e[1]); if (en < 1){ ok = false; break; }
            st.tp[0] += e[0] / en * sp * dt / n; st.tp[1] += e[1] / en * sp * dt / n;
            if (Math.abs(st.tp[0]) > G.bw + 0.1 || Math.abs(st.tp[1]) > G.bh + 0.1) ok = false;
            chs.forEach(function(z){ if (z.q < 0 && Math.hypot(st.tp[0] - z.x, st.tp[1] - z.y) < 0.09) ok = false; }); }
          st.age += dt; st.trail.push([st.tp[0], st.tp[1]]); if (st.trail.length > 70) st.trail.shift();
          if (!ok || st.age > 14) spawn();
        }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c08-charge-essai", ch: "c08", tag: "Défi",
  titre: "Charge d'essai : le champ est une somme de vecteurs",
  resume: "Promène une petite charge d'essai entre deux sphères chargées : E₁ + E₂ donne le champ, F = q·E la force. Trouve le point où le champ s'annule.",
  but: "Fais glisser la charge d'essai entre les deux sphères chargées. Les flèches E₁ et E₂ s'additionnent en E ; le graphe donne la valeur de E le long de la ligne pointillée. Lâche la charge pour voir la force F = q·E la mettre en mouvement. Défi : trouve le point où E = 0 pour trois couples de charges.",
  aRetenir: "Une charge source Q crée en un point à la distance r un champ de valeur E = k·|Q|/r², qui s'éloigne d'une charge + et pointe vers une charge −. Le champ total est la somme vectorielle E = E₁ + E₂ ; une charge d'essai q y subit F = q·E (même sens que E si q > 0, sens opposé si q < 0).",
  piege: "Champ ne veut pas dire force : le champ existe même sans charge d'essai, et il ne dépend pas de q. Un point où E = 0 n'est pas un point « sans charges autour » : les deux contributions s'y compensent exactement. Avec deux charges de signes contraires, ce point est en dehors du segment, du côté de la plus petite charge.",
  build: function(k, S){
    var K = 9.0e9;
    var c = k.canvas(0, {ratio: 0.66}), g = k.canvas(170);
    var q1 = k.slider("Charge source q₁ (à gauche, x = −0,5 m)", -5, 5, 0.5, 3, "µC", function(){ rel = null; });
    var q2 = k.slider("Charge source q₂ (à droite, x = +0,5 m)", -5, 5, 0.5, 3, "µC", function(){ rel = null; });
    var qt = k.slider("Charge d'essai q", -5, 5, 0.5, 1, "nC");
    var xt = k.slider("Position x de la charge d'essai", -1.5, 1.5, 0.01, 0.25, "m", function(){ rel = null; });
    var yt = k.slider("Position y de la charge d'essai", -0.9, 0.9, 0.01, 0.35, "m", function(){ rel = null; });
    var DEF = [[3, 3, "q₁ = q₂ = +3 µC"], [4, 1, "q₁ = +4 µC, q₂ = +1 µC"], [4, -1, "q₁ = +4 µC, q₂ = −1 µC"]], di = -1, found = [0, 0, 0];
    k.button("Défi : où E = 0 ?", function(){ di = (di + 1) % 3; q1.set(DEF[di][0]); q2.set(DEF[di][1]); xt.set(-1.2); yt.set(0.5); rel = null; }, true);
    var rel = null;   /* charge lâchée : {x, y, vx, vy, trail} (mouvement accéléré, masse fictive) */
    var lp = k.loop(function(dt){
      if (!rel){ lp.pause(); return; }
      for (var i = 0; i < 20; i++){
        var e = E(rel.x, rel.y), a = qt.value * 2e-5;   /* masse fictive : seuls le sens et l'allure comptent */
        rel.vx += e[0] * a * dt / 20; rel.vy += e[1] * a * dt / 20;
        var sp = Math.hypot(rel.vx, rel.vy); if (sp > 2.5){ rel.vx *= 2.5 / sp; rel.vy *= 2.5 / sp; }
        rel.x += rel.vx * dt / 20; rel.y += rel.vy * dt / 20;
      }
      rel.trail.push([rel.x, rel.y]); rel.t += dt;
      var hit = Math.hypot(rel.x + 0.5, rel.y) < 0.08 || Math.hypot(rel.x - 0.5, rel.y) < 0.08;
      if (hit || Math.abs(rel.x) > 1.7 || Math.abs(rel.y) > 1.1 || rel.t > 6){ rel.end = hit ? "collée sur une sphère" : rel.t > 6 ? "presque immobile" : "sortie du cadre"; lp.pause(); }
      k.redraw();
    });
    k.button("Lâcher la charge d'essai", function(){ rel = {x: xt.value, y: yt.value, vx: 0, vy: 0, trail: [[xt.value, yt.value]], t: 0}; lp.play(); });
    var ro = k.readouts(["E₁", "E₂", "E total", "Force F = q·E", "Direction de E"]);
    var nt = k.note("", ""), f, gx;
    function E(x, y){
      var ex = 0, ey = 0;
      [[-0.5, q1.value], [0.5, q2.value]].forEach(function(s){ var dx = x - s[0], dy = y, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2), v = K * s[1] * 1e-6 / (r2 * r); ex += v * dx; ey += v * dy; });
      return [ex, ey];
    }
    function E1(x, y, xs, q){ var dx = x - xs, dy = y, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2), v = K * q * 1e-6 / (r2 * r); return [v * dx, v * dy]; }
    P5x.drag(c, k, function(){ return f ? [{x: f.X(xt.value), y: f.Y(yt.value), r: 34, set: function(px, py){ rel = null; xt.set(Math.round(P5.clamp(f.ix(px), -1.5, 1.5) * 100) / 100); yt.set(Math.round(P5.clamp(f.iy(py), -0.9, 0.9) * 100) / 100); }}] : null; });
    P5x.drag(g, k, function(){ return gx ? [{x: gx.X(xt.value), y: gx.Y(Math.min(Math.hypot.apply(null, E(xt.value, yt.value)) / 1000, gx.y1)), r: 30, set: function(px){ rel = null; xt.set(Math.round(P5.clamp(gx.ix(px), -1.5, 1.5) * 100) / 100); }}] : null; });
    function sphere(x, y, q){
      var pal = S.draw.palette, col = q > 0 ? "#d6453a" : q < 0 ? "#2f64c8" : "#8a95a3";
      if (q) S.draw.glow(c, x, y, 22 + 5 * Math.abs(q), col, 0.35);
      P5x.ball(c, x, y, 15, col);
      S.draw.text(c, q > 0 ? "+" : q < 0 ? "−" : "0", x, y + 1, {color: "#fff", size: 17});
      P5x.tag(c, (q > 0 ? "+" : q < 0 ? "−" : "") + S.fmt(Math.abs(q), 1) + " µC", x, y + 30, col === "#8a95a3" ? "#4b5868" : col, {size: 11});
    }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H;
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, H, [[0, "#f7f9fc"], [1, "#eaf0f7"]]); ctx.fillRect(0, 0, W, H);
      f = P5.frame(c, {x0: -1.6, x1: 1.6, y0: -1, y1: 1}, {grid: true, axes: false});
      /* carte du champ : petites flèches grises dont l'opacité suit la valeur */
      var step = W < 420 ? 0.2 : 0.16;
      for (var gx0 = -1.5; gx0 <= 1.51; gx0 += step) for (var gy0 = -0.9; gy0 <= 0.91; gy0 += step){
        var e = E(gx0, gy0), n = Math.hypot(e[0], e[1]); if (n < 1) continue;
        var a = Math.min(0.55, 0.08 + Math.log10(1 + n / 2e3) * 0.18), L = 9, ux = e[0] / n, uy = e[1] / n, X0 = f.X(gx0), Y0 = f.Y(gy0);
        ctx.strokeStyle = "rgba(70,90,130," + a.toFixed(2) + ")"; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X0 - ux * L / 2, Y0 + uy * L / 2); ctx.lineTo(X0 + ux * L / 2, Y0 - uy * L / 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X0 + ux * L / 2 + ux * 3, Y0 - uy * L / 2 - uy * 3); ctx.lineTo(X0 + ux * L / 2 - uy * 2.5, Y0 - uy * L / 2 - ux * 2.5); ctx.lineTo(X0 + ux * L / 2 + uy * 2.5, Y0 - uy * L / 2 + ux * 2.5); ctx.fill();
      }
      /* ligne de profil (graphe) */
      var py = rel ? rel.y : yt.value, px = rel ? rel.x : xt.value;
      S.draw.line(c, f.X(-1.6), f.Y(py), f.X(1.6), f.Y(py), "rgba(194,106,12,.55)", 1.4, [6, 5]);
      sphere(f.X(-0.5), f.Y(0), q1.value); sphere(f.X(0.5), f.Y(0), q2.value);
      if (di >= 0){ var Dz = DEF[di]; if (found[di]) P5x.tag(c, "trouvé !", f.X(px), f.Y(py) - 26, pal.green, {size: 11}); }
      if (rel){ ctx.strokeStyle = S.draw.tint(pal.violet, 0.7); ctx.lineWidth = 2; ctx.beginPath(); rel.trail.forEach(function(p, i){ if (i) ctx.lineTo(f.X(p[0]), f.Y(p[1])); else ctx.moveTo(f.X(p[0]), f.Y(p[1])); }); ctx.stroke(); }
      var X = f.X(px), Y = f.Y(py);
      var e1 = E1(px, py, -0.5, q1.value), e2 = E1(px, py, 0.5, q2.value), et = [e1[0] + e2[0], e1[1] + e2[1]];
      var n1 = Math.hypot(e1[0], e1[1]), n2 = Math.hypot(e2[0], e2[1]), nT = Math.hypot(et[0], et[1]), mx = Math.max(n1, n2, nT, 1), sc = Math.min(W, H) * 0.2 / mx;
      if (!rel){
        S.draw.line(c, X + e1[0] * sc, Y - e1[1] * sc, X + et[0] * sc, Y - et[1] * sc, "#9bb0d8", 1.4, [4, 4]);
        S.draw.line(c, X + e2[0] * sc, Y - e2[1] * sc, X + et[0] * sc, Y - et[1] * sc, "#e6b98a", 1.4, [4, 4]);
        P5.vec(c, X, Y, X + e1[0] * sc, Y - e1[1] * sc, pal.acc, "E₁", {w: 2.2, size: 12});
        P5.vec(c, X, Y, X + e2[0] * sc, Y - e2[1] * sc, pal.amber, "E₂", {w: 2.2, size: 12});
        if (nT > 0.02 * mx) P5.vec(c, X, Y, X + et[0] * sc, Y - et[1] * sc, pal.green, "E", {w: 3.6, size: 13});
      } else if (nT > 1){
        var fs = qt.value >= 0 ? 1 : -1, Lf = 34;
        P5.vec(c, X, Y, X + fs * et[0] / nT * Lf, Y - fs * et[1] / nT * Lf, pal.violet, "F", {w: 3, size: 12});
      }
      P5x.ball(c, X, Y, 7, qt.value >= 0 ? "#e2675c" : "#5a86d8");
      if (!rel) P5x.handle(c, X, Y, pal.violet, 10, false);
      S.draw.text(c, qt.value >= 0 ? "+" : "−", X, Y + 0.5, {size: 11, color: pal.violet});
      P5x.hint(c, rel ? (rel.end ? "Charge " + rel.end + " · déplace-la pour recommencer" : "Mouvement sous F = q·E (accéléré)") : "Glisse la charge d'essai", {size: 11.5});
      S.draw.text(c, "échelle des flèches : " + (mx >= 1e6 ? S.fmt(mx / 1e6, 2) + " MN/C" : mx >= 1000 ? S.fmt(mx / 1000, 0) + " kN/C" : S.fmt(mx, 0) + " N/C") + " = " + S.fmt(sc * mx, 0) + " px", W - 10, H - 12, {align: "right", size: 11, color: "#5f6b7a"});
      /* graphe : ‖E‖ le long de la ligne pointillée */
      g.clear();
      var ymax = 20; for (var sx2 = -1.6; sx2 <= 1.6; sx2 += 0.02){ var es = E(sx2, py); ymax = Math.max(ymax, Math.hypot(es[0], es[1]) / 1000 * 1.15); } ymax = Math.min(400, ymax);
      gx = S.draw.axes(g, {x0: -1.6, x1: 1.6, y0: 0, y1: ymax, xl: "x (m)", yl: "E (kN/C)", stepX: 0.5, l: 46});
      S.draw.fn(g, gx, function(x){ var e = E(x, py); return Math.min(Math.hypot(e[0], e[1]) / 1000, ymax * 2); }, pal.green, 2.8);
      [[-0.5, q1.value], [0.5, q2.value]].forEach(function(s){ S.draw.line(g, gx.X(s[0]), gx.Y(0), gx.X(s[0]), gx.Y(ymax), s[1] > 0 ? "rgba(214,69,58,.4)" : "rgba(47,100,200,.4)", 1.2, [3, 3]); });
      P5x.handle(g, gx.X(px), gx.Y(Math.min(nT / 1000, ymax)), pal.violet, 7);
      P5x.hint(g, "E le long du pointillé", {x: 8, y: 12, align: "left", size: 11});
      ro.set(0, S.sci(n1, 2) + " N/C"); ro.set(1, S.sci(n2, 2) + " N/C"); ro.set(2, S.sci(nT, 2) + " N/C");
      ro.set(3, S.sci(Math.abs(qt.value) * 1e-9 * nT, 2) + " N"); ro.set(4, nT < 1 ? "—" : S.fmt(Math.atan2(et[1], et[0]) * 180 / Math.PI, 0) + " °");
      var zero = nT < 0.05 * Math.max(n1, n2) && Math.max(n1, n2) > 1e3;
      if (di >= 0 && !rel){
        var match = q1.value === DEF[di][0] && q2.value === DEF[di][1];
        if (zero && match) found[di] = 1;
        var tot = found[0] + found[1] + found[2];
        nt.set("<b>Défi " + (di + 1) + "/3 · " + DEF[di][2] + "</b> : place la charge d'essai là où E = 0 (moins de 5 % de E₁). " + (!match ? "Remets les charges du défi (bouton)." : zero ? "Trouvé en x = " + S.fmt(px, 2) + " m, y = " + S.fmt(py, 2) + " m : E₁ et E₂ sont opposés et égaux." + (di === 2 ? " Avec des charges de signes contraires, ce point est hors du segment, du côté de la plus petite charge." : "") : "Indice : cherche sur l'axe des charges (y = 0), là où la courbe du graphe touche zéro.") + " · " + tot + "/3 trouvés.", zero && match ? "ok" : "");
      } else if (rel) nt.set("La charge d'essai " + (qt.value >= 0 ? "(q > 0) suit le sens de E" : "(q < 0) part dans le sens opposé à E") + " : F = q·E. Sa trajectoire ne suit pas forcément une ligne de champ (elle prend de la vitesse). Modèle simplifié : temps accéléré.", "");
      else if (zero) nt.set("E ≈ 0 ici : E₁ et E₂ ont même valeur et des sens opposés. Une charge d'essai posée là ne subit aucune force (équilibre).", "ok");
      else nt.set("E = E₁ + E₂ (somme vectorielle, construction du parallélogramme) ; F = q·E = " + S.sci(Math.abs(qt.value) * 1e-9 * nT, 2) + " N, " + (qt.value >= 0 ? "dans le sens de E (q > 0)." : "dans le sens opposé à E (q < 0)."), "");
    });
  }
});

SFA.sim({
  id: "p5-c08-condensateur", ch: "c08", tag: "Champ uniforme",
  titre: "Entre deux plaques : champ uniforme et déviation d'une particule",
  resume: "Tension, distance, vitesse → champ E = U/d et trajectoire d'une particule chargée.",
  but: "Une particule traverse deux plaques chargées. Règle la tension et la distance entre les plaques, la vitesse d'entrée, et compare un électron et un proton. À partir de quelle tension la particule touche-t-elle une plaque ?",
  aRetenir: "Entre deux plaques : E = U/d (uniforme). Force constante F = q·E : la particule suit une parabole (comme un projectile) : a = q·E/m et y = ½·a·t² avec t = x/v₀. La déviation est d'autant plus grande que E est grand et v₀ petite.",
  piege: "Le champ uniforme n'est valable qu'entre les plaques (loin des bords). L'électron est dévié vers la plaque +, le proton vers la plaque −. À même champ, le proton, 1 836 fois plus massif, est bien moins dévié (modèle sans pesanteur, qui est négligeable ici).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.62});
    var U = k.slider("Tension entre les plaques U", 10, 300, 5, 100, "V");
    var d = k.slider("Distance entre les plaques d", 1, 5, 0.5, 3, "cm");
    var v0 = k.slider("Vitesse d'entrée v₀", 5, 30, 1, 15, "·10⁶ m/s");
    var part = k.seg("Particule", [["e", "Électron (−)"], ["p", "Proton (+)"]], "e");
    var pol = k.seg("Plaque du haut", [[1, "+"], [-1, "−"]], 1);
    var ro = k.readouts(["Champ E = U/d", "Accélération a", "Durée dans les plaques", "Déviation à la sortie", "Résultat"]);
    var nt = k.note("", "");
    var Lcm = 4, ph = 0, hits = [], lastKey = "", G0 = {x1: 0, y1: 0, x2: 0, y2: 0, X: null, Y: null, u: 1, hd: 1};
    var lp = k.loop(function(dt){ ph += dt / 2.6; if (ph > 1.15){ ph = 0; } k.redraw(); }); lp.play();
    /* manipulation directe : la plaque du haut (distance d) et la flèche d'entrée (v₀) */
    P5x.drag(c, k, function(){ return [
      {x: G0.x1, y: G0.y1, r: 28, set: function(px, py){ d.set(Math.round(P5.clamp((G0.ym - py) / G0.u * 2, 1, 5) * 2) / 2); }},
      {x: G0.x2, y: G0.y2, r: 26, set: function(px){ v0.set(Math.round(P5.clamp((px - G0.ax - 14) / 1.4, 5, 30))); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx; P5x.sky(c, "#f6f9fd", "#eaf0f8");
      var E = U.value / (d.value / 100), mass = part.value === "e" ? ME : MP, q = (part.value === "e" ? -1 : 1) * QE * pol.value;
      var a = Math.abs(q) * E / mass, V0 = v0.value * 1e6, T = Lcm / 100 / V0;
      var dirUp = (part.value === "e" ? 1 : -1) * pol.value > 0 ? 1 : -1;
      var yL = 0.5 * a * T * T, hit = yL > d.value / 200, tHit = hit ? Math.sqrt(d.value / 100 / a) : T, xHit = V0 * tHit;
      var u = Math.min((c.W - 110) / (Lcm * 1.95), (c.H - 84) / 6.9), x0 = 34, ym = c.H / 2 + 4;
      function X(xcm){ return x0 + (xcm + 0) * u + 34; } function Y(ycm){ return ym - ycm * u; }
      G0.ym = ym; G0.u = u; G0.ax = X(0) - 40;
      var hd = d.value / 2, pc = pol.value > 0 ? pal.red : pal.acc, nc = pol.value > 0 ? pal.acc : pal.red;
      /* lignes de champ entre les plaques (flèches) et plaques métalliques */
      var up = Y(hd), dn = Y(-hd);
      ctx.fillStyle = S.draw.tint(pc, 0.05); ctx.fillRect(X(0), up, Lcm * u, dn - up);
      for (var i = 1; i < 7; i++){ var xx = X(Lcm * i / 7); P5.vec(c, xx, pol.value > 0 ? up + 3 : dn - 3, xx, pol.value > 0 ? dn - 8 : up + 8, "rgba(110,125,150,.55)", "", {w: 1.3}); }
      function plate(y, col, sym, below){ ctx.fillStyle = P5x.lin(ctx, 0, y - 8, 0, y + 8, [[0, P5x.shade(col, 0.3)], [1, col]]); P5x.rr(ctx, X(0), y - 5, Lcm * u, 10, 3); ctx.fill();
        for (var j = 0; j < 8; j++) S.draw.text(c, sym, X(Lcm * (j + 0.5) / 8), y + (below ? 14 : -14), {size: 13, color: col}); }
      plate(up, pc, pol.value > 0 ? "+" : "−", false); plate(dn, nc, pol.value > 0 ? "−" : "+", true);
      P5x.tag(c, "E = " + S.fmt(E, 0) + " V/m, de + vers −", X(Lcm / 2), up - 30, "#4b5868", {size: 11.5});
      /* écran fluorescent et traces */
      var xs = Lcm + 3.5, hS = 3.2, yo = yL * 100 * dirUp, slope = a * T / V0 * dirUp;
      ctx.fillStyle = "#2a3a40"; ctx.fillRect(X(xs) - 2, Y(hS), 5, 2 * hS * u); P5x.tag(c, "écran", X(xs), Y(-hS) + 14, "#4b5868", {size: 11});
      var yS = yo + slope * 3.5, onScreen = !hit && Math.abs(yS) <= hS, keyc = [U.value, d.value, v0.value, part.value, pol.value].join();
      if (keyc !== lastKey){ lastKey = keyc; ph = 0; }
      if (onScreen){ S.draw.glow(c, X(xs), Y(yS), 14, "#46f0a0", 0.5 + 0.3 * (ph > 0.92 ? 1 : 0)); S.draw.dot(c, X(xs), Y(yS), 3.5, "#46f0a0"); }
      /* trajectoire complète en pointillés puis particule animée */
      var xEnd = hit ? xHit * 100 : (Math.abs(yS) <= hS ? xs : Lcm + (hS * Math.sign(yS) - yo) / (slope || 1e-9));
      function yat(xc){ if (xc <= 0) return 0; if (xc <= Lcm) return 100 * 0.5 * a * Math.pow(xc / 100 / V0, 2) * dirUp; return yo + slope * (xc - Lcm); }
      if (hit) xEnd = xHit * 100;
      ctx.strokeStyle = "rgba(224,122,31,.55)"; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]); ctx.beginPath(); for (var s = 0; s <= 80; s++){ var xc = -2.8 + (xEnd + 2.8) * s / 80, yy = yat(xc); if (s) ctx.lineTo(X(xc), Y(yy)); else ctx.moveTo(X(xc), Y(yy)); } ctx.stroke(); ctx.setLineDash([]);
      var pxc = -2.8 + (xEnd + 2.8) * Math.min(1, ph / 0.92), pyc = yat(pxc);
      if (ph < 1.05){ for (var tr = 6; tr >= 1; tr--){ var xt = pxc - tr * 0.18; if (xt > -2.8) S.draw.dot(c, X(xt), Y(yat(xt)), 2.6, "rgba(224,122,31," + (0.5 - tr * 0.07).toFixed(2) + ")"); }
        P5x.ball(c, X(pxc), Y(pyc), 5.5, part.value === "e" ? "#2f7fd1" : "#c0321d"); S.draw.text(c, part.value === "e" ? "−" : "+", X(pxc), Y(pyc), {size: 9, color: "#fff"}); }
      if (hit && ph >= 0.92) S.draw.glow(c, X(xHit * 100), Y(hd * dirUp), 18, "#ff6b57", 0.8);
      /* poignées : plaque haute et flèche v₀ */
      G0.x1 = X(Lcm) + 4; G0.y1 = up; P5x.handle(c, G0.x1, G0.y1, pc, 7);
      var alen = 14 + v0.value * 1.4; P5.vec(c, X(0) - 40, Y(0), X(0) - 40 + alen, Y(0), pal.green, "v₀", {dy: -14, size: 13, w: 3});
      G0.x2 = X(0) - 40 + alen; G0.y2 = Y(0); P5x.handle(c, G0.x2, G0.y2, pal.green, 6);
      P5x.hint(c, "Tire la plaque du haut (d) ou la flèche verte (v₀)", {y: 14, size: 11.5});
      ro.set(0, S.fmt(E, 0) + " V/m"); ro.set(1, S.sci(a, 2) + " m/s²"); ro.set(2, S.sci(T, 2) + " s");
      ro.set(3, hit ? "—" : S.fmt(yL * 1000, part.value === "e" ? 1 : 3) + " mm"); ro.set(4, hit ? "touche une plaque" : "sort des plaques");
      nt.set(hit ? "La particule touche la plaque (déviation " + S.fmt(yL * 1000, 1) + " mm > d/2 = " + S.fmt(d.value * 5, 1) + " mm). Diminue U, augmente d ou v₀." : "E = U/d = " + S.fmt(E, 0) + " V/m ; la particule est déviée vers la plaque " + (part.value === "e" ? "positive" : "négative") + ". Force électrique ≫ poids (négligé).", hit ? "warn" : "");
    });
  }
});


SFA.sim({
  id: "p5-c08-millikan", ch: "c08", tag: "Expérience",
  titre: "Les gouttelettes de Millikan : mesurer la charge élémentaire",
  resume: "Règle la tension pour immobiliser la gouttelette, puis calcule sa charge.",
  but: "Une gouttelette d'huile chargée est entre deux plaques distantes de 1,0 cm. Règle la tension jusqu'à ce qu'elle reste immobile. Alors q·E = m·g : calcule q, puis q/e. Fais-le pour les quatre gouttelettes : que remarques-tu ?",
  aRetenir: "À l'équilibre : q·E = m·g avec E = U/d, donc q = m·g·d/U. En mesurant plusieurs gouttelettes, Millikan a trouvé des charges toujours multiples entiers d'une même valeur : la charge élémentaire e = 1,6·10⁻¹⁹ C.",
  piege: "Si la tension est trop faible, la gouttelette descend ; trop forte, elle monte (vitesse limite due aux frottements de l'air). On ne mesure q que lorsqu'elle est immobile : sinon le calcul q = m·g·d/U donne des valeurs non entières en multiples de e.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.72});
    var gouttes = {A: {r: 1.0, n: 4}, B: {r: 1.2, n: 6}, C: {r: 0.8, n: 2}, D: {r: 1.5, n: 11}};
    var sel = k.seg("Gouttelette", [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"]], "A");
    var U = k.slider("Tension U entre les plaques", 0, 800, 1, 300, "V");
    k.button("U − 1 V", function(){ U.set(U.value - 1); });
    k.button("U + 1 V", function(){ U.set(U.value + 1); });
    k.button("Noter la mesure", function(){ note(); }, true);
    k.button("Effacer le carnet", function(){ carnet = {}; });
    var tg = k.toggle("Révéler le nombre de charges élémentaires n (triche !)", false);
    var ro = k.readouts(["Rayon r", "Masse m", "Vitesse de dérive", "q = m·g·d/U", "q / e"]);
    var nt = k.note("", ""), y = 0, G = 9.81, RHO = 875, ETA = 1.8e-5, D = 0.01, carnet = {}, jit = 0;
    function par(){ var g = gouttes[sel.value], m = 4 / 3 * Math.PI * Math.pow(g.r * 1e-6, 3) * RHO, qE = g.n * QE * U.value / D; return {g: g, m: m, qE: qE, vd: (m * G - qE) / (6 * Math.PI * ETA * g.r * 1e-6), Ueq: m * G * D / (g.n * QE)}; }
    function note(){ var p = par(); if (U.value <= 0) return; var qm = p.m * G * D / U.value; carnet[sel.value] = {x: qm / QE, ok: Math.abs(U.value - p.Ueq) / p.Ueq < 0.03}; }
    var lp = k.loop(function(dt){ var p = par(); y += p.vd * 1e6 * 3 * dt; var H = 100; if (y > H) y -= 2 * H; if (y < -H) y += 2 * H; jit += dt; k.redraw(); });
    lp.play();
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, p = par(), g = p.g, m = p.m, q = g.n * QE, Ueq = p.Ueq, qE = p.qE, vd = p.vd;
      P5x.sky(c, "#f6f9fd", "#eaf0f8");
      var vw = Math.min(c.W * 0.56, c.H - 20), vx = 10 + vw / 2, vy = c.H / 2, rad = vw / 2;
      /* champ du microscope : disque noir, réticule, plaques */
      ctx.save(); ctx.beginPath(); ctx.arc(vx, vy, rad, 0, 7); ctx.clip();
      ctx.fillStyle = P5x.lin(ctx, 0, vy - rad, 0, vy + rad, [[0, "#0d1a2e"], [1, "#060d1a"]]); ctx.fillRect(vx - rad, vy - rad, vw, vw);
      var top = vy - rad * 0.72, bot = vy + rad * 0.72;
      ctx.fillStyle = "#d84a35"; ctx.fillRect(vx - rad, top - 10, vw, 10); ctx.fillStyle = "#3c74d6"; ctx.fillRect(vx - rad, bot, vw, 10);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = "800 12px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.fillText("+", vx - rad * 0.55, top - 1); ctx.fillText("−", vx - rad * 0.55, bot + 9);
      ctx.strokeStyle = "rgba(120,220,170,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(vx - rad, vy); ctx.lineTo(vx + rad, vy); ctx.moveTo(vx, top); ctx.lineTo(vx, bot); ctx.stroke();
      for (var t = -5; t <= 5; t++){ var yy = vy + t * (bot - top) / 11; ctx.beginPath(); ctx.moveTo(vx - 6, yy); ctx.lineTo(vx + 6, yy); ctx.stroke(); }
      var cy = (top + bot) / 2 + y * ((bot - top) / 2 - 16) / 100, near = Math.abs(U.value - Ueq) / Ueq < 0.01;
      var jx = Math.sin(jit * 23) * 0.9 * (near ? 1.6 : 0.6), jy = Math.cos(jit * 31) * 0.9;
      S.draw.glow(c, vx + jx, cy + jy, 22 + g.r * 6, "#ffd66b", 0.55);
      S.draw.dot(c, vx + jx, cy + jy, 3 + g.r * 1.8, "#fff2b5");
      /* forces */
      var s = 38 / (m * G);
      P5.vec(c, vx + 22, cy, vx + 22, cy + m * G * s, "#e6eefc", "m·g", {dx: 18, size: 11.5, w: 2.4});
      if (qE > 0) P5.vec(c, vx - 22, cy, vx - 22, cy - Math.min(qE * s, 90), "#ff8a78", "q·E", {dx: -18, size: 11.5, w: 2.4});
      ctx.restore();
      ctx.strokeStyle = "#13233a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(vx, vy, rad, 0, 7); ctx.stroke(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(vx, vy, rad + 3, 0, 7); ctx.stroke();
      P5x.tag(c, near ? "Immobile : équilibre !" : vd > 0 ? "La goutte descend" : "La goutte monte", vx, top + 24, near ? "#7be0ae" : "#ff9f90", {size: 12, fill: "rgba(6,13,26,.8)"});
      /* appareil : afficheur de tension et carnet de mesures */
      var ix = vx + rad + 18, iw = c.W - ix - 10;
      if (iw > 110){
        S.draw.display(c, S.fmt(U.value, 0) + " V", ix + iw / 2, 40, {w: Math.min(iw, 150), h: 56, caption: "TENSION U"});
        S.draw.text(c, "d = 1,0 cm", ix + iw / 2, 82, {size: 11.5, color: pal.grey});
        S.draw.panel(c, ix, 98, iw, c.H - 108, {title: "Carnet : q / e mesuré", radius: 10});
        var lx0 = ix + 14, lx1 = ix + iw - 14, ly = 98 + (c.H - 108) * 0.62, nmax = 12;
        S.draw.line(c, lx0, ly, lx1, ly, "#9aa6b6", 1.6);
        for (var n = 0; n <= nmax; n++){ var xx = lx0 + (lx1 - lx0) * n / nmax; S.draw.line(c, xx, ly - 4, xx, ly + 4, "#9aa6b6", 1.2); if (n % 2 === 0) S.draw.text(c, n + "", xx, ly + 15, {size: 10.5, color: pal.grey}); }
        Object.keys(carnet).forEach(function(key, i){ var e = carnet[key], xx = lx0 + (lx1 - lx0) * Math.min(e.x, nmax) / nmax, col = e.ok ? pal.green : pal.red; S.draw.dot(c, xx, ly - 14 - (i % 2) * 14, 5.5, col); S.draw.text(c, key, xx, ly - 14 - (i % 2) * 14 - 11, {size: 10.5, color: col}); });
        P5x.hint(c, Object.keys(carnet).length ? "vert : à l'équilibre" : "immobilise, puis « Noter »", {x: ix + 10, y: 98 + (c.H - 108) - 12, size: 10.5});
      }
      var qm = U.value > 0 ? m * G * D / U.value : NaN;
      ro.set(0, S.fmt(g.r, 1) + " µm"); ro.set(1, S.sci(m, 2) + " kg"); ro.set(2, S.fmt(Math.abs(vd) * 1e6, 1) + " µm/s " + (near ? "(≈ 0)" : vd > 0 ? "↓" : "↑"));
      ro.set(3, U.value > 0 ? S.sci(qm, 3) + " C" : "—"); ro.set(4, U.value > 0 ? S.fmt(qm / QE, 2) : "—");
      nt.set(near ? "Équilibre : U = " + S.fmt(U.value, 0) + " V → q = m·g·d/U = " + S.sci(qm, 3) + " C = " + S.fmt(qm / QE, 1) + " · e" + (tg.value ? " (n = " + g.n + ")" : ". Arrondis à l'entier le plus proche !") : "Pas à l'équilibre : la valeur de q/e est quelconque. Ajuste U (boutons ± 1 V pour le réglage fin) pour immobiliser la gouttelette (la poussée d'Archimède de l'air est négligée ; modèle simplifié).", near ? "ok" : "");
    });
  }
});
})();
