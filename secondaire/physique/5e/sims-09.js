/* Chapitre 9 · Potentiel, énergie électrique et condensateur */
(function(){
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
var K = 9.0e9, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27, MA = 6.64e-27, C0 = 3.0e8;

SFA.sim({
  id: "p5-c09-equipotentielles", ch: "c09", tag: "Carte",
  titre: "Carte des équipotentielles et travail entre deux points",
  resume: "Équipotentielles et lignes de champ de deux charges ou d'un condensateur plan ; une sonde qu'on déplace lit le potentiel, et le travail de A à B se calcule par W = q·U<sub>AB</sub>.",
  but: "La sonde A se promène sur la carte : le long d'une équipotentielle, son potentiel ne change pas ; quand elle suit une ligne de champ dans le sens du champ, il baisse. Attrape la sonde A ou le point B et place-les où tu veux. Lis V<sub>A</sub>, V<sub>B</sub>, la tension U<sub>AB</sub> et le travail de la force électrique sur une charge q qui va de A à B. Passe ensuite au condensateur plan.",
  aRetenir: "Une équipotentielle relie les points de même potentiel ; elle est perpendiculaire aux lignes de champ. Le potentiel baisse dans le sens du champ E. U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub>, et le travail de la force électrique sur une charge q qui va de A à B vaut W<sub>AB</sub> = q·U<sub>AB</sub> : il ne dépend pas du chemin suivi. Entre les armatures d'un condensateur plan, le champ est uniforme : E = U/d, et les équipotentielles sont des plans parallèles aux armatures, régulièrement espacés.",
  piege: "V = 0 ne veut pas dire E = 0 : entre deux charges opposées, au milieu, V = 0 mais le champ y est intense, dirigé de + vers −. Le travail est nul le long d'une équipotentielle (la force est perpendiculaire au déplacement), pas forcément ailleurs. Et le potentiel n'est pas l'énergie potentielle : E<sub>p</sub> = q·V.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(660, Math.round(w * 1.48)) : Math.round(w * 0.94); });
    var KC = 9.0e9, DCOND = 0.05;
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var mode = k.select("Situation", [["2q", "Deux charges ponctuelles"], ["cond", "Condensateur plan (d = 5 cm)"]], "2q", function(){ show(); reset(); });
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 4, "nC", stop);
    var q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, -4, "nC", stop);
    var uc = k.slider("Tension entre les armatures U", 10, 200, 10, 100, "V", stop);
    var qt = k.slider("Charge q qui va de A à B", -5, 5, 0.5, 1, "nC", stop);
    var demo = D.demo(k, function(){ reset(); });
    var ro = k.readouts(["V en A (sonde)", "V en B", "U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub>", "Travail W<sub>AB</sub> = q·U<sub>AB</sub>", "Champ E en A"]);
    var nt = k.note("", "");
    function ctlOf(s){ return s.el.closest ? s.el.closest(".ctl") : s.el.parentNode; }
    function show(){ var two = mode.value !== "cond"; ctlOf(q1).style.display = two ? "" : "none"; ctlOf(q2).style.display = two ? "" : "none"; ctlOf(uc).style.display = two ? "none" : ""; }
    var st = {T:0, dt:0, drag:null, A:null, B:null, hist:[], off:null, key:"", touched:false}, G = null;
    function cond(){ return mode.value === "cond"; }
    /* points de départ (en mètres) */
    function reset(keep){ st.dt = 0; if (!keep) st.hist = []; if (cond()){ st.A = [-0.017, -0.011]; st.B = [0.016, 0.006]; } else { st.A = [0, 0.62]; st.B = [-0.78, -0.3]; } st.Vt = null; }
    reset(); show();
    function chs(){ return [[-0.5, 0, q1.value], [0.5, 0, q2.value]]; }
    function V(x, y){
      if (cond()){ var u = D.clamp((x + DCOND / 2) / DCOND, 0, 1); return uc.value * (1 - u); }   /* armature + à gauche (V = U), − à droite (0 V) */
      var s = 0; chs().forEach(function(z){ if (z[2]) s += KC * z[2] * 1e-9 / Math.max(Math.hypot(x - z[0], y - z[1]), 0.03); }); return s;
    }
    function Ef(x, y){
      if (cond()) return [uc.value / DCOND, 0];
      var ex = 0, ey = 0; chs().forEach(function(z){ if (!z[2]) return; var dx = x - z[0], dy = y - z[1], r = Math.max(Math.hypot(dx, dy), 0.03), a = KC * z[2] * 1e-9 / (r * r * r); ex += a * dx; ey += a * dy; }); return [ex, ey];
    }
    /* pas des équipotentielles : environ k·q/(1,8 m), arrondi à une valeur simple */
    function step(){ if (cond()) return uc.value / 10; var qm = Math.max(Math.abs(q1.value), Math.abs(q2.value)); if (!qm) return 10; var t = qm * 5, L = [1, 2, 2.5, 5, 10, 15, 20, 25, 50], b = L[0]; L.forEach(function(v){ if (Math.abs(v - t) < Math.abs(b - t)) b = v; }); return b; }
    function f1(v){ return S.fmt(v, Math.abs(v) < 100 ? 1 : 0); }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var a = G.w2s(st.A), b = G.w2s(st.B), hit = Math.hypot(p.x - a[0], p.y - a[1]) < 22 ? "A" : Math.hypot(p.x - b[0], p.y - b[1]) < 22 ? "B" : null;
      if (type === "move"){ c.cv.style.cursor = hit ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = hit; if (hit){ demo.stop(); st.touched = true; } }
      if ((type === "down" || type === "drag") && st.drag){ var w = G.s2w(p.x, p.y); w[0] = D.clamp(w[0], G.x0, G.x1); w[1] = D.clamp(w[1], G.y0, G.y1); if (st.drag === "A" && Math.hypot(w[0] - st.A[0], w[1] - st.A[1]) > 0.08) st.brk = true; st[st.drag] = w; k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* carte (fond teinté, équipotentielles, lignes de champ) dessinée une fois dans un canevas hors écran */
    function buildMap(L, dk){
      var dpr = c.cv.width / c.W, cv = document.createElement("canvas"); cv.width = Math.round(L.fw * dpr); cv.height = Math.round(L.fh * dpr);
      var g = cv.getContext("2d"); g.scale(dpr, dpr);
      var dV = step(), cs = 4, nx = Math.ceil(L.fw / cs) + 1, ny = Math.ceil(L.fh / cs) + 1, Vg = [], i, j;
      var RED = dk ? [255, 122, 122] : [200, 55, 45], BLU = dk ? [106, 168, 255] : [26, 95, 168];
      for (j = 0; j < ny; j++){ var row = []; for (i = 0; i < nx; i++){ var w = L.s2w(L.fx + i * cs, L.fy + j * cs); row.push(V(w[0], w[1])); } Vg.push(row); }
      /* fond : teinte douce rouge (V > 0) ou bleue (V < 0) */
      var Vs = cond() ? uc.value : 5 * dV;
      var tc = document.createElement("canvas"); tc.width = nx; tc.height = ny; var tg = tc.getContext("2d"), im = tg.createImageData(nx, ny);
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++){ var v = Vg[j][i], t = Math.tanh((cond() ? v - uc.value / 2 : v) / Vs), cl = t > 0 ? RED : BLU, o = (j * nx + i) * 4; im.data[o] = cl[0]; im.data[o + 1] = cl[1]; im.data[o + 2] = cl[2]; im.data[o + 3] = Math.round(255 * Math.abs(t) * (dk ? 0.16 : 0.13)); }
      tg.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(tc, 0, 0, nx * cs, ny * cs);
      /* équipotentielles : carrés marchants avec interpolation linéaire */
      var lev = [], n0 = cond() ? 0 : -10, n1 = 10; for (var m = n0; m <= n1; m++) lev.push(m * dV);
      lev = lev.filter(function(lv){ return cond() || Math.abs(lv) <= 100.001; });
      lev.forEach(function(lv){
        if (cond() && (lv <= 0 || lv >= uc.value)) return;
        var col = Math.abs(lv) < 1e-9 ? (dk ? "rgba(200,210,225,.75)" : "rgba(95,107,122,.85)") : (cond() ? (dk ? "rgba(244,197,66,.95)" : "rgba(180,83,9,.85)") : "rgba(" + (lv > 0 ? RED : BLU).join(",") + ",.9)");
        g.strokeStyle = col; g.lineWidth = Math.abs(lv) < 1e-9 ? 1.4 : 1.7; g.setLineDash(Math.abs(lv) < 1e-9 ? [5, 4] : []); g.beginPath();
        for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++){
          var a = Vg[j][i] - lv, b = Vg[j][i + 1] - lv, cc = Vg[j + 1][i + 1] - lv, d = Vg[j + 1][i] - lv, P = [];
          if ((a > 0) !== (b > 0)) P.push([i + a / (a - b), j]);
          if ((b > 0) !== (cc > 0)) P.push([i + 1, j + b / (b - cc)]);
          if ((d > 0) !== (cc > 0)) P.push([i + d / (d - cc), j + 1]);
          if ((a > 0) !== (d > 0)) P.push([i, j + a / (a - d)]);
          if (P.length >= 2){ g.moveTo(P[0][0] * cs, P[0][1] * cs); g.lineTo(P[1][0] * cs, P[1][1] * cs); if (P.length === 4){ g.moveTo(P[2][0] * cs, P[2][1] * cs); g.lineTo(P[3][0] * cs, P[3][1] * cs); } }
        }
        g.stroke(); g.setLineDash([]);
      });
      /* lignes de champ */
      var fl = [];
      if (cond()){ var nl = 7; for (i = 0; i < nl; i++){ var yy = L.y0 + (L.y1 - L.y0) * (i + 0.5) / nl; fl.push([[-DCOND / 2, yy], [DCOND / 2, yy]]); } }
      else {
        var C = chs().filter(function(z){ return z[2]; }), r0 = 15 / L.s, ds = 3 / L.s;
        C.forEach(function(z, ci){ var n = Math.max(2, Math.round(2.4 * Math.abs(z[2]))), o = C[1 - ci], base = o ? Math.atan2(o[1] - z[1], o[0] - z[0]) : 0, sg = z[2] > 0 ? 1 : -1;
          for (var jj = 0; jj < n; jj++){ var an = base + 2 * Math.PI * (jj + 0.5) / n, x = z[0] + r0 * Math.cos(an), y = z[1] + r0 * Math.sin(an), pts = [[x, y]], hitOpp = false;
            for (var it = 0; it < 900; it++){ var e = Ef(x, y), en = Math.hypot(e[0], e[1]); if (en < 1e-3) break; x += sg * e[0] / en * ds; y += sg * e[1] / en * ds; pts.push([x, y]);
              if (x < L.x0 - 0.05 || x > L.x1 + 0.05 || y < L.y0 - 0.05 || y > L.y1 + 0.05) break;
              var stp = false; C.forEach(function(q){ if (q[2] * sg < 0 && Math.hypot(x - q[0], y - q[1]) < 12 / L.s) stp = true; }); if (stp){ hitOpp = true; break; } }
            if (sg < 0 && hitOpp) continue; if (sg < 0) pts.reverse(); fl.push(pts); } });
      }
      var lc = dk ? "rgba(190,205,225,.55)" : "rgba(60,72,90,.5)";
      fl.forEach(function(pts){ var sp = pts.map(function(q){ var s2 = L.w2s(q); return [s2[0] - L.fx, s2[1] - L.fy]; });
        g.strokeStyle = lc; g.lineWidth = 1.1; g.beginPath(); sp.forEach(function(q, ii){ if (ii) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
        var tot = 0; for (i = 1; i < sp.length; i++) tot += Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); if (tot < 40) return;
        var acc = 0; for (i = 1; i < sp.length; i++){ var l = Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); if (acc + l >= tot * 0.42){ var an2 = Math.atan2(sp[i][1] - sp[i - 1][1], sp[i][0] - sp[i - 1][0]); g.save(); g.translate(sp[i][0], sp[i][1]); g.rotate(an2); g.fillStyle = lc; g.beginPath(); g.moveTo(5, 0); g.lineTo(-4, -3.6); g.lineTo(-4, 3.6); g.closePath(); g.fill(); g.restore(); break; } acc += l; } });
      /* étiquettes de quelques équipotentielles, le long d'une ligne horizontale */
      var labs = [], yl = cond() ? L.fy + 46 : L.w2s([0, -0.62])[1];
      if (yl < L.fy + L.fh - 10){ var jl = Math.round((yl - L.fy) / cs), lastX = -99, done = {};
        for (i = 0; i < nx - 1; i++){ lev.forEach(function(lv){ if (cond() && (lv <= 0 || lv >= uc.value)) return; var a = Vg[jl] ? Vg[jl][i] - lv : 0, b = Vg[jl] ? Vg[jl][i + 1] - lv : 0; if ((a > 0) !== (b > 0)){ var xx = (i + a / (a - b)) * cs; if (xx - lastX > 40 && xx > 22 && xx < L.fw - 22 && !done[lv]){ labs.push([xx, yl - L.fy, lv]); lastX = xx; done[lv] = 1; } } }); } }
      return {cv:cv, labs:labs, dV:dV, Vg:Vg, nx:nx, ny:ny, cs:cs};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, dk = D.dk(ctx), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var VA = V(st.A[0], st.A[1]), VB = V(st.B[0], st.B[1]), U = VA - VB, Wab = qt.value * U, eA = Ef(st.A[0], st.A[1]), EA = Math.hypot(eA[0], eA[1]);
      /* carte du haut */
      var th = hdrThree(ctx, W, ["V_A = −1500 V"], ["U_{AB} = −1500 V · W_{AB} = q·U_{AB} = −7500 nJ"], ["le long d'une équipotentielle : V constant", "dans le sens de E : V baisse"]);
      var ch = hdrDraw(ctx, W, th, "V_A = " + f1(VA) + " V", "U_{AB} = " + f1(U) + " V · W_{AB} = q·U_{AB} = " + f1(Wab) + " nJ", st.msg);
      /* zones */
      var gh = mob ? 112 : Math.max(96, Math.round(H * 0.2)), fx = 10, fy = 10 + ch + 10, fw = W - 20, fh = H - fy - 20 - gh;
      D.card(ctx, fx, fy, fw, fh, {fill:"rgba(255,255,255,.92)"});
      var s, cx = fx + fw / 2, cy = fy + fh / 2;
      if (cond()) s = Math.min((fw - 120) / DCOND, (fh - 30) / 0.04); else s = Math.min(fw / 2.5, fh / 1.75);
      function w2s(q){ return [cx + q[0] * s, cy - q[1] * s]; } function s2w(x, y){ return [(x - cx) / s, (cy - y) / s]; }
      var x0 = cond() ? -DCOND / 2 + 3 / s : -(fw / 2 - 26) / s, x1 = -x0, y0 = -(fh / 2 - (cond() ? 40 : 22)) / s, y1 = -y0;
      G = {w2s:w2s, s2w:s2w, x0:x0, x1:x1, y0:y0, y1:y1};
      var L = {fx:fx, fy:fy, fw:fw, fh:fh, s:s, w2s:w2s, s2w:s2w, x0:cond() ? -DCOND / 2 : x0, x1:cond() ? DCOND / 2 : x1, y0:y0, y1:y1};
      st.A = [D.clamp(st.A[0], x0, x1), D.clamp(st.A[1], y0, y1)]; st.B = [D.clamp(st.B[0], x0, x1), D.clamp(st.B[1], y0, y1)];
      var key = [mode.value, q1.value, q2.value, uc.value, fw, fh, c.cv.width, dk].join("|");
      if (st.key !== key){ st.key = key; st.off = buildMap(L, dk); }
      ctx.save(); if (cond()){ ctx.beginPath(); ctx.rect(fx, fy + 30, fw, fh - 60); } else D.rr(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 11); ctx.clip(); ctx.drawImage(st.off.cv, fx, fy, fw, fh); ctx.restore();
      var dV = st.off.dV;
      /* équipotentielle suivie par la sonde (phases « V constant ») : surlignée */
      if (demo.on && st.eq && st.Vt != null){ var O = st.off, lv0 = st.Vt, segs = []; for (var jj = 0; jj < O.ny - 1; jj++) for (var ii2 = 0; ii2 < O.nx - 1; ii2++){
          var a0 = O.Vg[jj][ii2] - lv0, b0 = O.Vg[jj][ii2 + 1] - lv0, c0 = O.Vg[jj + 1][ii2 + 1] - lv0, d0 = O.Vg[jj + 1][ii2] - lv0, P = [];
          if ((a0 > 0) !== (b0 > 0)) P.push([ii2 + a0 / (a0 - b0), jj]); if ((b0 > 0) !== (c0 > 0)) P.push([ii2 + 1, jj + b0 / (b0 - c0)]); if ((d0 > 0) !== (c0 > 0)) P.push([ii2 + d0 / (d0 - c0), jj + 1]); if ((a0 > 0) !== (d0 > 0)) P.push([ii2, jj + a0 / (a0 - d0)]);
          if (P.length >= 2) segs.push(P); }
        ctx.save(); ctx.beginPath(); ctx.rect(fx + 1, fy + (cond() ? 30 : 26), fw - 2, fh - (cond() ? 60 : 30)); ctx.clip(); ctx.lineCap = "round";
        ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); segs.forEach(function(P){ ctx.moveTo(fx + P[0][0] * O.cs, fy + P[0][1] * O.cs); ctx.lineTo(fx + P[1][0] * O.cs, fy + P[1][1] * O.cs); if (P.length === 4){ ctx.moveTo(fx + P[2][0] * O.cs, fy + P[2][1] * O.cs); ctx.lineTo(fx + P[3][0] * O.cs, fy + P[3][1] * O.cs); } }); ctx.stroke();
        ctx.restore(); }
      st.off.labs.forEach(function(l){ D.tag(ctx, (l[2] > 0 ? "+" : "") + S.fmt(l[2], l[2] % 1 ? 1 : 0) + " V", fx + l[0], fy + l[1], {s:11, c:l[2] > 0 ? "#a3271f" : l[2] < 0 ? D.BLUE : D.MUT}); });
      var a = w2s(st.A), b = w2s(st.B), ta = "A : " + f1(VA) + " V", taw = D.tagW(ctx, ta, {s:12});
      /* flèche E en A : raccourcie pour rester dans le cadre (pointe et lettre « E ») */
      var eux = EA > 1e-6 ? eA[0] / EA : 0, euy = EA > 1e-6 ? -eA[1] / EA : 0, eL = 44, inC = function(x, y, m){ return x > fx + m && x < fx + fw - m && y > fy + m && y < fy + fh - m; };
      while (eL > 16 && !inC(a[0] + eux * (eL + 13), a[1] + euy * (eL + 13), 8)) eL -= 2;
      /* pastille de A : sous la sonde de préférence, jamais sur la flèche E, la sonde ou la légende */
      var hang = Math.atan2((a[1] < fy + 66 ? 1 : -1) * 0.68, (a[0] > fx + fw - 66 ? -1 : 1) * 0.73), hux = Math.cos(hang), huy = Math.sin(hang), cands = [[a[0], a[1] + 26], [a[0] - taw / 2 - 14, a[1] + 4], [a[0] + taw / 2 + 14, a[1] + 4], [a[0] - taw / 2 - 10, a[1] - 24], [a[0] + taw / 2 + 10, a[1] - 24], [a[0], a[1] - 30], [a[0], a[1] + 50], [a[0] - taw / 2 - 12, a[1] + 30], [a[0] + taw / 2 + 12, a[1] + 30]], tax = cands[0][0], tay = cands[0][1];
      function hitR(cx0, cy0){ var hw = taw / 2 + 4, hh2 = 15, j, n = 0; if (!inC(cx0 - hw, cy0 - hh2, 2) || !inC(cx0 + hw, cy0 + hh2, 2)) n += 5; if (cx0 - hw < fx + 220 && cy0 - hh2 < fy + 26) n += 3;
        for (j = 0; j <= 12; j++){ var t = j / 12, px = a[0] + eux * (eL + 14) * t, py = a[1] + euy * (eL + 14) * t, qx = a[0] + hux * 62 * t, qy = a[1] + huy * 62 * t; if (Math.abs(px - cx0) < hw && Math.abs(py - cy0) < hh2) n++; if (Math.abs(qx - cx0) < hw + 3 && Math.abs(qy - cy0) < hh2 + 3) n++; } return n; }
      var best = 1e9; for (var ci = 0; ci < cands.length; ci++){ var sc = hitR(cands[ci][0], cands[ci][1]) + ci * 0.01; if (sc < best){ best = sc; tax = cands[ci][0]; tay = cands[ci][1]; } }
      tax = D.clamp(tax, fx + taw / 2 + 4, fx + fw - taw / 2 - 4); tay = D.clamp(tay, fy + 14, fy + fh - 14);
      var tb = "B : " + f1(VB) + " V", tbw = D.tagW(ctx, tb, {s:12}), tbx = D.clamp(b[0], fx + tbw / 2 + 4, fx + fw - tbw / 2 - 4), tby = b[1] + (b[1] > fy + fh - 30 ? -20 : 20);
      function clash(x, y, w){ return [[tax, tay, taw], [tbx, tby, tbw], [a[0], a[1], 16], [b[0], b[1], 16]].some(function(r){ return Math.abs(r[0] - x) < (r[2] + w) / 2 + 2 && Math.abs(r[1] - y) < 22; }); }
      D.line(ctx, [a, b], "rgba(91,33,182,.55)", 1.6, [5, 4]);
      /* sources : charges ou armatures */
      if (cond()){ var xa = w2s([-DCOND / 2, 0])[0], xb = w2s([DCOND / 2, 0])[0], pt = fy + 30, pb = fy + fh - 30;
        [[xa, D.RED, "+", "V = " + S.fmt(uc.value, 0) + " V"], [xb, D.BLUE, "−", "0 V"]].forEach(function(p, ii){ var px = p[0] - 5 + (ii ? 1 : -1) * 4;
          ctx.fillStyle = D.lin(ctx, px, 0, px + 10, 0, [[0, "#8f9aa6"], [0.5, "#eef2f6"], [1, "#6d7884"]]); D.rr(ctx, px, pt, 10, pb - pt, 3); ctx.fill();
          ctx.strokeStyle = p[1]; ctx.lineWidth = 2; D.rr(ctx, px, pt, 10, pb - pt, 3); ctx.stroke();
          for (var jj = 0; jj < 6; jj++) if (jj !== 2 && jj !== 3) D.T(ctx, p[2], p[0] + (ii ? 1 : -1) * 20, pt + 12 + jj * (pb - pt - 24) / 5, {s:14, w:800, c:p[1]});
          var tw0 = D.tagW(ctx, p[3], {s:11}); D.tag(ctx, p[3], D.clamp(p[0] + (ii ? 1 : -1) * 24, fx + tw0 / 2 + 3, fx + fw - tw0 / 2 - 3), fy + fh / 2, {s:11, c:p[1]}); });
        var yd = fy + fh - 13; D.arrow(ctx, (xa + xb) / 2 - 30, yd, xa + 2, yd, D.MUT, 1.2, 6); D.arrow(ctx, (xa + xb) / 2 + 30, yd, xb - 2, yd, D.MUT, 1.2, 6);
        D.T(ctx, "d = 5 cm", (xa + xb) / 2, yd, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      } else chs().forEach(function(z, ii){ var p = w2s(z), col = z[2] > 0 ? D.RED : z[2] < 0 ? D.BLUE : "#8a95a3"; D.shadow(ctx, p[0] + 2, p[1] + 14, 13, 4, 0.2); D.ball(ctx, p[0], p[1], 12, col); D.raw(ctx, function(){ D.T(ctx, z[2] > 0 ? "+" : z[2] < 0 ? "−" : "0", p[0], p[1] + 1, {s:15, w:800, c:"#ffffff"}); });
        var ql = (ii ? "q₂ = " : "q₁ = ") + S.fmt(z[2], 1) + " nC", qw = D.tagW(ctx, ql, {s:11}), ty = p[1] + 27; if (clash(p[0], ty, qw)) ty = p[1] - 27; if (clash(p[0], ty, qw)) ty = p[1] + 27;
        D.tag(ctx, (ii ? "q₂ = " : "q₁ = ") + S.fmt(z[2], 1) + " nC", p[0], ty, {s:11, c:z[2] > 0 ? "#a3271f" : z[2] < 0 ? D.BLUE : D.MUT}); });
      /* segment A → B */
      /* point B */
      D.ball(ctx, b[0], b[1], 6.5, "#6236c4");
      D.tag(ctx, tb, tbx, tby, {s:12, c:"#5b21b6"});
      /* sonde A : pointe et manche */
      ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(hang);
      ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#3a4656"], [0.5, "#7d8896"], [1, "#222a35"]]); D.rr(ctx, 12, -4.5, 46, 9, 4); ctx.fill();
      ctx.fillStyle = "#c8372d"; ctx.fillRect(48, -4.5, 6, 9);
      ctx.fillStyle = "#9aa4b1"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -2.6); ctx.lineTo(13, 2.6); ctx.closePath(); ctx.fill(); ctx.restore();
      D.ball(ctx, a[0], a[1], 4, D.INK);
      /* vecteur champ en A (perpendiculaire à l'équipotentielle) */
      if (EA > 1e-6){ D.arrow(ctx, a[0], a[1], a[0] + eux * eL, a[1] + euy * eL, D.GREEN, 2.8, 10); var elx = a[0] + eux * (eL + 12), ely = a[1] + euy * (eL + 12);
        if (ely > fy + 10 && ely < fy + fh - 10 && elx > fx + 10 && elx < fx + fw - 10) if (cond() || !chs().some(function(z){ var q = w2s(z); return z[2] && Math.hypot(elx - q[0], ely - q[1]) < 30; })) D.T(ctx, "E", elx, ely, {s:14, w:800, c:D.GREEN, halo:"#ffffff"}); }
      D.tag(ctx, ta, tax, tay, {s:12, c:D.INK});
      if (!mob && !demo.on && !st.touched) D.T(ctx, "attrape la sonde A ou le point B", fx + fw - 10, fy + 16, {s:11, w:700, a:"right", c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "équipotentielles tous les " + S.fmt(dV, dV % 1 ? 1 : 0) + " V", fx + 10, fy + 16, {s:11, w:800, a:"left", c:D.MUT, halo:"#ffffff"});
      /* graphique : potentiel lu par la sonde au cours du temps */
      var gx = 10, gy = fy + fh + 10, gw = W - 20;
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 48, gr2 = gx + gw - 14, gt = gy + 30, gb = gy + gh - 14, vm = Math.abs(VA), span = 10; st.hist.forEach(function(q){ vm = Math.max(vm, Math.abs(q[1])); }); var NV = [20, 40, 60, 80, 100, 150, 200, 300, 500, 1000, 2000]; for (var ni = 0; ni < NV.length && NV[ni] < vm * 1.08; ni++); vm = NV[Math.min(ni, NV.length - 1)];
      var vmin = cond() ? 0 : -vm, vmax = cond() ? uc.value : vm;
      function GY(v){ return gb - (D.clamp(v, vmin, vmax) - vmin) / (vmax - vmin) * (gb - gt); }
      D.T(ctx, "potentiel lu par la sonde A (V)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      [vmin, cond() ? uc.value / 2 : 0, vmax].forEach(function(v){ var y = GY(v); ctx.strokeStyle = "rgba(120,135,160,.18)"; ctx.beginPath(); ctx.moveTo(gl, y + 0.5); ctx.lineTo(gr2, y + 0.5); ctx.stroke(); D.T(ctx, S.fmt(v, 0), gl - 5, y, {s:11, w:700, c:D.MUT, a:"right"}); });
      var hs = st.hist; if (hs.length > 1){ ctx.save(); ctx.beginPath(); ctx.rect(gl, gt - 3, gr2 - gl, gb - gt + 6); ctx.clip(); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); hs.forEach(function(q, j){ var x = gr2 - (st.T - q[0]) / span * (gr2 - gl), y = GY(q[1]); if (!j || q[2]) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore(); }
      D.ball(ctx, gr2, GY(VA), 5, D.INK);
      /* lectures */
      ro.set(0, f1(VA) + " V"); ro.set(1, f1(VB) + " V"); ro.set(2, f1(U) + " V"); ro.set(3, f1(Wab) + " nJ"); ro.set(4, S.fmt(EA, 0) + " V/m");
      var near = !cond() && [st.A, st.B].some(function(P){ return chs().some(function(z){ return z[2] && Math.hypot(P[0] - z[0], P[1] - z[1]) < 0.05; }); });
      nt.set((near ? "<b>Attention :</b> un point est presque sur une charge ponctuelle (r → 0) : V et E y deviennent immenses, les valeurs sont limitées à r = 3 cm. Éloigne-le. " : "") + "W<sub>AB</sub> = q·U<sub>AB</sub> = " + S.fmt(qt.value, 1) + " nC × " + (U < 0 ? "(" + f1(U) + " V)" : f1(U) + " V") + " = " + f1(Wab) + " nJ : " + (Math.abs(Wab) < 0.05 ? "travail quasi nul, A et B sont presque sur la même équipotentielle." : Wab > 0 ? "travail moteur : la force électrique fournit de l'énergie à la charge qui va de A vers B." : "travail résistant, il faut fournir de l'énergie pour amener la charge de A vers B.") + (cond() ? " Champ uniforme : E = U/d = " + S.fmt(uc.value, 0) + " V / 0,05 m = " + S.fmt(uc.value / DCOND, 0) + " V/m." : ""), near ? "warn" : "");
    }
    k.draw(render);
    /* démonstration : la sonde suit une équipotentielle (V constant), puis une ligne de champ (V baisse), puis à nouveau une équipotentielle */
    function moveEq(dt, sp){ var e = Ef(st.A[0], st.A[1]), en = Math.hypot(e[0], e[1]); if (en < 1e-9) return; if (st.Vt == null) st.Vt = V(st.A[0], st.A[1]);
      st.A[0] += -e[1] / en * sp * dt; st.A[1] += e[0] / en * sp * dt;
      for (var it = 0; it < 3; it++){ var e2 = Ef(st.A[0], st.A[1]), n2 = e2[0] * e2[0] + e2[1] * e2[1]; if (n2 < 1e-9) break; var dv = V(st.A[0], st.A[1]) - st.Vt; st.A[0] += dv * e2[0] / n2; st.A[1] += dv * e2[1] / n2; } }
    function moveE(dt, sp){ var e = Ef(st.A[0], st.A[1]), en = Math.hypot(e[0], e[1]); if (en < 1e-9) return; st.A[0] += e[0] / en * sp * dt; st.A[1] += e[1] / en * sp * dt; st.Vt = null; }
    var lp = k.loop(function(dt){
      st.T += dt; dt = Math.min(dt, 0.05);
      if (demo.on && G){ st.dt += dt; var cyc = st.dt % 12, cd = cond(), sp = cd ? 0.012 : 0.32;
        if (cyc < dt * 1.5){ reset(true); st.dt = dt; st.brk = true; }
        if (cyc < 3.5){ st.eq = true; moveEq(dt, cd ? 0.005 : -0.16); st.msg = "le long d'une équipotentielle : V constant"; }
        else if (cyc < 5.5){ st.eq = false; moveE(dt, cd ? 0.008 : 0.075); st.msg = "dans le sens de E : V baisse"; st.Vt = null; }
        else if (cyc < 10){ st.eq = true; moveEq(dt, cd ? -0.0045 : 0.25); st.msg = "le long d'une équipotentielle : V constant"; }
        else { st.msg = ""; st.eq = false; }
        var near = !cd && chs().some(function(z){ return z[2] && Math.hypot(st.A[0] - z[0], st.A[1] - z[1]) < 0.16; });
        if (near || st.A[0] < G.x0 || st.A[0] > G.x1 || st.A[1] < G.y0 || st.A[1] > G.y1){ st.A = [D.clamp(st.A[0], G.x0, G.x1), D.clamp(st.A[1], G.y0, G.y1)]; if (near) st.dt = Math.max(st.dt, Math.floor(st.dt / 12) * 12 + 10.5); }
      } else st.msg = "";
      st.hist.push([st.T, V(st.A[0], st.A[1]), st.brk]); st.brk = false; while (st.hist.length && st.T - st.hist[0][0] > 10.2) st.hist.shift(); if (st.hist[0][0] > st.T - 10.1) st.hist.unshift([st.T - 10.15, st.hist[0][1]]);
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c09-accelerateur", ch: "c09", tag: "Accélérateur",
  titre: "Accélérateur de particules : de la tension à la vitesse",
  resume: "Tension → énergie cinétique et vitesse ; limite de la formule classique.",
  but: "Choisis une particule et règle la tension d'accélération (U = 10<sup>x</sup> volts). Compare la vitesse « classique » √(2qU/m) avec la vitesse réelle. À partir de quelle tension l'électron pose-t-il problème ?",
  aRetenir: "Une charge q accélérée depuis le repos par une tension U gagne l'énergie cinétique E<sub>c</sub> = q·U, donc v = √(2qU/m) (formule classique). Un électron accéléré par 1 V gagne 1 eV = 1,6·10⁻¹⁹ J. À grande tension, la vitesse approche celle de la lumière sans jamais l'atteindre.",
  piege: "Doubler U ne double pas v : v ∝ √U (il faut 4 fois plus de tension pour doubler la vitesse). Et la formule ½mv² = qU ne marche plus au-delà de quelques dizaines de kV pour un électron (vitesse proche de c) : la vitesse réelle est inférieure.",
  build: function(k, S){
    var sc0 = k.canvas(150), c = k.canvas(0, {ratio: 0.5});
    var part = k.seg("Particule", [["e", "Électron"], ["p", "Proton"], ["a", "Particule α"]], "e");
    var x = k.slider("Exposant x : U = 10^x volts", 1, 6.3, 0.05, 3, "");
    var ro = k.readouts(["Tension U", "Énergie cinétique", "Vitesse (formule classique)", "Vitesse réelle", "v / c (réelle)"]);
    var nt = k.note("", "");
    function P(){ return part.value === "e" ? {m: ME, q: QE, n: "électron"} : part.value === "p" ? {m: MP, q: QE, n: "proton"} : {m: MA, q: 2 * QE, n: "particule α"}; }
    function vcl(p, U){ return Math.sqrt(2 * p.q * U / p.m); }
    function vrel(p, U){ var g = 1 + p.q * U / (p.m * C0 * C0); return C0 * Math.sqrt(1 - 1 / (g * g)); }
    var ph = 0;
    var lp = k.loop(function(dt){ ph = (ph + dt / 3.2) % 1; k.redraw(); }); lp.play();
    function scene(p, U){
      var pal = S.draw.palette, ctx = sc0.ctx, W = sc0.W, H = sc0.H, ay = H / 2 + 6;
      sc0.clear(); P5x.sky(sc0, "#eef3fa", "#f9fbfe");
      var vc = vcl(p, U), vr = vrel(p, U), beta = vr / C0;
      var gx0 = W * 0.2, gx1 = W * 0.4;
      /* tube */
      P5x.rr(ctx, 14, ay - 22, W - 28, 44, 20); ctx.fillStyle = "#dfe8f3"; ctx.fill(); ctx.strokeStyle = "#9aa6b6"; ctx.lineWidth = 2; ctx.stroke();
      /* plaques */
      ctx.fillStyle = pal.red; ctx.fillRect(gx0 - 4, ay - 34, 8, 68); ctx.fillStyle = pal.acc; ctx.fillRect(gx1 - 4, ay - 34, 8, 68);
      ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(gx0 - 1.5, ay - 6, 3, 12); ctx.fillRect(gx1 - 1.5, ay - 6, 3, 12);
      S.draw.text(sc0, "+", gx0, ay - 44, {size: 15, color: pal.red}); S.draw.text(sc0, "−", gx1, ay - 44, {size: 15, color: pal.acc});
      /* champ */
      for (var i = 1; i < 4; i++){ S.draw.arrow(sc0, gx0 + 8, ay - 26 + i * 13, gx1 - 8, ay - 26 + i * 13, "rgba(192,50,29,.35)", 1.6); }
      /* particule : accélère entre les plaques puis file à vitesse constante (largeur de traînée ∝ v/c) */
      var px, trail;
      var tpar = ph * 1.0;
      if (tpar < 0.35){ var u = tpar / 0.35; px = gx0 - 40 + (gx1 - gx0 + 40) * u * u; trail = 0.15 + 0.85 * u * beta; }
      else { px = gx1 + (W - 40 - gx1) * ((tpar - 0.35) / 0.65) * (0.25 + 0.75 * Math.min(1, Math.sqrt(beta) * 1.1)); trail = beta; }
      var tl = 6 + 90 * Math.min(1, trail * 1.2);
      var gr = ctx.createLinearGradient(px - tl, 0, px, 0); gr.addColorStop(0, "rgba(31,75,158,0)"); gr.addColorStop(1, "rgba(31,75,158,.55)");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(px - tl, ay); ctx.lineTo(px, ay - 6); ctx.lineTo(px, ay + 6); ctx.closePath(); ctx.fill();
      S.draw.glow(sc0, px, ay, 20, p.n === "électron" ? "#2f7fd1" : "#c26a0c", 0.5);
      P5x.ball(sc0, px, ay, p.n === "électron" ? 5 : 8, p.n === "électron" ? "#2f7fd1" : p.n === "proton" ? "#c0321d" : "#8a5ac4");
      S.draw.display(sc0, (U >= 1000 ? S.fmt(U / 1000, 1) + " kV" : S.fmt(U, 0) + " V"), (gx0 + gx1) / 2, 28, {w: 96, h: 32, size: 13});
      S.draw.label(sc0, "v = " + S.fmt(beta, 4) + " c" + (beta > 0.1 ? "  (relativiste)" : ""), W - 16, H - 14, {color: beta > 0.1 ? pal.red : pal.acc, size: 12, align: "right"});
      S.draw.label(sc0, p.n + " : Ec = q·U = " + S.sci(p.q * U / QE, 2) + " eV", 18, H - 14, {color: pal.ink, size: 12, align: "left"});
    }
    k.draw(function(){
      c.clear(); var pal = S.draw.palette, ctx = c.ctx, p = P(), U = Math.pow(10, x.value);
      scene(p, U);
      var ax = S.draw.axes(c, {x0: 1, x1: 6.3, y0: 0, y1: 1.5, xl: "x (U = 10^x V)", yl: "v / c", stepX: 1, stepY: 0.25, l: 52});
      S.draw.fn(c, ax, function(xx){ return vcl(p, Math.pow(10, xx)) / C0; }, pal.red, 2.2, [6, 4]);
      S.draw.fn(c, ax, function(xx){ return vrel(p, Math.pow(10, xx)) / C0; }, pal.acc);
      S.draw.line(c, ax.X(1), ax.Y(1), ax.X(6.3), ax.Y(1), pal.amber, 1.5, [3, 3]); S.draw.text(c, "c", ax.X(6.2), ax.Y(1) - 10, {size: 13, color: pal.amber});
      S.draw.legend(c, [[pal.red, "formule classique", true], [pal.acc, "vitesse réelle"]], ax.X(1.45), ax.Y(1.45));
      var vc = vcl(p, U), vr = vrel(p, U);
      S.draw.line(c, ax.X(x.value), ax.Y(0), ax.X(x.value), ax.Y(1.5), pal.grey, 1.2, [4, 4]);
      if (vc / C0 < 1.5) S.draw.dot(c, ax.X(x.value), ax.Y(vc / C0), 5, pal.red);
      S.draw.dot(c, ax.X(x.value), ax.Y(vr / C0), 6, pal.acc);
      var EcJ = p.q * U;
      ro.set(0, U >= 1000 ? S.fmt(U / 1000, 1) + " kV" : S.fmt(U, 0) + " V"); ro.set(1, S.sci(EcJ, 2) + " J (" + S.sci(EcJ / QE, 2) + " eV)");
      ro.set(2, S.fmt(vc / 1000, 0) + " km/s" + (vc > C0 ? " (impossible !)" : "")); ro.set(3, S.fmt(vr / 1000, 0) + " km/s"); ro.set(4, S.fmt(vr / C0, 4));
      if (vc > C0) nt.set("La formule classique donne une vitesse supérieure à c : elle n'est plus valable. La vitesse réelle reste inférieure à c (relativité).", "bad");
      else if (vc > 0.1 * C0) nt.set("Vitesse supérieure à 10 % de c : l'écart entre la formule classique (" + S.fmt(vc / 1000, 0) + " km/s) et la valeur réelle (" + S.fmt(vr / 1000, 0) + " km/s) devient sensible.", "warn");
      else nt.set("Domaine classique : E<sub>c</sub> = q·U = ½·m·v², avec v ≈ " + S.fmt(vc / 1000, 0) + " km/s pour un " + p.n + " accéléré par " + S.fmt(U, 0) + " V. Les deux formules coïncident à moins de 1 %.", "ok");
    });
  }
});

SFA.sim({
  id: "p5-c09-rc", ch: "c09", tag: "Charge et décharge",
  titre: "Charge et décharge d'un condensateur : la constante de temps RC",
  resume: "Bascule l'interrupteur : les charges s'accumulent sur les armatures, la tension monte en 1 − e^(−t/τ), le courant s'effondre. Règle R et C pour atteindre une constante de temps donnée.",
  but: "Touche l'interrupteur du circuit pour charger puis décharger le condensateur. Regarde les charges s'accumuler sur les armatures et les courbes U_C(t) et I(t) se tracer. Glisse le curseur de lecture sur les graphes. Défis : règle R et C pour obtenir le comportement demandé.",
  aRetenir: "Charge : U<sub>C</sub> = E·(1 − e<sup>−t/τ</sup>) et I = (E − U<sub>C</sub>)/R décroît ; décharge : U<sub>C</sub> = U₀·e<sup>−t/τ</sup>. τ = R·C : à t = τ, on a atteint 63 % de la charge (ou il reste 37 %) ; après 5τ, on est à moins de 1 % de la valeur finale. Charge stockée Q = C·U, énergie ½·C·U².",
  piege: "Le condensateur ne se charge pas instantanément et le courant n'est pas constant : il est maximal (E/R) au début et tend vers 0. τ n'est pas la durée totale de la charge : il faut environ 5τ. Et aucune charge ne traverse l'isolant entre les armatures : le courant circule dans les fils.",
  build: function(k, S){
    var c = k.canvas(260), gu = k.canvas(160), gi = k.canvas(140);
    function restart(){ tt = 0; tc = null; hist = [[0, Uc, ((mode === "charge" ? E.value : 0) - Uc) / (R.value * 1e3)]]; }
    var R = k.slider("Résistance R", 1, 100, 1, 10, "kΩ", restart);
    var C = k.slider("Capacité C", 10, 1000, 10, 100, "µF", restart);
    var E = k.slider("Tension du générateur E", 1, 12, 0.5, 9, "V", restart);
    var ro = k.readouts(["τ = R·C", "t", "Tension U_C", "Courant I", "Charge Q = C·U_C", "Énergie ½·C·U_C²"]);
    var nt = k.note("", "");
    var Uc = 0, tt = 0, mode = "charge", hist = [[0, 0, 0]], flow = 0, tc = null, di = -1, won = [0, 0, 0];
    var DEF = [[1.0, "τ = 1,0 s", "τ = R·C = 1,0 s"], [0.4, "chargé à 99 % en 2,0 s", "5τ = 2,0 s, donc τ = 0,40 s"], [1 / Math.LN2, "U_C = 50 % de E à t = 1,0 s", "e^(−1/τ) = 0,5, donc τ = 1/ln 2 ≈ 1,44 s"]];
    function go(m){ mode = m; restart(); lp.play(); }
    k.button("Basculer l'interrupteur", function(){ go(mode === "charge" ? "decharge" : "charge"); }, true);
    k.button("Défi suivant", function(){ di = (di + 1) % 3; });
    var lp = k.loop(function(dt){
      var tau = R.value * 1e3 * C.value * 1e-6, ts = dt * Math.max(tau, 0.05) * 0.9;
      var Ef = mode === "charge" ? E.value : 0; Uc = Ef + (Uc - Ef) * Math.exp(-ts / tau); tt += ts;
      hist.push([tt, Uc, (Ef - Uc) / (R.value * 1e3)]); if (tt > 6 * tau) lp.pause();
      var Iv = (Ef - Uc) / (R.value * 1e3), Im = E.value / (R.value * 1e3); flow += Iv / Im * 90 * dt; k.redraw();
    });
    var SW = {x: 0, y: 0}, axU = null, axI = null;
    c.pointer(function(type, p){ if (type === "down" && Math.hypot(p.x - SW.x, p.y - SW.y) < 44) go(mode === "charge" ? "decharge" : "charge"); });
    function cursorDrag(ax){ return function(){ return ax() ? [{x: ax().X(tc === null ? Math.min(tt, 5 * tau0()) : tc), y: ax().T + 14, r: 40, set: function(px){ tc = P5.clamp(ax().ix(px), 0, Math.min(tt, 5 * tau0())); }}] : null; }; }
    function tau0(){ return R.value * 1e3 * C.value * 1e-6; }
    P5x.drag(gu, k, cursorDrag(function(){ return axU; })); P5x.drag(gi, k, cursorDrag(function(){ return axI; }));
    function polyAt(pts, s){ var L = 0, seg = []; for (var i = 0; i < pts.length - 1; i++){ var l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; }
      s = ((s % L) + L) % L; for (i = 0; i < seg.length; i++){ if (s <= seg[i]){ var f = s / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } s -= seg[i]; } return pts[0]; }
    function polyLen(pts){ var L = 0; for (var i = 0; i < pts.length - 1; i++) L += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); return L; }
    function at(t, col){ /* valeur interpolée de l'historique */ var h = hist, i = 0; while (i < h.length - 1 && h[i + 1][0] < t) i++; return h[i][col]; }
    go("charge");
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, tau = tau0();
      var Ef = mode === "charge" ? E.value : 0, Ee = E.value, I = (Ef - Uc) / (R.value * 1e3), Imax = Ee / (R.value * 1e3);
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, H, [[0, "#f8fafd"], [1, "#edf2f8"]]); ctx.fillRect(0, 0, W, H);
      var x1 = 34, x2 = 74, x3 = 112, x6 = W - 46, yt = 46, yb = H - 26, yc = (yt + yb) / 2, rw = Math.min(110, (x6 - x3) * 0.5), xr0 = x3 + (x6 - x3 - rw) / 2 + 10, xr1 = xr0 + rw;
      var wire = "#4b5563", lw = 2.6, c2y = yt + 44;
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* fils */
      S.draw.line(c, x1, yt, x2, yt, wire, lw); S.draw.line(c, x3, yt, xr0, yt, wire, lw); S.draw.line(c, xr1, yt, x6, yt, wire, lw);
      S.draw.line(c, x6, yt, x6, yc - 9, wire, lw); S.draw.line(c, x6, yc + 9, x6, yb, wire, lw); S.draw.line(c, x1, yb, x6, yb, wire, lw);
      S.draw.line(c, x2, c2y, x2, yb, wire, lw); S.draw.line(c, x1, yt, x1, yc - 12, wire, lw); S.draw.line(c, x1, yc + 3, x1, yb, wire, lw);
      /* générateur (symbole : grand trait = borne +) */
      S.draw.line(c, x1 - 16, yc - 12, x1 + 16, yc - 12, pal.red, 3); S.draw.line(c, x1 - 8, yc + 6 - 6, x1 + 8, yc + 6 - 6, "#13233a", 6);
      S.draw.text(c, "+", x1 + 22, yc - 18, {size: 13, color: pal.red});
      P5x.tag(c, "E = " + S.fmt(Ee, 1) + " V", x1 + 2, yc + 26, pal.red, {size: 11});
      /* interrupteur à deux positions : 1 = générateur (charge), 2 = court-circuit (décharge) */
      S.draw.dot(c, x2, yt, 4.5, "#13233a"); S.draw.dot(c, x2, c2y, 4.5, "#13233a"); S.draw.dot(c, x3, yt, 5, "#13233a");
      var tipY = mode === "charge" ? yt : c2y; S.draw.line(c, x3, yt, x2 + 3, tipY - (mode === "charge" ? 3 : 0), mode === "charge" ? pal.green : pal.amber, 4);
      S.draw.text(c, "1", x2 - 10, yt - 10, {size: 11, color: "#4b5868"}); S.draw.text(c, "2", x2 - 10, c2y, {size: 11, color: "#4b5868"});
      SW.x = (x2 + x3) / 2; SW.y = (yt + c2y) / 2; S.draw.glow(c, SW.x, SW.y, 30, mode === "charge" ? pal.green : pal.amber, 0.18);
      P5x.tag(c, mode === "charge" ? "K en 1 : charge" : "K en 2 : décharge", (x2 + x3) / 2 + 6, yt - 20, mode === "charge" ? pal.green : pal.amber, {size: 11});
      /* résistance (symbole européen : rectangle) avec anneaux de couleur */
      ctx.fillStyle = "#efe2c6"; P5x.rr(ctx, xr0, yt - 9, rw, 18, 4); ctx.fill(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.stroke();
      var bands = ["#7a4a1f", "#13233a", "#d4562b", "#c9a227"]; bands.forEach(function(bc, i){ ctx.fillStyle = bc; ctx.fillRect(xr0 + rw * (0.18 + i * 0.17), yt - 9, 5, 18); });
      P5x.tag(c, "R = " + S.fmt(R.value, 0) + " kΩ", (xr0 + xr1) / 2, yt + 22, "#13233a", {size: 11});
      /* condensateur : armatures, charges, champ */
      var q = Math.max(0, Math.min(1, Uc / Math.max(Ee, 0.01))), pw = 30;
      ctx.fillStyle = S.draw.tint(pal.violet, 0.05 + 0.18 * q); ctx.fillRect(x6 - pw, yc - 8, 2 * pw, 16);
      for (var j = 0; j < 5; j++){ var fx = x6 - pw + 6 + j * (2 * pw - 12) / 4; ctx.globalAlpha = 0.15 + 0.85 * q; S.draw.arrow(c, fx, yc - 6, fx, yc + 6, pal.violet, 1.2); } ctx.globalAlpha = 1;
      S.draw.line(c, x6 - pw, yc - 9, x6 + pw, yc - 9, "#c0321d", 4); S.draw.line(c, x6 - pw, yc + 9, x6 + pw, yc + 9, "#1f4b9e", 4);
      var nq = Math.round(q * 7);
      for (j = 0; j < 7; j++){ var on = j < nq; ctx.globalAlpha = on ? 1 : 0.12; S.draw.text(c, "+", x6 - pw + 3 + j * (2 * pw - 6) / 6, yc - 19, {size: 12, color: pal.red}); S.draw.text(c, "−", x6 - pw + 3 + j * (2 * pw - 6) / 6, yc + 20, {size: 13, color: pal.acc}); } ctx.globalAlpha = 1;
      P5x.tag(c, "C = " + S.fmt(C.value, 0) + " µF", x6, yc + 38, "#13233a", {size: 11});
      /* porteurs de charge animés (sens conventionnel du courant) */
      var pts = mode === "charge" ? [[x1, yb], [x1, yt], [x3, yt], [x6, yt], [x6, yc - 9]] : [[x6, yc - 9], [x6, yt], [x3, yt], [x2, c2y], [x2, yb], [x6, yb], [x6, yc + 9]];
      var pts2 = mode === "charge" ? [[x6, yc + 9], [x6, yb], [x1, yb]] : null;
      var rel = Math.abs(I) / Math.max(Imax, 1e-12);
      [pts, pts2].forEach(function(P){ if (!P || rel < 0.01) return; var L = polyLen(P), n = Math.max(2, Math.round(L / 24));
        for (var i = 0; i < n; i++){ var pp = polyAt(P, ((flow * (mode === "charge" ? 1 : -1)) % (L / n) + L / n) % (L / n) + i * L / n); if (Math.abs(pp[1] - yc) < 10 && Math.abs(pp[0] - x6) < 2) continue; S.draw.dot(c, pp[0], pp[1], 3.2, "rgba(224,122,31," + Math.min(1, 0.3 + rel).toFixed(2) + ")"); } });
      /* afficheurs au centre de la boucle */
      var dxp = (x3 + x6 - pw) / 2 + 4, dw = Math.min(84, (x6 - pw - x3) * 0.62);
      S.draw.display(c, Uc.toFixed(2).replace(".", ","), dxp, yc - 18, {w: dw, h: 42, caption: "U_C (V)"});
      S.draw.display(c, (I * 1000).toFixed(2).replace(".", ",").replace("-", "−"), dxp, yc + 34, {w: dw, h: 42, caption: "I (mA)"});
      P5x.hint(c, "Touche l'interrupteur K", {x: 8, y: 14, size: 11});
      /* graphes */
      gu.clear(); gi.clear();
      var tmax = 5 * tau, tl = tc === null ? Math.min(tt, tmax) : tc;
      axU = S.draw.axes(gu, {x0: 0, x1: tmax, y0: 0, y1: Ee * 1.18, xl: "t (s)", yl: "U_C (V)", l: 46});
      S.draw.line(gu, axU.X(0), axU.Y(Ee), axU.X(tmax), axU.Y(Ee), pal.grey, 1, [4, 4]); P5x.tag(gu, "E", axU.X(tmax) - 8, axU.Y(Ee) - 10, "#4b5868", {size: 11});
      S.draw.line(gu, axU.X(tau), axU.Y(0), axU.X(tau), axU.Y(Ee * 1.18), pal.amber, 1.3, [4, 4]); P5x.tag(gu, "τ", axU.X(tau) + 8, axU.B - 12, "#8a5200", {size: 11});
      if (di === 2) { S.draw.line(gu, axU.X(1), axU.Y(0), axU.X(1), axU.Y(Ee * 1.18), pal.violet, 1.3, [2, 3]); S.draw.line(gu, axU.X(0), axU.Y(Ee / 2), axU.X(tmax), axU.Y(Ee / 2), pal.violet, 1.3, [2, 3]); }
      var u0 = hist[0][1], lineU = gu.ctx; lineU.strokeStyle = pal.acc; lineU.lineWidth = 3; lineU.beginPath(); hist.forEach(function(p, i){ if (p[0] > tmax) return; if (i === 0) lineU.moveTo(axU.X(p[0]), axU.Y(p[1])); else lineU.lineTo(axU.X(p[0]), axU.Y(p[1])); }); lineU.stroke();
      var t63 = mode === "charge" ? Ee - (Ee - u0) * Math.exp(-1) : u0 * Math.exp(-1);
      if (tt >= tau && (mode === "charge" || u0 > 0.01)){ S.draw.dot(gu, axU.X(tau), axU.Y(t63), 4.5, pal.amber); P5x.tag(gu, mode === "charge" ? "63 %" : "37 %", axU.X(tau) + 8, axU.Y(t63) + (mode === "charge" ? 12 : -12), "#8a5200", {align: "left", size: 11}); }
      var Im = Math.max(Imax, Math.abs(hist[0][2])) * 1000 * 1.15;
      axI = S.draw.axes(gi, {x0: 0, x1: tmax, y0: -Im, y1: Im, xl: "t (s)", yl: "I (mA)", l: 46});
      var lineI = gi.ctx; lineI.strokeStyle = pal.red; lineI.lineWidth = 3; lineI.beginPath(); hist.forEach(function(p, i){ if (p[0] > tmax) return; if (i === 0) lineI.moveTo(axI.X(p[0]), axI.Y(p[2] * 1000)); else lineI.lineTo(axI.X(p[0]), axI.Y(p[2] * 1000)); }); lineI.stroke();
      /* curseur de lecture commun */
      var uL = at(tl, 1), iL = at(tl, 2);
      [[gu, axU, uL, pal.acc], [gi, axI, iL * 1000, pal.red]].forEach(function(z){ S.draw.line(z[0], z[1].X(tl), z[1].T, z[1].X(tl), z[1].B, "rgba(98,54,196,.55)", 1.5); S.draw.dot(z[0], z[1].X(tl), z[1].Y(z[2]), 5.5, z[3]); P5x.handle(z[0], z[1].X(tl), z[1].T + 14, pal.violet, 6); });
      P5x.tag(gu, "t = " + S.fmt(tl, 2) + " s · U = " + S.fmt(uL, 2) + " V", gu.W - 10, 12, "#4b2a99", {align: "right", size: 11});
      P5x.tag(gi, "I = " + S.fmt(iL * 1000, 2) + " mA", gi.W - 10, 12, "#4b2a99", {align: "right", size: 11});
      ro.set(0, S.fmt(tau, 3) + " s"); ro.set(1, S.fmt(tt, 2) + " s"); ro.set(2, S.fmt(Uc, 2) + " V"); ro.set(3, S.fmt(I * 1000, 2) + " mA");
      ro.set(4, S.fmt(C.value * Uc * 1e-3, 2) + " mC"); ro.set(5, S.fmt(0.5 * C.value * 1e-6 * Uc * Uc * 1e3, 2) + " mJ");
      if (di >= 0){
        var D = DEF[di], ok = Math.abs(tau - D[0]) / D[0] <= 0.03; if (ok) won[di] = 1;
        nt.set("<b>Défi " + (di + 1) + "/3 : " + D[1] + ".</b> " + (ok ? "Réussi avec R = " + S.fmt(R.value, 0) + " kΩ et C = " + S.fmt(C.value, 0) + " µF : τ = " + S.fmt(tau, 3) + " s (" + D[2] + "). Lance une charge pour vérifier sur la courbe." : "Ici τ = " + S.fmt(tau, 3) + " s. Règle R et C (indice : " + D[2].split(",")[0] + ").") + " · " + (won[0] + won[1] + won[2]) + "/3 réussis.", ok ? "ok" : "");
      } else nt.set(mode === "charge" ? "Charge : I démarre à E/R = " + S.fmt(Imax * 1000, 2) + " mA puis diminue ; à t = τ, U_C atteint 63 % de E, soit " + S.fmt(0.632 * Ee, 2) + " V (si on part de 0). Après 5τ = " + S.fmt(5 * tau, 2) + " s, c'est pratiquement fini." : "Décharge : le condensateur joue le rôle du générateur, le courant circule en sens inverse (I < 0). À t = τ, il reste 37 % de la tension initiale.", "");
    });
  }
});


SFA.sim({
  id: "p5-c09-flash", ch: "c09", tag: "Pour aller plus loin",
  titre: "Le flash d'un appareil photo : énergie ½·C·U²",
  resume: "Le circuit d'un flash : le chargeur charge le condensateur, puis l'énergie ½·C·U² part d'un coup dans le tube à éclats.",
  but: "Regarde le circuit : l'interrupteur est sur « charge », le chargeur (pile + élévateur de tension) charge le condensateur, la tension u monte sur l'oscilloscope. Puis l'interrupteur bascule vers le tube à éclats : le condensateur se vide en une fraction de milliseconde. Règle la capacité C, la tension de charge U et la durée de l'éclair Δt. Touche le tube ou l'interrupteur pour déclencher, glisse le point rouge du graphique pour changer U. Que se passe-t-il quand U double ?",
  aRetenir: "Un condensateur de capacité C chargé sous la tension U stocke Q = C·U et l'énergie E = ½·C·U². Doubler U multiplie l'énergie par 4, doubler C la multiplie par 2. Lâchée en un temps très court Δt, elle donne une puissance P = E/Δt énorme.",
  piege: "Ce n'est pas E = C·U² (oubli du ½) ni E = Q·U : pendant la décharge, la tension baisse de U à 0 ; la tension moyenne vaut U/2, donc E = Q·U/2 = ½·C·U². Et attention : un condensateur de flash garde sa charge longtemps, il peut être dangereux à ouvrir. (Ordres de grandeur : flash compact, quelques centaines de µF sous environ 300 V ; pile AA alcaline ≈ 2,5 Ah sous 1,5 V, soit environ 13,5 kJ. La recharge et l'éclair sont ralentis à l'écran ; l'éclair réel dure environ une milliseconde.)",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(620, Math.round(w * 1.5)) : Math.round(w * 0.9); });
    function stop(){ demo.stop(); }
    var C = k.slider("Capacité C", 50, 1000, 10, 120, "µF", stop);
    var U = k.slider("Tension de charge U", 50, 450, 10, 300, "V", stop);
    var dt = k.slider("Durée de l'éclair Δt", 0.1, 5, 0.1, 1, "ms", stop);
    k.button("Déclencher le flash !", function(){ demo.stop(); fire(); }, true);
    var demo = D.demo(k, function(){ st.cyc = 0; U.set(300); st.ph = "charge"; st.u = 0; });
    var ro = k.readouts(["Charge Q = C·U", "Énergie ½·C·U²", "Puissance E/Δt", "Pile AA (≈ 13,5 kJ)", "Soulève 1 kg de"]);
    var nt = k.note("", "");
    var st = {T:0, ph:"charge", tp:0, u:0, cyc:0, drag:false, Ef:0, hist:[]}, G = null;
    function fire(){ if (st.u < 5) return; st.Ef = 0.5 * C.value * 1e-6 * st.u * st.u; st.lastU = st.u; st.ph = "eclair"; st.tp = 0; st.u0 = st.u; }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var onG = inR(p, G.gr), onF = inR(p, G.tube) || inR(p, G.sw);
      if (type === "move"){ c.cv.style.cursor = onG ? "ew-resize" : onF ? "pointer" : "default"; return; }
      if (type === "down"){ if (onG){ demo.stop(); st.drag = true; } else if (onF){ demo.stop(); fire(); } }
      if ((type === "down" || type === "drag") && st.drag){ U.set(Math.round(D.clamp((p.x - G.L) / (G.R - G.L) * 450, 50, 450) / 10) * 10); k.redraw(); }
      if (type === "up") st.drag = false;
    });
    function wire(ctx, pts, hot){ D.line(ctx, pts, hot ? "#b45309" : "#3a4656", 2.4); }
    function fj(v){ return v.toFixed(v < 10 ? 2 : 1).replace(".", ","); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, Cf = C.value * 1e-6, E1 = 0.5 * Cf * U.value * U.value, Pw = E1 / (dt.value * 1e-3), h = E1 / P5.g, Eu = 0.5 * Cf * st.u * st.u, i;
      var env = st.ph === "eclair" ? (st.tp < 0.1 ? 1 : Math.exp(-(st.tp - 0.1) / 0.22)) : 0, fl = env * D.clamp(Math.sqrt(st.Ef / 5.4), 0.25, 1.6), ready = st.ph === "pret", charging = st.ph === "charge";
      c.clear(); D.bg(ctx, W, H, 24);
      /* carte du haut */
      var ch = mob ? 62 : 60, stTxt = st.ph === "eclair" ? "éclair (ralenti)" : ready ? "prêt" : "charge en cours";
      var big = st.ph === "eclair" ? "éclair : " + fj(st.Ef) + " J" : ready ? fj(E1) + " J stockés" : fj(Eu) + " J → " + fj(E1) + " J";
      D.head(ctx, 10, 10, W - 20, ch, big, "E = ½·C·U² avec C = " + S.fmt(C.value, 0) + " µF et U = " + S.fmt(U.value, 0) + " V", {bs:mob ? 21 : 24, c:st.ph === "eclair" ? "#9a4a08" : D.INK});
      if (!mob) D.T(ctx, stTxt, W - 26, 10 + ch / 2, {s:15, w:800, a:"right", c:ready ? D.GREEN : st.ph === "eclair" ? "#b45309" : D.MUT});
      /* zones */
      var cx0, cy0, cw, chh, gx, gy, gw, gh, ox, oy, ow, oh;
      if (mob){ cx0 = 10; cy0 = 10 + ch + 10; cw = W - 20; chh = 190; gx = 10; gy = cy0 + chh + 8; gw = W - 20; gh = 104; ox = 10; oy = gy + gh + 8; ow = W - 20; oh = H - oy - 10; }
      else { cx0 = 10; cy0 = 10 + ch + 10; cw = Math.round(W * 0.6); chh = 206; gx = cx0 + cw + 10; gy = cy0; gw = W - gx - 10; gh = chh; ox = 10; oy = cy0 + chh + 10; ow = W - 20; oh = H - oy - 10; }
      /* ---- circuit ---- */
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.9)"});
      var yT = cy0 + 34, yB = cy0 + chh - 22, xCh = cx0 + cw * 0.16, xK = cx0 + cw * 0.5, xC = xK, xTb = cx0 + cw * 0.84, c1 = [xK - cw * 0.12, yT], c2 = [xK + cw * 0.12, yT];
      var plY = (yT + yB) / 2 + 8, gap = 9, pw = Math.min(64, cw * 0.2);
      var hotC = charging && Math.abs(U.value - st.u) > 1, hotD = st.ph === "eclair" && st.tp < 0.6;
      /* fils */
      wire(ctx, [[xCh, (yT + yB) / 2 - 30], [xCh, yT], [c1[0], yT]], hotC);
      wire(ctx, [[xCh, (yT + yB) / 2 + 30], [xCh, yB], [xTb, yB], [xTb, (yT + yB) / 2 + 30]], hotC || hotD);
      wire(ctx, [[xC, yT + 8], [xC, plY - gap / 2 - 4]], hotC || hotD); wire(ctx, [[xC, plY + gap / 2 + 4], [xC, yB]], hotC || hotD);
      wire(ctx, [[c2[0], yT], [xTb, yT], [xTb, (yT + yB) / 2 - 30]], hotD);
      /* chargeur : pile et élévateur dans un boîtier */
      var bw = Math.min(70, cw * 0.24), bh = 60, bx = xCh - bw / 2, by = (yT + yB) / 2 - bh / 2;
      D.box(ctx, bx, by, bw, bh, "#e9edf2", 8);
      var pcx = xCh, pcy = by + 22; ctx.fillStyle = D.lin(ctx, 0, pcy - 7, 0, pcy + 7, [[0, "#3a3f46"], [0.45, "#7a828c"], [1, "#24282d"]]); D.rr(ctx, pcx - bw * 0.32, pcy - 7, bw * 0.6, 14, 3); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, pcy - 7, 0, pcy + 7, [[0, "#b07a10"], [0.45, "#f2c14a"], [1, "#8a5d08"]]); ctx.fillRect(pcx + bw * 0.12, pcy - 7, bw * 0.16, 14); ctx.fillStyle = "#9aa3ad"; ctx.fillRect(pcx + bw * 0.28, pcy - 3, 3, 6);
      D.T(ctx, "1,5 V → U", xCh, by + 44, {s:11, w:800, c:D.MUT});
      D.T(ctx, "chargeur", xCh, by - 11, {s:12, w:800, c:D.INK, halo:"#ffffff"});
      /* interrupteur à deux positions */
      ctx.fillStyle = "#3a4656"; [c1, c2].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], 3.5, 0, 6.2832); ctx.fill(); });
      var pivot = [xK, yT + 8], tgt = st.ph === "eclair" ? c2 : c1, ang = Math.atan2(tgt[1] - pivot[1], tgt[0] - pivot[0]);
      ctx.strokeStyle = "#13233a"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pivot[0], pivot[1]); ctx.lineTo(pivot[0] + Math.cos(ang) * cw * 0.12, pivot[1] + Math.sin(ang) * cw * 0.12 - 3); ctx.stroke(); ctx.lineCap = "butt";
      D.ball(ctx, pivot[0], pivot[1], 5, "#3a4656");
      D.T(ctx, "charge", c1[0], yT - 13, {s:11, w:800, c:st.ph !== "eclair" ? D.INK : D.MUT}); D.T(ctx, "flash", c2[0], yT - 13, {s:11, w:800, c:st.ph === "eclair" ? "#b45309" : D.MUT});
      G = {sw:[c1[0] - 10, yT - 22, c2[0] - c1[0] + 20, 36]};
      /* condensateur : deux armatures, charges + et − */
      var fr = D.clamp(st.u / 450, 0, 1);
      [[-1, "#c8372d"], [1, "#1a5fa8"]].forEach(function(q){ var yy = plY + q[0] * gap / 2; ctx.fillStyle = D.lin(ctx, 0, yy - 3, 0, yy + 3, [[0, "#8f9aa6"], [0.5, "#e4e9ee"], [1, "#6d7884"]]); ctx.fillRect(xC - pw / 2, yy - 3 + (q[0] < 0 ? -2 : 2), pw, 5); });
      var nq = Math.round(fr * 9);
      for (i = 0; i < nq; i++){ var qx = xC - pw / 2 + 5 + i * (pw - 10) / 8; D.T(ctx, "+", qx, plY - gap / 2 - 13, {s:12, w:800, c:"#c8372d"}); D.T(ctx, "−", qx, plY + gap / 2 + 13, {s:12, w:800, c:D.BLUE}); }
      D.T(ctx, "C", xC + pw / 2 + 8, plY - 10, {s:13, w:800, c:D.INK, a:"left"});
      D.T(ctx, "u = " + S.fmt(st.u, 0) + " V", xC + pw / 2 + 8, plY + 10, {s:12, w:800, c:D.INK, a:"left"});
      /* tube à éclats : verre, électrodes, lueur */
      var tw = 18, th = 60, tx = xTb - tw / 2, ty = (yT + yB) / 2 - th / 2;
      if (fl > 0.02){ D.glow(ctx, xTb, ty + th / 2, 30 + 60 * fl, "#fff4c8", Math.min(1, 0.9 * fl)); D.glow(ctx, xTb, ty + th / 2, 14 + 18 * fl, "#ffffff", Math.min(1, fl)); }
      D.rr(ctx, tx, ty, tw, th, tw / 2); ctx.fillStyle = fl > 0.02 ? "rgba(255,250,225," + Math.min(1, 0.4 + fl) + ")" : D.lin(ctx, tx, 0, tx + tw, 0, [[0, "rgba(200,215,230,.7)"], [0.4, "rgba(250,252,255,.9)"], [1, "rgba(180,195,210,.7)"]]); ctx.fill(); ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#5d6773"; ctx.fillRect(xTb - 3, ty + 3, 6, 7); ctx.fillRect(xTb - 3, ty + th - 10, 6, 7);
      D.T(ctx, "tube à éclats", xTb, ty + th + 14, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      G.tube = [tx - 14, ty - 10, tw + 28, th + 20];
      /* courant : grains qui circulent dans la boucle active */
      var loopC = [[xCh, (yT + yB) / 2 - 30], [xCh, yT], [c1[0], yT], [xK, yT + 8], [xC, plY - 9]], loopD = [[xC, plY - 9], [xK, yT + 8], [c2[0], yT], [xTb, yT], [xTb, yB], [xC, yB], [xC, plY + 9]];
      if (hotC){ var sp = 0.25 + 0.6 * (U.value - st.u) / U.value; for (i = 0; i < 5; i++){ var pp = D.along(loopC, (st.T * sp + i / 5) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pp[0], pp[1], 3, 0, 6.2832); ctx.fill(); } }
      if (hotD){ for (i = 0; i < 8; i++){ var pd = D.along(loopD, (st.tp * 2.4 + i / 8) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pd[0], pd[1], 3, 0, 6.2832); ctx.fill(); } }
      /* voyant */
      var lx = cx0 + cw - 18, ly = cy0 + 16; D.glow(ctx, lx, ly, 12, ready ? "#5ad07a" : "#f0a040", 0.6); D.ball(ctx, lx, ly, 5, ready ? "#25a24f" : "#e07a22"); D.T(ctx, ready ? "prêt" : "voyant", lx - 10, ly, {s:11, w:800, c:ready ? D.GREEN : D.MUT, a:"right"});
      /* ---- graphique E(U) ---- */
      D.card(ctx, gx, gy, gw, gh);
      var L = gx + 40, R = gx + gw - 14, T0 = gy + 30, B0 = gy + gh - 22, Emax = 0.5 * Cf * 450 * 450;
      G.gr = [gx, gy, gw, gh]; G.L = L; G.R = R;
      function XX(u){ return L + u / 450 * (R - L); } function YY(e){ return B0 - e / Emax * (B0 - T0); }
      D.T(ctx, "énergie E (J) selon U (V)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.fillStyle = "rgba(26,95,168,.10)"; ctx.beginPath(); ctx.moveTo(XX(0), YY(0)); for (i = 0; i <= 40; i++){ var uu = U.value * i / 40; ctx.lineTo(XX(uu), YY(0.5 * Cf * uu * uu)); } ctx.lineTo(XX(U.value), YY(0)); ctx.closePath(); ctx.fill();
      var cur = []; for (i = 0; i <= 45; i++){ var u2 = i * 10; cur.push([XX(u2), YY(0.5 * Cf * u2 * u2)]); } D.line(ctx, cur, D.BLUE, 2.4);
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, B0 + 0.5); ctx.lineTo(R, B0 + 0.5); ctx.moveTo(L - 0.5, T0 - 4); ctx.lineTo(L - 0.5, B0); ctx.stroke();
      [0, 150, 300, 450].forEach(function(u3){ D.T(ctx, String(u3), XX(u3), B0 + 10, {s:11, w:700, c:D.MUT, a:u3 === 450 ? "right" : u3 ? "center" : "left"}); });
      D.T(ctx, S.fmt(Emax, Emax < 10 ? 1 : 0), L - 6, T0, {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", L - 6, B0, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[XX(U.value), B0], [XX(U.value), YY(E1)], [L, YY(E1)]], "rgba(200,55,45,.55)", 1.2, [3, 3]);
      D.ball(ctx, XX(st.u), YY(Eu), 4, D.ORANGE);
      D.grip(ctx, XX(U.value), YY(E1), D.RED, 6.5);
      var eLab = fj(E1) + " J", eW = D.tw(ctx, eLab, 12, 800), eY = YY(E1) - 14, eX;
      if (eY < T0 + 4){ eY = YY(E1) + 1; eX = XX(U.value) - 11 - eW; }   /* en haut du graphique : à gauche du point, jamais sur le titre */
      else eX = D.clamp(XX(U.value) - 10, L + 2, R - eW);
      D.T(ctx, eLab, eX, eY, {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"});
      if (st.lastU && Math.abs(U.value / st.lastU - 0.5) < 0.01) D.T(ctx, "U ÷ 2 → E ÷ 4", L + 8, T0 + 22, {s:12, w:800, a:"left", c:D.BLUE});
      else if (st.lastU && Math.abs(U.value / st.lastU - 2) < 0.02) D.T(ctx, "U × 2 → E × 4", L + 8, T0 + 22, {s:12, w:800, a:"left", c:D.BLUE});
      /* ---- oscilloscope : u(t) qui se trace en direct (écran déjà sombre : en studio, ses couleurs restent telles quelles) ---- */
      var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, ox, oy, ow, oh, 10); ctx.fillStyle = "#18222c"; ctx.fill(); ctx.restore();
      if (dkS){ D.rr(ctx, ox + 0.5, oy + 0.5, ow - 1, oh - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
      var sl = ox + 46, sr = ox + ow - 12, stp = oy + 22, sb = oy + oh - 18, span = 8;
      ctx.strokeStyle = "rgba(160,220,190,.12)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 8; i++){ var gxx = Math.round(sl + (sr - sl) * i / 8) + 0.5; ctx.moveTo(gxx, stp); ctx.lineTo(gxx, sb); } for (i = 0; i <= 3; i++){ var gyy = Math.round(stp + (sb - stp) * i / 3) + 0.5; ctx.moveTo(sl, gyy); ctx.lineTo(sr, gyy); } ctx.stroke();
      D.T(ctx, "oscilloscope : u aux bornes de C (ralenti)", ox + 12, oy + 11, {s:11, w:800, c:"#9fd8b8", a:"left"});
      [0, 450].forEach(function(v){ D.T(ctx, v + " V", sl - 6, sb - v / 450 * (sb - stp), {s:11, w:700, c:"#9fd8b8", a:"right"}); });
      var hs = st.hist, tnow = st.T;
      ctx.save(); ctx.beginPath(); ctx.rect(sl, stp - 2, sr - sl, sb - stp + 4); ctx.clip();
      ctx.strokeStyle = "rgba(255,120,100,.5)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; var yU = sb - U.value / 450 * (sb - stp); ctx.beginPath(); ctx.moveTo(sl, yU); ctx.lineTo(sr, yU); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#7dffb0"; ctx.lineWidth = 2; ctx.shadowColor = "#7dffb0"; ctx.shadowBlur = 6; ctx.beginPath();
      hs.forEach(function(q, j){ var x = sr - (tnow - q[0]) / span * (sr - sl), y = sb - q[1] / 450 * (sb - stp); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
      D.T(ctx, "U = " + S.fmt(U.value, 0) + " V", sl + 6, yU - 9 < stp + 8 ? yU + 11 : yU - 9, {s:11, w:800, c:"#ff9a88", a:"left", halo:"#18222c", hw:4});
      ctx._raw = raw0;
      /* lectures */
      ro.set(0, S.fmt(Cf * U.value * 1e3, 1) + " mC"); ro.set(1, S.fmt(E1, 2) + " J"); ro.set(2, Pw >= 1000 ? S.fmt(Pw / 1000, 1) + " kW" : S.fmt(Pw, 0) + " W");
      ro.set(3, (E1 / 13500 * 100 < 0.001 ? "< 0,001" : S.fmt(E1 / 13500 * 100, 3)) + " % de l'énergie"); ro.set(4, S.fmt(h * 100, 0) + " cm");
      nt.set("E = ½ × " + S.fmt(C.value, 0) + "·10⁻⁶ F × (" + S.fmt(U.value, 0) + " V)² = " + S.fmt(E1, 2) + " J, libérés en " + S.fmt(dt.value, 1) + " ms : " + (Pw >= 1000 ? S.fmt(Pw / 1000, 1) + " kW" : S.fmt(Pw, 0) + " W") + ", soit environ " + S.fmt(Pw / 60, 0) + " fois une lampe de 60 W, mais pendant très peu de temps. À U/2, il ne resterait que " + S.fmt(E1 / 4, 2) + " J (÷ 4).", "");
    }
    k.draw(render);
    var lp = k.loop(function(d2){
      st.T += d2; st.tp += d2;
      if (st.ph === "eclair"){ st.u = st.u0 * Math.exp(-st.tp / 0.07); if (st.tp > 0.9){ st.ph = "charge"; st.tp = 0; st.u = Math.max(0, st.u); } }
      else { st.u += (U.value - st.u) * Math.min(1, d2 / 0.55); if (Math.abs(U.value - st.u) < 0.01 * U.value + 0.5){ if (st.ph !== "pret"){ st.ph = "pret"; st.tp = 0; } st.u = U.value; } else if (st.ph === "pret" && Math.abs(U.value - st.u) > 0.02 * U.value){ st.ph = "charge"; } }
      if (demo.on && st.ph === "pret" && st.tp > 1.3){ fire(); st.cyc++; }
      if (demo.on && st.ph === "eclair" && st.tp > 0.85){ U.set(st.cyc % 2 ? 150 : 300); }
      st.hist.push([st.T, st.u]); while (st.hist.length && st.T - st.hist[0][0] > 8.3) st.hist.shift();
      render();
    });
    lp.play();
  }
});
})();
