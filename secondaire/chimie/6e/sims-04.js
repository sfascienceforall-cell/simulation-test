/* Chapitre 4 · Acides et bases : couples, Ka et pH */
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
var KW = 1e-14;
function bis(f, lo, hi){ /* racine de f (croissante en h) par dichotomie en échelle log, h dans [1e-15, 20] */
  var a = Math.log(lo), b = Math.log(hi), m, i;
  for (i = 0; i < 80; i++){ m = (a + b) / 2; if (f(Math.exp(m)) > 0) b = m; else a = m; }
  return Math.exp((a + b) / 2);
}
/* acide HA (pKa) de concentration c : h = [HA-] ... électroneutralité h = Kw/h + c·Ka/(Ka+h) */
function phAcide(pKa, c){ var Ka = Math.pow(10, -pKa); return -Math.log10(bis(function(h){ return h - KW / h - c * Ka / (Ka + h); }, 1e-15, 20)); }
/* base B de couple BH+/B (pKa) de concentration c : h + c·h/(Ka+h) = Kw/h */
function phBase(pKa, c){ var Ka = Math.pow(10, -pKa); return -Math.log10(bis(function(h){ return h + c * h / (Ka + h) - KW / h; }, 1e-15, 20)); }
var ACI = [
  {nom: "HCl (acide fort)", pKa: -7, f: "HCl", b: "Cl⁻"},
  {nom: "HNO₃ (acide fort)", pKa: -1.4, f: "HNO₃", b: "NO₃⁻"},
  {nom: "Acide méthanoïque, pKa 3,75", pKa: 3.75, f: "HCOOH", b: "HCOO⁻"},
  {nom: "Acide fluorhydrique, pKa 3,17", pKa: 3.17, f: "HF", b: "F⁻"},
  {nom: "Acide éthanoïque, pKa 4,76", pKa: 4.76, f: "CH₃COOH", b: "CH₃COO⁻"},
  {nom: "Ion ammonium, pKa 9,25", pKa: 9.25, f: "NH₄⁺", b: "NH₃"},
  {nom: "Acide cyanhydrique, pKa 9,21", pKa: 9.21, f: "HCN", b: "CN⁻"}
];
function pct(a){ var v = a * 100; return v < 0.01 && v > 0 ? S_sci(v) + " %" : null; }
function S_sci(v){ return window.SFA.sci(v, 1); }
SFA.sim({
  id: "c6-c04-dissociation", ch: "c04", tag: "Classique",
  titre: "Dans le bécher : acide fort ou acide faible ?",
  resume: "Même concentration, deux acides : combien de molécules ont cédé leur proton ? Lis le pH et le taux d'avancement final τ.",
  but: "Choisis un acide et dilue-le (curseur de pc = −log c ou bouton ×10). Regarde la part de molécules dissociées (ions rouge et bleu qui apparaissent et disparaissent) et compare le pH à celui d'un acide fort.",
  aRetenir: "Un acide fort est totalement dissocié (HA + H₂O → A⁻ + H₃O⁺). Un acide faible l'est partiellement : HA + H₂O ⇌ A⁻ + H₃O⁺, avec un taux d'avancement final τ = x<sub>f</sub>/x<sub>max</sub> = [A⁻]/c qui augmente quand on dilue. La force d'un acide (pKa) n'a rien à voir avec sa concentration.",
  piege: "Fort ou faible ne veut pas dire concentré ou dilué. Un acide faible concentré peut être très dangereux, un acide fort très dilué est inoffensif. Et pour un acide faible, pH ≠ −log c.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, H = window.C6, N = 110, tt = 0;
    var ac = k.select("Acide", ACI.map(function(a, j){ return [j, a.nom]; }), 4);
    var pc = k.slider("pc (c = 10^−pc mol/L)", 0, 4, 0.1, 1, "");
    k.button("Diluer ×10", function(){ pc.set(Math.min(4, pc.value + 1)); }, true); k.button("Concentrer ×10", function(){ pc.set(Math.max(0, pc.value - 1)); });
    var ro = k.readouts(["Concentration c", "pH", "Taux d'avancement final τ", "pH d'un acide fort"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var a = ACI[ac.value], cc = Math.pow(10, -pc.value), ph = phAcide(a.pKa, cc), h = Math.pow(10, -ph), Ka = Math.pow(10, -a.pKa), ctx = c.ctx, i;
      var alpha = Math.min(1, Ka / (Ka + h)), phF = Math.max(0, -Math.log10(cc));
      var bx = 12, by = 46, bw = c.W - 24, bh = 196, nd = 0;
      ctx.save(); S.draw.rrect(c, bx, by, bw, bh, 12); var g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, "#e7f1fb"); g.addColorStop(1, "#cfe2f5"); ctx.fillStyle = g; ctx.fill(); ctx.clip();
      for (i = 0; i < N; i++){
        var p = H.wander(i, tt, 0.8), x = bx + 14 + p[0] * (bw - 28), y = by + 14 + p[1] * (bh - 28);
        var diss = ((tt * 0.33 + H.rnd(i, 9)) % 1) < alpha;
        if (!diss){
          ctx.fillStyle = "#8793a3"; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); ctx.fillStyle = "#f4f6fa"; ctx.beginPath(); ctx.arc(x + 7, y - 6, 4, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.25)"; ctx.lineWidth = 1; ctx.stroke();
        } else {
          nd++; var q = H.wander(300 + i, tt, 1.1), x2 = bx + 14 + q[0] * (bw - 28), y2 = by + 14 + q[1] * (bh - 28);
          ctx.fillStyle = P.red; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); S.draw.line(c, x - 4, y, x + 4, y, "#fff", 2);
          ctx.fillStyle = P.blue; ctx.beginPath(); ctx.arc(x2, y2, 6.5, 0, 7); ctx.fill(); S.draw.line(c, x2 - 3.5, y2, x2 + 3.5, y2, "#fff", 2); S.draw.line(c, x2, y2 - 3.5, x2, y2 + 3.5, "#fff", 2);
        }
      }
      ctx.restore(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; S.draw.rrect(c, bx, by, bw, bh, 12); ctx.stroke();
      /* légende */
      var lg = [["#8793a3", a.f], [P.red, a.b], [P.blue, "H₃O⁺"]];
      lg.forEach(function(it, j){ var lx = 14 + j * (c.W - 28) / 3; S.draw.dot(c, lx + 7, 22, 7, it[0]); S.draw.text(c, it[1], lx + 20, 22, {size: 13, align: "left", math: true, weight: 800}); });
      S.draw.text(c, "échantillon de " + N + " molécules (la dissociation va et vient)", c.W / 2, by + bh + 14, {size: 11, color: P.grey});
      /* pH-mètre et échelle de pH */
      S.draw.display(c, S.fmt(ph, 2), 76, by + bh + 64, {w: 118, h: 58, caption: "pH de la solution", size: 24});
      S.draw.text(c, "τ ≈ " + (alpha > 0.995 ? "100 %" : alpha < 0.0095 ? S.fmt(alpha * 100, 2) + " %" : S.fmt(alpha * 100, 1) + " %"), 76, by + bh + 108, {size: 12.5, color: P.ink, weight: 800});
      var sx0 = 150, sx1 = c.W - 20, sy = by + bh + 70;
      for (i = 0; i < 70; i++){ ctx.fillStyle = H.phColor(i / 5); ctx.fillRect(sx0 + (sx1 - sx0) * i / 70, sy, (sx1 - sx0) / 70 + 1, 14); }
      S.draw.text(c, "0", sx0, sy + 26, {size: 10.5, color: P.grey}); S.draw.text(c, "7", sx0 + (sx1 - sx0) / 2, sy + 26, {size: 10.5, color: P.grey}); S.draw.text(c, "14", sx1, sy + 26, {size: 10.5, color: P.grey});
      var px = function(v){ return sx0 + (sx1 - sx0) * Math.max(0, Math.min(14, v)) / 14; };
      S.draw.dot(c, px(ph), sy + 7, 8, "#fff"); S.draw.dot(c, px(ph), sy + 7, 5, P.ink);
      S.draw.label(c, "ta solution " + S.fmt(ph, 2), Math.max(sx0 + 46, Math.min(sx1 - 46, px(ph))), sy - 12, {color: P.ink, size: 11});
      if (alpha < 0.995){ var tx = px(phF); ctx.save(); ctx.fillStyle = P.amber; ctx.beginPath(); ctx.moveTo(tx, sy + 17); ctx.lineTo(tx - 6, sy + 30); ctx.lineTo(tx + 6, sy + 30); ctx.closePath(); ctx.fill(); ctx.restore();
        S.draw.label(c, "acide fort : " + S.fmt(phF, 2), Math.max(sx0 + 56, Math.min(sx1 - 56, tx)), sy + 44, {color: P.amber, size: 11}); }
      ro.set(0, S.sci(cc, 2) + " mol/L"); ro.set(1, S.fmt(ph, 2)); ro.set(2, alpha > 0.995 ? "≈ 100 % (fort)" : pct(alpha) || (S.fmt(alpha * 100, alpha < 0.1 ? 2 : 1) + " %")); ro.set(3, S.fmt(phF, 2));
      if (a.pKa < 0) nt.set(alpha > 0.995 ? "Acide fort : toutes les molécules sont dissociées, pH = −log c." : "Acide fort : presque toutes les molécules sont dissociées (τ ≈ " + S.fmt(alpha * 100, 1) + " %), pH ≈ −log c = " + S.fmt(phF, 2) + ".", "ok");
      else if (alpha < 0.03) nt.set("Acide faible très peu dissocié : sur " + N + " molécules, il en apparaît seulement " + S.fmt(alpha * N, 1) + " en moyenne (τ ≈ " + (pct(alpha) || (S.fmt(alpha * 100, 2) + " %")) + "). Le pH (" + S.fmt(ph, 2) + ") est bien plus élevé que celui d'un acide fort de même concentration (" + S.fmt(phF, 2) + ").", "warn");
      else nt.set("Acide faible : le pH (" + S.fmt(ph, 2) + ") est plus élevé que celui d'un acide fort de même concentration (" + S.fmt(phF, 2) + ").", "ok");
    });
  }
});

/* ---------- calculer un pH : pH-mètre dans la solution, loupe sur les entités, échelle des concentrations et courbe pH = f(pc) (refonte lot K2, v2 25/12/2026) ---------- */
function fxK(v, d){ var s = Math.abs(v).toFixed(d).replace(".", ","); return (v < 0 && +s.replace(",", ".") !== 0 ? "−" : "") + s; }
function supK(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); }
function sciK(x, d){ if (!(x > 0)) return fxK(x, d); var e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e); if (m >= 10 - 0.5 * Math.pow(10, -d)){ m /= 10; e++; } return e === 0 ? fxK(m, d) : fxK(m, d) + "·10" + supK(e); }
/* barreau aimanté en gélule qui tourne (vue en perspective) */
function stirK(ctx, D, cx, cy, L, a, dk){ var lx = Math.abs(Math.cos(a)) * L + 7, ry = 3.6;
  D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = D.lin(ctx, 0, cy - ry, 0, cy + ry, dk ? [[0, "#f4f6fa"], [1, "#9aa6b8"]] : [[0, "#ffffff"], [0.6, "#e4e8ee"], [1, "#9aa3ae"]]); D.rr(ctx, cx - lx / 2, cy - ry, lx, ry * 2, ry); ctx.fill(); ctx.strokeStyle = dk ? "rgba(0,0,0,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = dk ? "rgba(255,255,255,.5)" : "rgba(255,255,255,.95)"; D.rr(ctx, cx - lx / 2 + 2, cy - ry + 0.8, lx - 4, 1.4, 0.7); ctx.fill(); ctx.restore(); }); }
SFA.sim({
  id: "c6-c04-calcul-ph", ch: "c04", tag: "Classique",
  titre: "Calculer un pH : formule approchée ou calcul exact ?",
  resume: "Un pH-mètre plongé dans la solution : dilue-la décade par décade et compare la mesure (calcul exact) aux formules pH = −log c et pH = ½(pKa − log c). Une loupe montre les entités dissociées.",
  but: "Regarde le pH-mètre pendant qu'on dilue la solution, 10 fois à chaque étape : le pH d'un acide fort monte de 1, celui d'un acide faible de 0,5 environ. Dans la loupe, la part d'entités dissociées (taux d'avancement final τ) augmente quand on dilue. Fais glisser le repère de l'échelle des concentrations (ou le point sur la courbe), choisis acide ou base et règle le pKa.",
  aRetenir: "Acide fort : pH = −log c. Acide faible (peu dissocié, taux d'avancement final τ < 5 %) : pH ≈ ½(pKa − log c). Base forte : pH = 14 + log c ; base faible : pH ≈ 7 + ½(pKa + log c), avec Ke = 1,0·10⁻¹⁴ à 25 °C. Diluer 10 fois fait monter le pH d'un acide fort de 1 unité, celui d'un acide faible de 0,5 unité seulement. Très dilué, l'eau impose son pH de 7.",
  piege: "Un acide, même fort, ne peut pas donner un pH supérieur à 7 en solution diluée : à c = 10⁻⁸ mol/L, le pH de HCl vaut environ 6,98 et non 8. La formule de l'acide faible échoue quand l'acide est trop dilué (il devient très dissocié) ou trop fort. Calcul exact : électroneutralité et Ka, à 25 °C ; solutions idéales. La loupe montre 10 entités d'acide apportées, pas un volume fixe.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true});
    c.nightMap = {"rgba(200,210,230,.4)":"rgba(200,210,230,.4)", "rgba(200,210,230,.45)":"rgba(200,210,230,.45)", "rgba(200,215,235,.3)":"rgba(200,215,235,.3)", "rgba(200,215,235,.45)":"rgba(200,215,235,.45)", "rgba(200,220,255,.14)":"rgba(200,220,255,.14)"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 318 + 10 + 196 + 10 : 10 + 64 + 10 + 318 + 10 + 200 + 10; });
    function stop(){ demo.stop(); st.pill = null; }
    var ty = k.seg("Type", [["a", "Acide"], ["b", "Base"]], "a", stop);
    var pk = k.slider("pKa du couple", -1, 15, 0.25, 4.75, "", stop);
    var pc = k.slider("pc (c = 10^−pc mol/L)", 0, 6, 0.05, 1, "", stop);
    var demo = D.demo(k, function(){ st.seg = 0; st.k = 0; st.tt = 0; st.pill = null; });
    var ro = k.readouts(["pH exact", "Formule du faible", "Écart", "Taux d'avancement final τ"]);
    var nt = k.note("", "");
    var st = {T:0, seg:0, k:0, tt:0, pill:null, drag:null, hint:true, lab:{}, best:{}}, G = {};
    var DEMO = [["a", -1], ["a", 4.75], ["b", 9.25]];
    function exact(t, p, q){ return t === "a" ? phAcide(p, Math.pow(10, -q)) : phBase(p, Math.pow(10, -q)); }
    function faible(t, p, q){ return t === "a" ? Math.max(0, 0.5 * (p + q)) : Math.min(14, 7 + 0.5 * (p - q)); }
    function fort(t, q){ return t === "a" ? q : 14 - q; }
    c.pointer(function(type, pt){
      var onR = G.rx && pt.y > G.ry - 22 && pt.y < G.ry + 20 && pt.x > G.rx[0] - 12 && pt.x < G.rx[1] + 12;
      var onG = G.gx && pt.y > G.gy[0] && pt.y < G.gy[1] && pt.x > G.gx[0] - 8 && pt.x < G.gx[1] + 8;
      if (type === "move"){ c.cv.style.cursor = st.drag || onR || onG ? "ew-resize" : "default"; return; }
      if (type === "down" && (onR || onG)){ stop(); st.drag = onR ? "r" : "g"; st.hint = false; }
      if ((type === "down" || type === "drag") && st.drag){ var r = st.drag === "r" ? G.rx : G.gx, v = (pt.x - r[0]) / (r[1] - r[0]) * 6; pc.set(Math.round(D.clamp(v, 0, 6) * 20) / 20); render(); }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var t = ty.value, p = pk.value, q = pc.value, cc = Math.pow(10, -q), ph = exact(t, p, q), h = Math.pow(10, -ph), Ka = Math.pow(10, -p);
      var al = t === "a" ? Ka / (Ka + h) : h / (Ka + h), ap = faible(t, p, q), fo = fort(t, q), strong = t === "a" ? p < 0 : p >= 14;
      var usable = t === "a" ? (al < 0.05 && ph < 6.5) : (al < 0.05 && ph > 7.5);
      var AC = t === "a" ? D.RED : D.BLUE;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "pH = " + fxK(ph, 2), sp = (t === "a" ? "acide" : "base") + (strong ? (t === "a" ? " fort" : " forte") : " faible");
      var small = "c = " + sciK(cc, 1) + " mol/L · " + (t === "a" ? "[H_{3}O⁺] = " + sciK(h, 1) : "[HO⁻] = " + sciK(1e-14 / h, 1)) + " mol/L";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 22 : 26, ss:mob ? 13 : 14});
      D.tag(ctx, sp, W - 24 - D.tagW(ctx, sp, {s:14}) / 2, 10 + ch * 0.36, {s:14, c:AC});
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = 318; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var ry = sy + sh - 26, rL = 10 + (mob ? 72 : 90), rR = W - 34; G.rx = [rL, rR]; G.ry = ry;
      var pw = Math.min(150, (W - 20) * 0.32), phh = 92, px = W - 10 - 14 - pw, py = sy + 14;
      var bw = Math.min(170, (W - 20) * 0.36), aw = bw + 24, ah = 26, bh = Math.min(bw * 0.95, sh - 58 - ah - 74), bx = Math.max(30, Math.min(10 + (W - 20) * 0.27 - bw / 2, px - bw - 90)), ay = ry - 42 - ah, by = ay - 3 - bh;
      /* agitateur */
      var ax0 = bx + bw / 2 - aw / 2;
      D.shadow(ctx, ax0 + aw / 2, ay + ah + 3, aw * 0.55, 5, 0.22); D.box(ctx, ax0, ay, aw, ah, "#e6eaf0", 7);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a4252" : "#cfd6df"; D.rr(ctx, ax0 + 6, ay + 3, aw - 12, 4, 2); ctx.fill(); });
      [0.1, 0.9].forEach(function(qq){ var kx = ax0 + aw * qq, ky = ay + 16; ctx.fillStyle = D.rad(ctx, kx - 2, ky - 2, 1, 7, [[0, "#ffffff"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 5, 0, 6.2832); ctx.fill(); });
      /* électrode (derrière le liquide) puis bécher */
      var exE = bx + bw * 0.74, eTop = by - 14, eBot = by + bh - 22, fill = dk ? "rgba(90,140,200,.30)" : "rgba(205,226,244,.72)", t0 = st.T;
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(exE, eTop); ctx.bezierCurveTo(exE, eTop - 18, px - 30, py + phh * 0.75, px, py + phh * 0.66); ctx.stroke(); });
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.7, fill, {behind:function(ly2){
          ctx.fillStyle = D.lin(ctx, exE - 5, 0, exE + 5, 0, [[0, "#3c4652"], [0.5, "#7d8796"], [1, "#2e3640"]]); D.rr(ctx, exE - 5, eTop, 10, (ly2 - eTop) + 4, 3); ctx.fill();
          ctx.fillStyle = dk ? "rgba(200,220,240,.25)" : "rgba(220,235,250,.75)"; D.rr(ctx, exE - 5, ly2 + 2, 10, eBot - ly2, 4); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.1; ctx.stroke();
          ctx.fillStyle = "rgba(170,200,230,.95)"; ctx.beginPath(); ctx.arc(exE, eBot - 4, 5, 0, 6.2832); ctx.fill(); },
        inside:function(ly2){
          stirK(ctx, D, bx + bw * 0.42, by + bh - 8, bw * 0.2, t0 * 7, dk);
          ctx.save(); ctx.strokeStyle = dk ? "rgba(200,220,255,.14)" : "rgba(26,95,168,.10)"; ctx.lineWidth = 1.2;
          for (var r2 = 0; r2 < 3; r2++){ ctx.beginPath(); ctx.ellipse(bx + bw * 0.42, ly2 + 16 + r2 * 16, bw * (0.3 - r2 * 0.06), 4, 0, t0 * 2 + r2, t0 * 2 + r2 + 2.4); ctx.stroke(); }
          ctx.restore(); }});
      /* pH-mètre */
      D.box(ctx, px, py, pw, phh, "#e6eaf0", 10);
      D.T(ctx, "pH-mètre", px + 12, py + 14, {s:12, w:800, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.fillStyle = "#3ccf6e"; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(st.T * 3); ctx.beginPath(); ctx.arc(px + pw - 14, py + 14, 3.5, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; });
      D.lcd(ctx, px + 10, py + 26, pw - 20, phh - 36, fxK(ph, 2), mob ? 30 : 34);
      /* étiquette de la solution */
      var lbx = 22, lby = sy + 18, hl = dk ? null : "rgba(255,255,255,.95)", lmax = exE - 14 - lbx;
      var lines = [[sp, D.INK], ["pK_a = " + fxK(p, 2), D.INK], ["c = " + sciK(cc, 1) + (D.tw(ctx, "c = " + sciK(cc, 1) + " mol/L", 14, 800) < lmax ? " mol/L" : ""), AC]];
      var lfs = 14; lines.forEach(function(Lq){ while (lfs > 12 && D.tw(ctx, Lq[0], lfs, 800) > lmax) lfs -= 0.5; });
      var lyEnd = lby + 2 * 17 + 8;
      D.line(ctx, [[lbx + 6, lyEnd], [bx + 14, ly + 18]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)", 1.2);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#13233a"; ctx.beginPath(); ctx.arc(bx + 14, ly + 18, 2.5, 0, 6.2832); ctx.fill(); });
      lines.forEach(function(Lq, q){ D.T(ctx, Lq[0], lbx, lby + q * 17, {s:lfs, w:800, c:Lq[1], a:"left", halo:hl, hw:5}); });
      /* loupe : 10 entités d'acide (ou de base) apportées ; une fraction τ d'entre elles a réagi avec l'eau */
      var lr = Math.min(58, (ry - 47 - (py + phh + 28)) / 2), lxC = Math.min(px + pw / 2, W - 24 - lr), lyC = py + phh + 28 + lr;
      if (lr > 30){
        D.line(ctx, [[lxC - lr * 0.8, lyC + lr * 0.55], [bx + bw * 0.55, ly + 22]], dk ? "rgba(200,215,235,.3)" : "rgba(19,35,58,.22)", 1.2, [4, 3]);
        ctx.save(); ctx.beginPath(); ctx.arc(lxC, lyC, lr, 0, 6.2832); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(60,110,170,.25)" : "rgba(214,232,248,.95)"; ctx.fill(); }); ctx.clip();
        var nD = Math.round(al * 10), SL = [], j;
        /* 20 places : 6 sur un cercle intérieur, 14 sur un cercle extérieur ; entité j sur une place paire, son partenaire (H₃O⁺ ou HO⁻) sur la place suivante */
        for (j = 0; j < 6; j++) SL.push([0.3 * Math.cos(j * 1.0472 + 0.3), 0.3 * Math.sin(j * 1.0472 + 0.3)]);
        for (j = 0; j < 14; j++) SL.push([0.7 * Math.cos(j * 0.4488 + 0.1), 0.7 * Math.sin(j * 0.4488 + 0.1)]);
        var OC = dk ? "#ff6b5e" : "#d63a2f", HC = dk ? "#e9edf3" : "#eef1f5", GA = dk ? "#9aa6b8" : "#7d8796", BA = t === "a" ? (dk ? "#ff8a7e" : "#c8372d") : (dk ? "#7fb2ff" : "#1a5fa8"), rr = lr * 0.115;
        function pos(k3){ var s0 = SL[k3]; return [lxC + s0[0] * lr + Math.sin(st.T * 1.3 + k3 * 2.1) * lr * 0.02, lyC + s0[1] * lr + Math.cos(st.T * 1.1 + k3 * 1.7) * lr * 0.02]; }
        for (j = 0; j < 10; j++){ var e0 = pos(2 * j), pp = pos(2 * j + 1), ex = e0[0], ey = e0[1], dis = j < nD, hx = pp[0], hy = pp[1];
          if (t === "a"){
            if (!dis){ D.raw(ctx, function(){ D.ball(ctx, ex, ey, rr, GA); D.ball(ctx, ex + rr * 0.85, ey - rr * 0.7, rr * 0.5, HC); }); }
            else { D.raw(ctx, function(){ D.ball(ctx, ex, ey, rr, BA); D.ball(ctx, hx, hy, rr * 0.72, OC); D.ball(ctx, hx - rr * 0.62, hy - rr * 0.5, rr * 0.38, HC); D.ball(ctx, hx + rr * 0.62, hy - rr * 0.5, rr * 0.38, HC); D.ball(ctx, hx, hy + rr * 0.72, rr * 0.38, HC); });
              D.T(ctx, "−", ex, ey, {s:11, w:800, c:"#ffffff"}); }
          } else {
            if (!dis){ D.raw(ctx, function(){ D.ball(ctx, ex, ey, rr, BA); }); }
            else { D.raw(ctx, function(){ D.ball(ctx, ex, ey, rr, BA); D.ball(ctx, ex + rr * 0.85, ey - rr * 0.7, rr * 0.5, HC); D.ball(ctx, hx, hy, rr * 0.72, OC); D.ball(ctx, hx + rr * 0.7, hy - rr * 0.4, rr * 0.4, HC); });
              D.T(ctx, "+", ex - rr * 0.1, ey + 0.5, {s:11, w:800, c:"#ffffff"}); }
          }
        }
        ctx.restore();
        ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lxC, lyC, lr, 0, 6.2832); ctx.stroke();
        var at = al < 0.001 ? "τ < 0,1 %" : "τ = " + (al > 0.995 ? "100 %" : fxK(al * 100, al < 0.1 ? 1 : 0) + " %");
        var weakA = t === "a" && !strong, acol = weakA ? (al > 0.05 ? D.RED : D.GREEN) : D.MUT;
        D.tag(ctx, at, lxC, lyC + lr + 14, {s:13, c:acol, bg:dk ? null : weakA ? (al > 0.05 ? "#fdecea" : "#e8f5ef") : "#f1f3f6", stroke:acol});
        D.T(ctx, t === "a" ? "10 entités d'acide" : "10 entités de base", lxC, lyC - lr - 9, {s:12, w:700, c:D.MUT});
      }
      /* échelle des concentrations */
      D.T(ctx, "c (mol/L)", 22, ry, {s:12, w:800, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, rL, 0, rR, 0, [[0, dk ? "#3a5a86" : "#c7d9ef"], [1, dk ? "#1f2a3a" : "#f1f4f8"]]); D.rr(ctx, rL - 4, ry - 4, rR - rL + 8, 8, 4); ctx.fill(); });
      for (i = 0; i <= 6; i++){ var xt = rL + (rR - rL) * i / 6; D.line(ctx, [[xt, ry + 5], [xt, ry + 9]], dk ? "#8a97aa" : "#8a95a3", 1.2); D.T(ctx, i === 0 ? "1" : "10" + supK(-i), xt, ry + 17, {s:12, w:600, c:D.MUT}); }
      var xc = rL + (rR - rL) * q / 6;
      D.grip(ctx, xc, ry, AC, 7);
      if (st.pill){ var pw2 = D.tagW(ctx, st.pill, {s:13}); D.tag(ctx, st.pill, D.clamp(bx + bw / 2, 16 + pw2 / 2, W - 16 - pw2 / 2), ay + ah + 13, {s:13, c:D.INK, bg:dk ? null : "#fff6d6", stroke:"#e0a400"}); }
      if (st.hint && !st.pill) D.T(ctx, "↔ dilue", xc + 12, ry - 14, {s:12, w:700, c:D.MUT, a:xc > rR - 60 ? "right" : "left"});
      /* ---- courbe pH = f(pc) ---- */
      var gy0 = sy + sh + 10, gh = H - gy0 - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var gL = 46, gR = W - 26, gT = gy0 + 32, gB = gy0 + gh - 28; G.gx = [gL, gR]; G.gy = [gT - 10, gB + 10];
      var y0r = t === "a" ? 0 : 6, y1r = t === "a" ? 8 : 14;
      function X(v){ return gL + v / 6 * (gR - gL); } function Y(v){ return gB - (v - y0r) / (y1r - y0r) * (gB - gT); }
      ctx.strokeStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.07)"; ctx.lineWidth = 1;
      for (i = 0; i <= 6; i++){ ctx.beginPath(); ctx.moveTo(X(i), gT); ctx.lineTo(X(i), gB); ctx.stroke(); D.T(ctx, String(i), X(i), gB + 11, {s:11, w:600, c:D.MUT}); }
      for (i = y0r; i <= y1r; i += 1){ ctx.beginPath(); ctx.moveTo(gL, Y(i)); ctx.lineTo(gR, Y(i)); ctx.stroke(); if (i % 2 === 0) D.T(ctx, String(i), gL - 8, Y(i), {s:11, w:600, c:D.MUT, a:"right"}); }
      D.line(ctx, [[gL, gT - 6], [gL, gB], [gR, gB]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
      D.T(ctx, "pH", gL - 8, gy0 + 14, {s:12, w:800, c:D.MUT, a:"right"}); D.T(ctx, "pc = −log c", gR, gB + 23, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[gL, Y(7)], [gR, Y(7)]], dk ? "rgba(200,210,230,.45)" : "rgba(19,35,58,.35)", 1.2, [4, 4]);
      D.T(ctx, "pH = 7 (eau pure)", gR - 4, Y(7) + (t === "a" ? -10 : 10), {s:11, w:700, c:D.MUT, a:"right"});
      function pts(f){ var o = []; for (var v = 0; v <= 6.0001; v += 0.05) o.push([X(v), Y(D.clamp(f(v), y0r - 0.3, y1r + 0.3))]); return o; }
      var CF = dk ? "#ffb35c" : "#d97706", CW = dk ? "#b69cff" : "#6236c4", CE = dk ? "#4fd0a0" : "#0f7a5c";
      ctx.save(); ctx.beginPath(); ctx.rect(gL, gT - 4, gR - gL, gB - gT + 8); ctx.clip();
      D.raw(ctx, function(){ D.line(ctx, pts(function(v){ return exact(t, p, v); }), dk ? "rgba(79,208,160,.35)" : "rgba(15,122,92,.22)", 12); });
      D.line(ctx, pts(function(v){ return exact(t, p, v); }), dk ? "rgba(79,208,160,.6)" : "rgba(15,122,92,.45)", 1.2);
      D.line(ctx, pts(function(v){ return fort(t, v); }), CF, 2, [7, 4]);
      D.line(ctx, pts(function(v){ return faible(t, p, v); }), CW, 2, [2, 3]);
      ctx.restore();
      /* formules écrites près de leur droite */
      var fs = 14, hl2 = dk ? null : "rgba(255,255,255,.95)";
      /* boîtes à éviter : le texte « pH = 7 (eau pure) », puis la première formule placée */
      var w7 = D.tw(ctx, "pH = 7 (eau pure)", 11, 700), obs = [{x:gR - 4 - w7 / 2, y:Y(7) + (t === "a" ? -10 : 10), a:0, w:w7, h:12}];
      /* (px, py) est-il dans la boîte b agrandie de m ? */
      function inB(b, px, py, m){ var dx = px - b.x, dy = py - b.y, ca = b.ca || (b.ca = Math.cos(b.a)), sa = b.sa == null ? (b.sa = Math.sin(b.a)) : b.sa; return Math.abs(dx * ca + dy * sa) < b.w / 2 + m && Math.abs(-dx * sa + dy * ca) < b.h / 2 + m; }
      function hit(b1, b2){ for (var u = -4; u <= 4; u++){ var d1 = u / 8 * b1.w, d2 = u / 8 * b2.w; if (inB(b2, b1.x + d1 * Math.cos(b1.a), b1.y + d1 * Math.sin(b1.a), b1.h / 2 + 1) || inB(b1, b2.x + d2 * Math.cos(b2.a), b2.y + d2 * Math.sin(b2.a), b2.h / 2 + 1)) return true; } return false; }
      var CV = null;   /* points des trois courbes, calculés une seule fois et seulement si un réglage a changé */
      function curves(){ if (!CV){ CV = []; [fEx, fFo, fFa].forEach(function(g){ for (var u = 0; u <= 6; u += 0.15) CV.push([X(u), Y(g(u))]); }); } return CV; }
      function placeF(f, txt, col, id){
        var ck = [t, p, W, H, q.toFixed(3), ph.toFixed(3)].join("_"), mem = st.best[id], best = mem && mem.k === ck ? mem.b : null;
        if (!best) [fs, fs - 1, fs - 2].some(function(z){ var tw = D.tw(ctx, txt, z, 800);
          for (var v = 0; v <= 6.001; v += 0.1){ var y = f(v); if (y < y0r || y > y1r) continue;
            var x1 = X(v), y1 = Y(y), ang = Math.atan2(Y(f(v + 0.2)) - y1, X(v + 0.2) - x1), hw = tw / 2 * Math.cos(ang), hh = tw / 2 * Math.abs(Math.sin(ang)) + z / 2;
            for (var j = 0; j < 8; j++){ var sd = j % 2 ? -1 : 1, off = [9, 15, 24, 36][j >> 1] + z / 2, xw = x1 + Math.sin(ang) * sd * off, yw = y1 - Math.cos(ang) * sd * off, b = {x:D.clamp(xw, gL + 5 + hw, gR - 2 - hw), y:D.clamp(yw, gT - 4 + hh, gB - 2 - hh), a:ang, w:tw, h:z, z:z}, mv = Math.hypot(b.x - xw, b.y - yw);
              var bad = inB(b, X(q), Y(ph), 9) || obs.some(function(o2){ return hit(b, o2); }), cov = 0;
              curves().forEach(function(g){ if (inB(b, g[0], g[1], 1)) cov++; });
              if (inB({x:b.x, y:b.y, a:0, w:2 * hw, h:2 * hh}, X(q), b.y, 2)) cov += 1;
              var s2 = -cov * 6 - Math.abs(v - 3) * 2 - [0, 3, 12, 24][j >> 1] - mv * 0.8 - (bad ? 1000 : 0); if (!best || s2 > best.s){ best = b; best.s = s2; } } }
          return best && best.s > -900; });
        if (!best) return; obs.push(best); st.best[id] = {k:ck, b:best};
        var key = [t, p, W].join("_"), o = st.lab[id]; if (!o || o.k !== key) o = st.lab[id] = {k:key, x:best.x, y:best.y, a:best.a}; o.x += (best.x - o.x) * 0.25; o.y += (best.y - o.y) * 0.25; o.a += (best.a - o.a) * 0.25;
        ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a); D.T(ctx, txt, 0, 0, {s:best.z, w:800, c:col, halo:dk ? null : "#ffffff", hw:5}); ctx.restore(); }
      var fEx = function(v){ return exact(t, p, v); }, fFo = function(v){ return fort(t, v); }, fFa = function(v){ return faible(t, p, v); };
      placeF(fFo, t === "a" ? "pH = −log c" : "pH = 14 + log c", CF, "fo");
      placeF(fFa, t === "a" ? "pH = ½(pK_a − log c)" : "pH = 7 + ½(pK_a + log c)", CW, "fa");
      D.line(ctx, [[X(q), gT], [X(q), gB]], dk ? "rgba(200,210,230,.4)" : "rgba(19,35,58,.3)", 1.2);
      D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(X(q), Y(ph), 6, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = CE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(X(q), Y(ph), 6, 0, 6.2832); ctx.stroke();
      /* légende : la bande = calcul exact */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(79,208,160,.35)" : "rgba(15,122,92,.22)"; D.rr(ctx, gL + 10, gy0 + 9, 26, 10, 5); ctx.fill(); });
      D.T(ctx, "calcul exact (pH-mètre)", gL + 42, gy0 + 14, {s:12, w:800, c:CE, a:"left"});
      /* ---- lectures ---- */
      ro.set(0, fxK(ph, 2)); ro.set(1, fxK(ap, 2)); ro.set(2, fxK(Math.abs(ph - ap), 2)); ro.set(3, al < 0.001 ? "< 0,1 %" : S.fmt(al * 100, al < 0.1 ? 2 : 0) + " %");
      var msg = (t === "a" ? "Acide" : "Base") + " de pKa " + fxK(p, 2) + " à c = " + S.sci(cc, 2) + " mol/L : pH exact = " + fxK(ph, 2) + " ; formule du fort " + fxK(fo, 2) + ", formule du faible " + fxK(ap, 2) + ". ";
      nt.set(msg + (usable ? "La formule du faible est valable ici (τ < 5 %)." : t === "a" && al > 0.95 && ph < 6.5 ? "L'acide est presque totalement dissocié : c'est la formule de l'acide fort qui convient." : t === "b" && al > 0.95 && ph > 7.5 ? "La base est presque totalement protonée : c'est la formule de la base forte qui convient." : "La formule du faible n'est pas valable ici : τ > 5 %, ou solution trop diluée ou couple trop peu réactif (l'eau impose alors un pH proche de 7)."), usable ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){
        var d0 = DEMO[st.seg]; if (ty.value !== d0[0]) ty.set(d0[0]); if (pk.value !== d0[1]) pk.set(d0[1]);
        st.tt += dt;
        if (st.k === 0){ pc.set(1); st.pill = null; if (st.tt > 1.4){ st.k = 1; st.tt = 0; } }
        else if (st.k <= 4){ var from = st.k, u = D.clamp(st.tt / 0.6, 0, 1); pc.set(Math.round((from + D.ease(u)) * 20) / 20);
          if (st.tt >= 0.6){ var d1 = exact(d0[0], d0[1], from + 1) - exact(d0[0], d0[1], from); st.pill = "dilution ×10 → pH " + (d1 >= 0 ? "+" : "−") + fxK(Math.abs(d1), 1); }
          if (st.tt > 1.8){ st.k++; st.tt = 0; st.pill = null; } }
        else if (st.tt > 1.2){ st.seg = (st.seg + 1) % DEMO.length; st.k = 0; st.tt = 0; }
      }
      render();
    });
    lp.play();
  }
});

var SYS = [
  {nom: "Acide éthanoïque / ion éthanoate", pk: [4.76], sp: ["CH₃COOH", "CH₃COO⁻"]},
  {nom: "Ion ammonium / ammoniac", pk: [9.25], sp: ["NH₄⁺", "NH₃"]},
  {nom: "Acide fluorhydrique / ion fluorure", pk: [3.17], sp: ["HF", "F⁻"]},
  {nom: "Dioxyde de carbone dissous (H₂CO₃, HCO₃⁻, CO₃²⁻)", pk: [6.35, 10.33], sp: ["H₂CO₃", "HCO₃⁻", "CO₃²⁻"]},
  {nom: "Acide phosphorique (3 acidités)", pk: [2.15, 7.20, 12.35], sp: ["H₃PO₄", "H₂PO₄⁻", "HPO₄²⁻", "PO₄³⁻"]}
];
function fractions(pk, pH){
  var t = [1], i, s = 1, cum = 0;
  for (i = 0; i < pk.length; i++){ cum += pk[i]; t.push(Math.pow(10, (i + 1) * pH - cum)); }
  /* t_j = 10^(j pH − Σ pKa) ; pH petit : forme la plus protonée (j = 0) */
  var out = []; s = 0; for (i = 0; i < t.length; i++){ s += t[i]; }
  /* t_j ∝ [forme avec j protons perdus] */
  for (i = 0; i < t.length; i++) out.push(t[i] / s);
  return out;
}
SFA.sim({
  id: "c6-c04-predominance", ch: "c04", tag: "Classique",
  titre: "Diagramme de prédominance : quelle forme domine à ce pH ?",
  resume: "Fais glisser le pH sur le diagramme de prédominance : dans le bécher, les entités captent ou cèdent leur proton et les proportions des deux formes suivent. Le pKa sépare les deux domaines.",
  but: "Regarde le bécher pendant que le pH varie : chaque entité perd son H⁺ (forme basique) ou le reprend (forme acide). Fais glisser le repère du pH sur le diagramme (ou le curseur). Les courbes du diagramme de distribution donnent le pourcentage de chaque forme selon le pH ; la bande du dessous, le diagramme de prédominance, ne garde que la forme majoritaire de chaque domaine. Au pKa, les deux formes sont à parts égales (18 entités sur 36 de chaque) ; une unité au-dessus, 91 % de forme basique. Essaie aussi les espèces à plusieurs acidités.",
  aRetenir: "pH < pKa : la forme acide prédomine. pH > pKa : la forme basique prédomine. pH = pKa : les deux formes sont à parts égales. [base]/[acide] = 10^(pH − pKa) : un pH d'une unité au-dessus du pKa donne 10 fois plus de base que d'acide (91 % / 9 %), deux unités 100 fois plus. Un ampholyte (comme HCO₃⁻) est à la fois la base d'un couple et l'acide d'un autre : il prédomine entre les deux pKa.",
  piege: "« Prédominer » ne veut pas dire « être seul » : à pH = pKa + 1, il reste encore 9 % de forme acide. Le pKa est une propriété du couple, pas du pH de la solution. Un polyacide a un pKa par acidité : le diagramme se découpe en plusieurs domaines. L'échantillon du bécher compte 36 entités : les proportions sont arrondies à l'entité près.",
  build: function(k, S){
    var D = LABC, c = k.canvas(560, {studio:true});
    c.nightMap = {"#e8eef8":"#e8eef8"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 258 + 10 + 242 + 10 : 10 + 64 + 10 + 266 + 10 + 242 + 10; });
    function stop(){ demo.stop(); st.pill = null; }
    var sy = k.select("Espèce", SYS.map(function(s, i){ return [i, s.nom]; }), 0, function(){ stop(); reseed(); });
    var ph = k.slider("pH", 0, 14, 0.05, 4.8, "", stop);
    var demo = D.demo(k, function(){ st.dt = 0; st.si = 0; sy.set(0); plan(); reseed(); });
    var ro = k.readouts(["Forme prédominante", "Fractions"]);
    var nt = k.note("", "");
    var NP = 36, NX = 9, NY = 4, st = {T:0, dt:0, drag:false, hint:true, P:[], plan:[], pill:null, nlab:0}, G = {};
    function rnd(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    function reseed(){ st.P = []; var s = SYS[+sy.value], f = fractions(s.pk, ph.value), cum = 0, b = [0]; f.forEach(function(v){ cum += v; b.push(cum); });
      for (var i = 0; i < NP; i++){ var r = RANK[i], j = 0; while (j < f.length - 1 && r > b[j + 1]) j++; st.P.push({s:j, a:null}); } }
    var RANK = []; (function(){ var idx = []; for (var i = 0; i < NP; i++) idx.push(i); idx.sort(function(a, b){ return rnd(a, 3) - rnd(b, 3); }); idx.forEach(function(v, j){ RANK[v] = (j + 0.5) / NP; }); })();
    function pct(v){ v *= 100; return v > 99 && v < 99.95 ? S.fmt(v, 1) : v > 0 && v < 1 ? S.fmt(v, 1) : S.fmt(v, 0); }
    function palette(n){ return n === 2 ? [D.RED, D.BLUE] : n === 3 ? [D.RED, D.ORANGE, D.BLUE] : [D.RED, D.ORANGE, D.GREEN, D.BLUE]; }
    function fmtSp(t){ return t.replace(/₀/g, "_{0}").replace(/₁/g, "_{1}").replace(/₂/g, "_{2}").replace(/₃/g, "_{3}").replace(/₄/g, "_{4}"); }
    /* démo : rampes et pauses (au pKa, à pKa + 1, à pKa − 1) ; ≈ 20 s par espèce */
    function plan(){ var s = SYS[+sy.value], P = [], pk0 = s.pk[0], pkL = s.pk[s.pk.length - 1];
      function cnt(v){ var f = fractions(s.pk, v), cum = 0, b = [0], n = f.map(function(){ return 0; }); f.forEach(function(x){ cum += x; b.push(cum); }); RANK.forEach(function(r){ var j = 0; while (j < f.length - 1 && r > b[j + 1]) j++; n[j]++; }); return n; }
      if (s.pk.length === 1){ var a0 = Math.max(0.5, pk0 - 3), f1 = fractions(s.pk, pk0 + 1), n1 = cnt(pk0 + 1), n0 = cnt(pk0), fm = fractions(s.pk, pk0 - 1), nm = cnt(pk0 - 1);
        P.push({to:a0, d:0.01}, {to:a0, d:1.2}, {to:pk0, d:3}, {to:pk0, d:1.6, l:"pH = pK_a : 50 % / 50 % (" + n0[0] + " / " + n0[1] + ")"}, {to:pk0 + 1, d:1.5}, {to:pk0 + 1, d:1.6, l:"pH = pK_a + 1 : " + pct(f1[1]) + " % / " + pct(f1[0]) + " % (" + n1[1] + " / " + n1[0] + ")"},
          {to:Math.min(13.5, pk0 + 3), d:2}, {to:Math.min(13.5, pk0 + 3), d:1}, {to:pk0 - 1, d:3.5}, {to:pk0 - 1, d:1.6, l:"pH = pK_a − 1 : " + pct(fm[0]) + " % / " + pct(fm[1]) + " % (" + nm[0] + " / " + nm[1] + ")"}, {to:a0, d:1.6}); }
      else { var lo = Math.max(0.5, pk0 - 2), hi = Math.min(13.5, pkL + 2); P.push({to:lo, d:0.01}, {to:lo, d:1});
        s.pk.forEach(function(v, j){ var nn = cnt(v); P.push({to:v, d:2.4}, {to:v, d:1.6, l:"pH = pK_a" + (j + 1) + " : 50 % / 50 % (" + nn[j] + " / " + nn[j + 1] + ")"}); });
        P.push({to:hi, d:2}, {to:hi, d:1}, {to:lo, d:4}); }
      st.plan = P; }
    c.pointer(function(type, pt){
      var on = G.dx && pt.y > G.dy[0] && pt.y < G.dy[1] && pt.x > G.dx[0] - 12 && pt.x < G.dx[1] + 12;
      if (type === "move"){ c.cv.style.cursor = st.drag || on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; st.hint = false; }
      if ((type === "down" || type === "drag") && st.drag){ ph.set(Math.round(D.clamp((pt.x - G.dx[0]) / (G.dx[1] - G.dx[0]) * 14, 0, 14) * 20) / 20); render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, s = SYS[+sy.value], n = s.sp.length, cols = palette(n), p = ph.value, fr = fractions(s.pk, p);
      if (st.P.length !== NP) reseed();
      var best = 0; fr.forEach(function(v, j){ if (v > fr[best]) best = j; });
      var kq = 0; s.pk.forEach(function(v, j){ if (Math.abs(v - p) < Math.abs(s.pk[kq] - p)) kq = j; });
      var ratio = Math.pow(10, p - s.pk[kq]), rtxt = ratio >= 10 ? S.fmt(ratio, 0) : ratio >= 0.1 ? S.fmt(ratio, 2) : sciK(ratio, 1);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var srt = fr.map(function(v, j){ return [v, j]; }).sort(function(a1, b1){ return b1[0] - a1[0]; }), eq2 = srt.length > 1 && srt[0][0] - srt[1][0] < 0.005;
      var ch = 64, big = eq2 ? fmtSp(s.sp[Math.min(srt[0][1], srt[1][1])]) + " et " + fmtSp(s.sp[Math.max(srt[0][1], srt[1][1])]) + " : 50 % / 50 %" : fmtSp(s.sp[best]) + " prédomine (" + pct(fr[best]) + " %)";
      var small = "pH = " + S.fmt(p, 2) + " · pK_a = " + S.fmt(s.pk[kq], 2) + (s.pk.length > 1 ? " (pK_a voisin)" : "");
      var bs = mob ? 21 : 25; while (bs > 16 && D.tw(ctx, big, bs, 800) > W - 50) bs--;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:bs, ss:14, c:dk || eq2 ? null : cols[best]});
      /* ---- bécher en volume et composition ---- */
      var by0 = 10 + ch + 10, bh0 = mob ? 258 : 266; D.card(ctx, 10, by0, W - 20, bh0, {fill:"rgba(255,255,255,.92)"});
      var lw = Math.max(126, Math.min(200, (W - 20) * 0.34)), bxw = W - 20 - lw - 16, bw = Math.min(bxw - 30, 310), bh = bh0 - 62, bx = 10 + 18 + (bxw - 6 - bw) / 2, by = by0 + 40;
      D.T(ctx, "échantillon : 36 entités", bx, by0 + 18, {s:12, w:800, c:D.MUT, a:"left"});
      var cols2 = cols.map(function(cc){ return dk ? D.nhex(cc) : cc; });
      BKV.draw(ctx, D, bx, by, bw, bh, 0.86, dk ? "rgba(90,140,200,.22)" : "rgba(214,232,248,.75)", {ticks:false, inside:function(ly){
        /* 9 × 4 places : chaque entité oscille dans sa case, sans jamais toucher sa voisine */
        var nH0 = n - 1, cw = (bw - 28) / NX, chh = (by + bh - ly - 16) / NY, rr = Math.max(6.5, Math.min(9.5, cw / 3.3, chh / 3.4)), lab = 0;
        for (i = 0; i < NP; i++){
          var P0 = st.P[i], gx = i % NX, gy = Math.floor(i / NX), mxA = Math.max(0, cw / 2 - rr * 1.55), myA = Math.max(0, chh / 2 - rr * 1.6), ex = bx + 14 + cw * (gx + 0.5) + (rnd(i, 11) * 2 - 1) * mxA * 0.55 + Math.sin(st.T * (0.5 + rnd(i, 1) * 0.4) + rnd(i, 2) * 6) * mxA * 0.45, ey = ly + 8 + chh * (gy + 0.5) + (rnd(i, 12) * 2 - 1) * myA * 0.55 + Math.cos(st.T * (0.45 + rnd(i, 4) * 0.4) + rnd(i, 5) * 6) * myA * 0.45;
          var sp = P0.s, nH = nH0 - sp, an = P0.a, u = an ? D.clamp(an.t / 0.6, 0, 1) : 0, colNow = an ? (u < 0.5 ? cols2[an.from] : cols2[an.to]) : cols2[sp];
          D.raw(ctx, function(){ D.ball(ctx, ex, ey, rr, colNow); });
          var hs = an ? nH0 - Math.min(an.from, an.to) : nH, base = 2.0 + rnd(i, 7) * 0.5;
          for (var hq = 0; hq < hs; hq++){
            var ang = base + hq * 1.9, hx = ex + Math.cos(ang) * rr * 1.05, hy = ey - Math.sin(ang) * rr * 1.05, al = 1, flying = an && hq === hs - 1 && an.t >= 0;
            if (flying){ var dir = an.to > an.from ? 1 : -1, v = dir > 0 ? u : 1 - u; hx += Math.cos(ang) * v * rr * 2.6; hy -= Math.sin(ang) * v * rr * 2.6 + v * rr; al = 1 - v * 0.85; }
            ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ D.ball(ctx, hx, hy, rr * 0.48, dk ? "#e9edf3" : "#f4f6fa"); ctx.strokeStyle = dk ? "rgba(0,0,0,.4)" : "rgba(19,35,58,.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(hx, hy, rr * 0.48, 0, 6.2832); ctx.stroke(); }); ctx.restore();
            if (flying && an.lab && u > 0.05 && u < 0.95){ ctx.save(); ctx.globalAlpha = Math.min(1, 4 * Math.min(u, 1 - u)); D.T(ctx, "H⁺", hx + rr * 0.9, hy - rr * 0.6, {s:13, w:800, c:D.INK, a:"left", halo:dk ? null : "rgba(255,255,255,.95)", hw:4}); ctx.restore(); }
          }
        }
      }});
      /* composition (à droite) */
      var cx0 = 10 + bxw + 8, cwid = lw, rowH = Math.min(46, (bh0 - 40) / n), cy0 = by0 + bh0 / 2 - rowH * n / 2 + 8;
      D.T(ctx, "composition", cx0, by0 + 18, {s:12, w:800, c:D.MUT, a:"left"});
      var stable = st.P.every(function(P0){ return !P0.a; }), cnt = []; for (i = 0; i < n; i++) cnt.push(0); st.P.forEach(function(P0){ cnt[P0.a ? P0.a.to : P0.s]++; });
      for (i = 0; i < n; i++){
        var yy = cy0 + i * rowH, on = i === best, ptx = pct(fr[i]) + " %", pfs = mob ? 14 : 15, nfs = 14;
        while (nfs > 11 && D.tw(ctx, fmtSp(s.sp[i]), nfs, 800) + D.tw(ctx, ptx, pfs, 800) + 10 > cwid - 26){ nfs -= 0.5; pfs -= 0.5; }
        D.raw(ctx, function(){ D.ball(ctx, cx0 + 8, yy, 7, cols2[i]); });
        D.T(ctx, fmtSp(s.sp[i]), cx0 + 22, yy - 1, {s:nfs, w:800, c:on ? cols[i] : D.INK, a:"left"});
        D.T(ctx, ptx, cx0 + cwid - 4, yy - 1, {s:pfs, w:800, c:cols[i], a:"right"});
        var bw2 = cwid - 22; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#22324a" : "#e9edf2"; D.rr(ctx, cx0 + 22, yy + 10, bw2 - 4, 6, 3); ctx.fill(); ctx.fillStyle = cols2[i]; D.rr(ctx, cx0 + 22, yy + 10, Math.max(0.01, (bw2 - 4) * fr[i]), 6, 3); ctx.fill(); });
        if (stable) D.T(ctx, cnt[i] + " / 36", cx0 + 22, yy + 25, {s:11, w:700, c:D.MUT, a:"left"});
      }
      /* ---- diagramme ---- */
      var dy0 = by0 + bh0 + 10, dh = H - dy0 - 10; D.card(ctx, 10, dy0, W - 20, dh);
      var L0 = 28, R0 = W - 28, gT = dy0 + 50, gB = dy0 + 98, bT = dy0 + 126, bB = dy0 + 152; G.dx = [L0, R0]; G.dy = [dy0 + 4, dy0 + dh - 4];
      function X(v){ return L0 + v / 14 * (R0 - L0); } function Y(v){ return gB - v * (gB - gT); }
      D.T(ctx, "diagramme de distribution", L0 - 6, dy0 + 15, {s:12, w:800, c:D.MUT, a:"left"});
      /* titre de la bande ; les traits verticaux (pKa, curseur) s'interrompent s'ils le croisent */
      var tP = "diagramme de prédominance", tPw = D.tw(ctx, tP, 12, 800); D.T(ctx, tP, L0 - 6, bT - 13, {s:12, w:800, c:D.MUT, a:"left"});
      function vert(x, y0, y1, col, lw, dash){ if (x < L0 + tPw){ D.line(ctx, [[x, y0], [x, gB + 3]], col, lw, dash); D.line(ctx, [[x, bT - 3], [x, y1]], col, lw, dash); } else D.line(ctx, [[x, y0], [x, y1]], col, lw, dash); }
      ctx.strokeStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.07)"; ctx.lineWidth = 1; [0, 0.5, 1].forEach(function(v){ ctx.beginPath(); ctx.moveTo(L0, Y(v)); ctx.lineTo(R0, Y(v)); ctx.stroke(); });
      for (var j = 0; j < n; j++){ var pts = []; for (var v = 0; v <= 14.001; v += 0.1) pts.push([X(v), Y(fractions(s.pk, v)[j])]); ctx.save(); ctx.globalAlpha = 0.85; D.line(ctx, pts, cols[j], 2.2); ctx.restore(); }
      var bounds = [0].concat(s.pk, [14]), xp = X(p), spl = [];
      for (j = 0; j < n; j++){ var x0 = X(bounds[j]), x1 = X(bounds[j + 1]);
        D.raw(ctx, function(){ ctx.fillStyle = cols2[j]; ctx.globalAlpha = j === best ? 1 : 0.78; ctx.fillRect(x0, bT, x1 - x0, bB - bT); ctx.globalAlpha = 1; });
        var lab = fmtSp(s.sp[j]), lfs = 14; while (lfs > 11 && D.tw(ctx, lab, lfs, 800) > x1 - x0 - 6) lfs -= 0.5;
        var lwid = D.tw(ctx, lab, lfs, 800), lxc = (x0 + x1) / 2, under = false; if (lwid > x1 - x0 - 2) continue;
        if (Math.abs(lxc - xp) < lwid / 2 + 8){ if (xp - 8 - x0 >= lwid + 6 && (xp - x0 >= x1 - xp || x1 - xp - 8 < lwid + 6)) lxc = Math.min((x0 + xp - 8) / 2, xp - 10 - lwid / 2); else if (x1 - xp - 8 >= lwid + 6) lxc = Math.max((xp + 8 + x1) / 2, xp + 10 + lwid / 2); else under = true; }
        spl.push({t:lab, x:lxc, w:lwid, s:lfs, under:under, col:cols2[j], a:j === best ? 1 : 0.78}); if (!under) D.T(ctx, lab, lxc, (bT + bB) / 2, {s:lfs, w:800, c:"#ffffff"}); }
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(255,255,255,.25)" : "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.strokeRect(L0, bT, R0 - L0, bB - bT); });
      for (i = 0; i <= 14; i += 2) D.T(ctx, String(i), X(i), bB + 11, {s:11, w:600, c:D.MUT});
      var lastX = -1e9;
      s.pk.forEach(function(v){ var x = X(v); vert(x, gT - 2, bB + 2, dk ? "#e8eef8" : D.INK, 1.4, [4, 3]);
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8eef8" : D.INK; ctx.beginPath(); ctx.arc(x, Y(0.5), 3, 0, 6.2832); ctx.fill(); });
        var lt = "pK_a = " + S.fmt(v, 2), tw = D.tw(ctx, lt, 14, 800), lx = D.clamp(x, L0 + tw / 2, R0 - tw / 2); if (lx - tw / 2 < lastX + 6) lx = lastX + 6 + tw / 2; lastX = lx + tw / 2;
        D.T(ctx, lt, lx, bB + 28, {s:14, w:800, c:D.INK}); });
      /* curseur : trait fin à travers la bande, poignée = étiquette du pH au-dessus */
      var CK = dk ? "#e8eef8" : D.INK;
      vert(xp, dy0 + 42, bB + 2, CK, 2);
      /* domaine trop étroit pour décaler le nom : il reste au milieu, sur la couleur du domaine, et le trait s'interrompt derrière lui */
      spl.forEach(function(q){ if (!q.under) return; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(q.x - q.w / 2 - 1, bT + 4, q.w + 2, bB - bT - 8); ctx.globalAlpha = q.a; ctx.fillStyle = q.col; ctx.fillRect(q.x - q.w / 2 - 1, bT + 4, q.w + 2, bB - bT - 8); ctx.globalAlpha = 1; }); D.T(ctx, q.t, q.x, (bT + bB) / 2, {s:q.s, w:800, c:"#ffffff"}); });
      fr.forEach(function(v, q){ D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(xp, Y(v), 4.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = cols2[q]; ctx.lineWidth = 2; ctx.stroke(); }); });
      var pt2 = "pH = " + S.fmt(p, 2), pw2 = D.tagW(ctx, pt2, {s:13}), tgx = D.clamp(xp, 16 + pw2 / 2, W - 16 - pw2 / 2);
      D.tag(ctx, pt2, tgx, dy0 + 36, {s:13, c:D.INK, stroke:CK});
      if (st.pill){ var pw3 = D.tagW(ctx, st.pill, {s:13}), px3 = xp + 12 + pw3 / 2 < R0 ? xp + 12 + pw3 / 2 : xp - 12 - pw3 / 2; D.tag(ctx, st.pill, D.clamp(xp, 16 + pw3 / 2, W - 16 - pw3 / 2), bB + 74, {s:13, c:D.INK, bg:dk ? null : "#fff6d6", stroke:"#e0a400"}); }
      /* rapport base / acide (couple voisin) */
      var r1 = "[" + fmtSp(s.sp[kq + 1]) + "] / [" + fmtSp(s.sp[kq]) + "] = 10", r2 = (p - s.pk[kq] >= 0 ? "" : "−") + S.fmt(Math.abs(p - s.pk[kq]), 2), r3 = " = " + rtxt, rfs = 14;
      function rw(f){ return D.tw(ctx, r1, f, 800) + D.tw(ctx, r2, f * 0.72, 800) + 2 + D.tw(ctx, r3, f, 800); }
      while (rfs > 11 && rw(rfs) > W - 44) rfs -= 0.5;
      var rx = W / 2 - rw(rfs) / 2, ryy = bB + 50;
      rx += D.T(ctx, r1, rx, ryy, {s:rfs, w:800, c:D.INK, a:"left"}); rx += D.T(ctx, r2, rx + 1, ryy - rfs * 0.38, {s:rfs * 0.72, w:800, c:D.INK, a:"left"}) + 2; D.T(ctx, r3, rx, ryy, {s:rfs, w:800, c:D.INK, a:"left"});
      if (st.hint && !demo.on) D.T(ctx, "↔ glisse le pH", R0, dy0 + 15, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- lectures ---- */
      ro.set(0, eq2 ? "aucune (50 % / 50 %)" : s.sp[best]); ro.set(1, s.sp.map(function(nm, q){ return nm + " " + pct(fr[q]) + " %"; }).join(" · "));
      var near = s.pk.filter(function(v){ return Math.abs(v - p) < 0.06; });
      nt.set(near.length ? "pH ≈ pKa = " + S.fmt(near[0], 2) + " : les deux formes du couple sont à parts égales (≈ 50 % / 50 %)." : "pH − pKa = " + S.fmt(p - s.pk[kq], 2) + " : [" + s.sp[kq + 1] + "]/[" + s.sp[kq] + "] = 10<sup>" + S.fmt(p - s.pk[kq], 2) + "</sup> ≈ " + rtxt + ". " + (p < s.pk[kq] ? "pH < pKa : la forme acide " + s.sp[kq] + " l'emporte sur " + s.sp[kq + 1] + "." : "pH > pKa : la forme basique " + s.sp[kq + 1] + " l'emporte sur " + s.sp[kq] + "."), "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ if (!st.plan.length) plan(); st.dt += dt;
        var tsum = 0, pv = ph.value, found = false, prev = st.plan[0].to; st.pill = null;
        for (var q = 0; q < st.plan.length; q++){ var sg = st.plan[q]; if (st.dt < tsum + sg.d){ var u = (st.dt - tsum) / sg.d; pv = prev + (sg.to - prev) * D.ease(u); if (sg.l) st.pill = sg.l; found = true; break; } tsum += sg.d; prev = sg.to; }
        if (!found){ st.dt = 0; sy.set((+sy.value + 1) % SYS.length); plan(); reseed(); pv = st.plan[0].to; }
        ph.set(Math.round(pv * 100) / 100); }
      /* les entités suivent la composition, une étape de protonation à la fois ; « H⁺ » écrit sur trois entités au plus */
      var s = SYS[+sy.value], f = fractions(s.pk, ph.value), cum = 0, b = [0]; f.forEach(function(v){ cum += v; b.push(cum); });
      var nl = 0; st.P.forEach(function(P0){ if (P0.a && P0.a.lab) nl++; });
      st.P.forEach(function(P0, i){
        if (P0.a){ P0.a.t += dt; if (P0.a.t >= 0.6){ P0.s = P0.a.to; P0.a = null; } return; }
        var r = RANK[i], tgt = 0; while (tgt < f.length - 1 && r > b[tgt + 1]) tgt++;
        if (tgt !== P0.s){ P0.a = {from:P0.s, to:P0.s + (tgt > P0.s ? 1 : -1), t:rnd(i, 9) * -0.25, lab:nl < 1}; if (nl < 1) nl++; }
      });
      render();
    });
    plan(); reseed(); lp.play();
  }
});

var ANT = [
  {nom: "Carbonate de calcium CaCO₃", M: 100, z: 2},
  {nom: "Hydroxyde de magnésium Mg(OH)₂", M: 58, z: 2},
  {nom: "Hydrogénocarbonate de sodium NaHCO₃", M: 84, z: 1},
  {nom: "Hydroxyde d'aluminium Al(OH)₃", M: 78, z: 3}
];
/* ---------- antiacide : comprimé dans un bécher d'acide, suivi pH-métrique (refonte lot K, 13/12/2026) ---------- */
var ANTX = [
  {f:"CaCO_3", cat:"Ca²⁺", eq:"CaCO_3(s) + 2 H_{3}O⁺(aq) → Ca²⁺(aq) + CO_2(g) + 3 H_{2}O(l)", eqc:"CaCO_3 + 2 H_{3}O⁺ → Ca²⁺ + CO_2 + 3 H_{2}O", gaz:true, col:"#1a5fa8"},
  {f:"Mg(OH)_2", cat:"Mg²⁺", eq:"Mg(OH)_2(s) + 2 H_{3}O⁺(aq) → Mg²⁺(aq) + 4 H_{2}O(l)", eqc:"Mg(OH)_2 + 2 H_{3}O⁺ → Mg²⁺ + 4 H_{2}O", gaz:false, col:"#0f7a5c"},
  {f:"NaHCO_3", cat:"Na⁺", eq:"NaHCO_3(s) + H_{3}O⁺(aq) → Na⁺(aq) + CO_2(g) + 2 H_{2}O(l)", eqc:"NaHCO_3 + H_{3}O⁺ → Na⁺ + CO_2 + 2 H_{2}O", gaz:true, col:"#e08a1e"},
  {f:"Al(OH)_3", cat:"Al³⁺", eq:"Al(OH)_3(s) + 3 H_{3}O⁺(aq) → Al³⁺(aq) + 6 H_{2}O(l)", eqc:"Al(OH)_3 + 3 H_{3}O⁺ → Al³⁺ + 6 H_{2}O", gaz:false, col:"#6236c4"}
];
var BKR = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  /* bécher : corps droit, bec verseur, graduations ; renvoie le niveau du liquide */
  X.draw = function(ctx, D, x, y, w, h, lvl, fill, inside){
    var ly = y + h - h * lvl, dk = D.dk(ctx);
    D.shadow(ctx, x + w / 2, y + h + 3, w * 0.55, 5, 0.22);
    ctx.save(); D.rr(ctx, x + 1, y, w - 2, h - 1, 7); ctx.clip();
    if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(x, y, w, h); }); else { ctx.fillStyle = "rgba(248,251,254,.55)"; ctx.fillRect(x, y, w, h); }
    ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly);
    ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(x, ly - 0.5, w, 1.5);
    if (inside) inside(ly);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 6, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 8); ctx.quadraticCurveTo(x, y + h, x + 8, y + h); ctx.lineTo(x + w - 8, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 8); ctx.lineTo(x + w, y);
    ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
    for (var i = 1; i <= 4; i++){ var gy = y + h - i * h / 5.2; D.line(ctx, [[x + 6, gy], [x + (i % 2 ? 14 : 20), gy]], "rgba(19,35,58,.35)", 1); }
    X.shine(ctx, D, [[x + w - 9, y + 12], [x + w - 9, y + h - 16]]);
    return ly;
  };
  return X;
})();
SFA.sim({
  id: "c6-c04-antiacide", ch: "c04", tag: "Dans la vraie vie",
  titre: "Acide gastrique et antiacide : combien de comprimés ?",
  resume: "Un comprimé d'antiacide tombe dans un bécher d'acide chlorhydrique (le modèle de l'estomac) : il consomme les ions oxonium et le pH-mètre voit le pH remonter. Quatre antiacides à comparer.",
  but: "Regarde le comprimé se dissoudre : les ions H₃O⁺ disparaissent dans la loupe (un cation de l'antiacide, Ca²⁺, Mg²⁺…, apparaît à leur place) et la courbe du suivi pH-métrique monte. Attrape le comprimé pour le lâcher toi-même dans le bécher. Change d'antiacide ou de masse : les autres courbes restent en fond pour comparer.",
  aRetenir: "Un antiacide contient une base (CO₃²⁻, HCO₃⁻, HO⁻) qui capte des ions oxonium H₃O⁺ de l'acide. Pour que la solution reste neutre, chaque fois que z ions H₃O⁺ sont consommés, un cation (Ca²⁺, Mg²⁺, Na⁺, Al³⁺) passe en solution. Chaque entité d'antiacide consomme z ions H₃O⁺ (CaCO₃ : 2, Mg(OH)₂ : 2, NaHCO₃ : 1, Al(OH)₃ : 3), donc n(H₃O⁺) consommés = z × m/M. Il reste n = n₀ − z·m/M ions H₃O⁺ et pH = −log([H₃O⁺]/c°). Par gramme, Al(OH)₃ puis Mg(OH)₂ neutralisent le plus.",
  piege: "Neutraliser tout l'acide n'est pas le but : l'estomac a besoin d'un pH acide pour digérer. Le pH remonte lentement au début parce qu'il suit le logarithme de [H₃O⁺] : consommer la moitié des ions ne fait gagner que 0,3. Modèle simplifié : 300 mL d'acide chlorhydrique à pH 1,5, volume constant, CO₂ dégagé, pas de renouvellement de l'acide ; le pH n'est plus calculé au-delà de 3.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true});
    var V = 0.3, PH0 = 1.5, NH0 = Math.pow(10, -PH0) * V * 1000, XM = 900;   /* mmol */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 340 + 10 + 166 + 10 : 10 + 64 + 10 + 320 + 10 + 200 + 10; });
    function stop(){ demo.stop(); }
    var an = k.select("Antiacide", ANT.map(function(a, i){ return [i, a.nom]; }), 0, function(){ stop(); restart(); });
    var m = k.slider("Masse d'antiacide", 50, 900, 10, 250, "mg", function(){ stop(); restart(); });
    var demo = D.demo(k, function(){ restart(); });
    var ro = k.readouts(["n(H₃O⁺) au départ", "H₃O⁺ consommés", "pH final", "H₃O⁺ consommés par gramme"]);
    var nt = k.note("", "");
    var st = {T:0, ph:"wait", t:0, d:0, drag:null, tab:null, hint:true, tried:{}}, G = {};
    function restart(){ st.ph = "wait"; st.t = 0; st.d = 0; st.tab = null; }
    function pH(a, mg){ var nl = NH0 - a.z * mg / a.M; if (nl <= 0) return null; var p = -Math.log10(nl / 1000 / V); return p > 3 ? null : p; }
    function fx(v, d){ return v.toFixed(d).replace(".", ","); }
    c.pointer(function(type, pt){
      var tb = G.tab, on = tb && Math.hypot(pt.x - tb[0], pt.y - tb[1]) < tb[2] + 10 && (st.ph === "wait" || st.ph === "fall");
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; st.hint = false; st.ph = "wait"; st.t = 0; st.tab = [pt.x, pt.y]; }
      if (type === "drag" && st.drag){ st.tab = [pt.x, pt.y]; render(); }
      if (type === "up" && st.drag){ st.drag = false; var g = G.bk;
        if (pt.x > g.x && pt.x < g.x + g.w && pt.y < g.ly + 10){ st.ph = "fall"; st.t = 0; st.fall0 = [D.clamp(pt.x, g.x + 18, g.x + g.w - 18), pt.y]; }
        else { st.tab = null; } }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, ai = +an.value, a = ANT[ai], ax = ANTX[ai];
      var md = m.value * st.d, cons = Math.min(NH0, a.z * md / a.M), p = pH(a, md), pF = pH(a, m.value), consF = Math.min(NH0, a.z * m.value / a.M);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = p === null ? "pH > 3" : "pH = " + fx(p, 2);
      var pc = S.fmt(cons / NH0 * 100, 0) + " %", small = S.fmt(md, 0) + " mg dissous : " + fx(cons, 2) + " mmol de H_{3}O⁺ consommés sur " + fx(NH0, 2) + " (" + pc + ")";
      if (D.tw(ctx, small, 13, 600) > W - 50) small = fx(cons, 2) + " mmol de H_{3}O⁺ consommés sur " + fx(NH0, 2) + " (" + pc + ")";
      if (D.tw(ctx, small, 11.5, 600) > W - 44) small = fx(cons, 2) + " mmol de H_{3}O⁺ consommés (" + pc + ")";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = "antiacide : " + ax.f; if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 >= W) rt = ax.f;
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.GREEN});
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = mob ? 340 : 320; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bw = Math.min(190, (W - 20) * 0.4), bh = Math.min(bw * 0.95, sh - 112), bx = 10 + (W - 20) * 0.3 - bw / 2, by = sy + sh - 16 - 38 - bh;
      /* agitateur magnétique */
      var aw = Math.max(bw + 30, 150), ax0 = bx + bw / 2 - aw / 2, ay = by + bh + 4;
      D.shadow(ctx, ax0 + aw / 2, ay + 38, aw * 0.55, 5, 0.22); D.box(ctx, ax0, ay, aw, 34, "#e6eaf0", 8);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a4252" : "#cfd6df"; D.rr(ctx, ax0 + 6, ay + 3, aw - 12, 5, 2); ctx.fill(); });
      [[0.08, ""], [0.92, ""]].forEach(function(q){ var kx = ax0 + aw * q[0], ky = ay + 21; ctx.fillStyle = D.rad(ctx, kx - 2, ky - 2, 1, 8, [[0, "#ffffff"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 6.5, 0, 6.2832); ctx.fill(); });
      D.T(ctx, "agitateur magnétique", ax0 + aw / 2, ay + 21, {s:11, w:700, c:D.MUT});
      /* bécher + liquide */
      var t0 = st.T, fill = dk ? "rgba(90,140,200,.35)" : "rgba(196,222,244,.75)";
      var tabR = Math.max(9, Math.min(16, 6 + Math.sqrt(m.value) * 0.32)), dissR = tabR * Math.sqrt(Math.max(0, 1 - st.d));
      var ly = BKR.draw(ctx, D, bx, by, bw, bh, 0.68, fill, function(ly){
        /* barreau aimanté qui tourne */
        var cxb = bx + bw / 2, cyb = by + bh - 7, an2 = t0 * 7, L = bw * 0.22;
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8edf3" : "#f4f6fa"; ctx.strokeStyle = dk ? "#9aa6b8" : "#8a95a3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cxb, cyb, Math.abs(Math.cos(an2)) * L + 4, 3.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); });
        /* comprimé au fond qui se dissout, nuage blanc et bulles de CO₂ */
        if ((st.ph === "diss" || st.ph === "hold") && dissR > 0.8){
          var tx = st.fall0 ? st.fall0[0] : bx + bw * 0.4, ty = by + bh - 6 - dissR * 0.5;
          ctx.save(); ctx.globalAlpha = 0.35 * (1 - st.d) + 0.1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(tx, ty - 8, dissR * 2.2, dissR * 1.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
          D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, ty - dissR * 0.5, 0, ty + dissR * 0.5, [[0, "#ffffff"], [1, dk ? "#b9c2cf" : "#cdd4dd"]]); ctx.strokeStyle = dk ? "#7d889a" : "#9aa3ae"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(tx, ty, dissR, dissR * 0.45, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); });
        }
        if (ax.gaz && st.ph === "diss"){ var tx2 = st.fall0 ? st.fall0[0] : bx + bw * 0.4; for (i = 0; i < 14; i++){ var u = (t0 * (0.9 + (i % 4) * 0.15) + i / 14) % 1, yb2 = by + bh - 10 - u * (by + bh - 10 - ly), xb2 = tx2 + Math.sin(i * 2.7 + u * 4) * (6 + u * bw * 0.18); ctx.strokeStyle = dk ? "rgba(230,240,255,.75)" : "rgba(50,70,100,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb2, yb2, 1.5 + (i % 3) * 0.7, 0, 6.2832); ctx.stroke(); } }
      });
      G.bk = {x:bx, y:by, w:bw, ly:ly};
      /* pH-mètre : électrode dans le bécher, câble, boîtier */
      var pw = Math.min(124, (W - 20) * 0.3), ph = 76, px = W - 10 - 14 - pw, py = sy + sh - 16 - ph;
      var exE = bx + bw * 0.82, eTop = by - 34, eBot = by + bh - 26;
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(exE, eTop); ctx.bezierCurveTo(exE, eTop - 26, px + pw * 0.3, py - 50, px + pw * 0.3, py); ctx.stroke(); });
      ctx.fillStyle = D.lin(ctx, exE - 5, 0, exE + 5, 0, [[0, "#3c4652"], [0.5, "#7d8796"], [1, "#2e3640"]]); D.rr(ctx, exE - 5, eTop, 10, (ly - eTop) + 4, 3); ctx.fill();
      ctx.fillStyle = "rgba(220,235,250,.55)"; D.rr(ctx, exE - 5, ly + 2, 10, eBot - ly, 4); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(170,200,230,.9)"; ctx.beginPath(); ctx.arc(exE, eBot - 4, 5, 0, 6.2832); ctx.fill();
      D.box(ctx, px, py, pw, ph, "#e6eaf0", 10);
      D.T(ctx, "pH-mètre", px + 10, py + 13, {s:11, w:800, c:D.MUT, a:"left"});
      D.lcd(ctx, px + 10, py + 24, pw - 20, 40, p === null ? "> 3" : fx(p, 2), 22);
      /* loupe : entités */
      var lr = Math.min(80, (W - 20 - (bx + bw - 10)) * 0.4, (py - sy - 30) / 2), lx = Math.min(px + pw / 2, W - 24 - lr), lyC = sy + 12 + lr + 4;
      if (lr > 34){
        var remain = (NH0 - cons) / NH0, N0 = 8, Nv = N0 * remain, OC = dk ? "#ff6b5e" : "#d63a2f", HC = dk ? "#e9edf3" : "#eef1f5", CC = dk ? "#4fd07a" : "#2fa84f";
        D.line(ctx, [[lx - lr * 0.75, lyC + lr * 0.65], [bx + bw * 0.62, ly + 16]], "rgba(19,35,58,.22)", 1.2, [4, 3]);
        ctx.save(); ctx.beginPath(); ctx.arc(lx, lyC, lr, 0, 6.2832); ctx.fillStyle = dk ? "rgba(60,110,170,.25)" : "rgba(214,232,248,.95)"; ctx.fill(); ctx.clip();
        /* emplacements fixes (centre, 6 puis 10 sur deux cercles), petit tremblé : jamais deux entités l'une sur l'autre */
        var SL = [[0, 0]]; for (i = 0; i < 6; i++) SL.push([0.38 * Math.cos(i * 1.0472 + 0.5), 0.38 * Math.sin(i * 1.0472 + 0.5)]); for (i = 0; i < 10; i++) SL.push([0.72 * Math.cos(i * 0.6283), 0.72 * Math.sin(i * 0.6283)]);
        var clS = [1, 3, 5, 8, 10, 12, 14, 16], hS = [0, 2, 4, 6, 7, 9, 11, 13], jit = lr * 0.05;
        function pos(k, j){ return [lx + SL[k][0] * lr + Math.sin(st.T * (1.1 + (j % 5) * 0.17) + j * 2.3) * jit, lyC + SL[k][1] * lr + Math.cos(st.T * (0.9 + (j % 4) * 0.2) + j * 1.7) * jit]; }
        for (i = 0; i < N0; i++){ var q = pos(clS[i], i); D.raw(ctx, function(){ D.ball(ctx, q[0], q[1], 6, CC); }); }   /* Cl⁻ spectateurs */
        for (i = 0; i < N0; i++){ var al = D.clamp(Nv - i, 0, 1), q2 = pos(hS[i], i + 9); if (al <= 0.02) continue;
          ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ D.ball(ctx, q2[0] - 6.5, q2[1] - 5, 4.4, HC); D.ball(ctx, q2[0] + 6.5, q2[1] - 5, 4.4, HC); D.ball(ctx, q2[0], q2[1], 7.5, OC); D.ball(ctx, q2[0], q2[1] + 7.5, 4.4, HC); }); D.T(ctx, "+", q2[0] + 9, q2[1] + 4, {s:11, w:800, c:D.RED}); ctx.restore(); }
        /* cations de l'antiacide qui apparaissent à la place des H₃O⁺ consommés (1 pour z H₃O⁺) */
        var nCat = (N0 - Nv) / a.z, KC = dk ? "#ffb35c" : "#e08a1e";
        for (i = 0; i < Math.ceil(nCat - 1e-6); i++){ var alc = D.clamp(nCat - i, 0, 1), sk = hS[Math.max(0, N0 - 1 - i * a.z)], q3 = pos(sk, i + 30); ctx.save(); ctx.globalAlpha = alc; D.raw(ctx, function(){ D.ball(ctx, q3[0], q3[1], 8.5, KC); }); D.T(ctx, ax.cat.replace(/^[A-Za-z]+/, ""), q3[0] + 11, q3[1] - 7, {s:11, w:800, c:D.INK, a:"left"}); ctx.restore(); }
        ctx.restore();
        ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx, lyC, lr, 0, 6.2832); ctx.stroke();
        D.tag(ctx, "H_{3}O⁺ : " + Math.round(Nv) + (mob ? "" : " sur " + N0), lx, lyC + lr + 2, {s:mob ? 11 : 12.5, c:D.RED});
        if (W > 320){ D.raw(ctx, function(){ ctx.fillStyle = CC; ctx.beginPath(); ctx.arc(lx - lr + 4, lyC - lr + 6, 5, 0, 6.2832); ctx.fill(); }); D.T(ctx, "Cl⁻", lx - lr + 11, lyC - lr + 6, {s:11, w:700, c:D.MUT, a:"left"}); }
        if (W > 320){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(lx + lr - 34, lyC - lr + 6, 5, 0, 6.2832); ctx.fill(); }); D.T(ctx, ax.cat, lx + lr - 27, lyC - lr + 6, {s:11, w:700, c:D.MUT, a:"left"}); }
      }
      var lab1 = "acide chlorhydrique", lab2 = bw > 170 ? "300 mL · pH initial 1,5" : "300 mL · pH 1,5";
      var lbx = 22, lby = by - 36, lbw = Math.max(D.tw(ctx, lab1, 11, 800), D.tw(ctx, lab2, 11, 700));
      D.line(ctx, [[lbx + 18, lby + 22], [lbx + 18, ly + 14], [bx + 16, ly + 14]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)", 1.2);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#13233a"; ctx.beginPath(); ctx.arc(bx + 16, ly + 14, 2.5, 0, 6.2832); ctx.fill(); });
      var hl = dk ? null : "rgba(255,255,255,.95)"; if (dk) D.raw(ctx, function(){ D.T(ctx, lab1, lbx, lby, {s:11, w:800, c:"#e8eef8", a:"left", halo:"#16243a", hw:5}); D.T(ctx, lab2, lbx, lby + 14, {s:11, w:700, c:"#a8b4c6", a:"left", halo:"#16243a", hw:5}); }); else { D.T(ctx, lab1, lbx, lby, {s:11, w:800, c:D.INK, a:"left", halo:hl, hw:5}); D.T(ctx, lab2, lbx, lby + 14, {s:11, w:700, c:D.MUT, a:"left", halo:hl, hw:5}); }
      /* comprimé : en attente au-dessus du bécher, chute, puis dissolution */
      var hold = [bx + bw * 0.4, sy + 28];
      if (st.ph === "wait" || st.ph === "fall"){
        var tp = st.tab || hold;
        if (st.ph === "fall"){ var f0 = st.fall0 || hold, u2 = D.clamp(st.t / 0.7, 0, 1); tp = [f0[0], D.lerp(f0[1], by + bh - 10, u2 * u2)]; }
        G.tab = [tp[0], tp[1], tabR];
        D.shadow(ctx, tp[0] + 2, tp[1] + tabR * 0.6, tabR, 3, 0.2);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, tp[1] - tabR * 0.5, 0, tp[1] + tabR * 0.5, [[0, "#ffffff"], [1, dk ? "#b9c2cf" : "#d5dbe3"]]); ctx.strokeStyle = dk ? "#7d889a" : "#9aa3ae"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(tp[0], tp[1], tabR, tabR * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.strokeStyle = dk ? "#9aa6b8" : "#b9c0c9"; ctx.beginPath(); ctx.moveTo(tp[0] - tabR * 0.6, tp[1]); ctx.lineTo(tp[0] + tabR * 0.6, tp[1]); ctx.stroke(); });
        var tlab = S.fmt(m.value, 0) + " mg de " + ax.f; if (tp[0] + tabR + 8 + D.tw(ctx, tlab, 11, 800) > lx - lr - 6) tlab = S.fmt(m.value, 0) + " mg";
        if (st.ph === "wait") D.T(ctx, tlab, tp[0] + tabR + 8, tp[1], {s:11, w:800, c:D.INK, a:"left"});
        if (st.ph === "wait" && st.hint && !st.drag) D.T(ctx, tp[0] + tabR + 8 + D.tw(ctx, "attrape le comprimé", 11, 700) > lx - lr - 6 ? "attrape-le" : "attrape le comprimé", tp[0] + tabR + 8, tp[1] + 15, {s:11, w:700, c:D.MUT, a:"left"});
      } else G.tab = null;
      /* ---- suivi pH-métrique : pH = f(masse dissoute) ---- */
      var gy0 = sy + sh + 10, gh = H - gy0 - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var efs = 12.5, eqT = ax.eq; while (efs > 11 && D.tw(ctx, eqT, efs, 800) > W - 44) efs -= 0.5;
      if (D.tw(ctx, eqT, efs, 800) > W - 44){ eqT = ax.eqc; efs = 12.5; while (efs > 11 && D.tw(ctx, eqT, efs, 800) > W - 44) efs -= 0.5; }
      D.T(ctx, eqT, W / 2, gy0 + 17, {s:efs, w:800, c:D.INK});
      var gL = 46, gR = W - 24, gT = gy0 + 40, gB = gy0 + gh - 30;
      function X(v){ return gL + v / XM * (gR - gL); } function Y(v){ return gB - (v - 1) / 2.5 * (gB - gT); }
      ctx.strokeStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.07)"; ctx.lineWidth = 1;
      for (i = 0; i <= 9; i++){ ctx.beginPath(); ctx.moveTo(X(i * 100), gT); ctx.lineTo(X(i * 100), gB); ctx.stroke(); if (!mob || i % 3 === 0) D.T(ctx, String(i * 100), X(i * 100), gB + 10, {s:11, w:600, c:D.MUT}); }
      for (i = 1; i <= 3.5; i += 0.5){ ctx.beginPath(); ctx.moveTo(gL, Y(i)); ctx.lineTo(gR, Y(i)); ctx.stroke(); if (i % 1 === 0) D.T(ctx, String(i), gL - 8, Y(i), {s:11, w:600, c:D.MUT, a:"right"}); }
      D.line(ctx, [[gL, gT - 4], [gL, gB], [gR, gB]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
      D.T(ctx, "pH", gL + 6, gT - 2, {s:11, w:800, c:D.MUT, a:"left"}); D.T(ctx, "masse dissoute (mg)", gR, gB + 22, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[gL, Y(3)], [gR, Y(3)]], dk ? "rgba(200,210,230,.35)" : "rgba(19,35,58,.3)", 1.2, [4, 4]);
      if (p !== null) D.T(ctx, mob ? "limite du modèle" : "pH 3 : limite du modèle", gR - 4, Y(3) - 9, {s:11, w:700, c:D.MUT, a:"right"});
      function curve(aa, mx, col, lw, alpha){ var pts = []; for (var v = 0; v <= mx + 0.01; v += 5){ var pp = pH(aa, v); if (pp === null) break; pts.push([X(v), Y(pp)]); } ctx.save(); ctx.globalAlpha = alpha; D.line(ctx, pts, col, lw); ctx.restore(); return pts; }
      var ends = [];
      ANT.forEach(function(aa, j){ var cc = curve(aa, XM, ANTX[j].col, j === ai ? 2.4 : 1.8, j === ai ? 0.45 : 0.3); ends[j] = cc[cc.length - 1]; });
      var cp = curve(a, md, ax.col, 6, 1);
      if (p !== null) { D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#ffffff"; ctx.beginPath(); ctx.arc(X(md), Y(p), 6, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = ax.col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X(md), Y(p), 6, 0, 6.2832); ctx.stroke(); }
      else if (cp.length){ var tg = mob ? "pH > 3 : hors modèle" : "pH > 3 : presque tout l'acide est neutralisé"; D.tag(ctx, tg, gR - 8 - D.tagW(ctx, tg, {s:11}) / 2, Y(1.22), {s:11, c:D.ORANGE}); }
      /* nom au bout de chaque courbe (Al(OH)₃ à gauche de son bout, les autres à droite) */
      var LSg = mob ? 11 : 12;
      ANT.forEach(function(aa, j){ var e2 = ends[j]; if (!e2) return; var left = j === 3; ctx.save(); ctx.globalAlpha = j === ai ? 1 : 0.6;
        D.T(ctx, ANTX[j].f, e2[0] + (left ? -5 : 5), e2[1] + (left ? 2 : 10), {s:LSg, w:800, c:ANTX[j].col, a:left ? "right" : "left"}); ctx.restore(); });
      /* lectures */
      ro.set(0, fx(NH0, 2) + " mmol"); ro.set(1, fx(consF, 2) + " mmol (" + S.fmt(consF / NH0 * 100, 0) + " %)");
      ro.set(2, pF === null ? "> 3 (hors modèle)" : fx(pF, 2)); ro.set(3, S.fmt(a.z / a.M * 1000, 1) + " mmol/g");
      if (pF === null) nt.set("Avec " + S.fmt(m.value, 0) + " mg de " + a.nom.split(" ").slice(-1)[0] + ", le pH dépasse 3 : presque tout l'acide est neutralisé (au-delà, le modèle ne calcule plus le pH). Un tel excès est inutile.", "warn");
      else nt.set("n(H₃O⁺) consommés = z × m/M = " + a.z + " × " + S.fmt(m.value, 0) + "/" + a.M + " = " + fx(consF, 2) + " mmol. Il en reste " + fx(NH0 - consF, 2) + " mmol dans 0,300 L : pH = −log(" + fx((NH0 - consF) / 1000 / V, 4) + ") = " + fx(pF, 2) + ".", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.t += dt;
      if (st.ph === "wait"){ if (!st.drag && st.t > 0.5){ st.ph = "fall"; st.t = 0; st.fall0 = null; } }
      else if (st.ph === "fall"){ if (st.t > 0.7){ st.ph = "diss"; st.t = 0; if (!st.fall0) st.fall0 = [G.bk.x + G.bk.w * 0.4, 0]; } }
      else if (st.ph === "diss"){ st.d = Math.min(1, st.d + dt / 6.5); if (st.d >= 1){ st.ph = "hold"; st.t = 0; } }
      else if (st.ph === "hold"){ if (st.t > 3.5){ if (demo.on) an.set((+an.value + 1) % ANT.length); restart(); } }
      render();
    });
    lp.play();
  }
});
})();
