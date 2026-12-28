/* Chimie BA1 · compléments · chapitre 8 : oxydoréduction, piles et électrolyse */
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
/* BKV : bécher en volume du labo épuré (lot K2, 25/12/2026) : verre teinté, liquide en dégradé, ménisque, graduations, reflet doux le long de la paroi ; même bloc dans chaque fichier, le premier chargé sert */
window.BKV = window.BKV || (function(){
  var X = {};
  function body(ctx, x, y, w, h, close){ ctx.beginPath(); ctx.moveTo(x - 6, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y); if (close) ctx.closePath(); }
  function inner(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
  /* o = {behind(ly), inside(ly), ticks (défaut vrai), shadow (défaut vrai)} ; renvoie la hauteur du liquide (y) */
  X.draw = function(ctx, D, x, y, w, h, lvl, fill, o){
    o = o || {}; var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx);
    if (o.shadow !== false) D.shadow(ctx, x + w / 2, y + h + 4, w * 0.58, 6, 0.24);
    D.raw(ctx, function(){
      ctx.save(); inner(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill(); ctx.restore();
    });
    if (o.behind) o.behind(ly);
    ctx.save(); inner(ctx, x, y, w, h); ctx.clip();
    D.raw(ctx, function(){ ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.10)"]]); ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6);
      ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); });
    if (o.inside) o.inside(ly);
    ctx.restore();
    D.raw(ctx, function(){
      /* fond épais */
      ctx.save(); inner(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
      /* reflet : halo allongé, très doux, le long de la paroi droite (s'éteint en haut et en bas) */
      var rcx = x + w - 11, rcy = y + h * 0.52, rw = 9, rh2 = h * 0.4;
      ctx.save(); ctx.translate(rcx, rcy); ctx.scale(1, rh2 / rw);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rw); g.addColorStop(0, dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.62)"); g.addColorStop(0.55, dk ? "rgba(220,235,255,.07)" : "rgba(255,255,255,.28)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rw, 0, 6.2832); ctx.fill(); ctx.restore();
      /* paroi gauche : léger liseré clair (épaisseur du verre) */
      ctx.strokeStyle = dk ? "rgba(220,235,255,.10)" : "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 3.5, y + 8); ctx.lineTo(x + 3.5, y + h - 10); ctx.stroke();
      /* contour */
      body(ctx, x, y, w, h); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
      /* graduations */
      if (o.ticks !== false) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.32)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 7, gy); ctx.lineTo(x + (i % 2 ? 14 : 20), gy); ctx.stroke(); }
    });
    return ly;
  };
  return X;
})();
(function(){
var P = function(){ return SFA.draw.palette; };
var F = 96485, R = 8.314;

/* aides du lot « oxydoréduction » (26/12/2026) : nombres, bandeau, verrerie, loupe, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(window.LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 2] : m[4] != null ? [m[4].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[5].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; pass(1); }); ctx.fillStyle = o.c || D.INK; pass(0); ctx.restore(); return tw; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, w = D.tagW(ctx, t, o), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.94)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 7, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 12, o.w || 800) + 14; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  X.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  /* ---- nombres : d décimales (zéros gardés), n chiffres significatifs, puissances de dix ---- */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  X.th = function(n){ return String(n).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };   /* 1 000 : espace fine */
  X.sup = function(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); };
  X.rd = function(x, n){ return x === 0 ? 0 : +Number(x).toPrecision(n); };   /* valeur arrondie telle qu'affichée */
  X.ex = function(x){ return +Number(x).toExponential(12).split("e")[1]; };
  X.sci = function(x, n){ var p = Number(x).toExponential(n - 1).split("e"); return (p[0].charAt(0) === "-" ? "−" : "") + p[0].replace("-", "").replace(".", ",") + (+p[1] === 0 ? "" : "·10" + X.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale entre 0,01 et 10ⁿ, sinon puissance de dix */
  X.sg = function(x, n){ if (x === 0) return "0"; var r = X.rd(x, n), e = +Math.abs(r).toExponential().split("e")[1]; return e >= -2 && e < n ? X.fx(r, n - 1 - e) : X.sci(r, n); };
  /* rapport en clair : « 630 », « 4 300 », puis puissance de dix */
  X.fois = function(f){ return f < 9950 ? X.th(+f.toPrecision(2)) : X.sci(f, 2); };
  X.htm = function(s){ return String(s).replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function(m, q){ return "10<sup>" + q.replace(/⁻/g, "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d); }) + "</sup>"; }); };
  /* plus petit nombre de chiffres (n0 à n1) pour lequel ok(n) est vrai : l'opération écrite redonne le résultat écrit */
  X.fit = function(ok, n0, n1){ for (var n = n0; n <= n1; n++) if (ok(n)) return n; return n1; };
  /* ---- textes ---- */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  X.fit2 = function(ctx, t, w, s){ while (s > 11 && D.tw(ctx, t, s, 800) > w) s -= 0.5; return s; };   /* corps qui tient dans la largeur */
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, halo){ var w = X.segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo, hw:4.5}); }); return w; };
  /* écarte des entités pour qu'aucune n'en touche une autre : E = [{x, y, c:[[dx, dy, r, …], …] (disques), m (mobilité, 0 = fixe), g (groupe : pas de répulsion entre soi)}], gap = écart minimal, box(e) ramène dans le cadre */
  X.sep = function(E, gap, n, box){ var i, j, it, mv, a, b, p, q, P, best, nx, ny, d, ux, uy, wa;
    E.forEach(function(e){ e.R = 0; e.c.forEach(function(z){ e.R = Math.max(e.R, Math.hypot(z[0], z[1]) + z[2]); }); });
    for (it = 0; it < n; it++){ mv = 0;
      for (i = 0; i < E.length; i++) for (j = i + 1; j < E.length; j++){ a = E[i]; b = E[j]; if ((!a.m && !b.m) || (a.g != null && a.g === b.g)) continue; ux = b.x - a.x; uy = b.y - a.y; d = a.R + b.R + gap; if (ux > d || ux < -d || uy > d || uy < -d) continue;
        best = 0; for (p = 0; p < a.c.length; p++) for (q = 0; q < b.c.length; q++){ P = b.c[q]; var ex = ux + P[0] - a.c[p][0], ey = uy + P[1] - a.c[p][1], dd = Math.sqrt(ex * ex + ey * ey), pen = a.c[p][2] + P[2] + gap - dd; if (pen > best){ best = pen; if (dd < 1e-3){ ex = Math.cos(i + 2 * j); ey = Math.sin(i + 2 * j); dd = 1; } nx = ex / dd; ny = ey / dd; } }
        if (best > 0){ mv = Math.max(mv, best); wa = a.m / (a.m + b.m); a.x -= nx * best * wa; a.y -= ny * best * wa; b.x += nx * best * (1 - wa); b.y += ny * best * (1 - wa); } }
      if (box) E.forEach(function(e){ if (e.m) box(e); });
      if (mv < 0.04) break; }
    return E; };
  X.inDisk = function(x, y, r){ return function(e){ for (var k = 0; k < 2; k++) e.c.forEach(function(z){ var dx = e.x + z[0] - x, dy = e.y + z[1] - y, d = Math.hypot(dx, dy), o = d + z[2] - r; if (o > 0){ e.x -= dx / d * o; e.y -= dy / d * o; } }); }; };
  X.inRect = function(x0, y0, x1, y1){ return function(e){ var a = 0, b = 0, c = 0, d = 0; e.c.forEach(function(z){ a = Math.max(a, x0 - (e.x + z[0] - z[2])); b = Math.max(b, e.x + z[0] + z[2] - x1); c = Math.max(c, y0 - (e.y + z[1] - z[2])); d = Math.max(d, e.y + z[1] + z[2] - y1); }); e.x += a - b; e.y += c - d; }; };
  X.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "rgba(255,255,255,.95)"; };   /* liseré à la couleur de la carte, clair ou nuit */
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    var cs = mob ? 12 : 13, cw = chip && chip.t ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0;
    while (s > 19 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5;
    var bw = X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw && 24 + bw + cw < W - 18) D.tag(ctx, chip.t, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? 13 : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var t = X.pick(ctx, small, ss, sw, W - 46); while (ss > 11 && D.tw(ctx, t, ss, sw) > W - 46) ss -= 0.5;
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* ---- verrerie ---- */
  X.LIQ = function(dk, a){ a = a == null ? 1 : a; return dk ? "rgba(90,140,200," + (0.30 * a).toFixed(3) + ")" : "rgba(196,221,243," + (0.75 * a).toFixed(3) + ")"; };
  X.bench = function(ctx, x0, x1, y){ D.raw(ctx, function(){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); }); };
  /* burette : corps gradué (liquide jusqu'à la fraction lv), robinet, pointe ; (x, y1) = bas de la pointe */
  X.burette = function(ctx, x, y0, y1, lv, col, open){
    var dk = D.dk(ctx), yb = y1 - 26, w = 15, yl = D.lerp(yb, y0 + 4, lv);
    D.raw(ctx, function(){
      ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "rgba(170,200,240,.16)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.16)"]] : [[0, "rgba(206,220,236,.7)"], [0.5, "rgba(252,253,255,.75)"], [1, "rgba(206,220,236,.7)"]]); ctx.fillRect(x - w / 2, y0, w, yb - y0);
      ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.fillRect(x - 1.6, yb, 3.2, 22);
      ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x - w / 2, yb - 4); ctx.lineTo(x - 2.4, yb + 3); ctx.lineTo(x - 2.4, y1 - 4); ctx.lineTo(x - 1.2, y1); ctx.lineTo(x + 1.2, y1); ctx.lineTo(x + 2.4, y1 - 4); ctx.lineTo(x + 2.4, yb + 3); ctx.lineTo(x + w / 2, yb - 4); ctx.lineTo(x + w / 2, y0); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)"; for (var g = 0, y = y0 + 7; y < yb - 6; y += 6, g++){ ctx.beginPath(); ctx.moveTo(x - w / 2 + 1, y); ctx.lineTo(x - w / 2 + (g % 5 ? 4 : 8), y); ctx.stroke(); }
      /* robinet */
      ctx.save(); ctx.translate(x, yb + 9); ctx.fillStyle = D.lin(ctx, 0, -4, 0, 4, [[0, "#5f8fc8"], [1, "#2c5d96"]]); D.rr(ctx, -6.5, -4, 13, 8, 2.5); ctx.fill(); ctx.rotate(open ? Math.PI / 2 : 0); D.rr(ctx, -11, -2.2, 22, 4.4, 2.2); ctx.fillStyle = dk ? "#9db8dc" : "#1f4b86"; ctx.fill(); ctx.restore();
    });
  };
  /* gouttes qui tombent de (x, y0) à la surface y1 */
  X.drops = function(ctx, x, y0, y1, t, col, n){ if (y1 - y0 < 6) return; D.raw(ctx, function(){ ctx.fillStyle = col; for (var i = 0; i < (n || 2); i++){ var f = (t * 2.1 + i / (n || 2)) % 1, y = y0 + (y1 - y0) * f * f; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.quadraticCurveTo(x + 3.2, y, x, y + 2.8); ctx.quadraticCurveTo(x - 3.2, y, x, y - 5); ctx.fill(); } }); };
  /* électrode en verre plongée dans un liquide (surface yl), câble jusqu'au boîtier (mx, my) */
  X.electrode = function(ctx, x, y0, yl, y1){ var dk = D.dk(ctx);
    ctx.fillStyle = D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#3c4652"], [0.5, "#7d8796"], [1, "#2e3640"]]); D.rr(ctx, x - 5, y0, 10, Math.max(8, Math.min(yl, y1 - 16) - y0 + 4), 3); ctx.fill();
    var yv = Math.min(yl, y1 - 16) + 2; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(200,220,240,.25)" : "rgba(220,235,250,.75)"; D.rr(ctx, x - 5, yv, 10, y1 - yv, 4); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.1; ctx.stroke(); ctx.fillStyle = "rgba(170,200,230,.95)"; ctx.beginPath(); ctx.arc(x, y1 - 4, 5, 0, 6.2832); ctx.fill(); }); };
  X.cable = function(ctx, x, y, mx, my, lift){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x, y - (lift || 18), mx - 28, my + 4, mx, my); ctx.stroke(); }); };
  X.meter = function(ctx, x, y, w, h, val, T, name){ D.box(ctx, x, y, w, h, "#e6eaf0", 10); D.T(ctx, name || "pH-mètre", x + 11, y + 13, {s:12, w:800, c:D.MUT, a:"left"});
    D.raw(ctx, function(){ ctx.fillStyle = "#3ccf6e"; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(T * 3); ctx.beginPath(); ctx.arc(x + w - 13, y + 13, 3.5, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; });
    var s = Math.min(34, h * 0.42); while (s > 16 && D.tw(ctx, val, s, 800) > w - 38) s -= 1; D.lcd(ctx, x + 9, y + 24, w - 18, h - 33, val, s); };
  /* loupe : disque clair cerclé, dessin fn découpé dedans ; pointillés tangents vers le point observé « from », arrêtés au bord du récipient (stop = x de la paroi, ou [cx, cy, r] pour un ballon) */
  X.lens = function(ctx, x, y, r, fn, from, stop){ var dk = D.dk(ctx);
    if (from){ var dx = from[0] - x, dy = from[1] - y, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(Math.min(1, r / L));
      [-1, 1].forEach(function(s){ var px = x + r * Math.cos(a + s * b), py = y + r * Math.sin(a + s * b), u = 1; if (typeof stop === "function"){ for (u = 0; u < 1; u += 0.01) if (stop(D.lerp(px, from[0], u), D.lerp(py, from[1], u))) break; } else if (stop && stop.length){ for (u = 0; u < 1; u += 0.01) if (Math.hypot(D.lerp(px, from[0], u) - stop[0], D.lerp(py, from[1], u) - stop[1]) < stop[2]) break; } else if (stop != null) u = D.clamp((stop - px) / (from[0] - px), 0, 1);
        D.line(ctx, [[px, py], [D.lerp(px, from[0], u), D.lerp(py, from[1], u)]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.38)", 1.3, [4, 4]); });
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(200,215,235,.75)" : "rgba(19,35,58,.7)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(from[0], from[1], 5.5, 0, 6.2832); ctx.stroke(); }); }
    ctx.save(); D.raw(ctx, function(){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = dk ? "#1b3350" : "#e3effa"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 6.2832); ctx.clip(); fn(); ctx.restore();
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); };
  /* graphe dans une carte : quadrillage léger, axes, graduations [[v, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B};
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
    a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1;
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; (o.xt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(a.X(t[0]), T); ctx.lineTo(a.X(t[0]), B); ctx.stroke(); }); (o.yt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(L, a.Y(t[0])); ctx.lineTo(R, a.Y(t[0])); ctx.stroke(); }); });
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 12, {s:12, w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - 7, a.Y(t[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
    D.raw(ctx, function(){ D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 23, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
var D = X.D;
/* ---- ions, électrons, atomes ---- */
function boule(ctx, x, y, r, col, t, ts, tc){ if (r <= 0.3) return; D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }
/* électron : bille jaune marquée « − » ; vide = place d'un électron à capter (cercle pointillé) */
function electron(ctx, x, y, r, vide){ if (r < 0.8) return; D.raw(ctx, function(){ if (vide){ ctx.fillStyle = D.dk(ctx) ? "rgba(255,210,122,.14)" : "rgba(242,182,31,.16)"; ctx.strokeStyle = D.dk(ctx) ? "#ffd27a" : "#c98a06"; ctx.lineWidth = 1.4; ctx.setLineDash([3, 2.4]); ctx.beginPath(); ctx.arc(x, y, r - 0.4, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); }
    else { D.ball(ctx, x, y, r, "#f2b61f"); ctx.strokeStyle = "rgba(120,80,0,.5)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
    ctx.strokeStyle = vide ? (D.dk(ctx) ? "#ffd27a" : "#a56f00") : "#4a3200"; ctx.lineWidth = Math.max(1.4, r * 0.24); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.45, y); ctx.lineTo(x + r * 0.45, y); ctx.stroke(); }); }
var CE = "#b87400";   /* couleur des textes « électrons » */
function gcd(a, b){ return b ? gcd(b, a % b) : a; }
function coef(n, t){ return (n > 1 ? n + " " : "") + t; }
function sgn(q){ return q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"; }
/* texte en segments [texte, couleur] qui rétrécit pour tenir dans mw ; centré en x (ou à gauche, a = "left") */
function segFit(ctx, P, x, y, s, mw, a, halo){ while (s > 11 && X.segW(ctx, P, s) > mw) s -= 0.5; X.seg(ctx, P, x, y, s, a || "center", halo); return s; }
function txt(ctx, L, x, y, s, mw, o){ var t = X.pick(ctx, L, Math.max(12, s - 2.5), (o && o.w) || 800, mw); o = o || {}; while (s > 11 && D.tw(ctx, t, s, o.w || 800) > mw) s -= 0.5; o.s = s; o.w = o.w || 800; return D.T(ctx, t, x, y, o); }
/* arrondi « à la main » : la moitié s'éloigne de zéro, comme on arrondit sur papier (1,0825 → 1,083) */
function arr(v, d){ var q = Math.pow(10, d), r = Math.round(Math.abs(v) * q + 1e-6) / q; return v < 0 && r ? -r : r; }

/* ---------- 1. Équilibrage redox : deux demi-équations pesées sur deux balances, puis les électrons passent de l'une à l'autre (refonte vague 7, 26/12/2026) ---------- */
/* espèces : t = formule, at = atomes, q = charge, s = atomes dessinés [élément, x, y], b = liaisons */
var EL = {Mn:"#2c7c93", Cr:"#5a6f9c", Fe:"#b5652f", O:"#d63a2f", H:"#eef1f5", Cl:"#2fa84f", I:"#7b3fa8"}, ERA = {Mn:0.44, Cr:0.42, Fe:0.47, O:0.34, H:0.23, Cl:0.44, I:0.5};
var NOM = {Mn:"manganèse", Cr:"chrome", Fe:"fer", O:"oxygène", Cl:"chlore", I:"iode"};
var SPC = {
  MnO4:{t:"MnO₄⁻", at:{Mn:1, O:4}, q:-1, s:[["O", 0, -0.76], ["O", -0.74, 0.24], ["O", 0.74, 0.24], ["Mn", 0, 0], ["O", 0.06, 0.52]], b:[[0, 3], [1, 3], [2, 3]], c:[0.62, -0.62]},
  Mn2:{t:"Mn²⁺", at:{Mn:1}, q:2, s:[["Mn", 0, 0]]}, MnO2:{t:"MnO₂", at:{Mn:1, O:2}, q:0, s:[["O", -0.76, 0], ["O", 0.76, 0], ["Mn", 0, 0]], b:[[0, 2], [1, 2]]},
  Cr2O7:{t:"Cr₂O₇²⁻", at:{Cr:2, O:7}, q:-2, s:[["O", -1.46, -0.2], ["O", 1.46, -0.2], ["O", -0.66, -0.68], ["O", 0.66, -0.68], ["Cr", -0.74, 0.04], ["Cr", 0.74, 0.04], ["O", 0, -0.12], ["O", -0.96, 0.7], ["O", 0.96, 0.7]], b:[[0, 4], [2, 4], [7, 4], [6, 4], [1, 5], [3, 5], [8, 5], [6, 5]], c:[1.42, -0.86]},
  Cr3:{t:"Cr³⁺", at:{Cr:1}, q:3, s:[["Cr", 0, 0]]}, Fe2:{t:"Fe²⁺", at:{Fe:1}, q:2, s:[["Fe", 0, 0]]}, Fe3:{t:"Fe³⁺", at:{Fe:1}, q:3, s:[["Fe", 0, 0]]},
  H2O2:{t:"H₂O₂", at:{H:2, O:2}, q:0, s:[["H", -0.62, -0.4], ["H", 0.62, 0.4], ["O", -0.34, 0], ["O", 0.34, 0]]}, O2:{t:"O₂", at:{O:2}, q:0, s:[["O", -0.32, 0], ["O", 0.32, 0]]},
  I1:{t:"I⁻", at:{I:1}, q:-1, s:[["I", 0, 0]]}, I2:{t:"I₂", at:{I:2}, q:0, s:[["I", -0.46, 0], ["I", 0.46, 0]]},
  Cl2:{t:"Cl₂", at:{Cl:2}, q:0, s:[["Cl", -0.4, 0], ["Cl", 0.4, 0]]}, Cl1:{t:"Cl⁻", at:{Cl:1}, q:-1, s:[["Cl", 0, 0]]}, ClO:{t:"ClO⁻", at:{Cl:1, O:1}, q:-1, s:[["Cl", -0.3, 0], ["O", 0.42, 0]], c:[0.86, -0.4]},
  OH:{t:"OH⁻", at:{O:1, H:1}, q:-1, s:[["H", 0.36, 0.12], ["O", -0.1, 0]], c:[0.5, -0.34]}, H2O:{t:"H₂O", at:{H:2, O:1}, q:0, s:[["H", -0.4, 0.24], ["H", 0.4, 0.24], ["O", 0, -0.08]]},
  H1:{t:"H⁺", at:{H:1}, q:1, s:[["H", 0, 0]]}, e:{t:"e⁻", at:{}, q:-1, s:[["e", 0, 0]]}
};
ERA.e = 0.21;
Object.keys(SPC).forEach(function(z){ var p = SPC[z], a = 9, b = -9, c = 9, d = -9; p.s.forEach(function(q){ var r = ERA[q[0]]; a = Math.min(a, q[1] - r); b = Math.max(b, q[1] + r); c = Math.min(c, q[2] - r); d = Math.max(d, q[2] + r); }); p.ion = p.q !== 0 && p.s.length > 1; if (p.ion){ b = Math.max(b, p.c[0] + 0.16); c = Math.min(c, p.c[1] - 0.14); } p.cx = (a + b) / 2; p.cy = (c + d) / 2; p.w = b - a; p.h = d - c; });
/* réactions : demi-équations r (réduction) et o (oxydation) = [forme de gauche, coef., forme de droite, coef., élément central, H₂O, H⁺, e⁻], m = multiplicateurs */
var RXS = {
  fe:{n:"MnO₄⁻ + Fe²⁺ (acide)", q:"MnO₄⁻ + Fe²⁺ → ?", r:["MnO4", 1, "Mn2", 1, "Mn", 4, 8, 5], o:["Fe2", 1, "Fe3", 1, "Fe", 0, 0, 1], m:[1, 5]},
  cr:{n:"Cr₂O₇²⁻ + Fe²⁺ (acide)", q:"Cr₂O₇²⁻ + Fe²⁺ → ?", r:["Cr2O7", 1, "Cr3", 2, "Cr", 7, 14, 6], o:["Fe2", 1, "Fe3", 1, "Fe", 0, 0, 1], m:[1, 6]},
  h2o2:{n:"MnO₄⁻ + H₂O₂ (acide)", q:"MnO₄⁻ + H₂O₂ → ?", r:["MnO4", 1, "Mn2", 1, "Mn", 4, 8, 5], o:["H2O2", 1, "O2", 1, "O", 0, 2, 2], m:[2, 5]},
  i:{n:"MnO₄⁻ + I⁻ (basique)", q:"MnO₄⁻ + I⁻ → ?", b:1, r:["MnO4", 1, "MnO2", 1, "Mn", 2, 4, 3], o:["I1", 2, "I2", 1, "I", 0, 0, 2], m:[2, 3]},
  cl:{n:"Cl₂ + OH⁻ (basique)", q:"Cl₂ + OH⁻ → ?", b:1, r:["Cl2", 1, "Cl1", 2, "Cl", 0, 0, 2], o:["Cl2", 1, "ClO", 2, "Cl", 2, 4, 2], m:[1, 1]}
};
/* termes d'une demi-équation à l'étape v : −1 couple brut, 0 élément central, 1 + H₂O, 2 + H⁺, 3 + e⁻, 4 + OH⁻ des deux côtés, 5 simplifiée */
function demiEq(h, red, v){
  var A = [[v < 0 ? 1 : h[1], h[0]]], B = [[v < 0 ? 1 : h[3], h[2]]], w = h[5], p = h[6], e = h[7], C = red ? A : B, O = red ? B : A;   /* C : côté des H⁺ et des e⁻ écrits (gauche en réduction, droite en oxydation) ; O : côté de l'eau */
  if (v >= 4 && p){ if (v === 4){ C.push([p, "H2O"]); if (w) O.push([w, "H2O"]); O.push([p, "OH"]); } else { if (p > w) C.push([p - w, "H2O"]); O.push([p, "OH"]); } }
  else { if (v >= 1 && w) O.push([w, "H2O"]); if (v >= 2 && p) C.push([p, "H1"]); }
  if (v >= 3) C.push([e, "e"]);
  return [A, B];
}
function foisEq(E, k){ return E.map(function(T){ return T.map(function(t){ return [t[0] * k, t[1]]; }); }); }
function compte(T){ var o = {at:{}, q:0}; T.forEach(function(t){ var s = SPC[t[1]]; for (var a in s.at) o.at[a] = (o.at[a] || 0) + t[0] * s.at[a]; o.q += t[0] * s.q; }); return o; }
/* bilan : somme, simplification des espèces présentes des deux côtés, puis division par le plus grand diviseur commun */
function bilanEq(r, o){ var L = {}, R = {}, ord = [], can = {}, g = 0;
  function add(M, T){ T.forEach(function(t){ M[t[1]] = (M[t[1]] || 0) + t[0]; if (ord.indexOf(t[1]) < 0) ord.push(t[1]); }); } add(L, r[0].slice(0, 1)); add(L, o[0]); add(L, r[0].slice(1)); add(R, r[1].slice(0, 1)); add(R, o[1]); add(R, r[1].slice(1));
  ord.forEach(function(s){ var m = Math.min(L[s] || 0, R[s] || 0); if (m){ can[s] = m; L[s] -= m; R[s] -= m; } });
  function lst(M){ return ord.filter(function(s){ return M[s] > 0; }).map(function(s){ return [M[s], s]; }); } var a = lst(L), b = lst(R); a.concat(b).forEach(function(t){ g = gcd(t[0], g); });
  return {tot:[a, b], can:can, g:g, fin:foisEq([a, b], 1 / g)}; }
function txtEq(E){ return E.map(function(T){ return T.map(function(t){ return coef(t[0], SPC[t[1]].t); }).join(" + "); }).join(" → "); }
/* une entité en boules et bâtons ; k = échelle d'apparition */
function dessSp(ctx, id, x, y, u, k, vide, nu, pal){ var p = SPC[id], uu = u * k; if (uu < 1) return;
  if (id === "e"){ electron(ctx, x, y, ERA.e * uu, vide); return; } var dk = D.dk(ctx), ox = x - p.cx * uu, oy = y - p.cy * uu;
  if (p.b) D.raw(ctx, function(){ ctx.lineCap = "round"; p.b.forEach(function(b){ var a = p.s[b[0]], c = p.s[b[1]]; [[dk ? "#1d2737" : "rgba(40,48,60,.6)", uu * 0.17], [dk ? "#93a0b4" : "#a3adba", uu * 0.1]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(ox + a[1] * uu, oy + a[2] * uu); ctx.lineTo(ox + c[1] * uu, oy + c[2] * uu); ctx.stroke(); }); }); });
  var mono = p.s.length === 1; p.s.forEach(function(a){ var r = ERA[a[0]] * uu, op = pal ? pal(a[0]) : 1, g0 = ctx.globalAlpha; if (op < 0.98){ D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.beginPath(); ctx.arc(ox + a[1] * uu, oy + a[2] * uu, r, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = g0 * op; } boule(ctx, ox + a[1] * uu, oy + a[2] * uu, r, EL[a[0]], mono && p.q && k > 0.7 ? (Math.abs(p.q) > 1 ? Math.abs(p.q) : "") + (p.q > 0 ? "+" : "−") : null, id === "H1" ? Math.max(11, r * 1.35) : r < 9 ? Math.max(9.5, r * 1.2) : Math.max(11, Math.min(15, r * 0.85)), id === "H1" ? "#13233a" : "#ffffff"); ctx.globalAlpha = g0; });
  if (p.ion && k > 0.7 && !nu) D.T(ctx, (p.q < -1 ? -p.q : "") + "−", ox + p.c[0] * uu, oy + p.c[1] * uu, {s:Math.max(12, Math.min(16, uu * 0.5)), w:800, c:D.INK}); }
/* range les entités d'un plateau : groupes en colonnes posées sur le plateau (yb), échelle u ; renvoie null si ça ne tient pas */
function plateau(T, xc, w, yb, hm, u, keyf, haut){ var gx = 0.36, G = T.map(function(t){ var p = SPC[t[1]], cw = (p.w + (p.s.length > 1 ? 0.2 : 0.15)) * u, ch = (p.h + 0.15) * u, mr = Math.floor(hm / ch); if (mr && t[0] > 2) mr = Math.min(mr, haut ? t[0] : Math.ceil(t[0] / 2)); return {id:t[1], n:t[0], cw:cw, ch:ch, mr:mr, r:Math.max(1, Math.min(mr, Math.ceil(Math.sqrt(t[0] * cw / ch) - 0.01)))}; });
  if (G.some(function(g){ return !g.mr; })) return null;
  function wid(){ return G.reduce(function(a, g){ return a + Math.ceil(g.n / g.r) * g.cw; }, (G.length - 1) * gx * u); }
  while (wid() > w){ var b = null, bw = 0; G.forEach(function(g){ if (g.r < g.mr && Math.ceil(g.n / g.r) > 1){ var q = Math.ceil(g.n / g.r) * g.cw; if (q > bw){ bw = q; b = g; } } }); if (!b) return null; b.r++; }
  var x = xc - wid() / 2, out = []; G.forEach(function(g){ var c = Math.ceil(g.n / g.r); for (var i = 0; i < g.n; i++){ var ro = Math.floor(i / c), inr = Math.min(c, g.n - ro * c); out.push({k:keyf(g.id, i), id:g.id, x:x + c * g.cw / 2 + (i % c - (inr - 1) / 2) * g.cw, y:yb - (ro + 0.5) * g.ch, u:u}); } x += c * g.cw + gx * u; }); return out; }
function echelleU(LT, w, hm, mx, haut){ for (var u = mx; u > 7; u -= 0.5) if (LT.every(function(T){ return plateau(T, 0, w, 0, hm, u, function(){ return ""; }, haut); })) return u; return 7; }

SFA.sim({
  id:"uc-c08-equilibrage-redox", ch:"c08", tag:"Équilibrage",
  titre:"Équilibrer une réaction redox, étape par étape",
  resume:"Deux demi-équations pesées sur deux balances : O, H, charges, puis les électrons passent de l’oxydation à la réduction et se simplifient. Milieu acide et milieu basique.",
  but:"Chaque demi-équation est posée sur une balance, à gauche et à droite de la flèche. À chaque étape, le pivot indique ce qu’on compare (un élément, puis la charge) : la balance penche, on ajoute H₂O, H⁺ ou e⁻, elle revient à l’équilibre. À la fin, les électrons cédés par l’oxydation remplissent les places vides de la réduction et disparaissent du bilan. Touche la scène pour passer à l’étape suivante, ou glisse sur la frise du bas.",
  aRetenir:"Ordre : (1) éléments autres que O et H, (2) O avec H₂O, (3) H avec H⁺, (4) charges avec e⁻, (5) égaliser les e⁻, (6) additionner. En milieu basique, on ajoute autant de OH⁻ que de H⁺ des deux côtés puis H⁺ + OH⁻ → H₂O.",
  piege:"Équilibrer les charges avant les atomes d’O et de H. Laisser des e⁻ dans le bilan final. Écrire des H⁺ dans une réaction en milieu basique.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var sel = k.select("Réaction", Object.keys(RXS).map(function(q){ return [q, RXS[q].n]; }), "fe", function(){ stop(); go(1); });
    var stp = k.slider("Étape", 1, 6, 1, 1, "/ 6", function(){ stop(); st.n = Math.round(stp.value); st.ts = 0; });
    k.button("Étape suivante ▶", function(){ stop(); next(); }, true);
    k.button("Recommencer", function(){ stop(); go(1); });
    var demo = D.demo(k, function(){ st.di = 0; start(); });
    var ro = k.readouts(["Atomes", "Charges", "Électrons échangés"]), nt = k.note("", "");
    var RT0 = 0.9, TO = 3, SEQ = ["fe", "cl"], DUR = {couple:1.3, O:2.4, H:2.2, e:2.3, OH:5, mult:1.9}, FIN = 7;
    var st = {n:1, ts:0, T:0, di:0, it:{}, tilt:[0, 0, 0], fresh:true, dt:0, pal:{}}, G = {}, tick = X.clock();
    function rx(){ return RXS[sel.value]; }
    function kinds(){ return ["couple", "O", "H", "e"].concat(rx().b ? ["OH"] : [], ["mult", "somme"]); }
    function stop(){ demo.stop(); }
    function go(n){ var K = kinds(); st.n = D.clamp(n, 1, K.length); st.ts = 0; if (n === 1){ st.it = {}; st.fresh = true; st.tilt = [0, 0, 0]; } if (+stp.el.max !== K.length){ stp.el.max = K.length; } stp.set(st.n); var i = stp.el.parentNode.querySelector("output i"); if (i) i.textContent = "/ " + K.length; }
    function start(){ sel.set(SEQ[st.di]); go(1); }
    function next(){ if (st.n < kinds().length) go(st.n + 1); else go(1); }
    c.pointer(function(type, p){ var f = G.fr && p.y > G.fr[1] - 6; if (type === "move"){ c.cv.style.cursor = "pointer"; return; }
      function at(){ var n = Math.floor((p.x - G.fr[0]) / (G.fr[2] - G.fr[0]) * kinds().length) + 1; n = D.clamp(n, 1, kinds().length); if (n !== st.n){ go(n); k.redraw(); } }
      if (type === "down"){ stop(); st.fz = f; if (f) at(); else if (p.y > 86){ next(); k.redraw(); } } else if (type === "drag" && st.fz) at(); else if (type === "up") st.fz = false; });
    /* équation en segments ; neu = termes nouveaux (fond jaune), barre = termes simplifiés (barrés) ; renvoie la taille */
    function eqn(ctx, E, x, y, mw, s, o){ o = o || {}; var P = []; E.forEach(function(T, side){ if (side) P.push(["→", D.MUT, 0]); T.forEach(function(t, i){ if (i) P.push(["+", D.MUT, 0]); var id = (side ? "R" : "L") + t[1]; P.push([coef(t[0], SPC[t[1]].t), t[1] === "e" ? CE : D.INK, 1, o.neu && o.neu[id], o.barre && o.barre[id]]); }); });
      function wd(z){ var w = 0; P.forEach(function(p, i){ w += D.tw(ctx, p[0], z, 800) + (i ? z * 0.32 : 0); }); return w; } while (s > 11 && wd(s) > mw) s -= 0.5; var xx = x - wd(s) / 2;
      P.forEach(function(p, i){ if (i) xx += s * 0.32; var w = D.tw(ctx, p[0], s, 800); if (p[3]) D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "rgba(244,197,66,.28)" : "rgba(244,197,66,.42)"; D.rr(ctx, xx - 3, y - s * 0.78, w + 6, s * 1.5, 5); ctx.fill(); }); if (p[4]) D.line(ctx, [[xx - 3, y + s * 0.40], [xx + (w + 4) * Math.min(1, p[4]) - 3, y + s * 0.40 - s * 0.46 * Math.min(1, p[4])]], D.RED, 2.4); D.T(ctx, p[0], xx, y, {s:s, w:800, a:"left", c:p[1]}); xx += w; }); return s; }
    function larg(ctx, E, s){ var w = 0; E.forEach(function(T){ T.forEach(function(t, i){ w += D.tw(ctx, coef(t[0], SPC[t[1]].t), s, 800) + (i ? D.tw(ctx, "+", s, 800) + s * 0.64 : 0); }); }); return w + (E.length > 1 ? D.tw(ctx, "→", s, 800) + s * 0.64 : 0); }
    function pick(L, s, mw){ return X.pick(c.ctx, L, s, 800, mw); }
    /* balance à deux plateaux : tl = inclinaison (−1 à 1, + = la droite descend) */
    function balance(ctx, yb, tw, tl, act, al, big){ var W = c.W, xm = W / 2, xl = W * 0.262, xr = W - xl, dy = tl * (big ? 13 : 9), yB = yb + (big ? 17 : 14), dk = D.dk(ctx); ctx.save(); ctx.globalAlpha *= al;
      D.shadow(ctx, xm, yB + (big ? 34 : 26), big ? 70 : 52, 4, 0.2);
      D.raw(ctx, function(){ var ST = dk ? ["#8f9db2", "#5c6a80"] : ["#aab5c4", "#6f7d90"], yf = yB + (big ? 32 : 25);
        ctx.fillStyle = D.lin(ctx, 0, yB, 0, yf, [[0, ST[0]], [1, ST[1]]]); ctx.beginPath(); ctx.moveTo(xm - 5, yB); ctx.lineTo(xm + 5, yB); ctx.lineTo(xm + (big ? 34 : 26), yf); ctx.lineTo(xm - (big ? 34 : 26), yf); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = ST[1]; ctx.lineWidth = 5.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xl, yB - dy); ctx.lineTo(xr, yB + dy); ctx.stroke(); ctx.strokeStyle = ST[0]; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xl, yB - dy - 1); ctx.lineTo(xr, yB + dy - 1); ctx.stroke();
        [[xl, -dy], [xr, dy]].forEach(function(q){ ctx.fillStyle = ST[1]; ctx.fillRect(q[0] - 2.5, yb + q[1] + 3, 5, yB - yb - 3); ctx.fillStyle = D.lin(ctx, q[0] - tw / 2, 0, q[0] + tw / 2, 0, [[0, ST[1]], [0.25, dk ? "#c5cfdd" : "#e3e8ef"], [0.6, ST[0]], [1, ST[1]]]); D.rr(ctx, q[0] - tw / 2, yb + q[1], tw, 5, 2.5); ctx.fill(); }); });
      var col = act.t === "charge" ? "#7a5a00" : act.t === "H" ? "#7d8896" : EL[act.t] || D.MUT, r = big ? 16 : 14; D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(xm, yB, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke(); D.T(ctx, act.t === "charge" ? "+/−" : act.t, xm, yB + 0.5, {s:act.t === "charge" ? 12 : 14, w:800, c:col}); });
      ctx.restore(); return dy; }
    /* comptage : une pastille par élément, puis la charge ; l'élément comparé est cerclé */
    function pastilles(ctx, E, act, y, x0, x1, fq, fa){ var a = compte(E[0]), b = compte(E[1]), els = [], e, mob = c.W < 420; for (e in a.at) els.push(e); for (e in b.at) if (els.indexOf(e) < 0) els.push(e); els.sort(function(p, q){ var r = {O:1, H:2}; return (r[p] || 0) - (r[q] || 0); });
      var L = els.map(function(z){ return [z, a.at[z] || 0, b.at[z] || 0, z]; }); L.push(["charge", sgn(a.q), sgn(b.q), "charge"]); var s = 14, gp = 6, pd = 14, W0 = x1 - x0;
      function T0(q, sh){ return (sh && q[0] === "charge" ? "ch." : q[0]) + " " + q[1] + (q[1] === q[2] ? (sh ? "=" : " = ") : sh ? "≠" : " ≠ ") + q[2]; } function wd(z, sh){ return L.reduce(function(m, q){ return m + D.tw(ctx, T0(q, sh), z, 800) + pd; }, (L.length - 1) * gp); }
      var sh = false; if (wd(12.5, false) > W0) sh = true; while (s > 11 && wd(s, sh) > W0) s -= 0.5; if (sh && wd(s, sh) > W0){ gp = 3; pd = 9; } var x = (x0 + x1 - wd(s, sh)) / 2;
      L.forEach(function(q){ var ok = q[1] === q[2], w = D.tw(ctx, T0(q, sh), s, 800) + pd, on = act === q[3], col = ok ? D.GREEN : D.RED, ga = ctx.globalAlpha; ctx.globalAlpha = ga * (q[3] === "charge" ? fq == null ? 1 : fq : fa == null ? 1 : fa); D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? (ok ? "rgba(62,207,154,.14)" : "rgba(255,122,122,.16)") : ok ? "#e6f3ee" : "#fbeae8"; D.rr(ctx, x, y - 12, w, 24, 8); ctx.fill(); }); if (on){ ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x, y - 12, w, 24, 8); ctx.stroke(); } D.T(ctx, T0(q, sh), x + pd / 2, y + 0.5, {s:s, w:800, a:"left", c:col}); ctx.globalAlpha = ga; x += w + gp; });
      return L.every(function(q){ return q[1] === q[2]; }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), r = rx(), K = kinds(), n = D.clamp(st.n, 1, K.length), kd = K[n - 1], ts = st.ts, last = r.b ? 5 : 3, T = st.T;
      var pr = {couple:-1, O:0, H:1, e:2, OH:3}[kd], on = ts >= RT0, v = pr == null ? last : kd === "OH" ? (ts < RT0 ? 3 : ts < TO ? 4 : 5) : on ? pr + 1 : pr, m = r.m, ne = r.r[7] * m[0];
      var mul = kd === "somme" || (kd === "mult" && on), HD = [[r.r, true], [r.o, false]].map(function(h, i){ return mul ? foisEq(demiEq(h[0], h[1], last), m[i]) : demiEq(h[0], h[1], v); }), B = bilanEq(foisEq(demiEq(r.r, true, last), m[0]), foisEq(demiEq(r.o, false, last), m[1]));
      /* étape finale : les électrons passent (0,3 → 1,9 s), les autres espèces communes se simplifient, puis tout se regroupe */
      var som = kd === "somme", oth = Object.keys(B.can).filter(function(s){ return s !== "e"; }), tE = 1.5, tS = tE + 0.35, tC = oth.length ? 0.9 : 0, t0 = tS + tC + 0.1, nf = ne / B.g, mg = som ? D.ease(X.u(ts, t0, t0 + 0.7)) : 0;
      function act(h, i){ return kd === "couple" ? h[4] : kd === "O" ? "O" : kd === "H" ? "H" : "charge"; }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var A0 = demiEq(r.r, true, pr == null ? last : pr), A1 = demiEq(r.o, false, pr == null ? last : pr), ce = function(E, z){ var a = compte(E[0]), b = compte(E[1]); return z === "charge" ? [sgn(a.q), sgn(b.q)] : [a.at[z] || 0, b.at[z] || 0]; };
      var big, sm, bc = D.INK, wm = W - 46, hh = r.r[5] || r.r[6] ? [r.r, A0] : [r.o, A1], q = ce(hh[1], act(hh[0]));
      if (kd === "couple"){ big = r.q; sm = demo.on ? "Combien d’électrons sont échangés ?" : pick(["Réduction de " + SPC[r.r[0]].t + ", oxydation de " + SPC[r.o[0]].t, "une réduction, une oxydation"], 13, wm); }
      else if (kd === "O"){ big = on ? "O : on ajoute " + coef(r.r[5] || r.o[5], "H₂O") : "O : " + q[0] + " à gauche, " + q[1] + " à droite"; bc = on ? D.GREEN : D.RED; sm = pick(["une molécule d’eau par oxygène manquant", "une H₂O par O manquant"], 13, wm); }
      else if (kd === "H"){ big = on ? "H : on ajoute " + [r.r[6], r.o[6]].filter(Boolean).map(function(z){ return z + " H⁺"; }).join(" et ") : "H : " + q[0] + " à gauche, " + q[1] + " à droite"; bc = on ? D.GREEN : D.RED; sm = pick(["un ion H⁺ par hydrogène manquant", "un H⁺ par H manquant"], 13, wm); }
      else if (kd === "e"){ q = ce(A0, "charge"); big = on ? r.r[7] + " e⁻ captés, " + r.o[7] + " e⁻ cédé" + (r.o[7] > 1 ? "s" : "") : X.pick(ctx, ["Charge : " + q[0] + " à gauche, " + q[1] + " à droite", "Charge : " + q[0] + " ≠ " + q[1]], 20, 800, wm); bc = on ? D.GREEN : D.RED; sm = on ? pick(["les électrons rééquilibrent la charge", "les e⁻ rééquilibrent la charge"], 13, wm) : "le côté le plus positif descend"; }
      else if (kd === "OH"){ var hh2 = r.r[6] || r.o[6]; big = ts < RT0 ? "Milieu basique : pas de H⁺" : ts < TO ? "+ " + hh2 + " OH⁻ de chaque côté" : "Plus aucun H⁺"; bc = ts < RT0 ? D.RED : D.GREEN; sm = ts < TO ? hh2 + " H⁺ + " + hh2 + " OH⁻ → " + hh2 + " H₂O" : pick(["l’eau présente des deux côtés se simplifie", "l’eau se simplifie"], 13, wm); }
      else if (kd === "mult"){ big = on || m[0] * m[1] === 1 ? ne + " e⁻ captés = " + ne + " e⁻ cédés" : r.r[7] + " e⁻ captés ≠ " + r.o[7] + " e⁻ cédé" + (r.o[7] > 1 ? "s" : ""); bc = on || m[0] * m[1] === 1 ? D.GREEN : D.RED; sm = m[0] * m[1] === 1 ? "déjà égaux : rien à multiplier" : m[0] === 1 ? "on multiplie l’oxydation par " + m[1] : pick(["on multiplie la réduction par " + m[0] + ", l’oxydation par " + m[1], "réduction × " + m[0] + ", oxydation × " + m[1]], 13, wm); }
      else { var sO = SPC[r.o[0]].t, sR = SPC[r.r[0]].t, wb = W - 50 - (mob ? 0 : D.tagW(ctx, "étape 6/6", {s:13}) + 10); big = ts >= tE ? "Les " + ne + " e⁻ se simplifient" : X.pick(ctx, sO === sR ? ["Les " + ne + " e⁻ passent d’un " + sO + " à l’autre", ne + " e⁻ : d’un " + sO + " à l’autre"] : ["Les " + ne + " e⁻ passent de " + sO + " à " + sR, ne + " e⁻ : " + sO + " → " + sR], 19, 800, wb); bc = CE; sm = ts < tE ? pick(["cédés par l’oxydation, captés par la réduction", "cédés, puis captés"], 13, wm) : ts < tS || !oth.length ? pick(["autant d’électrons cédés que captés", "autant de cédés que de captés"], 13, wm) : oth.map(function(z){ return B.can[z] + " " + SPC[z].t + " aussi se simplifient"; }).join(", "); }
      if (mg > 0.35){ var fe = B.g > 1 ? [ne + " e⁻ échangés, puis " + nf + " e⁻ après division par " + B.g, ne + " e⁻, puis " + nf + " e⁻ (÷ " + B.g + ")"] : [ne + " e⁻ cédés = " + ne + " e⁻ captés : ils n’apparaissent plus", ne + " e⁻ échangés, simplifiés"]; D.card(ctx, 10, 10, W - 20, 72, {stroke:"rgba(15,122,92,.5)"}); var es = 20; ctx.save(); ctx.font = D.font(20, 800); var ws = D.tw(ctx, txtEq(B.fin), 14.5, 800) * 1.06; ctx.restore();
        if (ws <= W - 40){ eqn(ctx, B.fin, W / 2, 36, W - 40, es); txt(ctx, fe, W / 2, 64, 15, W - 44, {c:D.GREEN}); }
        else { var tl = txtEq(B.fin).split(" → "); txt(ctx, tl[0], W / 2, 26, 18, W - 40, {}); txt(ctx, "→ " + tl[1], W / 2, 47, 18, W - 40, {}); txt(ctx, fe.slice(1), W / 2, 68, 13, W - 44, {c:D.GREEN}); } }
      else X.head(ctx, W, [[big, bc]], sm, mob ? null : {t:"étape " + n + "/" + K.length, c:D.MUT}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- deux demi-équations ---- */
      var y0 = 90, fh = 32, yF = H - 10 - fh, hp = (yF - 8 - y0 - 8) / 2, xl = W * 0.262, xr = W - xl, tw = Math.min(xl * 2 - (mob ? 36 : 44), 300), hm = hp - 142, yT = hp - 74, items = [], al = 1 - X.u(mg, 0, 0.45), au = X.u(mg, 0.45, 1);
      var full = [[r.r, true, 0], [r.o, false, 1]].map(function(h){ return kd === "mult" && on || som ? foisEq(demiEq(h[0], h[1], last), m[h[2]]) : demiEq(h[0], h[1], 3); });
      if (al < 1) D.card(ctx, 10, y0, W - 20, 2 * hp + 8);
      [0, 1].forEach(function(i){ var red = !i, h = red ? r.r : r.o, y = y0 + i * (hp + 8), col = red ? D.BLUE : D.RED, E = HD[i], hot = act(h), nul = (kd === "O" || kd === "H") && !(red ? h[kd === "O" ? 5 : 6] : h[kd === "O" ? 5 : 6]);
        if (al > 0){ ctx.save(); ctx.globalAlpha = al; if (al >= 1) D.card(ctx, 10, y, W - 20, hp);
          D.raw(ctx, function(){ ctx.fillStyle = dk ? D.nhex(col) : col; D.rr(ctx, 18, y + 12, 4, 18, 2); ctx.fill(); });
          var tt = pick(red ? ["Réduction : " + SPC[h[0]].t + " capte des électrons", "Réduction (+ e⁻)"] : ["Oxydation : " + SPC[h[0]].t + " cède des électrons", "Oxydation (− e⁻)"], 14, W - 130); D.T(ctx, tt, 29, y + 21, {s:mob ? 14 : 15, w:800, a:"left", c:col});
          if (mul || v >= 3){ var nh = h[7] * (mul ? m[i] : 1), tg = (mul && m[i] > 1 ? m[i] + " × " + h[7] + " = " : "") + nh + " e⁻"; D.tag(ctx, tg, W - 20, y + 21, {s:14, a:"right", c:CE, stroke:CE}); }
          var neu = {}, P0 = kd === "mult" ? demiEq(h, red, last) : pr != null ? demiEq(h, red, kd === "OH" && ts >= TO ? 4 : pr) : null; if (P0 && on && !som) [0, 1].forEach(function(s){ E[s].forEach(function(t){ if (!P0[s].some(function(z){ return z[0] === t[0] && z[1] === t[1]; })) neu[(s ? "R" : "L") + t[1]] = 1; }); });
          var bar = {}; if (som){ bar[(red ? "L" : "R") + "e"] = X.u(ts, tE, tS); oth.forEach(function(z){ if (B.can[z] === (E[red ? 0 : 1].filter(function(t){ return t[1] === z; })[0] || [0])[0]) bar[(red ? "L" : "R") + z] = X.u(ts, tS + tC - 0.3, tS + tC); }); }
          eqn(ctx, E, W / 2, y + 49, W - 44, mob ? 17 : 20, {neu:neu, barre:bar}); pastilles(ctx, E, som ? null : hot, y + hp - 16, 18, W - 18, som ? 1 - 0.75 * X.u(ts, 0.15, 0.5) : 1, som && oth.length ? 1 - 0.75 * X.u(ts, tS, tS + 0.3) : 1);
          if (kd === "e" && red && !mob && Math.abs(st.tilt[0]) > 0.04){ var g9 = ctx.globalAlpha; ctx.globalAlpha = g9 * D.clamp(Math.abs(st.tilt[0]) * 3, 0, 1); txt(ctx, ["le côté le plus positif descend", "le côté positif descend"], W / 2 + 44, y + yT + 37, 13, W / 2 - 66, {a:"left", c:"#7a5a00"}); ctx.globalAlpha = g9; } ctx.restore(); }
        /* inclinaison : nombre d'atomes comparé, ou charge (le plateau le plus positif descend) */
        var ca = ce(E, "x"), a0 = compte(E[0]), b0 = compte(E[1]), df = hot === "charge" || som ? b0.q - a0.q : (b0.at[hot] || 0) - (a0.at[hot] || 0), tg2 = D.clamp(df / 3, -1, 1); if (som) tg2 = 0; st.tilt[i] = st.fresh ? tg2 : st.tilt[i] + (tg2 - st.tilt[i]) * (1 - Math.exp(-7 * st.dt)); var wob = Math.abs(tg2 - st.tilt[i]) > 0.02 ? 0 : Math.sin(T * 1.6 + i) * 0.035;
        var dy = al > 0 ? balance(ctx, y + yT, tw, st.tilt[i] + wob, {t:hot}, al) : 0; if (nul && al >= 1) D.T(ctx, "rien à ajouter", W / 2, y + 71, {s:13, w:700, c:D.MUT, halo:X.halo(ctx)});
        var u = echelleU([full[i][0], full[i][1], E[0], E[1]], tw - 6, hm, mob ? 30 : 34); var fx = !mul && v <= 3, EP = fx ? full[i] : E; [0, 1].forEach(function(s){ var nb = {}; if (fx) E[s].forEach(function(t){ nb[t[1]] = t[0]; }); (plateau(EP[s], s ? xr : xl, tw - 6, y + yT + (s ? dy : -dy), hm + 4, u, function(id, j){ return i + (s ? "R" : "L") + id + "." + j; }) || []).forEach(function(z){ if (fx && +z.k.split(".")[1] >= (nb[z.id] || 0)) return; z.vide = red && z.id === "e"; z.i = i; z.cnt = (kd === "couple" || kd === "O" || kd === "H") ? hot : null; items.push(z); }); }); });
      /* ---- bilan sur une seule balance ---- */
      var by = {}; items.forEach(function(z){ by[z.k] = z; });
      if (som){ var hb = 2 * hp + 8, yTb = y0 + hb - (mob ? 150 : 142), twb = Math.min(xl * 2 - (mob ? 32 : 40), 340), L1 = foisEq(demiEq(r.r, true, last), m[0]), L2 = foisEq(demiEq(r.o, false, last), m[1]), b1 = {Le:1}, b2 = {Re:1}, mx = W - 40, RW = [], ey = y0 + (mob ? 48 : 52), ls = 20, dl; oth.forEach(function(z){ L2[1].forEach(function(t){ if (t[1] === z) b2["R" + z] = 1; }); });
        /* lignes de l'addition : une équation trop longue passe sur deux lignes ; sur téléphone la somme est déjà dans le bandeau */
        [[L1, b1], [L2, b2]].concat(mob && B.g === 1 ? [] : [[B.tot, null, 1]]).forEach(function(q){ var two = larg(ctx, q[0], mob ? 17 : 15) > mx; (two ? [[q[0][0]], [[], q[0][1]]] : [q[0]]).forEach(function(E2, h){ RW.push([E2, q[1], q[2] && !h]); while (ls > 13 && larg(ctx, E2, ls) > mx - (two && h ? ls * 1.6 : 0)) ls -= 0.5; }); }); dl = mob ? ls + 7 : 35;
        var extra = B.g > 1 ? ["tous les coefficients sont divisés par " + B.g, "on divise tout par " + B.g] : oth.length ? [oth.map(function(z){ var q1 = L1[0].filter(function(t){ return t[1] === z; })[0]; return q1[0] + " − " + B.can[z] + " = " + (q1[0] - B.can[z]) + " " + SPC[z].t; }).join(", ")] : null, yf = ey + (RW.length - 1) * dl + (extra ? dl : 0) + 12, hmb = yTb - yf - 26, ub = echelleU(B.fin, twb - 6, hmb, mob ? 44 : 50, mob);
        /* place libre entre l'addition et les entités : on écarte les lignes */
        var tp = 1e9; [0, 1].forEach(function(z){ (plateau(B.fin[z], 0, twb - 6, yTb, hmb + 4, ub, function(){ return ""; }, mob) || []).forEach(function(q){ tp = Math.min(tp, q.y - SPC[q.id].h / 2 * ub - 26); }); }); if (tp - yf > 26) dl += Math.min(mob ? 13 : 8, (tp - yf - 16) / (RW.length + (extra ? 1 : 0)));
        if (au > 0){ ctx.save(); ctx.globalAlpha = au; var lx = W / 2; D.T(ctx, "On additionne", 24, y0 + (mob ? 20 : 22), {s:16, w:800, a:"left", c:D.INK});
          RW.forEach(function(q, h){ var yy = ey + h * dl; if (q[2]) D.line(ctx, [[34, yy - dl * 0.53], [W - 34, yy - dl * 0.53]], D.MUT, 1.6); eqn(ctx, q[0], lx, yy, mx, ls, {barre:q[1]}); }); if (extra) txt(ctx, extra, lx, ey + RW.length * dl - 2, 15, mx, {c:D.GREEN}); ctx.restore();
          balance(ctx, yTb, twb, Math.sin(T * 1.6) * 0.03, {t:"charge"}, au, true); ctx.save(); ctx.globalAlpha = au; pastilles(ctx, B.fin, "charge", yTb + 74, 18, W - 18); txt(ctx, ["mêmes atomes et même charge des deux côtés", "mêmes atomes, même charge"], lx, yTb + 108, 15, W - 44, {c:D.GREEN}); ctx.restore(); }
        /* électrons et espèces communes : de l'oxydation (à droite) vers la réduction (à gauche) */
        var used = {}; Object.keys(B.can).forEach(function(id){ var N = B.can[id], ta = id === "e" ? 0.2 : tS, tb = id === "e" ? tE : tS + tC, d = id === "e" ? 0.75 : 0.5, eau = id === "e"; var VL = []; for (var j = 0; j < N; j++){ var a = by["1R" + id + "." + (N - 1 - j)], b = by["0L" + id + "." + j];   /* le haut du tas part en premier, le bas du tas d'arrivée se remplit en premier ; la file monte, puis passe entre les deux plateaux */ if (!a || !b) continue; var f = X.u(ts, ta + (tb - ta - d) * j / Math.max(1, N - 1), ta + (tb - ta - d) * j / Math.max(1, N - 1) + d), e = D.ease(f); used[a.k] = used[b.k] = 1; a.u = D.lerp(a.u, b.u, e); var e2 = 1 - e, k0 = e2 * e2 * e2, k1 = 3 * e * e2 * e2, k2 = 3 * e * e * e2, k3 = e * e * e; a.y = k0 * a.y + k1 * (a.y - (W > 600 ? 95 : 62)) + k2 * (y0 + yT + 46) + k3 * b.y; a.x = (k0 + k1) * a.x + k2 * (W / 2) + k3 * b.x; VL.push({z:a, x:a.x, y:a.y, c:[[0, 0, (id === "e" ? ERA.e : ERA.H) * a.u]], m:f > 0 && f < 1 ? 1 : 0}); a.top = 1; a.fix = 1; if (f >= 1){ a.gone = X.u(ts, tb, tb + 0.35); b.gone = eau ? 1 : a.gone; } if (eau && f >= 1) a.lit = 1 - X.u(ts, tb, tb + 0.3); } X.sep(VL, 1.5, 40); VL.forEach(function(q){ if (q.m){ q.z.x = q.x; q.z.y = q.y; } }); });
        /* places finales */
        var pool = {}, LG = {}, DS = {}; items.forEach(function(z){ if (used[z.k]) return; var q0 = z.k.charAt(1) + z.id; (pool[q0] = pool[q0] || []).push(z); });
        [0, 1].forEach(function(s){ (plateau(B.fin[s], s ? xr : xl, twb - 6, yTb, hmb + 4, ub, function(id){ return id; }, mob) || []).forEach(function(z){ var lb = (s ? "R" : "L") + z.id, g0 = LG[lb] = LG[lb] || {id:z.id, a:1e9, b:-1e9, y:1e9}, p0 = SPC[z.id]; g0.a = Math.min(g0.a, z.x - p0.w / 2 * z.u); g0.b = Math.max(g0.b, z.x + p0.w / 2 * z.u); g0.y = Math.min(g0.y, z.y - p0.h / 2 * z.u); (DS[lb] = DS[lb] || []).push(z); }); });
        Object.keys(DS).forEach(function(lb){ var P = pool[lb] || [], Z = DS[lb], n0 = Math.min(P.length, Z.length), ok = false, i, j, m0, cz; function mid(L){ var a = [0, 0]; L.forEach(function(q){ a[0] += q.x / L.length; a[1] += q.y / L.length; }); return a; } if (!n0) return; m0 = mid(P); cz = mid(Z); function dd(p, z){ var a = p.x - m0[0] - z.x + cz[0], b = p.y - m0[1] - z.y + cz[1]; return a * a + b * b; }
          while (!ok){ ok = true; for (i = 0; i < n0; i++) for (j = i + 1; j < Math.max(n0, P.length); j++){ var c0 = dd(P[i], Z[i]) + (j < n0 ? dd(P[j], Z[j]) : 0), c1 = dd(P[j], Z[i]) + (j < n0 ? dd(P[i], Z[j]) : 0); if (c1 < c0 - 1e-6){ var tm = P[i]; P[i] = P[j]; P[j] = tm; ok = false; } } }
          for (i = 0; i < n0; i++){ P[i].fx = Z[i].x; P[i].fy = Z[i].y; P[i].fu = Z[i].u; } });
        items.forEach(function(z){ if (used[z.k]) return; if (z.fx == null) z.gone = Math.max(z.gone || 0, X.u(mg, 0.2, 0.9)); else { z.x = D.lerp(z.x, z.fx, mg); z.y = D.lerp(z.y, z.fy, mg); z.u = D.lerp(z.u, z.fu, mg); z.fix = mg > 0 ? 1 : 0; } }); if (ts > t0 + 0.7){ ctx.save(); ctx.globalAlpha = X.u(ts, t0 + 0.7, t0 + 1); Object.keys(LG).forEach(function(q1){ var g1 = LG[q1]; D.T(ctx, SPC[g1.id].t, (g1.a + g1.b) / 2, g1.y - 14, {s:mob ? 12.5 : 15, w:800, c:D.MUT}); }); ctx.restore(); } }
      /* atomes non comptés à cette étape : estompés */
      [0, 1].forEach(function(i){ Object.keys(EL).forEach(function(el){ var h = i ? r.o : r.r, ct = kd === "couple" ? h[4] : kd === "O" || kd === "H" ? kd : null, g = ct && ct !== el ? 0.4 : 1, q = i + el; st.pal[q] = st.pal[q] == null || st.fresh ? g : st.pal[q] + (g - st.pal[q]) * (1 - Math.exp(-9 * st.dt)); }); });
      /* ---- entités : chacune glisse vers sa place, une nouvelle grandit ---- */
      var N2 = {}, kr = 1 - Math.exp(-11 * st.dt); items.forEach(function(z){ var o = st.it[z.k]; if (!o || o.id !== z.id) o = {id:z.id, x:z.x, y:z.y, u:z.u, k:st.fresh ? 1 : 0}; if (z.fix){ o.x = z.x; o.y = z.y; o.u = z.u; } else { o.x += (z.x - o.x) * kr; o.y += (z.y - o.y) * Math.max(kr, 0.35); o.u += (z.u - o.u) * kr; } o.k = Math.min(1, o.k + st.dt / 0.35); o.z = z; N2[z.k] = o; });
      st.it = N2; st.fresh = false; Object.keys(N2).map(function(z){ return N2[z]; }).sort(function(a, b){ return (a.z.top || 0) - (b.z.top || 0); }).forEach(function(o){ var g = 1 - (o.z.gone || 0), kk = D.ease(o.k) * (1 + 0.14 * Math.sin(o.k * Math.PI)); if (g <= 0.02) return; ctx.save(); ctx.globalAlpha = g; if (o.z.lit) D.raw(ctx, function(){ D.glow(ctx, o.x, o.y, o.u * 0.5, "#ffd35c", 0.8 * o.z.lit); }); dessSp(ctx, o.id, o.x, o.y, o.u, kk, o.z.vide, false, function(el){ var c0 = st.pal[o.z.i + el]; return c0 == null ? 1 : c0; }); ctx.restore(); });
      /* ---- frise des étapes ---- */
      G.fr = [10, yF, W - 10]; var LB = {couple:r.r[4] === r.o[4] ? r.r[4] : r.r[4] + ", " + r.o[4], O:"O", H:"H", e:"e⁻", OH:"OH⁻", mult:"× n", somme:"somme"}, bw = (W - 20) / K.length; K.forEach(function(z, j){ var x = 10 + j * bw, cur = j + 1 === n, dn = j + 1 < n; D.raw(ctx, function(){ D.rr(ctx, x + 2, yF, bw - 4, fh, 9); ctx.fillStyle = cur ? "#0f7a5c" : dn ? (dk ? "rgba(62,207,154,.18)" : "#dcefe8") : dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = cur || dn ? "rgba(15,122,92,.45)" : dk ? D.N.edge : "rgba(15,27,45,.14)"; ctx.lineWidth = 1; ctx.stroke(); }); var s0 = 14, l0 = z === "somme" && bw < 46 ? "Σ" : LB[z]; while (s0 > 11 && D.tw(ctx, l0, s0, 800) > bw - 8) s0 -= 0.5; if (cur) D.raw(ctx, function(){ D.T(ctx, l0, x + bw / 2, yF + fh / 2 + 0.5, {s:s0, w:800, c:"#ffffff"}); }); else D.T(ctx, l0, x + bw / 2, yF + fh / 2 + 0.5, {s:s0, w:800, c:dn ? D.GREEN : D.MUT}); });
      /* ---- lectures et note ---- */
      var fini = som && mg > 0.35, okA, okQ; function eqAt(E){ var a = compte(E[0]), b = compte(E[1]), z, ok = true; for (z in a.at) if (a.at[z] !== b.at[z]) ok = false; for (z in b.at) if (a.at[z] !== b.at[z]) ok = false; return [ok, a.q === b.q]; } var e1 = eqAt(HD[0]), e2 = eqAt(HD[1]); okA = e1[0] && e2[0]; okQ = e1[1] && e2[1];
      ro.set(0, okA ? "équilibrés" : "à équilibrer"); ro.set(1, okQ ? "équilibrées" : "à équilibrer"); ro.set(2, som && mg > 0.35 && B.g > 1 ? nf + " e⁻ (" + ne + " avant division)" : mul ? ne + " e⁻" : v >= 3 ? r.r[7] + " captés, " + r.o[7] + " cédé" + (r.o[7] > 1 ? "s" : "") : "—");
      var solid = r.r[2] === "MnO2" ? " MnO₂ est un solide brun : on dessine une unité MnO₂. En réalité, I₂ n’est pas stable en milieu basique : il s’y dismute (I⁻ et IO₃⁻). On s’arrête ici à I₂, pour l’exercice d’écriture." : "";
      if (!fini) nt.set(kd === "couple" ? "On écrit chaque couple séparément et on équilibre d’abord l’élément qui change de nombre d’oxydation (" + (r.r[4] === r.o[4] ? r.r[4] : r.r[4] + " et " + r.o[4]) + ")." + solid : kd === "O" || kd === "H" ? "Les pastilles rouges disent ce qu’il reste à équilibrer : O avec H₂O, puis H avec H⁺, puis les charges avec des électrons." : kd === "e" ? "Les électrons s’écrivent à gauche dans la réduction (captés, places en pointillé) et à droite dans l’oxydation (cédés). Le côté le plus positif descend." : kd === "OH" ? "En milieu basique, on ajoute autant de OH⁻ que de H⁺ de chaque côté : H⁺ + OH⁻ → H₂O, puis on simplifie l’eau." + solid : kd === "mult" ? "Les deux demi-équations doivent échanger le même nombre d’électrons : " + ne + "." : "Les électrons cédés par l’oxydation sont exactement ceux que capte la réduction.", "");
      else nt.set("<b>Bilan :</b> " + txtEq(B.fin) + "<br>" + (r.b ? "Milieu basique : aucun H⁺ dans le bilan." : "Milieu acide : les H⁺ restent dans le bilan.") + (r.r[0] === r.o[0] ? "<br>Dismutation : le même élément (Cl) est oxydé et réduit. Bilan divisé par " + B.g + " : " + nf + " électron échangé par Cl₂ consommé." : "") + solid, "ok");
    }
    go(1); k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.ts += dt;
      if (demo.on){ var kd = kinds()[st.n - 1]; if (kd === "somme"){ if (st.ts > FIN){ st.di = (st.di + 1) % SEQ.length; start(); } } else if (st.ts > DUR[kd]) go(st.n + 1); }
      render(); }).play();
  }
});

/* ---------- 2. Pile : Nernst, ΔG et constante d'équilibre (refonte vague 7, 26/12/2026) : la pile débite, Q augmente, E descend jusqu'à 0 quand Q = K ---------- */
var MET = {
  Zn:{e:-0.76, n:2, ion:"Zn²⁺", mc:"#9aa6b2", sc:null, b:"#7a8ca6", nm:"zinc"}, Fe:{e:-0.44, n:2, ion:"Fe²⁺", mc:"#7c7068", k:0.35, sc:[140, 192, 132], b:"#5f9a55", nm:"fer"},
  Ni:{e:-0.26, n:2, ion:"Ni²⁺", mc:"#a9a797", k:0.5, sc:[80, 170, 110], b:"#2f9a63", nm:"nickel"}, Pb:{e:-0.13, n:2, ion:"Pb²⁺", mc:"#6f7580", sc:null, b:"#7d7f9c", nm:"plomb"},
  Cu:{e:0.34, n:2, ion:"Cu²⁺", mc:"#c8743a", sc:[47, 127, 209], b:"#2f7fd1", nm:"cuivre"}, Ag:{e:0.80, n:1, ion:"Ag⁺", mc:"#d5dae0", sc:null, b:"#93a3b8", nm:"argent"}
};
/* pile écrite gauche | ion ‖ ion | droite : nombre d'électrons, E°, pente en V par décade, log K */
function pileDef(A, C, TK){ var n = A.n * C.n / gcd(A.n, C.n), pa = n / A.n, pc = n / C.n, E0 = Math.round((C.e - A.e) * 100) / 100, sl = arr(R * TK / F * Math.LN10, 4) / n;   /* 0,0592/n à 25 °C, comme dans le cours */  return {A:A, C:C, n:n, pa:pa, pc:pc, E0:E0, sl:sl, lk:E0 / sl}; }
/* état après une usure u (0 = neuve, 1 = équilibre). Le réactif limitant diminue ; tant qu'il en reste plus de 1 %, l'avancement est régulier, ensuite c'est log Q qui avance régulièrement */
function pileEtat(p, a0, c0, u){
  var lq0 = p.pa * Math.log10(a0) - p.pc * Math.log10(c0), f = p.lk >= lq0, r0 = f ? c0 : a0, kx = f ? p.pa / p.pc : p.pc / p.pa;
  function at(lr){ var r = Math.pow(10, lr), o = (f ? a0 : c0) + kx * (r0 - r); return {r:r, lr:lr, o:o, lq:f ? p.pa * Math.log10(o) - p.pc * lr : p.pa * lr - p.pc * Math.log10(o)}; }
  function solve(lq){ var lo = -95, hi = Math.log10(r0), m, i; for (i = 0; i < 70; i++){ m = (lo + hi) / 2; if ((at(m).lq > lq) === f) lo = m; else hi = m; } return (lo + hi) / 2; }
  var le = solve(p.lk), re = Math.pow(10, le), rare = re < 0.01 * r0, z, l1;
  if (!rare) z = at(u >= 1 ? le : Math.log10(r0 + (re - r0) * u)); else if (u <= 0.5) z = at(Math.log10(r0 * (1 - 1.98 * u))); else { l1 = at(Math.log10(0.01 * r0)).lq; z = at(u >= 1 ? le : solve(l1 + (p.lk - l1) * (u - 0.5) * 2)); }
  if (u >= 1) z.lq = p.lk; if (u <= 0) z.lq = lq0;
  return {f:f, r:z.r, lq0:lq0, lq:z.lq, a:f ? z.o : z.r, c:f ? z.r : z.o, la:f ? Math.log10(z.o) : z.lr, lc:f ? z.lr : Math.log10(z.o), E:p.E0 - p.sl * z.lq, rare:rare, x:(r0 - z.r) / r0, aM:f ? a0 + kx * r0 : a0, cM:f ? c0 : c0 + kx * r0, oe:at(le).o, re:re, r0:r0}; }
SFA.sim({
  id:"uc-c08-nernst-deltag", ch:"c08", tag:"Nernst",
  titre:"Pile : E°, Nernst, ΔG et constante d’équilibre",
  resume:"Une vraie pile qui débite dans une lampe : les concentrations changent, E descend le long de la droite de Nernst et s’annule quand Q = K. Pile de concentration incluse.",
  but:"Laisse la pile débiter : le métal de l’anode s’oxyde, l’ion de la cathode se réduit, Q augmente et E suit la droite de Nernst jusqu’à E = 0 (Q = K), où la lampe s’éteint. Glisse le point du graphe pour avancer ou revenir. Glisse de bas en haut dans un bécher pour changer sa concentration, ou choisis d’autres métaux.",
  aRetenir:"E = E° − (RT/nF) ln Q ; à 25 °C : E = E° − (0,0592/n) log Q. ΔG = −nFE ; ΔG° = −nFE° = −RT ln K, donc log K = (n·E°) / 0,0592. E &gt; 0 : spontané. Même métal des deux côtés : E° = 0, seule la dilution fait la pile.",
  piege:"Multiplier E° par les coefficients (E° est intensif). Oublier n dans ΔG = −nFE. Dans Q, l’ion de l’anode est au numérateur et chaque concentration porte son exposant : pour Ni | Ni²⁺ || Ag⁺ | Ag, Q = [Ni²⁺]/[Ag⁺]².",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var OP = Object.keys(MET), an = k.select("Demi-pile de gauche (anode : oxydation)", OP.map(function(m){ return [m, MET[m].ion + "/" + m]; }), "Zn", neuf), ca = k.select("Demi-pile de droite (cathode : réduction)", OP.map(function(m){ return [m, MET[m].ion + "/" + m]; }), "Cu", neuf);
    var la = k.slider("log₁₀ [ion de l’anode] au départ", -4, 0.5, 0.1, 0, "", neuf), lc = k.slider("log₁₀ [ion de la cathode] au départ", -4, 0.5, 0.1, 0, "", neuf);
    var us = k.slider("Usure (0 : neuve, 100 : équilibre ; non proportionnelle)", 0, 100, 1, 0, "", function(){ stop(); }), tc = k.slider("Température", 0, 60, 5, 25, "°C", stop);
    k.button("Laisser débiter ▶", function(){ stop(); if (us.value >= 100) us.set(0); st.run = true; }, true);
    k.button("Pile neuve", function(){ stop(); us.set(0); });
    var demo = D.demo(k, function(){ st.t = 0; st.ac = 0; st.run = false; });
    var ro = k.readouts(["E° de la pile", "Q", "E", "ΔG", "log K"]), nt = k.note("", "");
    k.note("E° (V, 25 °C) : Zn²⁺/Zn −0,76 ; Fe²⁺/Fe −0,44 ; Ni²⁺/Ni −0,26 ; Pb²⁺/Pb −0,13 ; Cu²⁺/Cu +0,34 ; Ag⁺/Ag +0,80. Curseur « Usure » : il n’est pas proportionnel à la charge débitée. Quand la réaction est presque totale, 99 % du réactif limitant sont consommés entre 0 et 50, et les dernières traces entre 50 et 100. Modèle : E° pris constant avec T, concentrations au lieu des activités, mêmes volumes dans les deux béchers. F = 96 485 C/mol.", "");
    var st = {t:0, T:0, ac:0, run:false, ouv:false, ph:0, dt:0, eL:[], eR:[], snap:true, drag:null}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.run = false; } function neuf(){ stop(); us.set(0); st.snap = true; }
    function def(){ return pileDef(MET[an.value], MET[ca.value], tc.value + 273.15); }
    function etat(u){ return pileEtat(def(), Math.pow(10, la.value), Math.pow(10, lc.value), u == null ? us.value / 100 : u); }
    function drive(t){ var A = st.ac ? ["Cu", "Cu", -2, 0] : ["Zn", "Cu", 0, 0]; if (an.value !== A[0] || ca.value !== A[1] || la.value !== A[2] || lc.value !== A[3] || tc.value !== 25){ an.set(A[0]); ca.set(A[1]); la.set(A[2]); lc.set(A[3]); tc.set(25); st.snap = true; }
      us.set(st.ac ? 100 * D.ease(X.u(t, 1.6, 7.2)) : t < 5.4 ? 50 * X.u(t, 1.2, 5.4) : 50 + 50 * D.ease(X.u(t, 7.5, 10.3))); return t > (st.ac ? 12.5 : 14.5); }
    c.pointer(function(type, p){ var g = X.inBox(G.plot, p, 8), bL = X.inBox(G.bL, p), bR = X.inBox(G.bR, p);
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : bL || bR ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = "g"; } else if (bL || bR){ stop(); st.drag = bL ? la : lc; st.y0 = p.y; st.v0 = st.drag.value; } }
      if (st.drag === "g" && type !== "up"){ var v = G.ax.ix(p.x), lo = 0, hi = 100, m, i, f = etat(0).f; for (i = 0; i < 22; i++){ m = (lo + hi) / 2; if ((etat(m / 100).lq < v) === f) lo = m; else hi = m; } us.set(Math.round((lo + hi) * 5) / 10); k.redraw(); }
      else if (st.drag && type === "drag"){ if (Math.abs(p.y - st.y0) > 3){ st.drag.set(Math.round((st.v0 + (st.y0 - p.y) / 36) * 10) / 10); us.set(0); st.snap = true; k.redraw(); } }
      if (type === "up") st.drag = null; });
    /* nombres écrits à l'écran : pente (5 décimales), log Q (2 décimales, plus si l'arrondi changeait le signe de E), puis E et ΔG calculés avec ces nombres-là */
    function ecrit(p, e){ var pt = arr(p.sl * p.n, 4), sw = arr(pt / p.n, 5), nd = X.fit(function(n){ var v = p.E0 - sw * arr(e.lq, n); return Math.abs(e.E) < 1e-9 || (Math.abs(v) >= 0.00005 && (v > 0) === (e.E > 0)); }, 2, 5), l = arr(e.lq, nd), v = p.E0 - sw * l, dE = Math.abs(v) < 0.0995 ? 4 : 3, E = arr(v, dE), k4 = pt, h = Math.abs(E) < 0.00095 ? 4 : Math.abs(E) < 0.0995 ? 3 : 2;
      return {pt:pt, sw:sw, nd:nd, l:l, E:E, dE:dE, h:h, Eh:arr(E, h), G:-p.n * F * E / 1000, k4:k4, lk:arr(p.n * p.E0 / k4, 1)}; }
    function fG(g){ var v = Math.abs(g); return v < 0.005 ? "0" : (g > 0 ? "+" : "") + sfx(g, v >= 99.5 ? 0 : v >= 9.95 ? 1 : 2); }
    function sfx(v, d){ return X.fx(arr(v, d), d); } function pr(v, d){ return v < 0 && arr(v, d) ? "(" + sfx(v, d) + ")" : sfx(v, d); }
    function conc(l){ return X.sg(Math.pow(10, l), 2); }
    function qTx(l){ var e = Math.floor(l + 1e-9), m = X.rd(Math.pow(10, l - e), 2); if (m >= 10){ m = 1; e++; } return e >= -2 && e < 2 ? X.fx(m * Math.pow(10, e), Math.max(0, 1 - e)) : X.fx(m, 1) + "·10" + X.sup(e); }
    function lampe(ctx, x, y, b){ var dk = D.dk(ctx); if (b > 0.01) D.raw(ctx, function(){ D.glow(ctx, x, y - 17, 15 + 26 * b, "#ffd84a", 0.25 + 0.6 * b); });
      D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y - 18, 12, Math.PI * 0.72, Math.PI * 2.28); ctx.quadraticCurveTo(x + 6, y - 7, x + 5.5, y - 4); ctx.lineTo(x - 5.5, y - 4); ctx.quadraticCurveTo(x - 6, y - 7, x - 7.8, y - 10.6); ctx.closePath(); ctx.fillStyle = b > 0.01 ? "rgba(255," + Math.round(238 - 14 * b) + "," + Math.round(205 - 120 * b) + ",.95)" : dk ? "#233349" : "#eef2f7"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.strokeStyle = b > 0.01 ? "#c2610c" : dk ? "#8a97aa" : "#7c8795"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 3.2, y - 5); ctx.lineTo(x - 4.2, y - 17); ctx.lineTo(x - 1.4, y - 14); ctx.lineTo(x + 1.4, y - 17); ctx.lineTo(x + 4.2, y - 14); ctx.lineTo(x + 3.2, y - 5); ctx.stroke();
        ctx.fillStyle = D.lin(ctx, x - 7, 0, x + 7, 0, [[0, "#6f7a88"], [0.4, "#d3dae3"], [1, "#5c6776"]]); D.rr(ctx, x - 6.5, y - 5, 13, 11, 2); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), p = def(), u = us.value / 100, e = etat(u), i, eq = Math.abs(p.lk - e.lq0) < 1e-6, fin = u >= 1 || eq || Math.abs(e.E) < 6e-5, ouv = st.ouv = demo.on && st.ac === 1 && st.t < 1.6, dir = fin || ouv ? 0 : e.f ? 1 : -1, same = an.value === ca.value, w = ecrit(p, e), dG = w.G, E = fin ? 0 : w.E, HL = X.halo(ctx);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var rC = e.f ? p.C : p.A, w0 = ecrit(p, etat(0)), h2 = Math.max(w.h, w0.h), lost = sfx(Math.abs(arr(w0.E, h2)) - Math.abs(arr(w.E, h2)), h2), pct = Math.round(100 * (1 - X.rd(e.r, 2) / X.rd(e.r0, 2))), msg;
      if (eq) msg = ["deux demi-piles à l’équilibre : aucun courant", "à l’équilibre : aucun courant"];
      else if (fin) msg = same ? ["mêmes concentrations des deux côtés : plus aucun courant", "mêmes concentrations : aucun courant"] : ["Q = K : équilibre, plus aucun courant", "Q = K : plus aucun courant"];
      else if (ouv) msg = ["même métal des deux côtés : est-ce une pile ?"];
      else if (demo.on && st.t < 1.6) msg = ["la pile débite : que devient la tension ?", "que devient la tension ?"];
      else if (e.rare && u > 0.5) msg = ["presque plus de " + rC.ion + " : E " + (e.f ? "s’effondre" : "remonte vers 0"), "presque plus de " + rC.ion];
      else if (e.rare && u >= 0.4) msg = [pct + " % des " + rC.ion + " ont réagi : |E| " + (Math.abs(arr(w0.E, h2)) - Math.abs(arr(w.E, h2)) < 0.2 * Math.abs(arr(w0.E, h2)) ? "n’a perdu que " : "a perdu ") + lost + " V", pct + " % des " + rC.ion + " partis : " + (e.f ? "" : "|E| ") + "−" + lost + " V"];
      else if (u > 0) msg = same ? ["la solution concentrée se dilue, l’autre se concentre", "les concentrations se rapprochent"] : [(e.f ? an.value : ca.value) + " s’oxyde, " + rC.ion + " se réduit : " + (e.f ? "Q augmente" : "Q diminue"), "Q " + (e.f ? "augmente" : "diminue") + ", E se rapproche de 0"];
      else msg = e.E < 0 ? ["E < 0 : la réaction écrite va dans l’autre sens", "E < 0 : réaction en sens inverse"] : ["(−) " + an.value + " | " + p.A.ion + " || " + p.C.ion + " | " + ca.value + " (+)"];
      if (e.f) msg = msg.map(function(z){ return z.replace("|E|", "E"); });
      X.head(ctx, W, ouv ? [["E = ?", D.INK]] : fin ? [["E = 0", D.RED], [eq ? "" : mob ? " : à plat" : " : pile à plat", D.INK]] : [["E = " + sfx(E, w.h) + " V", E < 0 ? D.RED : D.INK]], msg, ouv ? {t:"interrupteur ouvert", c:D.MUT} : {t:"ΔG = " + (fin ? "0" : fG(dG) + " kJ/mol"), c:fin ? D.MUT : dG < 0 ? D.GREEN : D.RED}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- montage ---- */
      var y0 = 90, hS = 314, gw = Math.min(W - 20, 520), gx = (W - gw) / 2, bw = Math.min(150, Math.round(gw * 0.36)), mg = mob ? 8 : 16, cL = gx + mg + bw / 2, cR = W - cL, wy = y0 + 42, yE = y0 + 58, yB = y0 + 122, bh = 121, xm = W / 2; D.card(ctx, 10, y0, W - 20, hS);
      function trait(P, col, w){ D.raw(ctx, function(){ D.line(ctx, P, col, w); }); }
      var fil = [[cL, yE], [cL, wy], [cR, wy], [cR, yE]], lit = fin || ouv ? 0 : D.clamp(Math.pow(Math.abs(E) / 1.1, 1.4), 0.07, 1), vw = Math.min(108, cR - cL - 58), vy = y0 + 56, vh = 44;
      /* voltmètre en parallèle sur la lampe */
      trait([[xm - vw / 2 - 9, wy], [xm - vw / 2 - 9, vy + 22], [xm - vw / 2, vy + 22]], dk ? "#8a97aa" : "#6b7686", 1.6); trait([[xm + vw / 2 + 9, wy], [xm + vw / 2 + 9, vy + 22], [xm + vw / 2, vy + 22]], dk ? "#8a97aa" : "#6b7686", 1.6);
      trait(fil, dk ? "#c9d3df" : "#2b333d", 2.8); lampe(ctx, xm, wy, lit);
      D.box(ctx, xm - vw / 2, vy, vw, vh, "#e6eaf0", 8); D.T(ctx, vw > 90 ? "voltmètre" : "tension", xm, vy + 10, {s:12, w:700, c:D.MUT}); D.lcd(ctx, xm - vw / 2 + 5, vy + 18, vw - 10, vh - 23, ouv ? "—" : (fin ? "0,00" : sfx(E, w.h)) + " V", mob ? 14 : 16);
      if (demo.on && st.ac === 1){ var x0 = cL, x1 = xm - vw / 2 - 9, xi = (x0 + x1) / 2, li = Math.min(15, (x1 - x0) / 2 - 3), ai = -0.62 * (1 - D.ease(X.u(st.t, 1.3, 1.6))); D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(xi - li, wy - 4, 2 * li, 8); ctx.strokeStyle = dk ? "#e3e9f3" : "#2b333d"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xi - li, wy); ctx.lineTo(xi - li + 2 * li * Math.cos(ai), wy + 2 * li * Math.sin(ai)); ctx.stroke(); [xi - li, xi + li].forEach(function(z){ ctx.fillStyle = "#c8743a"; ctx.beginPath(); ctx.arc(z, wy, 3.6, 0, 6.2832); ctx.fill(); }); }); }
      if (dir) for (i = 0; i < 7; i++){ var q = D.along(fil, st.ph + i / 7); if (Math.abs(q[0] - xm) < 12 && Math.abs(q[1] - wy) < 3) continue; electron(ctx, q[0], q[1], 5.2); }
      if (dir) D.T(ctx, dir > 0 ? "e⁻ →" : "← e⁻", (cL + xm - 12) / 2, wy - 15, {s:15, w:800, c:CE, halo:HL});
      /* places des billes dans un bécher, hors de l'électrode et du pont */
      var pw = mob ? 17 : 22, rb = mob ? 7 : 8.5, st2 = rb * 2 + 3.5, lyB = yB + bh * 0.24, bot = yB + bh - 6, gap = cR - cL - bw;
      function places(cx, s){ var C = [], P = [], x, y, i, leg = cx + s * bw * 0.36, lb = yB + bh * 0.56 + 11 + rb + 3, bx0 = cx - bw / 2 + rb + 6, bx1 = cx + bw / 2 - rb - 6; for (y = bot - rb - 2; y > lyB + rb + 3; y -= 2) for (x = bx0; x <= bx1; x += 2) if (Math.abs(x - cx) >= pw / 2 + rb + 7 && !(Math.abs(x - leg) < 12.5 + rb && y < lb)) C.push([x, y]);
        /* chaque nouvelle place est la plus éloignée des précédentes : quel que soit leur nombre, les billes occupent tout le bécher */
        while (P.length < 40){ var b0 = null, bd = P.length ? st2 : -1; C.forEach(function(q){ var d = 1e9; P.forEach(function(z){ d = Math.min(d, Math.hypot(z[0] - q[0], z[1] - q[1])); }); if (!P.length) d = -Math.hypot(q[0] - (cx - s * bw * 0.32), q[1] - (yB + bh * 0.62)) + 1e3; if (d > bd + 1e-6){ bd = d; b0 = q; } }); if (!b0) break; P.push([b0[0], b0[1]]); }
        P.forEach(function(q, i){ var sx = cx + (q[0] < cx ? -1 : 1) * (pw / 2 + 1), bs = -1; for (y = lyB + rb; y < bot - rb; y += 5){ var m = 1e9; for (var j = 0; j < i; j++) for (var f = 0; f <= 1; f += 0.125) m = Math.min(m, Math.hypot(P[j][0] - D.lerp(sx, q[0], f), P[j][1] - D.lerp(y, q[1], f))); m = Math.min(m, st2 + 1) - Math.abs(y - q[1]) * 0.01; if (m > bs){ bs = m; q[2] = y; } } }); return P; }
      if (!st.pl || st.pl.W !== W) st.pl = {W:W, L:places(cL, 1), R:places(cR, -1)};
      var cap = Math.min(st.pl.L.length, st.pl.R.length), mx = Math.max(e.aM, e.cM), un = Math.pow(10, Math.floor(Math.log10(mx / cap))), kq; [1, 2, 5, 10].some(function(z){ kq = z; return mx / (un * z) <= cap + 0.5; }); un *= kq;
      function half(cx, m, l, s, red, x, sel){ var M = m, C = Math.pow(10, l), al = M.sc ? 0.05 + (M.k || 0.62) * (1 - Math.exp(-C / 0.45)) : 0, base = X.LIQ(dk), ly, dep, w2 = red ? pw : pw * (1 - 0.3 * x), eb = bot - 8;
        BKV.draw(ctx, D, cx - bw / 2, yB, bw, bh, 0.76, base, {ticks:false, inside:function(y){ ly = y; if (M.sc) D.raw(ctx, function(){ ctx.fillStyle = "rgba(" + M.sc.join(",") + "," + (al * (dk ? 0.8 : 1)).toFixed(3) + ")"; ctx.fillRect(cx - bw / 2, y, bw, bh); }); }});
        dep = red ? Math.min(5, 6 * x) : 0; D.raw(ctx, function(){ var px = cx - w2 / 2; ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, [[0, D.shade(M.mc, -0.2)], [0.45, D.shade(M.mc, 0.35)], [1, D.shade(M.mc, -0.3)]]); D.rr(ctx, cx - pw / 2, yE - 4, pw, ly - yE + 6, 2); ctx.fill(); ctx.fillRect(px, ly + 1, w2, eb - ly - 1);
          if (!red && x > 0.02){ ctx.fillStyle = "rgba(30,38,50,.42)"; for (var j = 0; j < 26 * x; j++){ ctx.beginPath(); ctx.ellipse(px + 2 + X.hs(j, 4) * (w2 - 4), ly + 6 + X.hs(j, 3) * (eb - ly - 10), 1.1 + X.hs(j, 5), 0.9 + 0.7 * X.hs(j, 6), 0, 0, 6.2832); ctx.fill(); } }
          if (dep > 0.2){ ctx.fillStyle = D.lin(ctx, cx - pw / 2 - dep, 0, cx + pw / 2 + dep, 0, [[0, D.shade(M.mc, -0.14)], [0.5, D.shade(M.mc, 0.2)], [1, D.shade(M.mc, -0.2)]]); D.rr(ctx, cx - pw / 2 - dep, ly + 3, pw + 2 * dep, eb - ly - 3 + dep * 0.6, 3); ctx.fill(); for (var j2 = 0; j2 < 90 * x; j2++){ ctx.fillStyle = D.shade(M.mc, X.hs(j2, 10) * 0.45 - 0.2); ctx.beginPath(); ctx.arc(cx - pw / 2 - dep + X.hs(j2, 9) * (pw + 2 * dep), ly + 5 + X.hs(j2, 7) * (eb - ly - 6), 0.6 + X.hs(j2, 11) * 0.8, 0, 6.2832); ctx.fill(); } }
          ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(cx - pw / 2 - dep, ly - 0.5, pw + 2 * dep, 1.4);
          D.rr(ctx, cx - pw / 2 - 4, yE - 9, pw + 8, 9, 3); ctx.fillStyle = D.lin(ctx, 0, yE - 9, 0, yE, [[0, "#5b6675"], [1, "#2e3640"]]); ctx.fill(); });
        D.T(ctx, sel, cx - s * (pw / 2 + 8), yE + 14, {s:mob ? 16 : 18, w:800, a:s > 0 ? "right" : "left", c:D.INK}); return ly; }
      var lyL = half(cL, p.A, e.la, 1, !e.f, e.x, an.value); half(cR, p.C, e.lc, -1, e.f, e.x, ca.value); G.bL = [cL - bw / 2, yB, cL + bw / 2, yB + bh]; G.bR = [cR - bw / 2, yB, cR + bw / 2, yB + bh];
      /* billes : une par unité de concentration ; elles naissent à l'électrode qui s'oxyde et finissent sur celle qui réduit */
      [[st.eL, st.pl.L, Math.min(cap, Math.round(e.a / un)), cL, p.A], [st.eR, st.pl.R, Math.min(cap, Math.round(e.c / un)), cR, p.C]].forEach(function(z, h){ for (i = 0; i < cap; i++){ var on = i < z[2], v = z[0][i] == null || st.snap ? (on ? 1 : 0) : D.clamp(z[0][i] + (on ? 1 : -1) * st.dt / 1.1, 0, 1); z[0][i] = v; if (v <= 0) continue; var P = z[1][i], f = D.ease(v), sx = z[3] + (P[0] < z[3] ? -1 : 1) * (pw / 2 + 1), x = D.lerp(sx, P[0], f) + Math.sin(st.T * 1.3 + i * 2.1 + h) * 1.1 * f, y = D.lerp(P[2], P[1], f) + Math.cos(st.T * 1.1 + i * 1.7) * 1.1 * f; ctx.save(); ctx.globalAlpha = Math.min(1, v * 3); boule(ctx, x, y, rb * (0.55 + 0.45 * Math.min(1, v * 2)), z[4].b, v > 0.4 ? z[4].n > 1 ? "2+" : "+" : null, mob ? 10 : 11); ctx.restore(); } }); st.snap = false;
      /* pont salin : gel, cations vers la cathode, anions vers l'anode */
      var bA = cL + bw * 0.36, bZ = cR - bw * 0.36, yb = y0 + 113, yl = yB + bh * 0.56, br = [[bA, yl], [bA, yb], [bZ, yb], [bZ, yl]]; trait(br, dk ? "rgba(150,175,210,.8)" : "rgba(110,130,155,.85)", 22); trait(br, dk ? "#2a3950" : "#f6f0dc", 18.5);
      for (i = 0; i < 6; i++){ var vb = st.ph * 0.45, k1 = D.along(br, vb + i / 6), k3 = D.along(br, -vb + (i + 0.5) / 6), top = function(z){ return z[1] < yb + 0.6; }; boule(ctx, k1[0] + (top(k1) ? 0 : k1[0] < xm ? -4.7 : 4.7), k1[1] - (top(k1) ? 4.7 : 0), 4.2, "#6a4fc0"); boule(ctx, k3[0] + (top(k3) ? 0 : k3[0] < xm ? 4.7 : -4.7), k3[1] + (top(k3) ? 4.7 : 0), 4.2, "#0e7f96"); }
      var ty = yB + 20, ts = mob ? 12.5 : 14; D.T(ctx, "pont salin", xm, ty, {s:ts, w:800, c:D.MUT}); D.T(ctx, dir < 0 ? "← K⁺" : dir ? "K⁺ →" : "K⁺", xm, ty + 21, {s:ts, w:800, c:"#6a4fc0"}); D.T(ctx, dir < 0 ? "NO₃⁻ →" : dir ? "← NO₃⁻" : "NO₃⁻", xm, ty + 41, {s:ts, w:800, c:"#0e7f96"});
      if (gap > 86) D.T(ctx, "1 bille = ", xm, ty + 70, {s:13, w:700, c:D.MUT}); else D.T(ctx, "1 bille", xm, ty + 70, {s:12, w:700, c:D.MUT}); D.T(ctx, X.sg(un, 1) + " mol/L", xm, ty + 86, {s:gap > 86 ? 13 : 12, w:700, c:D.MUT});
      /* rôles, demi-équations, concentrations */
      var ya = yB + bh + 16, mw = Math.min(gw / 2 - 12, 230), cl2 = [cL, cR].map(function(x, h){ return h ? Math.min(x, W - 14 - mw / 2) : Math.max(x, 14 + mw / 2); });
      [[p.A, an.value, e.f, e.la], [p.C, ca.value, !e.f, e.lc]].forEach(function(z, h){ var x = cl2[h], ne = z[0].n > 1 ? z[0].n + " e⁻" : "e⁻", col = fin ? D.MUT : z[2] ? D.RED : D.BLUE, ar = fin ? " ⇌ " : " → ";
        if (ouv){ txt(ctx, ["demi-pile " + z[0].ion + "/" + z[1], z[0].ion + "/" + z[1]], x, ya + 10, 15, mw, {c:D.INK}); } else { txt(ctx, fin ? [z[2] ? "anode" : "cathode"] : [(z[2] ? "anode (−)" : "cathode (+)") + (D.tw(ctx, "cathode (+) : réduction", 13, 800) > mw ? "" : z[2] ? " : oxydation" : " : réduction")], x, ya, 15, mw, {c:col}); txt(ctx, z[2] ? z[1] + ar + z[0].ion + " + " + ne : z[0].ion + " + " + ne + ar + z[1], x, ya + 20, 15, mw, {c:col}); }
        txt(ctx, z[3] < -12 ? ["[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3])) + " mol/L (calcul)", "[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3])) + " (calcul)", "[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3]))] : ["[" + z[0].ion + "] = " + conc(z[3]) + " mol/L", "[" + z[0].ion + "] = " + conc(z[3])], x, ya + 40, 15, mw, {c:D.INK}); });
      /* ---- droite de Nernst ---- */
      var gy = y0 + hS + 8, gh = H - 10 - gy; D.card(ctx, 10, gy, W - 20, gh); var l1, l2, op = " / ";
      if (ouv){ l1 = ["E° = " + pr(p.C.e, 2) + " − " + pr(p.A.e, 2) + " = " + sfx(p.E0, 2) + " V : même couple des deux côtés", "E° = " + pr(p.C.e, 2) + " − " + pr(p.A.e, 2) + " = " + sfx(p.E0, 2) + " V"]; l2 = ["seules les concentrations diffèrent : " + conc(e.la) + " et " + conc(e.lc) + " mol/L", conc(e.la) + " et " + conc(e.lc) + " mol/L"]; }
      else if (fin && p.E0 === 0){ l1 = ["Q = K = 1 : E = E° = 0"]; l2 = ["ΔG = ΔG° = 0 : il fallait une différence de concentration", "ΔG = ΔG° = 0"]; }
      else if (fin){ var nE = p.n + " × " + pr(p.E0, 2), dd = op + sfx(w.k4, 4) + " = " + sfx(w.lk, 1), g0 = " × 96 485 × " + pr(p.E0, 2) + " = " + fG(-p.n * F * p.E0 / 1000) + " kJ/mol"; l1 = ["log K = (n·E°)" + op + sfx(w.k4, 4) + " = (" + nE + ")" + dd, "log K = (" + nE + ")" + dd]; l2 = ["ΔG° = −" + p.n + g0 + " : ne change pas", "ΔG° = −" + p.n + g0, "ΔG° = " + fG(-p.n * F * p.E0 / 1000) + " kJ/mol : ne change pas"]; }
      else { var nb = sfx(p.E0, 2) + " − " + sfx(w.sw, arr(w.sw, 4) === w.sw ? 4 : 5) + " × " + pr(w.l, w.nd) + " = " + sfx(w.E, w.dE) + " V"; l1 = ["E = E° − (" + sfx(w.pt, 4) + op + p.n + ")·log Q = " + nb, "E = " + nb]; l2 = ["ΔG = −nFE = −" + p.n + " × 96 485 × " + pr(w.E, w.dE) + " = " + fG(dG) + " kJ/mol", "ΔG = −" + p.n + " × 96 485 × " + pr(w.E, w.dE) + " = " + fG(dG) + " kJ/mol"]; }
      txt(ctx, l1, 22, gy + 18, 15, W - 44, {a:"left", c:D.BLUE}); txt(ctx, l2, 22, gy + 39, 15, W - 44, {a:"left", c:D.GREEN});
      var xa = Math.min(0, e.lq0, p.lk), xb = Math.max(0, e.lq0, p.lk), sp = Math.max(3, xb - xa); xa -= sp * 0.07; xb = Math.max(xb, xa + sp) + sp * 0.07;
      function nice(r, n){ var z = r / n, d = Math.pow(10, Math.floor(Math.log10(z))), m = z / d; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * d; } var EA = p.E0 - p.sl * xa, EB = p.E0 - p.sl * xb, ys = Math.max(EA, 0) - Math.min(EB, 0), y1 = Math.max(EA, 0) + ys * 0.06, yz = Math.min(EB, 0) - ys * 0.05, sx = nice(xb - xa, mob ? 5 : 7), sy = nice(y1 - yz, 3.2), xt = [], yt = [], v; if (sx < 1) sx = 1;
      for (v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx) xt.push([v, X.fx(X.rd(v, 3) || 0, 0)]); var dY = Math.max(0, -Math.floor(Math.log10(sy) + 1e-9)); for (v = Math.ceil(yz / sy - 1e-9) * sy; v <= y1 + 1e-9; v += sy) yt.push([v, X.fx(Math.abs(v) < 1e-9 ? 0 : v, dY)]);
      var g = X.plot(ctx, {L:58, R:W - 28, T:gy + 66, B:gy + gh - 33, x0:xa, x1:xb, y0:yz, y1:y1, xt:xt, yt:yt.map(function(z){ var y = gy + gh - 33 - (z[0] - yz) / (y1 - yz) * (gh - 99); return y < gy + 80 ? [z[0]] : z; }), xl:"log Q"}); G.ax = g; D.T(ctx, "E (V)", 20, g.T + 1, {s:13, w:800, c:D.INK, a:"left"}); G.plot = [g.L - 6, g.T - 6, g.R + 6, g.B + 14];
      trait([[g.L, g.Y(0)], [g.R, g.Y(0)]], dk ? "#8a97aa" : "#5f6b7a", 1.4); function L0(v){ return p.E0 - p.sl * v; }
      D.line(ctx, [[g.X(xa), g.Y(L0(xa))], [g.X(xb), g.Y(L0(xb))]], D.rgba("#1a5fa8", 0.32), 2.2); if (Math.abs(e.lq - e.lq0) > 1e-6) D.line(ctx, [[g.X(e.lq0), g.Y(L0(e.lq0))], [g.X(e.lq), g.Y(L0(e.lq))]], D.BLUE, 4);
      var xk = g.X(p.lk), hi = e.f, haut = hi || g.Y(0) + 32 > g.B, yk = g.Y(0) + (haut ? -22 : 22); if (!eq){ var kt = "Q = K", kw = D.tw(ctx, kt, 14, 800), kx = D.clamp(xk, g.L + kw / 2 + 4, g.R - kw / 2 - 2); D.line(ctx, [[xk, yk + (haut ? 9 : -9)], [xk, g.Y(0)]], D.ORANGE, 1.6, [4, 3]); D.T(ctx, kt, kx, yk, {s:14, w:800, c:CE, halo:HL, hw:4.5}); }
      if (e.rare && !eq && !ouv && (!demo.on || u >= 0.5)){ var l9 = etat(0.5).lq, x9 = g.X(l9), y9 = g.Y(L0(l9)), yl9 = hi ? Math.min(y9 - 5, g.T + 5) : Math.max(y9 + 5, g.B - 7), av = hi ? g.R - 4 - (x9 + 15) : x9 - 15 - (g.L + 4), tx; if (Math.abs(yl9 - yk) < 18) av = Math.min(av, Math.abs(kx - x9) - kw / 2 - 22); tx = ["99 % de " + rC.ion + " consommé", "99 % consommé"].filter(function(z){ return D.tw(ctx, z, 13, 800) <= av; })[0]; D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.strokeStyle = dk ? "#ffd27a" : "#b87400"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x9, y9, 4, 0, 6.2832); ctx.fill(); ctx.stroke(); }); if (tx) D.T(ctx, tx, x9 + (hi ? 15 : -15), yl9, {s:13, w:800, a:hi ? "left" : "right", c:CE, halo:HL, hw:4}); }
      D.raw(ctx, function(){ ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(xk, g.Y(0), 5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke(); });
      if (!ouv) X.dot(ctx, g.X(e.lq), g.Y(L0(e.lq)), fin ? D.RED : D.BLUE, 7);
      /* ---- lectures et note ---- */
      ro.set(0, X.fx(p.E0, 2) + " V"); ro.set(1, fin && !same ? "10<sup>" + sfx(w.lk, 1) + "</sup> (= K)" : X.htm(qTx(e.lq))); ro.set(2, ouv ? "—" : (fin ? "0,000" : sfx(E, w.dE)) + " V"); ro.set(3, ouv ? "—" : (fin ? "0" : fG(dG)) + " kJ/mol"); ro.set(4, sfx(w.lk, 1));
      var bil = coef(p.pa, an.value) + " + " + coef(p.pc, p.C.ion) + " → " + coef(p.pa, p.A.ion) + " + " + coef(p.pc, ca.value) + " ; n = " + p.n + " électron" + (p.n > 1 ? "s" : "") + " échangé" + (p.n > 1 ? "s" : "") + ". ";
      if (same) nt.set("Pile de concentration : E° = 0, E = (RT/nF)·ln([droite]/[gauche]) ; elle s’arrête quand les deux concentrations sont égales. La même loi, E proportionnel au logarithme du rapport des concentrations, donne le potentiel de membrane. n = " + p.n + " électron" + (p.n > 1 ? "s" : "") + ".", eq ? "warn" : "");
      else if (fin) nt.set("Bilan : " + bil + "À l’équilibre, E = 0 et ΔG = 0 ; ΔG° et K, eux, ne changent pas." + (e.re < 1e-9 ? " Le calcul donne [" + rC.ion + "] = " + X.htm(X.sci(e.re, 1)) + " mol/L" + (e.re < 1 / 6.022e23 ? ", soit moins d’un ion par litre : le modèle sort de son domaine. En vrai, la pile s’arrête faute de " : " : en vrai, la pile s’arrête bien avant, faute de ") + rC.ion + " à l’électrode." : ""), "ok");
      else if (e.E < 0) nt.set("Bilan écrit : " + bil + "E &lt; 0 et ΔG &gt; 0 : la réaction va dans l’autre sens. L’électrode de droite est alors l’anode, celle de gauche la cathode.", "warn");
      else nt.set("Bilan : " + bil + "E &gt; 0 et ΔG &lt; 0 : réaction spontanée. La lampe laisse passer le courant ; le voltmètre, en dérivation, lit la tension (chute de tension interne négligée).", "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(), e; st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (drive(st.t)){ st.t = 0; st.ac = 1 - st.ac; drive(0); } } else if (st.run){ us.set(Math.min(100, us.value + dt * 12)); if (us.value >= 100) st.run = false; }
      e = etat(); if (us.value < 100 && !st.ouv) st.ph += dt * 0.17 * (e.E > 0 ? 1 : e.E < 0 ? -1 : 0) * Math.min(1, 0.35 + Math.sqrt(Math.abs(e.E))) * (Math.abs(e.E) < 1e-6 ? 0 : 1); render(); }).play();
  }
});

/* ---------- 3. Dosage redox (refonte vague 7, 26/12/2026) : burette, erlenmeyer, électrode ; la couleur, les ions suivis et la courbe E(V) avancent ensemble ---------- */
var TIT = {
  mn:{f:"KMnO₄", a:"MnO₄⁻", id:"MnO4", c:0.0200, ct:"0,0200", nu:5, red:"Mn2", rn:1, rt:"Mn²⁺", E:1.51, col:"#8a1aa6", eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O"},
  cr:{f:"K₂Cr₂O₇", a:"Cr₂O₇²⁻", id:"Cr2O7", c:1 / 60, ct:"0,01667", nu:6, red:"Cr3", rn:2, rt:"Cr³⁺", E:1.33, col:"#e8851c", eq:"Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O"}
};
/* équilibre redox complet, pH 0 : même potentiel pour les deux couples et conservation des électrons ; n0, nt en mol, Vt en L */
function dosEq(t, n0, nt, Vt){ if (nt <= 0) return {E:null, fe3:0, fe2:n0, ox:0, rd:0}; var s = R * 298.15 / F * Math.LN10, lo = 0, hi = 2, E, r, q, x, i;
  for (i = 0; i < 60; i++){ E = (lo + hi) / 2; r = Math.pow(10, (E - 0.77) / s); q = Math.pow(10, t.nu * (E - t.E) / s); x = t.rn === 1 ? nt / (1 + q) : 2 * nt * Vt / (Vt + Math.sqrt(Vt * Vt + 16 * q * nt * Vt)); if (n0 * r / (1 + r) > t.nu * x) hi = E; else lo = E; }
  return {E:E, fe3:n0 * r / (1 + r), fe2:n0 / (1 + r), ox:nt - x, rd:t.rn * x}; }
/* couleur de la solution : absorbances (rouge, vert, bleu) sur 4 cm, en L·mol⁻¹·cm⁻¹ */
var EPS = {fe3:[0, 0.05, 0.45], fe2:[0.14, 0.01, 0.06], mn7:[230, 2300, 230], cr6:[2, 45, 420], cr3:[9, 3, 8]};   /* MnO₄⁻ : plafonné vers 3,5·10⁻⁴ mol/L pour que le violet reste visible */
function teinte(C){ return [0, 1, 2].map(function(j){ var A = 0; for (var z in C) A += EPS[z][j] * C[z] * 4; return Math.round([238, 245, 250][j] * Math.pow(10, -A)); }); }
/* erlenmeyer : (x, yb) milieu du fond, h hauteur, rb demi-largeur du fond, rn demi-largeur du col ; f = niveau (0 à 1 du corps) ; renvoie la surface */
function erlen(ctx, x, yb, h, rb, rn, f, col, plume, bar){ var dk = D.dk(ctx), yt = yb - h, yc = yt + h * 0.26, ys = yb - 3 - (yb - yc - 6) * f, rr = 9;
  function lg(y){ return y <= yc ? rn : D.lerp(rn, rb, (y - yc) / (yb - yc)); }
  function path(){ ctx.beginPath(); ctx.moveTo(x - rn - 3, yt - 1); ctx.lineTo(x - rn, yt + 3); ctx.lineTo(x - rn, yc - 5); ctx.quadraticCurveTo(x - rn, yc, x - rn - 3, yc + 6); ctx.lineTo(x - rb + 2, yb - rr); ctx.quadraticCurveTo(x - rb - 2, yb, x - rb + rr, yb); ctx.lineTo(x + rb - rr, yb); ctx.quadraticCurveTo(x + rb + 2, yb, x + rb - 2, yb - rr); ctx.lineTo(x + rn + 3, yc + 6); ctx.quadraticCurveTo(x + rn, yc, x + rn, yc - 5); ctx.lineTo(x + rn, yt + 3); ctx.lineTo(x + rn + 3, yt - 1); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(240,246,252,.75)"; ctx.fill(); ctx.clip(); var w = lg(ys);
    ctx.fillStyle = "rgba(" + col.join(",") + "," + (dk ? 0.78 : 0.92) + ")"; ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    if (plume && plume.a > 0.01){ var g = D.rad(ctx, x, ys + 5, 1, w * 0.62, [[0, D.rgba(plume.c, 0.75 * plume.a)], [0.5, D.rgba(plume.c, 0.3 * plume.a)], [1, D.rgba(plume.c, 0)]]); ctx.fillStyle = g; ctx.fillRect(x - w, ys, 2 * w, yb - ys); }
    ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(10,40,80,.16)"], [0.18, "rgba(255,255,255,.12)"], [0.75, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.14)"]]); ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x - w - 2, ys - 0.6, 2 * w + 4, 1.6);
    /* barreau aimanté qui tourne au fond */
    var bw = 5 + 13 * Math.abs(Math.cos(bar)); ctx.fillStyle = "#f7f9fb"; D.rr(ctx, x - bw, yb - 10, 2 * bw, 6, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rn - 6, yc + 18); ctx.lineTo(x - rb + 13, yb - 18); ctx.stroke(); });
  return ys; }
/* grande burette : w = largeur, lv = niveau, gr = nombre de graduations */
function burette(ctx, x, y0, y1, w, lv, col, open, gr){ var dk = D.dk(ctx), yb = y1 - 30, yl = D.lerp(yb - 6, y0 + 6, lv), i;
  D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "rgba(170,200,240,.2)"], [0.5, "rgba(170,200,240,.06)"], [1, "rgba(170,200,240,.2)"]] : [[0, "rgba(206,220,236,.8)"], [0.5, "rgba(252,253,255,.85)"], [1, "rgba(206,220,236,.8)"]]); ctx.fillRect(x - w / 2, y0, w, yb - y0);
    ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.beginPath(); ctx.moveTo(x - w / 2 + 1, yb - 0.5); ctx.lineTo(x + w / 2 - 1, yb - 0.5); ctx.lineTo(x + 2, yb + 8); ctx.lineTo(x + 2, y1 - 3); ctx.lineTo(x - 2, y1 - 3); ctx.lineTo(x - 2, yb + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "rgba(0,0,0,.18)"], [0.3, "rgba(255,255,255,.28)"], [0.6, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.2)"]]); ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(x - w / 2 + 1, yl - 0.7, w - 2, 1.5);
    ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(x - w / 2 - 1.5, y0); ctx.lineTo(x - w / 2, y0 + 2); ctx.lineTo(x - w / 2, yb); ctx.lineTo(x - 3, yb + 9); ctx.lineTo(x - 3, y1 - 4); ctx.lineTo(x - 1.4, y1); ctx.lineTo(x + 1.4, y1); ctx.lineTo(x + 3, y1 - 4); ctx.lineTo(x + 3, yb + 9); ctx.lineTo(x + w / 2, yb); ctx.lineTo(x + w / 2, y0 + 2); ctx.lineTo(x + w / 2 + 1.5, y0); ctx.stroke();
    for (i = 0; i <= gr; i++){ var y = D.lerp(y0 + 6, yb - 6, i / gr), dans = y > yl; ctx.strokeStyle = dans ? "rgba(255,255,255,.75)" : dk ? "rgba(200,215,235,.55)" : "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w / 2 - 1, y); ctx.lineTo(x + w / 2 - (i % 5 ? 5 : 10), y); ctx.stroke(); }
    ctx.save(); ctx.translate(x, yb + 14); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#6f9bd0"], [1, "#2c5d96"]]); D.rr(ctx, -8, -5, 16, 10, 3); ctx.fill(); ctx.rotate(open ? Math.PI / 2 : 0); D.rr(ctx, -14, -2.8, 28, 5.6, 2.8); ctx.fillStyle = dk ? "#9db8dc" : "#1f4b86"; ctx.fill(); ctx.restore(); });
  return yl; }
SFA.sim({
  id:"uc-c08-dosage-redox", ch:"c08", tag:"Dosage",
  titre:"Dosage du fer(II) par le permanganate ou le dichromate",
  resume:"Verse goutte à goutte : la couleur vire, les ions Fe²⁺ suivis deviennent Fe³⁺, la courbe E(V) se trace, et l’équivalence donne la concentration inconnue.",
  but:"Ouvre le robinet (touche la burette) et verse le titrant dans la solution de Fe²⁺. Avant l’équivalence, chaque goutte se décolore et E suit le couple Fe³⁺/Fe²⁺ ; après, le titrant reste en excès et E suit son couple. L’équivalence, repérée au saut de potentiel ou à la couleur, donne [Fe²⁺]. Tu peux aussi glisser sur le graphe.",
  aRetenir:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O : n(Fe²⁺) = 5 n(MnO₄⁻). Avec Cr₂O₇²⁻ : n(Fe²⁺) = 6 n(Cr₂O₇²⁻). À la demi-équivalence E = E°(Fe³⁺/Fe²⁺). Le permanganate violet est son propre indicateur.",
  piege:"Oublier le facteur 5 (ou 6). L’équivalence n’est pas à E = moyenne simple des E° : E<sub>éq</sub> = (E°₁ + 5E°₂)/6 pour MnO₄⁻ à pH 0, une moyenne pondérée par le nombre d’électrons. Pour Cr₂O₇²⁻, (E°₁ + 6E°₂)/7 est une valeur approchée : [Cr³⁺] intervient aussi, car 1 Cr₂O₇²⁻ donne 2 Cr³⁺.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ti = k.seg("Titrant", [["mn", "KMnO₄ 0,0200 mol/L"], ["cr", "K₂Cr₂O₇ 0,01667 mol/L"]], "mn", neuf);
    var cf = k.slider("[Fe²⁺] dans la prise (à retrouver)", 0.02, 0.20, 0.01, 0.10, "mol/L", neuf), v0 = k.slider("Volume de la prise", 10, 50, 5, 20, "mL", neuf), vv = k.slider("Volume de titrant versé", 0, 30, 0.05, 0, "mL", stop);
    k.button("Ouvrir / fermer le robinet", function(){ var p = st.pour; stop(); st.pour = !p; if (st.pour && vv.value >= vmax() - 1e-6) vv.set(0); }, true);
    k.button("+ 1 goutte (0,05 mL)", function(){ stop(); vv.set(X.rd(vv.value + 0.05, 6)); st.plu = 1; st.gt = 0; });
    k.button("Vider et recommencer", function(){ stop(); vv.set(0); });
    var demo = D.demo(k, function(){ st.t = 0; st.ac = 0; st.pour = false; });
    var ro = k.readouts(["Équivalence V<sub>éq</sub>", "E à ce volume", "[Fe²⁺]₀ déduite (V<sub>éq</sub>)"]), nt = k.note("", "");
    k.note("Modèle : équilibre redox complet à pH 0 ([H⁺] = 1 mol/L), 25 °C, activités ignorées ; E° = Fe³⁺/Fe²⁺ 0,77 V ; MnO₄⁻/Mn²⁺ 1,51 V ; Cr₂O₇²⁻/Cr³⁺ 1,33 V ; E mesuré contre l’électrode standard à hydrogène (ESH). Dans H₂SO₄ 1 mol/L, le potentiel du couple Fe³⁺/Fe²⁺ est de 0,68 V : la courbe réelle commence un peu plus bas, et elle est plus arrondie. Prise acidifiée ; H⁺, H₂O et les ions sulfate ne sont pas dessinés dans la loupe. K₂Cr₂O₇ : 0,01667 mol/L, soit 1/60. Couleurs calculées à partir des concentrations (ordres de grandeur).", "");
    var st = {t:0, T:0, ac:0, pour:false, plu:0, gt:9, dt:0, bar:0, fl:0, fx:null, drag:false, ch:{}, Ea:null, ros:0}, G = {}, tick = X.clock(), TR = 1.25;
    function tt(){ return TIT[ti.value]; } function veq(){ return cf.value * v0.value / tt().nu / tt().c; } function vmax(){ return Math.max(5, Math.ceil(X.rd(1.5 * veq(), 6) / 5) * 5); }
    function stop(){ demo.stop(); st.pour = false; } function borne(){ var m = vmax(); if (+vv.el.max !== m){ vv.el.max = m; vv.set(Math.min(vv.value, m)); } } function neuf(){ stop(); borne(); vv.set(0); st.ch = {}; }
    function calc(V){ return dosEq(tt(), cf.value * v0.value / 1000, tt().c * V / 1000, (v0.value + V) / 1000); }
    /* démonstration : écoulement jusqu'à 95 % de l'équivalence, puis goutte à goutte, puis un excès */
    function drive(t){ var z = st.ac ? "cr" : "mn"; if (ti.value !== z || cf.value !== 0.10 || v0.value !== 20){ ti.set(z); cf.set(0.10); v0.set(20); borne(); st.ch = {}; } var Ve = veq(), v;
      if (t < TR) v = 0.6 * t; else if (t < 5.8) v = D.lerp(0.6 * TR, 19, X.u(t, TR, 5.8)); else if (t < 8.8) v = 19 + 0.05 * (t < 7.3 ? Math.floor((t - 5.8) / 0.1 + 1e-6) : 15 + Math.floor((t - 7.3) / 0.3 + 1e-6)); else if (t < 14.8) v = 20; else v = D.lerp(20, 26, D.ease(X.u(t, 14.8, 17.3)));
      v = arr(v, 6); st.fl = t < 5.8 ? 1 : t < 8.8 ? 0.5 : t > 14.8 && t < 17.3 ? 1 : 0; st.fg = t < 7.3 ? (t - 5.8) / 0.1 % 1 : (t - 7.3) / 0.3 % 1; if (v > vv.value) st.plu = Math.max(st.plu, st.fl > 0.6 ? 1 : 0.8); vv.set(v); return t > 20; }
    c.pointer(function(type, p){ var g = X.inBox(G.plot, p, 8), b = X.inBox(G.bur, p); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : b ? "pointer" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = true; } else if (b){ var o = st.pour; stop(); st.pour = !o; if (st.pour && vv.value >= vmax() - 1e-6) vv.set(0); k.redraw(); } }
      if (st.drag && type !== "up"){ var v = D.clamp(G.ax.ix(p.x), 0, vmax()), Ve = veq(); if (Math.abs(G.ax.X(Ve) - p.x) < 5) v = Ve; vv.set(Math.round(v * 20) / 20); k.redraw(); } if (type === "up") st.drag = false; });
    /* ions suivis dans la loupe : groupes de nu Fe²⁺ autour d'un ion titrant ; j-ième groupe : g = avancement (0 à 1). X.sep garde 2 px entre deux ions, X.inDisk les garde entiers dans le disque.
       Le dernier Fe²⁺ ne réagit qu'à l'équivalence : tant qu'il en reste en solution, la loupe en montre un.
       Renvoie les espèces présentes [Fe²⁺, Fe³⁺, titrant, produit] */
    function disques(id, u){ var p = SPC[id]; return p.s.map(function(a){ return [(a[1] - p.cx) * u, (a[2] - p.cy) * u, ERA[a[0]] * u]; }); }
    function loupe(ctx, x, y, r, V){ var t = tt(), mn = t.rn === 1, N = mn ? 4 : 3, z = r / 80, g0 = N * V / veq(), dc = (mn ? 40 : 38) * z, d = (mn ? 20.5 : 23) * z, rf = 7.4 * z, ut = (mn ? 10 : 7.4) * z, T = st.T, i, j, E = [], M = st.mem && st.mem.k === ti.value + r ? st.mem : {}, M2 = {k:ti.value + r}, kr = 1 - Math.exp(-10 * st.dt), vu = [0, 0, 0, 0];
      function put(o, tx, ty){ var q = M[o.id]; o.x = q ? D.lerp(q[0], tx, kr) : tx; o.y = q ? D.lerp(q[1], ty, kr) : ty; E.push(o); }
      for (j = 0; j < N; j++){ var a = mn ? Math.PI / 4 + j * Math.PI / 2 : -Math.PI / 2 + j * 2 * Math.PI / 3, cx = x + dc * Math.cos(a), cy = y + dc * Math.sin(a), g = j === N - 1 ? Math.min(D.clamp(g0 - j, 0, 1), 0.85 + 0.15 * (V >= veq() - 1e-6 ? st.ros : 0)) : D.clamp(g0 - j, 0, 1), en = D.ease(X.u(g, 0.06, 0.3)), da = Math.sin(T * 0.5 + j) * 0.08;
        for (i = 0; i < t.nu; i++){ var b = a + Math.PI / t.nu + i * 2 * Math.PI / t.nu + da, on = g >= 0.36 + 0.5 * i / (t.nu - 1) - 1e-9, key = j + "." + i, v = st.ch[key]; v = v == null ? (on ? 1 : 0) : D.clamp(v + (on ? 1 : -1) * st.dt / 0.25, 0, 1); st.ch[key] = v; vu[v > 0.5 ? 1 : 0] = 1; put({id:"f" + key, v:v, c:[[0, 0, rf * (1 + 0.1 * Math.sin(v * Math.PI))]], m:1}, cx + d * Math.cos(b) + Math.sin(T * 1.7 + i * 2 + j) * 0.5, cy + d * Math.sin(b) + Math.cos(T * 1.5 + i + j * 2) * 0.5); }
        if (g > 0){ var k0 = D.ease(X.u(g, 0, 0.1)), dn = X.u(g, 0.88, 1), rm = r - 17 * z;
          if (dn < 1){ vu[2] = 1; put({id:"t" + j, al:1 - dn, k:k0, sp:t.id, u:ut * k0, c:disques(t.id, ut * k0), m:0.25, g:"g" + j}, D.lerp(x + rm * Math.cos(a), cx, en), D.lerp(y + rm * Math.sin(a), cy, en)); }
          if (dn > 0){ vu[3] = 1; for (i = 0; i < t.rn; i++){ var s2 = t.rn > 1 ? (i ? 1 : -1) * 7.4 * z : 0; put({id:"p" + j + i, al:dn, p:1, c:[[0, 0, 6.6 * z]], m:0.5, g:dn < 1 ? "g" + j : null}, cx + s2 * Math.cos(a), cy + s2 * Math.sin(a)); } } } }
      var XS = mn ? [[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60]] : [[0, 0], [52, 30], [-52, 30], [0, 60]]; for (i = 0; i < XS.length; i++){ var al = D.ease(i ? X.u(g0 - N, i + 0.3, i + 0.6) : X.u(V - veq(), 0.2, 0.6)); if (al <= 0) continue; vu[2] = 1; put({id:"x" + i, al:1, k:al, sp:t.id, u:ut * al, c:disques(t.id, ut * al), m:0.6}, x + XS[i][0] * z, y + XS[i][1] * z); }
      X.sep(E, 2.2, 90, X.inDisk(x, y, r - 3.5)); E.forEach(function(o){ M2[o.id] = [o.x, o.y]; }); st.mem = M2; st.E = E;
      E.forEach(function(o){ var q = o.v; if (q != null){ if (q > 0 && q < 1) D.raw(ctx, function(){ D.glow(ctx, o.x, o.y, rf * 2, "#ffd35c", Math.sin(q * Math.PI)); }); boule(ctx, o.x, o.y, o.c[0][2], q > 0.5 ? "#d0701c" : "#5f9a55", q > 0.5 ? "3+" : "2+", r < 78 ? 10 : 11); return; }
        ctx.save(); ctx.globalAlpha = o.al; if (o.p) boule(ctx, o.x, o.y, o.c[0][2], EL[mn ? "Mn" : "Cr"], mn ? "2+" : "3+", r < 78 ? 9.5 : 10.5); else dessSp(ctx, o.sp, o.x, o.y, o.u, 1, false, true); ctx.restore(); }); return vu; }
    /* électrode de platine : gaine, puis fil et plaque de platine bien visibles dans le liquide (dessinés après le verre) */
    function platine(ctx, x, y0, yg, y1){ D.raw(ctx, function(){ ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 4; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x, yg - 1); ctx.lineTo(x, y1 - 6); ctx.stroke(); ctx.strokeStyle = "#eef2f6"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x - 5, y1 - 11, 10, 11, 1.5); ctx.fillStyle = D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#b9c2cd"], [0.4, "#ffffff"], [1, "#98a3b0"]]); ctx.fill(); ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 1.2; ctx.stroke(); }); }
    function gaine(ctx, x, y0, yg){ D.raw(ctx, function(){ D.rr(ctx, x - 5, y0, 10, yg - y0, 3); ctx.fillStyle = D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#4b5665"], [0.4, "#8d98a7"], [1, "#39434f"]]); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = tt(), mn = t.rn === 1, V = vv.value, Ve = veq(), fini = V >= Ve - 1e-6, e = calc(V), Vt = (v0.value + V) / 1000, HL = X.halo(ctx), exc = V > Ve + 0.5, i, q = demo.on ? st.t : null, Ea = e.E == null ? null : st.Ea == null ? e.E : st.Ea, haut = fini && Ea >= calc(Ve).E - 1e-6, E2 = Ea == null ? 0 : arr(arr(Ea, 3), 2);   /* deux décimales tirées des trois décimales affichées dans les lectures */
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var ctw = +t.ct.replace(",", "."), cx3 = arr(t.nu * ctw * arr(Ve, 2) / v0.value, 3), ops = t.nu + " × " + t.ct + " × " + X.fx(Ve, 2) + " ÷ " + X.fx(v0.value, 0), res = X.fx(cx3, 3) + " mol/L", big, sm, bc = D.INK, rep = haut && (q == null || q > 11), cp = mn ? "#b0307a" : D.GREEN;
      if (rep){ big = [["[Fe²⁺]₀ = " + res, D.GREEN]]; sm = exc && (q == null || q < 17.6) ? ["excès de " + t.f + " : E suit " + t.a + "/" + t.rt] : ["dans la prise, avant dosage : " + ops, ops + " (avant dosage)", ops]; }
      else if (haut){ big = [["V_{éq} = " + X.fx(Ve, 2) + " mL", cp]]; sm = mn ? ["le rose persiste : tout le Fe²⁺ a réagi", "le rose persiste : plus de Fe²⁺"] : ["virage peu visible : on lit le saut de E", "on lit le saut de E"]; }
      else if (q != null && q < TR + 0.35){ big = "[Fe²⁺]₀ = ?"; sm = ["dans la prise acidifiée, avant dosage ; on verse " + t.f, "dans la prise acidifiée, avant dosage"]; }
      else { big = "V = " + X.fx(V, 2) + " mL"; sm = V <= 0 ? ["ouvre le robinet : combien de Fe²⁺ dans la prise ?", "combien de Fe²⁺ dans la prise ?"] : fini ? ["le potentiel saute"] : mn ? ["chaque goutte violette se décolore : il reste du Fe²⁺", "le violet se décolore : il reste du Fe²⁺"] : ["Cr₂O₇²⁻ orange devient Cr³⁺ vert : il reste du Fe²⁺", "Cr³⁺ vert se forme : il reste du Fe²⁺"]; }
      X.head(ctx, W, big, sm, rep ? {t:"V_{éq} = " + X.fx(Ve, 2) + " mL", c:cp} : {t:Ea == null ? "E : —" : "E = " + X.fx(E2, 2) + " V", c:D.BLUE}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- montage ---- */
      var y0 = 90, hS = 298, ox = Math.max(0, (W - 520) / 2), bx = (mob ? 80 : 108) + ox, rB = mob ? 44 : 53, yBe = y0 + 285, yE = y0 + 254, hE = 104, neck = mob ? 18 : 20; D.card(ctx, 10, y0, W - 20, hS);
      X.bench(ctx, 18 + ox, bx + rB + 22, yBe + 1);
      /* statif et pince */
      var xs = (mob ? 21 : 28) + ox; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xs - 3, 0, xs + 3, 0, [[0, "#8894a4"], [0.4, "#e2e7ee"], [1, "#76828f"]]); ctx.fillRect(xs - 2.5, y0 + 8, 5, yBe - y0 - 10); ctx.fillStyle = D.lin(ctx, 0, yBe - 5, 0, yBe, [[0, "#8a96a6"], [1, "#5a6572"]]); D.rr(ctx, xs - 10, yBe - 5, mob ? 24 : 30, 6, 2); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, y0 + 16, 0, y0 + 23, [[0, "#aab5c4"], [1, "#6f7d90"]]); D.rr(ctx, xs - 6, y0 + 16, bx - xs + 18, 6, 3); ctx.fill(); });
      /* agitateur magnétique */
      D.box(ctx, bx - rB - 10, yE + 3, 2 * rB + 20, 27, "#e6eaf0", 6); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a485c" : "#c9d1dc"; D.rr(ctx, bx - rB - 6, yE + 1, 2 * rB + 12, 5, 2); ctx.fill(); ctx.fillStyle = "#3ccf6e"; ctx.beginPath(); ctx.arc(bx + rB - 2, yE + 19, 3, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#4a5462"; ctx.beginPath(); ctx.arc(bx - rB + 6, yE + 18, 6, 0, 6.2832); ctx.fill(); }); D.T(ctx, "agitateur", bx + 4, yE + 19, {s:12, w:700, c:D.MUT});
      /* couleur : espèces présentes ; à l'équivalence, la première goutte en excès suffit à teinter */
      var C = {fe3:e.fe3 / Vt, fe2:e.fe2 / Vt}, xs7 = fini ? t.c * (V - Ve + 0.045) / 1000 / Vt : 0; if (mn) C.mn7 = 3.5e-4 * (1 - Math.exp(-xs7 / 3.5e-4)) * st.ros; else { C.cr6 = xs7 * st.ros; C.cr3 = e.rd / Vt; } var col = teinte(C), cap = v0.value + vmax() <= 80 ? 100 : v0.value + vmax() <= 120 ? 150 : 250, nv = Math.pow(D.clamp((v0.value + V) / cap, 0, 1), 0.5), pour = st.pour || st.fl > 0;
      /* électrode, derrière le verre */
      var ex = bx + (mob ? 10 : 11), mx = (mob ? 158 : 212) + ox * 1.35, mw = Math.min(230, W - 18 - mx), my = y0 + 10, mh = 54;
      var yg = yE - 36; gaine(ctx, ex, y0 + 134, yg); X.cable(ctx, ex, y0 + 134, mx + 2, my + mh - 5, mob ? 12 : 22);
      var ys = erlen(ctx, bx, yE, hE, rB, neck, nv, col, st.plu > 0.01 && st.ros < 0.5 ? {a:st.plu, c:t.col} : null, st.T * 9), cb = [10, 25, 50].filter(function(z){ return z >= vmax(); })[0] || 50, Vb = V > cb ? V - cb * Math.floor((V - 1e-6) / cb) : V;
      platine(ctx, ex, y0 + 134, yg, yE - 13);
      var bt = y0 + 8, bb = y0 + 141, bwid = mob ? 17 : 20, yl = burette(ctx, bx - 2, bt, bb, bwid, 1 - Vb / cb, t.col, pour, cb === 50 ? 25 : cb); G.bur = [bx - 24, bt, bx + 22, bb + 8];
      if (st.fl > 0.6 || st.pour) X.drops(ctx, bx - 2, bb + 2, ys, st.T, t.col, 3); else if (st.fl > 0 || st.gt < 0.35){ var f0 = st.fl > 0 ? st.fg : st.gt / 0.35; D.raw(ctx, function(){ ctx.fillStyle = t.col; ctx.beginPath(); ctx.arc(bx - 2, bb + 2 + (ys - bb - 2) * f0 * f0, 2.6, 0, 6.2832); ctx.fill(); }); }
      D.T(ctx, t.f, bx + 16, y0 + 32, {s:mob ? 13 : 16, w:800, a:"left", c:t.col, halo:HL}); D.T(ctx, t.ct + (mob ? "" : " mol/L"), bx + 16, y0 + (mob ? 47 : 50), {s:mob || !mn ? 12 : 13, w:700, a:"left", c:D.MUT, halo:HL}); if (mob) D.T(ctx, "mol/L", bx + 16, y0 + 61, {s:12, w:700, a:"left", c:D.MUT, halo:HL});
      var yv = D.clamp(yl, y0 + 34, bb - 40); D.T(ctx, X.fx(V, 2), bx - 16, yv, {s:mob ? 13 : 15, w:800, a:"right", c:D.INK, halo:HL}); D.T(ctx, "mL", bx - 16, yv + 15, {s:12, w:700, a:"right", c:D.MUT, halo:HL}); if (V > cb + 1e-6) D.T(ctx, (Math.floor((V - 1e-6) / cb) + 1) + "^{e} burette", bx + 16, y0 + (mob ? 78 : 68), {s:12, w:700, a:"left", c:D.ORANGE, halo:HL});
      if (!mob) ["prise", "acidifiée", X.fx(v0.value, 0) + " mL"].forEach(function(z, h){ D.T(ctx, z, bx - 50, yE - 116 + h * 14, {s:12, w:700, c:D.MUT}); });
      /* potentiomètre et loupe */
      X.meter(ctx, mx, my, mw, mh, Ea == null ? "—" : X.fx(E2, 2) + " V", st.T, mw > 130 ? "E contre l’ESH" : "E / ESH");
      var rl = Math.min(80, (W - (mob ? 156 : 22 + mx)) / 2), lx = mob ? (130 + W - 14) / 2 : mx + mw / 2, ly = my + mh + 9 + rl, vu, fy = Math.max(ys + 9, yE - 20), yc0 = yE - hE * 0.74; X.lens(ctx, lx, ly, rl, function(){ vu = loupe(ctx, lx, ly, rl, V); }, [bx + rB * 0.6, fy], function(px, py){ return py > yc0 && py < yE && px < bx + 3 + D.lerp(neck, rB, (py - yc0) / (yE - yc0)); });
      var wpt = lx - rl - 6 - (bx + neck + 7); D.T(ctx, D.tw(ctx, "platine", 13, 800) <= wpt ? "platine" : "Pt", bx + neck + 7, y0 + 146, {s:13, w:800, c:D.INK, a:"left", halo:HL});
      var LG = [["#5f9a55", "2+", "Fe²⁺"], ["#d0701c", "3+", "Fe³⁺"], [t.id, null, t.a], [mn ? EL.Mn : EL.Cr, mn ? "2+" : "3+", t.rt]], ls = mob ? 12.5 : 14, lw = LG.map(function(z){ return (z[1] ? 20 : mn ? 26 : 34) + D.tw(ctx, z[2], ls, 800); });
      [[0, 1], [2, 3]].forEach(function(rw, n){ var yy = ly + rl + 14 + n * 19, wt = lw[rw[0]] + lw[rw[1]] + 16, x = lx - wt / 2; rw.forEach(function(z){ var q = LG[z]; ctx.save(); ctx.globalAlpha = vu[z] || (z === 2 && mn && haut) ? 1 : 0.28; if (q[1]) boule(ctx, x + 8, yy, 7.5, q[0], q[1], 10); else dessSp(ctx, q[0], x + (mn ? 11 : 15), yy, mn ? 9.5 : 7.6, 1, false, true); D.T(ctx, q[2], x + (q[1] ? 20 : mn ? 26 : 34), yy, {s:ls, w:800, a:"left"}); ctx.restore(); x += lw[z] + 16; }); });
      txt(ctx, [(mn ? 20 : 18) + " ions fer suivis ; H⁺ et H₂O non dessinés", (mn ? 20 : 18) + " ions fer suivis"], lx, ly + rl + 52, 13, 2 * Math.min(lx - bx - rB - 14, W - 19 - lx), {w:700, c:D.MUT});
      /* ---- courbe E(V) ---- */
      var gy = y0 + hS + 8, gh = H - 10 - gy, vm = vmax(); D.card(ctx, 10, gy, W - 20, gh); txt(ctx, [t.eq], W / 2, gy + 19, 16, W - 40, {c:D.INK});
      var sx = vm <= 6 ? 1 : vm <= 12 ? 2 : vm <= 30 ? 5 : vm <= 60 ? 10 : vm <= 100 ? 20 : 25, xt = []; for (i = 0; i <= vm + 1e-9; i += sx) xt.push([i, String(i)]);
      var g = X.plot(ctx, {L:58, R:W - 26, T:gy + 44, B:gy + gh - 33, x0:0, x1:vm, y0:0.5, y1:1.6, xt:xt, yt:[0.6, 0.8, 1.0, 1.2, 1.4].map(function(z){ return [z, X.fx(z, 1)]; }), xl:"V versé (mL)"}); G.ax = g; G.plot = [g.L - 4, g.T - 4, g.R + 4, g.B + 14]; D.T(ctx, "E (V)", 20, g.T + 1, {s:13, w:800, a:"left"});
      function trace(vA, vB, col, w){ var P = [], n = 90, z; for (z = 0; z <= n; z++){ var x = vA + (vB - vA) * z / n; P.push([x, 0]); } [-0.3, -0.1, -0.05, -0.02, -0.01, -0.004, -0.001, 0, 0.001, 0.004, 0.01, 0.02, 0.05, 0.1, 0.3].forEach(function(dv){ var x = Ve + dv * Ve / 20; if (x > vA && x < vB) P.push([x, 0]); }); [0.002, 0.006, 0.02, 0.05, 0.1].forEach(function(dv){ var x = dv * Ve / 20; if (x > vA && x < vB) P.push([x, 0]); }); P.sort(function(a, b){ return a[0] - b[0]; }); X.clipFn(ctx, g, function(){ D.line(ctx, P.filter(function(p){ return p[0] > 0; }).map(function(p){ return [g.X(p[0]), g.Y(Math.min(Ea, calc(p[0]).E))]; }), col, w); }); }
      if (haut) D.line(ctx, [[g.X(Ve), g.B], [g.X(Ve), g.T]], mn ? "#b0307a" : D.GREEN, 1.7, [5, 4]);
      if (V > 0) trace(0, V, D.BLUE, 3.4);
      if (haut){ var pe = calc(Ve), h2 = calc(Ve / 2), lt = "V_{éq} = " + X.fx(Ve, 2) + " mL", tw = D.tw(ctx, lt, 15, 800), lf = g.X(Ve) - 9 - tw > g.L + 4, yl2 = g.Y(lf ? 1.44 : 1.12); D.T(ctx, lt, g.X(Ve) + (lf ? -9 : 11), yl2, {s:15, w:800, a:lf ? "right" : "left", c:mn ? "#b0307a" : D.GREEN, halo:HL}); D.T(ctx, "E_{éq} = " + X.fx(arr(arr(pe.E, 3), 2), 2) + " V", g.X(Ve) + (lf ? -9 : 11), yl2 + 18, {s:13, w:700, a:lf ? "right" : "left", c:D.MUT, halo:HL});
        X.dot(ctx, g.X(Ve / 2), g.Y(h2.E), D.ORANGE, 4.5); var dt2 = mob || g.X(Ve) - g.L < 222 ? "½V_{éq} : " + X.fx(h2.E, 2) + " V" : "½V_{éq} : E = E°(Fe³⁺/Fe²⁺) = " + X.fx(h2.E, 2) + " V", dw = D.tw(ctx, dt2, 13, 800); D.T(ctx, dt2, D.clamp(g.X(Ve / 2), g.L + dw / 2 + 6, g.X(Ve) - 6 > g.L + dw + 8 ? g.X(Ve) - 6 - dw / 2 : 1e4), g.Y(h2.E) + 17, {s:13, w:800, c:CE, halo:HL}); }
      if (V > 0) X.dot(ctx, g.X(V), g.Y(Ea), D.BLUE, 7); else X.dot(ctx, g.X(0), g.Y(0.55), D.BLUE, 7);
      /* ---- lectures et note ---- */
      ro.set(0, haut ? X.fx(Ve, 2) + " mL" : "—"); ro.set(1, Ea == null ? "—" : X.fx(arr(Ea, 3), 3) + " V"); ro.set(2, haut ? res : "—");
      nt.set(V <= 0 ? "Pas encore de Fe³⁺ : le potentiel n’est pas défini. Ouvre le robinet." : !fini ? "Avant l’équivalence : mélange Fe²⁺/Fe³⁺, E varie lentement (tampon redox)." + (mn ? " MnO₄⁻ est décoloré dès qu’il rencontre Fe²⁺ ; Fe³⁺ donne la teinte jaune pâle." : " Cr³⁺ donne la teinte verte.") : !exc ? "Équivalence : n(Fe²⁺) = " + t.nu + " × n(" + t.a + ") = " + t.nu + " × " + t.ct + " × " + X.fx(Ve, 2) + "·10<sup>−3</sup> = " + X.htm(X.sg(t.nu * ctw * arr(Ve, 2) / 1000, 3)) + " mol. Le potentiel saute." + (mn ? " Une goutte de permanganate en excès suffit à donner le rose persistant." : " La teinte change peu : on suit E, ou on ajoute un indicateur redox.") : "Après l’équivalence : " + t.a + " en excès, E suit le couple " + t.a + "/" + t.rt + ".", fini && !exc ? "ok" : "");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.gt += dt; st.plu *= Math.exp(-dt * 3.2); st.dt0 = dt;
      if (demo.on){ st.t += dt; if (drive(st.t)){ st.t = 0; st.ac = 1 - st.ac; vv.set(0); drive(0); } } else { st.fl = 0; if (st.pour){ var Ve = veq(), v = vv.value, d = Math.abs(v - Ve) < 0.04 * Ve ? Ve / 60 : Ve / 7; var n2 = v + d * dt; if (v < Ve - 1e-6 && n2 > Ve) n2 = Ve; vv.set(n2); st.plu = 1; if (n2 >= vmax() - 1e-6) st.pour = false; } }
      var e1 = calc(vv.value).E, lent = demo.on || st.pour || st.gt < 1; st.Ea = e1 == null ? null : st.Ea == null || !lent || e1 < st.Ea ? e1 : Math.min(e1, st.Ea + 1.35 * dt); st.ros = vv.value >= veq() - 1e-6 ? lent ? Math.min(1, st.ros + dt / 0.35) : 1 : 0;
      render(); }).play();
  }
});

/* ---------- 4. Électrolyse et Faraday ---------- */
var ELY = {
  cu:{nom:"CuSO₄(aq), électrodes inertes",cat:{p:"Cu(s)",z:2,M:63.55,solid:true,why:"Cu²⁺ (E° = +0,34 V) est réduit avant H₂O (≈ −0,41 V à pH 7)."},an:{p:"O₂(g)",z:4,M:32.0,why:"H₂O est oxydée (SO₄²⁻ est déjà au degré maximal et ne réagit pas)."}},
  ag:{nom:"AgNO₃(aq), électrodes inertes",cat:{p:"Ag(s)",z:1,M:107.87,solid:true,why:"Ag⁺ (E° = +0,80 V) est réduit en premier."},an:{p:"O₂(g)",z:4,M:32.0,why:"H₂O est oxydée ; NO₃⁻ ne réagit pas."}},
  nacl:{nom:"NaCl(aq) concentré, électrodes inertes",cat:{p:"H₂(g)",z:2,M:2.016,why:"Na⁺ (E° = −2,71 V) n’est pas réduit dans l’eau : c’est H₂O qui l’est, d’où OH⁻."},an:{p:"Cl₂(g)",z:2,M:70.9,why:"Cl⁻ est oxydé à la place de H₂O (surtension sur O₂) : procédé chlore-soude."}},
  eau:{nom:"H₂SO₄ dilué (électrolyse de l’eau)",cat:{p:"H₂(g)",z:2,M:2.016,why:"Réduction de H⁺ (ou de H₂O)."},an:{p:"O₂(g)",z:4,M:32.0,why:"Oxydation de H₂O : 2 H₂O → O₂ + 4 H⁺ + 4 e⁻."}},
  nacl_f:{nom:"NaCl fondu",cat:{p:"Na(l)",z:1,M:22.99,solid:true,why:"Sans eau, Na⁺ est le seul cation : il est réduit."},an:{p:"Cl₂(g)",z:2,M:70.9,why:"Cl⁻ est le seul anion."}}
};
SFA.sim({
  id:"uc-c08-electrolyse-faraday", ch:"c08", tag:"Électrolyse",
  titre:"Électrolyse : qui réagit, combien se forme ?",
  resume:"Compétition ion contre eau à chaque électrode, puis masses et volumes par la loi de Faraday.",
  but:"Choisis l’électrolyte, l’intensité et la durée. La simulation désigne les produits et calcule charge, quantité d’électrons, masses et volumes de gaz.",
  aRetenir:"Q = I·t ; n(e⁻) = Q/F ; n(produit) = n(e⁻)/z, avec z = nombre d’électrons par molécule ou atome formé (Cu : 2 ; Ag : 1 ; H₂ : 2 ; O₂ : 4 ; Cl₂ : 2). Gaz : V = nRT/P.",
  piege:"Confondre mol de e⁻ et mol de produit. Oublier que dans l’eau Na⁺ n’est pas réduit. z(O₂) = 4, pas 2. Convertir les minutes en secondes.",
  build:function(k,S){
    var c = k.canvas(0, {ratio:1.12});
    var el = k.select("Électrolyte",[["cu","CuSO₄(aq)"],["ag","AgNO₃(aq)"],["nacl","NaCl(aq) concentré"],["eau","H₂SO₄ dilué (eau)"],["nacl_f","NaCl fondu"]],"cu");
    var I = k.slider("Intensité I",0.1,10,0.1,2,"A");
    var t = k.slider("Durée t",1,180,1,30,"min");
    var ro = k.readouts(["Charge Q","n(e⁻)","Cathode (−)","Anode (+)"]);
    var nt = k.note("","");
    var IONS = {cu:[["Cu²⁺","SO₄²⁻"],"#2f7fd1"], ag:[["Ag⁺","NO₃⁻"],"#9aa5b1"], nacl:[["Na⁺","Cl⁻"],"#b8c4d6"], eau:[["H⁺","SO₄²⁻"],"#d9e3ef"], nacl_f:[["Na⁺","Cl⁻"],"#f2c38a"]};
    var EQ = {cu:["Cu²⁺ + 2 e⁻ → Cu","2 H₂O → O₂ + 4 H⁺ + 4 e⁻"], ag:["Ag⁺ + e⁻ → Ag","2 H₂O → O₂ + 4 H⁺ + 4 e⁻"], nacl:["2 H₂O + 2 e⁻ → H₂ + 2 OH⁻","2 Cl⁻ → Cl₂ + 2 e⁻"], eau:["2 H⁺ + 2 e⁻ → H₂","2 H₂O → O₂ + 4 H⁺ + 4 e⁻"], nacl_f:["Na⁺ + e⁻ → Na","2 Cl⁻ → Cl₂ + 2 e⁻"]};
    var GAS = {"H₂(g)":"#9fb4d0","O₂(g)":"#c0321d","Cl₂(g)":"#8fbf3a"};
    var tt = 0;
    var lp = k.loop(function(dt){ tt += dt * (0.4 + 0.18 * I.value); k.redraw(); }); lp.play();
    k.draw(function(){
      var d=ELY[el.value], ctx=c.ctx, W=c.W, H=c.H, P=S.draw.palette, ion = IONS[el.value];
      var Q=I.value*t.value*60, ne=Q/F, nc=ne/d.cat.z, na=ne/d.an.z;
      function fmtp(p,n,Mm,solid){ if (solid) return S.fmt(n*Mm,n*Mm<1?3:2)+" g de "+p; var v=n*0.0821*298; return S.fmt(v,v<1?3:2)+" L de "+p+" (25 °C, 1 atm)"; }
      ro.set(0,S.fmt(Q,0)+" C"); ro.set(1,S.sci(ne,3)+" mol"); ro.set(2,fmtp(d.cat.p,nc,d.cat.M,d.cat.solid)); ro.set(3,fmtp(d.an.p,na,d.an.M,d.an.solid));
      UC.bg(c, "#f8fafd", "#ffffff");
      var bx = W * 0.1, bw = W * 0.8, by = H * 0.34, bh = H * 0.46, ex1 = bx + bw * 0.24, ex2 = bx + bw * 0.76, eTop = 66, eBot = by + bh * 0.84, lvl = by + 18;
      /* liquide */
      var g = ctx.createLinearGradient(0, lvl, 0, by + bh); g.addColorStop(0, S.draw.tint(el.value === "cu" ? "#2f7fd1" : "#8fa7c4", el.value === "cu" ? 0.25 : 0.12)); g.addColorStop(1, S.draw.tint(el.value === "cu" ? "#2f7fd1" : "#8fa7c4", el.value === "cu" ? 0.45 : 0.22));
      ctx.fillStyle = g; ctx.fillRect(bx + 2, lvl, bw - 4, bh - 20);
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(bx - 4, by); ctx.lineTo(bx, by + 4); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + 4); ctx.lineTo(bx + bw + 4, by); ctx.stroke();
      /* générateur et fils */
      S.draw.rrect(c, W / 2 - 46, 10, 92, 26, 6); ctx.fillStyle = "#13233a"; ctx.fill();
      S.draw.text(c, "−", W / 2 - 36, 23, {size:16, color:"#fff"}); S.draw.text(c, "+", W / 2 + 36, 23, {size:16, color:"#fff"}); S.draw.text(c, I.value.toFixed(1).replace(".", ",") + " A", W / 2, 23, {size:10, color:"#8fe0b0", mono:true});
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(W / 2 - 46, 23); ctx.lineTo(ex1, 23); ctx.lineTo(ex1, eTop); ctx.moveTo(W / 2 + 46, 23); ctx.lineTo(ex2, 23); ctx.lineTo(ex2, eTop); ctx.stroke();
      /* électrons : vers la cathode (fil gauche), depuis l'anode (fil droit) */
      function along(pts, u){ var L = [], tot = 0, i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]); L.push(l); tot += l; } var d0 = u * tot; for (i = 0; i < L.length; i++){ if (d0 <= L[i]){ var f = d0 / L[i]; return [pts[i][0] + (pts[i+1][0] - pts[i][0]) * f, pts[i][1] + (pts[i+1][1] - pts[i][1]) * f]; } d0 -= L[i]; } return pts[pts.length - 1]; }
      for (var j = 0; j < 7; j++){ var u = ((tt * 0.5 + j / 7) % 1);
        var q1 = along([[W / 2 - 46, 23], [ex1, 23], [ex1, eTop]], u), q2 = along([[ex2, eTop], [ex2, 23], [W / 2 + 46, 23]], u);
        S.draw.dot(c, q1[0], q1[1], 3.2, "#1f4b9e"); S.draw.dot(c, q2[0], q2[1], 3.2, "#1f4b9e"); }
      S.draw.text(c, "e⁻", ex1 - 14, 44, {size:10, color:P.acc}); S.draw.text(c, "e⁻", ex2 + 14, 44, {size:10, color:P.acc});
      /* électrodes */
      var th = d.cat.solid ? Math.min(12, 2 + nc * d.cat.M * 2.5) : 0, depCol = {cu:"#b87333", ag:"#c9ced6", nacl_f:"#b4bcc7"}[el.value] || "#5b6573";
      ctx.fillStyle = "#3b4757"; ctx.fillRect(ex1 - 6, eTop, 12, eBot - eTop); ctx.fillRect(ex2 - 6, eTop, 12, eBot - eTop);
      if (d.cat.solid){ ctx.fillStyle = depCol; ctx.fillRect(ex1 - 6 - th, by + 40, th, eBot - by - 40); ctx.fillRect(ex1 + 6, by + 40, th * 0.2, eBot - by - 40); }
      S.draw.label(c, "cathode (−)", ex1, eTop - 4, {color:P.red, size:10.5, base:"bottom"}); S.draw.label(c, "anode (+)", ex2, eTop - 4, {color:P.acc, size:10.5, base:"bottom"});
      /* ions qui dérivent */
      var n = 5;
      for (var i = 0; i < n; i++){
        var ph = ((tt * 0.25 + i / n) % 1), yy = lvl + 14 + ((i * 47) % 100) / 100 * (bh - 54);
        var xc = bx + 12 + (1 - ph) * ((ex1 - 16) - (bx + 12)) + ((i * 13) % 7) * 3, xa = (ex2 + 16) + ph * ((bx + bw - 12) - (ex2 + 16)) - ((i * 11) % 7) * 3;
        /* cations vers la cathode (gauche) : ils entrent par la droite du compartiment et se dirigent à gauche */
        var xcat = ex1 + 14 + (1 - ph) * (ex2 - ex1 - 28), xan = ex2 - 14 - (1 - ph) * (ex2 - ex1 - 28);
        S.draw.label(c, ion[0][0], xcat, yy, {color:"#a52a1a", size:9.5}); S.draw.label(c, ion[0][1], xan, yy + 14, {color:"#1f4b9e", size:9.5});
      }
      /* bulles de gaz */
      function bubbles(x, kind, nmol){
        var colr = GAS[kind]; if (!colr) return;
        for (var b = 0; b < 8; b++){ var ph2 = ((tt * 0.5 + b / 8) % 1), yb = eBot - ph2 * (eBot - lvl), xb = x + (b % 2 ? 12 : -12) + Math.sin(ph2 * 9 + b) * 5; ctx.save(); ctx.globalAlpha = 0.85 * (1 - ph2 * 0.3); ctx.fillStyle = colr; ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(xb, yb, 3 + (b % 3), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
        S.draw.label(c, kind.replace("(g)", "") + " ↑", x, lvl - 12, {color:"#0f1b2d", size:10.5});
      }
      if (!d.cat.solid) bubbles(ex1, d.cat.p); else S.draw.label(c, d.cat.p.replace("(s)", "").replace("(l)", "") + " déposé", ex1, eBot + 12, {color:"#7a4a1a", size:10.5, fill:"rgba(255,255,255,.9)"});
      bubbles(ex2, d.an.p);
      S.draw.text(c, d.nom, W / 2, by + bh + 14, {size:10.5, color:P.grey});
      var ey = by + bh + 36;
      S.draw.text(c, EQ[el.value][0], ex1 - 4, ey, {size:10, color:P.red, math:true, weight:700}); S.draw.text(c, EQ[el.value][1], W - 4, ey + 16, {size:10, color:P.acc, math:true, weight:700, align:"right"});
      c.ctx.textAlign = "left";
      nt.set("<b>Cathode :</b> "+d.cat.why+"<br><b>Anode :</b> "+d.an.why,"");
    });
  }
});

/* ---------- 5. Potentiel de membrane (refonte vague 7, 26/12/2026) : membrane, canaux, ions des deux côtés, gradient et force électrique, Nernst puis Goldman ---------- */
var IOM = {K:{t:"K⁺", z:1, i:140, o:4.5, c:"#6a4fc0"}, Na:{t:"Na⁺", z:1, i:12, o:145, c:"#d98a12"}, Cl:{t:"Cl⁻", z:-1, i:4, o:110, c:"#2f9e63"}, Ca:{t:"Ca²⁺", z:2, i:0.0001, o:2}};
/* flux unidirectionnels (sortant, entrant) du modèle à champ constant ; leur rapport vaut 1 à l'équilibre de Nernst */
function fluxG(z, P, ci, co, u){ var q = z * u; if (Math.abs(q) < 1e-4) return [P * ci, P * co]; return [P * q * ci / (1 - Math.exp(-q)), P * q * co / (Math.exp(q) - 1)]; }
SFA.sim({
  id:"uc-c08-potentiel-membrane", ch:"c08", tag:"Nernst en biologie",
  titre:"Potentiel de membrane : Nernst et Goldman",
  resume:"Une membrane, des canaux et des ions : K⁺ sort, l’intérieur devient négatif jusqu’au potentiel d’équilibre de Nernst ; on ouvre Na⁺ et Cl⁻, et c’est le potentiel de repos de Goldman.",
  but:"Au départ, tous les canaux sont fermés. On ouvre les canaux K⁺ : le gradient de concentration (flèche noire) pousse K⁺ dehors, l’intérieur devient négatif et la force électrique (flèche bleue) le retient. Quand les deux flèches se compensent, V = E<sub>K</sub>. Touche un canal pour l’ouvrir ou le fermer, glisse la ligne E<sub>K</sub> du graphe pour changer la kaliémie, règle les perméabilités.",
  aRetenir:"E<sub>ion</sub> = (RT/zF) ln([ion]<sub>ext</sub>/[ion]<sub>int</sub>) (≈ 61,5/z·log₁₀ à 37 °C, en mV). Potentiel de repos (Goldman) : intermédiaire entre les E<sub>ion</sub>, d’autant plus proche de E<sub>ion</sub> que la membrane est perméable à cet ion ; au repos il est proche de E<sub>K</sub> car P(K) domine. Hyperkaliémie : E<sub>K</sub> monte, la cellule se dépolarise.",
  piege:"Nernst : z porte son signe (Cl⁻ : z = −1). On met l’extérieur au numérateur pour la convention « potentiel intérieur − extérieur ». Un ion à l’équilibre de Nernst n’a plus de flux net, mais des ions passent encore dans les deux sens ; et au potentiel de repos, K⁺ et Na⁺ ne sont pas à l’équilibre.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ko = k.slider("[K⁺] extracellulaire", 1, 20, 0.5, 4.5, "mmol/L", reg), TK = k.slider("Température", 290, 315, 1, 310, "K", reg);
    var pna = k.slider("P(Na⁺) relative à P(K⁺) = 1", 0.01, 1, 0.01, 0.04, "", function(){ reg(); st.op.Na = true; }), pcl = k.slider("P(Cl⁻) relative à P(K⁺) = 1", 0, 1, 0.05, 0.45, "", function(){ reg(); st.op.Cl = pcl.value > 0; });
    k.button("K⁺ seul (Nernst)", function(){ stop(); st.op = {K:true, Na:false, Cl:false}; }, true);
    k.button("K⁺, Na⁺ et Cl⁻ (Goldman)", function(){ stop(); st.op = {K:true, Na:true, Cl:true}; });
    k.button("Tout fermer, V = 0", function(){ stop(); st.op = {K:false, Na:false, Cl:false}; st.V = 0; });
    var demo = D.demo(k, function(){ st.t = 0; raz(); });
    var ro = k.readouts(["E<sub>K</sub>", "E<sub>Na</sub>", "E<sub>Cl</sub>", "E<sub>Ca</sub>", "Potentiel de membrane V"]), nt = k.note("", "");
    k.note("Valeurs typiques (mmol/L, int. / ext.) : K⁺ 140 / 4,5 ; Na⁺ 12 / 145 ; Cl⁻ 4 / 110 ; Ca²⁺ 0,0001 / 2. Perméabilités relatives P(K⁺) : P(Na⁺) : P(Cl⁻) = 1 : 0,04 : 0,45, mesurées sur l’axone géant de calmar au repos (Hodgkin et Katz) ; elles changent d’une cellule à l’autre. RT/F = 26,71 mV à 310 K. Modèle de Goldman à champ constant ; les pompes ne sont pas dessinées (elles maintiennent les gradients). Durée ralentie : en réalité, V s’établit en quelques millisecondes. Des anions organiques (gris) et d’autres ions complètent la neutralité.", "");
    var st = {t:0, T:0, V:0, op:{K:false, Na:false, Cl:false}, gp:{K:0, Na:0, Cl:0}, h:[], ev:[], ac:{}, hid:{}, dt:0, drag:false}, G = {}, tick = X.clock(), KS = ["K", "Na", "Cl"], TS = [1.1, 7.6, 13.5, 20.5];
    function stop(){ demo.stop(); } function reg(){ stop(); if (!st.op.K && !st.op.Na && !st.op.Cl) st.op = {K:true, Na:true, Cl:pcl.value > 0}; } function raz(){ st.V = 0; st.op = {K:false, Na:false, Cl:false}; st.h = []; st.th = 0; st.ev = []; st.hid = {}; ko.set(4.5); TK.set(310); pna.set(0.04); pcl.set(0.45); }
    function rt(){ return X.rd(R * TK.value / F * 1000, 4); } function cO(n){ return n === "K" ? ko.value : IOM[n].o; } function En(n){ return rt() / IOM[n].z * Math.log(cO(n) / IOM[n].i); }
    function P(n){ return st.op[n] ? n === "K" ? 1 : n === "Na" ? pna.value : pcl.value : 0; }
    /* sens du flux net : 1 = sort, −1 = entre, 0 = équilibre */
    function sens(n, strict){ var f = fluxG(IOM[n].z, 1, IOM[n].i, cO(n), st.V / rt()); return !strict && Math.abs(f[0] - f[1]) < 2e-3 * (f[0] + f[1]) ? 0 : f[0] > f[1] ? 1 : -1; }
    function Vinf(){ var a = P("K") * ko.value + P("Na") * IOM.Na.o + P("Cl") * IOM.Cl.i, b = P("K") * IOM.K.i + P("Na") * IOM.Na.i + P("Cl") * IOM.Cl.o; return a > 0 ? rt() * Math.log(a / b) : st.V; }
    function drive(t){ var o = st.op; o.K = t >= TS[0]; o.Na = o.Cl = t >= TS[1]; var q = arr(t < TS[2] ? 4.5 : 4.5 + 4.5 * D.ease(X.u(t, TS[2], TS[2] + 1.6)), 1);   /* par pas de 0,1 mmol/L : le calcul écrit utilise la valeur affichée */ if (Math.abs(ko.value - q) > 1e-6) ko.set(q); return t > TS[3]; }
    function mV(v){ return (v > 0.0499 ? "+" : "") + X.fx(v, 1); }
    c.pointer(function(type, p){ var ch = null, g = G.g && p.x > G.g.L - 4 && p.x < c.W - 12 && Math.abs(p.y - G.g.Y(En("K"))) < 10; if (G.ch) G.ch.forEach(function(q){ if (Math.abs(p.x - q[1]) < 34 && p.y > q[2] - 44 && p.y < q[2] + 74) ch = q[0]; });
      if (type === "move"){ c.cv.style.cursor = ch ? "pointer" : g ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (ch){ stop(); st.op[ch] = !st.op[ch]; if (ch === "Cl" && st.op.Cl && pcl.value === 0) pcl.set(0.45); k.redraw(); } else if (g){ stop(); st.drag = true; reg(); } }
      if (st.drag && type !== "up"){ ko.set(Math.round(D.clamp(IOM.K.i * Math.exp(G.g.iy(p.y) / rt()), 1, 20) * 2) / 2); k.redraw(); } if (type === "up") st.drag = false; });
    /* places des billes : tirage régulier puis répulsion, hors des objets (ban) et des billes déjà posées (fix = [x, y, rayon]) */
    function semis(n, R0, ban, seed, fix, rb){ var L = [], i, j, it, q = 0, x, y, ok; function dans(z){ return ban.filter(function(b){ return z[0] > b[0] && z[0] < b[2] && z[1] > b[1] && z[1] < b[3]; })[0]; }
      for (i = 0; i < n; i++){ ok = null; for (j = 0; j < 200 && !ok; j++){ q++; x = R0[0] + (q * 0.754877666 + seed * 0.37) % 1 * (R0[2] - R0[0]); y = R0[1] + (q * 0.569840291 + seed * 0.61) % 1 * (R0[3] - R0[1]); if (!dans([x, y])) ok = [x, y]; } if (ok) L.push(ok); }
      for (it = 0; it < 160; it++){ var dm = 2 * rb + 9 - it * 0.03; for (i = 0; i < L.length; i++){ var A = L[i]; for (j = i + 1; j < L.length; j++){ var B = L[j], dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 0.01, o = dm - d; if (o > 0){ o *= 0.25; A[0] -= dx / d * o; A[1] -= dy / d * o; B[0] += dx / d * o; B[1] += dy / d * o; } }
        (fix || []).forEach(function(z){ var ex = A[0] - z[0], ey = A[1] - z[1], h = Math.hypot(ex, ey) || 0.01, w = z[2] + rb + 3.5 - h; if (w > 0){ A[0] += ex / h * w; A[1] += ey / h * w; } });
        var bn = dans(A); if (bn){ var K4 = [A[0] - bn[0], bn[2] - A[0], A[1] - bn[1], bn[3] - A[1]], cand = [bn[0] - R0[0], R0[2] - bn[2], bn[1] - R0[1], R0[3] - bn[3]].map(function(v){ return v > 0; }), m = -1; K4.forEach(function(v, w2){ if (cand[w2] && (m < 0 || v < K4[m])) m = w2; }); if (m === 0) A[0] = bn[0] - 0.01; else if (m === 1) A[0] = bn[2] + 0.01; else if (m === 2) A[1] = bn[1] - 0.01; else if (m === 3) A[1] = bn[3] + 0.01; }
        A[0] = D.clamp(A[0], R0[0], R0[2]); A[1] = D.clamp(A[1], R0[1], R0[3]); } } return L; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), HL = X.halo(ctx), CG = "#13233a", i, Vi = Vinf(), fixe = Math.abs(st.V - Vi) < 0.004 && !(demo.on && st.t > TS[2] && ko.value < 8.999), V = fixe ? Vi : st.V, nb = KS.filter(function(n){ return P(n) > 0; }), seul = nb.length === 1 ? nb[0] : null, u = V / rt();
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var big = "V = " + mV(V) + " mV", sm, chip = null, bc = D.INK;
      if (!nb.length) sm = Math.abs(V) < 0.05 ? ["canaux fermés : que se passe-t-il si on ouvre K⁺ ?", "que se passe-t-il si on ouvre K⁺ ?"] : ["canaux fermés : V ne change plus"];
      else if (seul && fixe){ var io = IOM[seul], rr = X.fx(rt() / Math.abs(io.z), 2), num = io.z > 0 ? X.fx(cO(seul), seul === "K" && cO(seul) % 1 ? 1 : 0) + "/" + io.i : io.i + "/" + io.o; big = "E_{" + seul + "} = " + mV(V) + " mV"; bc = io.c; sm = ["Nernst : " + rr + " × ln(" + num + ") = " + mV(V) + " mV", rr + " × ln(" + num + ") = " + mV(V) + " mV"]; chip = {t:mob ? "équilibre" : "les deux forces se compensent", c:io.c}; }
      else if (seul){ sm = seul === "K" && sens("K", true) > 0 ? ["K⁺ sort : l’intérieur devient négatif"] : [IOM[seul].t + (sens(seul, true) > 0 ? " sort" : " entre") + " : V tend vers E_{" + seul + "}"]; }
      else if (fixe){ chip = {t:"Goldman", c:D.RED}; bc = D.RED; if (st.op.K && st.op.Na && st.op.Cl) big = (mob ? "repos : " : "V repos = ") + mV(V) + " mV"; if (demo.on && ko.value > 8.999){ var a0 = rt() * Math.log((4.5 + P("Na") * 145 + P("Cl") * 4) / (140 + P("Na") * 12 + P("Cl") * 110)); sm = ["hyperkaliémie : " + mV(a0) + " → " + mV(V) + " mV, dépolarisation", "hyperkaliémie : " + mV(a0) + " → " + mV(V) + " mV"]; }
        else sm = st.op.K && st.op.Na && st.op.Cl && pna.value < 0.2 && 2 * (V - rt() * Math.log(ko.value / 140)) < rt() * Math.log(145 / 12) - V ? ["entre E_{Na} et E_K, bien plus près de E_K", "bien plus près de E_K que de E_{Na}"] : ["moyenne selon les perméabilités (Goldman)", "selon les perméabilités"]; }
      else sm = demo.on && st.t > TS[2] ? ["[K⁺] extérieur passe de 4,5 à 9 mmol/L", "[K⁺] ext. : 4,5 → 9 mmol/L"] : demo.on ? ["on ouvre aussi Na⁺ et Cl⁻ : V remonte"] : ["V tend vers sa nouvelle valeur"];
      X.head(ctx, W, [[big, bc]], sm, chip, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- milieux et membrane ---- */
      var y0 = 90, hS = 324, ym = y0 + 146, hm = 23, xc = [0.19, 0.5, 0.81].map(function(f){ return 10 + f * (W - 20); }), r = mob ? 6.4 : 7.6, T = st.T; D.card(ctx, 10, y0, W - 20, hS);
      ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hS - 2, 11); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, ym, dk ? [[0, "#17304c"], [1, "#1c3a5a"]] : [[0, "#eef6fd"], [1, "#dcebf8"]]); ctx.fillRect(10, y0, W - 20, ym - y0); ctx.fillStyle = D.lin(ctx, 0, ym, 0, y0 + hS, dk ? [[0, "#3a3222"], [1, "#2c271d"]] : [[0, "#fbf0d8"], [1, "#fdf7ea"]]); ctx.fillRect(10, ym, W - 20, y0 + hS - ym); });
      var pas = 12.4, nl = Math.ceil((W - 20) / pas); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#4d4433" : "#f3dfb4"; ctx.fillRect(10, ym - hm + 3, W - 20, 2 * hm - 6); ctx.lineWidth = 1.5; ctx.lineCap = "round"; for (i = 0; i <= nl; i++){ var x = 10 + i * pas + 3; if (xc.some(function(q){ return Math.abs(q - x) < 25; })) continue; [-1, 1].forEach(function(s){ var w = Math.sin(T * 1.4 + i * 0.7 + s) * 1.2, yh = ym + s * hm + w * 0.5; ctx.strokeStyle = dk ? "#a8905c" : "#cda75a"; [-2.6, 2.6].forEach(function(o){ ctx.beginPath(); ctx.moveTo(x + o * 0.7, yh); ctx.quadraticCurveTo(x + o + w, ym + s * hm * 0.55, x + o - w * 0.8, ym + s * 3); ctx.stroke(); }); D.ball(ctx, x, yh, 5.7, dk ? "#c98a4b" : "#e0954a"); }); } });
      /* voltmètre, microélectrode (dans la cellule) et référence (dehors) */
      var vw = mob ? 98 : 122, vx = W - 18 - vw, vy = y0 + 28, vh = 46, xp = xc[1] + (xc[2] - xc[1]) * 0.44, yp = ym + 52; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9fb0c8" : "#3a4656"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(vx + 2, vy + 16); ctx.quadraticCurveTo(xp, vy + 12, xp, vy + 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(vx + vw - 14, vy + vh); ctx.lineTo(vx + vw - 14, ym - 46); ctx.stroke();
        ctx.fillStyle = dk ? "#c5cfdd" : "#8b97a6"; D.rr(ctx, vx + vw - 17, ym - 60, 6, 20, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(xp - 5, vy + 38); ctx.lineTo(xp + 5, vy + 38); ctx.lineTo(xp + 1.1, yp); ctx.lineTo(xp - 1.1, yp); ctx.closePath(); ctx.fillStyle = dk ? "rgba(200,220,245,.55)" : "rgba(214,230,246,.95)"; ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.3; ctx.stroke(); });
      D.box(ctx, vx, vy, vw, vh, "#e6eaf0", 8); D.T(ctx, "int. − ext.", vx + vw / 2, vy + 11, {s:12, w:700, c:D.MUT}); D.lcd(ctx, vx + 6, vy + 20, vw - 12, vh - 26, mV(V) + " mV", mob ? 14 : 16);
      /* ions : une bille pour 5 mmol/L */
      if (!st.pl || st.pl.W !== W){ var RE = [18 + r, y0 + 28 + r, W - 18 - r, ym - hm - 18 - r], RA = [18 + r, ym + hm + 20 + r, W - 18 - r, y0 + hS - 40 - r], bE = [[vx - r - 3, 0, W, vy + vh + r + 3], [vx + vw - 21 - r, 0, vx + vw - 7 + r, ym], [xp - 7 - r, 0, xp + 7 + r, ym], [Math.min(xp, vx) - r - 4, vy + 6 - r, Math.max(xp, vx) + r + 4, vy + 40 + r]], bI = [[xp - 5 - r, 0, xp + 5 + r, yp + 3 + r]]; xc.forEach(function(q, j){ var lw = mob ? 33 : 40, l0 = j || W < 350 ? 0 : mob ? 56 : 62, xm0 = Math.max(q, 14 + l0); bE.push([q - 11 - r, ym - 52, q + 11 + r, ym]); bI.push([Math.min(q - lw, xm0 - l0) - r, 0, Math.max(q + lw, xm0 + l0) + r, ym + hm + 62 + r]); });
        var pr2 = semis(4, [RA[0] + 7, mob ? ym + hm + 74 : RA[1] + 8, RA[2] - 7, RA[3] - 4], (mob ? [] : bI.map(function(b){ return [b[0] - 6, b[1], b[2] + 6, b[3] + 6]; })), 41, null, 34); st.pl = {W:W, p:pr2, o:semis(55, RE, bE, 11, null, r), i:semis(31, RA, bI, 23, pr2.map(function(q){ return [q[0], q[1], 13]; }), r)}; st.ev = []; }
      function ion(x, y, n, a){ if (a <= 0.02) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); boule(ctx, x, y, r * (0.5 + 0.5 * Math.min(1, a)), IOM[n].c, IOM[n].z > 0 ? "+" : "−", 12); ctx.restore(); }
      var nKo = Math.max(1, Math.round(ko.value / 5)), LO = [], LI = []; for (i = 0; i < 29; i++) LO.push(["Na", i + 4]); for (i = 0; i < 22; i++) LO.push(["Cl", i + 33]); for (i = 0; i < nKo; i++) LO.push(["K", i]); for (i = 0; i < 28; i++) LI.push(["K", i]); LI.push(["Na", 28], ["Na", 29], ["Cl", 30]);
      st.pl.p.forEach(function(q, j){ var x = q[0] + Math.sin(T * 0.5 + j) * 1.5, y = q[1] + Math.cos(T * 0.6 + j * 2) * 1.5; D.raw(ctx, function(){ [[-6, 2, 7], [6, 1, 7.5], [0, -5, 7]].forEach(function(z){ D.ball(ctx, x + z[0], y + z[1], z[2], dk ? "#8a97aa" : "#a9b3c0"); }); [[-6, 2], [6, 1], [0, -5]].forEach(function(z){ D.T(ctx, "−", x + z[0], y + z[1], {s:12, w:800, c:"#ffffff"}); }); }); });
      function pose(L, S0, cote){ L.forEach(function(q){ var s = S0[q[1]], id = cote + q[1]; if (!s) return; var h = st.hid[id]; ion(s[0] + Math.sin(T * 0.9 + q[1] * 2.3) * 1.3, s[1] + Math.cos(T * 0.8 + q[1] * 1.7) * 1.3, q[0], h == null ? 1 : D.clamp(h, 0, 1)); }); } pose(LO, st.pl.o, "o"); pose(LI, st.pl.i, "i"); G.LO = LO; G.LI = LI;
      /* charges en excès le long de la membrane, proportionnelles à |V| */
      var nq = Math.floor((W - 36) / 21), CH = []; for (i = 0; i < nq; i++){ var xq = 24 + i * 21; if (xc.every(function(q){ return Math.abs(q - xq) > 31; }) && Math.abs(xq - xp) > 9) CH.push([xq, X.hs(i, 61)]); } var ph = Math.abs(V) / 100; CH.forEach(function(q){ var a = D.clamp((ph - q[1] * 0.95) * 8, 0, 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; [[-1, V < 0], [1, V > 0]].forEach(function(z){ D.raw(ctx, function(){ ctx.fillStyle = z[1] ? "#c8372d" : "#1a5fa8"; ctx.beginPath(); ctx.arc(q[0], ym + z[0] * (hm + 11.5), 5.2, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q[0] - 2.7, ym + z[0] * (hm + 11.5)); ctx.lineTo(q[0] + 2.7, ym + z[0] * (hm + 11.5)); if (z[1]){ ctx.moveTo(q[0], ym + z[0] * (hm + 11.5) - 2.7); ctx.lineTo(q[0], ym + z[0] * (hm + 11.5) + 2.7); } ctx.stroke(); }); }); ctx.restore(); });
      /* canaux */
      G.ch = KS.map(function(n, j){ return [n, xc[j], ym]; });
      function canal(n, x){ var o = D.ease(st.gp[n]), ext = mob ? 23 : 24.5, gp2 = 1 + (mob ? 8.2 : 9.4) * o, lw = ext - gp2, col = IOM[n].c; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1a2a3e" : "#f7fafd"; ctx.fillRect(x - gp2 - 1, ym - hm - 8, 2 * gp2 + 2, 2 * hm + 16); [-1, 1].forEach(function(s){ var xa = x + s * gp2, xb = x + s * (gp2 + lw); ctx.beginPath(); ctx.moveTo(xa, ym - hm - 5); ctx.quadraticCurveTo(xa + s * 2, ym - hm - 11, x + s * (gp2 + lw * 0.55), ym - hm - 11); ctx.quadraticCurveTo(xb, ym - hm - 10, xb, ym - hm); ctx.lineTo(xb - s * 1.5, ym); ctx.lineTo(xb, ym + hm); ctx.quadraticCurveTo(xb, ym + hm + 10, x + s * (gp2 + lw * 0.55), ym + hm + 11); ctx.quadraticCurveTo(xa + s * 2, ym + hm + 11, xa, ym + hm + 5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, Math.min(xa, xb), 0, Math.max(xa, xb), 0, [[0, D.shade(col, 0.2)], [0.45, D.shade(col, 0.45)], [1, D.shade(col, -0.1)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.3); ctx.lineWidth = 1.2; ctx.stroke(); }); }); }
      xc.forEach(function(x, j){ canal(KS[j], x); });
      /* ions qui traversent */
      st.ev.forEach(function(e){ var x = xc[KS.indexOf(e.n)], s = e.out ? 1 : -1, y1 = ym + s * (hm + 24), y2 = ym - s * (hm + 24), f = e.t, f1, f2, yb = ym + s * (hm + 17), yt = ym - s * (hm + 17), sa = e.x0 < x ? -1 : 1, sb = e.x1 < x ? -1 : 1, A = [[e.x0, e.y0], [x + sa * 34, yb], [x, yb]], B = [[x, yt], [x + sb * 34, yt], [e.x1, e.y1]], p; if (Math.abs(e.x0 - x) < 34 && s < 0) A[1][0] = (e.x0 + x) / 2; if (s > 0) A = [[e.x0, e.y0], [e.xl, e.y0], [e.xl, yb], [x, yb]]; else B[1][0] = e.xl;
        if (f < 0.4){ f1 = D.ease(f / 0.4) * 0.999; p = D.along(A, f1); } else if (f < 0.66) p = [x, D.lerp(yb, yt, (f - 0.4) / 0.26)]; else { f2 = (f - 0.66) / 0.34 * 0.999; p = D.along(B, f2); } ion(p[0], p[1], e.n, Math.min(e.id ? 1 : f / 0.12, (1 - f) / 0.12)); });
      /* forces : longueur proportionnelle à |E_ion| (gradient) et à |V| (électrique) */
      KS.forEach(function(n, j){ var x = xc[j], z = IOM[n].z, sc = 0.44, E = En(n), a = st.gp[n]; if (a > 0.05){ ctx.save(); ctx.globalAlpha = a; [[E, 1, -1, CG], [V, -1, 1, D.BLUE]].forEach(function(q){ var dir = (z * q[0] < 0 ? -1 : 1) * q[1], L = Math.abs(q[0]) * sc; if (L < (q[3] === D.BLUE ? 10 : 5)) return; var xx = x + q[2] * (mob ? 31 : 34); D.arrow(ctx, xx, ym - dir * L / 2, xx, ym + dir * (L / 2 + 2), "#ffffff", 8.5, 16); D.arrow(ctx, xx, ym - dir * L / 2, xx, ym + dir * L / 2, q[3], 4.6, 12); }); ctx.restore(); }
        D.T(ctx, "canal " + IOM[n].t, x, ym + hm + 36, {s:mob ? 13 : 14, w:800, c:IOM[n].c, halo:dk ? "#3a3222" : "#fbf0d8", hw:4.5}); var pt = st.op[n] ? (W >= 350 && n === "K" ? "perméabilité " : "") + "P = " + (n === "K" ? "1" : X.fx(n === "Na" ? pna.value : pcl.value, 2)) : "fermé", ps = mob ? 12 : 13.5; var pw = D.tw(ctx, pt, ps, 700) / 2; D.T(ctx, pt, D.clamp(x, 14 + pw, W - 14 - pw), ym + hm + 53, {s:ps, w:700, c:st.op[n] ? D.INK : D.MUT, halo:dk ? "#3a3222" : "#fbf0d8", hw:4.5}); });
      /* légendes des milieux */
      function leg(tit, V0, y, hal, vif){ var s = mob ? 12.5 : 14, P0 = [[tit + " ", D.INK]], x = 22, w0; KS.forEach(function(n, j){ P0.push([IOM[n].t + " " + V0[j], IOM[n].c]); if (j < 2) P0.push(["  ", D.INK]); }); P0.push([" mmol/L", D.MUT]); while (s > 11 && X.segW(ctx, P0, s) > W - 40) s -= 0.5; if (X.segW(ctx, P0, s) > W - 40) P0.pop();
        if (!vif) X.seg(ctx, P0, x, y, s, "left", hal);
        else { X.seg(ctx, P0.slice(0, 1), x, y, s, "left", hal); w0 = D.tw(ctx, P0[0][0], s, 800); var wk = D.tw(ctx, P0[1][0], s, 800); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#f4c542" : "#ffe08a"; D.rr(ctx, x + w0 - 2, y - s * 0.72, wk + 5, s * 1.42, 5); ctx.fill(); D.T(ctx, P0[1][0], x + w0, y, {s:s, w:800, a:"left", c:"#3f2c91"}); }); X.seg(ctx, P0.slice(2), x + w0 + wk, y, s, "left", hal); } }
      leg("extérieur", [X.fx(ko.value, 1).replace(",0", ""), "145", "110"], y0 + 15, dk ? "#17304c" : "rgba(255,255,255,.85)", ko.value !== 4.5); leg("intérieur", ["140", "12", "4"], y0 + hS - 29, dk ? "#2e291e" : "rgba(255,255,255,.85)"); txt(ctx, W < 350 ? ["1 bille = 5 mmol/L ; P : perméabilité"] : ["1 bille = 5 mmol/L ; gris : anions organiques", "1 bille = 5 mmol/L"], 22, y0 + hS - 12, 12.5, W - 40, {w:700, c:D.MUT, a:"left"});
      ctx.restore();
      /* ---- V au cours du temps ---- */
      var gy = y0 + hS + 8, gh = H - 10 - gy; D.card(ctx, 10, gy, W - 20, gh); var lx = 24, ls = mob ? 12.5 : 14; [[CG, mob ? "gradient" : "gradient de concentration"], [D.BLUE, "force électrique"]].forEach(function(q){ D.arrow(ctx, lx, gy + 24, lx, gy + 9, q[0], 3.6, 9); lx += 10; lx += D.T(ctx, q[1], lx, gy + 17, {s:ls, w:800, a:"left", c:q[0]}) + 20; }); [mob && seul && fixe ? "se compensent" : null, "longueur en mV", "en mV"].some(function(z){ if (!z || lx - 8 + D.tw(ctx, z, 13, 700) > W - 18) return false; D.T(ctx, z, lx - 8, gy + 17, {s:13, w:700, a:"left", c:z === "se compensent" ? D.INK : D.MUT}); return true; });
      var eK = En("K"), t0 = Math.max(0, (st.th || 0) - 15), RL = mob ? 78 : 92, mn2 = Math.min(eK, V), mx2 = Math.max(En("Na"), V); st.h.forEach(function(q){ if (q[0] > t0 - 0.3){ mn2 = Math.min(mn2, q[1]); mx2 = Math.max(mx2, q[1]); } }); var yb = Math.min(-108, mn2 - 8), yh = Math.max(82, mx2 + 10); var g = X.plot(ctx, {L:50, R:W - 14 - RL, T:gy + 40, B:gy + gh - 20, x0:t0, x1:t0 + 16, y0:yb, y1:yh, xt:[], yt:[-100, -50, 0, 50].map(function(z){ return [z, X.fx(z, 0)]; })}); G.g = g; D.T(ctx, "mV", 19, g.T + 1, {s:13, w:800, a:"left"}); D.T(ctx, "temps (ralenti)", g.R, g.B + 10, {s:12, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ D.line(ctx, [[g.L, g.Y(0)], [g.R, g.Y(0)]], dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.35)", 1.2); });
      var LB = []; KS.forEach(function(n){ var vu = n === "K" ? !demo.on || st.vuK : st.op[n]; if (!vu) return; var E = En(n); D.line(ctx, [[g.L, g.Y(E)], [g.R, g.Y(E)]], IOM[n].c, 1.8, [5, 4]); LB.push([g.Y(E), "E_{" + n + "} " + mV(E), IOM[n].c, 13]); });
      if (st.h.length > 1) X.clipFn(ctx, g, function(){ D.line(ctx, st.h.filter(function(q){ return q[0] > t0 - 0.3; }).map(function(q){ return [g.X(q[0]), g.Y(q[1])]; }), D.RED, 3.4); }); X.dot(ctx, g.X(st.th || 0), g.Y(V), D.RED, 6);
      LB.push([g.Y(V), "V " + mV(V), D.RED, 15]); LB.sort(function(a, b){ return a[0] - b[0]; }); var yy = LB.map(function(q){ return q[0]; }), it; for (it = 0; it < 60; it++) for (i = 1; i < yy.length; i++){ var gapY = 16.5 - (yy[i] - yy[i - 1]); if (gapY > 0){ yy[i] += gapY / 2; yy[i - 1] -= gapY / 2; } } var ov = Math.max(0, yy[yy.length - 1] - (g.B + 6)); if (ov) for (i = yy.length - 1; i >= 0; i--){ yy[i] -= ov; if (i && yy[i] - yy[i - 1] >= 16.5 + ov) break; }
      LB.forEach(function(q, j){ D.line(ctx, [[g.R + 2, q[0]], [g.R + 11, yy[j]]], q[2], 1.3); D.T(ctx, q[1], g.R + 14, yy[j], {s:mob ? Math.min(12.5, q[3]) : q[3], w:800, c:q[2], a:"left"}); });
      if (!demo.on) X.dot(ctx, g.L + 10, g.Y(eK), IOM.K.c, 5);
      /* ---- lectures et note ---- */
      ro.set(0, mV(eK) + " mV"); ro.set(1, mV(En("Na")) + " mV"); ro.set(2, mV(En("Cl")) + " mV"); ro.set(3, (En("Ca") > 0 ? "+" : "") + X.fx(En("Ca"), 0) + " mV"); ro.set(4, mV(V) + " mV");
      var par = {"1":[], "-1":[], "0":[]}; nb.forEach(function(n){ par[sens(n, !!seul && !fixe)].push(IOM[n].t); }); function et(L){ return L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0]; }
      var fx = [[1, " sort", " sortent"], [-1, " entre", " entrent"], [0, " est à l’équilibre", " sont à l’équilibre"]].filter(function(q){ return par[q[0]].length; }).map(function(q){ var L = par[q[0]]; return et(L) + q[L.length > 1 ? 2 : 1]; }).join(", ");
      nt.set(!nb.length ? "Tous les canaux sont fermés : malgré les différences de concentration, aucun ion ne passe et V reste constant."
        : seul && fixe ? "Équilibre de Nernst pour " + IOM[seul].t + " : les deux flèches ont la même longueur et des sens opposés, les deux forces se compensent, autant d’ions entrent que sortent. Il a suffi d’un très petit nombre d’ions déplacés : les concentrations ne changent presque pas."
        : seul ? "Un seul ion passe : " + fx + ", et V tend vers son potentiel d’équilibre (Nernst)."
        : "<b>Goldman :</b> V = " + X.fx(rt(), 2) + " × ln[(" + (st.op.K ? S.fmt(ko.value, 1) : "0") + " + " + S.fmt(P("Na"), 2) + " × 145 + " + S.fmt(P("Cl"), 2) + " × 4)/(" + (st.op.K ? "140" : "0") + " + " + S.fmt(P("Na"), 2) + " × 12 + " + S.fmt(P("Cl"), 2) + " × 110)] = " + mV(Vi) + " mV. " + (fixe ? "V ne change plus, mais les flux ne sont pas nuls : " + fx + ". Les charges se compensent au total, et des transporteurs, dont la pompe Na⁺/K⁺ (non dessinée), entretiennent les gradients." : "En ce moment, " + fx + "."), "");
    }
    raz(); k.draw(render);
    k.loop(function(){ var dt = Math.min(tick(), 0.25); st.dt = dt; st.T += dt; st.th = (st.th || 0) + dt;
      if (demo.on){ st.t += dt; if (st.t < TS[0]) st.vuK = false; if (drive(st.t)){ st.t = 0; raz(); st.vuK = false; } }
      KS.forEach(function(n){ st.gp[n] = D.clamp(st.gp[n] + (st.op[n] ? 1 : -1) * dt / 0.4, 0, 1); });
      var Vi = Vinf(); if (KS.some(function(n){ return P(n) > 0; })){ var dV = Vi - st.V, pasV = Math.max(Math.abs(dV) * (1 - Math.exp(-dt / 0.6)), 4 * dt); st.V = Math.abs(dV) <= pasV ? Vi : st.V + (dV > 0 ? pasV : -pasV); } if (Math.abs(st.V - En("K")) < 0.05) st.vuK = true;
      st.h.push([st.th, st.V]); if (st.h.length > 1600) st.h.shift();
      /* passages : fréquence proportionnelle aux flux du modèle, plafonnée ; un seul sens à la fois dans un canal */
      if (st.pl && G.LO){ var u = st.V / rt(); KS.forEach(function(n, j){ var fl = fluxG(IOM[n].z, P(n), IOM[n].i, cO(n), u); [1, 0].forEach(function(o){ var key = n + o, rate = Math.min(3.6, 0.085 * fl[o ? 0 : 1]); st.ac[key] = Math.min(1.5, (st.ac[key] || 0) + rate * dt); if (st.ac[key] < 1) return; if (st.ev.some(function(e){ return e.n === n && (e.out === !!o ? e.t < 0.2 : e.t < 0.72); })) return; st.ac[key] -= 1;
          var x = 10 + [0.19, 0.5, 0.81][j] * (c.W - 20), ym = 236, hm0 = 23, S0 = o ? st.pl.i : st.pl.o, L = (o ? G.LI : G.LO).filter(function(q){ return q[0] === n && S0[q[1]] && st.hid[(o ? "i" : "o") + q[1]] == null; }), b = null, bd = 130; L.forEach(function(q){ var d = Math.hypot(S0[q[1]][0] - x, S0[q[1]][1] - ym) * (0.8 + 0.5 * Math.random()); if (d < bd){ bd = d; b = q; } });
          var id = b ? (o ? "i" : "o") + b[1] : null, sg = o ? 1 : -1; if (id) st.hid[id] = -1.4; var mb = c.W < 420, of = (j || c.W < 350 ? mb ? 33 : 40 : mb ? 57 : 63) + (mb ? 6.4 : 7.6) + 3, sd = o && b ? (S0[b[1]][0] < x ? -1 : 1) : Math.random() < 0.5 ? -1 : 1; if (x + sd * of < 20 || x + sd * of > c.W - 20) sd = -sd; var x2 = o ? D.clamp(x + (Math.random() < 0.5 ? -1 : 1) * (40 + 22 * Math.random()), 28, c.W - 28) : D.clamp(x + sd * (of + 12 * Math.random()), 24, c.W - 24), xe = 10 + (0.5 + 0.31 * 0.44) * (c.W - 20); if (Math.abs(x2 - xe) < 16) x2 = xe + (x > xe ? 17 : -17); st.ev.push({xl:x + sd * of, n:n, out:!!o, t:0, id:id, x0:b ? S0[b[1]][0] : o ? x + sd * of : x + (Math.random() - 0.5) * 40, y0:b ? S0[b[1]][1] : ym + sg * 62, x1:x2, y1:ym - sg * (hm0 + 20 + 26 * Math.random())}); }); });
        st.ev.forEach(function(e){ e.t += dt / 1.15; }); st.ev = st.ev.filter(function(e){ return e.t < 1; }); Object.keys(st.hid).forEach(function(q){ st.hid[q] += dt / 0.9; if (st.hid[q] >= 1) delete st.hid[q]; }); }
      render(); }).play();
  }
});

})();
