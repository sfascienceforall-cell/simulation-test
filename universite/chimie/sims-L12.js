/* Chimie BA1 · L12 · Acides et bases — simulations SFA originales */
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
  var X = {}, D = window.LABC;
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  X.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  /* ---- nombres : d décimales (zéros gardés), n chiffres significatifs, puissances de dix ---- */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  X.sup = function(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); };
  X.rd = function(x, n){ return x === 0 ? 0 : +Number(x).toPrecision(n); };   /* valeur arrondie telle qu'affichée */
  X.ex = function(x){ return +Number(x).toExponential(12).split("e")[1]; };
  X.sci = function(x, n){ var p = Number(x).toExponential(n - 1).split("e"); return (p[0].charAt(0) === "-" ? "−" : "") + p[0].replace("-", "").replace(".", ",") + (+p[1] === 0 ? "" : "·10" + X.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale entre 0,01 et 10ⁿ, sinon puissance de dix */
  X.sg = function(x, n){ if (x === 0) return "0"; var r = X.rd(x, n), e = +Math.abs(r).toExponential().split("e")[1]; return e >= -2 && e < n ? X.fx(r, n - 1 - e) : X.sci(r, n); };
  /* rapport en clair : « 630 », « 4 300 », puis puissance de dix */
  X.fois = function(f){ return f < 9950 ? String(+f.toPrecision(2)).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : X.sci(f, 2); };
  X.htm = function(s){ return String(s).replace(/·10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function(m, q){ return "·10<sup>" + q.replace(/⁻/g, "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d); }) + "</sup>"; }); };
  /* plus petit nombre de chiffres (n0 à n1) pour lequel ok(n) est vrai : l'opération écrite redonne le résultat écrit */
  X.fit = function(ok, n0, n1){ for (var n = n0; n <= n1; n++) if (ok(n)) return n; return n1; };
  /* ---- textes ---- */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  X.fit2 = function(ctx, t, w, s){ while (s > 11 && D.tw(ctx, t, s, 800) > w) s -= 0.5; return s; };   /* corps qui tient dans la largeur */
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, halo){ var w = X.segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo, hw:4.5}); }); return w; };
  /* texte avec exposant dessiné : P = [[texte, couleur, 1 si exposant], …] ; renvoie la largeur */
  X.mixW = function(ctx, P, s){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], p[2] ? s * 0.76 : s, 800); }); return v; };
  X.mix = function(ctx, P, x, y, s, a, halo){ var w = X.mixW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, p[2] ? y - s * 0.36 : y, {s:p[2] ? s * 0.76 : s, w:800, a:"left", c:p[1] || D.INK, halo:halo, hw:4.5}); }); return w; };
  X.halo = function(ctx){ return D.dk(ctx) ? null : "rgba(255,255,255,.95)"; };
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
  /* loupe : disque clair cerclé, dessin fn découpé dedans */
  X.lens = function(ctx, x, y, r, fn, from){ var dk = D.dk(ctx);
    if (from){ var a = Math.atan2(from[1] - y, from[0] - x); [-0.55, 0.55].forEach(function(q){ D.line(ctx, [[x + r * Math.cos(a + q * 1.6), y + r * Math.sin(a + q * 1.6)], from], dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.28)", 1.2, [4, 3]); }); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(200,215,235,.6)" : "rgba(19,35,58,.55)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(from[0], from[1], 5, 0, 6.2832); ctx.stroke(); }); }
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
    D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T - 4, a.R - a.L + 4, a.B - a.T + 8); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
(function(){
var D = window.LABC, X = window.UCD, KW = 1.0e-14;
function boule(ctx, x, y, r, col, t, ts, tc){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }

/* produits du quotidien : pH typique (ordres de grandeur, ils varient avec la composition) ; c = teinte de l'échantillon, d = dessin, e = place sur l'étagère */
var PROD = [
  {n:"Acide de batterie, dilué à 1 mol/L", s:"Acide de batterie", ph:0.0, c:"#dfe9f2", d:"batterie", e:1},
  {n:"Suc gastrique", ph:1.5, c:"#eef0d6", d:"estomac", e:1},
  {n:"Jus de citron", ph:2.2, c:"#f6ec9a", d:"citron", e:1},
  {n:"Cola", ph:2.5, c:"#6b3a1e", d:"verre", dc:"#5a2c14"},
  {n:"Vinaigre", ph:2.8, c:"#e9cf96", d:"vinaigre", e:1},
  {n:"Jus d'orange", ph:3.6, c:"#f7b444", d:"verre", dc:"#f39a1f"},
  {n:"Tomate", ph:4.4, c:"#e5745c", d:"tomate"},
  {n:"Café noir", ph:5.0, c:"#5b3a26", d:"cafe", e:1},
  {n:"Pluie (CO₂ dissous)", s:"Eau de pluie", ph:5.6, c:"#cfe2f2", d:"pluie"},
  {n:"Lait", ph:6.6, c:"#fbfaf4", d:"lait", e:1},
  {n:"Salive", ph:6.8, c:"#e4eef5", d:"flacon", dt:"salive"},
  {n:"Eau pure", ph:7.0, c:"#cde3f5", d:"verre", dc:"#bcdcf4", e:1},
  {n:"Sang", ph:7.4, c:"#b3261e", d:"sang", e:1},
  {n:"Eau de mer", ph:8.1, c:"#a9d8dd", d:"mer", e:1},
  {n:"Bicarbonate (0,1 mol/L)", s:"Bicarbonate", ph:8.3, c:"#e3edf4", d:"flacon", dt:"NaHCO₃"},
  {n:"Savon", s:"Eau savonneuse", ph:9.5, c:"#dfe3ee", d:"savon", e:1},
  {n:"Lait de magnésie", ph:10.5, c:"#f4f6f8", d:"flacon", dt:"Mg(OH)₂"},
  {n:"Ammoniaque ménagère", s:"Ammoniaque", ph:11.5, c:"#dcebf2", d:"ammoniaque", e:1},
  {n:"Eau de Javel", ph:12.5, c:"#e8edb4", d:"javel", e:1},
  {n:"Soude (0,1 mol/L)", s:"Soude 0,1 mol/L", ph:13.0, c:"#dce8f3", d:"flacon", dt:"NaOH"}
];
/* dessin d'un produit : base au milieu en (x, yb), hauteur ≈ 110·s ; couleurs propres (hors palette de nuit) */
function produit(ctx, p, x, yb, s, mini){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, yb); ctx.scale(s, s); ctx.lineJoin = "round"; ctx.lineCap = "round"; var L = function(x0, x1, a, b, c){ return D.lin(ctx, x0, 0, x1, 0, [[0, a], [0.45, b], [1, c]]); }, ol = "rgba(40,55,80,.55)", lw = mini ? 2.6 : 1.4, K = p.d; ctx.strokeStyle = ol; ctx.lineWidth = lw;
  if (!mini){ ctx.save(); ctx.scale(1, 0.16); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 52, [[0, "rgba(15,20,30,.28)"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.2832); ctx.fill(); ctx.restore(); }
  function lab(t, y, w, h, bg, fg, sz){ D.rr(ctx, -w / 2, y - h / 2, w, h, 3); ctx.fillStyle = bg || "#ffffff"; ctx.fill(); ctx.strokeStyle = "rgba(40,55,80,.25)"; ctx.lineWidth = 1; ctx.stroke(); if (!mini) D.T(ctx, t, 0, y, {s:Math.max(sz || 12, 11.2 / s), w:800, c:fg || "#13233a"}); ctx.strokeStyle = ol; ctx.lineWidth = lw; }
  function FS(f){ ctx.fillStyle = f; ctx.fill(); ctx.stroke(); }
  if (K === "batterie"){ [-26, 26].forEach(function(q, i){ D.rr(ctx, q - 7, -80, 14, 14, 3); FS(i ? "#c8372d" : "#2f6fc4"); }); D.rr(ctx, -46, -68, 92, 68, 6); FS(D.lin(ctx, 0, -68, 0, 0, [[0, "#4a5668"], [1, "#262f3c"]])); D.rr(ctx, -46, -68, 92, 13, 5); FS("#5d6b80"); lab("H₂SO₄", -27, 64, 26, "#f4c542", "#13233a", 15); }
  else if (K === "estomac"){ ctx.beginPath(); ctx.moveTo(6, -104); ctx.bezierCurveTo(8, -88, 2, -84, 14, -84); ctx.bezierCurveTo(50, -92, 56, -46, 34, -22); ctx.bezierCurveTo(16, -2, -12, -4, -22, -14); ctx.bezierCurveTo(-28, -20, -34, -18, -42, -12); ctx.lineTo(-48, -26); ctx.bezierCurveTo(-36, -36, -24, -36, -14, -34); ctx.bezierCurveTo(-2, -34, 0, -50, -6, -68); ctx.bezierCurveTo(-10, -84, -8, -92, -8, -104); ctx.closePath(); FS(L(-48, 50, "#e79a92", "#f2b6ac", "#cf7a72")); ctx.beginPath(); ctx.moveTo(-10, -26); ctx.bezierCurveTo(4, -24, 14, -34, 14, -46); ctx.bezierCurveTo(24, -48, 36, -44, 40, -42); ctx.bezierCurveTo(34, -14, 6, -4, -14, -18); ctx.closePath(); ctx.fillStyle = "rgba(226,214,110,.85)"; ctx.fill(); }
  else if (K === "citron"){ ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(-44, -46, -36, -78, 0, -78); ctx.bezierCurveTo(30, -78, 38, -58, 44, -48); ctx.bezierCurveTo(52, -44, 52, -32, 44, -30); ctx.bezierCurveTo(36, -14, 24, -2, 0, -2); ctx.bezierCurveTo(-34, -2, -44, -32, -50, -40); ctx.closePath(); FS(D.rad(ctx, -12, -54, 4, 62, [[0, "#fff3a0"], [0.5, "#f7d93c"], [1, "#d9a916"]])); ctx.beginPath(); ctx.arc(26, -20, 21, 0, 6.2832); FS("#f4d02f"); ctx.beginPath(); ctx.arc(26, -20, 17.5, 0, 6.2832); ctx.fillStyle = "#fffbe0"; ctx.fill(); for (var i = 0; i < 8; i++){ var a = i * 0.7854; ctx.beginPath(); ctx.moveTo(26 + Math.cos(a + 0.39) * 3, -20 + Math.sin(a + 0.39) * 3); ctx.arc(26, -20, 15.5, a + 0.08, a + 0.70); ctx.closePath(); ctx.fillStyle = "#f7e06a"; ctx.fill(); } }
  else if (K === "vinaigre"){ ctx.beginPath(); ctx.moveTo(-8, -108); ctx.lineTo(-8, -82); ctx.quadraticCurveTo(-24, -74, -24, -58); ctx.lineTo(-24, -5); ctx.quadraticCurveTo(-24, 0, -19, 0); ctx.lineTo(19, 0); ctx.quadraticCurveTo(24, 0, 24, -5); ctx.lineTo(24, -58); ctx.quadraticCurveTo(24, -74, 8, -82); ctx.lineTo(8, -108); ctx.closePath(); FS(L(-24, 24, "#c98a34", "#eec67a", "#a86f22")); D.rr(ctx, -10, -114, 20, 13, 3); FS("#7a2d22"); lab("vinaigre", -34, 48, 30, "#fbf6e8", "#7a2d22", 11); }
  else if (K === "cafe"){ ctx.beginPath(); ctx.ellipse(0, -5, 50, 8, 0, 0, 6.2832); FS(D.lin(ctx, 0, -13, 0, 3, [[0, "#ffffff"], [1, "#cfd6df"]])); ctx.beginPath(); ctx.arc(33, -40, 13, 0, 6.2832); ctx.lineWidth = 7; ctx.strokeStyle = "#8d9aab"; ctx.stroke(); ctx.lineWidth = 4.6; ctx.strokeStyle = "#f2f5f8"; ctx.stroke(); ctx.strokeStyle = ol; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-34, -62); ctx.bezierCurveTo(-34, -28, -24, -10, 0, -10); ctx.bezierCurveTo(24, -10, 34, -28, 34, -62); ctx.closePath(); FS(L(-34, 34, "#dfe5ec", "#ffffff", "#bfc8d3")); ctx.beginPath(); ctx.ellipse(0, -62, 34, 8.5, 0, 0, 6.2832); FS("#f2f5f8"); ctx.beginPath(); ctx.ellipse(0, -61, 29, 6.2, 0, 0, 6.2832); ctx.fillStyle = "#4a2a18"; ctx.fill(); if (!mini){ ctx.strokeStyle = "rgba(140,155,175,.55)"; ctx.lineWidth = 2.4; [-10, 8].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q, -76); ctx.bezierCurveTo(q - 7, -86, q + 7, -92, q, -104); ctx.stroke(); }); } }
  else if (K === "lait"){ ctx.beginPath(); ctx.moveTo(-14, -98); ctx.lineTo(-14, -84); ctx.quadraticCurveTo(-28, -72, -28, -56); ctx.lineTo(-28, -6); ctx.quadraticCurveTo(-28, 0, -22, 0); ctx.lineTo(22, 0); ctx.quadraticCurveTo(28, 0, 28, -6); ctx.lineTo(28, -56); ctx.quadraticCurveTo(28, -72, 14, -84); ctx.lineTo(14, -98); ctx.closePath(); FS(L(-28, 28, "#dfe4ea", "#ffffff", "#cbd3dc")); D.rr(ctx, -17, -106, 34, 11, 4); FS("#2f6fc4"); lab("lait", -34, 40, 24, "#e6f0fb", "#1a5fa8", 14); }
  else if (K === "verre"){ var dc = p.dc || p.c; ctx.beginPath(); ctx.moveTo(-28, -84); ctx.lineTo(-21, -4); ctx.quadraticCurveTo(-20, 0, -16, 0); ctx.lineTo(16, 0); ctx.quadraticCurveTo(20, 0, 21, -4); ctx.lineTo(28, -84); ctx.closePath(); ctx.fillStyle = "rgba(225,236,246,.7)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = L(-28, 28, D.shade(dc, -0.1), D.shade(dc, 0.22), D.shade(dc, -0.16)); ctx.fillRect(-30, -68, 60, 64); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-30, -69, 60, 2); ctx.restore(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-19, -74); ctx.lineTo(-14, -12); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.stroke(); }
  else if (K === "tomate"){ ctx.beginPath(); ctx.ellipse(0, -36, 44, 36, 0, 0, 6.2832); FS(D.rad(ctx, -14, -50, 4, 56, [[0, "#ff9b84"], [0.5, "#e0412c"], [1, "#a52416"]])); ctx.fillStyle = "#3f8a3c"; for (var j = 0; j < 5; j++){ ctx.save(); ctx.translate(0, -70); ctx.rotate(-1.4 + j * 0.7 + Math.PI / 2 * 0); ctx.beginPath(); ctx.ellipse(0, -10, 4, 12, 0, 0, 6.2832); ctx.fill(); ctx.restore(); } }
  else if (K === "pluie"){ ctx.beginPath(); ctx.arc(-20, -78, 17, 0, 6.2832); ctx.arc(4, -88, 22, 0, 6.2832); ctx.arc(26, -76, 15, 0, 6.2832); ctx.rect(-30, -78, 62, 17); ctx.fillStyle = "#b9c6d6"; ctx.fill(); ctx.fillStyle = "#5aa0dc"; [[-22, -40], [-4, -28], [14, -42], [26, -22], [-14, -12]].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q[0], q[1] - 10); ctx.quadraticCurveTo(q[0] + 7, q[1] + 2, q[0], q[1] + 5); ctx.quadraticCurveTo(q[0] - 7, q[1] + 2, q[0], q[1] - 10); ctx.fill(); }); }
  else if (K === "sang"){ D.rr(ctx, -13, -92, 26, 92, 13); FS("rgba(230,238,246,.9)"); ctx.save(); D.rr(ctx, -13, -92, 26, 92, 13); ctx.clip(); ctx.fillStyle = L(-13, 13, "#8d1d17", "#c8372d", "#7a1712"); ctx.fillRect(-14, -64, 28, 66); ctx.restore(); ctx.stroke(); D.rr(ctx, -16, -108, 32, 22, 4); FS(L(-16, 16, "#8d2fa0", "#b769c8", "#6d1f7e")); lab("", -38, 26, 24, "#ffffff"); if (!mini) [-44, -38, -32].forEach(function(q, i){ D.line(ctx, [[-9, q], [i === 2 ? 2 : 9, q]], "#8a95a3", 1.6); }); }
  else if (K === "mer"){ ctx.save(); ctx.beginPath(); ctx.arc(0, -46, 45, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, -92, 0, -46, [[0, "#bfe3f5"], [1, "#eaf6fb"]]); ctx.fillRect(-46, -92, 92, 92); [["#4fb0c6", -52, 6], ["#2f8fb0", -38, 7], ["#1f6f93", -22, 7]].forEach(function(q, i){ ctx.fillStyle = q[0]; ctx.beginPath(); ctx.moveTo(-50, 4); for (var z = -50; z <= 50; z += 4) ctx.lineTo(z, q[1] + Math.sin(z * 0.16 + i * 1.7) * q[2]); ctx.lineTo(50, 4); ctx.closePath(); ctx.fill(); }); ctx.restore(); ctx.beginPath(); ctx.arc(0, -46, 45, 0, 6.2832); ctx.strokeStyle = "rgba(31,75,110,.6)"; ctx.stroke(); }
  else if (K === "savon"){ D.rr(ctx, -46, -44, 92, 44, 15); FS(D.lin(ctx, 0, -44, 0, 0, [[0, "#f7c9d6"], [1, "#d98aa4"]])); D.rr(ctx, -34, -36, 68, 24, 9); ctx.strokeStyle = "rgba(160,70,100,.45)"; ctx.stroke(); if (!mini) D.T(ctx, "savon", 0, -24, {s:14, w:800, c:"#9a3f5f"}); [[-24, -60, 11], [4, -72, 15], [28, -58, 8]].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], q[2], 0, 6.2832); ctx.fillStyle = "rgba(205,228,247,.65)"; ctx.fill(); ctx.strokeStyle = "rgba(90,140,190,.7)"; ctx.stroke(); }); }
  else if (K === "ammoniaque"){ ctx.beginPath(); ctx.moveTo(-9, -96); ctx.lineTo(-9, -84); ctx.quadraticCurveTo(-30, -76, -30, -58); ctx.lineTo(-30, -6); ctx.quadraticCurveTo(-30, 0, -24, 0); ctx.lineTo(24, 0); ctx.quadraticCurveTo(30, 0, 30, -6); ctx.lineTo(30, -58); ctx.quadraticCurveTo(30, -76, 9, -84); ctx.lineTo(9, -96); ctx.closePath(); FS(L(-30, 30, "#cfe0ea", "#f7fbfd", "#b4c9d6")); D.rr(ctx, -13, -112, 26, 19, 4); FS("#2f9e78"); lab("NH₃", -36, 46, 32, "#e8f5ef", "#0f7a5c", 16); }
  else if (K === "javel"){ ctx.beginPath(); ctx.moveTo(-8, -98); ctx.lineTo(-8, -88); ctx.quadraticCurveTo(-34, -80, -34, -58); ctx.lineTo(-34, -6); ctx.quadraticCurveTo(-34, 0, -28, 0); ctx.lineTo(28, 0); ctx.quadraticCurveTo(34, 0, 34, -6); ctx.lineTo(34, -58); ctx.quadraticCurveTo(34, -84, 10, -88); ctx.lineTo(10, -98); ctx.closePath(); ctx.moveTo(14, -74); ctx.quadraticCurveTo(26, -72, 26, -58); ctx.lineTo(26, -52); ctx.lineTo(18, -52); ctx.lineTo(18, -60); ctx.quadraticCurveTo(18, -66, 12, -67); ctx.closePath(); ctx.fillStyle = L(-34, 34, "#d8d98a", "#f6f6c0", "#bfc06c"); ctx.fill("evenodd"); ctx.stroke(); D.rr(ctx, -12, -114, 26, 18, 4); FS("#1a5fa8"); lab("Javel", -28, 54, 30, "#1a5fa8", "#ffffff", 16); }
  else { ctx.beginPath(); ctx.moveTo(-10, -88); ctx.lineTo(-10, -76); ctx.quadraticCurveTo(-28, -70, -28, -56); ctx.lineTo(-28, -6); ctx.quadraticCurveTo(-28, 0, -22, 0); ctx.lineTo(22, 0); ctx.quadraticCurveTo(28, 0, 28, -6); ctx.lineTo(28, -56); ctx.quadraticCurveTo(28, -70, 10, -76); ctx.lineTo(10, -88); ctx.closePath(); FS(L(-28, 28, D.shade(p.c, -0.12), D.shade(p.c, 0.3), D.shade(p.c, -0.18))); D.rr(ctx, -14, -104, 28, 19, 4); FS("#3c4652"); lab(p.dt, -34, 54, 28, "#ffffff", "#13233a", D.tw(ctx, p.dt, 13, 800) > 50 ? 12 : 13); }
  ctx.restore(); }); }

/* ---------- 1. L'échelle de pH : pH-mètre dans de vrais produits, trois échelles alignées ---------- */
SFA.sim({
  id:"uc-L12-echelle-ph", ch:"L12", tag:"Acides et bases",
  titre:"L'échelle de pH et les produits du quotidien",
  resume:"Plonge le pH-mètre dans du jus de citron, du sang, de l'eau de Javel : chaque unité de pH vaut un facteur 10 sur [H₃O⁺].",
  but:"Clique un produit de l’étagère : le pH-mètre plonge dedans. Sous l’échelle de pH, les échelles de [H₃O⁺] et de [OH⁻] sont alignées : glisse le curseur et compte les puissances de dix. Choisis ensuite deux produits, A et B, pour comparer leur acidité : l'écart de pH se traduit en facteur 10<sup>ΔpH</sup>.",
  aRetenir:"pH = −log₁₀[H₃O⁺] ; à 25 °C, pH + pOH = 14,00 (pK<sub>w</sub> = 14,00) ; solution acide si pH < 7, neutre si pH = 7, basique si pH > 7. L'échelle est <b>logarithmique</b> : une unité de pH = un facteur 10 sur [H₃O⁺] ; 3 unités = un facteur 1000.",
  piege:"La neutralité est à pH = 7 seulement à 25 °C : à 37 °C, pK<sub>w</sub> ≈ 13,6 et l'eau pure a un pH ≈ 6,8. Le sang (pH 7,4) est basique dans les deux cas : à 37 °C, son pH dépasse la neutralité de 0,6 unité. Les pH du quotidien sont des ordres de grandeur, ils varient selon la marque et la composition.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var SH = []; PROD.forEach(function(p, i){ if (p.e) SH.push(i); });
    var ps = k.slider("pH", 0, 14, 0.05, 7, "", function(){ stop(); st.sel = null; st.v = ps.value; st.cmp = false; });
    var ga = k.select("Produit A", PROD.map(function(p, i){ return [i, p.n]; }), 2, function(){ stop(); go(+ga.value); st.cmp = true; });
    var gb = k.select("Produit B", PROD.map(function(p, i){ return [i, p.n]; }), 7, function(){ stop(); go(+ga.value); st.cmp = true; });
    k.button("Comparer A et B", function(){ stop(); go(+ga.value); st.cmp = true; }, true);
    var tg = k.seg("Température", [["25", "25 °C (pK<sub>w</sub> = 14,00)"], ["37", "37 °C (pK<sub>w</sub> ≈ 13,6)"]], "25", function(){ stop(); if (st.sel === 11) ps.set(phOf(11)); });
    var demo = D.demo(k, function(){ st.t = 0; st.ph = -1; });
    var ro = k.readouts(["[H₃O⁺]", "[OH⁻]", "pOH", "Nature", "A comparé à B"]);
    var nt = k.note("", "ok");
    var st = {t:0, T:0, msg:null, sel:11, v:7, cmp:false, sw:1, prev:null, drag:false, ph:-1, fac:null}, G = {ic:[]}, tick = X.clock();
    function stop(){ demo.stop(); st.msg = null; st.fac = null; }
    function phOf(i){ return +i === 11 && tg.value === "37" ? 6.8 : PROD[i].ph; }
    function go(i){ if (st.sel !== i){ st.prev = st.sel; st.sel = i; st.sw = 0; } ps.set(phOf(i)); S.fillRange(ps.el); }
    c.pointer(function(type, p){
      var on = X.inBox(G.sc, p, 8), hit = -1; G.ic.forEach(function(q){ if (X.inBox(q[1], p, 0)) hit = q[0]; });
      if (type === "move"){ c.cv.style.cursor = hit >= 0 ? "pointer" : on ? "ew-resize" : "default"; st.hov = hit; return; }
      if (type === "down" && hit >= 0){ stop(); st.cmp = false; go(hit); return; }
      if (type === "down" && on){ stop(); st.drag = true; st.cmp = false; st.sel = null; }
      if (st.drag && type !== "up"){ ps.set(Math.round(D.clamp((p.x - G.x0) / (G.x1 - G.x0) * 14, 0, 14) * 20) / 20); st.v = ps.value; render(); }
      if (type === "up") st.drag = false;
    });
    var fois = X.fois;
    /* teinte sobre de l'échelle : rouge → neutre → bleu */
    var SC = [[0, "#c8372d"], [0.25, "#e58a5e"], [0.42, "#f0d9b0"], [0.5, "#dfe9df"], [0.58, "#b9dbe0"], [0.75, "#5b97cf"], [1, "#2b3f8f"]];
    /* démo : 7 → 6 → 5 → 4, puis quatre produits, puis citron et café comparés */
    var TD = 33.6, TOUR = [[13.4, 2], [16.2, 12], [18.8, 13], [21.4, 18]];
    function drive(t){ if (tg.value !== "25") tg.set("25"); var i;
      if (t < 13.4){ if (st.ph === -1) st.sw = 0; else if (t > 2.6) st.sw = 1; st.sel = t < 2.6 ? 11 : null; st.cmp = false; var n = t < 2.6 ? 0 : t < 5.2 ? X.u(t, 2.6, 3.4) : t < 7.6 ? 1 + X.u(t, 5.2, 6) : 2 + X.u(t, 7.6, 8.4); n = Math.floor(n) + D.ease(n - Math.floor(n)); ps.set(7 - n); st.v = 7 - n; st.fac = t < 3.4 || (t >= 5.2 && t < 6) || (t >= 7.6 && t < 8.4) ? null : t < 5.2 ? 1 : t < 7.6 ? 2 : 3; st.msg = t < 2.6 ? "Le pH baisse de 1 : que devient [H₃O⁺] ?" : t < 8.4 ? "Une unité de pH de moins : [H₃O⁺] × 10" : "3 unités de pH = un facteur 1000"; st.ph = 0; }
      else if (t < 24.2){ st.fac = null; st.cmp = false; for (i = TOUR.length - 1; i >= 0; i--) if (t >= TOUR[i][0]) break; if (st.ph !== i + 1){ st.ph = i + 1; go(TOUR[i][1]); } st.msg = null; }
      else { if (st.ph !== 9){ st.ph = 9; ga.set(2); gb.set(7); go(2); } st.cmp = t > 26.8; st.msg = t < 26.8 ? "Citron ou café : combien de fois plus acide ?" : null; } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), pkw = tg.value === "25" ? 14 : 13.6, neu = pkw / 2, ph = st.v, set = Math.abs(ph - ps.value) < 0.004, i;
      var p = st.sel == null ? null : PROD[st.sel], CH = dk ? "#ff8a7e" : "#c8372d", CO = dk ? "#7fb2ff" : "#1a5fa8", h = Math.pow(10, -ph), oh = Math.pow(10, ph - pkw);
      var nat = Math.abs(ph - neu) < 0.026 ? "neutre" : ph < neu ? "acide" : "basique", cn = nat === "acide" ? CH : nat === "basique" ? CO : D.GREEN;
      var nd = X.fit(function(q){ return X.sci(X.rd(h, q) * X.rd(oh, q), 2) === X.sci(Math.pow(10, -pkw), 2); }, 2, 5);
      c.clear(); D.bg(ctx, W, H, 24);
      var nm = p ? (p.s || p.n) : "Solution", ex = st.sel === 11 && set, pt = X.fx(ph, p && set && !(ex && pkw === 14) ? 1 : 2), A = PROD[+ga.value], B = PROD[+gb.value], pA = phOf(+ga.value), pB = phOf(+gb.value), dd = X.rd(pB - pA, 6), fac = Math.pow(10, Math.abs(dd));
      var msg = st.msg || (st.cmp ? (Math.abs(dd) < 0.05 ? "A et B ont le même pH" : (dd > 0 ? A : B).n.replace(/ \(.*\)|, dilué.*/, "") + " : " + fois(fac) + " fois plus de H₃O⁺") : p ? nm + " : solution " + (nat === "neutre" ? "neutre" : nat) : "[H₃O⁺] change d'un facteur 10 par unité");
      function cpH(v){ return Math.abs(v - neu) < 0.026 ? D.GREEN : v < neu ? CH : CO; }
      var cmpH = st.cmp && Math.abs(dd) > 0.04, y = X.head(ctx, W, cmpH ? [["A : "], ["pH " + X.fx(pA, 1), cpH(pA)], [" · B : "], ["pH " + X.fx(pB, 1), cpH(pB)]] : [["pH " + (p && !ex ? "≈ " : "= ") + pt]], [msg], cmpH ? null : {t:nat, c:cn}, {sw:800, sc:D.INK, ss:mob ? 14 : 16});
      /* ---- scène : produit, échantillon et pH-mètre, étagère ---- */
      var sh = 246; D.card(ctx, 10, y, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var bench = y + 168, sw = D.ease(st.sw), bw = mob ? 92 : 122, bh = mob ? 92 : 104, bx = mob ? 123 : 162, by = bench - bh, px = mob ? 67 : 84; X.bench(ctx, 20, W - 20, bench + 1);
      var cmp2 = st.cmp && Math.abs(dd) > 0.04;
      if (cmp2){   /* A et B côte à côte, puis le facteur */
        var pxb = mob ? 176 : 222, sA = mob ? 0.92 : 1.12; [[A, px, "A", pA], [B, pxb, "B", pB]].forEach(function(q){ produit(ctx, q[0], q[1], bench, sA); X.seg(ctx, [[q[2] + " : ", D.INK], ["pH " + X.fx(q[3], 1), cpH(q[3])]], q[1], y + 24, mob ? 15 : 18, "center"); });
        var rx = W - 10 - (mob ? 67 : 88), ft = fois(fac) + " fois", fz = X.fit2(ctx, ft, mob ? 108 : 156, 32); D.T(ctx, ft, rx, y + 78, {s:fz, w:800, c:CH}); D.T(ctx, "plus de H₃O⁺", rx, y + 107, {s:mob ? 14 : 16, w:700}); D.T(ctx, "dans " + (dd > 0 ? "A que dans B" : "B que dans A"), rx, y + 127, {s:mob ? 12.5 : 16, w:700}); }
      else {
      ctx.save(); ctx.globalAlpha = sw; if (p) produit(ctx, p, px + (1 - sw) * -26, bench, mob ? 1.02 : 1.24); else produit(ctx, {d:"flacon", c:"#dce8f3", dt:"solution"}, px, bench, mob ? 1.02 : 1.2); ctx.restore();
      var lift = (1 - sw) * 40, ex = bx + bw * 0.62, mx = W - 10 - (mob ? 104 : 142) - (mob ? 8 : 16), mw = mob ? 104 : 142, my = y + 24, mh = 72, liq = p ? p.c : "#d6e6f4";
      D.shadow(ctx, bx + bw / 2, bench + 3, bw * 0.55, 5, 0.2);
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, by - 26 - lift); ctx.bezierCurveTo(ex, by - 58 - lift, mx - 22, my + 40, mx, my + 40); ctx.stroke(); });
      BKV.draw(ctx, D, bx, by, bw, bh, 0.66, D.rgba(liq, dk ? 0.85 : 0.92), {shadow:false, behind:function(yl){ X.electrode(ctx, ex, by - 28 - lift, yl, by + bh - 20 - lift); }});
      X.meter(ctx, mx, my, mw, mh, pt, st.T);
      D.T(ctx, nm, mx + mw / 2, my + mh + 20, {s:X.fit2(ctx, nm, mw + 6, 16), w:800, c:D.INK}); if (p) D.T(ctx, st.sel === 11 ? "à " + tg.value + " °C" : "pH typique", mx + mw / 2, my + mh + 40, {s:13, w:600, c:D.MUT});
      }
      /* étagère */
      var n = SH.length, x0 = 18, cw = (W - 36) / n, sy = y + sh - 12, ih = 0.40; G.ic = [];
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, sy, 0, sy + 6, dk ? [[0, "#3a4860"], [1, "#253149"]] : [[0, "#d9dfe7"], [1, "#b4bfcc"]]); D.rr(ctx, 16, sy, W - 32, 6, 3); ctx.fill(); });
      SH.forEach(function(q, j){ var cx = x0 + (j + 0.5) * cw, on = cmp2 ? q === +ga.value || q === +gb.value : q === st.sel, sc = mob ? 0.25 : 0.34; if (on || q === st.hov) D.raw(ctx, function(){ D.rr(ctx, cx - cw / 2 + 1, sy - 48, cw - 2, 48, 6); ctx.fillStyle = on ? (dk ? "rgba(120,170,255,.25)" : "#dbe9f8") : (dk ? "rgba(120,170,255,.12)" : "#eef3f9"); ctx.fill(); if (on){ ctx.strokeStyle = dk ? "#7fb2ff" : "#1a5fa8"; ctx.lineWidth = 1.6; ctx.stroke(); } }); produit(ctx, PROD[q], cx, sy - 1, sc, true); G.ic.push([q, [cx - cw / 2, sy - 50, cx + cw / 2, sy + 6]]); });
      /* ---- trois échelles alignées ---- */
      var gy = y + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var gL = 32, gR = W - 32, X0 = function(v){ return gL + v / 14 * (gR - gL); }; G.x0 = gL; G.x1 = gR;
      var yb = gy + 62, yh = gy + 142, yo = gy + 222; G.sc = [gL - 6, yb - 22, gR + 6, yo + 8]; var xc = X0(ph);
      D.raw(ctx, function(){ D.rr(ctx, gL, yb - 11, gR - gL, 22, 5); ctx.fillStyle = D.lin(ctx, gL, 0, gR, 0, dk ? SC.map(function(q){ return [q[0], D.shade(q[1], -0.25)]; }) : SC); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); });
      for (i = 0; i <= 14; i++) D.T(ctx, String(i), X0(i), yb + 22, {s:mob ? 12 : 13, w:700, c:D.MUT});
      D.line(ctx, [[X0(neu), yb - 11], [X0(neu), yb + 11]], "#13233a", 1.4, [3, 3]);
      /* lignes [H₃O⁺] et [OH⁻] */
      [[yh, CH, "[H₃O⁺]", h, function(e){ return -e; }, 0], [yo, CO, "[OH⁻]", oh, function(e){ return pkw + e; }, 1]].forEach(function(q){ var yy = q[0]; D.line(ctx, [[gL, yy], [gR, yy]], q[1], 2);
        for (var e = 0; e >= -14; e--){ var xx = X0(q[4](e)); if (xx < gL - 1 || xx > gR + 1) continue; D.line(ctx, [[xx, yy - 4], [xx, yy + 4]], q[1], 1.4); if (e % 2 === 0 && xx < W - 22 && xx > 22) D.T(ctx, e ? "10" + X.sup(e) : "1", xx, yy + 15, {s:12, w:600, c:D.MUT}); } });
      /* valeurs en grand, au-dessus de leur ligne, du côté libre */
      var VAL = [[yh, CH, "[H₃O⁺] = ", h], [yo, CO, "[OH⁻] = ", oh]].map(function(q){ var tx = q[2] + X.sci(q[3], nd) + " mol/L", left = ph > 7.05, free = left ? xc - 12 - 20 : W - 20 - xc - 12, z = X.fit2(ctx, tx, free, mob ? 18 : 21); z = Math.max(z, mob ? 14.5 : 17); var wt = D.tw(ctx, tx, z, 800), xx = left ? Math.max(xc - 12, 20 + wt) : Math.min(xc + 12, W - 20 - wt); return {y:q[0] - 24, x:xx, s:z, t:tx, c:q[1], l:left, on:left ? xx > xc - 5 : xx < xc + 5, yy:q[0]}; });
      /* curseur commun, interrompu sur les graduations et les valeurs */
      D.raw(ctx, function(){ VAL.forEach(function(v, j){ var top0 = j ? yh + 26 : yb + 32, cl = dk ? "rgba(230,238,250,.75)" : "rgba(19,35,58,.65)"; if (v.on){ D.line(ctx, [[xc, top0], [xc, v.y - v.s * 0.62]], cl, 1.8); D.line(ctx, [[xc, v.y + v.s * 0.62], [xc, v.yy]], cl, 1.8); } else D.line(ctx, [[xc, top0], [xc, v.yy]], cl, 1.8); }); });
      function pont(v0, v1, l0, l1, d10){ var xa = X0(v0), xb = X0(v1), mn = Math.min(xa, xb), mx2 = Math.max(xa, xb); D.line(ctx, [[xa, yb - 13], [xa, yb - 23], [xb, yb - 23], [xb, yb - 13]], D.INK, 2);
        if (l0) [[xa, l0], [xb, l1]].forEach(function(q){ D.T(ctx, q[1], q[0] + (q[0] <= mn + 0.1 ? -10 : 10), yb - 24, {s:14, w:800}); });
        var en = Math.abs(d10 - Math.round(d10)) < 0.001, P = [[X.fx(d10, en ? 0 : 1) + " unité" + (d10 >= 1.95 ? "s" : "") + " de pH → × 10"], [X.fx(d10, en ? 0 : 1), null, 1], [" = "], [fois(Math.pow(10, d10)), CH]], z = mob ? 15 : 17, wx = X.mixW(ctx, P, z) / 2; X.mix(ctx, P, D.clamp((xa + xb) / 2, 24 + wx, W - 24 - wx), yb - 41, z, "center"); }
      if (st.fac != null) pont(7, ph, null, null, st.fac);
      else if (cmp2) pont(pA, pB, "A", "B", Math.abs(dd));
      else { D.T(ctx, "acide", gL, yb - 24, {s:15, w:800, c:CH, a:"left"}); D.T(ctx, "basique", gR, yb - 24, {s:15, w:800, c:CO, a:"right"}); var xn = X0(neu); if (Math.abs(xc - xn) > (mob ? 32 : 46)) D.T(ctx, mob ? "neutre" : "neutre " + X.fx(neu, 1), xn, yb - 24, {s:14, w:800, c:D.GREEN}); }
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.fillStyle = "#ffffff"; D.rr(ctx, xc - 5.5, yb - 15, 11, 30, 4); ctx.fill(); ctx.restore(); D.rr(ctx, xc - 5.5, yb - 15, 11, 30, 4); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.stroke(); });
      VAL.forEach(function(v){ X.dot(ctx, xc, v.yy, v.c, 6); D.T(ctx, v.t, v.x, v.y, {s:v.s, w:800, c:v.c, a:v.l ? "right" : "left", halo:X.halo(ctx), hw:6}); });
      /* ---- lectures ---- */
      ro.set(0, X.htm(X.sci(h, nd)) + " mol/L"); ro.set(1, X.htm(X.sci(oh, nd)) + " mol/L"); ro.set(2, X.fx(pkw - ph, 2)); ro.set(3, nat); ro.set(4, demo.on && !st.cmp ? "—" : Math.abs(dd) < 0.05 ? "même pH" : (dd > 0 ? "A est " : "B est ") + X.htm(fois(fac)) + " fois plus acide");
      nt.set(demo.on && !st.cmp ? "K<sub>w</sub> = [H₃O⁺][OH⁻] = 1,0·10<sup>−14</sup> à 25 °C : quand [H₃O⁺] est multipliée par 10, [OH⁻] est divisée par 10." : "A : " + A.n + " (pH ≈ " + X.fx(pA, 1) + ") ; B : " + B.n + " (pH ≈ " + X.fx(pB, 1) + "). ΔpH = " + X.fx(Math.abs(dd), 1) + " : [H₃O⁺] diffère d'un facteur 10<sup>" + X.fx(Math.abs(dd), 1) + "</sup> ≈ " + X.htm(fois(fac)) + ". K<sub>w</sub> = [H₃O⁺][OH⁻] = " + X.htm(X.sci(Math.pow(10, -pkw), 2)) + " à " + tg.value + " °C" + (tg.value === "37" ? ", neutralité à pH ≈ 6,8." : ".") + " Les pH des produits sont des valeurs typiques, mesurées à 25 °C environ.", "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; st.sw = Math.min(1, st.sw + dt / 0.55); if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; st.ph = -1; } drive(st.t); }
      if (!st.drag){ var d = ps.value - st.v; if (Math.abs(d) < 0.01) st.v = ps.value; else st.v += D.clamp(d * Math.min(1, dt * 7), -40 * dt, 40 * dt); } render(); }).play();
  }
});

/* ---------- 2. Dilution d'un acide fort et d'un acide faible : fiole jaugée, loupe sur 100 molécules, pH-mètre ---------- */
var ACIDS = {
  hf:{n:"HF (pKa = 3,17)", f:"HF", pKa:3.17, A:"F⁻"},
  hcooh:{n:"Acide formique HCOOH (pKa = 3,75)", f:"HCOOH", pKa:3.75, A:"HCOO⁻"},
  benz:{n:"Acide benzoïque C₆H₅COOH (pKa = 4,20)", f:"C₆H₅COOH", pKa:4.20, A:"C₆H₅COO⁻"},
  ac:{n:"Acide acétique CH₃COOH (pKa = 4,76)", f:"CH₃COOH", pKa:4.76, A:"CH₃COO⁻"},
  nh4:{n:"Ion ammonium NH₄⁺ (pKa = 9,25)", f:"NH₄⁺", pKa:9.25, A:"NH₃"}
};
function solveH(Ka, c){   /* h = c·Ka/(Ka + h) + Kw/h, résolue par dichotomie sur log h */
  var lo = -14, hi = 1, i, m, h; for (i = 0; i < 90; i++){ m = (lo + hi) / 2; h = Math.pow(10, m); if (h - c * Ka / (Ka + h) - KW / h > 0) hi = m; else lo = m; } return Math.pow(10, (lo + hi) / 2); }
/* fiole jaugée : (x, yb) = milieu du fond, r = rayon du ballon, nl = col ; f = remplissage (1 = trait de jauge) */
function fiole(ctx, x, yb, r, nl, f, al, stop){ if (al <= 0.01) return; var dk = D.dk(ctx), nw = r * 0.42, cy = yb - r * 0.92, a0 = Math.asin(nw / 2 / r), top = cy - r * Math.cos(a0) - nl, yG = top + nl * 0.42, th = Math.asin(0.92);
  function path(){ ctx.beginPath(); ctx.moveTo(x - nw / 2, top); ctx.lineTo(x - nw / 2, cy - r * Math.cos(a0)); ctx.arc(x, cy, r, -Math.PI / 2 - a0, Math.PI - th, true); ctx.lineTo(x + r * Math.cos(th), yb); ctx.arc(x, cy, r, th, -Math.PI / 2 + a0, true); ctx.lineTo(x + nw / 2, top); }
  var yl, h = f / 0.92; if (h < 1){ var q = h; for (var i = 0; i < 14; i++){ var g = q * q * (3 - 2 * q) - h, dg = 6 * q * (1 - q) || 1e-3; q = D.clamp(q - g / dg, 0, 1); } yl = yb - q * r * 1.9; } else yl = D.lerp(cy - r * Math.cos(a0), yG, (f - 0.92) / 0.08);
  ctx.save(); ctx.globalAlpha = al; D.shadow(ctx, x, yb + 2, r * 0.8, 4, 0.2);
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(246,250,254,.85)"; ctx.fill(); ctx.clip(); if (f > 0.004){ ctx.fillStyle = D.lin(ctx, 0, yl, 0, yb, dk ? [[0, "rgba(110,160,220,.40)"], [1, "rgba(70,120,190,.50)"]] : [[0, "#d3e6f7"], [1, "#a9cdeb"]]); ctx.fillRect(x - r, yl, 2 * r, yb - yl + 2); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(x - r, yl - 0.5, 2 * r, 1.4); } ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = dk ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(x - r * 0.55, cy - r * 0.35, r * 0.1, r * 0.3, 0.6, 0, 6.2832); ctx.fill();
    if (stop){ ctx.fillStyle = D.lin(ctx, x - nw / 2, 0, x + nw / 2, 0, [[0, "#6c93c4"], [0.5, "#a9c4e6"], [1, "#5277a6"]]); D.rr(ctx, x - nw / 2 - 2, top - 9, nw + 4, 12, 3); ctx.fill(); } });
  D.line(ctx, [[x - nw / 2 - 2, yG], [x + nw / 2 + 2, yG]], D.RED, 1.8); D.raw(ctx, function(){ D.T(ctx, "100 mL", x, cy + r * 0.32, {s:Math.max(11, Math.min(13, r * 0.38)), w:800, c:dk ? "#eef4ff" : "#2c4a70"}); });
  ctx.restore(); return {top:top, yG:yG, yl:yl, nw:nw, cy:cy}; }
/* pipette jaugée de 10 mL, pointe en (x, y1), longueur L, remplissage f */
function pipette(ctx, x, y1, L, f){ var dk = D.dk(ctx), y0 = y1 - L, yb0 = y0 + L * 0.34, yb1 = y0 + L * 0.64, bw = 5.5; function path(){ ctx.beginPath(); ctx.moveTo(x - 1.2, y1); ctx.lineTo(x - 2, yb1 + 3); ctx.quadraticCurveTo(x - bw, yb1, x - bw, (yb0 + yb1) / 2); ctx.quadraticCurveTo(x - bw, yb0, x - 2, yb0 - 3); ctx.lineTo(x - 2, y0 + 12); ctx.lineTo(x + 2, y0 + 12); ctx.lineTo(x + 2, yb0 - 3); ctx.quadraticCurveTo(x + bw, yb0, x + bw, (yb0 + yb1) / 2); ctx.quadraticCurveTo(x + bw, yb1, x + 2, yb1 + 3); ctx.lineTo(x + 1.2, y1); ctx.closePath(); }
  D.raw(ctx, function(){ path(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); if (f > 0.01){ ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "#5d94d8" : "#7fb3e2"; var yl = D.lerp(y1, y0 + L * 0.24, f); ctx.fillRect(x - 8, yl, 16, y1 - yl + 1); ctx.restore(); path(); } ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = D.lin(ctx, x - 6, 0, x + 6, 0, [[0, "#9b2b22"], [0.45, "#e05a4c"], [1, "#8a2520"]]); D.rr(ctx, x - 5.5, y0, 11, 15, 4); ctx.fill(); }); }
SFA.sim({
  id:"uc-L12-dilution-particules", ch:"L12", tag:"Acides et bases",
  titre:"Dilution et pH : acide fort et acide faible en particules",
  resume:"Un acide fort et un acide faible dilués côte à côte : combien de molécules sur 100 sont dissociées ? Regarde le pH et le degré α changer.",
  but:"Deux fioles, même concentration : HCl, acide fort, et un acide faible. À chaque dilution, on prélève 10 mL et on complète à 100 mL avec de l’eau. La loupe suit toujours 100 molécules d’acide apportées : grises, elles sont intactes (HA) ; rouge + bleu, elles ont donné H₃O⁺ + A⁻. Le pH affiché est exact (autoprotolyse comprise). Tu peux aussi glisser le point du graphe.",
  aRetenir:"Acide fort : pH = −log c (la dissociation est totale) ; diluer 10 fois augmente le pH de 1. Acide faible : pH ≈ ½(pK<sub>a</sub> − log c) si α reste petit ; diluer 10 fois augmente le pH d'environ 0,5 seulement, et le degré de dissociation α augmente (loi de dilution d'Ostwald). Aux concentrations très faibles (≲ 10⁻⁶ mol/L), l'autoprotolyse de l'eau impose pH → 7.",
  piege:"Un acide faible plus dilué est plus dissocié (α augmente), et pourtant son pH monte : il y a plus d’ions par molécule apportée, mais moins d’ions H₃O⁺ par litre. Et un acide fort à 10⁻⁸ mol/L n'a pas un pH de 8 : l'eau fournit déjà des ions H₃O⁺, le pH reste inférieur à 7 (≈ 6,98).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ac = k.select("Acide faible", Object.keys(ACIDS).map(function(q){ return [q, ACIDS[q].n]; }), "ac", stop);
    var lc = k.slider("log₁₀ de la concentration initiale", -6, 0, 0.1, -1, "", stop);
    var df = k.slider("Dilution : facteur 10<sup>x</sup>", 0, 4, 0.1, 0, "", stop);
    k.button("Diluer 10 fois", function(){ var a = st.an; stop(); if (a) df.set(st.to); if (df.value > 3.95) return; dilue(); }, true);
    k.button("Remettre à zéro", function(){ stop(); df.set(0); }, false);
    var demo = D.demo(k, function(){ st.t = 0; st.an = null; });
    var ro = k.readouts(["Concentration c", "pH de l’acide faible", "[H₃O⁺] (acide faible)", "Degré de dissociation α", "pH de HCl", "Formule ½(pK<sub>a</sub> − log c)"]);
    var nt = k.note("", "ok");
    var st = {t:0, T:0, msg:null, an:null, from:0, to:0, drag:false, last:null, demoN:0}, G = {}, tick = X.clock(), DA = 3.0;
    function stop(){ demo.stop(); st.msg = null; st.an = null; st.last = null; }
    function dilue(){ st.from = df.value; st.to = Math.min(4, Math.round((df.value + 1) * 10) / 10); st.an = 0; st.last = null; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; } if (st.drag && type !== "up"){ df.set(Math.round(D.clamp(G.ax.ix(p.x) + lc.value, 0, 4) * 10) / 10); render(); } if (type === "up") st.drag = false; });
    /* 100 places dans la loupe (spirale régulière) et ordre de dissociation */
    var SP = [], ORD = []; (function(){ for (var i = 0; i < 100; i++){ var r = Math.sqrt((i + 0.5) / 100) * 0.92, a = i * 2.399963; SP.push([r * Math.cos(a), r * Math.sin(a)]); ORD.push((i * 37 + 13) % 100); } })();
    function sol(Ka, cc){ var h = solveH(Ka, cc); return {h:h, ph:-Math.log10(h), al:Ka / (Ka + h)}; }
    function pct(a){ var v = a * 100; return v >= 100 ? "100 %" : v >= 99.5 ? "≈ 100 %" : X.sg(v, 2) + " %"; }
    var TD = 24.8;
    function drive(t){ if (ac.value !== "ac") ac.set("ac"); if (lc.value !== -1) lc.set(-1); var S0 = [2.6, 10.8, 15.6], i, n = -1; for (i = 0; i < 3; i++) if (t >= S0[i]) n = i;
      if (n < 0){ df.set(0); st.an = null; st.last = null; st.msg = "On dilue 10 fois : que devient le pH ?"; return; }
      var u = (t - S0[n]) / DA; st.from = n; st.to = n + 1; if (u < 1){ st.an = u; st.last = null; st.msg = n ? "On dilue encore 10 fois" : "10 mL prélevés, complétés à 100 mL"; } else { st.an = null; df.set(n + 1); st.last = [n, n + 1]; st.msg = n === 2 ? "Plus on dilue, plus l’acide faible se dissocie" : null; } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), a = ACIDS[ac.value], c0 = Math.pow(10, lc.value), an = st.an, i;
      /* pendant une dilution : volume dans la nouvelle fiole de 10 à 100 mL */
      var fil = an == null ? 1 : D.ease(X.u(an, 0.52, 0.85)), dv = an == null ? df.value : st.from + (st.to - st.from) * Math.log10(1 + 9 * fil), cc = c0 / Math.pow(10, dv);
      var Ka = Math.pow(10, -a.pKa), w = sol(Ka, cc), f = sol(1e6, cc), w0 = sol(Ka, c0 / Math.pow(10, st.from)), f0 = sol(1e6, c0 / Math.pow(10, st.from)); f.al = 1;
      var CS = dk ? "#ff8a7e" : "#c8372d", CWk = dk ? "#7fb2ff" : "#1a5fa8";
      c.clear(); D.bg(ctx, W, H, 24);
      function dph(x, y){ var d = X.rd(+x.ph.toFixed(2) - +y.ph.toFixed(2), 6); return (d >= 0 ? "+" : "") + X.fx(d, 2); }
      var msg = st.msg || (an != null ? "10 mL prélevés, complétés à 100 mL" : st.last ? "Dilué 10 fois : pH " + dph(f, f0) + " (fort), " + dph(w, w0) + " (faible)" : dv > 0.01 ? "Même dilution, deux acides" : "Même concentration, deux pH différents");
      var fac = Math.pow(10, dv), y = X.head(ctx, W, [["c = " + X.sg(cc, 2) + " mol/L"]], [msg], dv > 0.01 ? {t:"dilué " + (fac < 9.95 ? X.fx(fac, 1) : Math.abs(dv - Math.round(dv)) < 0.001 ? String(Math.round(fac)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : X.sg(fac, 2)) + " fois", c:D.GREEN} : null, {sw:800, sc:D.INK, ss:mob ? 14 : 16});
      /* ---- deux rangées : acide fort, acide faible ---- */
      var rh = 160; [[f, f0, "HCl", "acide fort", CS, "Cl⁻"], [w, w0, a.f, "acide faible", CWk, a.A]].forEach(function(q, row){
        var ry = y + row * (rh + 8), s = q[0], col = q[4]; D.card(ctx, 10, ry, W - 20, rh, {fill:"rgba(255,255,255,.92)"});
        var r = mob ? 27 : 32, nl = 40, fx = mob ? 52 : 74, yb = ry + rh - 12, Lp = 46; X.bench(ctx, 20, fx + r + 14, yb + 1);
        ctx.save(); D.rr(ctx, 11, ry + 1, W - 22, rh - 2, 11); ctx.clip();
        if (an == null) fiole(ctx, fx, yb, r, nl, 1, 1, false);
        else { var out = D.ease(X.u(an, 0.24, 0.42)), inn = D.ease(X.u(an, 0.34, 0.45)), g1 = out < 1 ? fiole(ctx, fx - out * 100, yb, r, nl, an > 0.14 ? 0.9 : 1, 1 - out, false) : null, topF = yb - r * 0.92 - r * Math.cos(Math.asin(0.21)) - nl;
          var tip = an < 0.1 ? D.lerp(topF - 6, yb - r * 0.9, D.ease(X.u(an, 0, 0.1))) : an < 0.24 ? D.lerp(yb - r * 0.9, topF - 4, D.ease(X.u(an, 0.16, 0.24))) : an < 0.5 ? D.lerp(topF - 4, topF + nl * 0.72, D.ease(X.u(an, 0.40, 0.45))) : D.lerp(topF + nl * 0.72, topF - 80, D.ease(X.u(an, 0.5, 0.56))), pf = an < 0.16 ? X.u(an, 0.09, 0.15) : 1 - X.u(an, 0.45, 0.51);
          if (inn > 0) fiole(ctx, fx, yb, r, nl, 0.1 * X.u(an, 0.45, 0.51) + 0.9 * fil, inn, an > 0.88);
          if (an < 0.56) pipette(ctx, fx, tip, Lp, pf);
          /* jet d'eau distillée */
          if (an > 0.5 && an < 0.88){ var jx = D.lerp(-60, 0, D.ease(X.u(an, 0.5, 0.54))) - (an > 0.85 ? 60 * X.u(an, 0.85, 0.88) : 0); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#a8b8cc" : "#7d8ea4"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(fx - 70 + jx, topF - 14); ctx.lineTo(fx - 14 + jx, topF - 14); ctx.quadraticCurveTo(fx - 4 + jx, topF - 14, fx - 3 + jx, topF - 6); ctx.stroke(); if (fil > 0 && fil < 1){ ctx.strokeStyle = dk ? "rgba(150,195,245,.85)" : "rgba(100,165,225,.9)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(fx - 3, topF - 5); ctx.quadraticCurveTo(fx, topF, fx, topF + 8); ctx.lineTo(fx, yb - r * 1.7 * Math.min(0.97, fil + 0.1)); ctx.stroke(); } }); if (fil > 0 && fil < 1) D.T(ctx, "eau", fx + 15, topF - 8, {s:13, w:800, c:CWk, a:"left"}); } }
        ctx.restore();
        /* loupe : 100 molécules apportées */
        var lr = mob ? 62 : 70, lx = mob ? 158 : 208, ly = ry + rh / 2, nd = s.al * 100, eb = mob ? 3.5 : 4.1;
        X.lens(ctx, lx, ly, lr, function(){ for (i = 0; i < 100; i++){ var e = D.clamp(nd - ORD[i] + (nd > 99.9 ? 1 : 0.5 - 0.5), 0, 1); if (nd - Math.floor(nd) < 1 && ORD[i] === Math.floor(nd) && nd < 99.9) e = nd - Math.floor(nd) >= 0.5 ? 1 : 0; e = D.ease(e);
          var px = lx + SP[i][0] * lr * 0.985 + Math.sin(st.T * 1.2 + i * 1.7) * 0.9, py = ly + SP[i][1] * lr * 0.985 + Math.cos(st.T + i * 2.3) * 0.9, aa = i * 1.3, dx = Math.cos(aa) * eb * 0.95, dy = Math.sin(aa) * eb * 0.95;
          if (e < 0.5){ boule(ctx, px, py, eb, "#9aa6b5"); boule(ctx, px + dx * 0.8, py + dy * 0.8, eb * 0.45, "#eef1f5"); } else { boule(ctx, px - dx, py - dy, eb * 0.82, "#2f6fc4"); boule(ctx, px + dx, py + dy, eb * 0.82, "#d63a2f"); } } }, null);
        /* colonne de droite : nom, pH-mètre, α */
        var x0 = lx + lr + (mob ? 10 : 18), mw = W - 10 - (mob ? 10 : 20) - x0, nm = mob ? q[2] : q[2] + ", " + q[3], ns = 15; while (ns > 11 && D.tw(ctx, nm, ns, 800) > mw) ns -= 0.5;
        D.T(ctx, nm, x0, ry + 18, {s:ns, w:800, c:col, a:"left"}); if (mob) D.T(ctx, q[3], x0, ry + 35, {s:13, w:700, c:D.MUT, a:"left"});
        var my = ry + (mob ? 45 : 32), mww = Math.min(mw, 150); X.meter(ctx, x0, my, mww, 60, X.fx(s.ph, 2), st.T, mob && st.last ? "pH" : null);
        var aw = D.T(ctx, "α = " + pct(s.al), x0, my + 79, {s:X.fit2(ctx, "α = " + pct(s.al), mob ? mw - 4 : 118, mob ? 17 : 20), w:800, c:col, a:"left"}); if (!mob && x0 + aw + 8 + D.tw(ctx, "dissocié", 13, 700) < W - 18) D.T(ctx, "dissocié", x0 + aw + 8, my + 81, {s:13, w:700, c:D.MUT, a:"left"});
        var LG = row ? [["#9aa6b5", "HA"], ["#2f6fc4", "A⁻"], ["#d63a2f", "H₃O⁺"]] : [["#2f6fc4", "Cl⁻"], ["#d63a2f", "H₃O⁺"]], xl = x0 + 5, zl = mob ? 12 : 14; if (row && a.A === "NH₃"){ LG[0][1] = "NH₄⁺"; LG[1][1] = "NH₃"; if (mob) LG.pop(); }
        LG.forEach(function(g2, j){ boule(ctx, xl, my + (mob ? 101 : 105), 5, g2[0]); if (g2[1] === "HA" || g2[1] === "NH₄⁺") boule(ctx, xl + 4, my + (mob ? 98 : 102), 2.3, "#eef1f5"); xl += 9 + D.T(ctx, g2[1], xl + 9, my + (mob ? 101 : 105), {s:zl, w:700, a:"left"}) + (mob ? 9 : 15); });
        if (st.last) D.raw(ctx, function(){ var tx = dph(s, q[1]), tw = D.tw(ctx, tx, 14, 800) + 12; D.rr(ctx, x0 + mww - tw - 8, my + 4, tw, 19, 9.5); ctx.fillStyle = row ? "#1a5fa8" : "#c8372d"; ctx.fill(); D.T(ctx, tx, x0 + mww - 8 - tw / 2, my + 14, {s:14, w:800, c:"#ffffff"}); }); });
      /* ---- courbe pH = f(c) ---- */
      var gy = y + 2 * (rh + 8), gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var g = X.plot(ctx, {L:44, R:W - 28, T:gy + 32, B:gy + gh - 36, x0:0, x1:10, y0:0, y1:8, xt:[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return [v, v % 2 ? null : v ? "10" + X.sup(-v) : "1"]; }), yt:[0, 2, 4, 6, 8].map(function(v){ return [v, String(v)]; }), yl:"pH", ylx:22, xl:"c (mol/L)"}); G.ax = g; G.plot = [g.L, g.T, g.R, g.B];
      D.line(ctx, [[g.L, g.Y(7)], [g.R, g.Y(7)]], dk ? "rgba(200,210,230,.5)" : "rgba(19,35,58,.4)", 1.2, [4, 4]); D.T(ctx, "eau pure : pH 7", g.L + 6, g.Y(7) - 9, {s:12, w:700, c:D.MUT, a:"left", halo:X.halo(ctx)});
      var p0 = -lc.value, p1 = p0 + dv, FF = function(v){ return -Math.log10(solveH(1e6, Math.pow(10, -v))); }, FW = function(v){ return -Math.log10(solveH(Ka, Math.pow(10, -v))); };
      if (!st.cv || st.cv.k !== ac.value + W){ st.cv = {k:ac.value + W, a:X.pts(g, FF, 0, 10, 70), b:X.pts(g, FW, 0, 10, 70), d:X.pts(g, function(v){ return Math.min(8, 0.5 * (a.pKa + v)); }, 0, Math.min(10, 16 - a.pKa), 2)}; }
      X.clipFn(ctx, g, function(){ D.line(ctx, st.cv.d, D.ORANGE, 1.6, [2, 4]); D.line(ctx, st.cv.a, D.rgba(CS, 0.38), 2); D.line(ctx, st.cv.b, D.rgba(CWk, 0.38), 2); if (p1 - p0 > 0.01){ D.line(ctx, X.pts(g, FF, p0, p1, 24), CS, 3.6); D.line(ctx, X.pts(g, FW, p0, p1, 24), CWk, 3.6); } });
      [[CS, "HCl", 0], [CWk, a.f, 0], [D.ORANGE, "½(pK_a − log c)", 1]].forEach(function(q, j){ var lx2 = g.X(mob ? 5.6 : 6.6), yy = g.Y(4.3) + j * 17; D.line(ctx, [[lx2, yy], [lx2 + 20, yy]], q[0], q[2] ? 1.8 : 3, q[2] ? [2, 4] : null); D.T(ctx, q[1], lx2 + 27, yy, {s:13, w:800, c:q[0], a:"left", halo:X.halo(ctx)}); });
      X.dot(ctx, g.X(p1), g.Y(f.ph), CS); X.dot(ctx, g.X(p1), g.Y(w.ph), CWk);
      /* ---- lectures ---- */
      var ap = 0.5 * (a.pKa - Math.log10(cc)), okA = w.al < 0.05 && cc > 1e-6 && w.ph < 6.5;
      ro.set(0, X.htm(X.sg(cc, 2)) + " mol/L"); ro.set(1, X.fx(w.ph, 2)); ro.set(2, X.htm(X.sci(w.h, 2)) + " mol/L"); ro.set(3, X.htm(pct(w.al))); ro.set(4, X.fx(f.ph, 2)); ro.set(5, X.fx(ap, 2));
      var ms = "Acide fort : pH = −log c tant que l’autoprotolyse de l’eau est négligeable. Acide faible : la formule ½(pK<sub>a</sub> − log c) donne " + X.fx(ap, 2) + ", " + (okA ? "elle est valable ici (α &lt; 5 %)" : "elle n’est plus valable ici (" + (w.al >= 0.05 ? "α ≥ 5 %" : "l’eau n’est plus négligeable") + ")") + " ; le pH exact vaut " + X.fx(w.ph, 2) + ".", w2 = [];
      if (cc < 1e-6) w2.push("c &lt; 10⁻⁶ mol/L : les ions H₃O⁺ de l’eau ne sont plus négligeables, le pH tend vers 7."); if (cc > 0.5) w2.push("Au-dessus de 0,5 mol/L environ, les activités s’écartent des concentrations : pH réel un peu différent.");
      nt.set(ms + (w2.length ? "<br>" + w2.join(" ") : ""), w2.length || !okA ? "warn" : "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); } else if (st.an != null){ st.an += dt / DA; if (st.an >= 1){ df.set(st.to); st.last = Math.abs(st.to - st.from - 1) < 0.01 ? [st.from, st.to] : null; st.an = null; S.fillRange(df.el); } } render(); }).play();
  }
});

})();
