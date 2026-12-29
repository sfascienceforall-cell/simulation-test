/* SFA · scène animée de la page chimie/stoechiometrie-labo/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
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
/* ---------- Une manipulation complète : peser, dissoudre, précipiter, filtrer, sécher, peser ; masse attendue contre masse obtenue ---------- */
/* Na₂SO₄ + BaCl₂ → BaSO₄(s) + 2 NaCl. Na₂SO₄ et les ordres de grandeur (0,2 mol/L, 25 mL) sont ceux de l'onglet « Dilution » ; masses molaires : mêmes masses atomiques que la page, Ba = 137,33 */
var MN = 2 * 22.99 + 32.06 + 4 * 16.00, MB = 137.33 + 32.06 + 4 * 16.00, CB = 0.200, V0 = 25, HUM = 1.12;
var ION = {na:["#7b5bd6", "+", 0.80], cl:["#2fa04a", "−", 0.92], ba:["#1f7f9a", "2+", 1.12], so:["#e3b322", "2−", 1.0]};
var ET = [[0, 4.4], [4.4, 7.6], [7.6, 17.4], [17.4, 20.8], [20.8, 23.4], [23.4, 30.4]], NOM = ["peser", "dissoudre", "précipiter", "filtrer", "sécher", "peser"];

/* bécher incliné autour de son bec (px, py) : ang en radians vers la droite ; f = volume restant / volume du bécher ; renvoie le niveau (y) */
function bInc(px, py, w, h, ang, f){ var co = Math.cos(ang), si = Math.sin(ang), Q = [[0, 0], [w, 0], [w, h], [0, h]].map(function(q){ return [px + co * (q[0] - w) - si * q[1], py + si * (q[0] - w) + co * q[1]]; }), lo = Math.min.apply(null, Q.map(function(q){ return q[1]; })), hi = Math.max.apply(null, Q.map(function(q){ return q[1]; })), i, m;
  function area(y){ var R = [], j; for (j = 0; j < 4; j++){ var a = Q[j], b = Q[(j + 1) % 4], ia = a[1] >= y, ib = b[1] >= y; if (ia) R.push(a); if (ia !== ib){ var u = (y - a[1]) / (b[1] - a[1]); R.push([a[0] + u * (b[0] - a[0]), y]); } } var s = 0; for (j = 0; j < R.length; j++){ var c = R[j], d = R[(j + 1) % R.length]; s += c[0] * d[1] - d[0] * c[1]; } return Math.abs(s) / 2; }
  for (i = 0; i < 26; i++){ m = (lo + hi) / 2; if (area(m) > f * w * h) lo = m; else hi = m; } return (lo + hi) / 2; }
/* angle auquel le liquide atteint le bec */
function angBec(w, h, f){ var a = 0, b = 1.75, i, m; for (i = 0; i < 24; i++){ m = (a + b) / 2; if (bInc(0, 0, w, h, m, f) > 0.5) a = m; else b = m; } return (a + b) / 2; }
function frc(v){ return v - Math.floor(v); }
/* grain de précipité dans le liquide laiteux */
function grain(ctx, x, y, dk){ ctx.beginPath(); ctx.arc(x, y, 1.5, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(70,90,120,.55)" : "rgba(95,115,140,.55)"; ctx.lineWidth = 0.7; ctx.stroke(); }
function becher2(ctx, px, py, w, h, ang, f, col){ var dk = D.dk(ctx), ly = f > 0.002 ? bInc(px, py, w, h, ang, f) : 1e4, co = Math.cos(ang), si = Math.sin(ang);
  function path(){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h - 8); ctx.quadraticCurveTo(0, h, 8, h); ctx.lineTo(w - 8, h); ctx.quadraticCurveTo(w, h, w, h - 8); ctx.lineTo(w, 0); }
  D.raw(ctx, function(){ ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.translate(-w, 0); ctx.save(); path(); ctx.closePath(); ctx.clip();
    ctx.fillStyle = D.lin(ctx, 0, 0, w, 0, dk ? [[0, "rgba(160,190,230,.14)"], [0.5, "rgba(160,190,230,.05)"], [1, "rgba(160,190,230,.14)"]] : [[0, "rgba(206,220,236,.6)"], [0.5, "rgba(250,252,255,.35)"], [1, "rgba(206,220,236,.6)"]]); ctx.fillRect(0, 0, w, h);
    ctx.translate(w, 0); ctx.rotate(-ang); ctx.translate(-px, -py); if (ly < 9e3){ ctx.fillStyle = D.lin(ctx, 0, ly, 0, ly + h, col); ctx.fillRect(px - 400, ly, 800, 800); for (var g = 0; g < 46; g++){ var lx = -w * frc(g * 0.7549 + 0.5 + 0.05 * Math.sin(g * 2.4)), lv = h * frc(g * 0.5698 + 0.5 + 0.05 * Math.cos(g * 3.1)), wx = px + co * lx - si * lv, wy = py + si * lx + co * lv; if (wy > ly + 3) grain(ctx, wx, wy, dk); } ctx.fillStyle = dk ? "#ffffff" : "#9fb0c4"; ctx.fillRect(px - 400, ly - 0.6, 800, 1.3); }
    ctx.restore(); path(); ctx.moveTo(w, 0); ctx.lineTo(w + 5, -3); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; for (var i = 1; i <= 4; i++){ ctx.beginPath(); ctx.moveTo(6, h * i / 5); ctx.lineTo(i % 2 ? 12 : 17, h * i / 5); ctx.stroke(); } ctx.restore(); });
  return ly; }

SFA.sim({
  id:"stoechiometrie-labo", ch:"x", titre:"Calculs de quantités au labo", resume:"",
  but:"Suis une vraie manipulation : tu pèses Na₂SO₄, tu le dissous, tu ajoutes BaCl₂, un solide blanc précipite (BaSO₄), tu filtres, tu sèches, tu pèses. Touche une étape pour la revoir. Change les quantités : quel réactif est limitant, quelle masse attendre, quel rendement obtiens-tu ?",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> touche une étape pour la revoir, ou change les quantités.", ""), mN = k.slider("Na₂SO₄ pesé", 0.30, 1.40, 0.01, 0.71, "g", function(){ regle(0); }), vB = k.slider("BaCl₂ à 0,200 mol/L versé", 5, 50, 0.5, 30, "mL", function(){ regle(2); }), pe = k.slider("Solide perdu (verre, transferts)", 0, 20, 1, 8, "%", function(){ regle(5); });
    var se = k.seg("Séchage à l’étuve", [["sec", "1 h (sec)"], ["hum", "10 min (humide)"]], "sec", function(){ regle(4); });
    k.button("Pause", function(){ if (demo.on){ stop(); st.play = false; } else if (st.t >= FIN){ st.t = 0; st.play = true; st.fin = FIN; } else { st.play = !st.play; st.fin = FIN; } lab(); }, true); var bP = k.ctrl.querySelector(".btns .btn");
    var demo = D.demo(k, function(){ st.t = 0; st.play = true; st.tout = false; mN.set(0.71); vB.set(30); pe.set(8); se.set("sec"); lab(); });
    var ro = k.readouts(["n(Na₂SO₄)", "n(BaCl₂)", "Réactif limitant", "BaSO₄ attendu", "Rendement"]), nt = k.note("", ""), FIN = 30.4;
    var st = {t:0, T:0, dt:0, play:true, fin:FIN, tout:false, mem:{}, drag:null}, G = {}, tick = X.clock();
    function lab(){ var l = st.play && st.t < (demo.on ? 99 : st.fin) ? "Pause" : "Lecture"; if (bP.textContent !== l) bP.textContent = l; }
    function stop(){ demo.stop(); st.tout = true; }
    function regle(i){ stop(); st.play = false; st.t = i === 5 ? FIN : ET[i][1] - 0.02; lab(); }
    function etape(i){ stop(); st.t = ET[i][0]; st.fin = ET[i][1] - 0.02; st.play = true; lab(); }
    c.pointer(function(type, p){ var j = -1; (G.ch || []).forEach(function(r, i){ if (X.inBox(r, p, 3)) j = i; }); var bu = G.bur && X.inBox(G.bur, p, 10);
      if (type === "move"){ c.cv.style.cursor = j >= 0 ? "pointer" : bu ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (j >= 0) etape(j); else if (bu){ regle(2); st.drag = [p.y, vB.value]; } } if (type === "drag" && st.drag){ vB.set(D.clamp(Math.round((st.drag[1] + (p.y - st.drag[0]) / (G.bur[3] - G.bur[1]) * 50) * 2) / 2, 5, 50)); } if (type === "up") st.drag = null; });
    /* ---- objets du labo ---- */
    function tas(ctx, x, y, w, h, g){ if (w < 2) return; D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w * 0.30, y - h * 0.15, x - w * 0.22, y - h, x, y - h); ctx.bezierCurveTo(x + w * 0.22, y - h, x + w * 0.30, y - h * 0.15, x + w / 2, y); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w / 2, y - h, x + w / 2, y, [[0, "#ffffff"], [0.45, "#eef2f7"], [1, "#a3b1c2"]]); ctx.fill(); ctx.strokeStyle = "#748397"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = "rgba(120,135,155,.55)"; for (var i = 0; i < (g || 12); i++){ var u = X.hs(i, 1) - 0.5, v = X.hs(i, 2); ctx.fillRect(x + u * w * 0.55 * (1 - v * 0.6), y - 1.5 - v * h * 0.75 * (1 - Math.abs(u)), 1.4, 1.4); } }); }
    function coupelle(ctx, x, y, w){ D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x - w / 2, y - 9); ctx.lineTo(x - w / 2 + 9, y); ctx.lineTo(x + w / 2 - 9, y); ctx.lineTo(x + w / 2, y - 9); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y - 9, 0, y, D.dk(ctx) ? [[0, "#5f7fae"], [1, "#35507a"]] : [[0, "#d7e6f7"], [1, "#9dbbdd"]]); ctx.fill(); ctx.strokeStyle = "#5b7fae"; ctx.lineWidth = 1.2; ctx.stroke(); }); }
    function filtre(ctx, x, y, w){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#d9cfb8"], [0.5, "#fbf7ec"], [1, "#d3c8ae"]]); ctx.beginPath(); ctx.ellipse(x, y, w / 2, 5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#a3967a"; ctx.lineWidth = 1.1; ctx.stroke(); }); }
    function balance(ctx, x, y, w, val, mob){ var h = 56, dk = D.dk(ctx), gh = 152; D.raw(ctx, function(){ D.rr(ctx, x - w * 0.40, y - h - gh, w * 0.8, gh + 6, 6); ctx.fillStyle = dk ? "rgba(170,200,240,.07)" : "rgba(222,234,247,.42)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(170,195,230,.55)" : "rgba(91,110,134,.55)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.25 : 0.95) + ")"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - w * 0.34, y - h - gh + 14); ctx.lineTo(x - w * 0.34, y - h - 20); ctx.stroke(); });
      D.shadow(ctx, x, y + 3, w * 0.56, 7, 0.24); D.box(ctx, x - w / 2, y - h, w, h, "#e6eaf0", 9); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - 64, 0, x + 64, 0, [[0, "#8f9bab"], [0.4, "#f4f7fa"], [1, "#77859a"]]); D.rr(ctx, x - 64, y - h - 9, 128, 7, 3); ctx.fill(); ctx.fillStyle = "#7d8a9b"; ctx.fillRect(x - 7, y - h - 3, 14, 5); });
      D.lcd(ctx, x - w * 0.36, y - h + 11, w * 0.72, 34, val, mob ? 24 : 27); return y - h - 9; }
    function flacon(ctx, x, y, w, h, l){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#cdd8e4"], [0.35, "#ffffff"], [1, "#b8c5d4"]]); D.rr(ctx, x - w / 2, y - h + 14, w, h - 14, 7); ctx.fill(); ctx.strokeStyle = "#7d8da3"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#1f3f6d"], [0.4, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, x - w * 0.36, y - h, w * 0.72, 17, 3); ctx.fill(); ctx.fillStyle = "#eef3fb"; ctx.fillRect(x - w / 2 + 3, y - h * 0.58, w - 6, h * 0.36); D.T(ctx, l, x, y - h * 0.40, {s:Math.min(14, w * 0.215), w:800, c:"#13233a"}); }); }
    function agitateur(ctx, x, y, w){ D.shadow(ctx, x, y + 3, w * 0.55, 6, 0.22); D.box(ctx, x - w / 2, y - 26, w, 26, "#e6eaf0", 7); D.raw(ctx, function(){ ctx.fillStyle = "#4b5563"; ctx.beginPath(); ctx.arc(x - w / 2 + 14, y - 13, 5.5, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#3ccf6e"; ctx.beginPath(); ctx.arc(x + w / 2 - 13, y - 13, 3.2, 0, 6.2832); ctx.fill(); }); D.T(ctx, "agitateur", x, y - 12.5, {s:12, w:700, c:D.MUT}); }
    function barreau(ctx, x, y, on){ D.raw(ctx, function(){ var w = 9 + 7 * Math.abs(Math.cos(on ? st.T * 9 : 0.3)); ctx.fillStyle = "#ffffff"; D.rr(ctx, x - w, y - 7, 2 * w, 6, 3); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function ionD(ctx, e, x, y, r){ var q = ION[e]; D.raw(ctx, function(){ if (e === "so") [[-0.72, -0.62], [0.72, -0.62], [-0.72, 0.62], [0.72, 0.62]].forEach(function(p){ D.ball(ctx, x + p[0] * r, y + p[1] * r, r * 0.46, "#d63a2f"); }); var R = r * (e === "so" ? 0.80 : q[2]); D.ball(ctx, x, y, R, q[0]); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.stroke(); if (r >= 6.4) D.T0(ctx, q[1], x, y + 0.5, {s:Math.min(12, r * (q[1].length > 1 ? 1.12 : 1.35)), w:800, c:e === "so" ? "#3a2b00" : "#ffffff"}); }); }
    var PC = {}; function places(n, bas){ var k = n + "/" + bas; if (PC[k]) return PC[k]; for (var h = 0.6; h > 0.1; h -= 0.01){ var P = [], a, b, j = 0; for (b = -0.84; b <= bas; b += h * 0.866, j++) for (a = -0.9 + (j % 2) * h / 2; a <= 0.9; a += h) if (Math.hypot(a, b) < 0.86) P.push([a, b]); if (P.length >= n) break; } P.forEach(function(p, i){ p[2] = X.hs(i, 21); }); P.sort(function(p, q){ return p[2] - q[2]; }); return (PC[k] = P); }
    /* loupe : ions (1 dessiné = uu mmol) ; f1 = part de Na₂SO₄ dissoute, f2 = part de BaCl₂ versée */
    function loupe(ctx, x, y, r, R, f1, f2, from, stop, mob){ var uu = R.n1 > 6.4e-3 || R.n2 > 7.4e-3 ? 2 : 1, NS = Math.max(1, Math.round(R.n1 * 1000 / uu)), NBt = Math.max(1, Math.round(R.n2 * 1000 / uu)), NBa = f2 >= 1 ? NBt : Math.floor(NBt * f2 + 0.02), pr = Math.min(NS, NBa), z = r * 0.094, E = [], i, M = st.mem, M2 = {}, kr = 1 - Math.exp(-5.5 * st.dt);
      function add(id, e, tx, ty, fx, sx, sy){ var g = M[id] || (sx == null ? [tx, ty] : [sx, sy]), P = [D.lerp(g[0], tx, kr), D.lerp(g[1], ty, kr)]; E.push({id:id, e:e, x:P[0], y:P[1], m:fx ? 0.02 : 1, c:[[0, 0, z * (e === "so" ? 1.12 : ION[e][2])]]}); }
      var PL = places(f2 > 0 ? 3 * NS + 2 * NBt + Math.max(0, NBt - NS) : 3 * NS, f2 > 0 ? 0.30 : 0.86); function libre(q, sd){ var g = PL[q % PL.length]; return [x + g[0] * r + Math.sin(st.T * 0.9 + sd) * 2, y + g[1] * r + Math.cos(st.T * 0.8 + sd * 1.7) * 2]; }
      function crist(j){ var row = Math.floor(j / 3), cl = j % 3; return [x + (cl - 1) * z * 4.5 + (row % 2 ? z * 2.25 : 0) * 0, y + r * 0.72 - row * z * 2.35]; }
      var nn = 0; for (i = 0; i < 2 * NS; i++){ var p = libre(nn++, i); if (f1 < 0.99) p = [D.lerp(x + ((i % 6) - 2.5) * z * 2.3, p[0], D.ease(f1)), D.lerp(y + r * 0.55 - Math.floor(i / 6) * z * 2.4, p[1], D.ease(f1))]; add("na" + i, "na", p[0], p[1]); }
      for (i = 0; i < NS; i++){ if (i < pr){ var q = crist(i); add("so" + i, "so", q[0] - z * 1.08, q[1], 1); } else { var p2 = libre(nn + i, i + 40); if (f1 < 0.99) p2 = [D.lerp(x + (i - NS / 2 + 0.5) * z * 2.5, p2[0], D.ease(f1)), D.lerp(y + r * 0.2, p2[1], D.ease(f1))]; add("so" + i, "so", p2[0], p2[1]); } } nn += NS;
      for (i = 0; i < NBa; i++){ if (i < pr){ var w = crist(i); add("ba" + i, "ba", w[0] + z * 1.08, w[1], 1, x + (X.hs(i, 7) - 0.5) * r * 0.6, y - r * 0.85); } else { var p3 = libre(nn + i - pr, i + 60); add("ba" + i, "ba", p3[0], p3[1], 0, x, y - r * 0.85); } }
      for (i = 0; i < 2 * NBa; i++){ var p4 = libre(nn + Math.max(0, NBt - NS) + i, i + 80); add("cl" + i, "cl", p4[0], p4[1], 0, x + (X.hs(i, 9) - 0.5) * r * 0.8, y - r * 0.8); }
      X.lens(ctx, x, y, r, function(){ var bd = X.inDisk(x, y, r - 3), bas = y + r * D.lerp(0.95, 0.40, X.u(f2, 0, 0.14)); X.sep(E, 1.6, 40, function(q){ bd(q); if (q.m === 1) q.y = Math.min(q.y, bas); }); E.forEach(function(q){ M2[q.id] = [q.x, q.y]; ionD(ctx, q.e, q.x, q.y, z); }); }, from, stop); st.mem = M2;
      var ly = y - r - 52, L = [["na", "Na⁺"], ["so", "SO₄²⁻"]].concat(f2 > 0 ? [["ba", "Ba²⁺"], ["cl", "Cl⁻"]] : []), s = mob ? 13 : 14, gx = mob ? 60 : 72; L.forEach(function(q, j){ var xx = x + (j % 2 ? 6 : -gx), yy = ly + (f2 > 0 ? 0 : 18) + Math.floor(j / 2) * 20; ionD(ctx, q[0], xx + 6, yy, 6.6); D.T(ctx, q[1], xx + 17, yy, {s:s, w:800, c:D.INK, a:"left"}); }); D.T(ctx, "1 ion dessiné = " + uu + " mmol", x, y - r - 13, {s:12, w:700, c:D.MUT}); }
    function render(){
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), t = st.t, on = demo.on, ie = 0; while (ie < 5 && t >= ET[ie][1]) ie++; var u = t - ET[ie][0];
      /* ---- calculs : exacts, puis assez de chiffres pour que chaque opération écrite redonne son résultat ---- */
      var m1 = mN.value, v2 = vB.value, n1 = m1 / MN, n2 = CB * v2 / 1000, lim = n1 <= n2 ? 0 : 1, nm = Math.min(n1, n2), mt = nm * MB, mo = mt * (1 - pe.value / 100) * (se.value === "hum" ? HUM : 1), yi = arr(100 * mo / mt, 0), nd = X.fit(function(q){ return X.fx(X.rd(nm, q) * arr(MB, 2), 3) === X.fx(mt, 3); }, 3, 6), R = {n1:n1, n2:n2};
      var s1 = X.sci(n1, lim === 0 ? nd : 3), s2 = X.sci(n2, lim === 1 ? nd : 3), sm = X.sci(nm, nd), BL = tc(ctx, "#1a5fa8", "#7fb2ff"), GR = tc(ctx, "#0f7a5c", "#4fd0a0"), RG = tc(ctx, "#c8372d", "#ff8a7e"), OR = tc(ctx, "#b87400", "#ffc46b"), hum = se.value === "hum", tout = st.tout, fin = tout && !st.play, prop = Math.abs(n1 - n2) < 0.005 * Math.max(n1, n2), yc = yi > 100 ? RG : GR;
      function deb(i, d){ return fin || t >= ET[i][0] + d; }
      var l1 = deb(1, 0.2), l2 = deb(2, 3.8), ll = deb(2, 5.8), l3 = deb(2, 7.8), l4 = deb(5, 1.8), l5 = deb(5, 3.8), eqn = "Na₂SO₄ + BaCl₂ → BaSO₄(s) + 2 NaCl", big, chip = null;
      if (ie === 5 && l5){ big = [["rendement : "], [yi + " %", yc]]; if (hum) chip = {t:"encore humide", c:RG}; } else if (ie === 5 && l4) big = [["obtenu : "], [X.fx(mo, 3) + " g", GR]]; else if (l3 && ie >= 2) big = [["attendu : "], [X.fx(mt, 3) + " g", BL], [mob ? "" : " de BaSO₄"]]; else if (ie >= 1 && l1) big = [["n(Na₂SO₄) = "], [s1 + " mol", BL]]; else big = [["m = "], [X.fx(ie ? m1 : m1 * pese(u), 3) + " g", BL], [mob ? "" : " de Na₂SO₄"]];
      var sy = X.head(ctx, W, big, [eqn], chip, {sw:700, sc:D.INK});
      function pese(w){ return fin ? 1 : D.ease(X.u(w, 0.3, 3.0)); }
      /* ---- scène ---- */
      var sh = 318, by = sy + sh - 14; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var cwa = mob ? 98 : (W - 44) / 6, cwi = (W - 44 - cwa) / 5; G.ch = []; NOM.forEach(function(n, i){ var cw = i === ie ? cwa : cwi, x = 22 + i * cwi + (i > ie ? cwa - cwi : 0), now = i === ie, fait = i < ie, bg = now ? "#13233a" : fait ? (dk ? "#24523f" : "#dcefe6") : (dk ? "#1f2c42" : "#eef1f5"); G.ch.push([x, sy + 9, x + cw - 4, sy + 33]); D.raw(ctx, function(){ D.rr(ctx, x, sy + 9, cw - 4, 24, 7); ctx.fillStyle = now && dk ? "#e8eef8" : bg; ctx.fill(); var tl = mob ? (now ? (i + 1) + " " + n : String(i + 1)) : n; D.T(ctx, tl, x + cw / 2 - 2, sy + 21.5, {s:mob && !now ? 14 : 13, w:800, c:now ? (dk ? "#13233a" : "#ffffff") : fait ? (dk ? "#8fe0bd" : "#1d4637") : dk ? "#a9b6c9" : "#5f6b7a"}); }); });
      var msg = [u < 3.0 && !fin ? (mob ? "Combien de BaSO₄ aura-t-on ?" : "On pèse le soluté : combien de BaSO₄ aura-t-on ?") : "Na₂SO₄ pesé : " + X.fx(m1, 3) + " g", "On le dissout dans 25 mL d’eau", !fin && u < 1.2 ? "On ajoute BaCl₂, 0,200 mol/L" : !ll || (!fin && u < 5.8) ? "Ba²⁺ + SO₄²⁻ → BaSO₄, un solide blanc" : !fin && u >= 7.8 ? (lim ? "1 mol de Ba²⁺ donne 1 mol de BaSO₄" : "1 mol de SO₄²⁻ donne 1 mol de BaSO₄") : prop ? ["Proportions stœchiométriques : tout est consommé", "Proportions stœchiométriques"] : [(lim ? "Ba²⁺" : "SO₄²⁻") + ", limitant : il est entièrement consommé", (lim ? "Ba²⁺" : "SO₄²⁻") + ", limitant : tout est consommé"], !fin && u >= 2.1 ? "On rince le solide à l’eau distillée" : "On filtre : le solide reste sur le papier", hum ? "10 min à l’étuve : le solide reste humide" : "1 h à l’étuve : l’eau s’en va", !l4 ? "On pèse le solide, filtre taré" : !l5 ? "Obtenu : " + X.fx(mo, 3) + " g, pour " + X.fx(mt, 3) + " g attendus" : hum ? (yi > 100 ? "Plus de 100 % : le solide contient encore de l’eau" : "Masse faussée : le solide contient encore de l’eau") : pe.value ? ["Le reste est resté sur le verre ou a traversé le filtre", "Le reste : sur le verre ou à travers le filtre"] : "Aucune perte : cas idéal"][ie];
      txt(ctx, msg, 24, sy + 50, mob ? 15 : 17, W - 48, {a:"left"});
      G.bur = null; X.bench(ctx, 18, W - 18, by + 1);
      al(ctx, fin ? 1 : 0.15 + u / 0.3, function(){ [s0, sA, sB, sC, sD, s0][ie](); });
      function s0(){ var der = ie === 5, bw = der ? (mob ? 236 : 300) : mob ? 206 : 286, x = der ? W / 2 : 24 + (mob ? 105 : 146) + Math.max(0, W - 480) * 0.35, p = der ? (fin ? 1 : X.u(u, 0.7, 1.6)) : pese(u), val = der ? X.fx(mo * p, 3) + " g" : X.fx(m1 * p, 3) + " g", yp = balance(ctx, x, by, bw, val, mob), rm = Math.sqrt((der ? mo : m1 * p) / 1.2);
        if (der){ var dy = -46 * (1 - D.ease(fin ? 1 : X.u(u, 0.1, 0.8))); filtre(ctx, x, yp - 5 + dy, 124); tas(ctx, x, yp - 4 + dy, Math.min(98 * rm, 102), 42 * rm, 26); D.T(ctx, hum ? "BaSO₄ encore humide" : "BaSO₄ sec", x, yp - 118, {s:16, w:800, c:hum ? RG : D.INK}); return; }
        coupelle(ctx, x, yp, 124); tas(ctx, x, yp - 2, 88 * rm, 36 * rm, 20); flacon(ctx, W - 24 - (mob ? 28 : 40), by, mob ? 58 : 78, mob ? 88 : 118, "Na₂SO₄");
        if (p < 1 && !fin){ var sx = x + 30, syy = yp - 78, an = 0.42 + 0.06 * Math.sin(st.T * 14); D.raw(ctx, function(){ ctx.save(); ctx.translate(sx, syy); ctx.rotate(-an); ctx.fillStyle = D.lin(ctx, 0, -4, 0, 4, [[0, "#e3e8ee"], [0.5, "#ffffff"], [1, "#7d8a9b"]]); D.rr(ctx, 6, -2.6, 92, 5.2, 2.6); ctx.fill(); ctx.strokeStyle = "#7d8a9b"; ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.ellipse(-4, 0, 17, 6.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(-3, -3, 11 * (1 - p * 0.6), 4.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#a9b4c2"; ctx.stroke(); ctx.restore(); ctx.fillStyle = "#8796a9"; for (var i = 0; i < 9; i++){ var f = (st.T * 1.9 + i / 9) % 1; ctx.fillRect(sx - 19 + (X.hs(i, 4) - 0.5) * 12, syy + 10 + f * f * 50, 2, 2.4); } }); }
        D.T(ctx, "M = " + X.fx(MN, 2) + " g/mol", W - 24, by - (mob ? 224 : 134), {s:mob ? 13 : 14, w:700, c:D.MUT, a:"right"}); }
      function verreSol(f1, f2, trouble, depot){ var bw = mob ? 104 : 136, bh = mob ? 96 : 104, bx = 24 + (mob ? 6 : 16), byb = by - 26, lr = mob ? 62 : 78, lx = W - 24 - lr - (mob ? 0 : 8), ly = by - lr - 8, tot = V0 + v2 * f2, lv = D.clamp(0.10 + tot / 75 * 0.72, 0, 0.92), col = dk ? "rgba(" + mel([90, 140, 200], [214, 222, 234], trouble) + "," + (0.30 + 0.5 * trouble).toFixed(2) + ")" : "rgba(" + mel([196, 221, 243], [226, 232, 239], trouble) + "," + (0.75 + 0.2 * trouble).toFixed(2) + ")", xm = bx + bw / 2;
        function mel(a, b, z){ return a.map(function(v, j){ return Math.round(v + (b[j] - v) * z); }).join(","); }
        agitateur(ctx, xm, by, bw + 14); var ys = BKV.draw(ctx, D, bx, byb - bh, bw, bh, lv, col, {shadow:false, inside:function(yl){ var b = byb - 3; if (ie === 1 && f1 < 1) tas(ctx, xm, b, 62 * (1 - f1), 15 * (1 - f1), 8); if (depot > 0) tas(ctx, xm, b, bw * 0.94 * Math.min(1, 0.6 + depot), 24 * depot * Math.sqrt(mt / 1.2), 30); if (trouble > 0.05) D.raw(ctx, function(){ ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.strokeStyle = "rgba(95,112,135,.75)"; for (var i = 0; i < 60; i++){ var h = (X.hs(i, 11) + st.T * 0.05 * (0.4 + X.hs(i, 12)) * (depot > 0.4 ? 1 : 0.3)) % 1; ctx.globalAlpha = trouble * (1 - depot * 0.75); ctx.beginPath(); ctx.arc(bx + 8 + X.hs(i, 13) * (bw - 16) + Math.sin(st.T * 2 + i) * 3, D.lerp(yl + 6, b - 4, h), 1.9, 0, 6.2832); ctx.fill(); ctx.stroke(); } ctx.globalAlpha = 1; }); } });
        barreau(ctx, xm, byb - 3, !(depot > 0.5)); loupe(ctx, lx, ly, lr, R, f1, f2, [bx + bw - 13, byb - 13], bx + bw, mob); return {bx:bx, bw:bw, bh:bh, xm:xm, rim:byb - bh, ys:ys}; }
      function sA(){ var f1 = fin ? 1 : D.ease(X.u(u, 0.6, 2.0)), g = verreSol(f1, 0, 0, 0), p = X.u(u, 0, 0.8); if (!fin && u < 1.0) D.raw(ctx, function(){ ctx.fillStyle = "#8796a9"; for (var i = 0; i < 14; i++){ var f = (st.T * 1.6 + i / 14) % 1; ctx.fillRect(g.xm + (X.hs(i, 4) - 0.5) * 26, g.rim - 22 + f * (g.ys - g.rim + 22), 2, 2.4); } ctx.save(); ctx.translate(g.xm + 26, g.rim - 34); ctx.rotate(-0.5); ctx.restore(); });
        D.T(ctx, "25 mL d’eau", g.xm, g.rim - 14, {s:14, w:800, c:D.MUT}); if (f1 > 0.97) D.T(ctx, X.fx(arr(n1 / V0 * 1000, 3), 3) + " mol/L", g.xm - (mob ? 9 : 5), (g.ys + by - 26) / 2 - 6, {s:mob ? 14 : 15, w:800, c:BL, halo:dk ? "#22324a" : "rgba(222,236,249,.95)"}); }
      function sB(){ var f2 = fin ? 1 : X.u(u, 0.7, 3.8), dep = fin ? 1 : D.ease(X.u(u, 3.9, 5.4)), g = verreSol(1, f2, Math.min(1, f2 * 2.2) * (1 - 0.6 * dep), dep * Math.min(1, mt / 1.2)), y1 = g.rim - 5, y0 = sy + 66, xb = g.xm - (mob ? 14 : 10); X.burette(ctx, xb, y0, y1, 1 - 0.02 - v2 * f2 / 50 * 0.94, X.LIQ(dk, 1.35), f2 > 0 && f2 < 1); if (f2 > 0 && f2 < 1) X.drops(ctx, xb, y1, g.ys, st.T, dk ? "#8fc0ff" : "#6fa8dc", 2); G.bur = [xb - 16, y0, xb + 16, y1 - 24];
        D.T(ctx, "BaCl₂", xb + 14, y0 + 13, {s:14, w:800, c:tc(ctx, ION.ba[0], "#6fd0dc"), a:"left"}); D.T(ctx, X.fx(v2 * f2, 1) + " mL", xb + 14, y0 + 31, {s:14, w:800, c:D.INK, a:"left"}); }
      function sC(){ var LAIT = dk ? [[0, "#f3f6fa"], [1, "#cfd8e3"]] : [[0, "#ffffff"], [1, "#e4eaf1"]], p = fin ? 1 : X.u(u, 0.4, 1.95), ri = fin ? 1 : X.u(u, 2.3, 3.2), x = W * (mob ? 0.52 : 0.48), fw = mob ? 118 : 136, fh = 90, neck = 34, yb = by, yt = yb - fh, fy = yt - 6, ew = mob ? 96 : 112, eh = 42, et = fy - 26 - eh, vf = (V0 + v2) / 75 * (p + 0.12 * ri), sus = fin ? 0 : X.u(u, 0.4, 0.7) * (1 - X.u(u, 1.95, 2.25)) + 0.35 * X.u(u, 2.35, 2.55) * (1 - X.u(u, 3.05, 3.35)), dkc = dk ? "#8a97aa" : "#5b6e86"; D.shadow(ctx, x, yb + 3, fw * 0.5, 6, 0.24);
        function fiole(){ ctx.beginPath(); ctx.moveTo(x - neck / 2, yt); ctx.lineTo(x - neck / 2, yt + 26); ctx.lineTo(x - fw / 2, yb - 8); ctx.quadraticCurveTo(x - fw / 2, yb, x - fw / 2 + 10, yb); ctx.lineTo(x + fw / 2 - 10, yb); ctx.quadraticCurveTo(x + fw / 2, yb, x + fw / 2, yb - 8); ctx.lineTo(x + neck / 2, yt + 26); ctx.lineTo(x + neck / 2, yt); }
        D.raw(ctx, function(){ /* tuyau de la pompe à vide */ ctx.strokeStyle = dk ? "#4a566a" : "#b0563f"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + neck / 2 + 20, yt + 14); ctx.bezierCurveTo(x + neck / 2 + 70, yt + 14, W - 70, yb - 40, W - 26, yb - 30); ctx.stroke(); ctx.fillStyle = dk ? "#22324a" : "#eef4fa"; ctx.fillRect(x + neck / 2 - 1, yt + 9, 24, 10); ctx.strokeStyle = dkc; ctx.lineWidth = 1.6; ctx.strokeRect(x + neck / 2 - 1, yt + 9, 24, 10);
          fiole(); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - fw / 2, 0, x + fw / 2, 0, dk ? [[0, "rgba(160,190,230,.16)"], [0.5, "rgba(160,190,230,.05)"], [1, "rgba(160,190,230,.16)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.6)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = X.LIQ(dk, 1.2); ctx.fillRect(x - fw / 2, yb - 52 * vf, fw, 60); ctx.fillStyle = "rgba(255,255,255,.7)"; if (vf > 0.02) ctx.fillRect(x - fw / 2, yb - 52 * vf, fw, 1.6); ctx.restore(); fiole(); ctx.strokeStyle = dkc; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
          /* entonnoir Büchner en porcelaine */
          ctx.fillStyle = "#3a4452"; D.rr(ctx, x - neck / 2 - 3, yt - 8, neck + 6, 14, 3); ctx.fill(); var gp = D.lin(ctx, x - ew / 2, 0, x + ew / 2, 0, [[0, "#c4ced9"], [0.35, "#ffffff"], [1, "#aab6c5"]]); ctx.fillStyle = gp; ctx.strokeStyle = "#7d8a9b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - ew / 2, et); ctx.lineTo(x - ew / 2, et + eh); ctx.lineTo(x - 9, fy - 2); ctx.lineTo(x - 7, yt + 20); ctx.lineTo(x + 7, yt + 20); ctx.lineTo(x + 9, fy - 2); ctx.lineTo(x + ew / 2, et + eh); ctx.lineTo(x + ew / 2, et); ctx.closePath(); ctx.fill(); ctx.stroke();
          /* coupe de l'intérieur : papier, gâteau blanc, suspension */
          ctx.fillStyle = dk ? "#1a2940" : "#f3f7fb"; ctx.fillRect(x - ew / 2 + 5, et + 1, ew - 10, eh - 7); if (sus > 0.02){ var sl = (eh - 23) * sus; var lt = u < 2.3, sy0 = et + eh - 7 - sl; ctx.fillStyle = lt ? D.lin(ctx, 0, sy0, 0, sy0 + sl, LAIT) : dk ? "#c3ccd8" : "#dde5ee"; ctx.fillRect(x - ew / 2 + 5, sy0, ew - 10, sl); if (lt) for (var g = 0; g < 34; g++){ var gy0 = et + eh - 11 - frc(g * 0.5698 + 0.5) * (eh - 27); if (gy0 > sy0 + 3) grain(ctx, x - ew / 2 + 9 + frc(g * 0.7549 + 0.5) * (ew - 18), gy0, dk); } ctx.fillStyle = lt && !dk ? "#9fb0c4" : "#ffffff"; ctx.fillRect(x - ew / 2 + 5, sy0, ew - 10, lt ? 1.3 : 1.6); } ctx.fillStyle = "#e6d9b8"; ctx.fillRect(x - ew / 2 + 5, et + eh - 9, ew - 10, 3.4); var gk = 15 * p * Math.sqrt(mt / 1.2); ctx.fillStyle = D.lin(ctx, 0, et + eh - 9 - gk, 0, et + eh - 9, [[0, "#ffffff"], [1, "#d5dce5"]]); ctx.strokeStyle = "#8c99aa"; ctx.lineWidth = 1; if (gk > 0.5){ D.rr(ctx, x - ew / 2 + 7, et + eh - 9 - gk, ew - 14, gk, 3); ctx.fill(); ctx.stroke(); } });
        if (!fin && u > 0.5) X.drops(ctx, x, yt + 22, yb - 52 * vf, st.T, dk ? "#8fc0ff" : "#6fa8dc", 3);
        /* bécher qui verse : il s'incline de 30° à 78° à mesure qu'il se vide, le liquide affleure au bec jusqu'au bout */
        var bw = 56, bh = 52, px = x - ew / 2 + 3, py = et - 8; if (!fin && u < 2.15){ var f0 = 0.69, vr = f0 * (1 - p), an = p > 0 ? Math.min(angBec(bw, bh, Math.max(vr, 0.02)), 1.36) : 0.5236 * D.ease(X.u(u, 0, 0.4)); al(ctx, 1 - X.u(u, 1.98, 2.15), function(){
          if (p > 0 && p < 1) D.raw(ctx, function(){ var ep = 5.5 * Math.min(1, (1 - p) * 7, p * 12); ctx.lineCap = "round"; [[ep + 1.6, dk ? "#7d8a9b" : "#94a3b6"], [ep, dk ? "#eef2f7" : "#ffffff"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.beginPath(); ctx.moveTo(px + 3, py + 1); ctx.quadraticCurveTo(px + 13, py + 3, px + 14, et + eh - 9 - Math.max(4, (eh - 23) * sus)); ctx.stroke(); }); });
          becher2(ctx, px, py, bw, bh, an, vr, LAIT); }); }
        /* rinçage à l'eau distillée : pissette au-dessus du filtre */
        if (!fin && u > 2.13) al(ctx, X.u(u, 2.13, 2.3), function(){ var qx = x - ew / 2 - (mob ? 15 : 22), qy = et + 26, nx = x - 14, ny = et - 22; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#b9c8dd" : "#7d8da3"; ctx.lineWidth = 2.8; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(qx, qy - 50); ctx.lineTo(qx, qy - 62); ctx.quadraticCurveTo(qx, qy - 70, qx + 9, qy - 70); ctx.lineTo(nx, ny); ctx.stroke(); ctx.fillStyle = D.lin(ctx, qx - 13, 0, qx + 13, 0, dk ? [[0, "#3c4d68"], [0.4, "#5a6f90"], [1, "#33435c"]] : [[0, "#dfe8f2"], [0.4, "#ffffff"], [1, "#cbd8e7"]]); D.rr(ctx, qx - 13, qy - 44, 26, 44, 5); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#8394aa"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = "#c8372d"; D.rr(ctx, qx - 9, qy - 53, 18, 10, 2.5); ctx.fill();
          if (ri > 0 && ri < 1){ ctx.strokeStyle = "rgba(70,140,215,.9)"; ctx.lineWidth = 2.4; ctx.setLineDash([7, 4]); ctx.lineDashOffset = -st.T * 60; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx + 12, ny + 6, nx + 16, et + eh - 14); ctx.stroke(); ctx.setLineDash([]); } }); });
        var tx = x + ew / 2 + 10; if (mob){ D.T(ctx, "BaSO₄", tx, et + 14, {s:15, w:800, a:"left"}); D.T(ctx, "reste ici", tx, et + 32, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "Na⁺, Cl⁻", 24, yb - 58, {s:14, w:800, a:"left"}); D.T(ctx, "passent", 24, yb - 41, {s:13, w:700, c:D.MUT, a:"left"}); } else { D.T(ctx, "BaSO₄ reste ici", tx, et + 24, {s:15, w:800, a:"left"}); (prop ? ["Na⁺ et Cl⁻", "passent"] : ["Na⁺, Cl⁻ et", (lim ? "SO₄²⁻" : "Ba²⁺") + " en trop", "passent"]).forEach(function(l, z){ D.T(ctx, l, 24, yb - 62 + 18 * z, {s:14, w:700, c:D.MUT, a:"left"}); }); } D.line(ctx, [[tx - 3, et + (mob ? 14 : 24)], [x + ew / 2 - 14, et + eh - 14]], D.MUT, 1.3); D.T(ctx, "vide", W - 28, yb - 12, {s:13, w:700, c:D.MUT, a:"right"}); }
      function sD(){ var p = fin ? 1 : X.u(u, 0.2, 2.7), w = mob ? 236 : 290, h = 196, x = W / 2 - w / 2, y = by - h, dur = hum ? 10 : 60; D.shadow(ctx, W / 2, by + 3, w * 0.54, 7, 0.24); D.box(ctx, x, y, w, h, "#dfe5ec", 10); var ix = x + 14, iy = y + 48, iw = w - 28, ih = h - 62;
        D.raw(ctx, function(){ D.rr(ctx, ix, iy, iw, ih, 7); ctx.fillStyle = D.lin(ctx, 0, iy, 0, iy + ih, dk ? [[0, "#2c2320"], [1, "#4a2a1c"]] : [[0, "#fdf3ea"], [1, "#fbd9bd"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = "#e2552f"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.globalAlpha *= 0.75 + 0.25 * Math.sin(st.T * 4); ctx.beginPath(); for (var i = 0; i <= 40; i++){ var q = ix + 16 + (iw - 32) * i / 40; ctx.lineTo(q, iy + ih - 11 + (i % 2 ? 3.5 : -3.5)); } ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = D.lin(ctx, 0, iy + ih - 34, 0, iy + ih - 28, [[0, "#eef2f6"], [1, "#8a97a8"]]); ctx.fillRect(ix + 4, iy + ih - 34, iw - 8, 5); });
        var cy = iy + ih - 36, rm = Math.sqrt(mt * (1 - pe.value / 100) / 1.2); coupelle(ctx, W / 2, cy, 104); filtre(ctx, W / 2, cy - 6, 82); tas(ctx, W / 2, cy - 5, Math.min(66 * rm, 68), 25 * rm, 16); var eau = 1 - p * (hum ? 0.55 : 1); D.raw(ctx, function(){ for (var i = 0; i < 9; i++){ if (i / 9 < eau){ ctx.fillStyle = "rgba(70,140,215,.85)"; ctx.beginPath(); ctx.arc(W / 2 + (i - 4) * 7.4 * rm, cy - 7 - 15 * rm * (1 - Math.abs(i - 4) / 5), 2.8, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1; ctx.stroke(); } } ctx.lineWidth = 2; ctx.lineCap = "round"; if (p < 1) for (i = 0; i < 6; i++){ var f = (st.T * 0.5 + i / 6) % 1, xx = W / 2 + (i - 2.5) * 13, yy = cy - 34 - f * 34; ctx.strokeStyle = "rgba(110,165,220," + (0.75 * Math.sin(Math.PI * f)).toFixed(2) + ")"; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.bezierCurveTo(xx + 5, yy - 5, xx - 5, yy - 10, xx, yy - 15); ctx.stroke(); } });
        D.lcd(ctx, x + 14, y + 11, mob ? 86 : 100, 28, "105 °C", 19); D.lcd(ctx, x + w - (mob ? 100 : 114), y + 11, mob ? 86 : 100, 28, Math.round(dur * p) + " min", 19); }
      /* ---- masses et calculs ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var mx = Math.max(mt, mo) * 1.02, xl = 24 + (mob ? 74 : 86), xr = W - (mob ? 78 : 92), f3 = fin ? 1 : D.ease(X.u(t, ET[2][0] + 7.8, ET[2][0] + 8.8)), f4 = fin ? 1 : D.ease(X.u(t, ET[5][0] + 1.8, ET[5][0] + 2.8));
      [["attendue", mt, f3, dk ? "#5b8df0" : "#7fb0e6", BL], ["obtenue", mo, f4, dk ? "#3ecf9a" : "#6cc3a3", GR]].forEach(function(q, j){ var yy = gy + 20 + j * 27; D.T(ctx, q[0], 24, yy, {s:mob ? 14 : 15, w:800, a:"left", c:q[2] > 0 ? D.INK : D.MUT}); D.raw(ctx, function(){ D.rr(ctx, xl, yy - 8, xr - xl, 16, 5); ctx.fillStyle = dk ? "#1f2a3a" : "#e9edf2"; ctx.fill(); var w = (xr - xl) * q[1] / mx * q[2]; if (w > 2){ D.rr(ctx, xl, yy - 8, w, 16, 5); ctx.fillStyle = D.lin(ctx, 0, yy - 8, 0, yy + 8, [[0, D.shade(q[3], 0.25)], [1, q[3]]]); ctx.fill(); } }); if (q[2] > 0) D.T(ctx, X.fx(q[1], 3) + " g", W - 24, yy, {s:mob ? 14 : 15, w:800, c:q[4], a:"right"}); else D.T(ctx, "?", W - 24, yy, {s:15, w:800, c:D.MUT, a:"right"}); });
      if (f3 > 0.98 && f4 > 0) D.line(ctx, [[xl + (xr - xl) * mt / mx, gy + 9], [xl + (xr - xl) * mt / mx, gy + 58]], BL, 1.8, [4, 3]);
      var LG = [l1 ? [["n(Na₂SO₄) = " + X.fx(m1, 3) + " ÷ " + X.fx(MN, 2) + " = "], [s1 + " mol", BL], [ll && !prop ? (lim === 0 ? " : limitant" : " : en excès") : "", lim === 0 ? OR : D.MUT]] : "n(Na₂SO₄) = m ÷ M", l2 ? [["n(BaCl₂) = 0,200 × " + X.sci(v2 / 1000, 3) + " = "], [s2 + " mol", BL], [ll && !prop ? (lim === 1 ? " : limitant" : " : en excès") : "", lim === 1 ? OR : D.MUT]] : "n(BaCl₂) = C × V", l3 ? [["BaSO₄ attendu = " + sm + " × " + X.fx(arr(MB, 2), 2) + " = "], [X.fx(mt, 3) + " g", BL]] : "BaSO₄ attendu = n(limitant) × M", l5 ? [["rendement = " + X.fx(mo, 3) + " ÷ " + X.fx(mt, 3) + " = "], [yi + " %", yc]] : "rendement = m obtenue ÷ m attendue"];
      LG.forEach(function(q, j){ var yy = gy + 82 + j * 26; if (typeof q === "string") D.T(ctx, q, 24, yy, {s:mob ? 13.5 : 15, w:600, c:D.MUT, a:"left"}); else { if (X.segW(ctx, q, X.mn) > W - 48) q = [[q[0][0].split(" = ")[0] + " = "]].concat(q.slice(1)); segFit(ctx, q, 24, yy, mob ? 13.5 : 15, W - 48, "left"); } });
      c.fin(); lab();
      ro.set(0, l1 ? X.htm(s1) + " mol" : "—"); ro.set(1, l2 ? X.htm(s2) + " mol" : "—"); ro.set(2, ll ? (prop ? "aucun" : lim ? "BaCl₂" : "Na₂SO₄") : "—"); ro.set(3, l3 ? X.fx(mt, 3) + " g" : "—"); ro.set(4, l5 ? yi + " %" : "—");
      nt.set((l5 && hum && yi <= 100 ? "Le solide contient encore de l’eau : sa masse, donc le rendement, est surestimée. On sèche et on repèse jusqu’à masse constante." : l5 && hum ? "Un rendement au-dessus de 100 % est impossible pour un solide pur et sec : ici, on pèse aussi de l’eau. On sèche et on repèse jusqu’à masse constante." : ll && prop ? "Coefficients 1 et 1, quantités égales : proportions stœchiométriques, les deux réactifs sont consommés." : ll ? "Coefficients 1 et 1 : on compare directement n(Na₂SO₄) et n(BaCl₂). Le plus petit fixe la masse de BaSO₄ : c’est le réactif limitant." : "Pour savoir combien de BaSO₄ attendre, on passe par les moles : n = m ÷ M.") + " <i>BaSO₄ est très peu soluble : ce qui reste dissous est négligeable ici. Les pertes et l’eau restante (12 % de la masse du solide) sont des valeurs choisies. BaCl₂ est toxique : gants et lunettes.</i>", l5 && hum ? "warn" : l5 ? "ok" : "");
    }
    propre([se]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (st.play){ st.t += dt; if (demo.on){ if (st.t > FIN) st.t = 0; } else if (st.t >= st.fin){ st.t = st.fin; st.play = false; } } render(); }).play();
  }
});
})();
