/* Chapitre 8 · Piles et potentiels standards */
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
function gcd(a, b){ return b ? gcd(b, a % b) : a; }
var MET = [
  {s: "Mg", ion: "Mg²⁺", E: -2.37, n: 2, M: 24},
  {s: "Al", ion: "Al³⁺", E: -1.66, n: 3, M: 27},
  {s: "Zn", ion: "Zn²⁺", E: -0.76, n: 2, M: 65},
  {s: "Fe", ion: "Fe²⁺", E: -0.44, n: 2, M: 56},
  {s: "Pb", ion: "Pb²⁺", E: -0.13, n: 2, M: 207},
  {s: "Cu", ion: "Cu²⁺", E: 0.34, n: 2, M: 63.5},
  {s: "Ag", ion: "Ag⁺", E: 0.80, n: 1, M: 108}
];
SFA.sim({
  id: "c6-c08-pile", ch: "c08", tag: "Classique",
  titre: "Une pile : deux demi-piles, un pont salin, un voltmètre",
  resume: "Associe deux métaux : lis la f.é.m., le sens des électrons et des ions, et vois les électrodes s'user ou grossir.",
  but: "Choisis deux couples métal/ion. Le métal le moins noble est l'anode (−). Enlève le pont salin pour voir le circuit s'arrêter. Fais avancer la pile avec le curseur.",
  aRetenir: "Anode (−) : oxydation, le métal au plus petit E° perd des électrons. Cathode (+) : réduction, le cation du couple au plus grand E° capte des électrons. f.é.m. = E°(cathode) − E°(anode). Les électrons circulent dans le fil de l'anode vers la cathode ; dans le pont salin, les ions circulent (anions vers l'anode, cations vers la cathode) et ferment le circuit.",
  piege: "Les électrons ne traversent pas la solution ni le pont salin : ce sont les ions qui y passent. Et la f.é.m. ne dépend pas de la taille des électrodes ni de la quantité de solution (conditions standards), mais la durée de fonctionnement, oui.",
  build: function(k, S){
    var c = k.canvas(350), P = S.draw.palette, t = 0;
    var a = k.select("Couple 1", MET.map(function(m, i){ return [i, m.ion + "/" + m.s + " (" + S.fmt(m.E, 2) + " V)"]; }), 2);
    var b = k.select("Couple 2", MET.map(function(m, i){ return [i, m.ion + "/" + m.s + " (" + S.fmt(m.E, 2) + " V)"]; }), 5);
    var pont = k.toggle("Pont salin en place", true);
    var ne = k.slider("Électrons échangés (durée de fonctionnement)", 0, 20, 1, 5, "mmol");
    var ro = k.readouts(["f.é.m.", "Notation de la pile", "Δm de l'anode (−)", "Δm de la cathode (+)"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt){ t += dt; k.redraw(); }); lp.play();
    function beaker(x, y, w, h, col, lab, metal, sign){
      var ctx = c.ctx;
      ctx.fillStyle = col; ctx.fillRect(x, y + 30, w, h - 30); ctx.strokeStyle = P.ink; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.stroke();
      ctx.fillStyle = "#9aa5b1"; ctx.fillRect(x + w / 2 - 8, y - 22, 16, h - 6); ctx.strokeStyle = P.ink; ctx.lineWidth = 1.5; ctx.strokeRect(x + w / 2 - 8, y - 22, 16, h - 6);
      S.draw.text(c, lab, x + w / 2, y + h + 16, {size: 13, color: P.ink});
      S.draw.text(c, metal + " (" + sign + ")", x + w / 2, y + 60, {size: 13, color: P.ink, bg: "rgba(255,255,255,.8)"});
    }
    k.draw(function(){
      c.clear();
      var A = MET[a.value], B = MET[b.value], ctx = c.ctx;
      if (A === B){ S.draw.text(c, "Choisis deux couples différents.", c.W / 2, c.H / 2, {size: 15, color: P.red}); nt.set("Une pile a besoin de deux couples différents.", "warn"); ro.set(0, "0"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); return; }
      var lo = A.E < B.E ? A : B, hi = A.E < B.E ? B : A, fem = hi.E - lo.E;
      var L = lo.n * hi.n / gcd(lo.n, hi.n), nlo = L / lo.n, nhi = L / hi.n;
      var bw = Math.min(150, (c.W - 90) / 2.2), by = 132, bh = 150, xl = 24, xr = c.W - 24 - bw;
      beaker(xl, by, bw, bh, "rgba(120,170,230,.22)", "solution de " + lo.ion, lo.s, "−", "");
      beaker(xr, by, bw, bh, "rgba(120,170,230,.22)", "solution de " + hi.ion, hi.s, "+", "");
      /* fil */
      var yw = 76, x1 = xl + bw / 2, x2 = xr + bw / 2;
      S.draw.line(c, x1, by - 22, x1, yw, P.ink, 2); S.draw.line(c, x1, yw, x2, yw, P.ink, 2); S.draw.line(c, x2, yw, x2, by - 22, P.ink, 2);
      var vx = c.W / 2, vy = yw;
      ctx.fillStyle = "#fff"; ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(vx, vy, 20, 0, 7); ctx.fill(); ctx.stroke();
      S.draw.text(c, pont.value ? "V" : "0", vx, vy, {size: 15, color: P.ink});
      S.draw.text(c, pont.value ? S.fmt(fem, 2) + " V" : "0 V (ouvert)", vx, vy - 34, {size: 14, color: pont.value ? P.green : P.red});
      /* électrons */
      if (pont.value){
        var path = [[x1, by - 22], [x1, yw], [vx - 20, yw], [vx + 20, yw], [x2, yw], [x2, by - 22]], tot = 0, segs = [], i;
        for (i = 0; i < path.length - 1; i++){ var d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(d); tot += d; }
        for (var j = 0; j < 9; j++){
          var s = ((t * 60 + j * tot / 9) % tot), q = 0;
          for (i = 0; i < segs.length; i++){ if (s <= q + segs[i]){ var f = (s - q) / segs[i]; if (!(i === 2)) S.draw.dot(c, path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f, 3.6, P.acc); break; } q += segs[i]; }
        }
        S.draw.text(c, "e⁻ →", x1 + 40, yw - 12, {size: 12, color: P.acc});
      }
      /* pont salin */
      var py = by + 8;
      ctx.save(); ctx.strokeStyle = pont.value ? P.amber : P.light; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xl + bw - 24, by + 40); ctx.lineTo(xl + bw - 24, py); ctx.lineTo(xr + 24, py); ctx.lineTo(xr + 24, by + 40); ctx.stroke(); ctx.restore();
      if (pont.value){ S.draw.text(c, "pont salin", c.W / 2, py - 14, {size: 12, color: P.amber}); S.draw.text(c, "← anions", c.W / 2 - 18, py + 18, {size: 12, color: P.red}); S.draw.text(c, "cations →", c.W / 2 + 22, py + 36, {size: 12, color: P.acc}); }
      S.draw.text(c, "ANODE (−)", xl + bw / 2, 12, {size: 12, color: P.red}); S.draw.text(c, "CATHODE (+)", xr + bw / 2, 12, {size: 12, color: P.green});
      var dlo = pont.value ? -ne.value * (1 / lo.n) * lo.M : 0, dhi = pont.value ? ne.value * (1 / hi.n) * hi.M : 0;
      ro.set(0, pont.value ? S.fmt(fem, 2) + " V" : "0 V (ouvert)"); ro.set(1, "(−) " + lo.s + " | " + lo.ion + " ‖ " + hi.ion + " | " + hi.s + " (+)");
      ro.set(2, S.fmt(dlo, 0) + " mg"); ro.set(3, (dhi >= 0 ? "+" : "") + S.fmt(dhi, 0) + " mg");
      nt.set(pont.value ? (nlo > 1 ? nlo + " " : "") + lo.s + " + " + (nhi > 1 ? nhi + " " : "") + hi.ion + " → " + (nlo > 1 ? nlo + " " : "") + lo.ion + " + " + (nhi > 1 ? nhi + " " : "") + hi.s + " (" + L + " e⁻ échangés ; f.é.m. = " + S.fmt(hi.E, 2) + " − (" + S.fmt(lo.E, 2) + ") = " + S.fmt(fem, 2) + " V)" : "Sans pont salin, les ions ne peuvent plus circuler : le circuit est ouvert, aucun courant, aucune usure.", pont.value ? "ok" : "warn");
    });
  }
});

/* ---------- échelle des potentiels et pile : réaction prévue animée (refonte lot K2, v2 25/12/2026) ---------- */
var CPL = [
  {s:"Li⁺/Li", E:-3.04, ox:"Li⁺", rd:"Li", n:1, kx:1, mc:"#c9ced6", sc:null, nm:"lithium"},
  {s:"Mg²⁺/Mg", E:-2.37, ox:"Mg²⁺", rd:"Mg", n:2, kx:1, mc:"#b8bec6", sc:null, nm:"magnésium"},
  {s:"Al³⁺/Al", E:-1.66, ox:"Al³⁺", rd:"Al", n:3, kx:1, mc:"#c7ccd2", sc:null, nm:"aluminium"},
  {s:"Zn²⁺/Zn", E:-0.76, ox:"Zn²⁺", rd:"Zn", n:2, kx:1, mc:"#9aa6b2", sc:null, nm:"zinc"},
  {s:"Fe²⁺/Fe", E:-0.44, ox:"Fe²⁺", rd:"Fe", n:2, kx:1, mc:"#7c7068", sc:[140, 192, 132, 0.42], nm:"fer"},
  {s:"Ni²⁺/Ni", E:-0.26, ox:"Ni²⁺", rd:"Ni", n:2, kx:1, mc:"#a3a08f", sc:[80, 170, 110, 0.42], nm:"nickel"},
  {s:"Pb²⁺/Pb", E:-0.13, ox:"Pb²⁺", rd:"Pb", n:2, kx:1, mc:"#6f7580", sc:null, nm:"plomb"},
  {s:"H⁺/H₂", E:0.00, ox:"H⁺", rd:"H_{2}", n:2, kx:2, mc:"#d8dde3", sc:null, nm:"platine", gas:true},
  {s:"Cu²⁺/Cu", E:0.34, ox:"Cu²⁺", rd:"Cu", n:2, kx:1, mc:"#c8743a", sc:[47, 127, 209, 0.5], nm:"cuivre"},
  {s:"Ag⁺/Ag", E:0.80, ox:"Ag⁺", rd:"Ag", n:1, kx:1, mc:"#d5dae0", sc:null, nm:"argent"},
  {s:"Au³⁺/Au", E:1.50, ox:"Au³⁺", rd:"Au", n:3, kx:1, mc:"#d9a520", sc:[230, 190, 60, 0.42], nm:"or"}
];
function coefE(k2, sp){ return (k2 > 1 ? k2 + " " : "") + sp; }
function eqPile(lo, hi){ var L = lo.n * hi.n / gcd(lo.n, hi.n), a = L / hi.n, b = L / lo.n;
  return {L:L, a:a, b:b, txt:coefE(a * hi.kx, hi.ox) + " + " + coefE(b, lo.rd) + " → " + coefE(a, hi.rd) + " + " + coefE(b * lo.kx, lo.ox),
    an:coefE(1, lo.rd) + " = " + coefE(lo.kx, lo.ox) + " + " + (lo.n > 1 ? lo.n + " " : "") + "e⁻", ca:coefE(hi.kx, hi.ox) + " + " + (hi.n > 1 ? hi.n + " " : "") + "e⁻ = " + hi.rd}; }
function notP(c0){ return c0.gas ? "Pt | H_{2} | H⁺" : c0.rd + " | " + c0.ox; }
SFA.sim({
  id: "c6-c08-echelle", ch: "c08", tag: "Classique",
  titre: "L'échelle des potentiels : prévoir la réaction et la f.é.m. d'une pile",
  resume: "Choisis deux couples sur l'échelle des potentiels standards : la pile se construit, le voltmètre affiche la f.é.m. et la réaction prévue (règle du gamma) se déroule sous tes yeux.",
  but: "Touche deux couples sur l'échelle (ou utilise les listes). Le couple du bas fournit l'anode (−), où le réducteur s'oxyde ; celui du haut la cathode (+), où l'oxydant se réduit. Regarde la pile fonctionner : électrons dans le fil, ions dans le pont salin, électrode qui se ronge et dépôt qui grossit. La flèche de l'échelle relie l'oxydant le plus fort au réducteur le plus fort.",
  aRetenir: "f.é.m. (tension à vide) = E°(cathode) − E°(anode) = E°(haut) − E°(bas). Sur l'échelle, l'oxydant du couple le plus haut réagit spontanément avec le réducteur du couple le plus bas (règle du « gamma ») : c'est la réaction de la pile. Les électrons vont de l'anode (−) vers la cathode (+) dans le fil ; dans le pont salin, les anions vont vers l'anode et les cations vers la cathode. L'électrode standard à hydrogène (H⁺/H₂, sur platine) est la référence : 0,00 V.",
  piege: "Ne dis pas « E° plus petit = pile plus faible » : seule la différence compte. Deux couples proches (Zn²⁺/Zn et Fe²⁺/Fe : 0,32 V) donnent une pile de faible f.é.m., même s'ils sont tous deux négatifs. Valeurs de E° arrondies à 0,01 V (25 °C, conditions standards) ; sur l'échelle, les couples sont rangés à intervalles réguliers, l'espacement n'est pas proportionnel à E°. Le lithium réagit avec l'eau : une demi-pile Li⁺/Li n'existe pas en solution aqueuse (modèle).",
  build: function(k, S){
    var D = LABC, c = k.canvas(594, {studio:true});
    c.nightMap = {"#c9d3df":"#c9d3df", "#16243a":"#16243a", "rgba(230,240,255,.8)":"rgba(230,240,255,.8)"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return 10 + 64 + 10 + 500 + 10; });
    function stop(){ demo.stop(); }
    var sa = k.select("Couple A", CPL.map(function(p, i){ return [i, p.s + " (" + fx2(p.E) + " V)"]; }), 3, function(){ stop(); st.t = 0; st.last = 0; });
    var sb = k.select("Couple B", CPL.map(function(p, i){ return [i, p.s + " (" + fx2(p.E) + " V)"]; }), 8, function(){ stop(); st.t = 0; st.last = 1; });
    var demo = D.demo(k, function(){ st.di = 0; st.t = 0; sa.set(DEMO[0][0]); sb.set(DEMO[0][1]); });
    var ro = k.readouts(["f.é.m.", "Anode (−)", "Cathode (+)", "Notation de la pile"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, di:0, last:1, hint:true}, G = {};
    var DEMO = [[3, 8], [1, 8], [3, 7], [7, 9], [4, 9], [6, 8], [2, 10]];
    function parE(v){ return v < 0 ? "(" + fx2(v) + ")" : fx2(v); }
    function fx2(v){ var s = Math.abs(v).toFixed(2).replace(".", ","); return (v < 0 ? "−" : "") + s; }
    function rnd(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    c.pointer(function(type, pt){
      var hit = null; if (G.rows && pt.x > G.sx0 && pt.x < G.sx1){ G.rows.forEach(function(r){ if (Math.abs(r.y - pt.y) < 15) hit = r.i; }); }
      if (type === "move"){ c.cv.style.cursor = hit != null ? "pointer" : "default"; return; }
      if (type === "down" && hit != null){ stop(); st.hint = false; if (hit === +sa.value || hit === +sb.value) return; if (st.last === 0){ sb.set(hit); st.last = 1; } else { sa.set(hit); st.last = 0; } st.t = 0; render(); }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var A = CPL[+sa.value], B = CPL[+sb.value], same = A === B, hi = A.E >= B.E ? A : B, lo = A.E >= B.E ? B : A, fem = hi.E - lo.E, R = same ? null : eqPile(lo, hi);
      var u = (st.t % 9) / 9, uu = D.ease(Math.min(1, u / 0.85));
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = same ? "f.é.m. = 0 V" : "f.é.m. = " + fx2(fem) + " V", small = same ? "même couple : pas de pile" : "E°(" + hi.s + ") − E°(" + lo.s + ") = " + fx2(hi.E) + " − " + parE(lo.E) + " = " + fx2(fem) + " V";
      var ss = 14; while (ss > 11 && D.tw(ctx, small, ss, 700) > W - 44) ss -= 0.5;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 23 : 26, ss:ss, sc:D.INK});
      var top = 10 + ch + 10, pwid = Math.round((W - 30) * 0.58), pc = {x:10, y:top, w:pwid, h:500}, sc0 = {x:20 + pwid, y:top, w:W - 30 - pwid, h:500};
      /* ---- échelle des potentiels : un couple par ligne, rangés par E° croissant ---- */
      D.card(ctx, sc0.x, sc0.y, sc0.w, sc0.h, {fill:"rgba(255,255,255,.92)"});
      var ax = sc0.x + Math.round(sc0.w * (sc0.w < 170 ? 0.39 : 0.4)), RH = Math.min(32, (sc0.h - 120) / 10), y0 = sc0.y + 58, LS = sc0.w < 150 ? 12.5 : sc0.w < 170 ? 13 : 14, VS = sc0.w < 170 ? 11.5 : 13;
      var hs0 = sc0.w < 170 ? 11 : 12, wOx = D.tw(ctx, "oxydants", hs0, 800), wRd = D.tw(ctx, "réducteurs", hs0, 800), xOx = Math.max(sc0.x + 8 + wOx, ax - 10), xRd = Math.min(sc0.x + sc0.w - 8 - wRd, ax + 10);
      D.T(ctx, "oxydants", xOx, sc0.y + 18, {s:hs0, w:800, c:D.RED, a:"right"}); D.T(ctx, "réducteurs", xRd, sc0.y + 18, {s:hs0, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, "E° (V)", sc0.x + sc0.w - 10, sc0.y + 36, {s:11, w:800, c:D.MUT, a:"right"});
      var yLast = y0 + (CPL.length - 1) * RH;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0 - 14, 0, yLast + 14, dk ? [[0, "#7a2a2a"], [0.5, "#2c3849"], [1, "#203a66"]] : [[0, "#f4c7c3"], [0.5, "#e6eaf0"], [1, "#c7d9ef"]]); D.rr(ctx, ax - 4, y0 - 14, 8, yLast - y0 + 28, 4); ctx.fill(); });
      D.arrow(ctx, ax, yLast + 16, ax, y0 - 24, dk ? "#8a97aa" : "#5f6b7a", 1.4, 7);
      var rows = [], fade = demo.on;
      for (i = CPL.length - 1; i >= 0; i--) rows.push({i:i, y:y0 + (CPL.length - 1 - i) * RH});
      G.rows = rows; G.sx0 = sc0.x; G.sx1 = sc0.x + sc0.w;
      /* règle du gamma : flèche droite, en diagonale, de l'oxydant du haut vers le réducteur du bas ; liseré blanc ; dessinée sous les graduations */
      var rh = null, rl = null, SX = sc0.w < 170 ? 17 : 19, GX = sc0.w < 170 ? 10 : 12;   /* symboles à SX px de l'axe : la flèche (± GX px, plus 5 px de liseré ou de pointe) ne les touche pas */
      if (!same){ rh = rows.filter(function(r){ return r.i === CPL.indexOf(hi); })[0]; rl = rows.filter(function(r){ return r.i === CPL.indexOf(lo); })[0];
        var gx0 = ax - GX, gy0 = rh.y + 8, gx1 = ax + GX, gy1 = rl.y - 9, LW = dk ? "#16243a" : "#ffffff";
        D.arrow(ctx, gx0, gy0, gx1, gy1 + 1.5, LW, 7, 14); D.arrow(ctx, gx0, gy0, gx1, gy1, D.GREEN, 3.5, 11); }
      rows.forEach(function(r){ var p = CPL[r.i], sel = !same && (p === hi || p === lo), col = sel ? (p === hi ? D.GREEN : D.RED) : (fade ? D.MUT : D.INK);
        if (sel) D.raw(ctx, function(){ ctx.fillStyle = dk ? D.rgba(D.nhex(col), 0.18) : D.rgba(col, 0.09); D.rr(ctx, sc0.x + 6, r.y - 11, sc0.w - 12, 22, 11); ctx.fill(); });
        D.line(ctx, [[ax - 7, r.y], [ax + 7, r.y]], sel ? col : (dk ? "#8a97aa" : "#6f7a88"), sel ? 2.6 : 1.4);
        D.T(ctx, p.ox, ax - SX, r.y, {s:LS, w:sel ? 800 : 700, c:col, a:"right"});
        D.T(ctx, p.rd, ax + SX, r.y, {s:LS, w:sel ? 800 : 700, c:col, a:"left"});
        D.T(ctx, fx2(p.E), sc0.x + sc0.w - (sc0.w < 170 ? 8 : 10), r.y, {s:VS, w:sel ? 800 : 600, c:sel ? col : D.MUT, a:"right"}); });
      if (!same) D.T(ctx, "réagit avec", ax + SX, rh.y + RH / 2 + 1, {s:11, w:800, c:D.GREEN, a:"left", halo:dk ? null : "rgba(255,255,255,.95)", hw:3});
      if (D.tw(ctx, "espacement non proportionnel", 11, 600) < sc0.w - 12) D.T(ctx, "espacement non proportionnel", sc0.x + sc0.w / 2, sc0.y + sc0.h - 32, {s:11, w:600, c:D.MUT}); else { D.T(ctx, "espacement non", sc0.x + sc0.w / 2, sc0.y + sc0.h - 46, {s:11, w:600, c:D.MUT}); D.T(ctx, "proportionnel", sc0.x + sc0.w / 2, sc0.y + sc0.h - 32, {s:11, w:600, c:D.MUT}); }
      if (st.hint) D.T(ctx, "touche deux couples", sc0.x + sc0.w / 2, sc0.y + sc0.h - 13, {s:11, w:800, c:D.BLUE});
      /* ---- pile ---- */
      D.card(ctx, pc.x, pc.y, pc.w, pc.h, {fill:"rgba(255,255,255,.92)"});
      if (same){ D.T(ctx, "choisis deux couples", pc.x + pc.w / 2, pc.y + 192, {s:14, w:800, c:D.RED}); D.T(ctx, "différents", pc.x + pc.w / 2, pc.y + 212, {s:14, w:800, c:D.RED}); }
      else {
        var cxL = pc.x + pc.w * 0.25, cxR = pc.x + pc.w * 0.75, bw = Math.min(118, pc.w * 0.38), bh = 168, byT = pc.y + 112, wireY = pc.y + 30, eTop = wireY + 10, eBot = byT + bh - 14;
        /* fil et voltmètre */
        var path = [[cxL, eTop], [cxL, wireY], [cxR, wireY], [cxR, eTop]];
        D.line(ctx, path, dk ? "#c9d3df" : "#2b333d", 2.4);
        var vw = Math.min(70, cxR - cxL - 30), vh = 28; D.box(ctx, pc.x + pc.w / 2 - vw / 2, wireY - vh / 2, vw, vh, "#e6eaf0", 8); D.lcd(ctx, pc.x + pc.w / 2 - vw / 2 + 4, wireY - vh / 2 + 4, vw - 8, vh - 8, fx2(fem) + " V", 13);
        /* électrons (≈ 10 px, sans contour) dans le fil, de l'anode vers la cathode */
        for (i = 0; i < 5; i++){ var f = (st.T * 0.16 + i / 5) % 1, ep = D.along(path, f); if (Math.abs(ep[0] - pc.x - pc.w / 2) < vw / 2 + 4 && Math.abs(ep[1] - wireY) < 4) continue;
          D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,210,122,.3)" : "rgba(242,182,31,.28)"; ctx.beginPath(); ctx.arc(ep[0], ep[1], 7.5, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.beginPath(); ctx.arc(ep[0], ep[1], 5, 0, 6.2832); ctx.fill(); }); }
        D.T(ctx, "e⁻ →", (cxL + pc.x + pc.w / 2 - vw / 2) / 2, wireY - 15, {s:13, w:800, c:D.ORANGE});
        /* pont salin : tube en U, ions sur deux voies décalées */
        var brT = byT - 16, bL = cxL + bw * 0.3, bR = cxR - bw * 0.3, brB = byT + bh * 0.55, bp = [[bL, brB], [bL, brT], [bR, brT], [bR, brB]];
        D.line(ctx, bp, dk ? "rgba(220,200,150,.55)" : "rgba(214,190,120,.75)", 14); D.line(ctx, bp, dk ? "rgba(255,240,200,.18)" : "rgba(255,250,235,.9)", 9);
        for (i = 0; i < 4; i++){ var fc = (st.T * 0.07 + i / 4) % 1, pa = D.along(bp, fc), pn = D.along(bp, 1 - ((st.T * 0.07 + i / 4 + 0.12) % 1));
          var oa = [pa[1] === brT ? 0 : 0, pa[1] < brT + 1 ? -3.5 : 0], on2 = [0, pn[1] < brT + 1 ? 3.5 : 0];
          var dxa = Math.abs(pa[0] - bL) < 1 ? 3.5 : Math.abs(pa[0] - bR) < 1 ? -3.5 : 0, dxn = Math.abs(pn[0] - bL) < 1 ? -3.5 : Math.abs(pn[0] - bR) < 1 ? 3.5 : 0;
          D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(pa[0] + dxa, pa[1] + oa[1], 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#b69cff" : "#6236c4"; ctx.beginPath(); ctx.arc(pn[0] + dxn, pn[1] + on2[1], 4.6, 0, 6.2832); ctx.fill(); }); }
        D.T(ctx, "pont salin", pc.x + pc.w / 2, brT - 20, {s:12, w:800, c:D.MUT});
        /* demi-piles : électrode sous la teinte du liquide (dépôt granuleux, zinc piqué), bécher en volume */
        function half(cx, cp, anode){
          var x = cx - bw / 2, sol = cp.sc ? cp.sc.slice() : [205, 226, 244, 0.6];
          if (!anode && cp.sc) sol[3] = cp.sc[3] * (1 - 0.45 * uu);
          var fill = "rgba(" + sol[0] + "," + sol[1] + "," + sol[2] + "," + (dk ? sol[3] * 0.8 : sol[3]) + ")";
          var pw0 = Math.max(14, bw * 0.15), pw = anode && !cp.gas ? pw0 * (1 - 0.25 * uu) : pw0, px = cx - pw / 2;
          var lyE = 0;
          BKV.draw(ctx, D, x, byT, bw, bh, 0.72, fill, {ticks:false, inside:function(ly){ lyE = ly;
            if (cp.gas) for (var j = 0; j < 8; j++){ var v = (st.T * 0.5 + j / 8) % 1, yb = anode ? eBot + 5 - v * (eBot + 5 - ly - 4) : eBot - v * (eBot - ly - 4), xb = cx + (j % 2 ? 1 : -1) * (pw / 2 + 4 + (j % 3) * 2.2) * (anode ? Math.min(1, v * 6) : 1);
              ctx.save(); ctx.globalAlpha = 1 - v * (anode ? 0.8 : 0.6); ctx.strokeStyle = dk ? "rgba(230,240,255,.8)" : "rgba(50,70,100,.55)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb, yb, 2.2 + (j % 3) * 0.8, 0, 6.2832); ctx.stroke(); ctx.restore(); }
          }});
          /* électrode, dessinée devant le liquide puis voilée d'une teinte légère (≤ 22 %) : le métal garde sa couleur */
          var dep = !anode && !cp.gas ? Math.min(pw0 * 0.075, 0.4 + pw0 * 0.075 * uu) * Math.min(1, uu * 3) : 0;
          D.raw(ctx, function(){
            ctx.fillStyle = D.lin(ctx, px, 0, px + pw, 0, [[0, D.shade(cp.mc, -0.2)], [0.45, D.shade(cp.mc, 0.35)], [1, D.shade(cp.mc, -0.3)]]); D.rr(ctx, px, eTop, pw, eBot - eTop, 2); ctx.fill();
            if (anode && !cp.gas){ var npit = Math.round(30 * uu); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(40,48,60,.42)"; for (var j = 0; j < npit; j++){ var yy = lyE + 6 + rnd(j, 3) * (eBot - lyE - 10), xx = px + 2 + rnd(j, 4) * (pw - 4); ctx.beginPath(); ctx.ellipse(xx, yy, 1.2 + rnd(j, 5) * 0.9, 0.9 + rnd(j, 6) * 0.7, 0, 0, 6.2832); ctx.fill(); } }
            if (dep > 0.05){ /* dépôt du métal de la cathode : même teinte, grain fin, épaisseur ≤ 7,5 % de chaque côté */
              ctx.fillStyle = D.lin(ctx, px - dep, 0, px + pw + dep, 0, [[0, D.shade(cp.mc, -0.12)], [0.5, D.shade(cp.mc, 0.22)], [1, D.shade(cp.mc, -0.18)]]); D.rr(ctx, px - dep, lyE + 3, pw + 2 * dep, eBot - lyE - 3 + dep, 2); ctx.fill();
              var ng = Math.round(160 * Math.min(1, uu * 1.5)); for (var j2 = 0; j2 < ng; j2++){ ctx.fillStyle = D.shade(cp.mc, rnd(j2, 10) * 0.4 - 0.18); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(px - dep + rnd(j2, 9) * (pw + 2 * dep), lyE + 4 + rnd(j2, 7) * (eBot - lyE - 5), 0.45 + rnd(j2, 11) * 0.6, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; }
            ctx.strokeStyle = dk ? "rgba(0,0,0,.4)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, px - dep, eTop, pw + 2 * dep, eBot - eTop + dep, 2); ctx.stroke();
            ctx.fillStyle = "rgba(" + sol[0] + "," + sol[1] + "," + sol[2] + "," + Math.min(0.22, sol[3] * 0.5) + ")"; ctx.fillRect(px - dep - 1, lyE, pw + 2 * dep + 2, eBot - lyE + dep + 1);
            ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(px - dep - 1, lyE - 0.5, pw + 2 * dep + 2, 1.4); });
          /* anode à hydrogène : H₂ arrive par un tube de verre coudé, au pied de l'électrode ; les bulles montent */
          if (cp.gas && anode) D.raw(ctx, function(){ var tx = cx - pw / 2 - 8, ty0 = eTop + 26, ty1 = eBot + 7;
            [[5.5, dk ? "rgba(150,175,210,.75)" : "rgba(91,110,134,.75)"], [3, dk ? "#22324a" : "#f4f8fc"]].forEach(function(q){ ctx.strokeStyle = q[1]; ctx.lineWidth = q[0]; ctx.lineCap = "butt"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(tx, ty0); ctx.lineTo(tx, ty1 - 5); ctx.quadraticCurveTo(tx, ty1, tx + 5, ty1); ctx.lineTo(cx, ty1); ctx.stroke(); }); });
          if (cp.gas) D.T(ctx, "H_{2}(g)", anode ? cx - pw / 2 - 4 : cx + pw / 2 + 4, eTop + (anode ? 17 : 34), {s:11, w:800, c:D.MUT, a:anode ? "right" : "left", halo:dk ? null : "rgba(255,255,255,.95)", hw:3});
          var role = anode ? "anode (−)" : "cathode (+)", rc = anode ? D.RED : D.GREEN, yb0 = byT + bh + 22;
          D.T(ctx, role, cx, yb0, {s:14, w:800, c:rc});
          D.T(ctx, "solution de " + cp.ox, cx, yb0 + 19, {s:pc.w < 240 ? 11 : 12, w:700, c:D.MUT});
          var eqh = anode ? R.an : R.ca, efs = 13; while (efs > 11 && D.tw(ctx, eqh, efs, 800) > pc.w / 2 - 10) efs -= 0.5;
          D.T(ctx, eqh, cx, yb0 + 40, {s:efs, w:800, c:rc});
          D.T(ctx, anode ? "oxydation" : "réduction", cx, yb0 + 58, {s:11, w:700, c:D.MUT});
        }
        half(cxL, lo, true); half(cxR, hi, false);
        /* bilan */
        var ry = byT + bh + 100; D.line(ctx, [[pc.x + 14, ry - 12], [pc.x + pc.w - 14, ry - 12]], dk ? "rgba(150,180,230,.2)" : "rgba(19,35,58,.12)", 1);
        D.T(ctx, "réaction de la pile", pc.x + pc.w / 2, ry + 2, {s:12, w:800, c:D.MUT});
        var rfs = 14; while (rfs > 11 && D.tw(ctx, R.txt, rfs, 800) > pc.w - 20) rfs -= 0.5;
        D.T(ctx, R.txt, pc.x + pc.w / 2, ry + 24, {s:rfs, w:800, c:D.INK});
        var lgy = ry + 54; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(pc.x + 22, lgy, 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#b69cff" : "#6236c4"; ctx.beginPath(); ctx.arc(pc.x + 22, lgy + 18, 4.6, 0, 6.2832); ctx.fill(); });
        D.T(ctx, "cations du pont → cathode", pc.x + 32, lgy, {s:11, w:700, c:D.MUT, a:"left"}); D.T(ctx, "anions du pont → anode", pc.x + 32, lgy + 18, {s:11, w:700, c:D.MUT, a:"left"});
        if (lo.rd === "Li") D.tag(ctx, "Li réagit avec l'eau : modèle", pc.x + pc.w / 2, pc.y + pc.h - 14, {s:11, c:D.ORANGE});
      }
      /* ---- lectures ---- */
      if (same){ ro.set(0, "0 V"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); nt.set("Même couple : pas de pile.", "warn"); return; }
      ro.set(0, fx2(fem) + " V"); ro.set(1, (lo.gas ? "Pt, H₂" : lo.rd) + " (oxydé)"); ro.set(2, (hi.gas ? "Pt, H⁺ → H₂" : hi.rd) + " (" + hi.ox + " réduit)");
      ro.set(3, "(−) " + notP(lo).replace("H_{2}", "H₂") + " ‖ " + notP(hi).split(" | ").reverse().join(" | ").replace("H_{2}", "H₂") + " (+)");
      nt.set("f.é.m. = E°(" + hi.s + ") − E°(" + lo.s + ") = " + fx2(hi.E) + " − " + parE(lo.E) + " = " + fx2(fem) + " V. Réaction spontanée (règle du gamma) : " + R.txt.replace(/_\{(\d+)\}/g, function(m, d){ return d.split("").map(function(z){ return "₀₁₂₃₄₅₆₇₈₉"[+z]; }).join(""); }) + " (" + R.L + " électron" + (R.L > 1 ? "s" : "") + " échangé" + (R.L > 1 ? "s" : "") + ").", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.t += dt;
      if (demo.on && st.t >= 9){ st.t = 0; st.di = (st.di + 1) % DEMO.length; sa.set(DEMO[st.di][0]); sb.set(DEMO[st.di][1]); }
      render();
    });
    lp.play();
  }
});

var CNC = 0.0592 / 2;   /* RT ln10 / nF à 25 °C pour n = 2, en V (valeur arrondie) */
SFA.sim({
  id: "c6-c08-nernst", ch: "c08", tag: "Graphes",
  titre: "Une pile s'use : la tension dépend des concentrations",
  resume: "Fais débiter la pile : les concentrations changent et la tension baisse. Pile de concentration ou pile Daniell.",
  but: "Choisis le type de pile et les concentrations, puis fais avancer la décharge. Observe la tension : elle tombe à 0 pour la pile de concentration.",
  aRetenir: "Quand la pile débite, les concentrations évoluent et la tension diminue. Pour une pile de concentration (même métal des deux côtés), E = 0,030·log(c<sub>élevée</sub>/c<sub>faible</sub>) pour Cu²⁺ (0,0592/2 à 25 °C) : la pile s'arrête quand les concentrations s'égalisent. Pour la pile Daniell : E = 1,10 − 0,030·log([Zn²⁺]/[Cu²⁺]) : E reste proche de 1,0 V jusqu'à l'épuisement de Cu²⁺.",
  piege: "Pour une pile Daniell, la f.é.m. standard (1,10 V) n'est valable que pour des concentrations de 1 mol/L. La pile est « à plat » quand E = 0 (équilibre), c'est-à-dire pour Q = K ≈ 10³⁷, quasi jamais atteint avant épuisement de Cu²⁺. Équation de Nernst (hors programme strict), coefficient 0,0592 V à 25 °C arrondi.",
  build: function(k, S){
    var c = k.canvas(330), P = S.draw.palette;
    var md = k.seg("Pile", [["c", "De concentration (Cu | Cu²⁺)"], ["d", "Daniell (Zn | Cu)"]], "c");
    var pa = k.slider("Compartiment 1 : pc (c = 10^−pc)", 0, 3, 0.1, 0, "");
    var pb = k.slider("Compartiment 2 : pc (c = 10^−pc)", 0, 3, 0.1, 2, "");
    var av = k.slider("Avancement de la décharge", 0, 100, 1, 0, "%");
    var ro = k.readouts(["Concentrations", "Tension E", "Q"]);
    var nt = k.note("", "ok");
    function Eof(mode, c1, c2, f){
      if (mode === "c"){ var hiC = Math.max(c1, c2), loC = Math.min(c1, c2), xi = (hiC - loC) / 2 * f; return {E: CNC * Math.log10((hiC - xi) / (loC + xi)), a: hiC - xi, b: loC + xi}; }
      /* Daniell : c1 = [Zn²⁺], c2 = [Cu²⁺] ; f (0..1) part de Cu²⁺ consommée */
      var xz = c2 * f, zn = c1 + xz, cu = c2 - xz; return {E: 1.10 - CNC * Math.log10(zn / cu), a: zn, b: cu};
    }
    k.draw(function(){
      c.clear();
      var mode = md.value, c1 = Math.pow(10, -pa.value), c2 = Math.pow(10, -pb.value);
      var fmap = function(s){ return mode === "c" ? s / 100 : 1 - Math.pow(10, -s / 25); };
      var ax = S.draw.axes(c, {x0: 0, x1: 100, y0: mode === "c" ? 0 : 0.8, y1: mode === "c" ? Math.max(0.1, CNC * Math.abs(Math.log10(c1 / c2)) * 1.15 + 0.01) : 1.2, stepX: 20, xl: "avancement / %", yl: "E (V)"});
      S.draw.fn(c, ax, function(s){ if (mode === "c" && c1 === c2) return 0; var r = Eof(mode, c1, c2, fmap(s)); return r.E; }, P.green, 3);
      var r = Eof(mode, c1, c2, fmap(av.value));
      S.draw.dot(c, ax.X(av.value), ax.Y(r.E), 6, P.red);
      if (mode === "c"){
        ro.set(0, S.sci(r.a, 2) + " et " + S.sci(r.b, 2) + " mol/L"); ro.set(1, S.fmt(r.E, 3) + " V"); ro.set(2, S.fmt(r.a / r.b, 2));
        nt.set(c1 === c2 ? "Concentrations égales au départ : tension nulle, la pile ne débite pas." : av.value === 100 ? "Concentrations égalisées : E = 0, la pile est usée." : "Le compartiment concentré perd du cuivre en solution (cathode), le dilué en gagne : la tension baisse.", "ok");
      } else {
        ro.set(0, "[Zn²⁺] = " + S.sci(r.a, 2) + " · [Cu²⁺] = " + S.sci(r.b, 2)); ro.set(1, S.fmt(r.E, 3) + " V"); ro.set(2, S.sci(r.a / r.b, 2));
        nt.set("Compartiment 1 = Zn²⁺, compartiment 2 = Cu²⁺. Part de Cu²⁺ consommée : " + S.fmt(fmap(av.value) * 100, 3) + " %. E reste proche de 1,0 V ; elle ne chute que quand Cu²⁺ est presque épuisé.", "ok");
      }
    });
  }
});

var LED = [["1.8", "Rouge (≈ 1,8 V)"], ["2.1", "Verte (≈ 2,1 V)"], ["3.0", "Bleue (≈ 3,0 V)"]];
/* refonte 21/11/2026 : aides de dessin (sphère ombrée, nuances) */
function shadeF(hex,f){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex); if(!m) return hex; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); x=f<0?x*(1+f):x+(255-x)*f; return Math.max(0,Math.min(255,Math.round(x))); }); return "rgb("+v.join(",")+")"; }
function ballF(g,x,y,r,hex,al){ if(!(r>0)||!isFinite(x)||!isFinite(y)) return; g.save(); if(al!=null) g.globalAlpha=al; var gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r*1.05); gr.addColorStop(0,shadeF(hex,.75)); gr.addColorStop(.45,hex); gr.addColorStop(1,shadeF(hex,-.45)); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill(); g.restore(); }
SFA.sim({
  id: "c6-c08-citron", ch: "c08", tag: "Dans la vraie vie",
  titre: "La pile au citron : combien de citrons pour allumer une LED ?",
  resume: "De vrais citrons, des électrodes de zinc et de cuivre, des pinces crocodiles et une LED : compare série et parallèle.",
  but: "Règle le nombre de citrons, le montage (série ou parallèle), la taille des électrodes et la couleur de la LED. Touche les citrons pour en ajouter un. L'ampèremètre affiche l'intensité ; le graphe montre l'intensité en fonction du nombre de citrons.",
  aRetenir: "En série, les f.é.m. s'additionnent (n × E), mais les résistances internes aussi. En parallèle, la tension reste celle d'un seul citron, mais l'intensité fournie augmente. Une LED ne s'allume que si la tension dépasse son seuil (rouge ≈ 1,8 V) ET si l'intensité est suffisante (quelques dixièmes de mA au moins).",
  piege: "Beaucoup de tension ne suffit pas : un citron produit une très faible intensité (forte résistance interne). Modèle simplifié, valeurs typiques d'ordre de grandeur : f.é.m. d'un citron Zn–Cu ≈ 0,9 V (inférieure aux 1,10 V standards), résistance interne ≈ 1,5 kΩ (petites électrodes) ou 300 Ω (grandes). Le citron n'est que l'électrolyte : l'énergie vient de l'oxydation du zinc.",
  build: function(k, S){
    var c = k.canvas(0, {ratio:0.62}), gc = k.canvas(210), P = S.draw.palette, H = window.C6, tt = 0, zone = null;
    Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 460 ? 1.0 : 0.62; }, configurable:true}); c.resize();
    var n = k.slider("Nombre de citrons", 1, 8, 1, 3, "");
    var mon = k.seg("Montage", [["s", "En série"], ["p", "En parallèle"]], "s");
    var el = k.seg("Électrodes", [["0.9", "Zn–Cu"], ["0.5", "Fe–Cu"]], "0.9");
    var tl = k.seg("Taille", [["1500", "Petites"], ["300", "Grandes"]], "1500");
    var le = k.select("LED", LED, "1.8");
    k.button("▶ Ajouter un citron", function(){ n.set(n.value >= 8 ? 1 : n.value+1); }, true);
    var ro = k.readouts(["f.é.m. du montage", "Résistance interne", "Intensité", "LED"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    c.pointer(function(type, p){ if (type === "down" && zone && p.y > zone.y0 && p.y < zone.y1 && p.x < zone.x1){ n.set(n.value >= 8 ? 1 : n.value+1); k.redraw(); } });
    function I(nn, m){ var E = parseFloat(el.value), r = parseFloat(tl.value), Vf = parseFloat(le.value), Rd = 20;
      var Et = m === "s" ? nn*E : E, rt = m === "s" ? nn*r : r/nn; return Et > Vf ? (Et-Vf)/(rt+Rd)*1000 : 0; }
    var LEDC = {"1.8": [255, 70, 50], "2.1": [60, 220, 90], "3.0": [70, 130, 255]};
    /* fil souple (courbe de Bézier) ; renvoie une fonction point(u) pour animer les électrons */
    function cable(x1, y1, x2, y2, lift, col){ var ctx = c.ctx, c1 = [x1, y1-lift], c2 = [x2, y2-lift];
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, y1+2); ctx.bezierCurveTo(c1[0], c1[1]+2, c2[0], c2[1]+2, x2, y2+2); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], x2, y2); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      return function(u){ var a = (1-u)*(1-u)*(1-u), b = 3*(1-u)*(1-u)*u, d = 3*(1-u)*u*u, e = u*u*u; return [a*x1+b*c1[0]+d*c2[0]+e*x2, a*y1+b*c1[1]+d*c2[1]+e*y2]; }; }
    /* pince crocodile sur le haut d'une électrode */
    function clip(x, y, col){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = col; S.draw.rrect(c, x-5, y-9, 10, 12, 3); ctx.fill(); ctx.fillStyle = "#c9ced6"; ctx.beginPath(); ctx.moveTo(x-5, y+2); for (var i = 0; i <= 4; i++) ctx.lineTo(x-5+i*2.5, y+(i%2 ? 6 : 3)); ctx.lineTo(x+5, y+2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function lemon(x, y, w, h, seed){
      var ctx = c.ctx, nb = w*0.08;
      ctx.save(); ctx.fillStyle = "rgba(60,40,10,.25)"; ctx.beginPath(); ctx.ellipse(x+3, y+h*0.48, w*0.5, h*0.12, 0, 0, 6.2832); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x-w/2-nb, y); ctx.bezierCurveTo(x-w/2, y-h*0.2, x-w*0.36, y-h/2, x, y-h/2); ctx.bezierCurveTo(x+w*0.36, y-h/2, x+w/2, y-h*0.2, x+w/2+nb, y); ctx.bezierCurveTo(x+w/2, y+h*0.2, x+w*0.36, y+h/2, x, y+h/2); ctx.bezierCurveTo(x-w*0.36, y+h/2, x-w/2, y+h*0.2, x-w/2-nb, y); ctx.closePath();
      var g = ctx.createRadialGradient(x-w*0.18, y-h*0.22, 2, x, y, w*0.62); g.addColorStop(0, "#fff7a8"); g.addColorStop(0.45, "#f6d928"); g.addColorStop(1, "#c79a06"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(150,110,0,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.clip(); ctx.fillStyle = "rgba(170,125,0,.35)"; for (var i = 0; i < 22; i++){ ctx.beginPath(); ctx.arc(x+(H.rnd(i+seed, 1)-0.5)*w, y+(H.rnd(i+seed, 2)-0.5)*h, 0.9, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.ellipse(x-w*0.16, y-h*0.24, w*0.16, h*0.08, -0.3, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = "#6f8f2a"; ctx.beginPath(); ctx.ellipse(x+w/2+nb*0.6, y, 2.4, 3.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    k.draw(function(){
      var W = c.W, Hc = c.H, ctx = c.ctx, ph1 = W < 460, N = n.value, E = parseFloat(el.value), r = parseFloat(tl.value), Vf = parseFloat(le.value), i, ser = mon.value === "s", big = tl.value === "300";
      var Et = ser ? N*E : E, rt = ser ? N*r : r/N, Iv = I(N, mon.value), on = Iv > 0.15, lc = LEDC[le.value], glow = Math.min(1, Iv/2);
      c.clear();
      /* décor : mur + table en bois */
      var benchY = Hc*0.78, gw = ctx.createLinearGradient(0, 0, 0, benchY); gw.addColorStop(0, on ? "#eceff3" : "#f2f4f7"); gw.addColorStop(1, "#dde3ea"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, benchY);
      var gb = ctx.createLinearGradient(0, benchY, 0, Hc); gb.addColorStop(0, "#c49a6c"); gb.addColorStop(1, "#9c7448"); ctx.fillStyle = gb; ctx.fillRect(0, benchY, W, Hc-benchY);
      ctx.save(); ctx.strokeStyle = "rgba(90,55,20,.18)"; ctx.lineWidth = 1.2; for (i = 0; i < 4; i++){ ctx.beginPath(); var yy = benchY+8+i*(Hc-benchY)/4; ctx.moveTo(0, yy); ctx.bezierCurveTo(W*0.3, yy+4, W*0.7, yy-4, W, yy+2); ctx.stroke(); } ctx.restore();
      /* zone de droite : LED et ampèremètre */
      var xR = W*(ph1 ? 0.74 : 0.78), ledX = xR+(W-xR)/2-4, ledY = Hc*0.3, mmX = ledX, mmY = benchY-Hc*0.1;
      /* citrons */
      var x0 = 16, x1 = xR-18, lw = Math.min(ph1 ? 64 : 92, (x1-x0)/N*0.86), lh = lw*0.66, ly = benchY-lh*0.42, step = (x1-x0)/N;
      zone = {y0:ly-lh*1.6, y1:benchY+6, x1:x1};
      var xs = []; for (i = 0; i < N; i++) xs.push(x0+step*(i+0.5));
      var elH = lh*0.95, zw = big ? 7 : 4.5, cuw = big ? 10 : 6, zcol = el.value === "0.9" ? "#9aa5b1" : "#6f6258";
      var zx = function(j){ return xs[j]-lw*0.24; }, cx2 = function(j){ return xs[j]+lw*0.24; }, topY = ly-lh*0.5-elH*0.55;
      for (i = 0; i < N; i++){
        /* électrodes derrière puis citron devant */
        var gz = ctx.createLinearGradient(zx(i)-zw/2, 0, zx(i)+zw/2, 0); gz.addColorStop(0, shadeF(zcol, -0.3)); gz.addColorStop(0.5, shadeF(zcol, 0.5)); gz.addColorStop(1, shadeF(zcol, -0.3));
        ctx.fillStyle = gz; ctx.fillRect(zx(i)-zw/2, topY, zw, elH);
        var gcu = ctx.createLinearGradient(cx2(i)-cuw/2, 0, cx2(i)+cuw/2, 0); gcu.addColorStop(0, "#9c4f25"); gcu.addColorStop(0.5, "#f0a070"); gcu.addColorStop(1, "#9c4f25");
        ctx.fillStyle = gcu; ctx.fillRect(cx2(i)-cuw/2, topY, cuw, elH);
        lemon(xs[i], ly, lw, lh, i*7);
        S.draw.text(c, "−", zx(i), topY-18, {size:12, color:"#2c3a4e"}); S.draw.text(c, "+", cx2(i), topY-18, {size:12, color:"#c0321d"});
      }
      /* câbles */
      var pathE = [];   /* trajet des électrons : de la borne − du montage vers la borne + à travers le circuit extérieur */
      var ledA = [ledX+5, ledY+34], ledK = [ledX-5, ledY+34], mmIn = [mmX-14, mmY-24], mmOut = [mmX+14, mmY-24];
      if (ser){
        for (i = 0; i < N-1; i++){ cable(cx2(i), topY, zx(i+1), topY, lh*0.55, "#3c4656"); }
        pathE.push(cable(zx(0), topY, mmIn[0], mmIn[1], lh*1.4, "#1f2733"));
        cable(mmOut[0], mmOut[1], ledK[0], ledK[1], -10, "#1f2733");
        cable(cx2(N-1), topY, ledA[0], ledA[1], lh*1.1, "#c0321d");
      } else {
        var busC = topY-lh*0.55, busZ = topY-lh*0.3;
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(cx2(0), busC); ctx.lineTo(xR-10, busC); ctx.stroke(); ctx.strokeStyle = "#1f2733"; ctx.beginPath(); ctx.moveTo(zx(0), busZ); ctx.lineTo(xR-26, busZ); ctx.stroke();
        for (i = 0; i < N; i++){ ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx2(i), topY); ctx.lineTo(cx2(i), busC); ctx.stroke(); ctx.strokeStyle = "#1f2733"; ctx.beginPath(); ctx.moveTo(zx(i), topY); ctx.lineTo(zx(i), busZ); ctx.stroke(); }
        ctx.restore();
        pathE.push(cable(xR-26, busZ, mmIn[0], mmIn[1], -20, "#1f2733"));
        cable(mmOut[0], mmOut[1], ledK[0], ledK[1], -10, "#1f2733");
        cable(xR-10, busC, ledA[0], ledA[1], 30, "#c0321d");
      }
      for (i = 0; i < N; i++){ clip(zx(i), topY, "#2b2f36"); clip(cx2(i), topY, "#c0321d"); }
      /* ampèremètre */
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#f2c230"; S.draw.rrect(c, mmX-34, mmY-30, 68, 58, 9); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#2b2f36"; S.draw.rrect(c, mmX-29, mmY-25, 58, 48, 6); ctx.fill();
      S.draw.display(c, S.fmt(Iv, 2), mmX, mmY-6, {w:52, h:28, size:13, screen:"#cfe3d2"});
      S.draw.text(c, "mA", mmX, mmY+15, {size:10, color:"#f2c230", weight:800});
      ballF(ctx, mmIn[0], mmIn[1], 4, "#1f2733"); ballF(ctx, mmOut[0], mmOut[1], 4, "#c0321d");
      /* LED : pattes, dôme coloré, halo */
      ctx.save(); ctx.strokeStyle = "#9aa5b1"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ledX-5, ledY+6); ctx.lineTo(ledK[0], ledK[1]); ctx.moveTo(ledX+5, ledY+6); ctx.lineTo(ledA[0], ledA[1]+6); ctx.stroke(); ctx.restore();
      var lhex = "#"+lc.map(function(v){ return (v < 16 ? "0" : "")+v.toString(16); }).join("");
      if (on){ S.draw.glow(c, ledX, ledY-8, 30+60*glow, lhex, 0.35+0.55*glow); ctx.save(); ctx.strokeStyle = "rgba("+lc.join(",")+","+(0.25+0.4*glow).toFixed(2)+")"; ctx.lineWidth = 2; for (i = 0; i < 8; i++){ var an = -Math.PI/2+(i-3.5)*0.4, r1 = 22, r2 = 30+24*glow; ctx.beginPath(); ctx.moveTo(ledX+Math.cos(an)*r1, ledY-8+Math.sin(an)*r1); ctx.lineTo(ledX+Math.cos(an)*r2, ledY-8+Math.sin(an)*r2); ctx.stroke(); } ctx.restore(); }
      ctx.save(); var ld = ctx.createLinearGradient(ledX-10, 0, ledX+10, 0), base = on ? lc.map(function(v){ return Math.round(v+(255-v)*glow*0.5); }) : lc.map(function(v){ return Math.round(v*0.55+90); });
      ld.addColorStop(0, "rgba("+base.join(",")+",.85)"); ld.addColorStop(0.4, "rgba(255,255,255,.9)"); ld.addColorStop(1, "rgba("+base.join(",")+",.95)");
      ctx.fillStyle = ld; ctx.beginPath(); ctx.moveTo(ledX-10, ledY+4); ctx.lineTo(ledX-10, ledY-12); ctx.arc(ledX, ledY-12, 10, Math.PI, 0); ctx.lineTo(ledX+10, ledY+4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "rgba("+base.join(",")+",1)"; S.draw.rrect(c, ledX-12, ledY+2, 24, 5, 2); ctx.fill(); ctx.restore();
      S.draw.text(c, "LED", ledX, ledY-38-(on ? 24*glow : 0), {size:11, color:P.grey, weight:800});
      S.draw.text(c, "+", ledA[0]+8, ledA[1]-4, {size:11, color:"#c0321d"}); S.draw.text(c, "−", ledK[0]-8, ledK[1]-4, {size:11, color:"#2c3a4e"});
      /* électrons dans le fil qui sort de la borne − */
      if (on && pathE.length){ var f = pathE[0]; for (i = 0; i < 7; i++){ var u = (tt*0.35*Math.min(1.6, 0.4+Iv)+i/7)%1, pp = f(u); S.draw.dot(c, pp[0], pp[1], 3, "#f4c542"); } S.draw.text(c, "e⁻", f(0.5)[0], f(0.5)[1]-12, {size:12, color:P.amber}); }
      /* bandeau */
      S.draw.label(c, N+" citron"+(N > 1 ? "s" : "")+" "+(ser ? "en série" : "en parallèle")+" · "+S.fmt(Et, 2)+" V", 12, 16, {size:ph1 ? 11 : 12.5, color:P.ink, align:"left"});
      S.draw.label(c, on ? "LED allumée" : Et <= Vf ? "tension trop faible" : "courant trop faible", W-10, 16, {size:ph1 ? 11 : 12, color:on ? P.green : P.red, align:"right"});
      S.draw.text(c, "touche les citrons pour en ajouter un", (x0+x1)/2, Hc-12, {size:11, color:"#5a3a18", weight:600});
      /* graphe I(n) */
      gc.clear(); var ax = S.draw.axes(gc, {x0:0.5, x1:8.5, y0:0, y1:3, stepX:1, stepY:0.5, xl:"nombre de citrons", yl:"I (mA)"});
      S.draw.fn(gc, ax, function(x){ return I(Math.max(1, Math.round(x)), "s"); }, P.acc, 2.4);
      S.draw.fn(gc, ax, function(x){ return I(Math.max(1, Math.round(x)), "p"); }, P.amber, 2.4, [6, 4]);
      S.draw.legend(gc, [[P.acc, "série"], [P.amber, "parallèle", true]], ax.R-6, ax.T+4, {align:"right"});
      S.draw.line(gc, ax.L, ax.Y(0.3), ax.R, ax.Y(0.3), P.light, 1.3, [4, 3]); S.draw.text(gc, "seuil visible ≈ 0,3 mA", ax.L+6, ax.Y(0.3)-8, {size:12, color:P.grey, align:"left"});
      S.draw.dot(gc, ax.X(N), ax.Y(Math.min(3, Iv)), 6, P.red);
      ro.set(0, S.fmt(Et, 2)+" V"); ro.set(1, S.fmt(rt, 0)+" Ω"); ro.set(2, S.fmt(Iv, 2)+" mA"); ro.set(3, Et <= Vf ? "éteinte (tension < seuil)" : Iv < 0.3 ? "à peine visible" : Iv < 1.5 ? "faible" : "bien allumée");
      nt.set(Et <= Vf ? "La tension totale ("+S.fmt(Et, 2)+" V) est inférieure au seuil de la LED ("+S.fmt(Vf, 1)+" V) : aucun courant." : "Intensité : I = ("+S.fmt(Et, 2)+" − "+S.fmt(Vf, 1)+") / ("+S.fmt(rt, 0)+" + 20) = "+S.fmt(Iv, 2)+" mA.", "ok");
    });
  }
});
})();
