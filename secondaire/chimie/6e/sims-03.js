/* Chapitre 3 · Alcènes, polymères et plastiques */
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
/* MOL3 : molécules en boules et bâtons, 3D faite à la main sur un canevas 2D (lot refonte-chim-k, 13/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.MOL3 = window.MOL3 || (function(){
  var M = {};
  M.COL = {C:"#3b4452", H:"#eef1f5", O:"#d63a2f", N:"#2f5fd0", Cl:"#2fa84f", F:"#7cc95a", Na:"#8a5cd6", S:"#d9b92b"};
  M.NCOL = {C:"#7d889a", H:"#e9edf3", O:"#ff6b5e", N:"#6f9bff", Cl:"#4fd07a", F:"#9be27c", Na:"#b69cff", S:"#f0d45a"};   /* teintes du mode studio */
  M.RAD = {C:0.38, H:0.24, O:0.40, N:0.38, Cl:0.56, F:0.36, Na:0.5, S:0.5};
  M.add = function(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
  M.sub = function(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  M.mul = function(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; };
  M.dot = function(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  M.cross = function(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  M.len = function(a){ return Math.sqrt(M.dot(a, a)); };
  M.nrm = function(a){ var l = M.len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  M.lerp = function(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
  /* rotation de la vue : a autour de l'axe vertical, b autour de l'axe horizontal ; perspective légère */
  M.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  M.proj = function(p, v, sc, cx, cy){ var r = M.rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.04); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; };
  function shade(h, f){ var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]; return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  M.shade = shade;
  /* atomes {el, p:[x,y,z], hl (couleur d'anneau), a (opacité), r (rayon imposé, Å)} ; liaisons {i, j, o (ordre), a} ; o : {sc, cx, cy, night, bond} */
  M.draw = function(ctx, atoms, bonds, v, o){
    var sc = o.sc, pr = atoms.map(function(at){ return M.proj(at.p, v, sc, o.cx, o.cy); }), items = [], night = !!o.night, BC = night ? "#8a97aa" : (o.bond || "#7d8796");
    bonds.forEach(function(b){
      var p = pr[b.i], q = pr[b.j]; if (!p || !q) return;
      items.push({z:Math.min(p.z, q.z) - 0.05, f:function(){
        var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l, w = Math.max(2, sc * 0.11), offs = b.o === 2 ? [-w * 0.85, w * 0.85] : b.o === 3 ? [-w * 1.4, 0, w * 1.4] : [0];
        ctx.save(); ctx.globalAlpha = (b.a == null ? 1 : b.a) * (o.alpha == null ? 1 : o.alpha); ctx.lineCap = "round";
        offs.forEach(function(of){
          var lw = b.o > 1 ? w * 0.62 : w;
          ctx.strokeStyle = night ? "#2a3446" : "rgba(40,48,60,.55)"; ctx.lineWidth = lw + 1.6; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
          ctx.strokeStyle = b.col || BC; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
        });
        ctx.restore(); }});
    });
    atoms.forEach(function(at, i){
      var p = pr[i]; at._r = Math.max(at.el === "H" ? 3.2 : 5, (at.r || M.RAD[at.el] || 0.4) * sc * 0.9 * p.s); p.r = at._r;
      items.push({z:p.z, f:function(){
        var r = at._r, col = (night ? M.NCOL : M.COL)[at.el] || at.col || "#888888";
        ctx.save(); ctx.globalAlpha = (at.a == null ? 1 : at.a) * (o.alpha == null ? 1 : o.alpha);
        var g = ctx.createRadialGradient(p.x - r * 0.38, p.y - r * 0.42, r * 0.06, p.x, p.y, r * 1.04);
        g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, -0.5));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = night ? "rgba(0,0,0,.35)" : "rgba(20,28,40,.28)"; ctx.lineWidth = 1; ctx.stroke();
        if (at.hl){ ctx.globalAlpha = 1; ctx.strokeStyle = at.hl; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p.x, p.y, r + 3.5, 0, 6.2832); ctx.stroke(); }
        if (at.lab){ ctx.globalAlpha = 1; ctx.fillStyle = at.el === "H" ? "#1c2533" : "#ffffff"; ctx.font = "800 " + Math.round(Math.max(11, Math.min(15, r * 0.8))) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(at.lab, p.x, p.y + 0.5); }
        ctx.restore(); }});
    });
    items.sort(function(a, b){ return a.z - b.z; }).forEach(function(it){ it.f(); });
    return pr;
  };
  /* rayon englobant (Å) autour de l'origine */
  M.extent = function(atoms){ var r = 0; atoms.forEach(function(at){ r = Math.max(r, M.len(at.p) + (M.RAD[at.el] || 0.4)); }); return r; };
  M.center = function(atoms){ var c = [0, 0, 0], n = 0; atoms.forEach(function(at){ if (at.el !== "H"){ c = M.add(c, at.p); n++; } }); c = M.mul(c, 1 / Math.max(1, n)); atoms.forEach(function(at){ at.p = M.sub(at.p, c); }); return atoms; };
  /* directions tétraédriques : deux liaisons e1, e2 déjà posées → deux directions libres (au-dessus / au-dessous du plan) */
  M.tet2 = function(e1, e2){ var b = M.nrm(M.mul(M.add(e1, e2), -1)), n = M.nrm(M.cross(e1, e2)), h = 54.75 * Math.PI / 180; return [M.add(M.mul(b, Math.cos(h)), M.mul(n, Math.sin(h))), M.add(M.mul(b, Math.cos(h)), M.mul(n, -Math.sin(h)))]; };
  return M;
})();















(function(){
function sub(s){ return String(s).replace(/(\d+)/g, "<sub>$1</sub>"); }
function brute(C, H, extra){ return "C" + (C > 1 ? "<sub>" + C + "</sub>" : "") + "H<sub>" + H + "</sub>" + (extra || ""); }
var ALK = {
  ethene: {nom: "éthène", n: 2, db: [0, 1], X: 1},
  propene: {nom: "propène", n: 3, db: [0, 1], X: 1},
  butene: {nom: "but-2-ène", n: 4, db: [1, 2], X: 1}
};
var NOMS = {
  ethene: {H2: "éthane", Br2: "1,2-dibromoéthane", HBr: "bromoéthane", H2O: "éthanol"},
  propene: {H2: "propane", Br2: "1,2-dibromopropane", HBr: "2-bromopropane (majoritaire)", H2O: "propan-2-ol (majoritaire)"},
  butene: {H2: "butane", Br2: "2,3-dibromobutane", HBr: "2-bromobutane", H2O: "butan-2-ol"}
};
var REA = {H2: {M: 2, nom: "hydrogénation", cond: "catalyseur Pt ou Ni", obs: "aucune couleur ne change"}, Br2: {M: 160, nom: "addition de dibrome", cond: "à température ambiante", obs: "l'eau de brome orange se décolore"},
  HBr: {M: 81, nom: "hydrobromation", cond: "HBr gazeux", obs: "—"}, H2O: {M: 18, nom: "hydratation", cond: "catalyseur acide (H⁺), chauffage", obs: "—"}};
SFA.sim({
  id: "c6-c03-addition", ch: "c03", tag: "Classique",
  titre: "Addition sur une double liaison C=C",
  resume: "Choisis un alcène et un réactif : regarde la liaison π s'ouvrir et les deux atomes se fixer sur la chaîne.",
  but: "Choisis l'alcène et le réactif, puis fais glisser l'avancement (ou presse « Animer ») : la 2e liaison de C=C s'efface et les atomes du réactif viennent se fixer sur les deux carbones.",
  aRetenir: "Dans une addition, la liaison π de C=C s'ouvre et deux nouveaux atomes ou groupes se fixent sur les deux carbones : le produit est saturé. Les masses s'ajoutent : M(produit) = M(alcène) + M(réactif). H₂ → alcane ; Br₂ → dérivé dibromé ; HBr → dérivé monobromé ; H₂O → alcool.",
  piege: "Avec le propène, HBr ou H₂O peuvent se fixer de deux façons : on obtient surtout le produit où X se fixe sur le carbone le plus substitué (règle de Markovnikov). Le test de décoloration de l'eau de brome ne marche que pour la double liaison, pas pour un alcane.",
  build: function(k, S){
    var c = k.canvas(420), P = S.draw.palette, H = window.C6;
    var al = k.seg("Alcène", [["ethene", "Éthène"], ["propene", "Propène"], ["butene", "But-2-ène"]], "ethene");
    var re = k.seg("Réactif", [["H2", "H₂"], ["Br2", "Br₂"], ["HBr", "HBr"], ["H2O", "H₂O"]], "Br2");
    var av = k.slider("Avancement", 0, 100, 1, 0, "%");
    var go = false, tt = 0;
    var lp = k.loop(function(dt, t){ tt = t; if (go){ var v = av.value + dt * 30; if (v >= 100){ v = 100; go = false; } av.set(v); } k.redraw(); if (!go && t > 0.3) lp.pause(); });
    k.button("▶ Animer", function(){ av.set(0); go = true; lp.play(); }, true);
    var ro = k.readouts(["Type de réaction", "Produit", "Formule brute", "Bilan de masse"]);
    var nt = k.note("", "ok");
    var CND = {
      ethene: {i: "CH₂=CH₂", H2: "CH₃–CH₃", Br2: "CH₂Br–CH₂Br", HBr: "CH₃–CH₂Br", H2O: "CH₃–CH₂OH"},
      propene: {i: "CH₃–CH=CH₂", H2: "CH₃–CH₂–CH₃", Br2: "CH₃–CHBr–CH₂Br", HBr: "CH₃–CHBr–CH₃", H2O: "CH₃–CH(OH)–CH₃"},
      butene: {i: "CH₃–CH=CH–CH₃", H2: "CH₃–CH₂–CH₂–CH₃", Br2: "CH₃–CHBr–CHBr–CH₃", HBr: "CH₃–CHBr–CH₂–CH₃", H2O: "CH₃–CH(OH)–CH₂–CH₃"}
    };
    var RLAB = {H2: "H₂", Br2: "Br₂", HBr: "HBr", H2O: "H₂O"};
    function ease(u){ return u * u * (3 - 2 * u); }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var A = ALK[al.value], r = re.value, t = av.value / 100, n = A.n, ctx = c.ctx, i;
      var dx = Math.min(104, (c.W - 90) / Math.max(1, n - 1)), a = 30, x0 = c.W / 2 - dx * (n - 1) / 2, yc = 225;
      var X = function(j){ return x0 + j * dx; }, Y = function(j){ return yc + (j % 2 === 0 ? a : -a); };
      var out = function(j){ return j % 2 === 0 ? 1 : -1; };
      var i0 = A.db[0], i1 = A.db[1];
      /* halo de la liaison π */
      var mx = (X(i0) + X(i1)) / 2, my = (Y(i0) + Y(i1)) / 2;
      if (t < 1) S.draw.glow(c, mx, my, 46, P.red, 0.45 * (1 - t));
      for (i = 0; i < n - 1; i++) S.draw.line(c, X(i), Y(i), X(i + 1), Y(i + 1), "#2c3a4e", 3.2);
      var dxx = X(i1) - X(i0), dyy = Y(i1) - Y(i0), l = Math.sqrt(dxx * dxx + dyy * dyy), nx = -dyy / l * 7, ny = dxx / l * 7, sgn = out(i0);
      ctx.save(); ctx.globalAlpha = 1 - t; S.draw.line(c, X(i0) + nx * sgn, Y(i0) + ny * sgn, X(i1) + nx * sgn, Y(i1) + ny * sgn, P.red, 3.2); ctx.restore();
      if (t < 0.7) S.draw.label(c, "liaison π", mx + nx * sgn * 2.3, my + ny * sgn * 2.3, {color: P.red, size: 11}), 0;
      for (i = 0; i < n; i++) S.draw.dot(c, X(i), Y(i), 3.6, "#6b7686");
      /* atomes du réactif : départ en haut à droite, arrivée sur les carbones */
      var G, col;
      if (r === "H2"){ G = ["H", "H"]; col = [P.green, P.green]; }
      if (r === "Br2"){ G = ["Br", "Br"]; col = [P.red, P.red]; }
      if (r === "HBr"){ G = ["H", "Br"]; col = [P.green, P.red]; }
      if (r === "H2O"){ G = ["H", "OH"]; col = [P.green, P.teal]; }
      var jX = (r === "HBr" || r === "H2O") ? A.X : i1, jH = (jX === i0) ? i1 : i0, tgt = [], jj;
      if (r === "H2" || r === "Br2"){ tgt = [[i0, 0], [i1, 1]]; } else { tgt = [[jH, 0], [jX, 1]]; }
      tgt.sort(function(p, q){ return X(p[0]) - X(q[0]); });
      var rx = c.W - 70, ry = 74, e = ease(Math.max(0, Math.min(1, t)));
      S.draw.label(c, "réactif " + RLAB[r], rx, 38, {color: P.ink});
      var sx = [rx - 22, rx + 22];
      if (t < 0.9) S.draw.line(c, sx[0], ry, sx[1], ry, "rgba(107,118,134," + (1 - t).toFixed(2) + ")", 3);
      tgt.forEach(function(p, q){
        var j = p[0], gi = p[1], ex = X(j), ey = Y(j) + out(j) * 52, px = sx[q] + (ex - sx[q]) * e, py = ry + (ey - ry) * e;
        if (e > 0.02){ ctx.save(); ctx.globalAlpha = Math.min(1, e * 1.5); S.draw.line(c, X(j), Y(j), ex, Y(j) + out(j) * 34, "#2c3a4e", 2.6); ctx.restore(); }
        S.draw.dot(c, px, py, 17, "rgba(255,255,255,.95)"); S.draw.text(c, G[gi], px, py, {size: G[gi].length > 1 ? 13 : 15, color: col[gi], weight: 800});
      });
      S.draw.text(c, t < 0.5 ? "double liaison C=C (insaturé)" : "liaison simple C–C : produit saturé", c.W / 2, 22, {size: 14, color: t < 0.5 ? P.red : P.green, weight: 800});
      /* équation semi-développée */
      var eq = CND[al.value].i + "  +  " + RLAB[r] + "  →  " + CND[al.value][r];
      S.draw.panel(c, 10, c.H - 66, c.W - 20, 52, {shadow: false});
      H.wrap(c, eq, c.W / 2, c.H - 40, c.W - 40, {size: 15, math: true, color: P.ink});
      if ((r === "HBr" || r === "H2O") && al.value !== "ethene") S.draw.label(c, "majoritaire (Markovnikov) : X sur le C le plus substitué", c.W / 2, c.H - 82, {color: P.amber, size: 11});
      var H0 = 2 * n, Mal = 12 * n + H0, Mp = Mal + REA[r].M, Hp = r === "H2" ? H0 + 2 : r === "Br2" ? H0 : r === "HBr" ? H0 + 1 : H0 + 2;
      var extra = r === "H2" ? "" : r === "Br2" ? "Br<sub>2</sub>" : r === "HBr" ? "Br" : "O";
      ro.set(0, REA[r].nom); ro.set(1, NOMS[al.value][r]); ro.set(2, brute(n, Hp, extra));
      ro.set(3, S.fmt(Mal, 1) + " + " + S.fmt(REA[r].M, 1) + " = " + S.fmt(Mp, 1) + " g/mol");
      nt.set(r === "Br2" ? "Observation : l'eau de brome orange se décolore (" + REA[r].cond + ")." : "Conditions : " + REA[r].cond + ".", "ok");
    });
  }
});

var MON = [
  {id: "pe", mon: "éthène", pol: "polyéthylène (PE)", M0: 28, unit: "–CH₂–CH₂–", usage: "sacs, films, bouteilles de lait"},
  {id: "pp", mon: "propène", pol: "polypropylène (PP)", M0: 42, unit: "–CH₂–CH(CH₃)–", usage: "bouchons, pots de yaourt, cordes"},
  {id: "pvc", mon: "chloroéthène", pol: "poly(chlorure de vinyle) (PVC)", M0: 62.5, unit: "–CH₂–CHCl–", usage: "tuyaux, cadres de fenêtre"},
  {id: "ps", mon: "styrène", pol: "polystyrène (PS)", M0: 104, unit: "–CH₂–CH(C₆H₅)–", usage: "boîtiers de CD, barquettes"},
  {id: "ptfe", mon: "tétrafluoroéthène", pol: "polytétrafluoroéthylène (PTFE)", M0: 100, unit: "–CF₂–CF₂–", usage: "revêtement antiadhésif"}
];
/* ---------- polyaddition : la chaîne qui pousse, en 3D (refonte lot K, 13/12/2026) ---------- */
/* substituants des deux carbones du monomère : a = carbone CH₂ (ou CF₂), b = carbone qui porte X */
var MONG = [
  {a:["H", "H"], b:["H", "H"], eq:["CH_2=CH_2", "CH_2–CH_2"], X:"H"},
  {a:["H", "H"], b:["CH3", "H"], eq:["CH_2=CH–CH_3", "CH_2–CH(CH_3)"], X:"CH_3"},
  {a:["H", "H"], b:["Cl", "H"], eq:["CH_2=CHCl", "CH_2–CHCl"], X:"Cl"},
  {a:["H", "H"], b:["Ph", "H"], eq:["CH_2=CH–C_{6}H_{5}", "CH_2–CH(C_{6}H_{5})"], X:"C_{6}H_{5}"},
  {a:["F", "F"], b:["F", "F"], eq:["CF_2=CF_2", "CF_2–CF_2"], X:"F"}
];
SFA.sim({
  id: "c6-c03-polyaddition", ch: "c03", tag: "Classique",
  titre: "Une chaîne de polymère : n monomères, quelle masse molaire ?",
  resume: "Des monomères en 3D s'additionnent un par un au bout de la chaîne : leur double liaison C=C s'ouvre. La masse molaire du polymère vaut n × M(motif).",
  but: "Regarde les monomères arriver et s'accrocher au bout de la chaîne : la double liaison C=C devient simple. Fais tourner la chaîne à la souris, change de monomère et règle n (curseur ou repère de la règle, en échelle logarithmique). Le motif qui se répète est encadré.",
  aRetenir: "Polyaddition : n molécules de monomère à double liaison C=C s'additionnent sans rien perdre : n CH₂=CHX → –[CH₂–CHX]–ₙ. Le motif (entre crochets) a la même formule brute que le monomère, donc M(polymère) = n × M(motif) (les extrémités sont négligeables). Un vrai polymère contient des chaînes de longueurs différentes : n et M sont des valeurs moyennes.",
  piege: "Le polymère n'a plus de double liaison C=C : elle s'est ouverte pour accrocher le monomère suivant. Et n est très grand (des centaines à des dizaines de milliers) : on écrit seulement le motif entre crochets, pas une formule brute complète. Masses molaires calculées avec M(C) = 12,0 ; M(H) = 1,0 ; M(Cl) = 35,5 ; M(F) = 19,0 g/mol.",
  build: function(k, S){
    var D = LABC, M3 = MOL3, c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 300 + 10 + 132 + 10 : 10 + 64 + 10 + 350 + 10 + 120 + 10; });
    function stop(){ demo.stop(); }
    var mo = k.select("Monomère", MON.map(function(m, i){ return [i, m.mon + " → " + m.pol.split(" (")[0]]; }), 0, function(){ stop(); st.grow = 3; st.key = ""; st.cxm = null; });
    var pn = k.slider("Nombre de motifs n (échelle logarithmique)", 1, 4.5, 0.05, 2, "", stop);
    var pnOut = pn.el.parentNode.querySelector("output");
    var demo = D.demo(k, function(){ st.dt = 0; st.grow = 3; });
    var ro = k.readouts(["n", "M du polymère", "Longueur étirée", "Usages"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, grow:3, v:{a:-0.4, b:0.6}, a0:-0.4, ph:0, drag:null, rdrag:false, idle:9, hint:true, key:"", geo:null}, G = {};
    var NM = 7, L0 = 3, PER = 2.2;   /* motifs montrés, durée d'une addition (s) */
    /* ---- géométrie ---- */
    var dx = 1.258, dy = 0.888, Z = [0, 0, 1];
    function tet3(u){   /* trois directions à 109,5° de la liaison u (vers le parent) */
      var e1 = M3.nrm(M3.cross(u, Math.abs(u[2]) < 0.9 ? Z : [1, 0, 0])), e2 = M3.cross(u, e1), out = [];
      [0, 2.094, 4.189].forEach(function(p){ out.push(M3.add(M3.mul(u, -1 / 3), M3.mul(M3.add(M3.mul(e1, Math.cos(p)), M3.mul(e2, Math.sin(p))), Math.sqrt(8) / 3))); });
      return out;
    }
    /* substituant g sur le carbone à pc, direction d ; ref : direction du plan (cycle) ; renvoie {atoms, bonds} relatifs (indices locaux, 0 = rattaché au carbone) */
    function group(g, pc, d, ref){
      var A = [], B = [];
      function at(el, p){ A.push({el:el, p:p}); return A.length - 1; }
      if (g === "H" || g === "F" || g === "Cl"){ at(g, M3.add(pc, M3.mul(d, g === "H" ? 1.09 : g === "F" ? 1.35 : 1.77))); return {A:A, B:B}; }
      if (g === "CH3"){ var cp = M3.add(pc, M3.mul(d, 1.54)); at("C", cp); tet3(M3.mul(d, -1)).forEach(function(h){ var j = at("H", M3.add(cp, M3.mul(h, 1.09))); B.push([0, j, 1]); }); return {A:A, B:B}; }
      /* phényle : cycle plan contenant d */
      var w = M3.nrm(M3.sub(ref, M3.mul(d, M3.dot(ref, d)))), ip = M3.add(pc, M3.mul(d, 1.50)), ctr = M3.add(ip, M3.mul(d, 1.39)), ids = [];
      for (var q = 0; q < 6; q++){ var th = q * Math.PI / 3, rd = M3.add(M3.mul(d, -Math.cos(th)), M3.mul(w, Math.sin(th))); ids.push(at("C", M3.add(ctr, M3.mul(rd, 1.39)))); if (q) { var hh = at("H", M3.add(ctr, M3.mul(rd, 2.47))); B.push([ids[q], hh, 1]); } }
      for (q = 0; q < 6; q++) B.push([ids[q], ids[(q + 1) % 6], q % 2 ? 1 : 2]);
      return {A:A, B:B};
    }
    function addG(list, bl, parent, g, pc, d, ref){ var r = group(g, pc, d, ref), off = list.length; r.A.forEach(function(a){ list.push(a); }); bl.push({i:parent, j:off, o:1}); r.B.forEach(function(b){ bl.push({i:off + b[0], j:off + b[1], o:b[2]}); }); }
    /* motif j dans la chaîne : atomes absolus, liaisons internes ; carbones a (2j) et b (2j + 1) */
    function chainPos(i){ return [i * dx, i % 2 ? dy / 2 : -dy / 2, 0]; }
    function motif(mg, j){
      var A = [], B = [], ia, ib, tt;
      ia = 0; A.push({el:"C", p:chainPos(2 * j)}); ib = 1; A.push({el:"C", p:chainPos(2 * j + 1)}); B.push({i:ia, j:ib, o:1});
      [[ia, 2 * j, mg.a], [ib, 2 * j + 1, mg.b]].forEach(function(q){ var pc = chainPos(q[1]), e1 = M3.nrm(M3.sub(chainPos(q[1] - 1), pc)), e2 = M3.nrm(M3.sub(chainPos(q[1] + 1), pc));
        tt = M3.tet2(e1, e2); if ((tt[0][2] < tt[1][2]) !== (j % 2 === 1 && q[2][0] !== "H" && q[2][0] !== "F")) tt = [tt[1], tt[0]];
        q[2].forEach(function(g, s){ addG(A, B, q[0], g, pc, tt[s], [0.3, 1, 0]); }); });
      return {A:A, B:B};
    }
    /* même motif sous forme de monomère libre (plan, C=C), centré sur l'origine, axe C=C selon u */
    function monomer(mg, j){
      var t = motif(mg, j), ca = t.A[0].p, cb = t.A[1].p, mid = M3.mul(M3.add(ca, cb), 0.5), u = M3.nrm(M3.sub(cb, ca)), A = [], B = [];
      A.push({el:"C", p:M3.mul(u, -0.67)}); A.push({el:"C", p:M3.mul(u, 0.67)}); B.push({i:0, j:1, o:2});
      [[0, -1, mg.a], [1, 1, mg.b]].forEach(function(q){ var pc = A[q[0]].p;
        q[2].forEach(function(g, s){ var d = M3.nrm(M3.add(M3.mul(u, q[1] * 0.5), M3.mul(Z, (s ? -1 : 1) * 0.866))); addG(A, B, q[0], g, pc, d, u); }); });
      return {A:A, B:B, mid:mid};
    }
    function geo(mi){
      var mg = MONG[mi], mots = [], mons = [];
      for (var j = 0; j <= NM; j++){ mots.push(motif(mg, j)); mons.push(monomer(mg, j)); }
      return {mots:mots, mons:mons};
    }
    c.pointer(function(type, pt){
      var onR = G.ry && Math.abs(pt.y - G.ry) < 20 && pt.x > G.rx0 - 14 && pt.x < G.rx0 + G.rw + 14;
      if (type === "move"){ c.cv.style.cursor = onR ? "ew-resize" : pt.y > G.my && pt.y < G.my + G.mh ? "grab" : "default"; return; }
      if (type === "down"){ if (onR){ st.rdrag = true; stop(); } else if (pt.y > G.my && pt.y < G.my + G.mh){ st.drag = {x:pt.x, y:pt.y}; st.hint = false; c.cv.style.cursor = "grabbing"; } }
      if ((type === "down" || type === "drag") && st.rdrag){ pn.set(Math.round(D.clamp(1 + (pt.x - G.rx0) / G.rw * 3.5, 1, 4.5) * 20) / 20); render(); }
      if (type === "drag" && st.drag){ st.v.a += (pt.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (pt.y - st.drag.y) * 0.012, -1.4, 1.4); st.drag = {x:pt.x, y:pt.y}; st.idle = 0; render(); }
      if (type === "up"){ st.drag = null; st.rdrag = false; c.cv.style.cursor = "default"; }
    });
    function f1(v){ return v.toFixed(1).replace(".", ","); }
    function fmtInt(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, j;
      var mi = +mo.value, m = MON[mi], mg = MONG[mi], n = Math.round(Math.pow(10, pn.value)), Mp = n * m.M0;
      if (st.key !== String(mi)){ st.key = String(mi); st.geo = geo(mi); }
      var gq = st.geo;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "M = " + fmtInt(Mp) + " g/mol", small = "n × M(motif) = " + fmtInt(n) + " × " + f1(m.M0) + " g/mol";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = m.pol.split(" (")[0];
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W && D.tw(ctx, small, 13, 600) + D.tw(ctx, rt, 13, 800) + 60 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.GREEN});
      /* ---- scène 3D ---- */
      var my = 10 + ch + 10, mh = mob ? 300 : 350; G.my = my; G.mh = mh;
      D.card(ctx, 10, my, W - 20, mh, {fill:"rgba(255,255,255,.92)"});
      /* la fin d'une longue chaîne : L motifs posés (de L0 à NM), le suivant arrive (u de 0 à 1) ; à NM on recule de 4 motifs sans que l'image change */
      var g = st.grow, L = Math.floor(g), u = g - L;
      var atoms = [], bonds = [], bases = [];
      function push(set, alpha, tag){ var base = atoms.length; set.A.forEach(function(a){ atoms.push({el:a.el, p:a.p, a:alpha, mt:tag}); }); set.B.forEach(function(b){ bonds.push({i:base + b.i, j:base + b.j, o:b.o, a:alpha}); }); return base; }
      for (j = 0; j < L; j++){ bases.push(push(gq.mots[j], 1, j)); if (j) bonds.push({i:bases[j - 1] + 1, j:bases[j], o:1}); }
      var mon = gq.mons[L], tgt = gq.mots[L], T = mon.mid, ua = D.clamp(u / 0.62, 0, 1), ub = D.ease(D.clamp((u - 0.62) / 0.3, 0, 1));
      var ang = (1 - D.ease(ua)) * 2.2, off = M3.mul([2.8, 1.5, 0.6], Math.pow(1 - D.ease(ua), 1.15)), base = atoms.length;
      mon.A.forEach(function(a, ai){ var r = M3.rot(a.p, ang, ang * 0.5), p0 = M3.add(M3.add(T, r), off), p1 = tgt.A[ai].p; atoms.push({el:a.el, p:ub > 0 ? M3.lerp(M3.add(T, a.p), p1, ub) : p0, a:1, mt:L}); });
      var opened = ub > 0.5, ccol = dk ? "#ff7a7a" : "#c8372d";
      mon.B.forEach(function(b){ var cc = b.i === 0 && b.j === 1; bonds.push({i:base + b.i, j:base + b.j, o:cc && !opened ? 2 : b.o === 2 && opened ? 1 : b.o, col:cc ? (opened ? (ub < 0.97 ? ccol : null) : ccol) : null}); });
      if (ub > 0.15) bonds.push({i:bases[L - 1] + 1, j:base, o:1, a:Math.min(1, (ub - 0.15) / 0.4), col:ub < 0.97 ? ccol : null});
      /* cadrage : la fin de la chaîne vers les deux tiers de la largeur */
      var tx = (2 * L - 0.9) * dx + dx * ub;
      st.cxm = st.cxm == null ? tx : st.cxm + (tx - st.cxm) * 0.12;
      var ctrv = [st.cxm, mi === 3 ? 0.6 : 0.1, 0], A2 = atoms.map(function(a){ return {el:a.el, p:M3.sub(a.p, ctrv), a:a.a, mt:a.mt}; });
      var sc = 1.15 * Math.min((W - 40) / (3.4 * 2 * dx), (mh - 60) / (mi === 3 ? 8.6 : 4.6)), pr;
      ctx.save(); ctx.beginPath(); ctx.rect(10, my, W - 20, mh); ctx.clip();
      D.raw(ctx, function(){ pr = M3.draw(ctx, A2, bonds, st.v, {sc:sc, cx:W / 2, cy:my + mh / 2 + 6, night:dk}); });
      /* la chaîne continue à gauche : fondu vers le fond et « … » */
      D.raw(ctx, function(){ var fc = dk ? [22, 36, 58] : [251, 252, 253]; ctx.fillStyle = D.lin(ctx, 10, 0, 56, 0, [[0, "rgba(" + fc + ",1)"], [0.35, "rgba(" + fc + ",.9)"], [1, "rgba(" + fc + ",0)"]]); ctx.fillRect(10, my, 46, mh); });
      D.T(ctx, "…", 24, my + mh / 2 + 6, {s:26, w:800, c:D.MUT});
      /* motif encadré : le dernier motif ajouté */
      var hlM = L - 1, bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      A2.forEach(function(a, ai){ if (a.mt === hlM){ var q = pr[ai]; bx0 = Math.min(bx0, q.x - q.r); bx1 = Math.max(bx1, q.x + q.r); by0 = Math.min(by0, q.y - q.r); by1 = Math.max(by1, q.y + q.r); } });
      D.rr(ctx, bx0 - 5, by0 - 5, bx1 - bx0 + 10, by1 - by0 + 10, 8); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
      var LS = mob ? 11 : 12.5;
      D.tag(ctx, u < 0.35 ? "+ 1 motif" : "motif", (bx0 + bx1) / 2, Math.min(my + mh - 40, by1 + 18), {s:LS, c:D.GREEN});
      ctx.restore();
      /* étiquettes du monomère qui arrive et de la double liaison */
      if (ub <= 0.04 && ua > 0.15){
        var mxx = 0; for (i = base; i < base + mon.A.length; i++) mxx += pr[i].x; mxx /= mon.A.length;
        var tl = (mob ? "" : "monomère : ") + m.mon, tw2 = D.tagW(ctx, tl, {s:LS});
        D.tag(ctx, tl, D.clamp(mxx, 18 + tw2 / 2, W - 18 - tw2 / 2), my + 22, {s:LS, c:D.INK});
      }
      if (ub > 0.05 && ub < 0.97) D.tag(ctx, "la double liaison C=C s'ouvre", W / 2, my + 22, {s:LS, c:D.RED});
      D.T(ctx, "fin d'une chaîne de " + fmtInt(n) + " motifs", 24, my + mh - 16, {s:LS, w:700, c:D.MUT, a:"left"});
      if (st.hint && !mob) D.T(ctx, "↻ fais tourner la chaîne", W - 24, my + mh - 16, {s:LS, w:700, c:D.MUT, a:"right"});
      else if (st.hint) D.T(ctx, "↻ fais-la tourner", W - 24, my + mh - 16, {s:LS, w:700, c:D.MUT, a:"right"});
      /* ---- équation et règle logarithmique ---- */
      var by = my + mh + 10, bh = mob ? 132 : 120;
      D.card(ctx, 10, by, W - 20, bh);
      var e1 = "n " + mg.eq[0], e2 = "–[" + mg.eq[1] + "]–_n", fs = 15;
      while (fs > 11 && D.tw(ctx, e1 + "  →  " + e2, fs, 800) > W - 60) fs -= 0.5;
      var ew = D.tw(ctx, e1 + "  →  " + e2, fs, 800), ex = W / 2 - ew / 2;
      var w1 = D.T(ctx, e1, ex, by + 24, {s:fs, w:800, a:"left", c:D.INK}); D.T(ctx, "  →  ", ex + w1, by + 24, {s:fs, w:800, a:"left", c:D.MUT});
      D.T(ctx, e2, ex + w1 + D.tw(ctx, "  →  ", fs, 800), by + 24, {s:fs, w:800, a:"left", c:D.GREEN});
      var rx0 = 40, rw = W - 80, ry = by + (mob ? 70 : 64); G.rx0 = rx0; G.rw = rw; G.ry = ry;
      D.T(ctx, "n", rx0 - 18, ry, {s:13, w:800, c:D.MUT});
      D.raw(ctx, function(){ D.rr(ctx, rx0, ry - 4, rw, 8, 4); ctx.fillStyle = dk ? "#22324c" : "#dfe5ee"; ctx.fill(); D.rr(ctx, rx0, ry - 4, rw * (pn.value - 1) / 3.5, 8, 4); ctx.fillStyle = dk ? "#3ecf9a" : D.GREEN; ctx.fill(); });
      [[1, "10"], [2, "100"], [3, "1 000"], [4, "10 000"]].forEach(function(tk){ var tx = rx0 + rw * (tk[0] - 1) / 3.5; D.line(ctx, [[tx, ry + 7], [tx, ry + 12]], D.MUT, 1.4); D.T(ctx, tk[1], tx, ry + 23, {s:11, w:700, c:D.MUT}); });
      var hx = rx0 + rw * (pn.value - 1) / 3.5; D.grip(ctx, hx, ry, D.GREEN, 8);
      if (dk) D.raw(ctx, function(){ D.T(ctx, "n = " + fmtInt(n) + (mob ? "" : " motifs"), D.clamp(hx, rx0 + 40, rx0 + rw - 40), ry - 17, {s:12, w:800, c:"#3ecf9a"}); });
      else D.T(ctx, "n = " + fmtInt(n) + (mob ? "" : " motifs"), D.clamp(hx, rx0 + 40, rx0 + rw - 40), ry - 17, {s:12, w:800, c:D.GREEN, halo:"#ffffff"});
      if (pnOut) pnOut.innerHTML = "n = " + fmtInt(n);
      D.T(ctx, "glisse le repère : échelle logarithmique", W / 2, by + bh - 13, {s:11, w:600, c:D.MUT});
      var Lnm = n * 0.25;
      ro.set(0, fmtInt(n)); ro.set(1, fmtInt(Mp) + " g/mol"); ro.set(2, "≈ " + (Lnm >= 1000 ? S.fmt(Lnm / 1000, 1) + " µm" : S.fmt(Lnm, 0) + " nm")); ro.set(3, m.usage);
      nt.set("Chaque monomère " + m.mon + " (M = " + f1(m.M0) + " g/mol) devient un motif de la chaîne sans perdre d'atome : M(polymère) = " + fmtInt(n) + " × " + f1(m.M0) + " = " + fmtInt(Mp) + " g/mol. Longueur de la chaîne étirée : environ 0,25 nm par motif.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.idle += dt;
      st.grow += dt / PER; if (st.grow >= NM){ st.grow -= 4; if (st.cxm != null) st.cxm -= 8 * dx; st.cyc = (st.cyc || 0) + 1; if (demo.on && st.cyc % 2 === 0){ var nx = (+mo.value + 1) % MON.length; mo.set(nx); st.key = ""; st.cxm = null; } }
      if (!st.drag && st.idle > 2.5){ st.ph += dt * 0.45; var ta = st.a0 + 0.3 * Math.sin(st.ph); st.v.a += (ta - st.v.a) * Math.min(1, dt * 1.5); st.v.b += (0.6 - st.v.b) * Math.min(1, dt * 0.8); }
      render();
    });
    lp.play();
  }
});

var COND = [
  {id: "pet", nom: "PET (polyester)", A: "acide téréphtalique", MA: 166, B: "éthane-1,2-diol", MB: 62, rep: 192, cA: "#2c5f9a", cB: "#d98a1c", usage: "bouteilles en plastique, fibres textiles", lien: "ester"},
  {id: "nylon", nom: "Nylon 6,6 (polyamide)", A: "acide hexanedioïque", MA: 146, B: "hexane-1,6-diamine", MB: 116, rep: 226, cA: "#7a3fa0", cB: "#2e8b57", usage: "textiles, cordes, pièces mécaniques", lien: "amide"}
];
SFA.sim({
  id: "c6-c03-polycondensation", ch: "c03", tag: "Original",
  titre: "Polycondensation : l'eau qui s'échappe à chaque liaison",
  resume: "Un diacide et un dialcool (ou une diamine) s'assemblent en chaîne en libérant de l'eau : compte-la.",
  but: "Choisis le polymère et le nombre n de paires de monomères (curseur ou bouton « + 1 paire »). Chaque liaison formée libère une goutte d'eau : compte-les et vérifie la conservation de la masse.",
  aRetenir: "Polycondensation : chaque liaison formée (ester ou amide) libère une molécule d'eau. n diacide + n diol → chaîne + (2n − 1) H₂O. Masse de la chaîne : n × M(motif) + 18 g/mol (les extrémités gardent un H et un OH), avec M(motif) = M(A) + M(B) − 2 × 18.",
  piege: "Contrairement à la polyaddition, la polycondensation perd de petites molécules : la masse du polymère est inférieure à la somme des masses des monomères. Et il faut deux fonctions par monomère ; un monomère à une seule fonction arrête la chaîne.",
  build: function(k, S){
    var c = k.canvas(430), P = S.draw.palette, H = window.C6, tt = 0;
    var ty = k.seg("Polymère", COND.map(function(x){ return [x.id, x.nom.split(" (")[0]]; }), "pet");
    var nn = k.slider("n (paires de monomères)", 1, 12, 1, 4, "");
    k.button("+ 1 paire", function(){ nn.set(nn.value >= 12 ? 1 : nn.value + 1); }, true);
    var ro = k.readouts(["Eau libérée", "Masse de la chaîne", "Masse des monomères", "Liaisons"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var T = COND.filter(function(x){ return x.id === ty.value; })[0], n = nn.value, i, ctx = c.ctx, m = 2 * n;
      var perRow = m > 12 ? Math.ceil(m / 2) : m, rows = Math.ceil(m / perRow), w = Math.min(46, (c.W - 40) / perRow), bh = 48, rowH = 120;
      S.draw.text(c, T.nom, c.W / 2, 20, {size: 14, color: P.ink, weight: 800});
      /* monomères source */
      S.draw.panel(c, 12, 34, c.W - 24, 40, {shadow: false});
      ctx.fillStyle = T.cA; S.draw.rrect(c, 24, 44, 22, 20, 5); ctx.fill(); S.draw.text(c, T.A + " (" + T.MA + " g/mol)", 54, 54, {size: 11, align: "left", color: P.ink, weight: 700});
      var bx0 = c.W / 2 + 6; ctx.fillStyle = T.cB; S.draw.rrect(c, bx0, 44, 22, 20, 5); ctx.fill(); S.draw.text(c, T.B + " (" + T.MB + ")", bx0 + 30, 54, {size: 11, align: "left", color: P.ink, weight: 700});
      var junc = 0;
      for (var r = 0; r < rows; r++){
        var cnt = Math.min(perRow, m - r * perRow), x0 = (c.W - cnt * w) / 2, y = 96 + r * rowH;
        for (i = 0; i < cnt; i++){
          var gi = r * perRow + i, isA = gi % 2 === 0, x = x0 + i * w;
          var gr = ctx.createLinearGradient(0, y, 0, y + bh); gr.addColorStop(0, isA ? T.cA : T.cB); gr.addColorStop(1, C6.shade(isA ? T.cA : T.cB, -0.25));
          ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; S.draw.rrect(c, x + 1, y, w - 3, bh, 6); ctx.fillStyle = gr; ctx.fill(); ctx.restore();
          S.draw.text(c, isA ? "A" : "B", x + w / 2, y + bh / 2, {size: Math.min(16, w * 0.4), color: "#fff", weight: 800});
          if (gi < m - 1){
            /* liaison + goutte d'eau qui tombe (en boucle, déphasée) */
            var jx = x + w - 1, ph = ((tt * 0.55 + gi * 0.23) % 1);
            S.draw.line(c, jx, y + bh, jx, y + bh + 14, T.id === "pet" ? P.green : P.red, 2.4);
            var wy = y + bh + 18 + ph * 34;
            ctx.save(); ctx.globalAlpha = Math.min(1, (1 - ph) * 1.6); H.ball(c, jx, wy, 6.5, "#3aa7c4", ""); S.draw.text(c, "H₂O", jx, wy + 14, {size: 8.5, color: P.teal, weight: 800}); ctx.restore();
            junc++;
          }
        }
        if (r === 0) S.draw.text(c, T.lien === "ester" ? "liaison ester –COO–" : "liaison amide –CONH–", c.W / 2, y - 8, {size: 10.5, color: T.id === "pet" ? P.green : P.red, weight: 800});
      }
      var yb = 96 + (rows - 1) * rowH + bh + 18 + 34 + 34;
      S.draw.text(c, "n = " + n + " paire" + (n > 1 ? "s" : "") + " · " + (2 * n - 1) + " liaisons · " + (2 * n - 1) + " H₂O libérées", c.W / 2, yb, {size: 13, color: P.teal, weight: 800});
      var nEau = 2 * n - 1, Mch = n * T.rep + 18, Mmon = n * (T.MA + T.MB);
      /* bilan des masses en barres */
      var bx = 24, bw = c.W - 48, by2 = yb + 26, sc = bw / Mmon;
      ctx.save(); S.draw.rrect(c, bx, by2, bw, 22, 11); ctx.clip(); ctx.fillStyle = "#3b6fd6"; ctx.fillRect(bx, by2, Mch * sc, 22); ctx.fillStyle = "#3aa7c4"; ctx.fillRect(bx + Mch * sc, by2, nEau * 18 * sc, 22); ctx.restore();
      S.draw.text(c, "chaîne " + S.fmt(Mch, 0), bx + 10, by2 + 11, {size: 11, color: "#fff", align: "left", weight: 800}); if (nEau * 18 * sc > 60) S.draw.text(c, "eau " + S.fmt(nEau * 18, 0), bx + bw - 8, by2 + 11, {size: 11, color: "#fff", align: "right", weight: 800});
      S.draw.text(c, "= " + S.fmt(Mmon, 0) + " g/mol de monomères mis en jeu", c.W / 2, by2 + 38, {size: 11, color: P.grey});
      ro.set(0, nEau + " H₂O par chaîne (" + S.fmt(nEau * 18, 0) + " g par mole de chaîne)"); ro.set(1, S.fmt(Mch, 0) + " g/mol"); ro.set(2, S.fmt(Mmon, 0) + " g/mol"); ro.set(3, nEau + " liaisons " + T.lien);
      nt.set("Bilan : " + S.fmt(Mmon, 0) + " = " + S.fmt(Mch, 0) + " + " + S.fmt(nEau * 18, 0) + " ✓  (usages : " + T.usage + ")", "ok");
    });
  }
});

/* ---------- tri des plastiques ---------- */
var PLA = [
  {code: 1, nom: "PET", rho: 1.38, usage: "bouteilles d'eau et de soda"},
  {code: 2, nom: "PEHD", rho: 0.95, usage: "flacons de lessive, bidons"},
  {code: 3, nom: "PVC", rho: 1.38, usage: "tuyaux, cadres de fenêtre"},
  {code: 4, nom: "PEBD", rho: 0.92, usage: "sacs, films souples"},
  {code: 5, nom: "PP", rho: 0.90, usage: "pots de yaourt, bouchons"},
  {code: 6, nom: "PS", rho: 1.05, usage: "pots, couverts jetables (compact)"}
];
SFA.sim({
  id: "c6-c03-tri", ch: "c03", tag: "Original",
  titre: "Trier les plastiques par flottaison",
  resume: "Règle la masse volumique du liquide et vois quels plastiques flottent ou coulent. Peux-tu séparer le PET du PVC ?",
  but: "Fais varier la masse volumique du liquide (curseur, boutons, ou en faisant glisser le repère sur la règle de droite). Un plastique flotte si sa masse volumique est inférieure à celle du liquide. Défi : sépare le PEHD du PS, puis tente de séparer le PET du PVC.",
  aRetenir: "Flottaison : ρ(plastique) < ρ(liquide) → ça flotte. Dans l'eau (1,00 g/cm³), PE et PP flottent ; PET, PVC et PS (compact) coulent. En ajustant la masse volumique du liquide (eau salée…), on sépare des plastiques de densités différentes.",
  piege: "Le PET et le PVC ont pratiquement la même masse volumique (≈ 1,38 g/cm³) : on ne peut pas les séparer par flottaison. Or un peu de PVC mélangé au PET abîme le recyclage : les centres de tri utilisent donc d'autres méthodes (détecteurs optiques). Valeurs typiques arrondies : elles varient avec les additifs et la forme.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, H = window.C6, tt = 0;
    var rl = k.slider("Masse volumique du liquide", 0.80, 1.50, 0.01, 1, "g/cm³");
    k.button("Eau (1,00)", function(){ rl.set(1.00); }); k.button("Eau très salée (1,20)", function(){ rl.set(1.20); }); k.button("Éthanol-eau (0,90)", function(){ rl.set(0.90); });
    var ro = k.readouts(["Flottent", "Coulent"]);
    var nt = k.note("", "ok");
    var COL = ["#2f7fd1", "#8aa0b8", "#3aa860", "#c8d4e2", "#e07a1f", "#8a5cd6"], pos = null, geo = {};
    var lp = k.loop(function(dt, t){ tt = t; if (pos){ for (var i = 0; i < pos.length; i++){ pos[i] += (geo.tg ? geo.tg[i] - pos[i] : 0) * Math.min(1, dt * 3.2); } } k.redraw(); }); lp.play();
    c.pointer(function(type, p){ if (type === "move" || type === "up" || !geo.rx0 || p.x < geo.rx0 - 24) return; rl.set(Math.round(Math.max(0.8, Math.min(1.5, 0.8 + (p.y - geo.ry0) / (geo.ry1 - geo.ry0) * 0.7)) * 100) / 100); });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var rho = rl.value, ctx = c.ctx, i, W = c.W;
      var bx = 16, by = 40, bw = W - 112, bh = 330, top = by + 34, floor = by + bh - 24;
      /* liquide */
      var tl = 0.18 + (rho - 0.8) / 0.7 * 0.5, liq = [Math.round(150 - 60 * tl), Math.round(205 - 50 * tl), Math.round(240 - 20 * tl)];
      H.glass(c, "beaker", bx, by, bw, bh, {level: 0.88, color: liq, alpha: 0.6, shine: true});
      S.draw.text(c, "liquide : " + S.fmt(rho, 2) + " g/cm³", bx + bw / 2, 22, {size: 14, color: P.acc, weight: 800});
      var fl = [], co = [], tg = [];
      for (i = 0; i < PLA.length; i++){ var p = PLA[i], up = p.rho < rho - 0.005, mid = Math.abs(p.rho - rho) <= 0.005; tg.push(mid ? (top + floor) / 2 : up ? top + 14 : floor); if (up) fl.push(p.nom); else co.push(p.nom); }
      geo.tg = tg; if (!pos) pos = tg.slice();
      for (i = 0; i < PLA.length; i++){
        var p2 = PLA[i], x = bx + (i + 0.5) * bw / PLA.length, bob = Math.abs(pos[i] - top - 14) < 4 ? Math.sin(tt * 2 + i * 1.7) * 3 : 0, y = pos[i] + bob, r = 22;
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(tt * 1.3 + i) * 0.1);
        var g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, "#ffffff"); g.addColorStop(0.3, COL[i]); g.addColorStop(1, C6.shade(COL[i], -0.3));
        ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; S.draw.rrect(c, -r, -r * 0.8, 2 * r, r * 1.6, 9); ctx.fillStyle = g; ctx.fill(); ctx.restore();
        S.draw.text(c, p2.nom, x, y, {size: 12, color: i === 3 ? P.ink : "#fff", weight: 800});
        S.draw.text(c, "n°" + p2.code + " · " + S.fmt(p2.rho, 2), x, by + bh + 18, {size: 10.5, color: P.grey, weight: 700});
      }
      /* règle de masse volumique (repère à glisser) */
      var rx0 = W - 56, ry0 = by + 8, ry1 = by + bh - 8; geo.rx0 = rx0; geo.ry0 = ry0; geo.ry1 = ry1;
      var Yr = function(v){ return ry0 + (v - 0.8) / 0.7 * (ry1 - ry0); };
      ctx.save(); S.draw.rrect(c, rx0 - 3, ry0, 6, ry1 - ry0, 3); ctx.fillStyle = "#dfe5ee"; ctx.fill(); ctx.restore();
      for (var v = 0.8; v <= 1.5001; v += 0.1){ S.draw.line(c, rx0 - 8, Yr(v), rx0 + 8, Yr(v), "#b8c2d0", 1.2); S.draw.text(c, S.fmt(v, 1), rx0 + 12, Yr(v), {size: 10, color: P.grey, align: "left"}); }
      PLA.forEach(function(q, j){ S.draw.dot(c, rx0 - 14 - (j % 2) * 0, Yr(q.rho) + (q.nom === "PVC" ? 6 : 0) * (q.nom === "PVC" ? 1 : 0) + (j === 2 ? 5 : 0), 3.6, COL[PLA.indexOf(q)]); });
      S.draw.dot(c, rx0, Yr(rho), 9, "#fff"); S.draw.dot(c, rx0, Yr(rho), 6, P.acc);
      S.draw.text(c, "ρ", rx0, by - 6, {size: 13, color: P.acc, italic: true, math: true});
      ro.set(0, fl.length ? fl.join(", ") : "aucun"); ro.set(1, co.length ? co.join(", ") : "aucun");
      var nn = Math.abs(rho - 1.38) <= 0.005;
      if (nn) nt.set("PET et PVC : même masse volumique, le liquide ne les sépare pas (flottaison impossible).", "warn");
      else if (rho > 0.95 && rho < 1.05) nt.set("PEHD (0,95) flotte et PS (1,05) coule : séparation réussie. Il reste PET/PVC identiques dans le fond.", "ok");
      else nt.set("Essaie une masse volumique qui place PEHD (0,95) et PS (1,05) de part et d'autre.", "ok");
    });
  }
});

/* ---------- test au dibrome ---------- */
var ECH = [
  {nom: "pentane", type: "alcane", db: 0, form: "C₅H₁₂"},
  {nom: "pent-1-ène", type: "alcène", db: 1, form: "C₅H₁₀"},
  {nom: "cyclohexane", type: "cycloalcane (saturé)", db: 0, form: "C₆H₁₂"},
  {nom: "cyclohexène", type: "alcène cyclique", db: 1, form: "C₆H₁₀"},
  {nom: "hexa-1,5-diène", type: "alcène (2 C=C)", db: 2, form: "C₆H₁₀"}
];
SFA.sim({
  id: "c6-c03-dibrome", ch: "c03", tag: "Original",
  titre: "Le test au dibrome : l'alcène décolore, l'alcane non",
  resume: "Ajoute le dibrome goutte à goutte à un échantillon : la couleur orange persiste-t-elle ? Compte les C=C.",
  but: "Choisis l'échantillon et sa quantité, puis laisse tomber des gouttes d'eau de brome (0,010 mmol de Br₂ par goutte) avec les boutons ou en cliquant sur la pipette. Repère la goutte à partir de laquelle l'orange persiste.",
  aRetenir: "Le dibrome orange s'additionne sur chaque liaison C=C : 1 Br₂ par double liaison. Tant qu'il reste des C=C, la solution reste incolore ; l'orange persiste quand tout l'alcène a réagi. Avec un alcane, rien ne se passe à l'obscurité : l'orange reste dès la première goutte.",
  piege: "À la lumière vive, un alcane finit par décolorer lentement le dibrome, mais c'est une substitution (R–H + Br₂ → R–Br + HBr, avec dégagement de HBr), pas une addition : la décoloration est lente, et elle ne suit pas la règle « 1 Br₂ par liaison C=C ».",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, H = window.C6;
    var es = k.select("Échantillon", ECH.map(function(e, i){ return [i, e.nom + " (" + e.type + ")"]; }), 1);
    var q = k.slider("Quantité d'échantillon", 0.05, 0.5, 0.05, 0.2, "mmol");
    var dr = k.slider("Gouttes d'eau de brome ajoutées", 0, 60, 1, 10, "");
    var dropT = -9, lp = k.loop(function(){ k.redraw(); if (now() - dropT > 0.8) lp.pause(); });
    function now(){ return performance.now() / 1000; }
    function add(m){ dr.set(Math.min(60, dr.value + m)); dropT = now(); lp.play(); }
    k.button("💧 +1 goutte", function(){ add(1); }, true); k.button("+5 gouttes", function(){ add(5); }); k.button("↺ Vider", function(){ dr.set(0); });
    var ro = k.readouts(["Br₂ ajouté", "Br₂ consommé", "Br₂ libre", "Observation"]);
    var nt = k.note("", "ok");
    c.pointer(function(type){ if (type === "down") add(1); });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var e = ECH[es.value], n = q.value, d = dr.value, ctx = c.ctx;
      var added = d * 0.010, cons = Math.min(added, n * e.db), left = added - cons, need = n * e.db;
      var V = 2 + 0.05 * d, inten = Math.min(1, (left / V) / 0.06);
      var bw = 118, bh = 140, bx = 34, by = 128, lvl = Math.min(0.9, 0.5 + d * 0.004);
      var rgb = [0, 1, 2].map(function(j){ return Math.round([222, 234, 242][j] + ([236, 120, 18][j] - [222, 234, 242][j]) * inten); });
      /* pipette */
      var px = bx + bw / 2;
      ctx.save(); S.draw.rrect(c, px - 9, 10, 18, 56, 8); ctx.fillStyle = "#eef3f8"; ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.rrect(c, px - 14, 4, 28, 26, 13); ctx.fillStyle = "#c0321d"; ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 5, 66); ctx.lineTo(px, 82); ctx.lineTo(px + 5, 66); ctx.fillStyle = "#eef3f8"; ctx.fill(); ctx.stroke();
      S.draw.rrect(c, px - 6, 32, 12, 30, 5); ctx.fillStyle = "rgba(236,120,18,.9)"; ctx.fill(); ctx.restore();
      var u = (now() - dropT) / 0.55;
      if (u >= 0 && u < 1){ var dy = 82 + u * u * (by + (1 - lvl) * bh - 82 + 4); S.draw.dot(c, px, dy, 4.2, "rgba(236,120,18,.95)"); }
      H.glass(c, "beaker", bx, by, bw, bh, {level: lvl, color: rgb, alpha: 0.8, ticks: 4,
        inside: function(top){ if (u >= 0 && u < 0.9 + 0.1) {} for (var i = 0; i < 6; i++){ var uu = (now() * 0.5 + i / 6) % 1; if (e.db > 0 && left <= 1e-9 && d > 0 && now() - dropT < 1.2) S.draw.dot(c, bx + 14 + H.rnd(i, 1) * (bw - 28), by + bh - 6 - uu * (by + bh - top), 2.2, "rgba(255,255,255,.7)"); } }});
      S.draw.text(c, e.nom, bx + bw / 2, by + bh + 22, {size: 12, color: P.grey});
      /* compteur et pastille de couleur */
      var rx = bx + bw + 36, rw = c.W - rx - 14;
      S.draw.text(c, d, rx + 34, 54, {size: 40, color: P.amber, weight: 800, align: "center"});
      S.draw.text(c, d === 1 ? "goutte" : "gouttes", rx + 34, 86, {size: 12, color: P.grey});
      var sw = Math.min(rw - 90, 120), swx = rx + 90;
      ctx.save(); S.draw.rrect(c, swx, 30, Math.max(60, sw), 52, 12); ctx.fillStyle = "rgb(" + rgb.join(",") + ")"; ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      S.draw.text(c, left > 1e-9 ? "orange" : "incolore", swx + Math.max(60, sw) / 2, 56, {size: 13, color: left > 1e-9 ? "#fff" : P.ink});
      /* barres */
      var bbx = rx, bbw = c.W - rx - 14, mxv = Math.max(0.6, need * 1.2, added);
      function bar(y, val, col, lab){ ctx.save(); S.draw.rrect(c, bbx, y, bbw, 20, 10); ctx.fillStyle = "#e6ebf2"; ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(bbx, y, bbw * val / mxv, 20); ctx.restore(); S.draw.text(c, lab, bbx, y - 9, {size: 12, color: P.ink, align: "left"}); }
      bar(152, added, P.amber, "Br₂ ajouté : " + S.fmt(added, 2) + " mmol"); bar(206, cons, P.green, "Br₂ consommé : " + S.fmt(cons, 2) + " mmol"); bar(260, left, P.red, "Br₂ libre : " + S.fmt(left, 2) + " mmol");
      if (e.db > 0){ var nx2 = bbx + bbw * need / mxv; S.draw.line(c, nx2, 138, nx2, 284, P.green, 2, [4, 3]); S.draw.label(c, "il en faut " + S.fmt(need, 2), Math.min(nx2, c.W - 56), 296, {color: P.green}); }
      /* structure de l'échantillon */
      S.draw.panel(c, 12, c.H - 118, c.W - 24, 104, {shadow: false});
      S.draw.text(c, e.nom + " · " + e.form + " · " + e.db + " liaison" + (e.db > 1 ? "s" : "") + " C=C", c.W / 2, c.H - 100, {size: 12, color: P.grey, weight: 700});
      var kk = e.nom === "pentane" || e.nom === "pent-1-ène" ? 5 : e.nom === "hexa-1,5-diène" ? 6 : 0, y0 = c.H - 58, dxs = 36, xs0 = c.W / 2 - dxs * 2.5;
      if (kk){ var db1 = e.nom === "pent-1-ène" ? [0] : e.nom === "hexa-1,5-diène" ? [0, 4] : [], ii; for (ii = 0; ii < kk - 1; ii++){ var xa = c.W / 2 - dxs * (kk - 1) / 2 + ii * dxs, ya = y0 + (ii % 2 === 0 ? 10 : -10), xb = xa + dxs, yb = y0 + ((ii + 1) % 2 === 0 ? 10 : -10); S.draw.line(c, xa, ya, xb, yb, "#2c3a4e", 2.6); if (db1.indexOf(ii) >= 0) S.draw.line(c, xa + 2, ya - 5, xb + 2, yb - 5, P.red, 2.6); } }
      else { var cyc = 6, rr = 26, cx0 = c.W / 2, cy0 = y0; ctx.save(); ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 2.6; ctx.beginPath(); for (var h = 0; h < cyc; h++){ var ang = Math.PI / 3 * h - Math.PI / 2; var hx = cx0 + rr * Math.cos(ang), hy = cy0 + rr * Math.sin(ang); h ? ctx.lineTo(hx, hy) : ctx.moveTo(hx, hy); } ctx.closePath(); ctx.stroke();
        if (e.db) { ctx.strokeStyle = P.red; ctx.beginPath(); ctx.moveTo(cx0 + (rr - 6) * Math.cos(-Math.PI / 2 + 0.3), cy0 + (rr - 6) * Math.sin(-Math.PI / 2 + 0.3)); ctx.lineTo(cx0 + (rr - 6) * Math.cos(Math.PI / 3 - Math.PI / 2 - 0.3), cy0 + (rr - 6) * Math.sin(Math.PI / 3 - Math.PI / 2 - 0.3)); ctx.stroke(); } ctx.restore(); }
      ro.set(0, S.fmt(added, 2) + " mmol"); ro.set(1, S.fmt(cons, 2) + " mmol"); ro.set(2, S.fmt(left, 2) + " mmol");
      var obs = d === 0 ? "—" : (e.db === 0 ? "orange dès la 1<sup>re</sup> goutte" : left > 1e-9 ? "l'orange persiste" : "décoloré instantanément");
      ro.set(3, obs);
      if (d === 0) nt.set("Ajoute des gouttes de brome (clique sur la pipette).", "ok");
      else if (e.db === 0) nt.set("Pas d'addition possible : pas de C=C. (À la lumière vive, décoloration lente par substitution.)", "ok");
      else if (left > 1e-9) nt.set("Toute la double liaison a réagi : le Br₂ en excès colore la solution. Il en fallait " + S.fmt(need, 2) + " mmol (" + S.fmt(need / 0.010, 0) + " gouttes).", "ok");
      else nt.set("Chaque goutte est décolorée : il reste des liaisons C=C. Il manque " + S.fmt((need - added) / 0.010, 0) + " gouttes pour tout transformer.", "ok");
    });
  }
});
})();
