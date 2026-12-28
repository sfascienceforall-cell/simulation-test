/* Chimie BA1 · compléments · chapitre 6 : équilibre, précipitation et solubilité */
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
/* UCD : aides du lot « équilibres et pH » (26/12/2026) : nombres, bandeau, verrerie, précipité, loupe, graphe ; même bloc dans chaque fichier, le premier chargé sert */
window.UCD = window.UCD || (function(){
  var X = {}, D = X.D = Object.create(window.LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 2] : m[4] != null ? [m[4].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[5].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  /* « √(…) » : radical dessiné, avec sa barre au-dessus de tout ce qu'il couvre */
  function radic(t){ t = String(t); var i = t.indexOf("√("), j, d = 0; if (i < 0) return null; for (j = i + 1; j < t.length; j++){ if (t[j] === "(") d++; else if (t[j] === ")" && --d === 0) break; } return [t.slice(0, i), t.slice(i + 2, j), t.slice(j + 1)]; }
  D.tw = function(ctx, t, s, w){ var q = radic(t); if (q) return D.tw(ctx, q[0], s, w) + D.tw(ctx, q[1], s, w) + D.tw(ctx, q[2], s, w) + s * 0.76; var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2, q = radic(t);
    if (q){ var oo = Object.assign({}, o, {a:"left"}), xr = x0 + D.T(ctx, q[0], x0, y, oo), wi = D.T(ctx, q[1], xr + s * 0.62, y, oo), ht = y - s * (/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]|\^\{/.test(q[1]) ? 0.8 : 0.58); D.T(ctx, q[2], xr + wi + s * 0.76, y, oo);
      ctx.save(); ctx.strokeStyle = o.c || D.INK; ctx.lineWidth = Math.max(1.2, s * 0.1); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xr + s * 0.06, y + s * 0.06); ctx.lineTo(xr + s * 0.17, y - s * 0.02); ctx.lineTo(xr + s * 0.33, y + s * 0.42); ctx.lineTo(xr + s * 0.56, ht); ctx.lineTo(xr + s * 0.7 + wi, ht); ctx.stroke(); ctx.restore(); return tw; }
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
  /* téléphone étroit : sous 335 px, on dessine pour une largeur de 335 px et on réduit l'ensemble (hauteur et position du doigt comprises) */
  X.phone = function(k, c, h){ var LW = 335, rs = c.resize, pt = c.pointer; c.k = 1;
    c.resize = function(){ var f = k._draw, z; k._draw = null; rs(); c.k = 1; if (c.W < LW){ c.k = c.W / LW; z = c.cv.width / LW; c.W = LW; c.H = h; c.ctx.setTransform(z, 0, 0, z, 0, 0); } k._draw = f; if (f) f(); };
    c.pointer = function(fn){ pt(function(t, p){ fn(t, c.k === 1 || SFA.studio ? p : {x:p.x / c.k, y:p.y / c.k}); }); };   /* en studio, le kit rend déjà des positions dans le repère du dessin */
    D.adapt(c, function(w){ return w < LW ? Math.round(h * w / LW) : h; }); };
  /* place du téléphone : 0 à 366 px de canevas (écran de 420 px), 1 à 335 px (écran de 390 px et moins) */
  X.nar = function(W){ return D.clamp((366 - W) / 31, 0, 1); };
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
  /* titre d'étape en haut d'une scène (t : texte, ou variantes de la plus longue à la plus courte ; deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; if (Array.isArray(t)) t = X.pick(ctx, t, Math.min(s, 14), 800, mw); while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* ---- verrerie ---- */
  X.LIQ = function(dk, a){ a = a == null ? 1 : a; return dk ? "rgba(90,140,200," + (0.30 * a).toFixed(3) + ")" : "rgba(196,221,243," + (0.75 * a).toFixed(3) + ")"; };
  X.bench = function(ctx, x0, x1, y){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); };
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
  /* solide déposé au fond d'un récipient : tas de grains ; f = fraction du tas plein (0 à 1), hm = hauteur du tas plein */
  X.heap = function(ctx, xa, xb, yb, hm, f, col, seed){
    if (f <= 0.001) return; var h = hm * Math.pow(f, 0.8), w = xb - xa, i, cx = (xa + xb) / 2;
    function top(u){ var q = Math.abs(2 * u - 1); return yb - h * (1 - 0.72 * Math.pow(q, 2.2)) * (0.93 + 0.07 * Math.sin(u * 21 + seed) + 0.05 * Math.sin(u * 47 + 2 * seed)); }
    D.raw(ctx, function(){
      ctx.save(); ctx.beginPath(); ctx.moveTo(xa, yb); for (i = 0; i <= 40; i++) ctx.lineTo(xa + w * i / 40, top(i / 40)); ctx.lineTo(xb, yb); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, yb - hm, 0, yb, [[0, D.shade(col, 0.25)], [0.6, col], [1, D.shade(col, -0.16)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.3); ctx.lineWidth = 1; ctx.stroke(); ctx.clip();
      var n = Math.round(w * hm / 34); for (i = 0; i < n; i++){ var gx = xa + X.hs(i, seed + 1) * w, gy = yb - X.hs(i, seed + 2) * hm * 1.05, r = 1.4 + 1.5 * X.hs(i, seed + 3); if (gy < yb - h * 1.08) continue; ctx.fillStyle = D.shade(col, i % 3 ? 0.55 : -0.2); ctx.globalAlpha = i % 3 ? 0.8 : 0.45; ctx.beginPath(); ctx.arc(gx, gy, r, 0, 6.2832); ctx.fill(); }
      ctx.restore();
    });
    return top;
  };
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
      [-1, 1].forEach(function(s){ var px = x + r * Math.cos(a + s * b), py = y + r * Math.sin(a + s * b), u = 1; if (stop && stop.length){ for (u = 0; u < 1; u += 0.01) if (Math.hypot(D.lerp(px, from[0], u) - stop[0], D.lerp(py, from[1], u) - stop[1]) < stop[2]) break; } else if (stop != null) u = D.clamp((stop - px) / (from[0] - px), 0, 1);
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
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 13.5, {s:12, w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
    D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
(function(){
var X = window.UCD, D = X.D;
/* petites entités dessinées en boules : ion avec sa charge, ammoniac, ion H⁺, anions polyatomiques */
var EC = {Ag:"#9fabba", Cl:"#2fa84f", Br:"#b0482f", I:"#7b3fa8", N:"#2f5fd0", H:"#eef1f5", O:"#d63a2f", C:"#4b5563", Ca:"#e0962a", Mg:"#5aa88a"};
function boule(ctx, x, y, r, col, t, ts, tc){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }
/* entités = listes de boules [dx, dy, rayon, couleur, charge, corps, couleur du texte] : les mêmes listes servent à dessiner et à écarter les entités */
function trace(ctx, x, y, P, k){ k = k == null ? 1 : k; if (k <= 0.02) return; P.forEach(function(p){ boule(ctx, x + p[0] * k, y + p[1] * k, p[2] * k, p[3], k > 0.7 ? p[4] : null, p[5], p[6]); }); }
/* NH₃ : l'azote tourné vers l'angle a (doublet), trois H de l'autre côté */
function nh3P(x, y, r, a){ var L = []; for (var i = -1; i <= 1; i++){ var b = a + Math.PI + i * 0.95; L.push([x + Math.cos(b) * r * 1.25, y + Math.sin(b) * r * 1.25, r * 0.55, EC.H]); } L.push([x, y, r, EC.N]); return L; }
/* anions ; h = nombre de H⁺ captés ; OH⁻ : un seul ion (il en part deux par cation) */
function anionP(k, r, h){
  if (k === "Cl" || k === "Br" || k === "I") return [[0, 0, r, EC[k], "−", 13]];
  if (k === "OH"){ var L = [[r * 0.62, r * 0.42, r * 0.44, EC.H]]; if (h) L.push([-r * 0.62, r * 0.42, r * 0.44, EC.H]); L.push([0, 0, r * 0.7, EC.O]); return L; }
  r *= k === "CO3" ? 0.95 : 0.84; var O = k === "CO3" ? [[0, -0.75], [0.7, 0.42], [-0.7, 0.42]] : [[-0.95, -0.5], [-0.95, 0.5], [0.95, -0.5], [0.95, 0.5]], C = k === "CO3" ? [[0, 0]] : [[-0.36, 0], [0.36, 0]], Q = [];
  C.forEach(function(p){ Q.push([p[0] * r, p[1] * r, r * 0.42, EC.C]); }); O.forEach(function(p){ Q.push([p[0] * r, p[1] * r, r * 0.44, EC.O]); });
  var HP = k === "CO3" ? [[0.42, -1.12], [1.22, 0.62]] : [[-1.38, -0.8], [1.38, 0.8]]; for (var i = 0; i < h; i++) Q.push([HP[i][0] * r, HP[i][1] * r, r * 0.36, EC.H]); return Q;
}
function hpP(r){ return [[0, 0, r, EC.H, "+", 11, "#13233a"]]; }
/* loupe sur la surface du solide : 6 paires cation-anion (2 rangées) ; f = fraction dissoute (0 à 1) ; o = {cat, ct, k (anion), mode "lig" (2 NH₃ sur le cation) ou "ac" (H⁺ sur l'anion), nh(j) = H⁺ captés, free = réactifs libres visibles, mem = positions de l'image précédente, st = objet où les ranger}.
   Chaque entité a sa place et y glisse ; X.sep garde 2 px au moins entre deux entités, même en mouvement. */
var LSC = [[-0.10, -0.74], [-0.50, -0.42], [0.50, -0.42], [-0.30, -0.10], [0.60, -0.10], [-0.10, 0.22]], LSA = [[0.42, -0.72], [0.0, -0.42], [-0.78, -0.10], [0.16, -0.10], [-0.58, 0.22], [0.44, 0.22]], LYS = [0.11, 0.11, 0.11, 0.33, 0.33, 0.33, 0.66];
function surface(ctx, x, y, r, f, T, o){
  var p = r * 0.243, poly = !/^(Cl|Br|I)$/.test(o.k), ag = r * 0.089, an = r * (o.k === "OH" ? 0.071 : poly ? 0.106 : 0.113), rn = r * 0.064, rh = r * 0.056, n = 6, E = [], j, q, lig = o.mode === "lig", OH = o.k === "OH", M = o.mem || {}, M2 = {}, dt = D.clamp(T - (M.T == null ? T : M.T), 0, 0.1), kr = 1 - Math.exp(-9 * dt);
  function lat(row, c){ return [x + (c - 2.5) * p + Math.sin(T * 5.1 + 2.3 * row + 1.7 * c) * r * 0.004, y + r * (0.385 + row * 0.235) + Math.cos(T * 4.7 + 1.9 * row + 2.9 * c) * r * 0.004]; }
  function w(i){ return [Math.sin(T * 0.9 + i * 2.3) * r * 0.014, Math.cos(T * 0.8 + i * 1.7) * r * 0.014]; }
  function at(s, i){ var a = w(i); return [x + s[0] * r + a[0], y + s[1] * r + a[1]]; }
  function mix(a, b, e){ return [D.lerp(a[0], b[0], e), D.lerp(a[1], b[1], e)]; }
  function put(id, P, a, m, k){ if (k == null || k > 0.55) E.push({id:id, x:a[0], y:a[1], c:k == null ? P : P.map(function(z){ return [z[0] * k, z[1] * k, z[2] * k, z[3], k > 0.7 ? z[4] : null, z[5], z[6]]; }), m:m}); }
  function pos(id, a){ var q = M[id]; return q ? [D.lerp(q[0], a[0], kr), D.lerp(q[1], a[1], kr)] : a; }
  function wait(j, s){ return at([s * (j > 5 ? 0.27 : 0.38), LYS[Math.min(j, 6)] - 0.03], 30 + s); }
  var catP = [[0, 0, ag, o.cat, o.ct || "+", o.ct === "2+" ? 11 : 12]], cur = 0, dc = 0;
  for (j = 0; j < n; j++){
    var d = D.clamp((n * f - j - 0.1) / 0.8, 0, 1), row = j < 3 ? 0 : 1, c0 = 2 * [1, 0, 2][j % 3], sw = row, cp = lat(row, c0 + (sw ? 1 : 0)), ap = lat(row, c0 + (sw ? 0 : 1)); if (d >= 1) cur = j + 1; else if (d > 0) dc = d;
    if (d <= 0){ put("c" + j, catP, cp, 0); if (OH) [-1, 1].forEach(function(s){ put("a" + j + s, anionP("OH", an, 0), [ap[0], ap[1] + s * an * 0.98], 0); }); else put("a" + j, anionP(o.k, an, 0), ap, 0); continue; }
    /* la paire se détache, monte au-dessus du solide ; le réactif la rejoint ; elle gagne sa place */
    var e1 = D.ease(X.u(d, 0, 0.35)), kk = D.ease(X.u(d, 0.15, 0.55)), e2 = D.ease(X.u(d, 0.5, 1)), stC = [cp[0], y + LYS[j] * r], stA = [ap[0], y + (LYS[j] - 0.04) * r], C = mix(mix(cp, stC, e1), at(LSC[j], 2 * j), e2), A = mix(mix(ap, stA, e1), at(LSA[j], 2 * j + 1), e2);
    if (lig){ var P = [], b = ag + r * 0.076; C = pos("c" + j, C); [-1, 1].forEach(function(s){ var W = wait(j, s), tx = D.lerp(W[0] - C[0], s * b, kk), ty = D.lerp(W[1] - C[1], 0, kk) - Math.sin(Math.PI * kk) * r * 0.2; P = P.concat(nh3P(tx, ty, rn, s > 0 ? Math.PI : 0)); }); put("c" + j, P.concat(catP), C, 1); put("a" + j, anionP(o.k, an, 0), pos("a" + j, A), 1); }
    else { put("c" + j, catP, pos("c" + j, C), 1); var h = o.nh(j);
      if (OH) [-1, 1].forEach(function(s, i){ var L = anionP("OH", an, h && kk >= 1 ? 1 : 0), a2 = pos("a" + j + s, [A[0] + s * an * D.lerp(0, 1.45, e1), A[1] + s * an * D.lerp(0.98, 0.35, e1)]); if (h && kk < 1){ var W = wait(j, s); L = L.concat([[D.lerp(W[0] - a2[0], -an * 0.62, kk), D.lerp(W[1] - a2[1], an * 0.42, kk), D.lerp(rh, an * 0.44, kk), EC.H]]); } put("a" + j + s, L, a2, 1); });
      else { A = pos("a" + j, A); var L2 = anionP(o.k, an, h), nb = L2.length - h; for (q = 0; q < h; q++) if (kk < 1){ var W2 = wait(j, q ? 1 : -1), z = L2[nb + q]; L2[nb + q] = [D.lerp(W2[0] - A[0], z[0], kk), D.lerp(W2[1] - A[1], z[1], kk), D.lerp(rh, z[2], kk), EC.H]; } put("a" + j, L2, A, 1); } }
  }
  /* réactifs libres : deux attendent près de la surface (relayés quand ils sont captés), les autres dans les places encore vides du haut */
  if (o.free > 0){ var nx = Math.min(n, cur + 1), us = lig ? 2 : dc > 0 ? o.nh(cur) : 0;
    [-1, 1].forEach(function(s, i){ var used = dc > 0 && i < us, a = used || dc >= 1 ? wait(nx, s) : mix(wait(cur, s), wait(nx, s), D.ease(X.u(dc, 0.6, 1))), kz = used ? D.ease(X.u(dc, 0.7, 1)) : 1; id = "w" + i + (used ? nx : cur); if (!(o.free === 1 && i)) put(id, lig ? nh3P(0, 0, rn, T * 0.5 + 2 * i) : hpP(rh), pos(id, a), 1, kz); });
    var ex = [[2, LSC[2]], [1, LSC[1]], [0, LSC[0]], [1, LSA[1]]]; for (q = 0; q < Math.min(4, o.free - 2); q++) put("x" + q, lig ? nh3P(0, 0, rn, T * 0.4 + q * 1.7) : hpP(rh), pos("x" + q, at(ex[q][1], 40 + q)), 1, D.clamp((ex[q][0] - n * f - 0.1) / 0.15, 0, 1)); }
  X.sep(E, 2.6, 40, X.inDisk(x, y, r - 3.5));
  E.forEach(function(e){ trace(ctx, e.x, e.y, e.c); M2[e.id] = [e.x, e.y]; }); M2.T = T; if (o.st) o.st.mem = M2;
  return E;
}
/* légende sous une loupe : entrées [texte, boules, demi-largeur] réparties en lignes centrées, largeur mw au plus (mw0 pour la première) ; renvoie le nombre de lignes */
function legende(ctx, G, x, y, mw, dy, mob, mw0){ var s = mob ? 12.5 : 13, gp = mob ? 8 : 11, L = [[]], w = 0; function wd(q){ return q[2] * 2 + 4 + D.tw(ctx, q[0], s, 700); }
  G.forEach(function(q){ var z = wd(q); if (w && w + gp + z > (L.length === 1 && mw0 || mw)){ L.push([]); w = 0; } L[L.length - 1].push(q); w += (w ? gp : 0) + z; });
  L.forEach(function(R, i){ var tot = R.reduce(function(v, q){ return v + wd(q) + gp; }, -gp), xx = x - tot / 2; R.forEach(function(q){ trace(ctx, xx + q[2], y + i * dy, q[1]); D.T(ctx, q[0], xx + q[2] * 2 + 4, y + i * dy, {s:s, w:700, c:D.INK, a:"left"}); xx += wd(q) + gp; }); }); return L.length; }
/* bécher incliné autour de son bec (px, py) : ang en radians vers la droite ; f = volume restant / volume du bécher ; renvoie le niveau (y) */
function bInc(px, py, w, h, ang, f){ var co = Math.cos(ang), si = Math.sin(ang), Q = [[0, 0], [w, 0], [w, h], [0, h]].map(function(q){ return [px + co * (q[0] - w) - si * q[1], py + si * (q[0] - w) + co * q[1]]; }), lo = Math.min.apply(null, Q.map(function(q){ return q[1]; })), hi = Math.max.apply(null, Q.map(function(q){ return q[1]; })), i, m;
  function area(y){ var R = [], j; for (j = 0; j < 4; j++){ var a = Q[j], b = Q[(j + 1) % 4], ia = a[1] >= y, ib = b[1] >= y; if (ia) R.push(a); if (ia !== ib){ var u = (y - a[1]) / (b[1] - a[1]); R.push([a[0] + u * (b[0] - a[0]), y]); } } var s = 0; for (j = 0; j < R.length; j++){ var c = R[j], d = R[(j + 1) % R.length]; s += c[0] * d[1] - d[0] * c[1]; } return Math.abs(s) / 2; }
  for (i = 0; i < 26; i++){ m = (lo + hi) / 2; if (area(m) > f * w * h) lo = m; else hi = m; } return (lo + hi) / 2; }
/* angle auquel le liquide atteint le bec */
function angBec(w, h, f){ var a = 0, b = 1.75, i, m; for (i = 0; i < 24; i++){ m = (a + b) / 2; if (bInc(0, 0, w, h, m, f) > 0.5) a = m; else b = m; } return (a + b) / 2; }
function becher2(ctx, px, py, w, h, ang, f, col, dots){ var dk = D.dk(ctx), ly = f > 0.002 ? bInc(px, py, w, h, ang, f) : 1e4, co = Math.cos(ang), si = Math.sin(ang);
  function path(){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h - 8); ctx.quadraticCurveTo(0, h, 8, h); ctx.lineTo(w - 8, h); ctx.quadraticCurveTo(w, h, w, h - 8); ctx.lineTo(w, 0); }
  D.raw(ctx, function(){ ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.translate(-w, 0); ctx.save(); path(); ctx.closePath(); ctx.clip();
    ctx.fillStyle = D.lin(ctx, 0, 0, w, 0, dk ? [[0, "rgba(160,190,230,.14)"], [0.5, "rgba(160,190,230,.05)"], [1, "rgba(160,190,230,.14)"]] : [[0, "rgba(206,220,236,.6)"], [0.5, "rgba(250,252,255,.35)"], [1, "rgba(206,220,236,.6)"]]); ctx.fillRect(0, 0, w, h);
    ctx.translate(w, 0); ctx.rotate(-ang); ctx.translate(-px, -py); if (ly < 9e3){ ctx.fillStyle = col; ctx.fillRect(px - 400, ly, 800, 800); ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(px - 400, ly - 0.5, 800, 1.6); }
    ctx.restore(); path(); ctx.moveTo(w, 0); ctx.lineTo(w + 5, -3); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; for (var i = 1; i <= 4; i++){ ctx.beginPath(); ctx.moveTo(6, h * i / 5); ctx.lineTo(i % 2 ? 12 : 17, h * i / 5); ctx.stroke(); } ctx.restore(); });
  /* ions du liquide, sur une grille lâche liée au bécher : deux ions ne se touchent jamais */
  if (dots){ var nc = Math.floor((w - 16) / 15), nl = Math.floor((h - 12) / 15), nb = 0, pas = 11; while (pas < 200 && (function(a, b){ while (b){ var z = a % b; a = b; b = z; } return a; })(pas, nc * nl) > 1) pas += 2; for (var j = 0; j < nc * nl && nb < dots.n; j++){ var q = (j * pas + 3) % (nc * nl), lx = 8 + (q % nc + 0.5) * (w - 16) / nc + (X.hs(q, 5) - 0.5) * 3, lz = h - 9 - Math.floor(q / nc) * 15 - 3 * X.hs(q, 6), wx = px + co * (lx - w) - si * lz, wy = py + si * (lx - w) + co * lz; if (wy > ly + 6){ boule(ctx, wx, wy, 4.8, dots.col); nb++; } } }
  return ly; }

/* ---------- 1. Précipitation : on verse, Q monte, et le solide tombe si Q dépasse Ks ---------- */
var SALTS = {
  AgCl:{d:"d'AgCl", n:"AgCl", a:1, b:1, Ks:1.8e-10, M:143.32, cat:"Ag⁺", an:"Cl⁻", src1:"AgNO₃", src2:"NaCl", sol:"#eceff3"},
  BaSO4:{d:"de BaSO₄", n:"BaSO₄", a:1, b:1, Ks:1.1e-10, M:233.39, cat:"Ba²⁺", an:"SO₄²⁻", src1:"BaCl₂", src2:"Na₂SO₄", sol:"#eceff3"},
  CaF2:{d:"de CaF₂", n:"CaF₂", a:1, b:2, Ks:3.9e-11, M:78.08, cat:"Ca²⁺", an:"F⁻", src1:"CaCl₂", src2:"NaF", sol:"#eceff3"},
  PbI2:{d:"de PbI₂", n:"PbI₂", a:1, b:2, Ks:9.8e-9, M:461.0, cat:"Pb²⁺", an:"I⁻", src1:"Pb(NO₃)₂", src2:"KI", sol:"#f0c22e"},
  MgOH2:{d:"de Mg(OH)₂", n:"Mg(OH)₂", a:1, b:2, Ks:5.6e-12, M:58.32, cat:"Mg²⁺", an:"OH⁻", src1:"MgCl₂", src2:"NaOH", sol:"#eceff3"}
};
SFA.sim({
  id:"uc-c06-precipitation", ch:"c06", tag:"Précipitation",
  titre:"Mélanger deux solutions : Q contre Ks",
  resume:"Deux solutions, un solide possible : Q dépasse-t-il Ks ? Combien de solide se forme ?",
  but:"Choisis un sel peu soluble, les concentrations et les volumes des deux solutions, puis mélange. Q change pendant qu’on verse : dès qu’il dépasse K<sub>s</sub>, le précipité apparaît ; quand il s’est déposé, Q est revenu à K<sub>s</sub>. Tu peux glisser Q sur l’échelle : la concentration de l’anion s’adapte.",
  aRetenir:"Après mélange, chaque quantité d’ions se retrouve dans le volume total : on recalcule les concentrations. Il y a précipitation si Q = [M]<sup>a</sup>[X]<sup>b</sup> &gt; K<sub>s</sub> ; à l’équilibre, Q est retombé exactement à K<sub>s</sub>.",
  piege:"Erreur classique : comparer Q à K<sub>s</sub> avec les concentrations AVANT mélange (il faut tenir compte de la dilution). Ne pas oublier non plus que, pour CaF₂, PbI₂ ou Mg(OH)₂, la concentration de l’anion est élevée au carré.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.select("Sel peu soluble", [["AgCl", "AgCl"], ["BaSO4", "BaSO₄"], ["CaF2", "CaF₂"], ["PbI2", "PbI₂"], ["MgOH2", "Mg(OH)₂"]], "PbI2", man);
    var p1 = k.slider("log₁₀ c(cation) avant mélange", -5, -1, 0.1, -2, "", man);
    var p2 = k.slider("log₁₀ c(anion) avant mélange", -5, -1, 0.1, -2, "", man);
    var v1 = k.slider("Volume solution du cation", 10, 200, 5, 50, "mL", man);
    var v2 = k.slider("Volume solution de l’anion", 10, 200, 5, 50, "mL", man);
    k.button("Refaire le mélange", function(){ demo.stop(); st.msg = null; st.r = 0; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["[cation] juste après mélange", "[anion] juste après mélange", "Q", "K<sub>s</sub>", "Solide formé"]);
    var nt = k.note("", "");
    /* déroulement d'un mélange : TL = [on soulève, on verse goutte à goutte, le filet, fin du versement, bécher retiré, dépôt formé] */
    var TL = [0.05, 1.5, 3.5, 5.4, 6.5, 9.0], VG = 0.15, NG = 6, st = {t:0, cfg:-1, r:0, play:false, T:0, drag:false, mem:{}, dt:0}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.msg = null; st.r = TL[5] + 1; st.play = false; }
    /* fraction versée : goutte à goutte (15 % en 2 s), puis filet */
    function verse(r){ var w = X.u(r, TL[1], TL[2]) * NG, k = Math.min(NG, Math.floor(w)); return r < TL[2] ? VG * (k + D.ease((w - k - 0.62) / 0.38)) / NG : VG + (1 - VG) * X.u(r, TL[2], TL[3]); }
    var CF = [["PbI2", -2, -2, 50, 50], ["AgCl", -4.8, -4.8, 50, 50]], Q0 = [0.9, 1.2], DUR = [13.4, 12.6];
    function apply(i){ var q = CF[i]; sel.set(q[0]); p1.set(q[1]); p2.set(q[2]); v1.set(q[3]); v2.set(q[4]); }
    c.pointer(function(type, p){
      var on = X.inBox(G.g, p, 14); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : X.inBox(G.b2, p, 0) ? "pointer" : "default"; return; }
      if (type === "down"){ if (on){ man(); st.drag = true; } else if (X.inBox(G.b2, p, 0)){ demo.stop(); st.msg = null; st.r = 0; st.play = true; } }
      /* pendant le geste : Q juste après mélange ; au lâcher, le solide se dépose et Q revient à K_s */
      if (st.drag && type !== "up"){ var s = SALTS[sel.value], cM = X.rd(Math.pow(10, p1.value), 2) * v1.value / (v1.value + v2.value), lq = G.iq(p.x), lx = (lq - s.a * Math.log10(cM)) / s.b - Math.log10(v2.value / (v1.value + v2.value)); p2.set(Math.round(D.clamp(lx, -5, -1) * 10) / 10); st.r = TL[4]; st.play = false; render(); }
      if (type === "up" && st.drag){ st.drag = false; st.r = TL[4]; st.play = true; }
    });
    function eq(s, cM, cX){ var Q = Math.pow(cM, s.a) * Math.pow(cX, s.b), lo = 0, hi, i, m; if (Q <= s.Ks) return 0; hi = Math.min(cM / s.a, cX / s.b); for (i = 0; i < 200; i++){ m = (lo + hi) / 2; if (Math.pow(cM - s.a * m, s.a) * Math.pow(cX - s.b * m, s.b) > s.Ks) lo = m; else hi = m; } return (lo + hi) / 2; }
    function mgTxt(m){ return m < 0.1 ? X.sg(m * 1000, 2) + " µg" : m >= 1000 ? X.fx(m / 1000, 2) + " g" : X.fx(m, m < 10 ? 2 : m < 100 ? 1 : 0) + " mg"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), s = SALTS[sel.value], i, r = st.r;
      var cA = X.rd(Math.pow(10, p1.value), 2), cB = X.rd(Math.pow(10, p2.value), 2), V1 = v1.value, V2 = v2.value, V = V1 + V2;
      var v = verse(r), vol = V1 + v * V2, end = r >= TL[3], fM = cA * V1 / V, fX = cB * V2 / V, QF = Math.pow(fM, s.a) * Math.pow(fX, s.b), prec = QF > s.Ks, x = eq(s, fM, fX), mg = x * V * s.M;
      function Qv(w){ return Math.pow(cA * V1 / (V1 + w * V2), s.a) * Math.pow(cB * w * V2 / (V1 + w * V2), s.b); }
      var pass = false, redis = false; if (!prec) for (i = 1; i < 100; i++) if (Qv(i / 100) > s.Ks){ pass = true; if (i / 100 < v) redis = true; }   /* précipité passager : Q dépasse K_s en cours de route, puis repasse dessous */
      /* dépôt : le solide se forme, les ions restants redescendent jusqu'à Q = K_s */
      var set = prec ? X.u(r, TL[4], TL[5]) : 0, gs = set >= 1 ? 1 : 1 - Math.pow(1 - set, 2.4), depot = set >= 0.97;
      var Q = !end ? Qv(v) : set > 0 ? Math.pow(fM - s.a * x * gs, s.a) * Math.pow(fX - s.b * x * gs, s.b) : QF, eg = depot || (Q > 0 && X.sci(Q, 2) === X.sci(s.Ks, 2)), over = !eg && Q > s.Ks;
      var mgv = end ? mg : eq(s, cA * V1 / vol, cB * v * V2 / vol) * vol * s.M, trouble = mgv > 0 ? D.clamp((Math.log10(Math.max(mgv, 1e-4)) + 2.6) / 4.4, 0.1, 1) * (1 - set) : 0;
      var CC = dk ? "#7fb2ff" : "#1a5fa8", CX = dk ? "#ffb35c" : "#c26a0c", RED = D.RED;
      c.clear(); D.bg(ctx, W, H, 24);
      var ks2 = X.sci(s.Ks, 2), rap = QF / s.Ks, nf = rap < 10 ? 2 : rap < 1000 ? Math.floor(Math.log10(rap)) + 1 : 2;
      /* chiffres de Q pour que « Q ÷ K_s » écrit redonne le rapport écrit, jamais pile entre deux arrondis ; le rapport prend un chiffre de plus (87,5) si cela en évite à Q */
      function chQ(z){ var f = X.rd(rap, z), u = Math.pow(10, X.ex(f) - z + 1), q; if (Math.abs(rap - f) < 0.4999 * u) for (q = 2; q <= 6; q++) if (Math.abs(X.rd(QF, q) / s.Ks - f) < 0.4999 * u) return q; return 9; }
      var nq = prec ? chQ(nf) : 2; if (nq > 4 && chQ(nf + 1) < nq) nq = chQ(++nf);
      var fD = X.rd(rap, nf), q2 = X.sci(QF, prec ? nq : 2), qt = Q <= 0 ? "0" : eg ? ks2 : X.sci(Q, 2), kst = s.n + " : K_s = " + ks2, ftx = fD < 1000 ? X.fx(fD, Math.max(0, nf - 1 - X.ex(fD))) : fD < 9950 ? X.th(fD) : X.sci(fD, nf);   /* rapport calculé avant arrondi ; Q s'écrit avec assez de chiffres pour le redonner */
      var sy = X.head(ctx, W, eg ? [["Q = K_s = " + ks2, D.GREEN]] : [["Q = " + qt, D.INK], [over ? " > K_s" : " < K_s", over ? RED : D.GREEN]],
        depot ? ["juste après mélange : " + q2 + ", " + ftx + " fois K_s"] : end && prec ? (set > 0 ? [kst + " · le solide se forme, Q diminue", kst + " · Q diminue"] : [kst + " · Q vaut " + ftx + " fois K_s", kst]) : end && pass ? [kst + " · Q l'a dépassé un moment", kst] : v > 0 && !end ? [kst + " · Q change pendant qu'on verse", kst] : [kst],
        depot ? {t:"solide : " + mgTxt(mg), c:RED} : end && !prec ? {t:"limpide", c:D.GREEN} : null);
      /* ---- scène : deux béchers de même contenance ---- */
      var sh = 370; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = st.msg || (depot ? s.n + " s'est déposé : Q = K_s" : end && prec ? "Le solide se dépose, Q revient à K_s" : end ? (pass ? "Q est repassé sous K_s : solution limpide" : demo.on && st.cfg === 1 ? "On a dilué en mélangeant : Q < K_s, limpide" : "Q < K_s : la solution reste limpide") : over && !prec ? "Un précipité passager " + s.d + " peut apparaître" : over ? "Q dépasse K_s : " + (prec ? s.n + " précipite !" : "") : redis ? "Q repasse sous K_s : rien ne reste au fond" : v > 0 ? (r < TL[2] ? "Goutte à goutte : compare Q à K_s" : "On verse : compare Q à K_s") : "On verse " + s.src2 + " dans " + s.src1);
      X.step(ctx, msg, 24, sy + 21, W - 46, over || (end && prec && !depot) ? RED : end ? D.GREEN : D.INK, mob ? 15 : 17);
      var bench = sy + sh - 32, bw = mob ? 112 : 138, bh = mob ? 142 : 150, xL = 26 + Math.max(0, (W - 472) / 2) * 0.7, bx = W - 10 - (mob ? 14 : 20) - bw - xL + 26, by = bench - bh, cap = V <= 40 ? 50 : V <= 110 ? 150 : V <= 220 ? 300 : 500, lv = 0.86 * vol / cap, f0 = 0.86 * V2 / cap;
      var px0 = xL + bw, px1 = bx + 18, up = r < TL[3] ? X.u(r, TL[0], TL[1]) : 1 - X.u(r, TL[3] + 0.1, TL[4]), rem = f0 * (1 - v), aB = angBec(bw, bh, Math.max(0.004, rem));
      var back = r >= TL[3], tilt = aB * D.ease(back ? X.u(up, 0, 0.8) : X.u(up, 0.3, 1)), px = D.lerp(px0, px1, D.ease(X.u(up, 0.2, 1))), py = back ? by - 6 - 0.5 * bw * (1 - Math.sin(Math.min(tilt, Math.PI / 2))) : by - 16 * D.ease(up) - 46 * Math.sin(Math.PI * D.ease(up)) + 10 * D.ease(X.u(v, 0.55, 1));   /* le bécher descend en se vidant : vide et couché, il reste sous le titre */
      /* cadrage : au repos, les deux béchers en gros ; pendant le versement, le plan s'élargit ; le mélange fait, le receveur seul, agrandi au centre */
      var z0 = mob ? Math.min(1.28, (W - 62) / (2 * bw)) : 1.34, zi = 1 - D.ease(X.u(up, 0, 0.4)), zf = r < TL[3] ? 0 : D.ease(X.u(r, TL[3] + 0.3, TL[4])), z1 = r < TL[3] ? D.lerp(1, z0, zi) : D.lerp(1, 1.72, zf), ax = r < TL[3] ? bx + bw - bw * z1 / 2 : D.lerp(bx + bw / 2, W / 2, zf), fade = r < TL[3] ? 1 : 1 - X.u(r, TL[3] + 0.35, TL[4] - 0.2);
      function zx(q){ return ax + (q - bx - bw / 2) * z1; } function zy(q){ return bench + (q - bench) * z1; }
      X.bench(ctx, 22, W - 22, bench + 1); D.shadow(ctx, ax, bench + 3, bw * 0.6 * z1, 6, 0.2); if (r < TL[3]) D.shadow(ctx, xL + bw * z0 / 2, bench + 3, bw * 0.6 * z0, 6, 0.2 * (1 - X.u(up, 0, 0.3)));
      /* bécher receveur : solution du cation, puis mélange */
      var liq = X.LIQ(dk), nT = 20, nM = Math.round(D.clamp(nT * cA * V1 / (cA * V1 + cB * V2), 3, nT - 3)), nX = nT - nM, hs = Math.min(50 * D.clamp((Math.log10(Math.max(mg, 1e-4)) + 2.2) / 5, 0.12, 1), 0.5 * lv * bh);
      var restM = 1 - s.a * x / fM, restX = 1 - s.b * x / fX, aM = Math.max(1, Math.round(nM * (1 - (1 - restM) * gs))), aX = Math.round(nX * v * (1 - (1 - restX) * gs)); if (end) aX = Math.max(1, aX);
      ctx.save(); ctx.translate(ax, bench); ctx.scale(z1, z1); ctx.translate(-bx - bw / 2, -bench);
      var lyv = BKV.draw(ctx, D, bx, by, bw, bh, lv, liq, {shadow:false, inside:function(yl){
        if (trouble > 0) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(s.sol === "#eceff3" && !dk ? "#ffffff" : s.sol, 0.72 * trouble); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        var yb = by + bh - 4, hh = Math.max(4, yb - yl), E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-5 * st.dt);
        function ions(n, z, col, sd){ for (var q = 0; q < n; q++){ var id = z + q, ux = ((q + sd) * 0.75488 + 0.13) % 1, uy = ((q + sd) * 0.56984 + 0.37) % 1, tx = bx + 10 + ux * (bw - 20) + Math.sin(st.T * 0.9 + q + sd) * 4, ty = D.lerp(yl + 9, Math.max(yl + 10, yb - hs * Math.pow(gs, 0.8) * (prec ? 0.8 : 0) - 8), uy) + Math.cos(st.T * 0.8 + 2 * q + sd) * 2, p = M[id] || [z === "X" && !end ? px + 12 : tx, z === "X" && !end ? yl + 8 : ty]; E.push({id:id, x:D.lerp(p[0], tx, kr), y:D.lerp(p[1], ty, kr), m:1, c:[[0, 0, 4.8]], k:col}); } }
        ions(aM, "M", "#2f6fc4", 1); ions(aX, "X", "#e0862a", 30);
        var tasY = prec && gs > 0 ? yb - hs * Math.pow(gs, 0.8) : yb; X.sep(E, 2.4, 14, X.inRect(bx + 6, yl + 3, bx + bw - 6, Math.max(yl + 16, tasY)));
        if (trouble > 0) D.raw(ctx, function(){ var ng = Math.round(12 + 34 * trouble); for (i = 0; i < ng; i++){ var ph = (st.T * 0.42 + X.hs(i, 21)) % 1, gx = bx + 8 + X.hs(i, 22) * (bw - 16) + Math.sin(st.T * 2 + i) * 3, gy = yl + 5 + ph * (hh - 8); ctx.globalAlpha = Math.min(1, trouble * 1.6); D.ball(ctx, gx, gy, 1.8 + 1.6 * X.hs(i, 23), D.shade(s.sol, s.sol === "#eceff3" ? -0.14 : -0.08)); } ctx.globalAlpha = 1; });
        if (prec) X.heap(ctx, bx + 5, bx + bw - 5, by + bh - 3, hs, gs, s.sol, 7);
        E.forEach(function(e){ M2[e.id] = [e.x, e.y]; boule(ctx, e.x, e.y, 4.8, e.k); }); st.mem = M2; }}); ctx.restore();
      D.T(ctx, v >= 1 ? X.fx(V, 0) + " mL" : v > 0 ? "" : X.fx(V1, 0) + " mL", zx(bx + bw) - 12, Math.max(zy(by) + 13, zy(lyv) - 13), {s:15, w:800, c:D.INK, a:"right", halo:X.halo(ctx)});
      /* gouttes, puis filet ; bécher de l'anion */
      var gxp = px + 9; if (r > TL[1] && r < TL[2]) D.raw(ctx, function(){ var w = X.u(r, TL[1], TL[2]) * NG, f = (w % 1) / 0.72, yg; if (f < 1){ yg = D.lerp(py + 4, lyv, f * f); ctx.fillStyle = dk ? "#9cc6f2" : "#6fa9da"; ctx.beginPath(); ctx.moveTo(gxp, yg - 8); ctx.quadraticCurveTo(gxp + 5, yg, gxp, yg + 4); ctx.quadraticCurveTo(gxp - 5, yg, gxp, yg - 8); ctx.fill(); } else { ctx.strokeStyle = dk ? "rgba(200,225,250,.7)" : "rgba(80,130,180,.7)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(gxp, lyv + 1, 5 + 16 * (f - 1), 1.5 + 2 * (f - 1), 0, 0, 6.2832); ctx.stroke(); } });
      if (r >= TL[2] && r < TL[3]) D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(150,195,245,.8)" : "rgba(120,172,220,.9)"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(px + 2, py + 1); ctx.quadraticCurveTo(gxp, py + 5, gxp, Math.min(lyv, py + 34)); ctx.lineTo(gxp, lyv + 2); ctx.stroke(); });
      if (fade > 0.01){ ctx.save(); ctx.globalAlpha = fade; ctx.translate(xL, bench); ctx.scale(r < TL[3] ? z1 : 1, r < TL[3] ? z1 : 1); ctx.translate(-xL, -bench); becher2(ctx, px, py, bw, bh, tilt, rem, liq, {n:Math.round(nX * (1 - v)), col:"#e0862a"}); ctx.restore(); }
      G.b2 = v <= 0 ? [xL, bench - bh * z0, xL + bw * z0, bench] : [zx(bx), zy(by), zx(bx + bw), bench];
      var full = !mob || r >= TL[4], n1 = (full ? s.src1 + " : " : "") + s.cat, w1 = D.tw(ctx, n1, 14, 800), w3 = v > 0 ? D.tw(ctx, "+ " + s.an, 14, 800) + 6 : 0, xl = D.clamp(ax - (w1 + w3) / 2, 24, W - 20 - w1 - w3);
      if (v > 0 && r >= TL[4]) D.T(ctx, "mélange : " + s.cat + ", " + s.an + (prec && set > 0 ? " et " + s.n + "(s)" : ""), W / 2, bench + 17, {s:14, w:800, c:D.INK}); else { D.T(ctx, n1, xl, bench + 17, {s:14, w:800, c:CC, a:"left"}); if (v > 0) D.T(ctx, "+ " + s.an, xl + w1 + 6, bench + 17, {s:14, w:800, c:CX, a:"left"}); }
      if (v <= 0 && up < 0.12){ ctx.save(); ctx.globalAlpha = 1 - up / 0.12; D.T(ctx, (mob ? "" : s.src2 + " : ") + s.an, xL + bw * z0 / 2, bench + 17, {s:14, w:800, c:CX}); D.T(ctx, X.fx(V2, 0) + " mL", xL + bw * z1 - 12, Math.max(zy(by) + 13, bench - (bh - 4) * f0 * z1 - 13), {s:15, w:800, c:D.INK, a:"right", halo:X.halo(ctx)}); ctx.restore(); }
      /* ---- calcul ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var n = X.fit(function(q){ return X.sci(Math.pow(X.rd(fM, q), s.a) * Math.pow(X.rd(fX, q), s.b), prec ? nq : 2) === q2; }, 2, 7), fs = mob ? 13 : 15, L1, L2, L3, L4 = null, sc = X.sg;
      if (end){ L1 = [["[" + s.cat + "] = " + sc(cA, 2) + " × " + V1 + " ÷ " + V + " = "], [sc(fM, n), CC], [mob ? "" : " mol/L", CC]]; L2 = [["[" + s.an + "] = " + sc(cB, 2) + " × " + V2 + " ÷ " + V + " = "], [sc(fX, n), CX], [mob ? "" : " mol/L", CX]];
        var sy2 = "[" + s.cat + "][" + s.an + "]" + (s.b > 1 ? "²" : ""), op = sc(fM, n) + " × " + (s.b > 1 ? "(" + sc(fX, n) + ")²" : sc(fX, n)), rs = [[q2, prec ? RED : D.GREEN], [prec ? " > K_s" : " < K_s", prec ? RED : D.GREEN]];
        if (mob){ L3 = [["Au mélange : ", D.MUT], ["Q = " + sy2]]; L4 = [["= " + op + " = "]].concat(rs); } else L3 = [["Au mélange : ", D.MUT], ["Q = " + sy2 + " = " + op + " = "]].concat(rs); }
      else if (demo.on && st.cfg === 1){ var q0 = Math.pow(cA, s.a) * Math.pow(cB, s.b); L1 = [["Avant mélange : [" + s.cat + "] = [" + s.an + "] = " + sc(cA, 2) + (mob ? "" : " mol/L")]]; L2 = [["leur produit vaut " + X.sci(q0, 2) + " > K_s"]]; L3 = [["mais le mélange dilue chaque ion", D.MUT]]; }
      else { L1 = [["Avant mélange :", D.MUT]]; L2 = [["[" + s.cat + "] = " + sc(cA, 2) + " mol/L", CC], [" · " + X.fx(V1, 0) + " mL", D.MUT]]; L3 = [["[" + s.an + "] = " + sc(cB, 2) + " mol/L", CX], [" · " + X.fx(V2, 0) + " mL", D.MUT]]; }
      [L1, L2, L3, L4].forEach(function(L, j){ if (!L) return; var z = fs; while (z > 11 && X.segW(ctx, L, z) > W - 48) z -= 0.5; X.seg(ctx, L, 24, gy + 18 + j * (mob ? 17 : 21), z, "left"); });
      /* ---- échelle de Q ---- */
      var gL = 33, gR = W - (mob ? 27 : 33), gb = gy + gh - 34, lk = Math.log10(s.Ks); function X0(l){ return gL + (D.clamp(l, -16, -2) + 16) / 14 * (gR - gL); } G.iq = function(p){ return (p - gL) / (gR - gL) * 14 - 16; }; G.g = [gL, gb - 20, gR, gb + 16];
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gL, gb - 8, gR - gL, 16, 8); ctx.clip(); ctx.fillStyle = dk ? "#1f4a3c" : "#cfe9dd"; ctx.fillRect(gL, gb - 8, X0(lk) - gL, 16); ctx.fillStyle = dk ? "#5a2a2c" : "#f6cfca"; ctx.fillRect(X0(lk), gb - 8, gR - X0(lk), 16); ctx.restore(); });
      var xk = X0(lk), xq = depot ? xk : X0(Q > 0 ? Math.log10(Q) : -16), xs = X0(Math.log10(QF)), dep = end && prec && set > 0;
      /* noms des deux zones : ils se décalent pour laisser passer Q */
      /* arc : flèche de retour sous la barre, quand « précipité » ne tient ni entre les deux cercles, ni à droite */
      var wp = D.tw(ctx, "précipité", 13, 800) * 11 / 13, arc = dep && (xs - xq < 44 || (xs - xq - 58 < wp && gR - xs - 14 < wp));
      function zone(t, a, b, col){ var w0 = D.tw(ctx, t, 13, 800), nd = w0 * 11 / 13, P = [xk].concat([xq], dep ? [xs] : []).filter(function(v){ return v >= a - 1 && v <= b + 1; }).concat([a - 6, b + 6]).sort(function(p, q){ return p - q; }), best = null, nb = 0, z = 13;
        for (var j = 1; j < P.length; j++){ var l0 = P[j - 1], h0 = P[j], g2 = h0 - l0 - 20 - (dep && !arc && l0 >= xq - 0.5 && h0 <= xs + 0.5 ? 38 : 0); if (g2 > nb + 0.5){ nb = g2; best = (l0 + h0) / 2; } }
        if (nb < nd && dep && col === RED && xs - xk - 16 >= nd){ best = (xk + xs) / 2; nb = xs - xk - 16; }   /* le point Q passe un instant devant le mot */
        if (nb < nd){ var rt = xq + 14 + w0 < W - 18; D.T(ctx, t, xq + (rt ? 14 : -14), gb - 20, {s:13, w:800, c:col, a:rt ? "left" : "right", halo:X.halo(ctx)}); return null; }   /* pas de place dans la barre : à côté de Q */
        while (z > 11 && w0 * z / 13 > nb) z -= 0.5; D.T(ctx, t, best, gb, {s:z, w:800, c:col}); return [best - w0 * z / 26 - 3, best + w0 * z / 26 + 3]; }
      zone("limpide", gL, xk, D.GREEN); var zp = zone("précipité", xk, gR, RED);
      [-16, -14, -12, -10, -8, -6, -4, -2].forEach(function(e){ if (Math.abs(X0(e) - xk) < 32) return; D.line(ctx, [[X0(e), gb + 9], [X0(e), gb + 13]], dk ? "#8a97aa" : "#8a95a3", 1.2); if (!(arc && X0(e) > xk && X0(e) < xs + 18)) D.T(ctx, "10" + X.sup(e), X0(e), gb + 23, {s:12, w:600, c:D.MUT}); });
      D.line(ctx, [[xk, gb - 13], [xk, gb + 13]], D.INK, 2.4); D.T(ctx, "K_s", dep && xs - xk < 44 ? xk - 3 : xk, gb + 25, {s:15, w:800, c:D.INK});
      if (dep){   /* départ (juste après mélange) : cercle vide ; flèche du retour à K_s */
        if (arc && xs - xq > 14){ ctx.save(); ctx.strokeStyle = RED; ctx.fillStyle = RED; ctx.lineWidth = 2.4; ctx.lineCap = "round"; var xe = xq + 5; ctx.beginPath(); ctx.moveTo(xs, gb + 9); ctx.quadraticCurveTo((xs + xe) / 2 + 3, gb + 22, xe + 4, gb + 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xe - 1, gb + 8.5); ctx.lineTo(xe + 8.5, gb + 11); ctx.lineTo(xe + 2, gb + 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
        else if (!arc){ var xa0 = xs - 8; if (zp && zp[0] > xq + 20 && zp[1] < xs - 6){ D.line(ctx, [[xa0, gb], [zp[1] + 3, gb]], RED, 2.2); xa0 = zp[0] - 3; } D.arrow(ctx, xa0, gb, xq + 9, gb, RED, 2.2, 9); }
        ctx.strokeStyle = RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(xs, gb, 6.5, 0, 6.2832); ctx.stroke(); var ta = xs + D.tw(ctx, "au mélange", 12, 700) < W - 18 ? "left" : "right"; if (ta === "left" ? xs - 7 > xq + 11 : xs + 7 - D.tw(ctx, "au mélange", 12, 700) > xq + 11) D.T(ctx, "au mélange", xs + (ta === "left" ? -7 : 7), gb - 19, {s:12, w:700, c:RED, a:ta, halo:X.halo(ctx)}); }
      var cq = over ? RED : D.GREEN; ctx.fillStyle = cq; ctx.beginPath(); ctx.arc(xq, gb, 7, 0, 6.2832); ctx.fill(); D.raw(ctx, function(){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xq, gb, 7, 0, 6.2832); ctx.stroke(); });
      D.T(ctx, "Q", D.clamp(xq, gL + 4, gR - 4), gb - 20, {s:16, w:800, c:cq, halo:X.halo(ctx)});
      /* ---- lectures ---- */
      /* pas en avance sur l'image : le résultat s'écrit une fois le mélange fini, la masse une fois le dépôt formé */
      ro.set(0, end ? X.htm(X.sg(fM, 2)) + " mol/L" : "—"); ro.set(1, end ? X.htm(X.sg(fX, 2)) + " mol/L" : "—"); ro.set(2, (eg ? "K<sub>s</sub> = " : "") + X.htm(qt)); ro.set(3, X.htm(ks2)); ro.set(4, !end || (prec && !depot) ? "—" : prec ? X.htm(mgTxt(mg)) : "aucun");
      if (!end || (prec && !depot)) nt.set(over ? (prec ? "Q dépasse K<sub>s</sub> : le précipité se forme." : "Q dépasse K<sub>s</sub> : un précipité passager peut apparaître.") : "Q change pendant qu’on verse : compare-le à K<sub>s</sub>.", "");
      else if (prec) nt.set("Juste après mélange, Q = " + X.htm(q2) + " &gt; K<sub>s</sub> : " + s.n + " précipite. À l’équilibre il reste [" + s.cat + "] = " + X.htm(X.sg(fM - s.a * x, 2)) + " mol/L et [" + s.an + "] = " + X.htm(X.sg(fX - s.b * x, 2)) + " mol/L : le produit " + (s.b > 1 ? "[" + s.cat + "][" + s.an + "]²" : "[" + s.cat + "][" + s.an + "]") + " vaut de nouveau K<sub>s</sub>. L’épaisseur du dépôt n’est pas à l’échelle.", "warn");
      else nt.set((pass ? "Pendant le versement, Q dépasse K<sub>s</sub> un moment, puis la dilution le fait redescendre : un précipité passager peut apparaître, puis se redissoudre. " : "") + (QF > 0.5 * s.Ks ? "Q &lt; K<sub>s</sub>, mais proche : solution limpide, presque saturée." : "Q &lt; K<sub>s</sub> : la solution " + (pass ? "finale est" : "reste") + " limpide."), "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; var i = st.t < DUR[0] ? 0 : 1, u = i ? st.t - DUR[0] : st.t; if (i && u > DUR[1]){ st.t = 0; i = 0; u = 0; } if (st.cfg !== i){ st.cfg = i; apply(i); }
        st.r = Math.max(0, u - Q0[i]); st.msg = u < Q0[i] + 1.3 ? (i ? "AgCl, le piège : on dilue en mélangeant" : "Pb²⁺ + I⁻ : est-ce que PbI₂ précipite ?") : null; }
      else if (st.play){ st.r += dt; if (st.r > TL[5] + 1) st.play = false; }
      render(); }).play();
  }
});

/* ---------- 2. Tableau ICE : le réacteur avance jusqu'à Q = K, le tableau se remplit ---------- */
SFA.sim({
  id:"uc-c06-ice-kc-kp", ch:"c06", tag:"Calcul d’équilibre",
  titre:"Tableau ICE : résolution exacte ou approximation ?",
  resume:"Compare x exact et x approché, teste la règle des 5 %, et passe de Kc à Kp.",
  but:"Dans le réacteur, A se transforme jusqu’à ce que Q rejoigne K<sub>c</sub>. Le tableau ICE (initial, changement, équilibre) se remplit et donne x. Peut-on négliger x devant c₀ ? Change K<sub>c</sub> et c₀, ou glisse le trait K<sub>c</sub> de la jauge.",
  aRetenir:"On néglige x devant c₀ seulement si x/c₀ &lt; 5 %. K<sub>p</sub> = K<sub>c</sub>·(RT)<sup>Δn</sup> avec R = 0,0821 L·atm/(mol·K) quand K<sub>c</sub> est en mol/L et K<sub>p</sub> en atm.",
  piege:"Approximer quand K<sub>c</sub> est grande ou c₀ petite : l’erreur devient énorme (x ne peut pas dépasser c₀). Oublier le facteur 2 de « 2x » dans K<sub>c</sub> = (2x)²/(c₀ − x).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var ty = k.seg("Équilibre (gaz)", [["A2B", "A ⇌ 2 B"], ["ABC", "A ⇌ B + C"]], "A2B", man);
    var lc = k.slider("log₁₀ c₀ (mol/L)", -3, 0.5, 0.1, -1, "", man);
    var lk = k.slider("log₁₀ K<sub>c</sub>", -6, 1, 0.1, -3, "", man);
    var T = k.slider("Température (pour K<sub>p</sub>)", 250, 600, 1, 298, "K", function(){ man(); st.kp = true; });
    k.button("Refaire la réaction", function(){ demo.stop(); st.msg = null; st.kp = false; st.r = 0; st.tl = TA; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; st.kp = false; });
    var ro = k.readouts(["x exact", "x approché", "Écart", "x / c₀", "K<sub>p</sub> (atm)"]);
    var nt = k.note("", "");
    /* déroulement : I, C, E posés, réaction (r0 → r1), palier visible, puis une ligne de calcul toutes les 2 s ; TA = premier cas et « Refaire la réaction », TB = second cas de la démo */
    var TA = {C:0.1, E:0.6, r0:1.3, r1:3.8, x:5.3, l1:5.3, l2:7.3, l4:9.3, chip:9.3, fin:11.4}, TB = {C:0, E:0, r0:0.1, r1:1.6, x:1.8, l1:3.1, l2:5.1, l4:7.1, chip:1.8, fin:10.2};
    var st = {t:0, cfg:-1, r:0, play:false, T:0, drag:false, sh:0, tl:TA, b:[], mem:{}, dt:0, kp:false}, G = {}, tick = X.clock(), N = 40, NC = 8, NR = 5;
    var PERM = []; (function(){ for (var i = 0; i < N; i++){ PERM.push((i * 27 + 7) % N); st.b.push(0); } })();
    function man(){ demo.stop(); st.msg = null; st.kp = false; st.r = 99; st.tl = TA; st.play = false; }
    c.pointer(function(type, p){
      var on = X.inBox(G.g, p, 12); if (type === "move"){ c.cv.style.cursor = on ? "ns-resize" : "default"; return; }
      if (type === "down" && on){ st.k0 = lk.value; st.y0 = p.y; man(); st.drag = true; }
      if (st.drag && type === "drag"){ lk.set(Math.round(D.clamp(st.k0 + (st.y0 - p.y) / 22, -6, 1) * 10) / 10); render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), A2 = ty.value === "A2B", r = st.r, TL = st.tl, i, n;
      var c0 = X.rd(Math.pow(10, lc.value), 2), K = X.rd(Math.pow(10, lk.value), 2), m = A2 ? 4 : 1, x = 2 * K * c0 / (K + Math.sqrt(K * K + 4 * m * K * c0));   /* m·x² + K·x − K·c₀ = 0 */
      var xa = Math.sqrt(K * c0 / m), nb = A2 ? 2 : 1, frac = x / c0;
      /* chiffres de [A] = c₀ − x : pas plus que la soustraction n'en garde */
      function nA(q){ var a = X.rd(x, q), e = X.rd(c0 - a, 9); return e > 0 ? D.clamp(X.ex(e) - X.ex(a) + q, 0, q) : 0; }
      /* 3 ou 4 chiffres sur x et sur x approché ; l'écart, à 2 chiffres (1 sous 1 %), est celui des deux nombres affichés, et 3 chiffres ne suffisent que s'il coïncide avec l'écart exact */
      var ec = (xa / x - 1) * 100; function e1(g){ return g < 0.095 ? 0 : X.rd(g, g < 0.95 ? 1 : 2); } function ecT(g){ g = e1(g); return g === 0 ? (ec < 0.095 ? "< 0,1 %" : "≈ 0,1 %") : "+" + (g >= 10 ? X.th(g) : X.fx(g, 1)) + " %"; }
      function gq(q){ return (X.rd(xa, q) / X.rd(x, q) - 1) * 100; }
      function bonK(q){ var a = X.rd(x, q), b = X.rd(nb * a, q), z = nA(q); for (; z > 0; z--) if (X.rd(c0 - a, z) === X.rd(c0 - x, z) && X.sci(b * b / X.rd(c0 - a, z), 2) === X.sci(K, 2)) return z; return 0; }   /* nombre de chiffres de [A] pour lequel l'opération écrite redonne K_c */
      n = bonK(3) && (xa >= c0 || e1(gq(3)) === e1(ec)) ? 3 : bonK(4) ? 4 : bonK(3) ? 3 : 4;
      /* réaction presque totale : x arrondi vaut presque c₀, la soustraction ne garde rien ; [A] vient alors de x non arrondi et s'écrit telle quelle */
      var tot = !bonK(n), xd = X.rd(x, n), Bd = X.rd(nb * xd, n), zA = tot ? X.fit(function(z){ return X.sci(Bd * Bd / X.rd(c0 - x, z), 2) === X.sci(K, 2); }, 2, 4) : bonK(n), Ad = X.rd(tot ? c0 - x : c0 - xd, zA), na = xa >= c0 ? 3 : n, xad = X.rd(xa, na), gd = (xad / xd - 1) * 100;
      var u = X.u(r, TL.r0, TL.r1), pr = u >= 1 ? 1 : (1 - Math.exp(-4.2 * u)) / (1 - Math.exp(-4.2)), xn = x * pr, Q = (nb * xn) * (nb * xn) / (c0 - xn), eqd = r >= TL.r1 || (Q > 0 && X.sg(Q, 2) === X.sg(K, 2));
      var CA = dk ? "#7fb2ff" : "#1a5fa8", CB = dk ? "#ffb35c" : "#c26a0c", CC = dk ? "#4fd0a0" : "#0f7a5c", ok5 = frac < 0.05;
      c.clear(); D.bg(ctx, W, H, 24);
      var kt = "K_c = " + X.sg(K, 2), eqn = A2 ? "A ⇌ 2 B" : "A ⇌ B + C";
      var sy = X.head(ctx, W, r >= TL.x ? [["x = " + X.sg(xd, n) + " mol/L"]] : eqd ? [["Q = K_c = " + X.sg(K, 2), D.GREEN]] : [["Q = " + X.sg(Q, 2), D.INK], [" < K_c", D.ORANGE]], [eqn + " · " + kt + " · c₀ = " + X.sg(c0, 2) + " mol/L"], r >= TL.chip ? {t:"x/c₀ " + (pc(frac).charAt(0) === "≈" ? "" : "= ") + pc(frac) + " %", c:ok5 ? D.GREEN : D.RED} : null);
      function pc(f){ var q = f * 100, z = X.fit(function(b){ return (X.rd(q, b) < 5) === (q < 5) && X.rd(q, b) !== 5; }, 2, 5); return X.rd(q, z) >= 100 ? "≈\u202f100" : X.sg(q, z); }
      /* ---- réacteur ---- */
      var sh = 262; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = st.msg || (r < TL.r0 ? "On part de A seul : Q = 0" : !eqd ? "Q < K_c : A se transforme" : "Q = K_c : équilibre atteint");
      X.step(ctx, msg, 24, sy + 21, W - 46, eqd ? D.GREEN : D.INK, mob ? 15 : 17);
      var vx = 24, vy = sy + 42, vw = mob ? Math.min(206, W - 144) : D.clamp(W - 180, 292, 470), vh = sh - 42 - 46, fl = 12;
      D.shadow(ctx, vx + vw / 2, vy + vh + 5, vw * 0.5, 6, 0.2);
      D.raw(ctx, function(){ D.rr(ctx, vx + 4, vy + 5, vw - 8, vh - 10, 10); ctx.fillStyle = D.lin(ctx, 0, vy, 0, vy + vh, dk ? [[0, "rgba(160,190,230,.20)"], [0.18, "rgba(160,190,230,.07)"], [0.8, "rgba(160,190,230,.07)"], [1, "rgba(160,190,230,.18)"]] : [[0, "#d5e2ef"], [0.18, "#f2f7fc"], [0.8, "#f2f7fc"], [1, "#d5e2ef"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); });
      /* 40 molécules A au départ ; celles qui ont réagi montrent leurs deux entités séparées ; à l'équilibre, elles se relaient */
      var ix = vx + fl + 3, iw = vw - 2 * fl - 6, iy = vy + 8, ih = vh - 16, cw = iw / NC, chh = ih / NR, rb = mob ? 4.8 : 6, nF = Math.round(N * frac), nR = Math.min(nF, Math.max(Math.round(N * xn / c0), r >= TL.r0 ? 1 : 0)), E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-7 * st.dt), HL = [];
      function pos(id, tx, ty2, x0, y0){ var q = M[id] || [x0 == null ? tx : x0, y0 == null ? ty2 : y0]; return [D.lerp(q[0], tx, kr), D.lerp(q[1], ty2, kr)]; }
      for (i = 0; i < N; i++){ var s = ((PERM[i] - Math.floor(st.sh)) % N + N) % N, goal = s < nR ? 1 : 0; st.b[i] = r >= 90 && st.dt === 0 ? goal : D.clamp(st.b[i] + (goal ? 1 : -1) * st.dt / 0.4, 0, 1);
        var b = st.b[i], col = i % NC, row = Math.floor(i / NC), bxx = ix + (col + 0.5) * cw + (X.hs(i, 3) - 0.5) * 5, byy = iy + (row + 0.5) * chh + (X.hs(i, 4) - 0.5) * 5, w1 = Math.sin(st.T * 1.1 + i * 2.4) * 2.4, w2 = Math.cos(st.T * 0.9 + i * 1.7) * 2.4, an = i * 2.4 + 0.5 * Math.sin(st.T * 0.5 + i * 1.9), hx = Math.cos(an) * rb * 0.86, hy = Math.sin(an) * rb * 0.86;
        if (b > 0.3){ var q0 = M["m" + i]; [1, -1].forEach(function(sg){ var id = "b" + i + sg, P = pos(id, bxx + sg * (cw * 0.25 + w1 * 0.6), byy + sg * chh * (i % 2 ? 0.24 : -0.24) + w2 * sg, q0 && q0[0] + sg * hx, q0 && q0[1] + sg * hy); E.push({id:id, x:P[0], y:P[1], m:1, c:[[0, 0, rb]], k:sg > 0 || A2 ? 1 : 2}); }); if (b < 1 && goal) HL.push([bxx, byy, 1 - b]); }
        else { var qa = M["b" + i + 1], qb = M["b" + i + -1], P = pos("m" + i, bxx + w1, byy + w2, qa && qb && (qa[0] + qb[0]) / 2, qa && qb && (qa[1] + qb[1]) / 2); E.push({id:"m" + i, x:P[0], y:P[1], m:1, c:[[hx, hy, rb], [-hx, -hy, rb]], k:0}); } }
      X.sep(E, 2.4, 16, X.inRect(vx + fl + 2, vy + 4, vx + vw - fl - 2, vy + vh - 4));
      if (nR <= 4 || r < TL.r0 + 1) HL.forEach(function(h){ D.glow(ctx, h[0], h[1], 26, "#ffb040", 0.75 * Math.sin(Math.PI * Math.min(1, h[2] * 1.4))); });
      var i0 = PERM.indexOf(0), hq = r - TL.r0; if (nR && hq > 0 && hq < 1.1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, hq / 1.1)); ctx.strokeStyle = "#e08a1e"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(ix + (i0 % NC + 0.5) * cw, iy + (Math.floor(i0 / NC) + 0.5) * chh, 15 + 6 * D.ease(hq / 0.6), 0, 6.2832); ctx.stroke(); ctx.restore(); });
      E.forEach(function(e){ M2[e.id] = [e.x, e.y]; e.c.forEach(function(z){ boule(ctx, e.x + z[0], e.y + z[1], z[2], ["#2f6fc4", "#e0862a", "#1f9a72"][e.k]); }); }); st.mem = M2; st.E = E;
      [vx, vx + vw - fl].forEach(function(fx2){ D.box(ctx, fx2, vy - 5, fl, vh + 10, "#cdd5df", 4); D.raw(ctx, function(){ [0.12, 0.5, 0.88].forEach(function(q){ ctx.fillStyle = "#7d8a9b"; ctx.beginPath(); ctx.arc(fx2 + fl / 2, vy - 5 + (vh + 10) * q, 2.6, 0, 6.2832); ctx.fill(); }); }); });
      /* équation avec les entités */
      var ey = sy + sh - 20, ex = vx + (mob ? 20 : 48); function ent(kind, x0){ if (kind === "A"){ boule(ctx, x0, ey, 6.5, "#2f6fc4"); boule(ctx, x0 + 11, ey, 6.5, "#2f6fc4"); return 24; } boule(ctx, x0, ey, 6.5, kind === "B" ? "#e0862a" : "#1f9a72"); return 13; }
      ex += ent("A", ex) - 2; ex += D.T(ctx, "A", ex, ey, {s:16, w:800, c:CA, a:"left"}) + 9; ex += D.T(ctx, "⇌", ex, ey, {s:19, w:800, a:"left"}) + 10; if (A2) ex += D.T(ctx, "2", ex, ey, {s:16, w:800, a:"left"}) + 11; else ex += 5; ex += ent("B", ex) - 3; ex += D.T(ctx, "B", ex, ey, {s:16, w:800, c:CB, a:"left"}) + 8; if (!A2){ ex += D.T(ctx, "+", ex, ey, {s:16, w:800, a:"left"}) + 14; ex += ent("C", ex) - 3; D.T(ctx, "C", ex, ey, {s:16, w:800, c:CC, a:"left"}); }
      /* jauge verticale : Q monte vers Kc (échelle logarithmique) */
      var gx0 = vx + vw + (mob ? 20 - 4 * X.nar(W) : 30), gyb = sy + sh - 26, gyt = sy + 50, yK = gyt + 26; function yQ(l){ return D.clamp(yK - l / 4 * (gyb - yK), gyt, gyb); }
      G.g = [gx0 - 9, gyt, W - 20, yK + 14];
      D.raw(ctx, function(){ D.rr(ctx, gx0 - 6, gyt, 12, gyb - gyt, 6); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); });
      var yq = Q > 0 ? yQ(Math.log10(Q / K)) : gyb - 4, qc = eqd ? D.GREEN : D.ORANGE; D.raw(ctx, function(){ D.rr(ctx, gx0 - 6, yq, 12, gyb - yq, 6); ctx.fillStyle = eqd ? (dk ? "#2f9e78" : "#8fd0b7") : (dk ? "#b57a2a" : "#f3c98a"); ctx.fill(); });
      D.line(ctx, [[gx0 - 12, yK], [gx0 + 14, yK]], D.INK, 2.6); D.T(ctx, "K_c", gx0 + 18, yK - 9, {s:16, w:800, a:"left"}); D.T(ctx, X.sg(K, 2), gx0 + 18, yK + 9, {s:14, w:700, a:"left", c:D.MUT});
      X.dot(ctx, gx0, yq, qc, 7); var qty = Math.max(yq, yK + 36); D.T(ctx, "Q", gx0 + 18, Math.min(qty, gyb - 14), {s:16, w:800, a:"left", c:qc}); D.T(ctx, eqd ? "= K_c" : X.sg(Q, 2), gx0 + 18, Math.min(qty, gyb - 14) + 18, {s:14, w:700, a:"left", c:qc});
      /* ---- tableau ICE ---- */
      var ty0 = sy + sh + 8, th = 104; D.card(ctx, 10, ty0, W - 20, th);
      var cols = A2 ? [0.55, 0.83] : mob ? [0.40, 0.63, 0.86] : [0.44, 0.66, 0.88], X1 = function(q){ return 10 + (W - 20) * q; }, y0 = ty0 + 15, dy = 25, ts = mob ? 14 : 16, hd = A2 ? [["[A]", CA], ["[B]", CB]] : [["[A]", CA], ["[B]", CB], ["[C]", CC]];
      D.T(ctx, "en mol/L", 24, y0, {s:12, w:700, c:D.MUT, a:"left"}); hd.forEach(function(q, j){ D.T(ctx, q[0], X1(cols[j]), y0, {s:ts, w:800, c:q[1]}); });
      ["Initial", "Changement", "Équilibre"].forEach(function(l, j){ var yy = y0 + 23 + j * dy; D.raw(ctx, function(){ if (j === 2){ D.rr(ctx, 16, yy - 12, W - 32, 24, 6); ctx.fillStyle = dk ? "rgba(79,208,160,.14)" : "#e8f5ef"; ctx.fill(); } }); var s2 = mob ? (A2 ? 13 : 12) : 14; D.T(ctx, l.charAt(0), 24, yy, {s:s2 + 2, w:800, c:D.INK, a:"left"}); D.T(ctx, l.slice(1), 24 + D.tw(ctx, l.charAt(0), s2 + 2, 800), yy + 0.5, {s:s2, w:600, c:D.MUT, a:"left"}); });
      var sx = X.sg(xd, n), sB = X.sg(Bd, n), cz = X.sg(c0, 2), num = r >= TL.x, RW = [[cz].concat(A2 ? ["0"] : ["0", "0"]), r >= TL.C ? (num && !tot ? ["−" + sx].concat(A2 ? ["+" + sB] : ["+" + sx, "+" + sx]) : ["− x"].concat(A2 ? ["+ 2x"] : ["+ x", "+ x"])) : [], r >= TL.E ? (num ? [X.sg(Ad, zA)].concat(A2 ? [sB] : [sx, sx]) : [cz + " − x"].concat(A2 ? ["2x"] : ["x", "x"])) : []];
      RW.forEach(function(R, j){ R.forEach(function(v, q){ var z = ts, mx = (W - 20) * (A2 ? 0.27 : mob ? 0.205 : 0.21); while (z > 11 && D.tw(ctx, v, z, 800) > mx) z -= 0.5; D.T(ctx, v, X1(cols[q]), y0 + 23 + j * dy, {s:z, w:800, c:j === 2 ? hd[q][1] : D.INK}); }); });
      /* ---- calculs ---- */
      var gy = ty0 + th + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var fs = mob ? 13 : 15, L = [], ph = A2 ? "(2x)²" : "x²", Kp = K * 0.0821 * T.value;
      function l1(d){ return [["K_c = " + ph + " ÷ " + d + " = (" + (A2 ? sB : sx) + ")² ÷ " + X.sg(Ad, zA) + " = "], [X.sg(K, 2), D.GREEN]]; }
      if (r >= TL.l1) L.push(l1(tot || X.segW(ctx, l1("(c₀ − x)"), 11) > W - 48 ? "[A]" : "(c₀ − x)"));
      if (r >= TL.l2) L.push([["en négligeant x : x ≈ " + (A2 ? "½" : "") + "√(K_c·c₀) = " + X.sg(xad, na)]]);
      if (r >= TL.l4) L.push(ok5 ? [["x/c₀ < 5 % : approximation permise, écart " + ecT(gd), D.GREEN]] : [[xad >= c0 ? "x/c₀ > 5 % : interdite, on trouve x " + (xad > c0 ? "> c₀ !" : "= c₀ !") : "x/c₀ > 5 % : approximation interdite, écart " + ecT(gd), D.RED]]);
      L.forEach(function(q, j){ var z = fs; while (z > 11 && X.segW(ctx, q, z) > W - 48) z -= 0.5; X.seg(ctx, q, 24, gy + 19 + j * 25, z, "left"); });
      /* part de A transformée : x/c₀ sur une barre de longueur c₀, limite des 5 % */
      if (st.kp && r >= TL.l4 && !demo.on) [[["K_p = K_c·(RT)^{Δn}, avec Δn = 2 − 1 = 1"]], [["= " + X.sg(K, 2) + " × (0,0821 × " + T.value + ")¹ = "], [X.sg(Kp, 2) + " atm", D.BLUE]]].forEach(function(q, j){ var z = fs; while (z > 11 && X.segW(ctx, q, z) > W - 48) z -= 0.5; X.seg(ctx, q, 24, gy + 98 + j * 23, z, "left"); });
      else if (L.length && r >= TL.chip) D.raw(ctx, function(){ var bl = 24, br = W - 24, yy = gy + gh - 40, x5 = D.lerp(bl, br, 0.05), cc = ok5 ? (dk ? "#4fd0a0" : D.GREEN) : (dk ? "#ff8a7e" : D.RED);
        D.rr(ctx, bl, yy, br - bl, 12, 6); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = cc; ctx.fillRect(bl, yy, (br - bl) * frac, 12); ctx.restore();
        var ink = dk ? "#e6edf7" : D.INK, mu = dk ? "#a9b6c9" : D.MUT; D.line(ctx, [[x5, yy - 5], [x5, yy + 17]], ink, 2.2); D.T(ctx, "limite 5 %", Math.max(bl, x5 - 8), yy + 25, {s:13, w:800, c:ink, a:"left"}); D.T(ctx, "c₀ (100 %)", br, yy + 25, {s:13, w:700, c:mu, a:"right"}); var xw = D.lerp(bl, br, frac); D.T(ctx, "x", Math.max(bl + 5, (bl + xw) / 2) + (Math.abs((bl + xw) / 2 - x5) < 9 ? (xw > x5 + 12 ? 10 : -4) : 0), yy - 9, {s:14, w:800, c:cc}); });
      if (r < Math.max(TL.l1, TL.chip) && !(L.length && TL.chip < TL.l1)){   /* pendant la réaction : les concentrations se tracent ; le graphe se réduit quand le calcul commence */
        var tf = (TL.r1 - TL.r0) / (TL.l1 - TL.r0), ut = X.u(r, TL.r0, TL.l1), gr = D.ease(X.u(r, TL.l1, TL.l1 + 0.5)), LR = function(a, b){ return D.lerp(a, b, gr); }, ym = Math.max(1.08, 1.1 * nb * frac), g = X.plot(ctx, {L:LR(50, W * 0.5), R:W - (A2 ? 62 : 72), T:LR(gy + 32, gy + 66), B:gy + gh - LR(24, 16), x0:0, x1:1, y0:0, y1:ym, xt:[0.25, 0.5, 0.75, 1].map(function(v){ return [v]; }), yt:[[0, "0"], [1, "c₀"]], yl:gr > 0 ? null : "concentrations", ylx:24});
        function av(q){ q = Math.min(1, q / tf); return (1 - Math.exp(-4.2 * q)) / (1 - Math.exp(-4.2)); }
        if (eqd){ D.line(ctx, [[g.X(tf), g.T], [g.X(tf), g.B]], D.GREEN, 1.3, [4, 4]); if (gr <= 0) D.T(ctx, "équilibre : palier", g.R, g.T - 14, {s:13, w:800, c:D.GREEN, a:"right"}); }
        if (gr <= 0) D.T(ctx, "temps", g.R, g.B + 13, {s:13, w:700, c:D.INK, a:"right"});
        [[CA, function(q){ return 1 - frac * q; }, "[A]"], [CB, function(q){ return nb * frac * q; }, A2 ? "[B]" : "[B], [C]"]].forEach(function(q){ var P = []; for (var j = 0; j <= 50; j++){ var uu = ut * j / 50; P.push([g.X(uu), g.Y(Math.min(ym, q[1](av(uu))))]); } if (ut > 0) D.line(ctx, P, q[0], 3); var e2 = P[50]; X.dot(ctx, e2[0], e2[1], q[0], 5); q.y = e2[1]; q.x = e2[0]; });
        var yA = g.Y(1 - frac * pr), yB = g.Y(Math.min(ym, nb * frac * pr)), xe = g.X(ut); if (Math.abs(yA - yB) < 17){ var md = (yA + yB) / 2, sg = yA <= yB ? 1 : -1; yA = md - 8.5 * sg; yB = md + 8.5 * sg; }
        D.T(ctx, "[A]", xe + 11, yA, {s:14, w:800, c:CA, a:"left", halo:X.halo(ctx)}); D.T(ctx, A2 ? "[B]" : "[B]=[C]", xe + 11, Math.min(yB, g.B - 8), {s:A2 ? 14 : 12, w:800, c:CB, a:"left", halo:X.halo(ctx)}); }
      /* ---- lectures ---- */
      ro.set(0, r >= TL.x ? X.htm(sx) + " mol/L" : "—"); ro.set(1, r >= TL.l2 ? X.htm(X.sg(xad, na)) + " mol/L" : "—"); ro.set(2, r >= TL.l4 ? ecT(gd) : "—"); ro.set(3, r >= TL.chip ? pc(frac) + " %" : "—"); ro.set(4, r >= TL.l4 ? X.htm(X.sg(Kp, 2)) : "—");
      if (r < TL.l4) nt.set(eqd ? "À l’équilibre, Q = K<sub>c</sub>. On peut calculer x, puis comparer x à c₀." : "Q &lt; K<sub>c</sub> : A se transforme. Le tableau donne les concentrations en fonction de x.", "");
      else nt.set((ok5 ? "x/c₀ &lt; 5 % : l’approximation c₀ − x ≈ c₀ est valable (" + (A2 ? "x ≈ ½√(K<sub>c</sub>·c₀)" : "x ≈ √(K<sub>c</sub>·c₀)") + ")." : "x/c₀ ≥ 5 % : l’approximation n’est plus valable, on résout l’équation du second degré " + (A2 ? "4x² + K<sub>c</sub>·x − K<sub>c</sub>·c₀ = 0" : "x² + K<sub>c</sub>·x − K<sub>c</sub>·c₀ = 0") + "." + (frac > 0.9 ? " La réaction est presque totale." : "")) + " Le réacteur montre 40 molécules A au départ" + (nF === 0 ? ", trop peu pour en voir une transformée (moins de 1 sur 40)" : "") + " (Δn = 1 pour ces deux équilibres). K<sub>p</sub> = K<sub>c</sub>·(RT)<sup>Δn</sup> = " + X.htm(X.sg(K, 2)) + " × (0,0821 × " + T.value + ")<sup>1</sup> = " + X.htm(X.sg(Kp, 2)) + ", pressions en atm. K<sub>c</sub> et T se règlent séparément ici ; en réalité, K<sub>c</sub> dépend de T." + (tot ? " x est si proche de c₀ que [A] est calculée avec x non arrondi." : ""), ok5 ? "ok" : "warn");
    }
    k.draw(render);
    var CF = [[-1, -3], [-1, -1]], Q0 = [1.6, 1.2], DUR = [13, 11.4];
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (st.r >= st.tl.r1) st.sh += dt * 0.3; else st.sh = 0;
      if (demo.on){ st.t += dt; var i = st.t < DUR[0] ? 0 : 1, u = i ? st.t - DUR[0] : st.t; if (i && u > DUR[1]){ st.t = 0; i = 0; u = 0; } if (st.cfg !== i){ st.cfg = i; ty.set("A2B"); lc.set(CF[i][0]); lk.set(CF[i][1]); T.set(298); }
        st.tl = i ? TB : TA; st.r = Math.max(0, u - Q0[i]); st.msg = u < Q0[i] ? (i ? "Et si K_c est 100 fois plus grande ?" : "A ⇌ 2 B : combien de A réagit ?") : null; }
      else if (st.play){ st.r += dt; if (st.r > TA.fin) st.play = false; }
      render(); }).play();
  }
});

/* ---------- 3. Solubilité et pH : on acidifie, le solide se dissout ---------- */
var SPH = {
  MgOH2:{n:"Mg(OH)₂", M:58.32, Ks:5.6e-12, p0:11, cat:"Mg²⁺", cc:EC.Mg, ct:"2+", k:"OH", an:"OH⁻", hb:"H₂O", sol:"#eef1f4", d:"de Mg(OH)₂", col:"#0f7a5c"},
  CaCO3:{n:"CaCO₃", M:100.09, Ks:4.5e-9, K1:4.5e-7, K2:4.7e-11, p0:10, cat:"Ca²⁺", cc:EC.Ca, ct:"2+", k:"CO3", an:"CO₃²⁻", hb:"HCO₃⁻", h2:"H₂CO₃", sol:"#eceae4", d:"de CaCO₃", col:"#b45309"},
  CaC2O4:{n:"CaC₂O₄", M:146.11, Ks:2.3e-9, K1:5.6e-2, K2:5.4e-5, p0:7, cat:"Ca²⁺", cc:EC.Ca, ct:"2+", k:"C2O4", an:"C₂O₄²⁻", hb:"HC₂O₄⁻", h2:"H₂C₂O₄", sol:"#e9e2cf", d:"de CaC₂O₄", col:"#1a5fa8"},
  AgCl:{n:"AgCl", M:143.32, Ks:1.8e-10, p0:7, cat:"Ag⁺", cc:EC.Ag, ct:"+", k:"Cl", an:"Cl⁻", hb:"H⁺", sol:"#eceff3", d:"d'AgCl", col:"#5f6b7a"}
};
/* CaC₂O₄ : K_s et masse molaire du monohydrate, CaC₂O₄·H₂O, la forme stable à 25 °C */
var CSOL2 = 1.0e-3;   /* 1,0 mmol de solide dans 1,0 L */
/* part de l'anion restée sans H⁺ ; fractions des formes à 1 et 2 H⁺ */
function alph(d, p){ var h = Math.pow(10, -p); if (!d.K1) return [1, 0, 0]; var t = h * h + d.K1 * h + d.K1 * d.K2; return [d.K1 * d.K2 / t, d.K1 * h / t, h * h / t]; }
function solPh(d, p){ if (d.k === "OH"){ var oh = Math.pow(10, p - 14); return d.Ks / (oh * oh); } return Math.sqrt(d.Ks / alph(d, p)[0]); }
SFA.sim({
  id:"uc-c06-solubilite-ph", ch:"c06", tag:"Solubilité",
  titre:"Solubilité d’un sel et pH",
  resume:"Hydroxyde, carbonate, oxalate : à quel pH se dissolvent-ils ? (os, calculs rénaux)",
  but:"Impose le pH de la solution avec HNO₃ ou NaOH (curseur, ou glisse le point du graphe) et regarde le solide au fond du bécher : 1,0 mmol pour 1,0 L. En milieu acide, les ions H⁺ captent l’anion et le solide se dissout. L’AgCl sert de témoin.",
  aRetenir:"Si l’anion est une base (OH⁻, CO₃²⁻, C₂O₄²⁻…), un acide le consomme et déplace l’équilibre de dissolution : la solubilité augmente quand le pH diminue. Cl⁻, base conjuguée d’un acide fort, ne capte pas H⁺ : la solubilité d’AgCl ne dépend pas du pH.",
  piege:"Modèle simplifié : pH imposé (solution tamponnée), solution diluée, activités égales aux concentrations, pas de complexes ; pour CaCO₃, le CO₂ dissous n’est pas supposé s’échapper.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.select("Sel", [["MgOH2", "Mg(OH)₂"], ["CaCO3", "CaCO₃"], ["CaC2O4", "CaC₂O₄ (oxalate de calcium)"], ["AgCl", "AgCl (témoin)"]], "CaC2O4", function(v){ stop(); ph.set(SPH[v].p0); });
    var ph = k.slider("pH imposé", 0, 14, 0.05, 7, "", stop);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["Solubilité s", "En g/L", "Rapport au pH de départ", "Solide restant"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, drag:false, dir:-1, last:7, mv:0}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.msg = null; }
    c.pointer(function(type, p){
      var onG = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = onG ? "ew-resize" : "default"; return; }
      if (type === "down" && onG){ stop(); st.drag = true; }
      if (st.drag && type !== "up"){ ph.set(Math.round(D.clamp(G.ax.ix(p.x), 0, 14) * 20) / 20); render(); }
      if (type === "up") st.drag = false;
    });
    /* démo : pH 7 → 4 en 1,6 s (presque rien ne change), puis 4 → 1,5 en 5 s ; AgCl sert de témoin */
    var TD = 25.5, T2 = 13.6;
    function drive(t){ var a = t < T2, s = a ? "CaC2O4" : "AgCl", u = a ? t - 2.4 : t - T2 - 2; if (sel.value !== s) sel.set(s); ph.set(Math.round(20 * (7 - 3 * X.u(u, 0, 1.6) - 2.5 * X.u(u, 1.6, 6.6))) / 20);
      st.msg = u < 0 ? (a ? "CaC₂O₄ au bécher : et si on acidifie ?" : "Et AgCl, le témoin ?") : null; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), d = SPH[sel.value], p = ph.value, al = alph(d, p), s = solPh(d, p), s0 = solPh(d, d.p0), i;
      var big1 = s > 1, dis = s >= CSOL2, f = Math.min(1, s / CSOL2), mr = Math.max(0, (CSOL2 - s) * d.M * 1000), mi = CSOL2 * d.M * 1000, rt = s / s0, same = Math.abs(rt - 1) < 0.05;
      c.clear(); D.bg(ctx, W, H, 24);
      var np = demo.on || Math.abs(p * 10 - Math.round(p * 10)) > 1e-6 ? 2 : 1, at0 = Math.abs(p - d.p0) < 0.025, rtxt = d.k === "Cl" ? "la même qu'à pH 7" : same ? (at0 ? "" : "presque comme à pH " + d.p0) : (rt >= 1 ? X.fois(rt) + " fois plus soluble qu'à pH " + d.p0 : X.fois(1 / rt) + " fois moins soluble qu'à pH " + d.p0);
      var sub = "solubilité " + d.d + " à pH " + X.fx(p, np), sub2 = at0 || big1 ? "" : " · " + rtxt;
      var sy = X.head(ctx, W, [["s " + (big1 ? "> 1" : "= " + X.sg(s, 2)) + " mol/L", dis ? D.GREEN : D.INK]], [sub + sub2, "à pH " + X.fx(p, np) + sub2].concat(sub2 ? [rtxt] : [sub]), {t:dis ? "tout est dissous" : "solide : " + X.fx(mr, 0) + " mg", c:dis ? D.GREEN : D.ORANGE});
      /* ---- scène ---- */
      var sh = 304; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 38, nz0 = X.nar(W), bw = mob ? 150 - 10 * nz0 : 200, bh = 152, ox = Math.max(0, (W - 472) / 2) * 0.55, bx = (mob ? 22 : 30) + ox, by = bench - bh, bcx = bx + bw / 2;
      var acid = p < d.p0 - 0.024, basic = p > d.p0 + 0.024, msg = st.msg || (dis ? "Tout est dissous à pH " + X.fx(p, np) : d.k === "Cl" ? (acid ? "Cl⁻ ne capte pas H⁺ : AgCl reste au fond" : "AgCl : le pH ne change rien") : f > 0.12 ? "H⁺ capte " + d.an + " : le solide se dissout" : acid ? "À pH " + X.fx(p, np) + ", le solide tient encore" : basic && d.K1 ? "En milieu basique, " + d.n + " reste au fond" : d.n + " reste au fond");
      X.step(ctx, msg, 24, sy + 21, W - 46, dis ? D.GREEN : D.INK, mob ? 15 : 17);
      var acol = st.dir < 0 ? (dk ? "#ff8a7e" : "#c8372d") : (dk ? "#8fb6ff" : "#1a5fa8"), bx1 = bx + bw * (mob ? 0.29 : 0.26), btop = sy + 40, btip = by - 2, pour = st.mv > 0;
      X.burette(ctx, bx1, btop, btip, 0.35 + 0.5 * D.clamp(p / d.p0, 0, 1), D.rgba(acol, dk ? 0.5 : 0.35), pour);
      var mw = mob ? 96 - 6 * nz0 : 112, mx = bx + bw * (mob ? 0.42 : 0.42), my = sy + 38, mh = 62, ex = bx + bw * 0.8, dy1 = by + bh - 60;
      D.shadow(ctx, bcx, bench + 3, bw * 0.55, 6, 0.2); X.bench(ctx, 22, W - 22, bench + 1);
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.72, X.LIQ(dk), {shadow:false, behind:function(yl){ X.electrode(ctx, ex, by - 10, yl, dy1); }, inside:function(yl){
        if (!dis) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(d.sol, pour && f > 0.06 ? 0.2 : 0); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        X.heap(ctx, bx + 6, bx + bw - 6, by + bh - 3, 46, 1 - f, d.sol, 5);
        if (!dis && f > 0.06 && pour) D.raw(ctx, function(){ for (i = 0; i < 16; i++){ var u = (st.T * 0.5 + X.hs(i, 5)) % 1, gx = bx + 16 + X.hs(i, 6) * (bw - 32), gy = by + bh - 14 - 38 * (1 - f) * 0.8 - u * 44; ctx.globalAlpha = 0.85 * (1 - u); ctx.fillStyle = D.shade(d.sol, dk ? 0.1 : -0.22); ctx.beginPath(); ctx.arc(gx + Math.sin(u * 5 + i) * 5, gy, 2.4 * (1 - u) + 0.5, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; });
      }});
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, by - 9); ctx.lineTo(ex, my + mh - 2); ctx.stroke(); });
      X.meter(ctx, mx, my, mw, mh, X.fx(p, 2), st.T);
      if (pour) X.drops(ctx, bx1, btip + 4, ly, st.T, D.rgba(acol, 0.85));
      D.T(ctx, st.dir < 0 ? "HNO₃" : "NaOH", bx1 - (mob ? 12 : 14), btop + 12, {s:mob ? 12 - 0.5 * nz0 : 14, w:800, c:acol, a:"right"});
      D.T(ctx, dis ? "limpide" : d.n + "(s)", bx + bw * 0.38, ly + 17, {s:15, w:800, c:D.INK, halo:X.halo(ctx), hw:5});
      D.T(ctx, "1,0 L", bx + bw * 0.5, by + 14, {s:12, w:700, c:D.MUT});
      /* loupe */
      var lr = mob ? 74 - 6 * nz0 : 84, lx = W - 10 - (mob ? 8 : 16) - lr - ox, lyC = sy + 42 + lr, NP = 6, nH = function(j){ if (d.k === "Cl") return 0; if (d.k === "OH") return p < 10.35 ? 1 : 0; var q = (j + 0.5) / NP; return q < al[2] ? 2 : q < al[2] + al[1] ? 1 : 0; }, fr = acid ? Math.round(D.clamp(2 + (d.p0 - p) * 0.5, 2, 5)) : 0;
      X.lens(ctx, lx, lyC, lr, function(){ surface(ctx, lx, lyC, lr, f, st.T, {cat:d.cc, ct:d.ct, mode:"ac", k:d.k, nh:nH, free:fr, mem:st.mem, st:st}); }, [bx + bw * 0.70, by + bh - (mob ? 46 : 34)], bx + bw);
      /* légende : seulement ce que la loupe montre à ce pH */
      var vu = [0, 0, 0], nd = 0; for (i = 0; i < NP; i++) if (NP * f - i - 0.1 > 0){ vu[nH(i)] = 1; nd++; } if (nd < NP) vu[0] = 1;
      var r8 = d.k === "Cl" ? 7.5 : d.k === "OH" ? 7.5 : mob ? 7.6 : 8.5, LG = [[d.cat, [[0, 0, 7, d.cc, d.ct, 11]], 8]]; if (fr) LG.push(["H⁺", hpP(5.5), 7]);
      if (vu[0]) LG.push([d.an, anionP(d.k, r8, 0), d.k === "Cl" ? 8 : d.k === "OH" ? 9 : mob ? 9.5 : 11]); if (vu[1]) LG.push([d.hb, anionP(d.k, r8, 1), d.k === "OH" ? 9 : mob ? 11.5 : 13]); if (vu[2]) LG.push([d.h2, anionP(d.k, r8, 2), 14]);
      legende(ctx, LG, mob ? (bx + bw + W - 8) / 2 : lx, lyC + lr + (mob ? 25 : 18), mob ? W - bx - bw - 22 : 2 * lr + 10, mob ? 19 : 20, mob, mob ? 2 * lr - 6 : 0);
      var eq = d.k === "Cl" ? "AgCl(s) ⇌ Ag⁺ + Cl⁻" : d.k === "OH" ? (p < 10.35 ? "Mg(OH)₂(s) + 2 H⁺ ⇌ Mg²⁺ + 2 H₂O" : "Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻") : p > -Math.log10(d.K2) ? d.n + "(s) ⇌ Ca²⁺ + " + d.an : p > -Math.log10(d.K1) ? d.n + "(s) + H⁺ ⇌ Ca²⁺ + " + d.hb : d.k === "CO3" ? "CaCO₃(s) + 2 H⁺ ⇌ Ca²⁺ + CO₂ + H₂O" : d.n + "(s) + 2 H⁺ ⇌ Ca²⁺ + " + d.h2;
      D.T(ctx, eq, W / 2, sy + sh - 17, {s:mob ? 14 : 16, w:800, c:D.INK});
      /* ---- formule et graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var F, n; if (d.k === "Cl") F = [["s = √(K_s) = √(" + X.sci(d.Ks, 2) + ") = "], [X.sg(s, 2), d.col]];
      else if (d.k === "OH"){ var oh = Math.pow(10, p - 14); n = X.fit(function(q){ return X.sg(d.Ks / Math.pow(X.rd(oh, q), 2), 2) === X.sg(s, 2); }, 2, 6); F = [["s = K_s ÷ [OH⁻]² = " + X.sci(d.Ks, 2) + " ÷ (" + X.sci(oh, n) + ")² " + (big1 ? "" : "= ")], [big1 ? "> 1" : X.sg(s, 2), d.col]]; }
      else { n = X.fit(function(q){ return X.sg(Math.sqrt(d.Ks / X.rd(al[0], q)), 2) === X.sg(s, 2); }, 2, 6); F = [["s = √(K_s ÷ α) = √(" + X.sci(d.Ks, 2) + " ÷ " + X.sg(al[0], n) + ") " + (big1 ? "" : "= ")], [big1 ? "> 1" : X.sg(s, 2), d.col]]; }
      var fs = mob ? 14 : 16; while (fs > 12 && X.segW(ctx, F, fs) > W - 48) fs -= 0.5; X.seg(ctx, F, 24, gy + 18, fs, "left");
      var a = X.plot(ctx, {L:58, R:W - 26, T:gy + 60, B:gy + gh - 38, x0:0, x1:14, y0:-8, y1:0, xt:[0, 2, 4, 6, 8, 10, 12, 14].map(function(v){ return [v, String(v)]; }), yt:[-8, -6, -4, -2, 0].map(function(v){ return [v, v ? "10" + X.sup(v) : "1"]; }), yl:"s (mol/L)", ylx:22, xl:"pH"});
      G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      if (d.k !== "OH" && d.k !== "Cl" ) D.T(ctx, mob ? "α : part de " + d.an : "α : part de l'anion restée " + d.an, W - 24, gy + 42, {s:12, w:700, c:D.MUT, a:"right"});
      /* domaines de prédominance de l'anion */
      if (d.K1){ var q1 = -Math.log10(d.K1), q2 = -Math.log10(d.K2); [q1, q2].forEach(function(v){ D.line(ctx, [[a.X(v), a.T], [a.X(v), a.B]], dk ? "rgba(200,210,230,.4)" : "rgba(19,35,58,.32)", 1.2, [4, 4]); });
        var bot = a.B - 11; [[0, q1, d.h2], [q1, q2, d.hb], [q2, 14, d.an]].forEach(function(z){ var w = a.X(z[1]) - a.X(z[0]); if (D.tw(ctx, z[2], 13, 800) < w - 6) D.T(ctx, z[2], (a.X(z[0]) + a.X(z[1])) / 2, bot, {s:13, w:800, c:D.MUT}); }); }
      D.line(ctx, [[a.L, a.Y(-3)], [a.R, a.Y(-3)]], D.ORANGE, 1.6, [6, 4]);
      var g = function(v){ return D.clamp(Math.log10(solPh(d, v)), -12, 6); };
      X.clipFn(ctx, a, function(){ D.line(ctx, X.pts(a, g, 0, 14, 90), D.rgba(d.col, 0.38), 2); var lo = Math.min(p, d.p0), hi = Math.max(p, d.p0); if (hi - lo > 0.02) D.line(ctx, X.pts(a, g, lo, hi, 50), d.col, 3.8); });
      var gau = Math.abs(a.Y(Math.log10(s)) - a.Y(-3) + 10) < 17 && a.X(p) > a.R - 94; D.T(ctx, "tout le solide", gau ? a.L + 6 : a.R - 4, a.Y(-3) - 10, {s:12, w:700, c:D.ORANGE, a:gau ? "left" : "right", halo:X.halo(ctx)});
      var ls = Math.log10(s); if (ls > 0 || ls < -8){ var ux = a.X(p), up2 = ls > 0; D.arrow(ctx, ux, up2 ? a.T + 26 : a.B - 26, ux, up2 ? a.T + 1 : a.B - 1, d.col, 3.2, 12); D.T(ctx, up2 ? "s > 1 mol/L" : "s < 10⁻⁸", ux + (p > 9 ? -10 : 10), up2 ? a.T + 16 : a.B - 46, {s:13, w:800, c:d.col, a:p > 9 ? "right" : "left", halo:X.halo(ctx)}); } else X.dot(ctx, a.X(p), a.Y(ls), d.col);
      /* ---- lectures ---- */
      ro.set(0, big1 ? "> 1 mol/L" : X.htm(X.sg(s, 2)) + " mol/L"); ro.set(1, big1 ? "—" : X.htm(X.sg(s * d.M, 2)) + " g/L"); ro.set(2, big1 ? "—" : at0 ? "départ : pH " + d.p0 : d.k === "Cl" ? "la même" : same ? "presque la même" : (rt >= 1 ? "× " + X.htm(X.fois(rt)) : "÷ " + X.htm(X.fois(1 / rt)))); ro.set(3, dis ? "0 mg" : X.fx(mr, 0) + " mg sur " + X.fx(mi, 0) + " mg");
      nt.set((d.k === "C2O4" ? "Solide : le monohydrate CaC₂O₄·H₂O (146 g/mol), présent dans beaucoup de calculs rénaux. Entre pH 8 et pH 4,5 (les pH de l’urine), sa solubilité n’augmente que d’environ un quart : cette expérience de bécher n’est pas un traitement. " : "") + (big1 ? "Au-delà de 1 mol/L, le modèle idéal n’a plus de sens : le sel est simplement très soluble. " : "") + "Constantes à 25 °C : K<sub>s</sub>(Mg(OH)₂) = 5,6·10<sup>−12</sup> ; K<sub>s</sub>(CaCO₃) = 4,5·10<sup>−9</sup> ; K<sub>s</sub>(CaC₂O₄) = 2,3·10<sup>−9</sup> ; K<sub>s</sub>(AgCl) = 1,8·10<sup>−10</sup> ; H₂CO₃ : K<sub>a1</sub> = 4,5·10<sup>−7</sup>, K<sub>a2</sub> = 4,7·10<sup>−11</sup> ; H₂C₂O₄ : K<sub>a1</sub> = 5,6·10<sup>−2</sup>, K<sub>a2</sub> = 5,4·10<sup>−5</sup>. Aux pH extrêmes, d’autres équilibres (hydroxydes, Ag₂O) ne sont pas pris en compte. Le dépôt et la loupe ne sont pas à l’échelle.", big1 ? "warn" : "");
      if (Math.abs(p - st.last) > 1e-4){ st.dir = p < st.last ? -1 : 1; st.last = p; st.mv = 0.3; }
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; st.mv = Math.max(0, st.mv - dt); if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); if (st.t < 0.2 || (st.t > T2 && st.t < T2 + 0.3)){ st.last = 7; st.dir = -1; st.mv = 0; } } render(); }).play();
  }
});

/* ---------- 4. K(T), Van 't Hoff : ballon de NO₂ / N₂O₄ dans un bain, ln K contre 1/T ---------- */
SFA.sim({
  id:"uc-c06-vant-hoff", ch:"c06", tag:"Température",
  titre:"K en fonction de T : relation de Van ’t Hoff",
  resume:"ln K contre 1/T est une droite de pente −ΔH°/R : lis le signe de ΔH° et prédis K à une autre température.",
  but:"Chauffe le bain (curseur, ou glisse le point du graphe) : le ballon contient N₂O₄, incolore, et NO₂, brun. La couleur montre l’équilibre qui se déplace, et les points de ln K s’alignent. La pente de la droite donne ΔH°. Tu peux aussi régler toi-même ΔH° et ΔS° pour une réaction A ⇌ B.",
  aRetenir:"ln K = −ΔH°/(RT) + ΔS°/R, soit ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁). ΔG° = −RT ln K. Chauffer favorise le sens endothermique (Le Chatelier).",
  piege:"ΔH° est en kJ/mol, R en J/(mol·K) : convertir. Utiliser des kelvins. Au premier instant, changer T ne modifie pas les concentrations, donc pas Q<sub>c</sub> : c’est K qui change, puis le système évolue jusqu’à ce que Q rejoigne la nouvelle valeur de K (un ajout de réactif, lui, change Q sans changer K).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var R = 8.314, SY = {endo:[57.2, 175.8], exo:[-57.2, -175.8], libre:[-50, -150]};
    var sys = k.select("Réaction", [["endo", "N₂O₄ ⇌ 2 NO₂"], ["exo", "2 NO₂ ⇌ N₂O₄"], ["libre", "A ⇌ B, ΔH° et ΔS° au choix"]], "endo", function(v){ stop(); dh.set(SY[v][0]); ds.set(SY[v][1]); });
    var T = k.slider("Température du bain", 273, 373, 1, 298, "K", stop);
    var dh = k.slider("ΔH°", -100, 100, 0.1, 57.2, "kJ/mol", free);
    var ds = k.slider("ΔS°", -300, 300, 0.1, 175.8, "J/(mol·K)", free);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["K à cette température", "ΔG°", "K à 298 K", "Pente −ΔH°/R"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, msg:null, drag:false, lo:273, hi:273, slope:1, rev:1, mem:{}, b:[0, 0, 0, 0, 0, 0, 0, 0], dt:0}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.msg = null; st.slope = 1; st.rev = 1; st.lo = 273; st.hi = 373; }
    function free(){ stop(); sys.set("libre"); }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; } if (st.drag && type !== "up"){ T.set(Math.round(D.clamp(1000 / G.ax.ix(p.x), 273, 373))); render(); } if (type === "up") st.drag = false; });
    function lnK(t){ return -dh.value * 1000 / (R * t) + ds.value / R; }
    /* démo : on chauffe (N₂O₄ ⇌ 2 NO₂), pente ; puis on lit la réaction inverse en refroidissant */
    var TD = 31.5;
    function drive(t){ var a = t < 17.5; if (sys.value !== (a ? "endo" : "exo")){ sys.set(a ? "endo" : "exo"); } dh.set(SY[sys.value][0]); ds.set(SY[sys.value][1]);
      var q = a ? 273 + 100 * X.u(t, 2.6, 9.6) : 373 - 100 * X.u(t, 20.3, 25.3); T.set(q); st.lo = a ? 273 : q; st.hi = a ? q : 373; st.slope = a ? X.u(t, 11, 11.6) : X.u(t, 26, 26.6); st.rev = a ? X.u(t, 9.7, 10) : X.u(t, 25.4, 25.7);
      st.msg = a ? (t < 2.6 ? "On chauffe : K augmente ou diminue ?" : t < 9.6 ? "On chauffe : le ballon brunit" : ["K augmente avec T : réaction endothermique", "K augmente avec T : endothermique"]) : t < 20.3 ? "Et la réaction inverse, si on refroidit ?" : t < 25.3 ? "On refroidit : le ballon pâlit" : "On refroidit et K augmente : exothermique"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = Math.round(T.value), tr = T.value, H0 = dh.value, S0 = ds.value, L = lnK(t), K = Math.exp(L), gaz = sys.value !== "libre", i;
      var Kd = Math.exp(sys.value === "exo" ? -L : L), Kc = Kd / (0.08314 * t), c0 = 0.010, al = gaz ? 2 * Kc / (Kc + Math.sqrt(Kc * Kc + 16 * Kc * c0)) : K / (1 + K); if (!isFinite(al)) al = 1;   /* 4α²c₀/(1 − α) = Kc */
      var dG = H0 - t * S0 / 1000, endo = H0 > 0, col = H0 > 0 ? (dk ? "#ff8a7e" : "#c8372d") : H0 < 0 ? (dk ? "#7fb2ff" : "#1a5fa8") : D.MUT;
      c.clear(); D.bg(ctx, W, H, 24);
      function sgn(v, d){ var s = X.fx(v, d); return v > 0 && +v.toFixed(d) !== 0 ? "+" + s : s; }
      var rx = sys.value === "endo" ? "N₂O₄ ⇌ 2 NO₂" : sys.value === "exo" ? "2 NO₂ ⇌ N₂O₄" : "A ⇌ B";
      var kT = L > 60 || L < -60 ? X.sci(K, 1) : X.sg(K, 2);
      var sy = X.head(ctx, W, [["K = " + kT]], [rx + " · T = " + t + " K · ΔG° = " + sgn(dG, 1) + " kJ/mol"], st.rev > 0.5 && H0 !== 0 ? {t:endo ? "endothermique" : "exothermique", c:col} : null);
      /* ---- scène : bain, ballon, plaque ---- */
      var sh = 272; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      X.step(ctx, st.msg || (gaz ? (sys.value === "endo" ? "N₂O₄ ⇌ 2 NO₂ : bain à " : "2 NO₂ ⇌ N₂O₄ : bain à ") + t + " K" : "A ⇌ B : bain à " + t + " K"), 24, sy + 21, W - 46, D.INK, mob ? 15 : 17);
      var ox = Math.max(0, (W - 472) / 2) * 0.55, tx = 24 + ox, tw = mob ? 172 : 252, ph = 40, pyy = sy + sh - 16 - ph, ty = sy + 70, th = pyy - ty - 2, heat = X.u(tr, 273, 373), yw = ty + 16, fr = Math.min(th * 0.40, tw * 0.27), fx = tx + tw / 2, fy = ty + th - fr - 12;
      D.shadow(ctx, tx + tw / 2, pyy + ph + 4, tw * 0.55, 6, 0.22); D.box(ctx, tx - 2, pyy, tw + 4, ph, "#e6eaf0", 8);
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(heat > 0.5 ? "#e2552f" : "#6aa6dc", 0.35 + 0.55 * Math.abs(heat - 0.5)); D.rr(ctx, tx + 10, pyy + 1.5, tw - 20, 4, 2); ctx.fill(); });
      D.lcd(ctx, tx + 8, pyy + 9, mob ? 66 : 92, 25, t + " K", mob ? 16 : 18); D.T(ctx, (t - 273) + " °C", tx + (mob ? 81 : 114), pyy + 22, {s:mob ? 14 : 16, w:800, a:"left"});
      D.raw(ctx, function(){ var kx = tx + tw - (mob ? 17 : 22), ky = pyy + 22, ka = -2.2 + 4.4 * heat; ctx.fillStyle = D.rad(ctx, kx - 2, ky - 2, 1, 12, [[0, "#ffffff"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 10, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.sin(ka) * 8, ky - Math.cos(ka) * 8); ctx.stroke(); });
      /* ballon et gaz (brun = NO₂), puis eau du bain par-dessus, très transparente */
      var nw = mob ? 18 : 22, ntop = ty - 20, a0 = Math.asin(nw / 2 / fr), gA = gaz ? 0.05 + 0.80 * Math.pow(al, 0.9) : 0.75 * al;
      function bal(){ ctx.beginPath(); ctx.moveTo(fx - nw / 2, ntop); ctx.lineTo(fx - nw / 2, fy - fr * Math.cos(a0)); ctx.arc(fx, fy, fr, -Math.PI / 2 - a0, -Math.PI / 2 + a0, true); ctx.lineTo(fx + nw / 2, ntop); }
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, yw, 0, ty + th, dk ? [[0, "rgba(70,130,200,.30)"], [1, "rgba(50,100,170,.42)"]] : [[0, "rgba(190,219,243,.75)"], [1, "rgba(160,200,235,.85)"]]); D.rr(ctx, tx + 2, yw, tw - 4, ty + th - yw, 6); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(tx + 3, yw, tw - 6, 1.6);
        ctx.save(); bal(); ctx.closePath(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); ctx.clip(); var gc = gaz ? "#9a4a12" : "#c9701a"; ctx.fillStyle = D.rad(ctx, fx - fr * 0.3, fy - fr * 0.35, fr * 0.1, fr * 1.5, [[0, D.rgba(gc, gA * 0.72)], [1, D.rgba(gc, Math.min(1, gA * 1.1))]]); ctx.fillRect(fx - fr - 4, ntop, 2 * fr + 8, fy + fr - ntop + 4);
        ctx.restore(); bal(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.18 : 0.6) + ")"; ctx.beginPath(); ctx.ellipse(fx - fr * 0.5, fy - fr * 0.42, fr * 0.12, fr * 0.3, 0.62, 0, 6.2832); ctx.fill();
        ctx.fillStyle = D.lin(ctx, fx - nw / 2, 0, fx + nw / 2, 0, [[0, "#3c4652"], [0.5, "#76818f"], [1, "#2e3640"]]); D.rr(ctx, fx - nw / 2 - 3, ntop - 8, nw + 6, 14, 3); ctx.fill();
        /* pince qui tient le col */
        ctx.fillStyle = D.lin(ctx, 0, ty - 6, 0, ty + 2, [[0, "#dfe5ec"], [1, "#8a95a3"]]); D.rr(ctx, fx - nw / 2 - 5, ty - 7, tw / 2 + nw / 2 + 11, 8, 3); ctx.fill(); ctx.fillStyle = "#6d7a8c"; D.rr(ctx, tx + tw - 3, ty - 12, 9, 22, 3); ctx.fill();
        /* glace ou bulles */
        if (tr < 281){ var gi = X.u(281 - tr, 0, 6); ctx.globalAlpha = gi; [[0.10, 0.05], [0.24, -0.1], [0.80, 0.08], [0.92, -0.06]].forEach(function(q, j){ var sx = tx + q[0] * tw, yy = yw + 5 + Math.sin(st.T * 1.1 + j) * 1.2, z = mob ? 13 : 17; ctx.save(); ctx.translate(sx, yy); ctx.rotate(q[1] * 3 + Math.sin(st.T * 0.7 + j) * 0.05); ctx.fillStyle = D.lin(ctx, -z / 2, -z / 2, z / 2, z / 2, [[0, "#ffffff"], [1, "#b9d8f0"]]); D.rr(ctx, -z / 2, -z / 2, z, z, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,130,180,.6)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); ctx.globalAlpha = 1; }
        if (tr > 345){ var bi = X.u(tr, 345, 370); for (i = 0; i < 26; i++){ if (X.hs(i, 9) > 0.25 + bi) continue; var bu = (st.T * (0.45 + 0.3 * X.hs(i, 7)) + X.hs(i, 8)) % 1, bxp = tx + 12 + X.hs(i, 6) * (tw - 24), byp = ty + th - 6 - bu * (th - 24); if (Math.hypot(bxp - fx, byp - fy) < fr + 5) continue; ctx.strokeStyle = dk ? "rgba(220,235,255,.6)" : "rgba(255,255,255,.95)"; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bxp, byp, 1.6 + 2.4 * bu, 0, 6.2832); ctx.fill(); ctx.stroke(); } }
        ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th - 7); ctx.quadraticCurveTo(tx, ty + th, tx + 7, ty + th); ctx.lineTo(tx + tw - 7, ty + th); ctx.quadraticCurveTo(tx + tw, ty + th, tx + tw, ty + th - 7); ctx.lineTo(tx + tw, ty); ctx.stroke(); });
      /* loupe : 8 molécules N₂O₄ ; une fraction α est rompue en deux NO₂ bien séparés (liaison N–N dessinée tant qu'elle tient) */
      var nz0 = X.nar(W), lr = mob ? 62 - 8 * nz0 : 72, lx = W - 10 - (mob ? 8 : 18) - lr - ox, ly = sy + 46 + lr, q1 = lr * 0.056, rN = q1 * 2.7, dN = q1 * 3.6;
      function no2(x, y, a, b){ if (b > 0.02) D.raw(ctx, function(){ ctx.fillStyle = "rgba(178,88,24," + (0.42 * b).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(x, y, rN + 1, 0, 6.2832); ctx.fill(); }); [-1, 1].forEach(function(z){ boule(ctx, x + Math.cos(a + z * 1.12) * q1 * 1.75, y + Math.sin(a + z * 1.12) * q1 * 1.75, q1 * 0.95, EC.O); }); boule(ctx, x, y, q1, EC.N); }
      X.lens(ctx, lx, ly, lr, function(){
        var P8 = [[-0.34, -0.64], [0.34, -0.64], [-0.47, -0.21], [0.47, -0.21], [-0.47, 0.21], [0.47, 0.21], [-0.34, 0.64], [0.34, 0.64]], ord = [2, 5, 0, 7, 3, 4, 1, 6], M = st.mem, M2 = {}, E = [], kr = 1 - Math.exp(-6 * st.dt);
        function pos(id, x, y, z){ var g = M[id] || z || [x, y]; return [D.lerp(g[0], x, kr), D.lerp(g[1], y, kr)]; }
        P8.forEach(function(p, j){ var px = lx + p[0] * lr + Math.sin(st.T * 1.1 + j * 2) * 2, py = ly + p[1] * lr + Math.cos(st.T * 0.9 + j * 1.6) * 2, an = 0.28 * Math.sin(j * 2.3 + st.T * 0.35), P;
          if (!gaz){ [-1, 1].forEach(function(sd, i2){ P = pos("a" + j + sd, px + sd * lr * 0.18, py + sd * 2); E.push({id:"a" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, lr * 0.105]], k:3, col:2 * ord[j] + i2 < Math.round(16 * al) ? "#e0862a" : "#2f6fc4"}); }); return; }
          st.b[j] = D.clamp(st.b[j] + (ord[j] < Math.round(8 * al) ? 1 : -1) * st.dt / 0.55, 0, 1); var b = st.b[j], hx = Math.cos(an) * dN / 2, hy = Math.sin(an) * dN / 2;
          if (b <= 0.3){ var u = M["n" + j + -1], v = M["n" + j + 1]; P = pos("m" + j, px, py, u && v && [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]); var s = 1 + b * 0.8; E.push({id:"m" + j, x:P[0], y:P[1], m:1, c:[[-hx * s, -hy * s, rN], [hx * s, hy * s, rN]], k:1, a:an, b:b}); }
          else { var m0 = M["m" + j], sp = D.lerp(0.13, 0.2, b) * lr; [-1, 1].forEach(function(sd){ P = pos("n" + j + sd, px + sd * sp, py + sd * (j % 2 ? 0.05 : -0.05) * lr * b, m0 && [m0[0] + sd * hx * 1.24, m0[1] + sd * hy * 1.24]); E.push({id:"n" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, rN + 1]], k:2, a:(sd > 0 ? 0 : Math.PI) + an + b * (0.7 * Math.sin(st.T * 0.7 + j * 1.3 + sd) + sd * 0.4), b:b}); }); } });
        X.sep(E, 4, 30, X.inDisk(lx, ly, lr - 3));
        E.forEach(function(e){ M2[e.id] = [e.x, e.y]; if (e.k === 3) boule(ctx, e.x, e.y, lr * 0.105, e.col); else if (e.k === 2) no2(e.x, e.y, e.a, e.b); else { D.raw(ctx, function(){ ctx.lineCap = "round"; [[5, "#22344f"], [3, "#8fa6c8"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0] * lr / 72; ctx.globalAlpha = 1 - 2 * e.b; ctx.beginPath(); ctx.moveTo(e.x + e.c[0][0], e.y + e.c[0][1]); ctx.lineTo(e.x + e.c[1][0], e.y + e.c[1][1]); ctx.stroke(); }); ctx.globalAlpha = 1; }); no2(e.x + e.c[0][0], e.y + e.c[0][1], Math.PI + e.a, e.b); no2(e.x + e.c[1][0], e.y + e.c[1][1], e.a, e.b); } }); st.mem = M2; st.E = E;
      }, [fx + fr * 0.5, fy - fr * 0.2], [fx, fy, fr]);
      var cy = ly + lr + 16, duo = W < 362;   /* téléphone étroit : légende sur deux lignes, à droite de la plaque */
      var a1 = gaz ? "N₂O₄ dissocié" : "part de B", a2 = al > 0.9995 ? "≈ 100 %" : al < 0.0005 ? "≈ 0 %" : X.sg(al * 100, 2) + " %";
      D.T(ctx, a1, lx, cy, {s:14, w:700, c:D.MUT}); D.T(ctx, a2, lx, cy + 22, {s:20, w:800, c:gaz ? (dk ? "#f0a060" : "#9a4a12") : D.ORANGE});
      if (gaz){ var ly3 = cy + (duo ? 47 : 48), e1 = duo ? lx - 32 : lx - (mob ? 65 : 64), e2 = duo ? lx - 31 : lx + (mob ? 9 : 14); D.line(ctx, [[e1 + 4, ly3], [e1 + 16, ly3]], dk ? "#c5d2e6" : "#4a5f80", 3); [-1, 1].forEach(function(sd){ [-1, 1].forEach(function(b){ boule(ctx, e1 + 10 + sd * 10, ly3 + b * 5.5, 3.6, EC.O); }); boule(ctx, e1 + 10 + sd * 6.5, ly3, 3.8, EC.N); }); D.T(ctx, "N₂O₄", e1 + 27, ly3, {s:13, w:700, a:"left"}); if (duo) ly3 += 23;
        D.raw(ctx, function(){ ctx.fillStyle = "rgba(178,88,24,.42)"; ctx.beginPath(); ctx.arc(e2 + 9, ly3, 10.5, 0, 6.2832); ctx.fill(); }); boule(ctx, e2 + 3, ly3 + 4, 3.6, EC.O); boule(ctx, e2 + 15, ly3 + 4, 3.6, EC.O); boule(ctx, e2 + 9, ly3 - 1.5, 3.8, EC.N); D.T(ctx, "NO₂", e2 + (duo ? 26 : 23), ly3, {s:13, w:700, a:"left"}); }
      else { boule(ctx, lx - 40, cy + 48, 6, "#2f6fc4"); D.T(ctx, "A", lx - 30, cy + 48, {s:14, w:800, a:"left"}); boule(ctx, lx + 18, cy + 48, 6, "#e0862a"); D.T(ctx, "B", lx + 28, cy + 48, {s:14, w:800, a:"left"}); }
      /* ---- graphe ln K = f(1/T) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var Lm = Math.max(Math.abs(lnK(273)), Math.abs(lnK(373))), ym = gaz ? 6 : [6, 10, 20, 40, 90].filter(function(v){ return v >= Lm; })[0] || 90, ys = {6:2, 10:5, 20:10, 40:20, 90:45}[ym], yt = []; for (i = -ym; i <= ym; i += ys) yt.push(i);
      var a = X.plot(ctx, {L:48, R:W - 28, T:gy + 34, B:gy + gh - 78, x0:2.6, x1:3.8, y0:-ym, y1:ym, xt:[2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8].map(function(v){ return [v, X.fx(v, 1)]; }), yt:yt.map(function(v){ return [v, String(v).replace("-", "−")]; }), yl:"ln K", ylx:22, xl:"1\u202f000/T (K⁻¹)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], dk ? "rgba(200,210,230,.5)" : "rgba(19,35,58,.35)", 1.2, [4, 4]);
      D.T(ctx, "← on chauffe", mob ? 78 : 92, gy + 18, {s:12, w:700, c:D.MUT, a:"left"});
      var f = function(v){ return lnK(1000 / v); };
      X.clipFn(ctx, a, function(){ if (st.slope > 0) D.line(ctx, X.pts(a, f, 2.6, 3.8, 2), D.rgba(col === D.MUT ? "#5f6b7a" : col, 0.4 * st.slope), 1.8); if (st.hi > st.lo) D.line(ctx, X.pts(a, f, 1000 / st.hi, 1000 / st.lo, 2), col, 3.4);
        if (st.slope > 0 && H0 !== 0){ var u1 = 2.9, u2 = 3.6, xa = a.X(u1), xb = a.X(u2), yA = a.Y(f(u1)), yB = a.Y(f(u2)); ctx.save(); ctx.globalAlpha = st.slope; D.line(ctx, [[xa, yA], [xa, yB], [xb, yB]], D.INK, 1.6, [5, 4]); ctx.restore(); } });

      [273, 293, 313, 333, 353, 373].forEach(function(q){ if (q < st.lo - 0.5 || q > st.hi + 0.5) return; var y = lnK(q); if (Math.abs(y) > ym) return; D.raw(ctx, function(){ D.ball(ctx, a.X(1000 / q), a.Y(y), 4.4, dk && H0 > 0 ? "#ff8a7e" : dk ? "#7fb2ff" : col === D.MUT ? "#5f6b7a" : col); }); });
      var out = Math.abs(L) > ym; X.dot(ctx, a.X(1000 / tr), a.Y(D.clamp(lnK(tr), -ym, ym)), D.INK, 7);
      if (out) D.tag(ctx, "ln K = " + X.fx(L, 1) + " : hors du graphe", D.clamp(a.X(1000 / tr), a.L + 90, a.R - 90), L > 0 ? a.T + 20 : a.B - 20, {s:12, c:D.RED});
      /* lecture de la pente : Δ(ln K) et Δ(1/T) sur le triangle, puis ΔH° ; assez de chiffres pour que chaque opération redonne son résultat */
      var pe = -H0 * 1000 / R, n = X.fit(function(q){ return (Math.abs(X.rd(pe, q)) * R / 1000).toFixed(1) === Math.abs(H0).toFixed(1); }, 3, 7), fs = mob ? 13.5 : 16, pT = H0 === 0 ? "0" : X.sci(pe, n), dl = pe * 7e-4, nl = X.fit(function(q){ return X.rd(X.rd(dl, q) / 7e-4, n) === X.rd(pe, n); }, 3, 8);
      if (st.slope > 0 && H0 !== 0){ var tA = a.Y(f(2.9)), tB = a.Y(f(3.6)), sg = tB > tA ? 1 : -1, txA = a.X(2.9), tm = (tA + tB) / 2;   /* Δ(ln K) contre le trait vertical, Δ(1/T) contre le trait horizontal, hors du triangle : la courbe et ses points restent dégagés */
        if (Math.abs(tB - tA) > 34 && tB > a.T + 19 && tB < a.B - 19 && tA > a.T - 2 && tA < a.B + 2){ ctx.save(); ctx.globalAlpha = st.slope; D.T(ctx, "Δ(ln K)", txA - 7, tm - 8, {s:13.5 - 0.5 * nz0, w:800, a:"right", halo:X.halo(ctx), c:col}); D.T(ctx, "= " + X.sg(dl, nl), txA - 7, tm + 9, {s:13.5 - 0.5 * nz0, w:800, a:"right", halo:X.halo(ctx), c:col}); D.T(ctx, "Δ(1/T) = 7,0·10⁻⁴ K⁻¹", txA + 4, tB + sg * 12, {s:13.5, w:800, a:"left", halo:X.halo(ctx)}); ctx.restore(); } }
      ctx.save(); ctx.globalAlpha = st.slope;
      if (st.slope > 0){ X.seg(ctx, [["pente = −ΔH°\u202f/R = "], [pT + " K", col]], 24, gy + gh - 37, fs, "left");
        var L2 = [[H0 === 0 ? "ΔH° = 0 : K ne dépend pas de T" : "ΔH° = " + (pe < 0 ? "" : "−") + (pe < 0 ? X.sci(-pe, n) : X.sci(pe, n)) + " × 8,314 = " + (H0 < 0 ? "−" : "") + X.sci(Math.abs(H0) * 1000, String(Math.round(Math.abs(H0) * 10)).length) + " J/mol = "], [H0 === 0 ? "" : sgn(H0, 1) + " kJ/mol", col]], z = fs; if (H0 !== 0 && X.segW(ctx, L2, 11.5) > W - 50) L2 = [["ΔH° = " + (pe < 0 ? X.sci(-pe, n) : "−" + X.sci(pe, n)) + " × 8,314 J/mol = "], L2[1]]; while (z > 11 && X.segW(ctx, L2, z) > W - 50) z -= 0.5; X.seg(ctx, L2, 24, gy + gh - 15, z, "left"); }
      ctx.restore(); if (st.slope <= 0) D.T(ctx, "ln K = −ΔH°\u202f/(RT) + ΔS°\u202f/R", 24, gy + gh - 26, {s:fs, w:800, c:D.MUT, a:"left"});
      /* ---- lectures ---- */
      ro.set(0, X.htm(kT)); ro.set(1, sgn(dG, 1) + " kJ/mol"); ro.set(2, X.htm(X.sg(Math.exp(lnK(298)), 2))); ro.set(3, st.slope > 0 ? X.htm(pT) + " K" : "—");
      nt.set((st.rev < 0.5 ? "Suis K et la couleur du ballon quand la température change." : H0 > 0 ? "ΔH° &gt; 0 (endothermique) : K augmente quand T augmente." : H0 < 0 ? "ΔH° &lt; 0 (exothermique) : K diminue quand T augmente." : "ΔH° = 0 : K ne dépend pas de T.") + (gaz ? " Données pour N₂O₄ ⇌ 2 NO₂ : ΔH° = +57,2 kJ/mol et ΔS° = +175,8 J/(mol·K), supposés constants. K est ici K<sub>p</sub> (p° = 1 bar) ; K<sub>c</sub> = K<sub>p</sub>/(RT) ≈ 5,8·10<sup>−3</sup> à 298 K. Ballon fermé de volume constant, 0,010 mol/L de N₂O₄ au départ. Pour la réaction inverse, les signes changent et K devient 1/K." : " La couleur du ballon suit la part de B, K/(1 + K)."), "");
    }
    k.draw(render); stop(); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); } render(); }).play();
  }
});

/* ---------- 5. Complexation : l'ammoniac dissout un halogénure d'argent ---------- */
var HAL = {AgCl:{Ks:1.8e-10, M:143.32, n:"AgCl", x:"Cl⁻", k:"Cl", d:"d'AgCl", sol:"#eceff3", nom:"blanc", ct:"#1a5fa8"}, AgBr:{Ks:5.0e-13, M:187.77, n:"AgBr", x:"Br⁻", k:"Br", d:"d'AgBr", sol:"#ebe1b2", nom:"jaune pâle", ct:"#c26a0c"}, AgI:{Ks:8.5e-17, M:234.77, n:"AgI", x:"I⁻", k:"I", d:"d'AgI", sol:"#ead45c", nom:"jaune", ct:"#6236c4"}};
var KFAG = 1.7e7, CSOL = 0.100, VBEC = 0.100;   /* 10 mmol de solide dans 100 mL */
/* solution saturée : s = [Ag⁺] + [Ag(NH₃)₂⁺] = [X⁻], avec NH₃ libre = C − 2·[complexe] */
function solAg(Ks, C){ var a = Math.sqrt(Ks), b = a + C / 2 + 1e-12, i, s, ag, cx, nh; if (C <= 0) return {s:a, ag:a, cx:0, nh:0};
  for (i = 0; i < 200; i++){ s = (a + b) / 2; ag = Ks / s; cx = s - ag; nh = Math.max(0, C - 2 * cx); if (KFAG * ag * nh * nh > cx) a = s; else b = s; }
  s = (a + b) / 2; ag = Ks / s; return {s:s, ag:ag, cx:s - ag, nh:C - 2 * (s - ag)}; }
/* tout est dissous : argent total = CSOL */
function dissAg(C){ var a = 0, b = CSOL, i, ag, nh; for (i = 0; i < 200; i++){ ag = (a + b) / 2; nh = C - 2 * (CSOL - ag); if (nh < 0 || ag + KFAG * ag * nh * nh < CSOL) a = ag; else b = ag; } return {ag:ag, cx:CSOL - ag, nh:nh}; }
SFA.sim({
  id:"uc-c06-complexation", ch:"c06", tag:"Complexation",
  titre:"AgCl, AgBr, AgI dans l’ammoniac",
  resume:"Un ligand dissout un halogénure d’argent : constante de formation et solubilité.",
  but:"Verse de l’ammoniac (maintiens la burette, ou glisse le point du graphe) sur 10 mmol de solide : deux molécules de NH₃ captent chaque ion Ag⁺ et le précipité se dissout. Pourquoi AgCl se dissout-il facilement, mais pas AgI ?",
  aRetenir:"AgX(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + X⁻ a pour constante K = K<sub>s</sub>·K<sub>f</sub>. Plus K<sub>s</sub> est petit, plus il faut de ligand (ou un ligand plus fort).",
  piege:"La solubilité totale est [Ag⁺] + [Ag(NH₃)₂⁺], pas seulement [Ag⁺]. L’ammoniac libre est inférieur à la concentration introduite : 2 NH₃ sont pris par complexe.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.seg("Halogénure d’argent", [["AgCl", "AgCl"], ["AgBr", "AgBr"], ["AgI", "AgI"]], "AgCl", stop);
    var C = k.slider("c(NH₃) introduite", 0, 6, 0.05, 1, "mol/L", stop);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["Solubilité s", "Rapport à l’eau pure", "[Ag⁺] libre", "[Ag(NH₃)₂⁺]", "Solide restant"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, drag:null, pour:0, f:0, hint:true}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); }
    c.pointer(function(type, p){
      var onB = X.inBox(G.bur, p, 12), onG = X.inBox(G.plot, p, 10);
      if (type === "move"){ c.cv.style.cursor = onB ? "pointer" : onG ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (onB){ stop(); st.drag = "b"; st.hint = false; } else if (onG){ stop(); st.drag = "g"; st.hint = false; } }
      if (st.drag === "g" && type !== "up"){ C.set(Math.round(D.clamp(G.ax.ix(p.x), 0, 6) * 20) / 20); render(); }
      if (type === "up") st.drag = null;
    });
    /* démo : question, on verse NH₃ sur AgCl (tout se dissout), puis AgI résiste */
    var TD = 25.5, T2 = 13;
    function drive(t){ var a = t < T2, h = a ? "AgCl" : "AgI", v = a ? 2.4 * X.u(t, 2.4, 9.2) : 6 * X.u(t, 15.2, 20.2); if (sel.value !== h) sel.set(h); C.set(v); st.pour = (t > 2.4 && t < 9.2) || (t > 15.2 && t < 20.2) ? 1 : 0;
      st.msg = t < 2.4 ? ["AgCl, solide blanc : comment le dissoudre ?", "AgCl : comment le dissoudre ?"] : a ? null : t < 15.2 ? "Et AgI, beaucoup moins soluble ?" : null; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), h = HAL[sel.value], cn = C.value, r = solAg(h.Ks, cn), s0 = Math.sqrt(h.Ks), i;
      var dis = r.s >= CSOL, f = Math.min(1, r.s / CSOL), mr = Math.max(0, (CSOL - r.s) * VBEC * h.M), mi = CSOL * VBEC * h.M, B = dis ? dissAg(cn) : r;
      var ratio = r.s / s0, nC = Math.abs(cn * 10 - Math.round(cn * 10)) > 1e-6 ? 2 : 1, pcd = f >= 0.9995 ? "≈ 100" : f >= 0.995 ? X.fx(100 * f, 1) : X.sg(100 * f, 2);
      c.clear(); D.bg(ctx, W, H, 24);
      var sy = X.head(ctx, W, [["s = " + X.sg(r.s, 3) + " mol/L", dis ? D.GREEN : D.INK]], cn <= 0 ? ["solubilité " + h.d + " dans l'eau pure"] : dis ? ["solubilité " + h.d + " : ≈ " + X.fois(ratio) + " fois celle dans l'eau pure", "≈ " + X.fois(ratio) + " fois plus que dans l'eau pure"] : [pcd + " % du solide dissous, avec " + X.fx(cn, nC) + " mol/L de NH₃", pcd + " % du solide dissous"], {t:dis ? "tout est dissous" : "solide : " + X.fx(mr, 2) + " g", c:dis ? D.GREEN : D.ORANGE});
      /* ---- scène ---- */
      var sh = 304; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 38, nz0 = X.nar(W), bw = mob ? 146 - 8 * nz0 : 194, bh = 152, ox = Math.max(0, (W - 472) / 2) * 0.55, bx = (mob ? 22 : 30) + ox, by = bench - bh, bcx = bx + bw / 2;
      var msg = st.msg || (cn <= 0 ? h.n + " dans l'eau pure : à peine soluble" : dis ? "Tout est dissous : solution limpide" : f < 0.03 ? h.n + " reste au fond, même à " + X.fx(cn, nC) + " mol/L" : f < 0.2 && cn > 3 ? "Une partie seulement se dissout" : "NH₃ capte Ag⁺ : le solide se dissout");
      if (demo.on && !st.msg && h.k === "I" && cn < 5.9) msg = "On verse NH₃ sur AgI…";
      X.step(ctx, msg, 24, sy + 21, W - 46, dis ? D.GREEN : D.INK, mob ? 15 : 17);
      var liq = X.LIQ(dk), ly0 = by + bh - (bh - 4) * 0.72, bx1 = bcx - (mob ? 6 : 12), btop = sy + 40, btip = by - 4;
      X.burette(ctx, bx1, btop, btip, 0.95 - 0.8 * cn / 6, dk ? "rgba(120,160,255,.55)" : "rgba(90,130,225,.45)", st.pour > 0); G.bur = [bx1 - 34, btop, bx1 + 92, btip + 4];
      D.T(ctx, "NH₃", bx1 - 16, btop + 14, {s:15, w:800, c:dk ? "#8fb6ff" : "#2f5fd0", a:"right"}); D.T(ctx, X.fx(cn, nC) + " mol/L", bx1 + 16, btop + 14, {s:14, w:800, c:dk ? "#8fb6ff" : "#2f5fd0", a:"left", halo:X.halo(ctx)});
      if (st.hint && !demo.on && !st.drag) D.T(ctx, "maintiens ici", bx1 + 16, btop + 32, {s:12, w:700, c:D.MUT, a:"left"});
      D.shadow(ctx, bcx, bench + 3, bw * 0.55, 6, 0.2); X.bench(ctx, bx - 8, bx + bw + 12, bench + 1);
      var milk = dis || st.pour <= 0 || h.k === "I" ? 0 : 0.26 * X.u(cn, 0, 0.25) * (0.4 + 0.6 * (1 - f));   /* l'eau n'est trouble que pendant que le solide se défait */
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.72, liq, {shadow:false, inside:function(yl){
        D.raw(ctx, function(){ ctx.fillStyle = D.rgba(h.sol, milk); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        X.heap(ctx, bx + 6, bx + bw - 6, by + bh - 3, 50, 1 - f, h.sol, 3);
        /* grains qui se détachent et fondent pendant le versement */
        if (!dis && f > 0.004 && st.pour > 0) D.raw(ctx, function(){ for (i = 0; i < 16; i++){ var u = (st.T * 0.5 + X.hs(i, 5)) % 1, gx = bx + 16 + X.hs(i, 6) * (bw - 32), gy = by + bh - 14 - 44 * (1 - f) * 0.8 - u * 44; ctx.globalAlpha = 0.85 * (1 - u); ctx.fillStyle = D.shade(h.sol, dk ? 0.1 : -0.22); ctx.beginPath(); ctx.arc(gx + Math.sin(u * 5 + i) * 5, gy, 2.4 * (1 - u) + 0.5, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; });
      }});
      if (st.pour > 0) X.drops(ctx, bx1, btip + 4, ly, st.T, dk ? "rgba(150,185,255,.9)" : "rgba(70,115,220,.8)");
      D.T(ctx, dis ? "limpide" : h.n + "(s)", bcx, ly + 17, {s:15, w:800, c:D.INK, halo:X.halo(ctx), hw:5});
      D.T(ctx, "100 mL", bx + bw - 10, by + 13, {s:12, w:700, c:D.MUT, a:"right"});
      /* loupe */
      var lr = mob ? 74 - 6 * nz0 : 86, lx = W - 10 - (mob ? 9 : 16) - lr - ox, lyC = sy + 46 + lr;
      X.lens(ctx, lx, lyC, lr, function(){ surface(ctx, lx, lyC, lr, f, st.T, {cat:EC.Ag, mode:"lig", k:h.k, free:cn <= 0 ? 0 : Math.min(6, 2 + Math.round(cn)), mem:st.mem, st:st}); }, [bx + bw * 0.74, by + bh - 6 - D.lerp(mob ? 30 : 9, 43, Math.pow(1 - f, 0.8))], bx + bw);   /* la visée descend avec la surface du tas */
      /* légende de la loupe */
      var cx3 = nh3P(-12, 0, 5, 0).concat(nh3P(12, 0, 5, Math.PI), [[0, 0, 6.5, EC.Ag, "+", 11]]);
      legende(ctx, [["Ag⁺", [[0, 0, 6.5, EC.Ag, "+", 11]], 7], [h.x, anionP(h.k, 7.5, 0), 8], ["NH₃", nh3P(0, 0, 5, Math.PI / 2), 8], ["[Ag(NH₃)₂]⁺", cx3, 22]].slice(0, cn > 0 ? 4 : 2), mob ? (bx + bw + W - 12) / 2 : lx, lyC + lr + (mob ? 30 : 25), mob ? W - bx - bw - 26 : 2 * lr + 8, mob ? 20 : 21, mob);
      D.T(ctx, h.n + "(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + " + h.x, W / 2, sy + sh - 17, {s:mob ? 14 : 16, w:800, c:D.INK});
      /* ---- constante et graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var K = h.Ks * KFAG, ks = mob ? 13 : 15; X.seg(ctx, [["K = K_s·K_f = " + X.sci(h.Ks, 2) + " × " + X.sci(KFAG, 2) + " = "], [X.sci(K, 2), h.ct]], 24, gy + 18, ks, "left");
      var lg = !demo.on, Yv = function(s){ return lg ? Math.log10(s) : s; };   /* en mode libre, l'échelle logarithmique sépare AgBr et AgI */
      var a = X.plot(ctx, {L:54, R:W - 60, T:gy + 58, B:gy + gh - 38, x0:0, x1:6, y0:lg ? -9 : 0, y1:lg ? 0 : 0.3, xt:[[0, "0"], [1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]], yt:lg ? [[-9, "10⁻⁹"], [-6, "10⁻⁶"], [-3, "10⁻³"], [0, "1"]] : [[0, "0"], [0.1, "0,1"], [0.2, "0,2"], [0.3, "0,3"]], yl:lg ? (mob ? "s (mol/L), éch. log" : "s (mol/L), échelle logarithmique") : "s (mol/L)", ylx:22, xl:"c(NH₃) (mol/L)"});
      G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.line(ctx, [[a.L, a.Y(Yv(CSOL))], [a.R, a.Y(Yv(CSOL))]], D.ORANGE, 1.6, [6, 4]);
      var yb = [], hh; ["AgCl", "AgBr", "AgI"].forEach(function(n){ hh = HAL[n]; var on = n === sel.value, fn = function(v){ return Yv(solAg(hh.Ks, v).s); };
        function P(b){ var L = [], q; for (q = 0; q <= 48; q++){ var v = b * Math.pow(q / 48, lg ? 3 : 1); L.push([a.X(v), a.Y(fn(v))]); } return L; }
        D.line(ctx, P(6), D.rgba(hh.ct, on ? 0.35 : 0.4), on ? 2 : 1.8); if (on && cn > 0) D.line(ctx, P(cn), hh.ct, 3.6); yb.push([n, a.Y(fn(6)), hh.ct, on]); });
      if (!lg){ yb[1][1] -= 6; yb[2][1] += 8; } yb.forEach(function(q){ D.T(ctx, q[0], a.R + 11, q[1], {s:14, w:800, c:q[2], a:"left"}); });
      if (lg){ var tw0 = D.T(ctx, "tout le solide : 0,10", W - 24, a.T - 16, {s:12, w:700, c:D.ORANGE, a:"right"}); D.line(ctx, [[W - 48 - tw0, a.T - 16], [W - 30 - tw0, a.T - 16]], D.ORANGE, 1.6, [6, 4]); } else D.T(ctx, mob ? "tout le solide : 0,10" : "tout le solide dissous : 0,10 mol/L", a.R - 4, a.Y(CSOL) - 10, {s:12, w:700, c:D.ORANGE, a:"right", halo:X.halo(ctx)});
      X.dot(ctx, a.X(cn), a.Y(Yv(r.s)), h.ct);
      /* ---- lectures ---- */
      ro.set(0, X.htm(X.sg(r.s, 3)) + " mol/L"); ro.set(1, cn <= 0 ? "1" : "≈ " + X.htm(X.fois(ratio))); ro.set(2, X.htm(X.sg(B.ag, 2)) + " mol/L"); ro.set(3, X.htm(X.sg(B.cx, 3)) + " mol/L"); ro.set(4, X.fx(mr, 2) + " g sur " + X.fx(mi, 2) + " g");
      nt.set((dis ? "Tout le solide introduit (0,10 mol/L) est dissous : la solution n’est pas saturée ; s = " + X.htm(X.sg(r.s, 3)) + " mol/L est la quantité qui pourrait se dissoudre." : "Solution saturée : [Ag⁺][" + h.x + "] = K<sub>s</sub> = " + X.htm(X.sci(h.Ks, 2)) + ".") + " Constantes à 25 °C : K<sub>s</sub>(AgCl) = 1,8·10<sup>−10</sup> ; K<sub>s</sub>(AgBr) = 5,0·10<sup>−13</sup> ; K<sub>s</sub>(AgI) = 8,5·10<sup>−17</sup> ; K<sub>f</sub>([Ag(NH₃)₂]⁺) = 1,7·10<sup>7</sup>. Modèle simplifié : volume constant, seul le complexe [Ag(NH₃)₂]⁺ compte, activités ignorées. La loupe n’est pas à l’échelle.", dis ? "ok" : "");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); }
      else { st.msg = null; st.pour = st.drag === "b" && C.value < 6 ? 1 : 0; if (st.pour){ C.set(Math.min(6, C.value + dt * 0.8)); S.fillRange(C.el); } }
      render(); }).play();
  }
});

})();
