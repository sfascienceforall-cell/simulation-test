/* SFA · scène animée de la page chimie/ph-metre/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; bloc privé de ce fichier */
var LABC = (function(){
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
/* BKV : bécher en volume du labo épuré (lot K2, 25/12/2026) : verre teinté, liquide en dégradé, ménisque, graduations, reflet doux le long de la paroi ; bloc privé de ce fichier */
var BKV = (function(){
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
/* aides de dessin (vague 7, décembre 2026) : nombres, bandeau, verrerie, loupe, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(LABC);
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
  X.mn = 11;   /* corps minimal en pixels logiques : 11 px réels à l'écran */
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
    while (s > (o.mn || 15) && X.segW(ctx, big, s) + cw > W - 48) s -= 0.5;
    var bw = X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw && 24 + bw + cw < W - 18) D.tag(ctx, chip.t, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? 13 : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var t = X.pick(ctx, small, o.fx ? ss : Math.max(X.mn, ss - 2), sw, W - 46); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.5);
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
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 12, {s:Math.max(12, X.mn), w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - (o.gy || 7), a.Y(t[0]), {s:Math.max(12, X.mn), w:600, c:D.MUT, a:"right"}); });
    D.raw(ctx, function(){ D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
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
/* texte en segments [texte, couleur] qui rétrécit pour tenir dans mw ; centré en x (ou à gauche, a = "left") */
function segFit(ctx, P, x, y, s, mw, a, halo){ while (s > X.mn && X.segW(ctx, P, s) > mw) s = Math.max(X.mn, s - 0.5); X.seg(ctx, P, x, y, s, a || "center", halo); return s; }
function txt(ctx, L, x, y, s, mw, o){ var t = X.pick(ctx, L, Math.max(12, X.mn, s - 2.5), (o && o.w) || 800, mw); o = o || {}; while (s > X.mn && D.tw(ctx, t, s, o.w || 800) > mw) s = Math.max(X.mn, s - 0.5); o.s = s; o.w = o.w || 800; return D.T(ctx, t, x, y, o); }
/* arrondi « à la main » : la moitié s'éloigne de zéro, comme on arrondit sur papier (1,0825 → 1,083) */
function arr(v, d){ var q = Math.pow(10, d), r = Math.round(Math.abs(v) * q + 1e-6) / q; return v < 0 && r ? -r : r; }
/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* position dans une suite d'instants : K = [[t, v], …], adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* texte qui suit la démo : L = [[t0, texte], …] → dernier texte commencé */
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
/* couleur de texte : version claire ou version nuit */
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
/* dessine fn dans les couleurs exactes du canevas, avec une opacité */
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
/* gaine de verre : dégradé horizontal clair, contour */
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
/* corps minimal garanti partout : 11 px réels, même quand la scène est réduite sur un téléphone étroit ; D.T0 = sans minimum (lettres des atomes) */
var DT = D.T; D.tw0 = D.tw; D.T0 = function(ctx, t, x, y, o){ var w = D.tw, r; D.tw = D.tw0; r = DT(ctx, t, x, y, o); D.tw = w; return r; }; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
/* les anciennes pages posent leurs classes sur tous les boutons au chargement : on rend aux boutons à choix de la scène leur style et leur état ; L = [réglages k.seg] */
function propre(L){ /* la page repeint les curseurs toutes les 150 ms (retard visible pendant la démo) : ceux de la scène sont peints par le moteur seul */
  [].forEach.call(document.querySelectorAll("#scene input[type=range]"), function(r){ Object.defineProperty(r, "_sv", {configurable:true, get:function(){ return r.value + "|" + r.min + "|" + r.max; }, set:function(){}}); });
  function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
/* ---------- pH-mètre : étalonner (tampons 7,00 et 4,00), rincer, mesurer ; ce que mesure la sonde, c'est une tension ---------- */
/* modèle de l'électrode : U = U7 + s·(7 − pH) ; électrode un peu usée : U7 = −20,0 mV au lieu de 0, s = 56,2 mV par unité de pH au lieu de 59,16 (2,303·RT/F à 25 °C) */
var U7 = -20.0, SL = 56.2, NER = 2.302585 * 8.314462 * 298.15 / 96485.33 * 1000;
/* solutions à 0,010 mol/L : mêmes pKa et même calcul exact (électroneutralité, Kw = 1,0·10⁻¹⁴) que les outils de la page */
var SOL = {ac:{n:"CH₃COOH", pK:[4.76], z0:0}, hcl:{n:"HCl", an:1}, nh4:{n:"NH₄Cl", pK:[9.25], z0:1, an:1}, bic:{n:"NaHCO₃", pK:[6.35, 10.33], z0:0, cat:1}, nh3:{n:"NH₃", pK:[9.25], z0:1}};
function parts10(pH, pK){ var l = [0], a = 0, s = 0; pK.forEach(function(p){ a += pH - p; l.push(a); }); var m = Math.max.apply(null, l), t = l.map(function(v){ var e = Math.pow(10, v - m); s += e; return e; }); return t.map(function(e){ return e / s; }); }
function pHsol(o, C){ var lo = -1, hi = 15; for (var i = 0; i < 60; i++){ var m = (lo + hi) / 2, h = Math.pow(10, -m), q = h - 1e-14 / h + (o.cat || 0) * C - (o.an || 0) * C; if (o.pK) parts10(m, o.pK).forEach(function(f, j){ q += C * f * (o.z0 - j); }); if (q > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
Object.keys(SOL).forEach(function(q){ SOL[q].pH = pHsol(SOL[q], 0.010); });

SFA.sim({
  id:"ph-metre", ch:"x", titre:"Calculer un pH", resume:"",
  but:"Un pH-mètre ne mesure pas un pH : il mesure une tension, et il la traduit. Attrape la sonde et plonge-la dans un bécher : tampon 7,00, tampon 4,00 (appuie sur CAL dans chacun), eau distillée pour rincer, puis ta solution. Compare avec et sans étalonnage.",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> glisse la sonde d’un bécher à l’autre, et appuie sur CAL dans chaque tampon.", ""), sol = k.select("Solution à mesurer (0,010 mol/L)", Object.keys(SOL).map(function(q){ return [q, SOL[q].n]; }), "ac", function(){ stop(); st.pH = SOL[sol.value].pH; va(3); });
    var ou = k.seg("Plonger la sonde dans", [["0", "tampon 7,00"], ["1", "tampon 4,00"], ["2", "rinçage"], ["3", "solution"]], "3", function(v){ stop(); va(+v); });
    k.button("CAL : étalonner sur ce tampon", function(){ stop(); cal(); }, true);
    k.button("Effacer l’étalonnage", function(){ stop(); st.cal = [null, null]; st.msg = null; });
    var demo = D.demo(k, function(){ st.t = 0; remise(); });
    var ro = k.readouts(["Affichage", "Tension U", "Pente de l’électrode", "Étalonnage"]), nt = k.note("", "");
    var st = {t:0, T:0, dt:0, x:3, dep:0, U:null, cal:[null, null], pH:SOL.ac.pH, cible:3, drag:false, propre:true, sale:false, msg:null, press:0, trait:0, lit:0}, G = {}, tick = X.clock();
    function remise(){ st.x = 3; st.dep = 0; st.U = null; st.cal = [null, null]; st.pH = SOL.ac.pH; sol.set("ac"); st.cible = 3; st.propre = true; st.sale = false; st.msg = null; st.press = 0; st.trait = 0; st.lit = 0; st.was = null; }
    function stop(){ demo.stop(); st.msg = null; }
    function va(i){ st.cible = i; ou.set(String(i)); }
    function Uof(i){ return i === 0 ? U7 : i === 1 ? U7 + 3 * SL : U7 + SL * (7 - st.pH); }
    function pente(){ return st.cal[0] != null && st.cal[1] != null ? (st.cal[1] - st.cal[0]) / 3 : NER; }
    function lire(U){ return st.cal[0] != null ? 7 - (U - st.cal[0]) / pente() : st.cal[1] != null ? 4 - (U - st.cal[1]) / NER : 7 - U / NER; }
    function station(){ return Math.abs(st.x - Math.round(st.x)) < 0.3 && st.dep > 0.6 ? Math.round(st.x) : -1; }
    function stable(){ var i = station(); return i >= 0 && i !== 2 && st.U != null && Math.abs(st.U - Uof(i)) < 0.12; }
    function cal(){ var i = station(); st.press = 1; if (i !== 0 && i !== 1){ st.msg = ["CAL ne sert que dans un tampon : son pH est connu", "CAL : seulement dans un tampon"]; return; } if (!stable()){ st.msg = ["Attends que l’affichage soit stable"]; return; } st.cal[i] = Uof(i); st.msg = null; }
    c.pointer(function(type, p){ var on = Math.hypot(p.x - G.ex, 0) < 26 && p.y > G.rail - 6 && p.y < G.by, bt = X.inBox(G.cal, p, 4);
      if (type === "move"){ c.cv.style.cursor = bt ? "pointer" : on ? "grab" : p.y > G.rail && p.y < G.by + 40 ? "pointer" : "default"; return; }
      if (type === "down"){ if (bt){ stop(); cal(); return; } if (p.y > G.rail - 6 && p.y < G.by + 44){ stop(); if (on) st.drag = true; else va(D.clamp(Math.round(XI(p.x)), 0, 3)); } }
      if (type === "drag" && st.drag) st.cible = D.clamp(XI(p.x), -0.2, 3.2);
      if (type === "up" && st.drag){ st.drag = false; va(D.clamp(Math.round(st.cible), 0, 3)); } });
    /* abscisse d’une station (0 à 3, valeurs intermédiaires pendant le trajet) et station d’une abscisse */
    function PX(v){ var c = G.cs, j = D.clamp(Math.floor(v), 0, 2); return c[j] + (v - j) * (c[j + 1] - c[j]); }
    function XI(x){ var c = G.cs, j = x < c[1] ? 0 : x < c[2] ? 1 : 2; return j + (x - c[j]) / (c[j + 1] - c[j]); }
    /* démo : visites [bécher, arrivée, départ] ; CAL aux instants CA */
    var V = [[3, 0.4, 2.9], [2, 3.7, 4.35], [0, 5.15, 7.75], [2, 8.55, 9.2], [1, 10, 12.55], [2, 13.35, 14], [3, 14.8, 99]], CA = [6.25, 11.05], TC = 20.2, TD = 23.8;
    var TX = [[0, "CH₃COOH 0,010 mol/L : quel est son pH ?"], [2.9, "La sonde n’est pas étalonnée : on rince"], [4.6, "Tampon 7,00 : son pH est connu"], [6.25, "CAL : −20,0 mV, c’est pH 7,00"], [7.9, "On rince"], [9.4, "Tampon 4,00 : second point"], [11.05, "CAL : la droite de la sonde est tracée"], [12.7, "On rince, puis on mesure"], [14.6, "Plus de H₃O⁺ dehors : la tension monte"], [17.1, "La droite traduit la tension en pH"], [TC, "Sans étalonnage, l’erreur est grande"]];
    function drive(t){ var i = 0; while (i < V.length - 1 && t >= V[i][2]) i++; var v = V[i], w = i ? V[i - 1] : null, d = v[0] === 2 ? 0.62 : 1;
      if (!w){ st.x = v[0]; st.dep = D.ease(t / v[1]); } else { var u = (t - w[2]) / (v[1] - w[2]), dw = w[0] === 2 ? 0.62 : 1; st.x = D.lerp(w[0], v[0], D.ease((u - 0.28) / 0.44)); st.dep = u < 0.28 ? dw * (1 - D.ease(u / 0.28)) : d * D.ease((u - 0.72) / 0.28); }
      CA.forEach(function(q, j){ if (t >= q && st.cal[j] == null){ st.cal[j] = Uof(j); st.press = 1; } }); st.propre = true; }
    function libre(dt){ var but = st.cible, dx = but - st.x; if (st.drag){ st.dep += (0 - st.dep) * Math.min(1, dt * 14); st.x += dx * Math.min(1, dt * 18); return; }
      if (Math.abs(dx) > 0.02){ st.dep = Math.max(0, st.dep - dt * 4.5); if (st.dep <= 0.02) st.x += D.clamp(dx, -dt * 4.2, dt * 4.2); } else { st.x = but; var d = but === 2 ? 0.62 : 1; st.dep = Math.min(d, st.dep + dt * 3.4); } }
    function electrode(ctx, x, y0, y1){ var dk = D.dk(ctx); D.raw(ctx, function(){
      var yc = y0 + 20; ctx.fillStyle = D.lin(ctx, x - 9, 0, x + 9, 0, dk ? [[0, "rgba(190,215,245,.42)"], [0.4, "rgba(230,240,255,.18)"], [1, "rgba(190,215,245,.42)"]] : [[0, "rgba(176,200,226,.95)"], [0.4, "rgba(244,249,254,.95)"], [1, "rgba(176,200,226,.95)"]]); D.rr(ctx, x - 8.5, yc - 2, 17, y1 - yc - 12, 3); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = "rgba(90,150,215,.40)"; ctx.fillRect(x - 7.2, yc + 12, 14.4, y1 - yc - 28); ctx.strokeStyle = "#7b8794"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, yc); ctx.lineTo(x, y1 - 12); ctx.stroke();
      ctx.fillStyle = D.rad(ctx, x - 4, y1 - 14, 1, 13, [[0, "#ffffff"], [0.5, "rgba(190,220,248,.97)"], [1, "rgba(120,165,212,.97)"]]); ctx.beginPath(); ctx.arc(x, y1 - 11, 11, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#c5d6ee" : "#44607f"; ctx.stroke();
      ctx.fillStyle = D.lin(ctx, x - 11, 0, x + 11, 0, [[0, "#1f3f6d"], [0.45, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, x - 11, y0, 22, 25, 5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x - 11, y0 + 17, 22, 1.6); }); }
    function laveuse(ctx, x, y, h, w, jet, tx, ty){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#b9c8dd" : "#7d8da3"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x, y - h + 2); ctx.lineTo(x, y - h - 16); ctx.quadraticCurveTo(x, y - h - 24, x - 8, y - h - 24); ctx.lineTo(tx + 14, y - h - 20); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#3c4d68"], [0.4, "#5a6f90"], [1, "#33435c"]] : [[0, "#dfe8f2"], [0.4, "#ffffff"], [1, "#cbd8e7"]]); D.rr(ctx, x - w / 2, y - h + 8, w, h - 8, 5); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#8394aa"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = "#c8372d"; D.rr(ctx, x - w * 0.34, y - h, w * 0.68, 10, 2.5); ctx.fill();
      if (jet > 0.05){ ctx.strokeStyle = "rgba(90,155,220,.85)"; ctx.lineWidth = 2.2; ctx.setLineDash([7, 4]); ctx.lineDashOffset = -st.T * 60; ctx.globalAlpha = jet; ctx.beginPath(); ctx.moveTo(tx + 14, y - h - 20); ctx.quadraticCurveTo(tx + 6, y - h - 18, tx + 3, ty); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; } }); }
    function render(){
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), t = st.t, on = demo.on, i = station(), dt = st.dt, sd = SOL[sol.value], cn = sd.n + " 0,010 mol/L";
      /* mesure : la tension rejoint sa valeur (stabilisation accélérée) */
      if (i >= 0 && i !== 2){ if (st.was !== i){ st.sale = !st.propre && st.was != null; st.was = i; } var Ut = Uof(i); st.U = st.U == null ? Ut - 40 : Ut + (st.U - Ut) * Math.exp(-dt / (on && i === 3 && st.cal[1] != null ? 0.42 : 0.135)); st.propre = false; if (Math.abs(st.U - Ut) < 0.05) st.U = Ut; } else { if (i === 2){ st.propre = true; st.was = 2; st.sale = false; } if (st.dep < 0.3 || i === 2) st.air = 1; }
      var mes = i >= 0 && i !== 2 && st.U != null, sb = stable(), two = st.cal[0] != null && st.cal[1] != null, one = !two && (st.cal[0] != null || st.cal[1] != null), aff = mes ? lire(st.U) : null, vrai = i === 0 ? 7 : i === 1 ? 4 : st.pH;
      st.press = Math.max(0, st.press - dt * 2.2); st.trait = D.clamp(st.trait + (two ? dt / 0.7 : -dt * 4), 0, 1); st.lit = D.clamp(st.lit + (sb && i === 3 ? dt / 1.5 : -dt * 4), 0, 1);
      var usine = 7 - Uof(3) / NER, fac = Math.pow(10, arr(usine, 2) - arr(st.pH, 2)), GR = tc(ctx, "#0f7a5c", "#4fd0a0"), RG = tc(ctx, "#c8372d", "#ff8a7e"), BL = tc(ctx, "#1a5fa8", "#7fb2ff"), OR = tc(ctx, "#b87400", "#ffc46b");
      /* ---- bandeau ---- */
      var big, sm, n2 = (st.cal[0] != null) + (st.cal[1] != null), chip = two ? {t:"étalonné", c:GR} : one ? {t:"1 tampon sur 2", c:OR} : {t:"non étalonné", c:RG};
      if (on && t < 1.5){ big = [["pH = ?"]]; sm = [cn + " : on plonge la sonde", cn]; }
      else if (mes && i === 3){ big = two ? [["pH = "], [X.fx(arr(aff, 2), 2), sb ? GR : D.MUT]] : [["pH affiché : "], [X.fx(arr(aff, 2), 2) + " ?", RG]];
        sm = !two ? [cn + (one ? " : un seul tampon, pente supposée" : " : le pH-mètre se trompe peut-être"), cn + (one ? ", un seul tampon" : ", sonde non étalonnée"), cn] : on && t >= TC ? ["sans étalonnage : " + X.fx(arr(usine, 2), 2) + ", soit [H₃O⁺] " + X.sg(fac, 2) + " fois trop petite", "sans étalonnage : " + X.fx(arr(usine, 2), 2) + ", [H₃O⁺] " + X.sg(fac, 2) + " fois trop petite", "sans étalonnage : " + X.fx(arr(usine, 2), 2)] : st.lit > 0.5 ? ["pH = 7,00 − (U − U₇) ÷ pente = 7,00 − (" + op(Uof(3)) + ") ÷ " + X.fx(SL, 1), "7,00 − (" + op(Uof(3)) + ") ÷ " + X.fx(SL, 1)] : [cn + ", sonde étalonnée", cn]; }
      else if (mes){ big = [["Tampon " + X.fx(vrai, 2) + " : "], [(st.U > 0 ? "+" : "") + X.fx(st.U, 1) + " mV", BL]]; sm = st.cal[i] != null ? ["enregistré : " + (Uof(i) > 0 ? "+" : "") + X.fx(Uof(i), 1) + " mV correspond à pH " + X.fx(vrai, 2), "enregistré : pH " + X.fx(vrai, 2)] : ["l’appareil affiche " + X.fx(arr(aff, 2), 2) + " : il faut lui apprendre " + X.fx(vrai, 2), "affiché : " + X.fx(arr(aff, 2), 2) + " au lieu de " + X.fx(vrai, 2)]; }
      else { big = [[i === 2 || st.cible === 2 || on ? "Rinçage à l’eau distillée" : "Choisis un bécher"]]; sm = ["sinon, un peu de la solution d’avant fausse la mesure", "pour ne rien transporter d’un bécher à l’autre", "on n’emporte rien dans le bécher suivant"]; }
      function op(u){ var d = X.fit(function(q){ return arr(7 - (arr(u, q) - U7) / SL, 2) === arr(st.pH, 2); }, 1, 3); return X.fx(arr(u, d), d) + (U7 < 0 ? " + " : " − ") + X.fx(Math.abs(U7), 1); }
      var sy = X.head(ctx, W, big, sm, chip, {sw:700, sc:D.INK});
      /* ---- scène ---- */
      var sh = 328, by = sy + 290, msg = st.msg || (on ? dit(TX, t) : st.sale ? ["Sonde non rincée : la mesure risque d’être faussée", "Sonde non rincée : mesure faussée"] : i === 2 ? "On rince la sonde" : !mes ? "Attrape la sonde, ou touche un bécher" : i < 2 ? (st.cal[i] != null ? "Tampon " + X.fx(vrai, 2) + " enregistré" : sb ? "Stable : appuie sur CAL" : "La tension se stabilise") : two ? "Étalonné : tu peux lire le pH" : "Pas étalonné sur 7,00 et 4,00 : lecture douteuse");
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"}); txt(ctx, msg, 24, sy + 19, mob ? 15 : 17, W - 48, {a:"left", c:st.sale && !on ? OR : D.INK});
      var mx = 24, my = sy + 32, mw = W - 48, mh = 62, bx = mob ? 62 : 84, l1 = (mw - bx - 34) * (mob ? 0.5 : 0.54), l2 = mw - bx - 34 - l1;
      D.box(ctx, mx, my, mw, mh, "#e6eaf0", 10);
      D.T(ctx, "pH", mx + 11, my + 11, {s:12, w:800, c:D.MUT, a:"left"}); D.T(ctx, "tension U", mx + 20 + l1, my + 11, {s:12, w:800, c:D.MUT, a:"left"});
      if (mes && sb) D.T(ctx, "stable", mx + 9 + l1 - 2, my + 11, {s:12, w:800, c:GR, a:"right"});
      D.lcd(ctx, mx + 10, my + 20, l1, mh - 29, mes ? X.fx(arr(aff, 2), 2) : "– –", mob ? 23 : 27, null); D.lcd(ctx, mx + 18 + l1, my + 20, l2, mh - 29, mes ? (st.U > 0 ? "+" : "") + X.fx(st.U, 1) + " mV" : "– –", mob ? 15 : 18, null);
      var cx0 = mx + mw - bx - 6, pr = D.ease(st.press), can = sb && i < 2 && st.cal[i] == null; G.cal = [cx0, my + 9, cx0 + bx, my + mh - 9];
      if (can) D.raw(ctx, function(){ ctx.strokeStyle = D.rgba("#e08a1e", 0.45 + 0.4 * Math.sin(st.T * 6)); ctx.lineWidth = 3; D.rr(ctx, cx0 - 3, my + 7, bx + 4, mh - 16, 9); ctx.stroke(); });
      D.box(ctx, cx0 + pr * 1.5, my + 10 + pr * 1.5, bx - 3 - pr * 3, mh - 22 - pr * 3, can || pr > 0.1 ? "#e08a1e" : "#c9d1dc", 7); D.raw(ctx, function(){ D.T(ctx, "CAL", cx0 + bx / 2 - 1, my + mh / 2 - 1, {s:mob ? 15 : 17, w:800, c:can || pr > 0.1 ? "#ffffff" : dk ? "#e8eef8" : "#2c3a4e"}); });
      /* portique, câble, sonde */
      var rail = my + mh + 8, bh = 103, byt = by - bh, g0 = 22, g1 = W - 18, bo = mob ? 18 : 24, bw = Math.min(112, (g1 - g0 - bo - 3 - 3 * 7) / 4), ge = (g1 - g0 - bo - 3 - 4 * bw) / 3, xb = [g0, g0 + bw + ge, g0 + 2 * (bw + ge), g1 - bw]; G.cs = xb.map(function(v){ return v + bw / 2; });
      var cx = PX(st.x), cap = D.lerp(rail + 1, rail + 90, st.dep), tip = cap + 86; G.ex = cx; G.rail = rail; G.by = by;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, rail - 3, 0, rail + 3, dk ? [[0, "#7f8ca1"], [1, "#46536a"]] : [[0, "#e3e8ee"], [0.5, "#aab5c3"], [1, "#7d8a9b"]]); D.rr(ctx, 18, rail - 3, W - 36, 6, 3); ctx.fill(); });
      X.bench(ctx, 18, W - 18, by + 1);
      var LQ = [D.dk(ctx) ? "rgba(214,190,70,.50)" : "rgba(240,221,120,.80)", D.dk(ctx) ? "rgba(225,110,140,.45)" : "rgba(244,168,186,.75)", X.LIQ(dk), X.LIQ(dk, 1.15)], act = Math.round(st.x);
      [0, 1, 2, 3].forEach(function(j){ var x = xb[j], here = act === j && st.dep > 0.02, xe = cx;
        BKV.draw(ctx, D, x, byt, bw, bh, j === 2 ? 0.26 : 0.66, LQ[j], {ticks:j !== 2, inside:here ? function(){ electrode(ctx, xe, cap, tip); } : null}); });
      /* partie de la sonde au-dessus des béchers, puis coulisse et câble */
      ctx.save(); ctx.beginPath(); ctx.rect(0, rail - 4, W, (st.dep > 0.02 ? byt + (bh - 4) * (act === 2 ? 0.74 : 0.34) : by) - rail + 4); ctx.clip(); electrode(ctx, cx, cap, tip); ctx.restore();
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#8793a4"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(cx, rail); ctx.lineTo(cx, cap + 2); ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, rail - 7, 0, rail + 7, [[0, "#5d8bc4"], [1, "#1f3f6d"]]); D.rr(ctx, cx - 13, rail - 7, 26, 14, 4); ctx.fill();
        var px = mx + 20; ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(px, my + mh - 1); ctx.bezierCurveTo(px, rail + 42, cx - 24, rail - 8, cx - 10, cap + 9); ctx.stroke(); });
      laveuse(ctx, xb[2] + bw + 3 + bo / 2, by, bh - 18, bo, i === 2 ? 1 : 0, G.cs[2], byt + 24);
      var LB = [["tampon", "pH 7,00", OR], ["tampon", "pH 4,00", tc(ctx, "#b3365a", "#ff9db6")], ["eau", "distillée", D.MUT], [sd.n, "0,010 mol/L", BL]];
      LB.forEach(function(q, j){ var x = G.cs[j]; D.T(ctx, q[0], x, by + 14, {s:14, w:800, c:q[2]}); D.T(ctx, q[1], x, by + 30, {s:mob ? 12 : 14, w:j < 2 ? 800 : 700, c:j < 2 ? q[2] : D.MUT}); });
      if (st.cal[0] != null) coche(xb[0] + bw - 4); if (st.cal[1] != null) coche(xb[1] + bw - 4);
      function coche(x){ D.raw(ctx, function(){ ctx.fillStyle = "#0f7a5c"; ctx.beginPath(); ctx.arc(x, by - 8, 9, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - 4, by - 8); ctx.lineTo(x - 1, by - 4.6); ctx.lineTo(x + 4.4, by - 11.6); ctx.stroke(); }); }
      /* ---- droite d'étalonnage et membrane ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10, lr = mob ? 38 : 50, lw = mob ? 100 : 136; D.card(ctx, 10, gy, W - 20, gh);
      var p0 = Math.floor(Math.min(4, st.pH) - 0.3), p1 = Math.ceil(Math.max(7, st.pH) + 0.3), u1 = U7 + SL * (7 - p0) + 14, u0 = U7 + SL * (7 - p1) - 4, xt = [], yt = [], q;
      for (q = p0; q <= p1; q++) xt.push([q, q === p1 ? "pH" : String(q)]); [-300, -200, -100, 0, 100, 200, 300].forEach(function(v){ if (v > u0 && v < u1) yt.push([v, v < 0 ? "−" + (-v) : v ? "+" + v : "0"]); });
      var cmp = two && on && t >= TC, lec = mes && i === 3 && (!two || st.lit > 0.95) ? (two ? 7 - (D.clamp(st.U, u0, u1) - U7) / SL : lire(D.clamp(st.U, u0, u1))) : null, pas = (W - 78 - lw) / (p1 - p0), ox = function(v){ return 58 + (v - p0) * pas; }, tg1 = lec == null ? null : cmp ? Math.min(ox(lec), ox(usine) - 34) - 5 : D.clamp(ox(lec), 52, W - 34 - lw), tg2 = cmp ? Math.max(ox(usine), ox(lec) + 34) + 5 : null; /* « pH » trop près de la lecture : il passe dans l’étiquette */
      var pl = tg1 != null && !cmp && Math.abs(ox(p1) - tg1) >= 28 && Math.abs(ox(p1) - tg1) < 40, un = one && !on; if (pl) xt[xt.length - 1][1] = null;
      xt.forEach(function(q){ if ((tg1 != null && Math.abs(ox(q[0]) - tg1) < (un ? 32 : 28)) || (tg2 != null && Math.abs(ox(q[0]) - tg2) < 28)) q[1] = null; });
      var a = X.plot(ctx, {L:58, R:W - 20 - lw, T:gy + 30, B:gy + gh - 30, x0:p0, x1:p1, y0:u0, y1:u1, xt:xt, yt:yt, yl:"U (mV)", ylx:20});
      /* droite supposée par l’appareil : pente théorique ; avec un seul tampon (hors démo), elle passe par le point enregistré */
      function us(p){ return !un ? NER * (7 - p) : st.cal[0] != null ? st.cal[0] + NER * (7 - p) : st.cal[1] + NER * (4 - p); } function ct(p){ return U7 + SL * (7 - p); }
      X.clipFn(ctx, a, function(){ D.line(ctx, X.pts(a, us, p0, p1, 2), tc(ctx, "#8a95a3", "#8a97aa"), 1.8, [5, 4]);
        if (st.trait > 0){ var m = 5.5, e = D.ease(st.trait); D.line(ctx, X.pts(a, ct, D.lerp(m, p0, e), D.lerp(m, p1, e), 2), BL, 3); } });
      /* lecture : de la tension vers le pH */
      if (mes && i === 3){ var f = two ? st.lit : 1, Uc = D.clamp(st.U, u0, u1), pv = two ? 7 - (Uc - U7) / SL : lire(Uc), xx = a.X(D.clamp(pv, p0, p1)), yy = a.Y(Uc), col = two ? GR : RG;
        X.clipFn(ctx, a, function(){ D.line(ctx, [[a.L, yy], [D.lerp(a.L, xx, Math.min(1, f * 2)), yy]], col, 2, [4, 3]); if (f > 0.5) D.line(ctx, [[xx, yy], [xx, D.lerp(yy, a.B, (f - 0.5) * 2)]], col, 2, [4, 3]); if (cmp){ var xu = a.X(usine); D.line(ctx, [[xx, yy], [xu, yy], [xu, a.B]], RG, 2, [4, 3]); } });
        X.dot(ctx, xx, yy, two && !sb ? D.MUT : col, 5.5); if (lec != null) D.raw(ctx, function(){ D.tag(ctx, (pl ? "pH " : "") + X.fx(arr(pv, 2), 2), tg1, a.B + 12, {s:13, c:"#ffffff", bg:two ? "#0f7a5c" : "#c8372d", stroke:"rgba(0,0,0,0)"}); });
        if (cmp){ X.dot(ctx, a.X(usine), yy, RG, 5.5); D.raw(ctx, function(){ D.tag(ctx, X.fx(arr(usine, 2), 2), tg2, a.B + 12, {s:13, c:"#ffffff", bg:"#c8372d", stroke:"rgba(0,0,0,0)"}); }); } }
      [0, 1].forEach(function(j){ if (st.cal[j] == null) return; var p = j ? 4 : 7, ht = j && a.Y(st.cal[1]) - 21 < a.T + 3; X.dot(ctx, a.X(p), a.Y(st.cal[j]), BL, 5.5); D.T(ctx, X.fx(st.cal[j], 1).replace(/^(?=\d)/, "+"), a.X(p) + (ht ? 15 : j ? 8 : -9), a.Y(st.cal[j]) + (ht ? -13 : j ? -21 : 9), {s:13, w:800, c:BL, a:j ? "left" : "right", halo:X.halo(ctx)}); });
      if (!two) D.T(ctx, X.pick(ctx, un ? ["pente supposée : 59,2 mV par unité", "supposée : 59,2 mV par unité", "supposée : 59,2 mV/pH", "supposée : 59,2"] : ["réglage d’usine : 59,2 mV par unité", "usine : 59,2 mV par unité", "usine : 59,2 mV/pH", "usine : 59,2"], 13, 700, a.R - 28 - D.tw(ctx, "U (mV)", 13, 800)), a.R, a.T - 16, {s:13, w:700, c:D.MUT, a:"right"}); else D.T(ctx, X.pick(ctx, [X.fx(SL, 1) + " mV par unité de pH", X.fx(SL, 1) + " mV par unité", X.fx(SL, 1) + " mV/pH"], 13.5, 800, a.R - 28 - D.tw(ctx, "U (mV)", 13, 800)), a.R, a.T - 16, {s:13.5, w:800, c:BL, a:"right"});
      /* loupe : membrane de verre ; plus la solution est acide, plus la face externe est positive */
      var lx = W - 12 - lw / 2, ly = gy + 30 + lr + (mob ? 6 : 0), ph = i === 2 || !mes ? null : vrai, nb = ph == null ? 0 : D.clamp(Math.round(4 + (7 - ph) * 1.1), 1, 9), dx0 = lr * 0.12;
      D.T(ctx, "paroi de verre", lx, gy + 15, {s:mob ? 12 : 12.5, w:800, c:D.MUT});
      X.lens(ctx, lx, ly, lr, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(90,140,200,.35)" : "rgba(150,195,238,.55)"; ctx.fillRect(lx - lr, ly - lr, lr - dx0, 2 * lr); if (ph != null){ ctx.fillStyle = LQ[i]; ctx.fillRect(lx + dx0, ly - lr, lr, 2 * lr); } ctx.fillStyle = D.lin(ctx, lx - dx0, 0, lx + dx0, 0, dk ? [[0, "#53657f"], [0.5, "#8296b4"], [1, "#53657f"]] : [[0, "#9fb4cc"], [0.5, "#eaf2fa"], [1, "#9fb4cc"]]); ctx.fillRect(lx - dx0, ly - lr, 2 * dx0, 2 * lr); });
        var r = lr * 0.105; function hp(x, y){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, "#1a5fa8"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); ctx.stroke(); }); }
        [-0.6, -0.2, 0.2, 0.6].forEach(function(v, j){ hp(lx - dx0 - r - 2 - (j === 0 || j === 3 ? 0 : 0) + Math.sin(st.T * 1.7 + j) * 0.8, ly + v * lr); });
        var P = [-0.12, 0.12, -0.36, 0.36, -0.6, 0.6, -0.24, 0.24, 0]; for (var j = 0; j < nb; j++){ var col2 = j > 5 ? 1 : 0; hp(lx + dx0 + r + 2 + col2 * r * 2.6 + Math.sin(st.T * 1.9 + j * 2) * 0.8, ly + P[j] * lr * 1.05); } });
      D.T(ctx, "pH 7", lx - lr * 0.62, ly + lr + 13, {s:mob ? 12 : 13, w:800, c:D.MUT}); if (ph != null) D.T(ctx, i === 3 && !(two && sb) ? "pH ?" : "pH " + X.fx(arr(ph, mob ? 1 : 2), mob ? 1 : 2), lx + lr * 0.62, ly + lr + 13, {s:mob ? 12 : 13, w:800, c:D.INK});
      D.T(ctx, "dedans", lx - lr * 0.62, ly + lr + 28, {s:12, w:600, c:D.MUT}); D.T(ctx, "dehors", lx + lr * 0.62, ly + lr + 28, {s:12, w:600, c:D.MUT});
      c.fin();
      /* ---- lectures ---- */
      ro.set(0, mes ? "pH " + X.fx(arr(aff, 2), 2) : "—"); ro.set(1, mes ? X.fx(st.U, 1) + " mV" : "—"); ro.set(2, two ? X.fx(SL, 1) + " mV par unité" : "—"); ro.set(3, two ? "2 points" : one ? "1 point" : "aucun");
      nt.set((two ? "Pente mesurée : 56,2 mV par unité de pH, soit 95 % de la pente théorique (59,2 mV à 25 °C) : la sonde a un peu vieilli, l’étalonnage en tient compte." : one ? "Un seul tampon : la lecture est juste à pH " + (st.cal[0] != null ? "7,00" : "4,00") + ", mais l’appareil suppose encore la pente d’une sonde parfaite, 59,2 mV par unité de pH à 25 °C. Le second tampon donne la vraie pente." : "Sans étalonnage, l’appareil suppose une sonde parfaite : 0 mV à pH 7 et 59,2 mV par unité de pH à 25 °C.") + (sd.pH > 7.5 ? " Pour une solution basique, on étalonne plutôt avec 7,00 et 10,00, de part et d’autre de la mesure." : two && sd.pH < 4 ? " La mesure est sous 4,00 : on prolonge la droite. Pour un acide plus fort, ajoute un tampon plus acide (pH 1,68)." : "") + " <i>U est la tension entre l’électrode de verre et une référence logée dans la même sonde ; les H⁺ ne traversent pas le verre. Stabilisation accélérée. Dans la loupe, le nombre d’ions H⁺ est symbolique : en vrai, une unité de pH multiplie [H₃O⁺] par 10.</i>", two ? "ok" : "");
    }
    propre([ou]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; remise(); } drive(st.t); var w = Math.round(st.x); if (st.dep > 0.6 && ou.value !== String(w)) ou.set(String(w)); } else libre(st.dt); render(); }).play();
  }
});
})();
