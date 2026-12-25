/* Chapitre 5 · Titrages, solutions tampons et pH des sels */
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
function bis(f, lo, hi){ var a = Math.log(lo), b = Math.log(hi), m, i; for (i = 0; i < 90; i++){ m = (a + b) / 2; if (f(Math.exp(m)) > 0) b = m; else a = m; } return Math.exp((a + b) / 2); }
/* titrage : mode "a" = acide HA (pKa) par base forte ; "b" = base B (pKa de BH+) par acide fort. V en mL, c en mol/L. */
function phTit(mode, pKa, Ca, Va, Ct, Vt){
  var Ka = Math.pow(10, -pKa), V = Va + Vt, C = Ca * Va / V, T = Ct * Vt / V;
  if (mode === "a") return -Math.log10(bis(function(h){ return T + h - KW / h - C * Ka / (Ka + h); }, 1e-15, 20));
  return -Math.log10(bis(function(h){ return h + C * h / (Ka + h) - KW / h - T; }, 1e-15, 20));
}
var T1 = [
  {id: "hcl", nom: "Acide fort (HCl) par NaOH", mode: "a", pKa: -7},
  {id: "ac", nom: "Acide éthanoïque (pKa 4,76) par NaOH", mode: "a", pKa: 4.76},
  {id: "hcn", nom: "Acide très faible (pKa 9,2) par NaOH", mode: "a", pKa: 9.2},
  {id: "nh3", nom: "Ammoniac (NH₄⁺/NH₃, pKa 9,25) par HCl", mode: "b", pKa: 9.25}
];
SFA.sim({
  id: "c6-c05-titrage", ch: "c05", tag: "Classique",
  titre: "Courbe de titrage : équivalence et demi-équivalence",
  resume: "Verse la base goutte à goutte dans un acide : suis le pH, repère l'équivalence et lis le pKa à la demi-équivalence.",
  but: "Choisis l'acide ou la base, ses concentrations, puis fais glisser le volume versé (ou clique sur la courbe). Repère V_eq et le pH à V_eq / 2.",
  aRetenir: "À l'équivalence, les réactifs ont été mélangés dans les proportions de l'équation : n(titrant versé) = n(titré) soit c_t·V_eq = c_a·V_a. Pour un acide faible titré par une base forte, le pH à la demi-équivalence est égal au pKa, et le pH à l'équivalence est supérieur à 7.",
  piege: "L'équivalence n'est pas toujours à pH 7 : acide faible + base forte → pH > 7 (la base conjuguée A⁻ est une base) ; base faible + acide fort → pH < 7. Elle n'est à 7 que pour un acide fort et une base forte.",
  build: function(k, S){
    var c = k.canvas(480), P = S.draw.palette, H = window.C6;
    var sc = k.select("Titrage", T1.map(function(t, i){ return [i, t.nom]; }), 1);
    var ca = k.slider("Concentration du titré", 0.01, 0.5, 0.01, 0.1, "mol/L");
    var va = k.slider("Volume du titré", 10, 50, 1, 20, "mL");
    var ct = k.slider("Concentration du titrant", 0.01, 0.5, 0.01, 0.1, "mol/L");
    var xv = k.slider("Volume de titrant versé (en V_eq)", 0, 2, 0.01, 0.5, "× V_eq");
    var ro = k.readouts(["V versé", "pH", "V_eq", "pH à V_eq"]);
    var nt = k.note("", "ok");
    var ax0 = null;
    c.pointer(function(t, p){ if (t === "move" || t === "up" || !ax0) return; var Veq = ca.value * va.value / ct.value, v = ax0.ix(p.x); xv.set(Math.max(0, Math.min(2, Math.round(v / Veq * 100) / 100))); k.redraw(); });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var s = T1[sc.value], Veq = ca.value * va.value / ct.value, vt = xv.value * Veq, ctx0 = c.ctx;
      /* scène : burette, erlenmeyer à l'indicateur universel, pH-mètre */
      var ph0 = phTit(s.mode, s.pKa, ca.value, va.value, ct.value, vt), bx0 = 70, lev = Math.max(0, 1 - vt / (2.0 * Math.max(Veq, 1) * 1.0));
      ctx0.save(); S.draw.rrect(c, bx0 - 7, 10, 14, 90, 4); ctx0.fillStyle = "rgba(255,255,255,.7)"; ctx0.fill(); ctx0.clip(); ctx0.fillStyle = "rgba(120,170,230,.55)"; ctx0.fillRect(bx0 - 7, 10 + 90 * (1 - lev), 14, 90 * lev); ctx0.restore();
      ctx0.strokeStyle = "#5b6e86"; ctx0.lineWidth = 1.8; S.draw.rrect(c, bx0 - 7, 10, 14, 90, 4); ctx0.stroke(); S.draw.line(c, bx0, 100, bx0, 110, "#5b6e86", 3);
      S.draw.text(c, "titrant " + S.fmt(ct.value, 2) + " mol/L", bx0 + 20, 20, {size: 10.5, color: P.grey, align: "left"}); S.draw.text(c, S.fmt(vt, 2) + " mL versés", bx0 + 20, 36, {size: 12.5, color: P.ink, align: "left", weight: 800});
      H.glass(c, "flask", bx0 - 50, 112, 100, 84, {level: 0.55, color: (function(){ var m = H.phColor(Math.max(0, Math.min(14, ph0))).match(/\d+/g); return m.map(Number); })(), alpha: 0.9, shine: true});
      S.draw.text(c, "indicateur universel", bx0, 208, {size: 10.5, color: P.grey});
      S.draw.display(c, S.fmt(ph0, 2), c.W - 70, 62, {w: 112, h: 52, caption: "pH-mètre", size: 22});
      S.draw.text(c, "V_eq = " + S.fmt(Veq, 2) + " mL", c.W - 70, 104, {size: 12, color: P.green, weight: 800});
      var ax = S.draw.axes(c, {x0: 0, x1: 2 * Veq, y0: 0, y1: 14, stepY: 2, xl: "V titrant / mL", yl: "pH", t: 230, b: 34}); ax0 = ax;
      S.draw.fn(c, ax, function(x){ return phTit(s.mode, s.pKa, ca.value, va.value, ct.value, x); }, P.acc, 3);
      var phEq = phTit(s.mode, s.pKa, ca.value, va.value, ct.value, Veq), phHalf = phTit(s.mode, s.pKa, ca.value, va.value, ct.value, Veq / 2);
      S.draw.line(c, ax.X(Veq), ax.T, ax.X(Veq), ax.B, P.green, 1.4, [5, 4]);
      S.draw.dot(c, ax.X(Veq), ax.Y(phEq), 5, P.green);
      S.draw.text(c, "équivalence", ax.X(Veq) + 6, ax.T + 12, {size: 12, color: P.green, align: "left"});
      var weak = s.pKa > 1;
      if (weak){ S.draw.dot(c, ax.X(Veq / 2), ax.Y(phHalf), 5, P.amber); S.draw.text(c, "V_eq/2", ax.X(Veq / 2), ax.Y(phHalf) + (s.mode === "a" ? 16 : -16), {size: 12, color: P.amber}); }
      var ph = phTit(s.mode, s.pKa, ca.value, va.value, ct.value, vt);
      S.draw.dot(c, ax.X(vt), ax.Y(ph), 6, P.red);
      ro.set(0, S.fmt(vt, 2) + " mL"); ro.set(1, S.fmt(ph, 2)); ro.set(2, S.fmt(Veq, 2) + " mL"); ro.set(3, S.fmt(phEq, 2));
      var msg;
      if (Math.abs(xv.value - 1) < 0.005) msg = "Équivalence : pH = " + S.fmt(phEq, 2) + (Math.abs(phEq - 7) > 0.3 ? " (≠ 7 : l'espèce formée est une base ou un acide faible)." : " : solution neutre.");
      else if (weak && Math.abs(xv.value - 0.5) < 0.005) msg = "Demi-équivalence : pH = " + S.fmt(phHalf, 2) + " ≈ pKa = " + S.fmt(s.pKa, 2) + " : [acide] = [base].";
      else msg = xv.value < 1 ? "Avant l'équivalence, le titré est encore en excès." : "Après l'équivalence, c'est le titrant qui est en excès.";
      nt.set(msg, "ok");
    });
  }
});

/* ---------- choix d'un indicateur ---------- */
var IND = [
  {nom: "Hélianthine (méthylorange)", lo: 3.1, hi: 4.4, c1: [214, 40, 40], c2: [245, 197, 24], t1: "rouge", t2: "jaune"},
  {nom: "Rouge de méthyle", lo: 4.4, hi: 6.2, c1: [214, 40, 40], c2: [245, 197, 24], t1: "rouge", t2: "jaune"},
  {nom: "Bleu de bromothymol", lo: 6.0, hi: 7.6, c1: [245, 197, 24], c2: [40, 90, 200], t1: "jaune", t2: "bleu"},
  {nom: "Rouge de phénol", lo: 6.8, hi: 8.4, c1: [245, 197, 24], c2: [214, 40, 40], t1: "jaune", t2: "rouge"},
  {nom: "Phénolphtaléine", lo: 8.2, hi: 10.0, c1: [240, 240, 240], c2: [233, 30, 140], t1: "incolore", t2: "rose"}
];
SFA.sim({
  id: "c6-c05-indicateur", ch: "c05", tag: "Classique",
  titre: "Quel indicateur coloré choisir ?",
  resume: "Verse le titrant dans l'erlenmeyer, regarde l'indicateur changer de couleur et compare son virage à l'équivalence.",
  but: "Choisis le titrage puis l'indicateur. Fais glisser le point sur la courbe (ou le curseur) pour verser le titrant : la couleur de l'erlenmeyer suit le pH. Vérifie l'erreur sur V_eq. Compare, pour chaque titrage, les indicateurs adaptés (erreur < 0,5 %) et ceux qui ne conviennent pas.",
  aRetenir: "Un bon indicateur a une zone de virage qui contient le pH à l'équivalence, dans le saut de pH. Le volume lu au virage (pH du milieu de la zone) est alors égal à V_eq à 0,5 % près. Titrage acide faible/base forte : phénolphtaléine ; base faible/acide fort : rouge de méthyle ou hélianthine ; fort/fort : presque tous conviennent.",
  piege: "Le virage n'est pas l'équivalence : l'indicateur change de couleur sur une zone de pH d'environ 2 unités. Si cette zone est loin du pH à l'équivalence, la couleur change trop tôt (ou ne change pas), et le dosage est faux. Un acide très faible (pKa ≈ 9 ou plus) ne donne aucun saut net : aucun indicateur n'est précis. Concentrations : 0,100 mol/L ; volume du titré : 20,0 mL.",
  build: function(k, S){
    var c = k.canvas(500), P = S.draw.palette, H = window.C6;
    var sc = k.select("Titrage", T1.slice(0, 4).map(function(t, i){ return [i, t.nom]; }), 1);
    var ii = k.select("Indicateur", IND.map(function(t, i){ return [i, t.nom + " (" + t.lo + "–" + t.hi + ")"]; }), 4);
    var vt = k.slider("Volume de titrant versé", 0, 40, 0.05, 10, "mL");
    var ro = k.readouts(["pH", "Couleur de l'indicateur", "V au virage (milieu de zone)", "Erreur sur V_eq"]);
    var nt = k.note("", "ok");
    var tdrop = -9;
    function f(s, v){ return phTit(s.mode, s.pKa, 0.1, 20, 0.1, v); }
    function color(I, ph){ var t = Math.max(0, Math.min(1, (ph - I.lo) / (I.hi - I.lo))); return [0, 1, 2].map(function(j){ return Math.round(I.c1[j] + (I.c2[j] - I.c1[j]) * t); }); }
    function veqCross(s, pT){ var a = 0, b = 40, up = s.mode === "a", m, i; if ((f(s, a) - pT) * (f(s, b) - pT) > 0) return null;
      for (i = 0; i < 70; i++){ m = (a + b) / 2; var v = f(s, m) - pT; if ((v > 0) === up) b = m; else a = m; } return (a + b) / 2; }
    var geo = {};
    c.pointer(function(type, p){ if (type === "move" || type === "up" || !geo.ax) return; if (p.y < geo.ax.T - 14) return; vt.set(Math.round(Math.max(0, Math.min(40, geo.ax.ix(p.x))) * 20) / 20); k.redraw(); });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var s = T1[sc.value], I = IND[ii.value], ctx = c.ctx;
      var ph = f(s, vt.value), col = color(I, ph), acidCurve = s.mode === "a";
      /* burette + erlenmeyer */
      var bx = 106, level = 1 - vt.value / 40;
      ctx.save(); S.draw.rrect(c, bx - 7, 12, 14, 84, 4); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill(); ctx.clip(); ctx.fillStyle = "rgba(120,170,230,.55)"; ctx.fillRect(bx - 7, 12 + 84 * (1 - level), 14, 84 * level); ctx.restore();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.8; S.draw.rrect(c, bx - 7, 12, 14, 84, 4); ctx.stroke(); S.draw.line(c, bx, 96, bx, 106, "#5b6e86", 3);
      for (var q = 0; q <= 4; q++) S.draw.line(c, bx + 7, 12 + q * 21, bx + 12, 12 + q * 21, "#5b6e86", 1);
      S.draw.text(c, "burette", bx - 38, 22, {size: 10.5, color: P.grey}); S.draw.text(c, S.fmt(vt.value, 1) + " mL", bx - 38, 36, {size: 11, color: P.ink, weight: 800});
      var fw = 100, fh = 86, fx = bx - fw / 2 - 2, fy = 112;
      H.glass(c, "flask", fx, fy, fw, fh, {level: 0.55, color: col, alpha: 0.9, shine: true, inside: function(top){ ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(fx, top, fw, 4); }});
      S.draw.text(c, "titré + indicateur", fx + fw / 2, fy + fh + 14, {size: 10.5, color: P.grey});
      /* nuancier de l'indicateur */
      var gx0 = 196, gx1 = c.W - 18, gy = 126;
      for (var i = 0; i < 60; i++){ ctx.fillStyle = "rgb(" + color(I, I.lo - 1.2 + (I.hi - I.lo + 2.4) * i / 59).join(",") + ")"; ctx.fillRect(gx0 + (gx1 - gx0) * i / 60, gy, (gx1 - gx0) / 60 + 1, 22); }
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.5; S.draw.rrect(c, gx0, gy, gx1 - gx0, 22, 4); ctx.stroke();
      var gp = function(v){ return gx0 + (gx1 - gx0) * (v - (I.lo - 1.2)) / (I.hi - I.lo + 2.4); };
      S.draw.text(c, I.nom, gx0, gy - 14, {size: 12.5, color: P.ink, align: "left", weight: 800});
      S.draw.text(c, "zone de virage " + I.lo + " – " + I.hi, gx0, gy + 40, {size: 11, color: P.grey, align: "left"});
      var mx = Math.max(gx0, Math.min(gx1, gp(ph))); ctx.save(); ctx.fillStyle = P.ink; ctx.beginPath(); ctx.moveTo(mx, gy - 2); ctx.lineTo(mx - 6, gy - 11); ctx.lineTo(mx + 6, gy - 11); ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.display(c, S.fmt(ph, 2), gx1 - 52, 66, {w: 104, h: 46, caption: "pH", size: 20});
      /* courbe */
      var ax = S.draw.axes(c, {x0: 0, x1: 40, y0: 0, y1: 14, stepX: 5, stepY: 2, xl: "V / mL", yl: "pH", t: 232, b: 34}); geo.ax = ax;
      var zg = ctx.createLinearGradient(0, ax.Y(I.hi), 0, ax.Y(I.lo)); zg.addColorStop(0, "rgb(" + I.c2.join(",") + ")"); zg.addColorStop(1, "rgb(" + I.c1.join(",") + ")");
      ctx.save(); ctx.globalAlpha = 0.38; ctx.fillStyle = zg; ctx.fillRect(ax.L, ax.Y(I.hi), ax.R - ax.L, ax.Y(I.lo) - ax.Y(I.hi)); ctx.restore();
      S.draw.text(c, "zone de virage", ax.R - 6, ax.Y((I.lo + I.hi) / 2), {size: 11, color: P.ink, align: "right"});
      S.draw.fn(c, ax, function(x){ return f(s, x); }, P.acc, 3);
      S.draw.line(c, ax.X(20), ax.T, ax.X(20), ax.B, P.green, 1.4, [5, 4]); S.draw.text(c, "V_eq = 20 mL", ax.X(20) + 4, ax.B - 10, {size: 11, color: P.green, align: "left"});
      var pT = (I.lo + I.hi) / 2, vv = veqCross(s, pT), err = vv === null ? null : (vv - 20) / 20 * 100;
      if (vv !== null){ S.draw.line(c, ax.X(vv), ax.T, ax.X(vv), ax.B, P.red, 1.3, [2, 3]); S.draw.label(c, "virage " + S.fmt(vv, 1), ax.X(vv), ax.T + 8, {color: P.red, size: 10.5}); }
      S.draw.dot(c, ax.X(vt.value), ax.Y(ph), 7.5, P.red);
      var cname = ph <= I.lo ? I.t1 : ph >= I.hi ? I.t2 : "teinte intermédiaire";
      if (!acidCurve){ var tmp = cname; }
      ro.set(0, S.fmt(ph, 2)); ro.set(1, cname); ro.set(2, vv === null ? "ne vire jamais" : S.fmt(vv, 2) + " mL"); ro.set(3, err === null ? "—" : (err > 0 ? "+" : "") + S.fmt(err, 1) + " %");
      if (vv === null) nt.set("Le pH du milieu de la zone de virage (" + S.fmt(pT, 2) + ") n'est jamais traversé pendant ce titrage : l'indicateur garde la même couleur du début à la fin et ne signale rien.", "warn");
      else if (Math.abs(err) <= 0.5) nt.set("Indicateur adapté : le virage a lieu à " + S.fmt(vv, 2) + " mL, à " + S.fmt(Math.abs(err), 1) + " % de V_eq = 20,00 mL.", "ok");
      else nt.set("Indicateur inadapté : le virage a lieu à " + S.fmt(vv, 2) + " mL, soit " + S.fmt(Math.abs(err), 0) + " % d'erreur sur V_eq = 20,00 mL.", "warn");
    });
  }
});

/* ---------- solution tampon ---------- */
var TAM = [
  {nom: "Éthanoïque / éthanoate", pKa: 4.76, a: "CH₃COOH", b: "CH₃COO⁻"},
  {nom: "Dihydrogénophosphate / hydrogénophosphate", pKa: 7.20, a: "H₂PO₄⁻", b: "HPO₄²⁻"},
  {nom: "Ion ammonium / ammoniac", pKa: 9.25, a: "NH₄⁺", b: "NH₃"},
  {nom: "Acide carbonique / hydrogénocarbonate", pKa: 6.35, a: "H₂CO₃", b: "HCO₃⁻"}
];
SFA.sim({
  id: "c6-c05-tampon", ch: "c05", tag: "Graphes",
  titre: "Solution tampon contre eau pure",
  resume: "Ajoute de l'acide ou de la base à un tampon et à de l'eau pure : compare les variations de pH.",
  but: "Choisis le couple, la concentration totale et le rapport base/acide. Ajoute HCl ou NaOH (100 mL de solution) et compare à l'eau pure. Augmente ensuite la quantité ajoutée jusqu'à dépasser la capacité du tampon.",
  aRetenir: "Un tampon contient un acide faible et sa base conjuguée en quantités comparables : pH = pKa + log([base]/[acide]). L'ajout d'un peu d'acide ou de base ne change presque pas le pH : l'acide ajouté est consommé par la base du tampon, et inversement. Efficacité maximale pour pH ≈ pKa (rapport entre 0,1 et 10).",
  piege: "Un tampon n'empêche pas tout changement de pH : il l'atténue, tant qu'il reste de la base (pour absorber un acide) ou de l'acide (pour absorber une base). Une fois la réserve épuisée, le pH s'effondre comme dans l'eau.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, H = window.C6;
    var sy = k.select("Couple du tampon", TAM.map(function(t, i){ return [i, t.nom + " (pKa " + t.pKa + ")"]; }), 0);
    var ct = k.slider("Concentration totale", 0.02, 0.5, 0.01, 0.1, "mol/L");
    var rt = k.slider("log([base]/[acide])", -1, 1, 0.1, 0, "");
    var ty = k.seg("Ajout", [["h", "HCl (acide)"], ["o", "NaOH (base)"]], "h");
    var ad = k.slider("Quantité ajoutée (dans 100 mL)", 0, 20, 0.5, 2, "mmol");
    var ro = k.readouts(["pH initial", "pH après ajout", "pH de l'eau après ajout", "Réserve restante"]);
    var nt = k.note("", "ok");
    var V = 0.1;
    function phT(s, nA, nB, delta){ var Ka = Math.pow(10, -s.pKa), C = (nA + nB) / 1000 / V, nb = nB / 1000 / V + delta / 1000 / V;
      return -Math.log10(bis(function(h){ return nb + h - KW / h - C * Ka / (Ka + h); }, 1e-15, 20)); }
    function phW(delta){ var d = delta / 1000 / V; return -Math.log10(bis(function(h){ return d + h - KW / h; }, 1e-15, 20)); }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var s = TAM[sy.value], tot = ct.value * V * 1000, r = Math.pow(10, rt.value), nA = tot / (1 + r), nB = tot - nA, sg = ty.value === "h" ? -1 : 1;
      /* deux béchers : tampon et eau pure, à l'indicateur universel, avant/après ajout */
      var pT0 = phT(s, nA, nB, 0), pT1 = phT(s, nA, nB, sg * ad.value), pW1 = phW(sg * ad.value), cc0 = c.ctx;
      function rgbOf(p){ return H.phColor(Math.max(0, Math.min(14, p))).match(/\d+/g).map(Number); }
      var half = c.W / 2;
      [[half / 2, "Tampon", pT0, pT1, P.green], [half + half / 2, "Eau pure", 7, pW1, P.grey]].forEach(function(b2){
        var bx2 = b2[0] - 40;
        H.glass(c, "beaker", bx2, 52, 80, 84, {level: 0.7, color: rgbOf(b2[3]), alpha: 0.88, shine: true});
        S.draw.text(c, b2[1], b2[0], 20, {size: 13, color: b2[4], weight: 800});
        S.draw.display(c, S.fmt(b2[3], 2), b2[0], 168, {w: 96, h: 44, caption: "pH après ajout", size: 18});
        S.draw.text(c, "avant : " + S.fmt(b2[2], 2), b2[0], 40, {size: 11, color: P.grey});
      });
      S.draw.text(c, "+ " + S.fmt(ad.value, 1) + " mmol " + (sg < 0 ? "HCl" : "NaOH"), c.W / 2, 90, {size: 12, color: P.red, weight: 800, bg: "rgba(255,255,255,.9)"});
      var ax = S.draw.axes(c, {x0: 0, x1: 20, y0: 0, y1: 14, stepX: 2, stepY: 2, xl: "ajouté / mmol", yl: "pH", t: 220, b: 34});
      S.draw.fn(c, ax, function(x){ return phT(s, nA, nB, sg * x); }, P.green, 3);
      S.draw.fn(c, ax, function(x){ return phW(sg * x); }, P.grey, 2.2, [6, 4]);
      S.draw.text(c, "— tampon", ax.L + 56, ax.T + 10, {size: 12, color: P.green, align: "left"});
      S.draw.text(c, "- - eau pure", ax.L + 56, ax.T + 28, {size: 12, color: P.grey, align: "left"});
      var p0 = phT(s, nA, nB, 0), p1 = phT(s, nA, nB, sg * ad.value), pw = phW(sg * ad.value);
      S.draw.dot(c, ax.X(ad.value), ax.Y(p1), 6, P.green); S.draw.dot(c, ax.X(ad.value), ax.Y(pw), 6, P.grey);
      var res = sg < 0 ? nB : nA;
      ro.set(0, S.fmt(p0, 2)); ro.set(1, S.fmt(p1, 2)); ro.set(2, S.fmt(pw, 2)); ro.set(3, S.fmt(Math.max(0, res - ad.value), 2) + " mmol de " + (sg < 0 ? s.b : s.a));
      var over = ad.value > res;
      nt.set(over ? "Capacité dépassée : tu as ajouté plus (" + S.fmt(ad.value, 1) + " mmol) que la réserve (" + S.fmt(res, 1) + " mmol de " + (sg < 0 ? s.b : s.a) + "). Le pH chute comme dans l'eau." : "Variation du tampon : ΔpH = " + S.fmt(p1 - p0, 2) + ", contre " + S.fmt(pw - 7, 2) + " pour l'eau pure.", over ? "warn" : "ok");
    });
  }
});

/* ---------- pH des sels : spatule, bécher à l'indicateur universel, pH-mètre (refonte lot K2, v2 25/12/2026) ---------- */
var CARB = [6.35, 10.33], PHOS = [2.15, 7.20, 12.35];
var SELS = [
  {nom: "NaCl", cat: 1, an: 1, sys: [], eq: "Na⁺ et Cl⁻ ne réagissent pas avec l'eau", ion: "aucun : Na⁺ et Cl⁻ sont spectateurs", ik: 0, txt: "Cl⁻ est la base conjuguée d'un acide fort (il ne capte pas de proton) et Na⁺ n'a pas de propriété acide-base : ce sont des ions spectateurs, pH = 7."},
  {nom: "CH₃COONa (éthanoate de sodium)", cat: 1, an: 0, sys: [{pk: [4.76], q0: 0}], eq: "CH_{3}COO⁻ + H_{2}O ⇌ CH_{3}COOH + HO⁻", ion: "CH₃COO⁻ (base)", ik: 1, txt: "L'ion éthanoate est la base conjuguée d'un acide faible (pKa 4,76) : CH₃COO⁻ + H₂O ⇌ CH₃COOH + HO⁻ → pH > 7."},
  {nom: "NH₄Cl (chlorure d'ammonium)", cat: 0, an: 1, sys: [{pk: [9.25], q0: 1}], eq: "NH_{4}⁺ + H_{2}O ⇌ NH_{3} + H_{3}O⁺", ion: "NH₄⁺ (acide)", ik: -1, txt: "L'ion ammonium est un acide faible (pKa 9,25) : NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → pH < 7."},
  {nom: "NaF (fluorure de sodium)", cat: 1, an: 0, sys: [{pk: [3.17], q0: 0}], eq: "F⁻ + H_{2}O ⇌ HF + HO⁻", ion: "F⁻ (base très faible)", ik: 1, txt: "F⁻ est la base conjuguée de HF (pKa 3,17), une base très faible : solution basique, moins que l'éthanoate à la même concentration."},
  {nom: "Na₂CO₃ (carbonate de sodium)", cat: 2, an: 0, sys: [{pk: CARB, q0: 0}], eq: "CO_{3}²⁻ + H_{2}O ⇌ HCO_{3}⁻ + HO⁻", ion: "CO₃²⁻ (base)", ik: 1, txt: "CO₃²⁻ est la base d'un couple de pKa 10,33 : base assez forte, pH nettement > 7."},
  {nom: "NaHCO₃ (hydrogénocarbonate de sodium)", cat: 1, an: 0, sys: [{pk: CARB, q0: 0}], eq: "2 HCO_{3}⁻ ⇌ H_{2}CO_{3} + CO_{3}²⁻", ion: "HCO₃⁻ (ampholyte)", rp: "HCO₃⁻ + HCO₃⁻ (ampholyte)", ik: 1, txt: "HCO₃⁻ est un ampholyte : acide du couple HCO₃⁻/CO₃²⁻ (10,33), base du couple H₂CO₃/HCO₃⁻ (6,35). pH ≈ ½(6,35 + 10,33) = 8,34, presque indépendant de la concentration tant que la solution n'est pas trop diluée."},
  {nom: "NaH₂PO₄ (dihydrogénophosphate de sodium)", cat: 1, an: 0, sys: [{pk: PHOS, q0: 0}], eq: "2 H_{2}PO_{4}⁻ ⇌ H_{3}PO_{4} + HPO_{4}²⁻", ion: "H₂PO₄⁻ (ampholyte)", rp: "H₂PO₄⁻ + H₂PO₄⁻ (ampholyte)", ik: -1, txt: "H₂PO₄⁻ est un ampholyte : pH ≈ ½(2,15 + 7,20) = 4,68 (légèrement acide) tant que la solution n'est pas trop diluée : à 10⁻³ mol/L, l'écart dépasse 0,4 unité."},
  {nom: "Na₂HPO₄ (hydrogénophosphate de sodium)", cat: 2, an: 0, sys: [{pk: PHOS, q0: 0}], eq: "2 HPO_{4}²⁻ ⇌ H_{2}PO_{4}⁻ + PO_{4}³⁻", ion: "HPO₄²⁻ (ampholyte)", rp: "HPO₄²⁻ + HPO₄²⁻ (ampholyte)", ik: 1, txt: "HPO₄²⁻ est un ampholyte : pH ≈ ½(7,20 + 12,35) = 9,78 (basique) tant que la solution n'est pas trop diluée : à 10⁻³ mol/L, l'écart dépasse 0,4 unité."},
  {nom: "CH₃COONH₄ (éthanoate d'ammonium)", cat: 0, an: 0, sys: [{pk: [9.25], q0: 1}, {pk: [4.76], q0: 0}], eq: "NH_{4}⁺ + CH_{3}COO⁻ ⇌ NH_{3} + CH_{3}COOH", ion: "NH₄⁺ (acide) et CH₃COO⁻ (base)", rp: "NH₄⁺ (acide) + CH₃COO⁻ (base)", ik: 0, txt: "NH₄⁺ (acide, pKa 9,25) et CH₃COO⁻ (base, pKa 4,76) se compensent presque : pH ≈ ½(4,76 + 9,25) = 7,0."}
];
var SDEMO = [1, 2, 0, 4, 5, 6, 7, 8];   /* basique, acide, neutre, puis les autres (NaF reste dans la liste) */
function frac(pk, ph){ var t = [1], i, cum = 0, s = 1; for (i = 0; i < pk.length; i++){ cum += pk[i]; t.push(Math.pow(10, (i + 1) * ph - cum)); s += t[i + 1]; } return t.map(function(x){ return x / s; }); }
function phSel(sel, c){
  if (!(c > 0)) return 7;
  return -Math.log10(bis(function(h){
    var ph = -Math.log10(h), q = sel.cat * c - sel.an * c, i, j;
    sel.sys.forEach(function(sy){ var f = frac(sy.pk, ph); for (j = 0; j < f.length; j++) q += c * (sy.q0 - j) * f[j]; });
    return q + h - KW / h;
  }, 1e-15, 20));
}
/* couleur de l'indicateur universel ; soft : mélangée de blanc (règle moins saturée) */
function phCol5(p, soft){ var st = [[0, [220, 40, 40]], [3, [235, 110, 40]], [5, [240, 200, 50]], [7, [90, 170, 90]], [9, [60, 150, 170]], [11, [70, 90, 190]], [14, [110, 50, 150]]], out = st[6][1]; p = Math.max(0, Math.min(14, p));
  for (var i = 1; i < st.length; i++) if (p <= st[i][0]){ var u = (p - st[i - 1][0]) / (st[i][0] - st[i - 1][0]); out = st[i - 1][1].map(function(v, j){ return Math.round(v + (st[i][1][j] - v) * u); }); break; }
  return soft ? out.map(function(v){ return Math.round(v + (255 - v) * soft); }) : out; }
function fx5(v, d){ var s = Math.abs(v).toFixed(d).replace(".", ","); return (v < 0 && +s.replace(",", ".") !== 0 ? "−" : "") + s; }
function sci5(x, d){ if (!(x > 0)) return fx5(x, d); var e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e); if (m >= 10 - 0.5 * Math.pow(10, -d)){ m /= 10; e++; } return e === 0 ? fx5(m, d) : fx5(m, d) + "·10" + String(e).replace("-", "⁻").replace(/\d/g, function(q){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+q]; }); }
/* grain de sel irrégulier, sans contour */
function grain5(ctx, x, y, r, seed, dk){ ctx.beginPath(); for (var j = 0; j < 6; j++){ var a = j / 6 * 6.2832 + seed, rr = r * (0.7 + 0.45 * Math.abs(Math.sin(seed * 7.3 + j * 2.1))); if (j) ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath();
  ctx.fillStyle = dk ? "#e8eef6" : "#f7f9fb"; ctx.fill(); ctx.fillStyle = dk ? "rgba(120,140,170,.35)" : "rgba(120,135,160,.28)"; ctx.beginPath(); ctx.arc(x + r * 0.25, y + r * 0.25, r * 0.45, 0, 6.2832); ctx.fill(); }
SFA.sim({
  id: "c6-c05-sels", ch: "c05", tag: "Original",
  titre: "Le pH d'un sel dissous : acide, neutre ou basique ?",
  resume: "Verse une spatule de sel dans l'eau : l'indicateur universel change de couleur et le pH-mètre quitte 7,00. Quel ion réagit avec l'eau ?",
  but: "Regarde la spatule verser le sel dans l'eau (avec un peu d'indicateur universel) : pendant la dissolution, la couleur change et le pH-mètre quitte 7,00. L'ion qui réagit avec l'eau s'affiche avec son équation (pour un ampholyte ou l'éthanoate d'ammonium, la réaction prépondérante a lieu entre les ions du sel). Attrape la spatule pour verser toi-même. Change de sel et de concentration.",
  aRetenir: "Un sel se dissocie en ions ; ceux qui sont l'acide ou la base d'un couple faible réagissent avec l'eau. Anion d'un acide faible (CH₃COO⁻, F⁻, CO₃²⁻) → HO⁻ formés, solution basique ; cation d'une base faible (NH₄⁺) → H₃O⁺ formés, solution acide ; ions d'un acide et d'une base forts (Na⁺, Cl⁻) → neutre. Un ampholyte (HCO₃⁻, H₂PO₄⁻…) a un pH ≈ ½(pKa₁ + pKa₂), presque indépendant de c tant que la solution n'est pas trop diluée (vrai pour HCO₃⁻ ; pour les phosphates, l'écart dépasse 0,4 unité à 10⁻³ mol/L).",
  piege: "« Sel » ne veut pas dire « neutre » : seul un sel d'acide fort et de base forte l'est. Le bicarbonate de soude (NaHCO₃) est basique (pH ≈ 8,3), le carbonate de sodium plus encore. Calcul exact (modèle idéal, 25 °C, volume constant) ; les pKa sont arrondis. Pendant la dissolution, le pH est calculé pour la quantité déjà dissoute.",
  build: function(k, S){
    var D = LABC, c = k.canvas(560, {studio:true});
    c.nightMap = {"rgba(200,215,235,.45)":"rgba(200,215,235,.45)", "rgba(230,240,255,1)":"rgba(230,240,255,1)", "#e8eef8":"#e8eef8"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 300 + 10 + 132 + 10 : 10 + 64 + 10 + 310 + 10 + 132 + 10; });
    function stop(){ demo.stop(); }
    var se = k.select("Sel", SELS.map(function(s, i){ return [i, s.nom]; }), 1, function(){ stop(); restart(); });
    var pc = k.slider("pc (c = 10^−pc mol/L)", 0.5, 3, 0.1, 1, "", function(){ stop(); });
    var iu = k.toggle("Indicateur universel dans l'eau", true, stop);
    var demo = D.demo(k, function(){ st.di = 0; se.set(SDEMO[0]); restart(); });
    var ro = k.readouts(["Concentration", "pH", "Caractère", "Réaction acide-base"]);
    var nt = k.note("", "");
    var st = {T:0, ph:"in", t:0, td:0, d:0, drag:null, sp:null, hint:true, auto:true, di:0}, G = {};
    function restart(){ st.ph = "in"; st.t = 0; st.td = 0; st.d = 0; st.sp = null; st.auto = true; st.pour = null; }
    c.pointer(function(type, pt){
      var g = G.spat, on = g && Math.hypot(pt.x - g[0], pt.y - g[1]) < 40 && (st.ph === "wait" || st.ph === "move" || st.ph === "in");
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; st.hint = false; st.ph = "wait"; st.t = 0; st.sp = [pt.x, pt.y]; }
      if (type === "drag" && st.drag){ st.sp = [pt.x, pt.y]; render(); }
      if (type === "up" && st.drag){ st.drag = false; var b = G.bk;
        if (pt.x > b.x - 20 && pt.x < b.x + b.w + 20 && pt.y < b.ly){ st.ph = "pour"; st.t = 0; st.pour = [D.clamp(pt.x, b.x + 30, b.x + b.w - 20), Math.min(pt.y, b.y - 16)]; }
        else { st.sp = null; st.auto = false; } }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, s = SELS[+se.value], cc = Math.pow(10, -pc.value);
      var phF = phSel(s, cc), dis = st.ph === "diss" || st.ph === "hold", shown = dis ? phSel(s, cc * st.d) : 7;
      var car = function(p){ return p < 6.95 ? "acide" : p > 7.05 ? "basique" : "neutre"; }, cn = car(shown), ccol = cn === "acide" ? D.RED : cn === "basique" ? D.BLUE : D.GREEN;
      var formule = s.nom.split(" (")[0], nomL = (s.nom.split(" (")[1] || "").replace(")", "");
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête : le nom du sel avant la dissolution, puis le pH ---- */
      var ch = 64, big, small;
      big = "pH = " + fx5(shown, 2);
      small = !dis ? formule + (nomL && !mob ? " (" + nomL + ")" : "") + " · c = " + sci5(cc, 1) + " mol/L · avant dissolution" : formule + (st.ph === "diss" ? " se dissout" : " dissous") + " · solution " + cn;
      var ss = mob ? 13 : 14; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 23 : 26, ss:ss});
      if (dis){ var dv = shown - 7, dtxt = (Math.abs(dv) < 0.005 ? "±" : dv > 0 ? "+" : "−") + fx5(Math.abs(dv), 2) + " par rapport à 7";
        if (D.tw(ctx, big, mob ? 23 : 26, 800) + D.tagW(ctx, dtxt, {s:13}) + 70 < W) D.tag(ctx, dtxt, W - 24 - D.tagW(ctx, dtxt, {s:13}) / 2, 10 + ch * 0.36, {s:13, c:ccol}); }
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = mob ? 300 : 310; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var pw = Math.min(150, (W - 20) * 0.32), phh = 94, px0 = W - 10 - 14 - pw, py0 = sy + sh - 22 - phh;
      var bw = Math.min(250, (W - 20) * 0.5, px0 - 18 - 40), bh = Math.min(bw * 0.84, sh - 92), bx = Math.max(40, Math.min(10 + (W - 20) * 0.3 - bw / 2, px0 - 18 - bw)), by = sy + sh - 30 - bh;
      var rgb = iu.value ? phCol5(shown) : [205, 226, 244], fill = "rgba(" + rgb.join(",") + "," + (iu.value ? (dk ? 0.55 : 0.6) : (dk ? 0.3 : 0.72)) + ")";
      var t0 = st.T, nCr = 18, exE = bx + bw * 0.82, eTop = by - 36, eBot = by + bh - 22;
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(exE, eTop); ctx.bezierCurveTo(exE, eTop - 34, px0 + pw * 0.3, py0 - 60, px0 + pw * 0.3, py0); ctx.stroke(); });
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.68, fill, {behind:function(ly2){
          ctx.fillStyle = D.lin(ctx, exE - 5, 0, exE + 5, 0, [[0, "#3c4652"], [0.5, "#7d8796"], [1, "#2e3640"]]); D.rr(ctx, exE - 5, eTop, 10, (ly2 - eTop) + 4, 3); ctx.fill();
          ctx.fillStyle = dk ? "rgba(200,220,240,.25)" : "rgba(220,235,250,.75)"; D.rr(ctx, exE - 5, ly2 + 2, 10, eBot - ly2, 4); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.1; ctx.stroke();
          ctx.fillStyle = "rgba(170,200,230,.95)"; ctx.beginPath(); ctx.arc(exE, eBot - 4, 5, 0, 6.2832); ctx.fill(); },
        inside:function(ly2){
          if (!dis) return;
          var px = st.pour ? st.pour[0] : bx + bw * 0.42, rem = 1 - st.d, j;
          /* traînées de dissolution : larges, très claires, effacées en 2 s */
          var fa = Math.max(0, 1 - st.td / 2) * 0.18;
          if (fa > 0.005){ ctx.save(); ctx.globalAlpha = fa; ctx.strokeStyle = dk ? "rgba(230,240,255,1)" : "rgba(255,255,255,1)"; ctx.lineCap = "round"; ctx.lineWidth = 7;
            for (j = 0; j < 5; j++){ var ph2 = (t0 * 0.35 + j / 5) % 1, yy = by + bh - 10 - ph2 * (by + bh - 10 - ly2 - 12); ctx.beginPath(); ctx.moveTo(px + (j - 2) * 8, by + bh - 10); ctx.quadraticCurveTo(px + (j - 2) * 9 + Math.sin(t0 * 1.6 + j) * 22, (by + bh + yy) / 2, px + (j - 2) * 14 + Math.sin(t0 + j) * 30, yy); ctx.stroke(); } ctx.restore(); }
          /* grains au fond qui fondent */
          for (j = 0; j < nCr; j++){ var sz = (2.4 + (j % 4) * 0.8) * Math.sqrt(rem); if (sz < 0.4) continue; D.raw(ctx, function(){ grain5(ctx, px + ((j * 37) % 29 - 14) * 1.7, by + bh - 6 - ((j * 13) % 5) * 1.6, sz, j * 1.7, dk); }); }
        }});
      G.bk = {x:bx, y:by, w:bw, ly:ly};
      /* pH-mètre */
      D.box(ctx, px0, py0, pw, phh, "#e6eaf0", 10);
      D.T(ctx, "pH-mètre", px0 + 12, py0 + 14, {s:12, w:800, c:D.MUT, a:"left"});
      D.lcd(ctx, px0 + 10, py0 + 26, pw - 20, phh - 36, fx5(shown, 2), mob ? 30 : 34);
      /* étiquette du bécher (une seule valeur de pH à l'écran : celle du pH-mètre) */
      var l1 = dis ? "solution de " + formule : "eau" + (iu.value ? " + indicateur universel" : " pure"), hl = dk ? null : "rgba(255,255,255,.95)", lbx = 22, lby = sy + 18;
      var lw1 = D.tw(ctx, l1, 14, 800), lex = Math.min(lbx + lw1 * 0.5, bx + bw * 0.3), tgx = bx + bw * 0.3, tgy = ly + 22;
      D.line(ctx, [[lex, lby + 10], [tgx, tgy]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)", 1.2);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#13233a"; ctx.beginPath(); ctx.arc(tgx, tgy, 2.5, 0, 6.2832); ctx.fill(); });
      D.T(ctx, l1, lbx, lby, {s:14, w:800, c:D.INK, a:"left", halo:hl, hw:5});
      /* spatule (+30 %) : entre par la droite, verse, puis ressort du cadre */
      var SC = 1.3, ready = mob ? [W - 154, sy + 54] : [Math.max(exE + 50, W - 154), sy + 36], tgt = [bx + bw * 0.44, by - 30], outP = [W + 140, sy + 30], sp = ready, tilt = 0, heap = 1;
      if (st.ph === "in"){ var ui = D.ease(D.clamp(st.t / 0.8, 0, 1)); sp = [D.lerp(outP[0], ready[0], ui), D.lerp(outP[1], ready[1], ui)]; }
      else if (st.ph === "wait") sp = st.sp || ready;
      else if (st.ph === "move"){ var u = D.ease(st.t / 1.0); sp = [D.lerp(ready[0], tgt[0], u), D.lerp(ready[1], tgt[1], u)]; }
      else if (st.ph === "pour"){ sp = st.pour || tgt; tilt = D.ease(D.clamp(st.t / 0.4, 0, 1)) * 0.95; heap = 1 - D.clamp((st.t - 0.25) / 0.45, 0, 1); }
      else { var p0 = st.pour || tgt, back = D.ease(D.clamp(st.td / 0.9, 0, 1)); sp = [D.lerp(p0[0], outP[0], back), D.lerp(p0[1], outP[1], back)]; heap = 0; tilt = 0.95 * (1 - back); }
      G.spat = sp;
      if (sp[0] - 40 < W){
        ctx.save(); ctx.beginPath(); ctx.rect(11, sy + 1, W - 22, sh - 2); ctx.clip();   /* elle entre et sort au bord de la carte */
        ctx.translate(sp[0], sp[1]); ctx.rotate(tilt); ctx.scale(SC, SC);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, -4, 0, 4, [[0, "#eef1f5"], [0.5, "#a8b2be"], [1, "#6c7682"]]); D.rr(ctx, 8, -3, 88, 6, 3); ctx.fill();
          ctx.fillStyle = D.lin(ctx, 0, -7, 0, 7, [[0, "#f6f8fa"], [1, "#9aa3ae"]]); ctx.beginPath(); ctx.ellipse(-6, 0, 18, 7.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#5d6b80" : "#7d8796"; ctx.lineWidth = 0.8; ctx.stroke();
          ctx.fillStyle = dk ? "#2b333d" : "#3c4652"; D.rr(ctx, 60, -4.5, 40, 9, 4); ctx.fill(); });
        if (heap > 0.02) D.raw(ctx, function(){ ctx.globalAlpha = heap; for (var j = 0; j < 14; j++){ grain5(ctx, -16 + (j % 7) * 4.2 + (j > 6 ? 2 : 0), -6 - (j > 6 ? 3.5 : 0) - ((j * 7) % 3) * 0.8, 2.3, j * 2.3, dk); } ctx.globalAlpha = 1; });
        ctx.restore();
      }
      /* grains qui tombent */
      if (st.ph === "pour" && st.t > 0.25){ var f1 = st.pour || tgt;
        for (i = 0; i < nCr; i++){ var tt = st.t - 0.25 - (i % 6) * 0.05; if (tt < 0) continue; var yy2 = f1[1] + 8 + 900 * tt * tt * 0.5, xx2 = f1[0] - 18 + (i * 37 % 23) * 1.5;
          if (yy2 > by + bh - 6) continue; D.raw(ctx, function(){ grain5(ctx, xx2, yy2, 2.6, i * 1.3 + st.t * 3, dk); }); } }
      if ((st.ph === "wait" || st.ph === "in") && !st.drag && st.hint){ D.T(ctx, "attrape la spatule", W - 22, sp[1] + 30, {s:12, w:700, c:D.MUT, a:"right"}); }
      /* ---- ion qui réagit avec l'eau (apparaît à la dissolution) et échelle de pH ---- */
      var ey = sy + sh + 10, eh = H - ey - 10; D.card(ctx, 10, ey, W - 20, eh);
      var e0 = dis ? D.clamp(st.td / 0.3, 0, 1) : 0, ea = dis ? D.clamp((st.td - 0.3) / 0.4, 0, 1) : 0, IC = s.ik > 0 ? D.BLUE : s.ik < 0 ? D.RED : D.MUT;
      if (e0 < 1){ ctx.save(); ctx.globalAlpha = 1 - e0; D.T(ctx, (s.rp ? "verse le sel : quelle réaction a lieu ?" : "verse le sel : quel ion réagit avec l'eau ?"), W / 2, ey + 26, {s:mob ? 13 : 14, w:700, c:D.MUT}); ctx.restore(); }
      if (ea > 0){ ctx.save(); ctx.globalAlpha = ea;
        var efs = 14.5; while (efs > 11.5 && D.tw(ctx, s.eq, efs, 800) > W - 44) efs -= 0.5;
        D.T(ctx, s.eq, W / 2, ey + 18, {s:efs, w:800, c:D.INK});
        var p1 = s.rp ? "réaction prépondérante : " : "ion qui réagit avec l'eau : ", pv = s.rp || s.ion, wsum = D.tw(ctx, p1, 14, 700) + D.tw(ctx, pv, 14, 800), ifs = 14; while (ifs > 11 && (D.tw(ctx, p1, ifs, 700) + D.tw(ctx, pv, ifs, 800)) > W - 44) ifs -= 0.5;
        wsum = D.tw(ctx, p1, ifs, 700) + D.tw(ctx, pv, ifs, 800); var x0 = W / 2 - wsum / 2;
        x0 += D.T(ctx, p1, x0, ey + 40, {s:ifs, w:700, c:D.MUT, a:"left"}); D.T(ctx, pv, x0, ey + 40, {s:ifs, w:800, c:IC, a:"left"});
        ctx.restore(); }
      var L0 = 30, R0 = W - 30, sy2 = ey + 62;
      function X(v){ return L0 + v / 14 * (R0 - L0); }
      D.raw(ctx, function(){ for (var j = 0; j < 70; j++){ var col = phCol5(j / 5, 0.35); ctx.fillStyle = "rgb(" + col.join(",") + ")"; ctx.fillRect(X(j / 5), sy2, (R0 - L0) / 70 + 1, 12); } ctx.strokeStyle = dk ? "rgba(255,255,255,.25)" : "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.strokeRect(L0, sy2, R0 - L0, 12); });
      for (i = 0; i <= 14; i += 2) D.T(ctx, String(i), X(i), sy2 + 23, {s:12, w:600, c:D.MUT});
      D.line(ctx, [[X(7), sy2 - 6], [X(7), sy2 + 18]], dk ? "#e8eef8" : D.INK, 1.6, [3, 3]);
      var xs = X(shown);
      if (Math.abs(shown - 7) > 0.08) D.arrow(ctx, X(7), sy2 - 8, xs, sy2 - 8, ccol, 2.4, 8);
      D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(xs, sy2 + 6, 7.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? D.nhex(ccol) : ccol; ctx.lineWidth = 3; ctx.stroke(); });
      D.T(ctx, "acide", L0, sy2 + 40, {s:13, w:800, c:D.RED, a:"left"}); D.T(ctx, "neutre", X(7), sy2 + 40, {s:13, w:800, c:D.GREEN}); D.T(ctx, "basique", R0, sy2 + 40, {s:13, w:800, c:D.BLUE, a:"right"});
      /* ---- lectures ---- */
      ro.set(0, S.sci(cc, 2) + " mol/L"); ro.set(1, fx5(phF, 2) + " (après dissolution)"); ro.set(2, car(phF)); ro.set(3, s.rp ? s.rp + ", réaction prépondérante" : s.sys.length ? s.ion + " avec l'eau" : "aucune : Na⁺ et Cl⁻ sont spectateurs");
      nt.set(s.txt + " Ici, à c = " + S.sci(cc, 2) + " mol/L : pH = " + fx5(phF, 2) + ".", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.t += dt; st.td += dt;
      if (st.ph === "in"){ if (st.t > 0.8){ st.ph = "wait"; st.t = 0; } }
      else if (st.ph === "wait"){ if (!st.drag && st.auto && st.t > 0.6){ st.ph = "move"; st.t = 0; } }
      else if (st.ph === "move"){ if (st.t > 1.0){ st.ph = "pour"; st.t = 0; st.pour = null; } }
      else if (st.ph === "pour"){ if (st.t > 1.0){ st.ph = "diss"; st.t = 0; st.td = 0; if (!st.pour) st.pour = [G.bk.x + G.bk.w * 0.44, G.bk.y - 30]; } }
      else if (st.ph === "diss"){ st.d = Math.min(1, st.d + dt / 4.5); if (st.d >= 1){ st.ph = "hold"; st.t = 0; } }
      else if (st.ph === "hold"){ if (st.t > (demo.on ? 3.5 : 7)){ if (demo.on){ st.di = (st.di + 1) % SDEMO.length; se.set(SDEMO[st.di]); } restart(); } }
      render();
    });
    lp.play();
  }
});
})();
