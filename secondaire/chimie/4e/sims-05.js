/* Chimie 4e · chapitre 5 · Lire une équation */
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
/* C4V : palette des éléments et entités dessinées (lot I, vague 6, 25/12/2026) ; même bloc dans sims-02, 03, 05 et 06, le premier chargé sert */
window.C4V = window.C4V || (function(){
  var X = {};
  /* une seule palette pour tout le lot : C anthracite, H gris clair, O rouge, N bleu, S ocre, Cu cuivre, métaux gris-bleu */
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", S:"#c9a227", Cu:"#c8743a", Ca:"#7f8fa6", Fe:"#7f8fa6", Al:"#7f8fa6", Mg:"#7f8fa6", Zn:"#7f8fa6", Pb:"#7f8fa6", Ba:"#7f8fa6", Na:"#8e5bd0", K:"#8e5bd0", Li:"#8e5bd0", Cl:"#3aa36b", F:"#3aa36b", Br:"#a0522d", I:"#6a3d9a", P:"#e08a1e", Au:"#d4a62a", Ag:"#b8c2cc", Mn:"#7f8fa6", Cr:"#7f8fa6"};
  /* réactif limitant : ambre foncé (le rouge reste à l'oxygène) */
  X.LIM = "#b45309";
  /* mode studio (fond nuit) : couleurs dessinées telles quelles, l'hydrogène reste clair et le carbone gris */
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", Cl:"#5fd39a", S:"#f0cf55", Na:"#b48cf0", Ca:"#a9b8cc", Fe:"#a9b8cc", Al:"#a9b8cc", Mg:"#a9b8cc", Zn:"#a9b8cc", Cu:"#e59a62"};
  X.RAD = {H:0.62, C:0.9, N:0.9, O:0.9, Cl:1.08, S:1.05, Na:1.15, Mg:1.1, Ca:1.15, Fe:1.08, Al:1.05, Zn:1.05, Cu:1.05};
  var HEX = (function(){ var p = [], a = 1.75, i, j; for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++){ var x = a * (i + j / 2), y = a * j * Math.sqrt(3) / 2; p.push([x, y, Math.hypot(x, y), Math.atan2(y, x)]); } p.sort(function(u, v){ return u[2] - v[2] || u[3] - v[3]; }); return p; })();
  var HAND = {
    H2:[[-0.5, 0, "H"], [0.5, 0, "H"]], O2:[[-0.75, 0, "O"], [0.75, 0, "O"]], N2:[[-0.75, 0, "N"], [0.75, 0, "N"]], Cl2:[[-0.9, 0, "Cl"], [0.9, 0, "Cl"]],
    H2O:[[0, -0.15, "O"], [-0.8, 0.5, "H"], [0.8, 0.5, "H"]], CO2:[[-1.45, 0, "O"], [0, 0, "C"], [1.45, 0, "O"]], HCl:[[-0.45, 0, "Cl"], [0.85, 0, "H"]],
    NH3:[[0, -0.1, "N"], [-0.9, 0.55, "H"], [0.9, 0.55, "H"], [0, -1.05, "H"]], CH4:[[0, 0, "C"], [-0.95, -0.6, "H"], [0.95, -0.6, "H"], [-0.95, 0.6, "H"], [0.95, 0.6, "H"]],
    MgO:[[-0.8, 0, "Mg"], [0.95, 0, "O"]], CaO:[[-0.8, 0, "Ca"], [1, 0, "O"]], FeS:[[-0.85, 0, "Fe"], [1, 0, "S"]],
    C3H8:[[-1.55, 0.25, "C"], [0, -0.25, "C"], [1.55, 0.25, "C"], [-2.5, -0.35, "H"], [-1.9, 1.2, "H"], [-1.2, -0.7, "H"], [0, -1.3, "H"], [0.45, 0.65, "H"], [1.9, 1.2, "H"], [2.5, -0.35, "H"], [1.2, -0.7, "H"]]
  };
  /* liste d'atomes [dx, dy, élément] en unités du rayon de base */
  X.glyph = function(f){
    if (HAND[f]) return HAND[f];
    var c = C4.parse(f); if (!c) return [[0, 0, "C"]];
    var heavy = [], hs = [];
    Object.keys(c).forEach(function(e){ for (var i = 0; i < c[e]; i++) (e === "H" ? hs : heavy).push(e); });
    heavy.sort(function(a, b){ return (c[a] - c[b]) || (a < b ? -1 : 1); });
    return heavy.concat(hs).map(function(e, i){ var p = HEX[i]; return [p[0], p[1], e]; });
  };
  X.size = function(f){ var g = X.glyph(f), m = 0; g.forEach(function(a){ m = Math.max(m, Math.abs(a[0]) + (X.RAD[a[2]] || 1), Math.abs(a[1]) + (X.RAD[a[2]] || 1)); }); return m; };
  X.col = function(D, ctx, el){ var col = X.COL[el] || "#8a95a3"; return D.dk(ctx) ? X.NCOL[el] || col : col; };
  function balls(ctx, D, pts, r){
    var dk = D.dk(ctx);
    function one(p){ var rr = r * (X.RAD[p[2]] || 1) * (p[3] || 1); D.ball(ctx, p[0], p[1], rr, X.col(D, ctx, p[2])); if (p[2] === "H" && !dk){ ctx.strokeStyle = "rgba(19,35,58,.30)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.stroke(); } }
    if (dk) D.raw(ctx, function(){ pts.forEach(one); }); else pts.forEach(one);
  }
  X.draw = function(ctx, D, f, x, y, r, rot){
    var g = X.glyph(f), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0);
    var pts = g.map(function(a){ return [x + (a[0] * cs - a[1] * sn) * r, y + (a[0] * sn + a[1] * cs) * r, a[2]]; });
    pts.sort(function(a, b){ return (a[2] === "H") - (b[2] === "H"); });
    balls(ctx, D, pts, r);
  };
  /* la même entité qui tourne en 3D autour d'un axe vertical (projection, profondeur) */
  X.draw3d = function(ctx, D, f, x, y, r, ang, tilt){
    var g = f === "NaCl" ? [[-0.95, 0, "Na", 0.62], [0.9, 0, "Cl", 1.18]] : X.glyph(f), ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt || 0.35), st = Math.sin(tilt || 0.35), sz = X.size(f);
    var pts = g.map(function(a){ var px = a[0] * ca, pz = a[0] * sa, py = a[1]; var y2 = py * ct - pz * st, z2 = py * st + pz * ct; var k = (1 + 0.18 * z2 / sz) * (a[3] || 1); return [x + px * r * k / (a[3] || 1), y + y2 * r * k / (a[3] || 1), a[2], k, z2]; });
    pts.sort(function(a, b){ return a[4] - b[4]; });
    balls(ctx, D, pts, r);
  };
  /* formule pour LABC.T : indices en « _{n} » */
  X.f = function(t){ return String(t).replace(/[.•∙]/g, "·").replace(/([A-Za-z)])(\d+)/g, "$1_{$2}"); };
  X.term = function(co, f){ return (co > 1 ? co + " " : "") + X.f(f); };
  /* arrondi à n chiffres significatifs (pour calculer l'affichage à partir des valeurs affichées) */
  X.r3 = function(x, n){ return x === 0 ? 0 : Number(x.toPrecision(n || 3)); };
  X.rd = function(x, d){ var p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
  X.fx = function(x, d){ return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", ","); };
  X.grp = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  return X;
})();
/* ---------- c4-c05-avancement : les entités réagissent par paquets, le réactif limitant s'épuise (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c05-avancement", ch:"c05", tag:"Classique",
  titre:"Tableau d'avancement visuel",
  resume:"Les entités des réactifs se rencontrent et deviennent des produits, paquet par paquet : l'avancement ξ progresse jusqu'à ce que le réactif limitant soit épuisé. Le tableau d'avancement se remplit en même temps.",
  but:"Regarde le mélange réagir : à chaque fois, les entités de réactifs (selon les coefficients) se rejoignent et deviennent des entités de produits, et ξ augmente. Le réactif limitant s'épuise le premier et arrête la réaction : l'état final du tableau se dévoile alors. Choisis une réaction et les quantités initiales, puis fais glisser ξ (curseur, ou la barre en haut du dessin), ou clique sur « Faire réagir ».",
  aRetenir:"Quand la réaction avance de ξ (en mol), chaque espèce varie de « coefficient × ξ » : n(réactif) = n₀ − a·ξ ; n(produit) = b·ξ. L'avancement maximal ξ<sub>max</sub> est atteint quand un réactif est épuisé : c'est le réactif limitant, celui pour lequel n₀ / coefficient est le plus petit.",
  piege:"Les coefficients décrivent les variations de quantité de matière, pas les quantités présentes : on peut très bien avoir 10 mol d'un réactif et 3 mol d'un autre. Le réactif limitant n'est pas forcément celui dont on a le moins de moles : il faut comparer n₀ / coefficient.",
  build:function(k, S){
    var D = LABC, V = C4V, EV = 0.55;
    var c = k.canvas(540, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 594 : 598; });
    function stop(){ demo.stop(); st.play = false; }
    var keys = ["eau","mgo","nh3","ch4","c3h8"];
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "eau", function(){ stop(); snap(0); });
    var a = k.slider("Quantité initiale du réactif 1", 0.5, 10, 0.5, 4, "mol", function(){ stop(); snap(0); });
    var b = k.slider("Quantité initiale du réactif 2", 0.5, 10, 0.5, 3, "mol", function(){ stop(); snap(0); });
    var xs = k.slider("Avancement ξ", 0, 10, 0.25, 0, "mol", function(v){ stop(); snap(v); });
    var demo = D.demo(k, function(){ st.pi = 0; preset(0); });
    k.button("▶ Faire réagir", function(){ demo.stop(); snap(0); st.play = true; st.wait = 0.3; }, true);
    var ro = k.readouts(["ξ réel", "ξ maximal", "Réactif limitant"]);
    var nt = k.note("", "");
    var PRE = [["eau", 4, 3], ["eau", 4, 1], ["ch4", 2, 5], ["nh3", 2, 3], ["mgo", 3, 2]];
    var st = {T:0, pi:0, kk:0, an:0, wait:0.8, hold:0, play:false, drag:null, hint:true}, G = {}, CACHE = {};
    /* modèle à paquets : u mol par molécule dessinée ; un paquet = c₁ + c₂ molécules de réactifs → produits */
    function model(){
      var e = C4.REAC[rx.value], n0 = [a.value, b.value], c1 = e.r[0][0], c2 = e.r[1][0], xm = Math.min(n0[0] / c1, n0[1] / c2);
      var mx = Math.max(n0[0], n0[1]); e.p.forEach(function(t){ mx = Math.max(mx, t[0] * xm); });
      var u = mx / 0.25 <= 24 ? 0.25 : 0.5, K = Math.floor(xm / u + 1e-9);
      var q0 = n0[0] / c1, q1 = n0[1] / c2, lim = Math.abs(q0 - q1) < 1e-9 ? -1 : q0 < q1 ? 0 : 1;
      /* K paliers complets de u mol ; si ξ_max tombe entre deux paliers, une dernière étape partielle mène de K·u à ξ_max */
      var part = xm - K * u > 1e-6, N0 = [Math.round(n0[0] / u), Math.round(n0[1] / u)];
      var end = [0, 1].map(function(q){ return part ? Math.max(0, Math.round((n0[q] - e.r[q][0] * xm) / u + 1e-9)) : N0[q] - e.r[q][0] * K; });
      var endP = e.p.map(function(t){ return part ? Math.round(t[0] * xm / u + 1e-9) : t[0] * K; });
      return {e:e, n0:n0, c:[c1, c2], xm:xm, u:u, K:K, KT:K + (part ? 1 : 0), part:part, lim:lim, N0:N0, end:end, endP:endP};
    }
    function xk(mo, q){ return q > mo.K ? mo.xm : q * mo.u; }
    function snap(v){ var mo = model(); xs.el.step = mo.u; var x = Math.min(v, mo.xm), last = mo.K * mo.u;
      /* « terminée » seulement si le ξ demandé dépasse le dernier palier complet (à mi-chemin de ξ_max pour la barre) */
      st.kk = mo.part && x > (last + mo.xm) / 2 - 1e-9 ? mo.KT : Math.min(mo.K, Math.round(x / mo.u + 1e-9)); st.an = 0; st.hold = 0; xs.set(xk(mo, st.kk)); }
    function preset(i){ var p = PRE[i]; rx.set(p[0]); a.set(p[1]); b.set(p[2]); snap(0); st.wait = 0.8; }
    /* places des molécules : tirage avec distance minimale, puis paquets précalculés (places libérées → produits) */
    function plan(mo, vx, vy, vw, vh){
      var key = [rx.value, a.value, b.value, mo.u, Math.round(vw), Math.round(vh)].join("|"); if (CACHE.key === key) return CACHE.p;
      var e = mo.e, sz = 0; e.r.concat(e.p).forEach(function(t){ sz = Math.max(sz, V.size(t[1])); });
      var extra = 0, prodPer = 0; e.p.forEach(function(t){ prodPer += t[0]; }); extra = Math.max(0, prodPer - mo.c[0] - mo.c[1]) * mo.K + 4 + (mo.part ? prodPer : 0);
      var need = mo.N0[0] + mo.N0[1] + extra, area = vw * vh, dmin = Math.sqrt(area / (need * 1.55)), pts = [];
      for (var tries = 0; tries < 6 && pts.length < need; tries++){
        var r = C4.rnd(41 + tries); pts = []; var mg = dmin * 0.5;
        for (var t = 0; t < 4000 && pts.length < need; t++){ var x = vx + mg + r() * (vw - 2 * mg), y = vy + mg + r() * (vh - 2 * mg), ok = true; for (var i = 0; i < pts.length; i++){ var dx = pts[i].x - x, dy = pts[i].y - y; if (dx * dx + dy * dy < dmin * dmin){ ok = false; break; } } if (ok) pts.push({x:x, y:y, ph:r() * 6.28, w:0.6 + r() * 0.8, rot:r() * 6.28}); }
        if (pts.length < need) dmin *= 0.93;
      }
      var rr = Math.min(dmin * 0.47, (dmin / 2 - 2) / sz) * 1.0;
      /* au départ : réactif 1 et réactif 2 entrelacés */
      var slot = [[], []], pool = [], ix = 0, n1 = mo.N0[0], n2 = mo.N0[1];
      for (i = 0; i < n1 + n2 && ix < pts.length; i++){ if ((i % 2 === 0 && slot[0].length < n1) || slot[1].length >= n2) slot[0].push(ix++); else slot[1].push(ix++); }
      for (; ix < pts.length; ix++) pool.push(ix);
      var prodSlots = e.p.map(function(){ return []; }), events = [];
      for (var j = 0; j < mo.KT; j++){
        var used = [], idx1 = [], idx2 = [], lastP = j >= mo.K;   /* dernière étape partielle : ce qui reste du réactif limitant */
        for (var q = lastP ? mo.end[0] : n1 - mo.c[0] * (j + 1); q < n1 - mo.c[0] * j; q++){ idx1.push(q); used.push(slot[0][q]); }
        for (q = lastP ? mo.end[1] : n2 - mo.c[1] * (j + 1); q < n2 - mo.c[1] * j; q++){ idx2.push(q); used.push(slot[1][q]); }
        var mxp = 0, myp = 0; used.forEach(function(s){ mxp += pts[s].x; myp += pts[s].y; }); mxp /= used.length; myp /= used.length;
        var free = used.slice(), prods = [];
        e.p.forEach(function(tp, pi){ for (var z = 0, nz = lastP ? mo.endP[pi] - tp[0] * mo.K : tp[0]; z < nz; z++){ var s0;
          if (free.length) s0 = free.shift(); else { pool.sort(function(A, B){ return Math.hypot(pts[A].x - mxp, pts[A].y - myp) - Math.hypot(pts[B].x - mxp, pts[B].y - myp); }); s0 = pool.shift(); }
          prodSlots[pi].push(s0); prods.push([pi, prodSlots[pi].length - 1]); } });
        free.forEach(function(s){ pool.push(s); });
        events.push({i1:idx1, i2:idx2, m:[mxp, myp], prods:prods});
      }
      CACHE.key = key; CACHE.p = {pts:pts, slot:slot, prodSlots:prodSlots, events:events, rr:rr, dmin:dmin, pool:pool};
      return CACHE.p;
    }
    function fm(v){ return S.fmt(v, 2); }
    c.pointer(function(type, p){
      var mo = model(); if (!G.tr0) return;
      var onTrack = p.y > G.trY - 14 && p.y < G.trY + 14 && p.x > G.tr0 - 12 && p.x < G.tr1 + 12;
      if (type === "move"){ c.cv.style.cursor = st.drag || onTrack ? "ew-resize" : "default"; return; }
      if (type === "down" && onTrack){ stop(); st.hint = false; st.drag = true; }
      if ((type === "down" || type === "drag") && st.drag){ snap(D.clamp((p.x - G.tr0) / (G.tr1 - G.tr0), 0, 1) * mo.xm); k.redraw(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), mo = model(), e = mo.e, i, j;
      var done = st.kk >= mo.KT && st.an === 0, flashed = st.an >= 0.6, kEff = Math.min(mo.KT, st.kk + (flashed ? 1 : 0));
      var x = kEff > mo.K || done ? mo.xm : V.rd(kEff * mo.u, 2);
      var sp = [];
      e.r.forEach(function(t, q){ sp.push({f:t[1], co:t[0], n0:mo.n0[q], n:Math.max(0, V.rd(mo.n0[q] - t[0] * x, 2)), nf:Math.max(0, V.rd(mo.n0[q] - t[0] * mo.xm, 2)), r:true}); });
      e.p.forEach(function(t){ sp.push({f:t[1], co:t[0], n0:0, n:V.rd(t[0] * x, 2), nf:V.rd(t[0] * mo.xm, 2), r:false}); });
      var ns = sp.length, limName = mo.lim < 0 ? "" : V.f(sp[mo.lim].f);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : avancement, état de la réaction, barre ---- */
      var hh = 88; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "avancement ξ = " + V.fx(x, 2) + " mol", 26, 34, {s:mob ? 22 : 25, w:800, c:D.INK, a:"left"});
      var xmT = "ξ_{max} = " + (done ? V.fx(mo.xm, 2) + " mol" : "?"), limT = "réactif limitant : " + (done ? (mo.lim < 0 ? "aucun" : limName) : "?");
      D.T(ctx, limT, 26, 59, {s:14, w:800, c:done ? V.LIM : D.MUT, a:"left"});
      D.T(ctx, xmT, W - 26, 59, {s:15, w:800, c:done ? V.LIM : D.BLUE, a:"right"});
      var tr0 = 26, tr1 = W - 26, trY = 80, fr = mo.xm > 0 ? x / mo.xm : 0; G.tr0 = tr0; G.tr1 = tr1; G.trY = trY;
      ctx.fillStyle = dk ? "rgba(140,170,210,.18)" : "#e3e8ef"; D.rr(ctx, tr0, trY - 3, tr1 - tr0, 6, 3); ctx.fill();
      ctx.fillStyle = done ? V.LIM : D.BLUE; D.rr(ctx, tr0, trY - 3, Math.max(6, (tr1 - tr0) * fr), 6, 3); ctx.fill();
      D.grip(ctx, tr0 + (tr1 - tr0) * fr, trY, done ? V.LIM : D.BLUE, 7);
      /* ---- le mélange ---- */
      var sy = 108, sh = mob ? 286 : 290; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      /* équation sur sa propre ligne si elle toucherait l'échelle du dessin ; légende sur deux lignes dès 4 espèces */
      var scT = "1 entité dessinée " + (st.kk > mo.K || (st.kk === mo.K && st.an > 0) ? "≈ " : "= ") + S.fmt(mo.u, 2) + " mol", eqT = C4.eqU(rx.value), eqS = mob ? 13 : 14, eq2 = D.tw(ctx, scT, 12, 800) + D.tw(ctx, eqT, eqS, 800) + 16 > W - 48, leg2 = ns >= 4;
      D.T(ctx, scT, 24, sy + (eq2 ? 35 : 16), {s:12, w:800, c:D.MUT, a:"left"});
      if (eq2) D.T(ctx, eqT, W / 2, sy + 16, {s:eqS, w:800, c:D.INK}); else D.T(ctx, eqT, W - 24, sy + 16, {s:eqS, w:800, c:D.INK, a:"right"});
      var topH = eq2 ? 47 : 28, vx = 22, vy = sy + topH, vw = W - 44, vh = sh - topH - (leg2 ? 58 : 46);
      ctx.fillStyle = dk ? "rgba(120,150,200,.06)" : "#f7f9fc"; D.rr(ctx, vx, vy, vw, vh, 10); ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.22)" : "#d3dae4"; ctx.lineWidth = 1.2; ctx.stroke();
      /* bande libre de 34 px sous les molécules : l'étiquette de fin et l'aide ne cachent rien */
      var BD = 34, P = plan(mo, vx + 4, vy + 4, vw - 8, vh - 8 - BD), pts = P.pts, rr = P.rr, wob = P.dmin * 0.06, pulse = 0.5 + 0.5 * Math.sin(st.T * 6);
      function pos(s){ var q = pts[s]; return [q.x + Math.sin(st.T * q.w + q.ph) * wob, q.y + Math.cos(st.T * q.w * 0.8 + q.ph * 1.3) * wob, q.rot + Math.sin(st.T * 0.4 * q.w) * 0.3]; }
      var ev = !done && st.an > 0 ? P.events[st.kk] : null, an = st.an;
      var curR = [{}, {}]; if (ev){ ev.i1.forEach(function(q){ curR[0][q] = 1; }); ev.i2.forEach(function(q){ curR[1][q] = 1; }); }
      /* nombre de molécules dessinées : état des paquets, et à la fin l'arrondi exact des quantités */
      var fin = st.kk > mo.K, cnt = fin ? mo.end : [mo.N0[0] - mo.c[0] * st.kk, mo.N0[1] - mo.c[1] * st.kk], pc = fin ? mo.endP : e.p.map(function(t){ return t[0] * st.kk; });
      ctx.save(); D.rr(ctx, vx, vy, vw, vh, 10); ctx.clip();
      [0, 1].forEach(function(q){
        var isLim = q === mo.lim, ringOn = isLim && st.kk >= mo.KT - 1 && cnt[q] > 0;
        for (j = 0; j < Math.min(cnt[q], P.slot[q].length); j++){ if (curR[q][j]) continue; var ps = pos(P.slot[q][j]);
          if (ringOn){ ctx.strokeStyle = D.rgba(V.LIM, 0.5 + 0.4 * pulse); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ps[0], ps[1], rr * V.size(e.r[q][1]) + 4, 0, 6.2832); ctx.stroke(); }
          V.draw(ctx, D, e.r[q][1], ps[0], ps[1], rr, ps[2]); } });
      e.p.forEach(function(t, pi){ var slots = P.prodSlots[pi], nDraw = Math.min(pc[pi], slots.length); for (j = 0; j < nDraw; j++){ var ps = pos(slots[j]); V.draw(ctx, D, t[1], ps[0], ps[1], rr, ps[2]); } });
      if (ev){
        /* les réactifs se rejoignent jusqu'au contact (disposés en couronne, sans se traverser), éclair blanc bref, puis les produits naissent à 70 % et grandissent */
        var M = ev.m, cv = D.ease(D.clamp(an / 0.55, 0, 1)), grpR = [];
        [[0, ev.i1], [1, ev.i2]].forEach(function(g){ g[1].forEach(function(q){ grpR.push([g[0], q]); }); });
        var nR = grpR.length, ext = 0; grpR.forEach(function(g2){ ext = Math.max(ext, rr * V.size(e.r[g2[0]][1])); });
        var ring = nR > 1 ? ext / Math.sin(Math.PI / nR) * 1.02 : 0;
        if (an < 0.6){ grpR.forEach(function(g2, z){ var ps = pos(P.slot[g2[0]][g2[1]]), ang = z / nR * 6.2832 - 1.5708, tx = M[0] + Math.cos(ang) * ring, ty = M[1] + Math.sin(ang) * ring;
          V.draw(ctx, D, e.r[g2[0]][1], D.lerp(ps[0], tx, cv), D.lerp(ps[1], ty, cv), rr, D.lerp(ps[2], ang + 1.5708, cv)); }); }
        if (an >= 0.6){ var ap = 0.7 + 0.3 * D.ease(D.clamp((an - 0.6) / (0.2 / EV), 0, 1)), mv = D.ease(D.clamp((an - 0.6) / 0.4, 0, 1)), nP = ev.prods.length, ringP = nP > 1 ? rr * 1.4 / Math.sin(Math.PI / nP) : 0;
          ev.prods.forEach(function(pr, z){ var t = e.p[pr[0]], s0 = P.prodSlots[pr[0]][pr[1]], ps = pos(s0), ang = z / nP * 6.2832 - 1.5708, sx = M[0] + Math.cos(ang) * ringP, sy2 = M[1] + Math.sin(ang) * ringP;
            V.draw(ctx, D, t[1], D.lerp(sx, ps[0], mv), D.lerp(sy2, ps[1], mv), rr * ap, ps[2]); }); }
        var fl0 = 0.52, fl1 = fl0 + 0.15 / EV;
        if (an > fl0 && an < fl1){ var fl = Math.sin((an - fl0) / (fl1 - fl0) * Math.PI); D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, M[0], M[1], 0, ring + ext * 1.6, [[0, "rgba(255,255,255," + (0.95 * fl).toFixed(3) + ")"], [0.5, "rgba(255,255,255," + (0.6 * fl).toFixed(3) + ")"], [1, "rgba(255,255,255,0)"]]); ctx.beginPath(); ctx.arc(M[0], M[1], ring + ext * 1.6, 0, 6.2832); ctx.fill(); }); }
      }
      ctx.restore();
      if (done){ var stp = mo.lim < 0 ? "les deux réactifs sont épuisés : la réaction s'arrête" : limName + " est épuisé : la réaction s'arrête", sf = 14; while (sf > 12 && D.tagW(ctx, stp, {s:sf}) > vw - 16) sf -= 0.5;
        D.tag(ctx, stp, W / 2, vy + vh - 17, {s:sf, c:V.LIM}); }
      else if (st.hint && !demo.on && !st.play) D.tag(ctx, "↔ glisse la barre ξ en haut", W - 28, vy + vh - 16, {s:13, w:700, c:D.MUT, a:"right"});
      /* légende : chaque espèce et sa quantité */
      var lcol = leg2 ? 2 : ns, lw = (W - 44) / lcol;
      sp.forEach(function(s, si){ var x0 = 22 + (si % lcol) * lw, ly = leg2 ? sy + sh - 40 + Math.floor(si / 2) * 23 : sy + sh - 22, r2 = Math.min(6, 10 / V.size(s.f)), t = V.f(s.f) + " : " + fm(s.n) + " mol", fs = 13; while (fs > 11 && D.tw(ctx, t, fs, 800) + 26 > lw) fs -= 0.5;
        var tw = D.tw(ctx, t, fs, 800) + 22, cx0 = x0 + lw / 2 - tw / 2; V.draw(ctx, D, s.f, cx0 + 8, ly, r2, 0);
        D.T(ctx, t, cx0 + 20, ly, {s:fs, w:800, c:done && si === mo.lim ? V.LIM : s.r ? D.INK : D.GREEN, a:"left"}); });
      /* ---- tableau d'avancement : lignes égales, état final dévoilé à ξ_max ---- */
      var ty = sy + sh + 10, th = H - ty - 10; D.card(ctx, 10, ty, W - 20, th);
      var lc = mob ? 92 : 110, cw = (W - 40 - lc) / ns, x0 = 20 + lc, rh = (th - 30) / 4, rowY = [0, 1, 2, 3].map(function(r){ return ty + 22 + rh * (r + 0.5); });
      var cur = done ? 3 : 2;
      ctx.fillStyle = dk ? "rgba(106,168,255,.10)" : "rgba(26,95,168,.07)"; D.rr(ctx, 16, rowY[cur] - rh / 2 + 1, W - 32, rh - 2, 6); ctx.fill();
      D.T(ctx, "tableau d'avancement (en mol)", 24, ty + 14, {s:12, w:800, c:D.MUT, a:"left"});
      var lab = [["", ""], ["état initial", "ξ = 0"], ["en cours", "ξ = " + V.fx(x, 2) + " mol"], ["état final", "ξ_{max} = " + (done ? V.fx(mo.xm, 2) + " mol" : "?")]];
      for (j = 1; j < 4; j++){ D.T(ctx, lab[j][0], 24, rowY[j] - 7, {s:13, w:800, c:D.INK, a:"left"}); D.T(ctx, lab[j][1], 24, rowY[j] + 9, {s:12, w:700, c:j === 3 ? D.BLUE : D.MUT, a:"left"}); }
      sp.forEach(function(s, si){
        var cx = x0 + (si + 0.5) * cw, lim = si === mo.lim;
        D.T(ctx, V.term(s.co, s.f), cx, rowY[0], {s:mob ? 13 : 14, w:800, c:s.r ? D.INK : D.GREEN});
        D.T(ctx, fm(s.n0), cx, rowY[1], {s:14, w:700, c:D.INK});
        D.T(ctx, fm(s.n), cx, rowY[2] - 6, {s:14, w:800, c:D.INK});
        D.T(ctx, s.r ? fm(s.n0) + " − " + (s.co > 1 ? s.co : "") + "ξ" : (s.co > 1 ? s.co : "") + "ξ", cx, rowY[2] + 9, {s:12, w:700, c:D.MUT});
        if (done){ if (lim){ ctx.strokeStyle = V.LIM; ctx.lineWidth = 1.8; D.rr(ctx, cx - 20, rowY[3] - 11, 40, 22, 6); ctx.stroke(); }
          D.T(ctx, fm(s.nf), cx, rowY[3], {s:14, w:800, c:lim ? V.LIM : s.r ? D.INK : D.GREEN}); }
        else D.T(ctx, "?", cx, rowY[3], {s:15, w:800, c:D.MUT});
      });
      var xSep = x0 + e.r.length * cw; D.line(ctx, [[xSep, ty + 24], [xSep, ty + th - 6]], D.rgba(D.INK, 0.18), 1, [3, 3]);
      D.line(ctx, [[20, rowY[0] + rh / 2], [W - 20, rowY[0] + rh / 2]], D.rgba(D.INK, 0.15), 1);
      /* lectures */
      ro.set(0, fm(x) + " mol"); ro.set(1, fm(mo.xm) + " mol"); ro.set(2, mo.lim < 0 ? "aucun (proportions stœchiométriques)" : C4.sub(sp[mo.lim].f));
      nt.set(done ? "Réaction terminée : " + (mo.lim < 0 ? "les deux réactifs sont épuisés ensemble." : C4.sub(sp[mo.lim].f) + " est épuisé, " + C4.sub(sp[1 - mo.lim].f) + " reste en excès (" + fm(sp[1 - mo.lim].nf) + " mol).") + " Comparaison : n₀/coefficient = " + fm(mo.n0[0] / mo.c[0]) + " pour " + C4.sub(e.r[0][1]) + " et " + fm(mo.n0[1] / mo.c[1]) + " pour " + C4.sub(e.r[1][1]) + " : le plus petit donne ξ<sub>max</sub>."
        : "En cours : chaque fois que ξ augmente de 1 mol, " + e.r.map(function(t){ return t[0] + " mol de " + C4.sub(t[1]); }).join(" et ") + " disparaissent, " + e.p.map(function(t){ return t[0] + " mol de " + C4.sub(t[1]); }).join(" et ") + " apparaissent.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; var mo = model();
      if (demo.on || st.play){
        if (st.wait > 0) st.wait -= dt;
        else if (st.kk < mo.KT){ st.an += dt / EV; var xn = xk(mo, st.kk + 1); if (st.an >= 0.6 && Math.abs(xs.value - xn) > 1e-9) xs.set(xn); if (st.an >= 1){ st.kk++; st.an = 0; st.wait = 0.12; } }
        else { if (st.play) st.play = false; else { st.hold += dt; if (st.hold > 2.6){ st.pi = (st.pi + 1) % PRE.length; preset(st.pi); } } }
      }
      render();
    });
    lp.play();
  }
});

/* ---------- c4-c05-niveaux : une équation lue en entités, en masses et en volumes (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c05-niveaux", ch:"c05", tag:"Comparaison",
  titre:"Une équation, trois lectures",
  resume:"La même réaction lue trois fois pendant qu'elle se fait : en entités et en moles, sur des balances (masses) et dans des seringues à gaz (volumes). La masse totale reste la même du début à la fin ; le nombre de moles et le volume de gaz, eux, peuvent changer.",
  but:"Regarde la réaction se faire : les réactifs se vident pendant que les produits se remplissent. En haut, les entités et n = coefficient × ξ ; au milieu, chaque espèce sur sa balance ; en bas, le volume de chaque gaz. La masse totale ne bouge pas ; les moles et le volume de gaz peuvent changer. Choisis une réaction et ξ, glisse le dessin vers la droite pour faire avancer la réaction (ou clique sur « Faire réagir »), et touche une colonne pour le détail du calcul.",
  aRetenir:"Les coefficients donnent les rapports de moles (et de volumes de gaz à T et p identiques). Les masses se calculent avec m = n·M. La masse totale se conserve (Lavoisier), pas forcément la quantité de matière totale.",
  piege:"Dans 2 H₂ + O₂ → 2 H₂O, les coefficients sont 2 : 1 : 2, mais les masses sont 4 g : 32 g : 36 g. Et l'eau formée (liquide à 20 °C) n'occupe pas 48 L : seuls les gaz suivent V = n·V<sub>m</sub>.",
  build:function(k, S){
    var D = LABC, V = C4V, VM = 24, R1 = 116, R2 = 192, R3 = 146;
    var c = k.canvas(540, {studio:true});
    D.adapt(c, function(w){ return 90 + R1 + R2 + R3 + 8 + 10; });
    function stop(){ demo.stop(); st.play = false; }
    var keys = Object.keys(C4.REAC);
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "eau", function(){ stop(); st.p = 0; st.sel = -1; });
    var xi = k.slider("Avancement ξ (nombre de « fois » que la réaction a lieu)", 0.1, 5, 0.1, 1, "mol", function(){ stop(); });
    var demo = D.demo(k, function(){ st.di = 0; rx.set(SEQ[0]); xi.set(1); st.p = 0; st.ph = 0; st.t = 0; st.sel = -1; });
    k.button("▶ Faire réagir", function(){ demo.stop(); st.p = 0; st.play = true; st.t = 0; }, true);
    var ro = k.readouts(["Σ m réactifs", "Σ m produits", "Σ n réactifs", "Σ n produits"]);
    var nt = k.note("", "ok");
    /* démo : deux fois la synthèse de l'eau, puis le magnésium et le propane */
    var SEQ = ["eau", "eau", "mgo", "c3h8"], T0 = 1.5, TR = 2.2, T1 = 2.6;
    var SOL = {HCl:1, CaCl2:1, ZnCl2:1, MgCl2:1}, LIQ = {H2O:1};
    var st = {T:0, p:0, t:0, di:0, sel:-1, drag:null, hint:true, play:false}, G = {};
    function state(f){ return C4.GAS[f] ? "gaz" : LIQ[f] ? "liquide" : SOL[f] ? "en solution" : "solide"; }
    function lcd(v, narrow){ var d = narrow ? (v < 10 ? 2 : v < 100 ? 1 : 0) : (v < 1000 ? 2 : 0); return v < 1000 || !narrow ? V.fx(v, d) + " g" : V.fx(v / 1000, 2) + " kg"; }
    /* taille de texte qui tient dans la largeur donnée (11 px au moins) */
    function fit(ctx, t, s0, w){ while (s0 > 11 && D.tw(ctx, t, s0, 800) > w) s0 -= 0.5; return s0; }
    /* arrondit chaque terme à d décimales en gardant le total exact (plus fort reste) */
    function alloc(ex, tot, d){ var q = Math.pow(10, d), T = Math.round(tot * q), fl = ex.map(function(v){ return Math.floor(v * q + 1e-6); }), left = T - fl.reduce(function(a, b){ return a + b; }, 0);
      ex.map(function(v, i){ return [v * q - fl[i], i]; }).sort(function(a, b){ return b[0] - a[0]; }).slice(0, Math.max(0, left)).forEach(function(z){ fl[z[1]]++; }); return fl.map(function(v){ return v / q; }); }
    function gm(v){ return v >= 1000 ? V.fx(v / 1000, 2) + " kg" : V.fx(v, 2) + " g"; }
    /* quantités affichées à l'instant p (0 : réactifs seuls, 1 : produits seuls), arrondies au centième sans fausser les totaux */
    function model(){
      var e = C4.REAC[rx.value], x = xi.value, p = st.p, sp = [], tot = 0;
      e.r.forEach(function(t){ sp.push({f:t[1], co:t[0], r:1}); }); e.p.forEach(function(t){ sp.push({f:t[1], co:t[0], r:0}); });
      sp.forEach(function(s){ s.M = C4.M(s.f); s.nF = s.co * x; s.mF = V.rd(s.nF * s.M, 2); s.gas = !!C4.GAS[s.f]; s.k0 = s.r ? 1 - p : p; if (s.r) tot += s.mF; });
      tot = V.rd(tot, 2);
      var nT = 0; sp.forEach(function(s){ nT += s.nF * s.k0; });
      var mA = alloc(sp.map(function(s){ return s.mF * s.k0; }), tot, 2), nA = alloc(sp.map(function(s){ return s.nF * s.k0; }), nT, 2);
      sp.forEach(function(s, i){ s.m = mA[i]; s.n = nA[i]; s.v = s.gas ? V.rd(s.n * VM, 1) : null; });
      var Sn = [0, 0], Sv = [0, 0], SnF = [0, 0], SvF = [0, 0], Sm = 0;
      sp.forEach(function(s){ var q = s.r ? 0 : 1; SnF[q] += s.nF; if (s.gas) SvF[q] += s.nF * VM; Sm += s.m; });
      var nNow = 0, vNow = 0; sp.forEach(function(s){ nNow += s.n; if (s.gas) vNow += s.v; });
      return {e:e, x:x, sp:sp, tot:tot, Sm:V.rd(Sm, 2), nNow:V.rd(nNow, 2), vNow:V.rd(vNow, 1), SnF:SnF, SvF:SvF, nr:e.r.length};
    }
    c.pointer(function(type, p){
      var g = G.g; if (!g) return;
      var inS = p.y > g.sy && p.y < g.sy + g.sh;
      if (type === "move"){ c.cv.style.cursor = st.drag && st.drag.moved ? "ew-resize" : inS ? "pointer" : "default"; return; }
      if (type === "down" && inS){ stop(); st.hint = false; st.drag = {x:p.x, p:st.p, moved:false}; }
      if (type === "drag" && st.drag){ if (Math.abs(p.x - st.drag.x) > 5) st.drag.moved = true; if (st.drag.moved){ st.p = D.clamp(st.drag.p + (p.x - st.drag.x) / (c.W * 0.6), 0, 1); k.redraw(); } }
      if (type === "up" && st.drag){ if (!st.drag.moved){ var hit = -1; g.cols.forEach(function(cx, i){ if (Math.abs(p.x - cx) < g.cw / 2) hit = i; }); st.sel = hit === st.sel ? -1 : hit; k.redraw(); } st.drag = null; }
    });
    /* même flacon pour toutes les espèces ; contenu selon l'état, rempli selon la part de l'espèce présente */
    function flask(ctx, s, x, yb, w, h, fill, dk){
      var stt = state(s.f), bx = x - w / 2, nw2 = w * 0.42, nh2 = h * 0.18, top = yb - h;
      function body(){ ctx.beginPath(); ctx.moveTo(x - nw2 / 2, top + 4); ctx.lineTo(x - nw2 / 2, top + nh2); ctx.quadraticCurveTo(bx, top + nh2 + 4, bx, top + nh2 + 14); ctx.lineTo(bx, yb - 8); ctx.quadraticCurveTo(bx, yb, bx + 8, yb); ctx.lineTo(bx + w - 8, yb); ctx.quadraticCurveTo(bx + w, yb, bx + w, yb - 8); ctx.lineTo(bx + w, top + nh2 + 14); ctx.quadraticCurveTo(bx + w, top + nh2 + 4, x + nw2 / 2, top + nh2); ctx.lineTo(x + nw2 / 2, top + 4); ctx.closePath(); }
      ctx.save(); body(); ctx.fillStyle = dk ? "rgba(150,185,230,.08)" : "rgba(240,246,252,.85)"; ctx.fill(); ctx.clip();
      var inT = top + nh2 + 8, inH = yb - inT - 2;
      if (stt === "gaz"){ var NS = 10, nm = Math.round(NS * fill), rr = Math.min(4.2, w * 0.3 / (2 * V.size(s.f))), SL = slots(s.f, NS);
        for (var i = 0; i < nm; i++){ var q = SL[i], mx = bx + 7 + q[0] * (w - 14), my = inT + 6 + q[1] * (inH - 12); V.draw(ctx, D, s.f, mx + Math.sin(st.T * 1.4 + i) * 1.5, my + Math.cos(st.T * 1.2 + i * 2) * 1.5, rr, i + st.T * 0.3); } }
      else if (stt === "liquide" || stt === "en solution"){ var lv = yb - 2 - inH * 0.85 * fill; ctx.fillStyle = stt === "liquide" ? "rgba(70,140,215,.8)" : (dk ? "rgba(120,190,150,.5)" : "rgba(170,215,185,.85)"); ctx.fillRect(bx, lv, w, yb - lv); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(bx, lv, w, 1.5); }
      else if (fill > 0.01){ var hh = inH * 0.7 * fill, hw = (w - 6) / 2, col = s.f === "Fe" || s.f === "FeS" || s.f === "Zn" ? ["#9aa3ae", "#5f6b7a"] : s.f === "Fe2O3" ? ["#c4683a", "#8a3f1d"] : s.f === "S" ? ["#f3dc58", "#c9a91c"] : s.f === "Mg" || s.f === "Al" || s.f === "Na" ? ["#d5dbe2", "#8d97a3"] : ["#ffffff", "#cfd6de"];
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb - hh, 0, yb, [[0, col[0]], [1, col[1]]]); ctx.beginPath(); ctx.moveTo(x - hw, yb); ctx.quadraticCurveTo(x - hw * 0.3, yb - hh * 1.25, x, yb - hh); ctx.quadraticCurveTo(x + hw * 0.35, yb - hh * 1.15, x + hw, yb); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.stroke(); }); }
      ctx.restore();
      ctx.strokeStyle = dk ? "#9fb2cc" : "#5b6e86"; ctx.lineWidth = 1.4; body(); ctx.stroke();
      ctx.fillStyle = "#6f665f"; ctx.fillRect(x - nw2 / 2 - 2, top - 2, nw2 + 4, 8);
    }
    /* places réparties dans tout le volume (grille 2 × n tirée au hasard, ordre mélangé) : à tout remplissage, les molécules occupent tout le flacon */
    var SLC = {};
    function slots(key, n){ if (SLC[key + n]) return SLC[key + n]; var r = C4.rnd(key.length * 31 + n), rows = Math.ceil(n / 2), out = [];
      for (var i = 0; i < n; i++){ var cI = i % 2, rI = Math.floor(i / 2); out.push([(cI + 0.2 + r() * 0.6) / 2, (rI + 0.2 + r() * 0.6) / rows]); }
      for (var q = out.length - 1; q > 0; q--){ var z = Math.floor(r() * (q + 1)), t = out[q]; out[q] = out[z]; out[z] = t; }
      return (SLC[key + n] = out); }
    /* contour en pointillés d'une molécule absente (25 %) */
    function ghost(ctx, f, x, y, r, dk){ var g = V.glyph(f); ctx.save(); ctx.globalAlpha = 0.25; ctx.setLineDash([2.5, 2.5]); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.2;
      g.forEach(function(a){ ctx.beginPath(); ctx.arc(x + a[0] * r, y + a[1] * r, r * (V.RAD[a[2]] || 1), 0, 6.2832); ctx.stroke(); }); ctx.restore(); }
    function syringe(ctx, s, x, yt, h, w, frac, dk){
      var yb = yt + h, lvl = yb - 4 - frac * (h - 14);
      ctx.save(); D.rr(ctx, x - w / 2, yt, w, h, 4); ctx.fillStyle = dk ? "rgba(150,185,230,.06)" : "rgba(246,249,252,.95)"; ctx.fill(); ctx.clip();
      ctx.fillStyle = dk ? "rgba(150,185,230,.12)" : "rgba(214,224,236,.6)"; ctx.fillRect(x - w / 2, lvl, w, yb - lvl);
      var nm = Math.round(8 * frac), rr = Math.min(3.8, w * 0.3 / (2 * V.size(s.f))), SL = slots(s.f + "s", 8);
      for (var i = 0; i < nm; i++){ var q = SL[i], my = lvl + 5 + q[1] * Math.max(1, yb - lvl - 10), mx = x - w / 2 + 6 + q[0] * (w - 12); V.draw(ctx, D, s.f, mx, my, rr, i + st.T * 0.4); }
      ctx.restore();
      ctx.strokeStyle = dk ? "#9fb2cc" : "#5b6e86"; ctx.lineWidth = 1.4; D.rr(ctx, x - w / 2, yt, w, h, 4); ctx.stroke();
      for (var t = 1; t < 5; t++){ var yy = yb - 4 - t / 5 * (h - 14); D.line(ctx, [[x + w / 2 - 6, yy], [x + w / 2, yy]], D.rgba(D.INK, 0.4), 1); }
      ctx.fillStyle = dk ? "#9fb2cc" : "#5b6e86"; ctx.fillRect(x - 2, yb, 4, 6);
      D.line(ctx, [[x - w / 2 + 2, lvl], [x + w / 2 - 2, lvl]], D.INK, 2.4);
      D.line(ctx, [[x, lvl], [x, yt - 8]], dk ? "#9fb2cc" : "#5b6e86", 2);
      D.line(ctx, [[x - 8, yt - 8], [x + 8, yt - 8]], dk ? "#9fb2cc" : "#5b6e86", 2.4);
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), mo = model(), sp = mo.sp, ns = sp.length, nr = mo.nr, end = st.p >= 1 - 1e-6, i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : la masse totale ne bouge pas ---- */
      var hh = 70; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "masse totale : " + gm(mo.Sm), 26, 36, {s:mob ? 23 : 26, w:800, c:D.INK, a:"left"});
      D.T(ctx, "n totale : " + V.fx(mo.nNow, 2) + " mol · gaz : " + V.fx(mo.vNow, 1) + " L", 26, 62, {s:13, w:600, c:D.MUT, a:"left"});
      if (end && D.tw(ctx, "masse totale : " + gm(mo.Sm), mob ? 23 : 26, 800) + D.tagW(ctx, "conservée", {s:14}) + 56 < W) D.tag(ctx, "conservée", W - 24, 36, {s:14, c:D.GREEN, a:"right"});
      /* ---- trois lignes ---- */
      var sy = 90, sh = R1 + R2 + R3 + 8, aw = 22, cw = (W - 40 - aw) / ns, cols = [];
      for (i = 0; i < ns; i++) cols.push(20 + (i + 0.5) * cw + (i >= nr ? aw : 0));
      var xArr = 20 + nr * cw + aw / 2, narrow = cw < 88; G.g = {sy:sy, sh:sh, cols:cols, cw:cw};
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      if (st.sel >= 0 && st.sel < ns){ ctx.fillStyle = dk ? "rgba(106,168,255,.10)" : "rgba(26,95,168,.06)"; D.rr(ctx, cols[st.sel] - cw / 2 + 2, sy + 24, cw - 4, sh - 30, 8); ctx.fill(); }
      var y1 = sy + 4, y2 = y1 + R1, y3 = y2 + R2;
      D.line(ctx, [[20, y2], [W - 20, y2]], D.rgba(D.INK, 0.12), 1); D.line(ctx, [[20, y3], [W - 20, y3]], D.rgba(D.INK, 0.12), 1);
      var SnI = mo.SnF[0], SnE = mo.SnF[1], SvI = V.rd(mo.SvF[0], 1), SvE = V.rd(mo.SvF[1], 1), nSame = Math.abs(SnI - SnE) < 1e-9, vSame = Math.abs(SvI - SvE) < 1e-9;
      var sep = mob ? ", " : " · ";
      var rows = [[y1, mob ? "MOLES" : "EN MOLES", end ? S.fmt(SnI, 2) + " → " + S.fmt(SnE, 2) + " mol" + sep + (nSame ? "identique ici" : "non conservée") : "Σ n = " + V.fx(mo.nNow, 2) + " mol", end ? (nSame ? D.INK : V.LIM) : D.INK],
                  [y2, mob ? "MASSE" : "EN MASSE", end ? (mob ? S.fmt(mo.tot, 2) + " → " + S.fmt(mo.Sm, 2) + " g" : gm(mo.tot) + " → " + gm(mo.Sm)) + sep + "conservée" : "Σ m = " + gm(mo.Sm), end ? D.GREEN : D.INK],
                  [y3, mob ? "GAZ" : "EN VOLUME DE GAZ (20 °C)", end ? S.fmt(SvI, 1) + " → " + S.fmt(SvE, 1) + " L" + sep + (vSame ? "identique ici" : "non conservé") : "Σ V = " + V.fx(mo.vNow, 1) + " L", end ? (vSame ? D.INK : V.LIM) : D.INK]];
      rows.forEach(function(r){ var ttw = D.tw(ctx, r[1], 13, 800), vs = end ? 15 : 13; while (vs > 12 && D.tw(ctx, r[2], vs, 800) + 16 + ttw + 40 > W) vs -= 0.5;
        D.T(ctx, r[1], 24, r[0] + 15, {s:13, w:800, c:D.MUT, a:"left"}); D.tag(ctx, r[2], W - 22, r[0] + 15, {s:vs, c:r[3], a:"right"}); });
      /* ligne 1 : entités et quantité de matière ; une molécule ne change jamais de taille : elle part le long de la flèche, ou en arrive */
      var mY = y1 + 30, mH = 44, aY = mY + mH / 2;
      sp.forEach(function(s, si){
        var cx = cols[si], k0 = s.co, gc = Math.ceil(Math.sqrt(k0 * 1.4)), gr = Math.ceil(k0 / gc), sz = V.size(s.f), bw = (cw - 18) / gc, bh2 = mH / gr, rr = Math.min(9.5, bw / (2 * sz + 0.6), bh2 / (2 * sz + 0.6)), amt = s.r ? (1 - st.p) * k0 : st.p * k0;
        for (var j = 0; j < k0; j++){ var cI = j % gc, rI = Math.floor(j / gc), nInRow = Math.min(gc, k0 - rI * gc), mx = cx + (cI - (nInRow - 1) / 2) * bw, my = mY + (rI + 0.5) * bh2 + (mH - gr * bh2) / 2;
          var wx = Math.sin(st.T * 1.3 + j + si) * 1.2, wy = Math.cos(st.T * 1.1 + j * 2 + si) * 1.2, rot = 0.2 * Math.sin(st.T * 0.7 + j), f;
          if (s.r){ f = D.clamp(j + 1 - amt, 0, 1);
            if (f > 0) ghost(ctx, s.f, mx, my, rr, dk);
            if (f < 1){ var e2 = D.ease(f); ctx.save(); ctx.globalAlpha = 1 - Math.pow(f, 3); V.draw(ctx, D, s.f, D.lerp(mx + wx, xArr - 10, e2), D.lerp(my + wy, aY, e2), rr, rot); ctx.restore(); } }
          else { f = D.clamp(amt - j, 0, 1);
            if (f < 1) ghost(ctx, s.f, mx, my, rr, dk);
            if (f > 0){ var e3 = D.ease(f); ctx.save(); ctx.globalAlpha = Math.min(1, f * 3); V.draw(ctx, D, s.f, D.lerp(xArr + 10, mx + wx, e3), D.lerp(aY, my + wy, e3), rr, rot); ctx.restore(); } } }
        if (si < ns - 1 && si !== nr - 1) D.T(ctx, "+", cx + cw / 2, aY, {s:15, w:800, c:D.MUT});
        D.T(ctx, V.term(s.co, s.f), cx, y1 + 86, {s:mob ? 13 : 14, w:800, c:D.INK});
        D.T(ctx, V.fx(s.n, 2) + " mol", cx, y1 + 104, {s:fit(ctx, V.fx(s.nF, 2) + " mol", 14, cw - 6), w:800, c:D.BLUE});
      });
      D.T(ctx, "→", xArr, mY + mH / 2, {s:20, w:800, c:D.MUT});
      /* ligne 2 : chaque espèce sur sa balance (même flacon pour toutes), barre ∝ masse */
      sp.forEach(function(s, si){
        var cx = cols[si], tight = cw < 68, bw2 = Math.min(cw - (tight ? 3 : 8), 84), baseY = y2 + R2 - 24, bodyH = 34, panY = baseY - bodyH - 5, fw = Math.min(46, cw * 0.56), fh = Math.min(78, R2 - 24 - bodyH - 5 - 30);
        flask(ctx, s, cx, panY - 2, fw, fh, s.mF > 0 ? s.m / s.mF : 0, dk);
        D.shadow(ctx, cx, baseY + 2, bw2 * 0.55, 3, 0.2);
        ctx.fillStyle = D.lin(ctx, cx - bw2 * 0.42, 0, cx + bw2 * 0.42, 0, [[0, "#9aa4b1"], [0.45, "#f2f4f7"], [1, "#8b95a2"]]); ctx.fillRect(cx - 2, panY, 4, 6); ctx.beginPath(); ctx.ellipse(cx, panY, bw2 * 0.42, 4.5, 0, 0, 6.2832); ctx.fill();
        D.box(ctx, cx - bw2 / 2, baseY - bodyH, bw2, bodyH, "#e9edf2", 6);
        var li = tight ? 2 : 4; D.lcd(ctx, cx - bw2 / 2 + li, baseY - bodyH + 5, bw2 - 2 * li, bodyH - 10, lcd(s.m, narrow), fit(ctx, "00,0 g", 14, bw2 - 2 * li - 12));
        var bl = bw2 - 8, fr = mo.tot > 0 ? s.m / mo.tot : 0;
        ctx.fillStyle = dk ? "rgba(140,170,210,.18)" : "#e3e8ef"; D.rr(ctx, cx - bl / 2, baseY + 7, bl, 6, 3); ctx.fill();
        ctx.fillStyle = s.r ? "#5f6b7a" : D.GREEN; D.rr(ctx, cx - bl / 2, baseY + 7, Math.max(fr > 0 ? 3 : 0, bl * fr), 6, 3); ctx.fill();
      });
      D.T(ctx, "→", xArr, y2 + R2 * 0.45, {s:20, w:800, c:D.MUT});
      /* ligne 3 : seringues à gaz */
      var vmax = 0; sp.forEach(function(s){ if (s.gas) vmax = Math.max(vmax, s.nF * VM); });
      sp.forEach(function(s, si){
        var cx = cols[si], swd = Math.min(36, cw * 0.5), shh = R3 - 70, sty = y3 + 42;
        if (!s.gas){ var lb = state(s.f) + " (pas un gaz)", ls = [lb], lf = 13;
          if (D.tw(ctx, lb, 13, 700) > cw - 8){ ls = [state(s.f), "(pas un gaz)"]; if (D.tw(ctx, ls[1], 13, 700) > cw - 2) lf = 12;
            if (D.tw(ctx, ls[1], 12, 700) > cw - 2) ls = (state(s.f) === "en solution" ? ["en", "solution"] : [state(s.f)]).concat(["(pas un", "gaz)"]); }
          ls.forEach(function(t, q){ D.T(ctx, t, cx, sty + shh / 2 + (q - (ls.length - 1) / 2) * 16, {s:lf, w:700, c:D.MUT}); }); return; }
        syringe(ctx, s, cx, sty, shh, swd, vmax > 0 ? s.v / vmax : 0, dk);
        D.T(ctx, V.fx(s.v, 1) + " L", cx, y3 + R3 - 13, {s:14, w:800, c:"#0e7f96"});
      });
      D.T(ctx, "→", xArr, y3 + R3 * 0.5, {s:20, w:800, c:D.MUT});
      if (st.hint && !demo.on && !st.play) D.T(ctx, mob ? "↔ glisse : la réaction avance" : "↔ glisse : la réaction avance · touche une colonne", W / 2, y2 + 35, {s:13, w:700, c:D.MUT});
      /* lectures */
      var smr = 0, smp = 0, snr = 0, snp = 0; sp.forEach(function(s){ if (s.r){ smr += s.mF; snr += s.nF; } else { smp += s.mF; snp += s.nF; } });
      ro.set(0, S.fmt(smr, 1) + " g"); ro.set(1, S.fmt(smp, 1) + " g"); ro.set(2, S.fmt(snr, 2) + " mol"); ro.set(3, S.fmt(snp, 2) + " mol");
      if (st.sel >= 0 && st.sel < ns){ var s = sp[st.sel];
        nt.set("<b>" + C4.sub(s.f) + "</b>, quantité " + (s.r ? "consommée" : "formée") + " : n = " + s.co + " × ξ = " + s.co + " × " + S.fmt(mo.x, 2) + " = " + S.fmt(s.nF, 2) + " mol ; M = " + S.fmt(s.M, 1) + " g/mol ; m = n × M = " + S.fmt(s.mF, 2) + " g" + (s.gas ? " ; V = n × V<sub>m</sub> = " + S.fmt(s.nF, 2) + " × 24 = " + S.fmt(s.nF * VM, 1) + " L (20 °C, 1 atm)." : " ; " + state(s.f) + " : pas de volume de gaz."), "ok"); }
      else nt.set("La masse se conserve (" + S.fmt(smr, 1) + " g de réactifs, " + S.fmt(smp, 1) + " g de produits)." + (Math.abs(snr - snp) > 1e-9 ? " Mais le nombre de moles change : " + S.fmt(snr, 2) + " → " + S.fmt(snp, 2) + " mol." : " Ici le nombre de moles ne change pas, mais ce n'est pas une règle."), "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.play){ st.p = Math.min(1, st.p + dt / TR); if (st.p >= 1) st.play = false; }
      else if (demo.on){ st.t += dt; var t = st.t;
        st.p = t < T0 ? 0 : t < T0 + TR ? D.ease((t - T0) / TR) : 1;
        if (t > T0 + TR + T1){ st.t = 0; st.p = 0; st.di = (st.di + 1) % SEQ.length; rx.set(SEQ[st.di]); st.sel = -1; } }
      render();
    });
    lp.play();
  }
});

/* ---------- c4-c05-lavoisier : erlenmeyer sur la balance, fermé ou ouvert (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c05-lavoisier", ch:"c05", tag:"Expérience",
  titre:"La balance de Lavoisier : où est passée la masse ?",
  resume:"Un erlenmeyer posé sur une balance : bouché, la masse affichée ne bouge pas pendant la réaction ; débouché, la balance monte ou descend parce qu'un gaz entre ou sort. La masse totale, elle, se conserve.",
  but:"Regarde la réaction dans l'erlenmeyer bouché : la balance garde la même valeur, et la courbe m(t) reste plate. Retire le bouchon (touche-le, ou choisis « Ouvert ») et recommence : le dioxygène de l'air entre ou le dioxyde de carbone s'échappe, et l'affichage change. Choisis l'expérience et la masse du solide ; touche l'erlenmeyer pour relancer la réaction.",
  aRetenir:"Dans un système fermé, la masse totale est constante (loi de Lavoisier). Dans un système ouvert, la balance peut indiquer plus (un gaz de l'air a été capté) ou moins (un gaz s'est échappé).",
  piege:"« La masse a disparu » ou « la masse a augmenté » signifie en réalité qu'un gaz est parti ou arrivé sans être pesé. Modèle simplifié : la balance pèse tout (erlenmeyer et bouchon : 150,00 g ; acide : 60,00 g) ; fermé, l'erlenmeyer contient assez de dioxygène pour la réaction. Ne fais pas cette expérience toi-même : un gaz formé dans un flacon bouché le met sous pression.",
  build:function(k, S){
    var D = LABC, V = C4V, MF = 150, MA = 60;
    var c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return 600; });
    function stop(){ demo.stop(); }
    var X = {
      mg:{nom:"Magnésium qui brûle : 2 Mg + O₂ → 2 MgO", eq:"2 Mg + O_2 → 2 MgO", fn:function(m){ return {gain:m / 24 * 16, gas:"O2"}; }, dur:3.2, sol:"Mg", prod:"MgO"},
      fe:{nom:"Laine d'acier qui rouille : 4 Fe + 3 O₂ → 2 Fe₂O₃ (équation simplifiée, durée accélérée)", eq:"4 Fe + 3 O_{2} → 2 Fe_{2}O_{3}", fn:function(m){ return {gain:m / 56 * 0.75 * 32, gas:"O2"}; }, dur:5, sol:"Fe", prod:"Fe2O3"},
      caco3:{nom:"Calcaire + acide : CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂", eq:"CaCO_{3} + 2 HCl → CaCl_{2} + H_{2}O + CO_{2}", fn:function(m){ return {gain:-m / 100 * 44, gas:"CO2"}; }, dur:4.2, sol:"CaCO3", prod:"CaCl2"}
    };
    var ex = k.select("Expérience", Object.keys(X).map(function(x){ return [x, X[x].nom]; }), "mg", function(){ stop(); st.p = 0; st.run = true; });
    var m = k.slider("Masse du solide de départ", 1, 10, 0.5, 2.5, "g", function(){ stop(); st.p = 0; st.run = true; });
    var cl = k.seg("Flacon", [["ouvert","Ouvert"],["ferme","Fermé"]], "ferme", function(){ stop(); st.p = 0; st.run = true; });
    var demo = D.demo(k, function(){ st.di = 0; ex.set("mg"); cl.set("ferme"); st.p = 0; st.run = true; st.hold = 0; st.wait = 0.6; });
    var ro = k.readouts(["Balance au début", "Balance à la fin", "Variation"]);
    var nt = k.note("", "");
    var SEQ = [["mg", "ferme"], ["mg", "ouvert"], ["caco3", "ferme"], ["caco3", "ouvert"], ["fe", "ferme"], ["fe", "ouvert"]];
    var st = {p:0, run:true, wait:0.6, hold:0, di:0, T:0, hint:true}, G = {};
    var rq = C4.rnd(17), PT = []; for (var i = 0; i < 16; i++) PT.push({u:rq(), v:rq(), a:rq() * 6.28, w:0.5 + rq(), ph:rq() * 6.28});
    function fx(v){ return V.fx(v, 2); }
    /* masses affichées : arrondies au centième, et la variation calculée à partir d'elles */
    function vals(){ var e = X[ex.value], r = e.fn(m.value), open = cl.value === "ouvert", isCa = ex.value === "caco3";
      var base = V.rd(MF + m.value + (isCa ? MA : 0), 2), gas = V.rd(Math.abs(r.gain), 2), sg = r.gain > 0 ? 1 : -1, fin = V.rd(base + (open ? sg * gas : 0), 2), now = V.rd(base + (open ? sg * gas * st.p : 0), 2);
      return {e:e, r:r, open:open, isCa:isCa, base:base, gas:gas, sg:sg, fin:fin, now:now, dm:V.rd(now - base, 2)}; }
    c.pointer(function(type, p){
      var g = G.f; if (!g) return;
      var onNeck = Math.abs(p.x - g.cx) < g.nw * 0.9 + 10 && p.y > g.top - 30 && p.y < g.top + g.nh * 0.6, onBody = !onNeck && p.y > g.top && p.y < g.bot && Math.abs(p.x - g.cx) < g.fb / 2;
      var onPlug = G.plug && p.x > G.plug[0] - 6 && p.x < G.plug[0] + G.plug[2] + 6 && p.y > G.plug[1] - 6 && p.y < G.plug[1] + G.plug[3] + 6;
      if (type === "move"){ c.cv.style.cursor = onNeck || onBody || onPlug ? "pointer" : "default"; return; }
      if (type !== "down") return;
      if (onNeck || onPlug){ stop(); st.hint = false; cl.set(cl.value === "ferme" ? "ouvert" : "ferme"); st.p = 0; st.run = true; st.wait = 0.3; k.redraw(); }
      else if (onBody){ stop(); st.hint = false; st.p = 0; st.run = true; st.wait = 0.2; }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), v = vals(), e = v.e, open = v.open, isCa = v.isCa, p = st.p, i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : la masse lue sur la balance ---- */
      var hh = 70; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "m = " + fx(v.now) + " g", 26, 36, {s:mob ? 26 : 29, w:800, c:D.INK, a:"left"});
      var small = !open ? (mob ? "bouché : rien n'entre ni ne sort" : "bouché : rien n'entre ni ne sort, la masse ne change pas") : isCa ? (mob ? "ouvert : le CO₂ s'échappe" : "ouvert : le CO₂ formé s'échappe dans l'air") : (mob ? "ouvert : le O₂ de l'air est capté" : "ouvert : le O₂ de l'air entre et se fixe sur le solide");
      D.T(ctx, small, 26, 62, {s:13, w:600, c:D.MUT, a:"left"});
      var dTxt = "Δm = " + (v.dm > 0 ? "+" : "") + fx(v.dm) + " g";
      D.tag(ctx, dTxt, W - 24, 36, {s:15, c:v.dm === 0 ? D.GREEN : v.dm > 0 ? "#a85f0a" : D.RED, a:"right"});
      /* ---- scène ---- */
      var sy = 90, by3 = H - 10 - 84, sh = by3 - 10 - sy; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var bench = sy + sh - 18;
      ctx.fillStyle = dk ? "rgba(120,150,190,.10)" : D.lin(ctx, 0, bench, 0, sy + sh, [[0, "#e4e8ee"], [1, "#d5dbe3"]]); ctx.fillRect(11, bench, W - 22, sy + sh - bench - 1);
      D.line(ctx, [[11, bench], [W - 11, bench]], dk ? "rgba(160,190,230,.25)" : "#c3cbd6", 1.2);
      D.T(ctx, open ? "erlenmeyer ouvert" : "erlenmeyer bouché", 24, sy + 17, {s:13, w:800, c:open ? "#a85f0a" : D.GREEN, a:"left"});
      /* balance */
      var bw = Math.min(372, W * 0.8), bcx = W / 2, bx = bcx - bw / 2, bh = 80, bby = bench - bh;
      D.shadow(ctx, bcx, bench + 2, bw * 0.55, 7, 0.28);
      ctx.fillStyle = D.lin(ctx, 0, bby, 0, bby + 14, [[0, "#f6f8fa"], [1, "#dfe4ea"]]); ctx.beginPath(); ctx.moveTo(bx + 12, bby); ctx.lineTo(bx + bw - 12, bby); ctx.lineTo(bx + bw, bby + 14); ctx.lineTo(bx, bby + 14); ctx.closePath(); ctx.fill();
      D.box(ctx, bx, bby + 14, bw, bh - 14, "#e9edf2", 6);
      var lw = Math.min(200, bw * 0.6), lh = 40, lx = bcx - lw / 2, ly = bby + 14 + (bh - 14 - lh) / 2;
      D.lcd(ctx, lx, ly, lw, lh, fx(v.now) + " g", mob ? 24 : 27);
      var pr = bw * 0.46, panY = bby - 7;
      ctx.fillStyle = D.lin(ctx, bcx - pr, 0, bcx + pr, 0, [[0, "#9aa4b1"], [0.4, "#f2f4f7"], [1, "#8b95a2"]]); ctx.beginPath(); ctx.ellipse(bcx, panY, pr, 8, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke();
      /* erlenmeyer : col et base en ellipse, verre fin avec liseré clair */
      var fb = Math.min(196, W * 0.43), fbot = panY - 3, fh = Math.min(240, fbot - sy - 110), ftop = fbot - fh, nw = fb * 0.25, nh = fh * 0.24, cx = bcx, shY = ftop + nh, ebr = fb * 0.5, eby = 7;
      G.f = {cx:cx, top:ftop, bot:fbot, fb:fb, nw:nw, nh:nh};
      function hwAt(y){ return y <= shY ? nw / 2 : nw / 2 + (fb / 2 - nw / 2) * (y - shY) / (fbot - eby - shY); }
      function path(){ ctx.beginPath(); ctx.moveTo(cx - nw / 2, ftop); ctx.lineTo(cx - nw / 2, shY); ctx.lineTo(cx - fb / 2 + 6, fbot - eby - 10); ctx.quadraticCurveTo(cx - fb / 2, fbot - eby, cx - fb / 2 + 8, fbot - eby + 2); ctx.ellipse(cx, fbot - eby, ebr - 8, eby, 0, Math.PI, 0, true); ctx.quadraticCurveTo(cx + fb / 2, fbot - eby, cx + fb / 2 - 6, fbot - eby - 10); ctx.lineTo(cx + nw / 2, shY); ctx.lineTo(cx + nw / 2, ftop); ctx.closePath(); }
      D.shadow(ctx, cx, fbot + 1, fb * 0.5, 5, 0.25);
      ctx.save(); path(); ctx.clip();
      ctx.fillStyle = dk ? "rgba(150,185,230,.07)" : D.lin(ctx, cx - fb / 2, 0, cx + fb / 2, 0, [[0, "rgba(205,222,238,.5)"], [0.5, "rgba(246,249,252,.3)"], [1, "rgba(200,218,236,.5)"]]); ctx.fillRect(cx - fb / 2, ftop, fb, fh);
      var liqTop = fbot - fh * 0.3, mgBurn = ex.value === "mg" && p > 0 && p < 1;
      if (mgBurn){ var gx0 = cx - fb * 0.56 * 0.3 + fb * 0.56 * 0.6 * (1 - p), gy0 = fbot - 27;
        D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, gx0, gy0, 10, 110, [[0, dk ? "rgba(0,0,0,.4)" : "rgba(30,40,55,.42)"], [0.5, dk ? "rgba(0,0,0,.2)" : "rgba(30,40,55,.2)"], [1, "rgba(30,40,55,0)"]]); ctx.fillRect(cx - fb / 2, ftop, fb, fh); }); }
      if (isCa){
        ctx.fillStyle = D.lin(ctx, 0, liqTop, 0, fbot, [[0, dk ? "rgba(110,160,220,.35)" : "rgba(170,205,235,.65)"], [1, dk ? "rgba(80,130,200,.45)" : "rgba(130,180,225,.75)"]]); ctx.fillRect(cx - fb / 2, liqTop, fb, fbot - liqTop);
        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(cx, liqTop, hwAt(liqTop) - 1, 4, 0, 0, 6.2832); ctx.fill();
        var rr = C4.rnd(3), sc = Math.max(0.15, 1 - 0.85 * p) * Math.sqrt(m.value / 2.5);
        D.raw(ctx, function(){ for (var q = 0; q < 7; q++){ var mx = cx + (rr() - 0.5) * fb * 0.6, msz = (6 + rr() * 6) * Math.min(1.5, sc); ctx.fillStyle = D.lin(ctx, mx - msz, fbot - 8 - msz * 1.4, mx + msz, fbot - 8, [[0, "#ffffff"], [1, "#c9cfd6"]]); ctx.beginPath(); ctx.moveTo(mx - msz, fbot - 7); ctx.lineTo(mx - msz * 0.6, fbot - 7 - msz * 1.2); ctx.lineTo(mx + msz * 0.7, fbot - 7 - msz); ctx.lineTo(mx + msz, fbot - 7); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.stroke(); } });
        if (p > 0 && p < 1){ for (i = 0; i < 26; i++){ var bu = (st.T * (0.9 + (i % 5) * 0.12) + i / 26) % 1, bxp = cx + Math.sin(i * 2.7) * fb * 0.3 + Math.sin(st.T * 3 + i) * 2, byp = fbot - 10 - bu * (fbot - 10 - liqTop); ctx.strokeStyle = dk ? "rgba(220,235,255,.7)" : "rgba(40,70,110,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(bxp, byp, 1.6 + (i % 3) * 0.7, 0, 6.2832); ctx.stroke(); } }
      } else {
        var dw = fb * 0.56, dy = fbot - 9;
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, dy - 12, 0, dy, [[0, "#f3efe8"], [1, "#cfc6b8"]]); ctx.beginPath(); ctx.moveTo(cx - dw / 2, dy - 12); ctx.lineTo(cx + dw / 2, dy - 12); ctx.quadraticCurveTo(cx + dw * 0.42, dy, cx + dw * 0.3, dy); ctx.lineTo(cx - dw * 0.3, dy); ctx.quadraticCurveTo(cx - dw * 0.42, dy, cx - dw / 2, dy - 12); ctx.closePath(); ctx.fill(); });
        if (ex.value === "mg"){
          var rib = 1 - p; if (rib > 0.02) D.raw(ctx, function(){ ctx.strokeStyle = "#8d97a3"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); for (var q = 0; q <= 20; q++){ var t = q / 20 * rib; var xx = cx - dw * 0.3 + t * dw * 0.6, yy = dy - 16 - Math.sin(t * 14) * 5; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); });
          if (p > 0.02) D.raw(ctx, function(){ ctx.fillStyle = "#fbfbf8"; ctx.beginPath(); ctx.ellipse(cx, dy - 13, dw * 0.34 * Math.min(1, p * 1.3), 5 * Math.min(1, p * 1.3), 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.15)"; ctx.lineWidth = 1; ctx.stroke(); });
          if (mgBurn){ var fx0 = cx - dw * 0.3 + dw * 0.6 * (1 - p), fy0 = dy - 18, fl = 1 + 0.07 * Math.sin(st.T * 23) + 0.04 * Math.sin(st.T * 37);
            /* fumée blanche de MgO : taches pleines et floues */
            D.raw(ctx, function(){ for (var q = 0; q < 11; q++){ var su = (st.T * 0.3 + q / 11) % 1, smy = fy0 - 8 - su * (open ? fh * 0.95 : fh * 0.6), rr2 = 9 + su * 16; if (!open && smy < shY + 16) smy = shY + 16 + (q % 4) * 5;
              var sx2 = cx + Math.sin(q * 2.3 + st.T * 0.8) * (6 + su * 30), al = (0.5 - 0.15 * su) * Math.min(1, su * 6);
              ctx.fillStyle = D.rad(ctx, sx2, smy, 0, rr2, [[0, "rgba(252,252,250," + al.toFixed(3) + ")"], [0.6, "rgba(250,250,248," + (al * 0.6).toFixed(3) + ")"], [1, "rgba(250,250,248,0)"]]); ctx.beginPath(); ctx.arc(sx2, smy, rr2, 0, 6.2832); ctx.fill(); } });
            /* halo chaud, cœur blanc éclatant, étincelles */
            D.raw(ctx, function(){
              ctx.fillStyle = D.rad(ctx, fx0, fy0, 0, 56 * fl, [[0, "rgba(255,244,208,1)"], [0.3, "rgba(255,240,196,.85)"], [0.65, "rgba(255,240,200,.28)"], [1, "rgba(255,244,208,0)"]]); ctx.beginPath(); ctx.arc(fx0, fy0, 56 * fl, 0, 6.2832); ctx.fill();
              ctx.fillStyle = D.rad(ctx, fx0, fy0, 0, 16 * fl, [[0, "#ffffff"], [0.72, "#ffffff"], [1, "rgba(255,255,255,0)"]]); ctx.beginPath(); ctx.arc(fx0, fy0, 16 * fl, 0, 6.2832); ctx.fill();
              for (var q2 = 0; q2 < 7; q2++){ var su2 = (st.T * 1.7 + q2 / 7) % 1, an = -2.6 + q2 * 0.62 + Math.sin(q2 * 5.1) * 0.2, d0 = 12 + su2 * 34, ex2 = fx0 + Math.cos(an) * d0, ey2 = fy0 + Math.sin(an) * d0 + su2 * su2 * 18;
                ctx.globalAlpha = 1 - su2; ctx.strokeStyle = "#fff6cf"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(ex2 - Math.cos(an) * 5, ey2 - Math.sin(an) * 5); ctx.lineTo(ex2, ey2); ctx.stroke();
                ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ex2, ey2, 1.3, 0, 6.2832); ctx.fill(); }
              ctx.globalAlpha = 1; }); }
          if (!open && p >= 1) D.raw(ctx, function(){ ctx.fillStyle = "rgba(240,240,236,.25)"; ctx.fillRect(cx - fb / 2, shY, fb, fbot - shY); });
        } else {
          var rc = [Math.round(D.lerp(135, 168, p)), Math.round(D.lerp(140, 82, p)), Math.round(D.lerp(148, 40, p))], col = "rgb(" + rc.join(",") + ")";
          D.raw(ctx, function(){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; var rw = C4.rnd(11); for (var q = 0; q < 60; q++){ var a0 = rw() * 6.28, r0 = rw() * dw * 0.32, x1 = cx + Math.cos(a0) * r0, y1 = dy - 22 + Math.sin(a0) * r0 * 0.45; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(x1 + (rw() - 0.5) * 30, y1 + (rw() - 0.5) * 16, x1 + (rw() - 0.5) * 24, y1 + (rw() - 0.5) * 12); ctx.stroke(); } });
        }
      }
      /* molécules de gaz dans l'erlenmeyer */
      var gasTop = shY + 12, gasBot = isCa ? liqTop - 10 : fbot - 44, rmol = mob ? 5.5 : 6.5;
      function inside(u, vv){ var y = gasTop + vv * (gasBot - gasTop), hw = hwAt(y) - 14; return [cx + (u - 0.5) * 2 * Math.max(4, hw), y]; }
      var nIn = !isCa ? Math.round(12 * (1 - 0.65 * p) * (open ? 0.5 : 1)) : open ? 0 : Math.round(12 * p);
      for (i = 0; i < nIn; i++){ var q = PT[i], uu = 0.5 + 0.42 * Math.sin(st.T * 0.5 * q.w + q.ph), vv = 0.5 + 0.45 * Math.sin(st.T * 0.4 * q.w + q.ph * 1.7 + 1), pos = inside(uu, vv); V.draw(ctx, D, v.r.gas, pos[0], pos[1], rmol, q.a + st.T * 0.4); }
      ctx.restore();
      /* verre */
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(220,232,248,.25)" : "rgba(255,255,255,.95)"; ctx.lineWidth = 3.5; path(); ctx.stroke(); });
      ctx.strokeStyle = dk ? "#9fb2cc" : "#5b6e86"; ctx.lineWidth = 1.5; path(); ctx.stroke();
      D.line(ctx, [[cx - fb / 2 + 20, fbot - 24], [cx - nw / 2 - 4, shY + 26]], dk ? "rgba(220,235,255,.18)" : "rgba(255,255,255,.9)", 3);
      ctx.strokeStyle = dk ? "#9fb2cc" : "#5b6e86"; ctx.lineWidth = 1.5; ctx.fillStyle = dk ? "rgba(40,55,80,.6)" : "rgba(235,242,250,.9)"; ctx.beginPath(); ctx.ellipse(cx, ftop, nw / 2 + 3, 4, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      /* gaz qui entre ou sort par le col : flèches nettes */
      if (open && p > 0 && p < 1){
        ctx.save(); D.rr(ctx, 10, sy, W - 20, sh, 12); ctx.clip();
        var aCol = isCa ? D.INK : "#c8372d", ph2 = (st.T * 0.9) % 1;
        var arr = isCa ? [[cx - 4, ftop - 8, cx - 58, ftop - 44], [cx + 2, ftop - 8, cx + 6, ftop - 70]] : [[cx - 86, ftop - 58, cx - 10, ftop - 6], [cx - 40, ftop - 72, cx - 4, ftop - 8], [cx - 104, ftop - 20, cx - 16, ftop + 2]];
        arr.forEach(function(A, j){ D.arrow(ctx, A[0], A[1], A[2], A[3], aCol, 2.6, 11); var t = (ph2 + j * 0.33) % 1; V.draw(ctx, D, v.r.gas, D.lerp(A[0], A[2], t), D.lerp(A[1], A[3], t) - 9, rmol * 0.85, j + st.T); });
        var gl = isCa ? "CO_2 qui s'échappe" : "O_2 de l'air", tw = D.tagW(ctx, gl, {s:14});
        D.tag(ctx, gl, Math.max(24 + tw / 2, cx - 60 - tw / 2), ftop - 72, {s:14, c:aCol});
        ctx.restore();
      }
      /* bouchon : caoutchouc gris-brun mat, sur le col ou posé à plat sur le plateau */
      var pw0 = nw + 10, pw1 = nw - 4, ph0 = 24;
      function plug(x, y){ ctx.save(); ctx.translate(x, y); ctx.fillStyle = D.lin(ctx, -pw0 / 2, 0, pw0 / 2, 0, [[0, "#5d544d"], [0.5, "#7a7068"], [1, "#544b45"]]); ctx.beginPath(); ctx.moveTo(-pw0 / 2, -ph0 / 2); ctx.lineTo(pw0 / 2, -ph0 / 2); ctx.lineTo(pw1 / 2, ph0 / 2); ctx.lineTo(-pw1 / 2, ph0 / 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#8a8078"; ctx.beginPath(); ctx.ellipse(0, -ph0 / 2, pw0 / 2, 3.5, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
      if (!open){ plug(cx, ftop + 4); G.plug = [cx - pw0 / 2, ftop - 8, pw0, ph0]; }
      else { var px0 = Math.min(cx + pr - pw0 / 2 - 4, cx + fb / 2 + 8 + pw0 / 2), py0 = panY - ph0 / 2 - 2; ctx.save(); ctx.translate(px0, py0); ctx.scale(1, -1); plug(0, 0); ctx.restore(); G.plug = [px0 - pw0 / 2, py0 - ph0 / 2, pw0, ph0]; }
      /* petite courbe m(t) */
      var gw = mob ? 120 : 150, gh = 84, gx = W - 22 - gw, gy = sy + 30;
      D.card(ctx, gx, gy, gw, gh, {r:8});
      D.T(ctx, "m(t)", gx + 9, gy + 13, {s:13, w:800, c:D.MUT, a:"left"});
      var ax0 = gx + 12, ax1 = gx + gw - 10, ay0 = gy + gh - 12, ay1 = gy + 24, span = Math.max(v.gas, 0.5);
      function GY(mv){ return (ay0 + ay1) / 2 - (mv - v.base) / span * (ay0 - ay1) * 0.42; }
      D.line(ctx, [[ax0, ay1 - 2], [ax0, ay0], [ax1, ay0]], D.rgba(D.INK, 0.45), 1.2);
      D.line(ctx, [[ax0, GY(v.base)], [ax1, GY(v.base)]], D.rgba(D.INK, 0.25), 1, [3, 3]);
      var t0 = ax0 + 6, t1 = ax1 - 6, cur = [], kp = Math.max(0.001, p);
      for (i = 0; i <= 30; i++){ var pp = i / 30 * kp; cur.push([D.lerp(t0, t1, pp), GY(v.base + (open ? v.sg * v.gas * pp : 0))]); }
      D.line(ctx, cur, open ? (isCa ? D.RED : "#a85f0a") : D.GREEN, 2.4);
      var lp2 = cur[cur.length - 1]; ctx.fillStyle = open ? (isCa ? D.RED : "#a85f0a") : D.GREEN; ctx.beginPath(); ctx.arc(lp2[0], lp2[1], 3.5, 0, 6.2832); ctx.fill();
      D.T(ctx, "t", ax1, ay0 + 7, {s:11, w:700, c:D.MUT, a:"right"});
      if (st.hint && !demo.on && !(open && p > 0 && p < 1)) D.T(ctx, open ? "touche le col : reboucher" : "touche le bouchon : l'enlever", 24, sy + 37, {s:13, w:700, c:D.MUT, a:"left"});
      /* ---- bilan de masse ---- */
      D.card(ctx, 10, by3, W - 20, 84);
      var eqs = e.eq, fs = mob ? 14 : 15; while (fs > 12 && D.tw(ctx, eqs, fs, 800) > W - 48) fs -= 0.5;
      D.T(ctx, eqs, W / 2, by3 + 20, {s:fs, w:800, c:D.INK});
      var line2 = isCa ? "CO_2 formé : " + fx(v.gas) + " g · " + (open ? fx(v.base) + " → " + fx(v.fin) + " g" : "il reste dans l'erlenmeyer") : "m(" + e.sol + ") + m(O_2) = m(" + V.f(e.prod) + ") : " + fx(m.value) + " + " + fx(v.gas) + " = " + fx(V.rd(m.value + v.gas, 2)) + " g";
      var fs2 = 14; while (fs2 > 12 && D.tw(ctx, line2, fs2, 700) > W - 44) fs2 -= 0.5;
      if (D.tw(ctx, line2, fs2, 700) > W - 44) line2 = isCa ? "CO_2 formé : " + fx(v.gas) + " g" : fx(m.value) + " g + " + fx(v.gas) + " g de O_2 = " + fx(V.rd(m.value + v.gas, 2)) + " g";
      D.T(ctx, line2, W / 2, by3 + 43, {s:fs2, w:700, c:D.MUT});
      var l3 = open ? (isCa ? (mob ? "la balance perd le gaz parti" : "la balance perd la masse du gaz parti") : (mob ? "la balance gagne le O_2 capté" : "la balance gagne la masse du O_2 capté")) : (mob ? "fermé : la masse se conserve" : "fermé : tout est pesé, la masse totale se conserve");
      var fs3 = 15; while (fs3 > 14 && D.tw(ctx, l3, fs3, 800) > W - 40) fs3 -= 0.5;
      D.T(ctx, l3, W / 2, by3 + 66, {s:fs3, w:800, c:open ? "#a85f0a" : D.GREEN});
      /* lectures */
      ro.set(0, fx(v.base) + " g"); ro.set(1, fx(v.fin) + " g"); ro.set(2, (v.fin - v.base > 0 ? "+" : "") + fx(V.rd(v.fin - v.base, 2)) + " g");
      nt.set((!open ? "Flacon fermé : toute la masse est pesée (verre, bouchon, solides, liquides, gaz). Variation nulle : la masse se conserve." : isCa ? "Flacon ouvert : le CO₂ (" + fx(v.gas) + " g) s'échappe, la balance indique moins. Ce n'est pas une destruction de masse : le gaz est parti." : "Flacon ouvert : le solide capte " + fx(v.gas) + " g de O₂ pris dans l'air. La balance indique plus : le dioxygène est compté dans le solide formé.") + (ex.value === "fe" ? " Rouille : équation simplifiée, durée accélérée." : ""), "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; var e = X[ex.value];
      if (st.wait > 0) st.wait -= dt;
      else if (st.run && st.p < 1){ st.p = Math.min(1, st.p + dt / e.dur); }
      else if (demo.on){ st.hold += dt; if (st.hold > (cl.value === "ferme" ? 1.5 : 2.6)){ st.hold = 0; st.di = (st.di + 1) % SEQ.length; ex.set(SEQ[st.di][0]); cl.set(SEQ[st.di][1]); st.p = 0; st.wait = 0.6; st.run = true; } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c05-combustibles", ch:"c05", tag:"Comparaison",
  titre:"Brûler 1 kg : combien de CO₂ ?",
  resume:"Le combustible brûle sur une balance, la hotte envoie le CO₂ dans un grand ballon à côté d'une personne : 1 kg de méthane donne 2,75 kg de CO₂, soit environ 1 500 L.",
  but:"Choisis un combustible et une masse. Regarde la balance se vider pendant que le ballon de CO₂ se remplit et que l'eau se condense dans le bécher. Glisse le doigt ou la souris sur la scène pour avancer ou reculer la combustion. Les deux rails du bas comparent la masse qui entre (combustible + dioxygène) et celle qui sort (CO₂ + eau).",
  aRetenir:"La masse de CO₂ émise se calcule avec l'équation : m(CO₂) = n(CO₂) · 44 g/mol. Pour 1 kg de carbone pur, on obtient 44/12 ≈ 3,7 kg de CO₂ ; pour 1 kg de méthane, 2,75 kg. Le CO₂ pèse plus que le combustible brûlé car il contient aussi l'oxygène de l'air. La masse se conserve : combustible + dioxygène = CO₂ + eau.",
  piege:"Le carbone ne « disparaît » pas : 12 g de carbone + 32 g de O₂ donnent 44 g de CO₂. La balance baisse parce que les produits sont des gaz qui partent, pas parce que la masse est détruite. Modèle simplifié : on ne montre dans le ballon que le CO₂ (l'eau est condensée, le diazote de l'air n'est pas représenté) ; le volume est calculé à 20 °C avec V<sub>m</sub> = 24 L/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var FU = [["C", "carbone (charbon pur)"], ["CH4", "méthane (gaz naturel)"], ["C3H8", "propane"], ["C4H10", "butane"], ["C2H6O", "éthanol"], ["C6H12O6", "glucose (bilan de la respiration)"]];
    var EQ = {C:{f:1, o:1, co:1, h:0}, CH4:{f:1, o:2, co:1, h:2}, C3H8:{f:1, o:5, co:3, h:4}, C4H10:{f:2, o:13, co:8, h:10}, C2H6O:{f:1, o:3, co:2, h:3}, C6H12O6:{f:1, o:6, co:6, h:6}};
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 580; });
    var fu = k.select("Combustible", FU, "CH4", function(){ st.p = 0; st.hold = 0; });
    var m = k.slider("Masse de combustible", 0.1, 20, 0.1, 1, "kg", function(){ st.p = 0; st.hold = 0; });
    var loopT = k.toggle("Combustion en boucle", true, function(v){ st.auto = v; });
    var ro = k.readouts(["O₂ consommé", "CO₂ émis", "H₂O formée", "Volume de CO₂"]);
    var nt = k.note("", "");
    var st = {p:0, hold:0, auto:true, t:0, scrub:0, dsc:0};
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function per(f){ var q = EQ[f], M = C4.M(f) * q.f; return {o2:q.o * 32 / M, co2:q.co * 44 / M, h2o:q.h * 18 / M}; }
    function eqTxt(f){ var q = EQ[f]; function n(a){ return a > 1 ? a + " " : ""; } return n(q.f) + C4.uni(f) + " + " + n(q.o) + "O₂ → " + n(q.co) + "CO₂" + (q.h ? " + " + n(q.h) + "H₂O" : ""); }
    c.pointer(function(type, p){
      if (type === "move"){ c.cv.style.cursor = "ew-resize"; return; }
      if (type === "down"){ st.sx = p.x; st.sp = st.p; st.scrub = 4; }
      if (type === "drag" && st.sx != null){ st.p = Math.max(0, Math.min(1, st.sp + (p.x - st.sx) / (c.W * .7))); st.hold = 0; st.scrub = 4; }
      if (type === "up") st.sx = null;
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.scrub > 0) st.scrub -= dt;
      else if (st.auto){ if (st.p < 1) st.p = Math.min(1, st.p + dt / 9); else { st.hold += dt; if (st.hold > 2.8){ st.p = 0; st.hold = 0; } } }
      k.redraw();
    });
    function flame(ctx, x, y, h, w, blue){
      var f = 1 + .08 * Math.sin(st.t * 17) + .05 * Math.sin(st.t * 29);
      ctx.save();
      S.draw.glow({ctx:ctx}, x, y - h * .4, h * .9, blue ? "#6aa8ff" : "#ffb347", .22);
      var g = ctx.createLinearGradient(0, y, 0, y - h * f); g.addColorStop(0, blue ? "rgba(70,120,255,.95)" : "rgba(255,140,40,.95)"); g.addColorStop(.5, blue ? "rgba(120,170,255,.8)" : "rgba(255,190,60,.85)"); g.addColorStop(1, "rgba(255,240,180,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 1.1, y - h * .5 * f, x - w * .2 + Math.sin(st.t * 9) * 2, y - h * .8 * f, x, y - h * f); ctx.bezierCurveTo(x + w * .2 + Math.sin(st.t * 11) * 2, y - h * .8 * f, x + w * 1.1, y - h * .5 * f, x + w, y); ctx.closePath(); ctx.fill();
      var g2 = ctx.createLinearGradient(0, y, 0, y - h * .5); g2.addColorStop(0, "rgba(40,90,240,.95)"); g2.addColorStop(1, "rgba(120,170,255,0)"); ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(x, y - h * .18, w * .45, h * .25, 0, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    /* personne de 1,70 m : environ 7,5 têtes, vêtements en volume, visage simple */
    function person(ctx, x, yf, h){
      var hd = h / 7.5, sw = h * .24, hip = yf - h * .48, sh = yf - h * .82;
      V3.shadow(ctx, x, yf, h * .16, h * .025, .35);
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      var gl = ctx.createLinearGradient(x - sw / 2, 0, x + sw / 2, 0); gl.addColorStop(0, "#1f2b40"); gl.addColorStop(.5, "#3d5070"); gl.addColorStop(1, "#1b2538");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(x - sw * .4, hip); ctx.lineTo(x - sw * .36, yf - h * .03); ctx.lineTo(x - sw * .06, yf - h * .03); ctx.lineTo(x, hip + h * .06); ctx.lineTo(x + sw * .06, yf - h * .03); ctx.lineTo(x + sw * .36, yf - h * .03); ctx.lineTo(x + sw * .4, hip); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#141a24"; ctx.beginPath(); ctx.ellipse(x - sw * .25, yf - h * .015, sw * .2, h * .016, 0, 0, 6.2832); ctx.ellipse(x + sw * .25, yf - h * .015, sw * .2, h * .016, 0, 0, 6.2832); ctx.fill();
      var gb = ctx.createLinearGradient(x - sw / 2, 0, x + sw / 2, 0); gb.addColorStop(0, "#1d6553"); gb.addColorStop(.45, "#34977d"); gb.addColorStop(1, "#1a5a4a");
      ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(x - sw * .42, hip + h * .01); ctx.lineTo(x - sw * .5, sh + h * .02); ctx.quadraticCurveTo(x - sw * .5, sh - h * .01, x - sw * .3, sh - h * .015); ctx.lineTo(x + sw * .3, sh - h * .015); ctx.quadraticCurveTo(x + sw * .5, sh - h * .01, x + sw * .5, sh + h * .02); ctx.lineTo(x + sw * .42, hip + h * .01); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#237361"; ctx.lineWidth = sw * .2; ctx.beginPath(); ctx.moveTo(x - sw * .46, sh + h * .02); ctx.lineTo(x - sw * .55, yf - h * .55); ctx.moveTo(x + sw * .46, sh + h * .02); ctx.lineTo(x + sw * .55, yf - h * .55); ctx.stroke();
      ctx.fillStyle = "#e2a882"; [-1, 1].forEach(function(sd){ ctx.save(); ctx.translate(x + sd * sw * .56, yf - h * .52); ctx.rotate(sd * .12); ctx.beginPath(); ctx.ellipse(0, 0, sw * .075, h * .04, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(-sd * sw * .06, -h * .012, sw * .035, h * .016, sd * .5, 0, 6.2832); ctx.fill(); ctx.restore(); });
      ctx.fillRect(x - hd * .16, sh - h * .045, hd * .32, h * .04);
      var hy = yf - h + hd / 2; V3.ball(ctx, x, hy, hd * .48, "#e2a882");
      ctx.fillStyle = "#3a2a20"; ctx.beginPath(); ctx.arc(x, hy - hd * .05, hd * .5, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
      ctx.fillStyle = "#2a2a2a"; ctx.beginPath(); ctx.arc(x - hd * .15, hy + hd * .02, Math.max(.9, hd * .045), 0, 6.2832); ctx.arc(x + hd * .15, hy + hd * .02, Math.max(.9, hd * .045), 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(120,60,40,.6)"; ctx.lineWidth = Math.max(.8, hd * .035); ctx.beginPath(); ctx.moveTo(x - hd * .09, hy + hd * .2); ctx.lineTo(x + hd * .09, hy + hd * .2); ctx.stroke();
      ctx.restore();
    }
    function fuelObj(ctx, f, x, yb, w, rem){
      /* x = centre, yb = dessus du plateau ; renvoie le point où brûle la flamme */
      ctx.save();
      if (f === "C" || f === "C6H12O6"){
        var dw = w * .9, dy = yb - 12, gd = ctx.createLinearGradient(x - dw / 2, 0, x + dw / 2, 0); gd.addColorStop(0, "#7d8796"); gd.addColorStop(.4, "#e3e8ee"); gd.addColorStop(1, "#6c7685");
        var hh = 26 * (.25 + .75 * rem), r = C4.rnd(f.length * 9);
        for (var i = 0; i < 14; i++){ var a = r(), bx = x + (r() - .5) * dw * .7, by = dy - hh * (1 - Math.abs(bx - x) / (dw * .5)) * r(); if (f === "C"){ V3.ball(ctx, bx, by, 6 + 4 * a, "#2b2f36"); if (rem < 1 && rem > 0 && a > .5){ ctx.fillStyle = "rgba(255," + Math.round(90 + 80 * Math.sin(st.t * 5 + i)) + ",20,.8)"; ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, 6.2832); ctx.fill(); } } else { ctx.fillStyle = rem < 1 && rem > 0 ? "#c98b3a" : "#f6f4ee"; ctx.fillRect(bx - 5, by - 5, 10, 10); ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.strokeRect(bx - 5, by - 5, 10, 10); } }
        ctx.fillStyle = gd; ctx.beginPath(); ctx.moveTo(x - dw / 2, dy); ctx.lineTo(x + dw / 2, dy); ctx.lineTo(x + dw * .38, yb); ctx.lineTo(x - dw * .38, yb); ctx.closePath(); ctx.fill();
        ctx.restore(); return {x:x, y:dy - hh * .6, blue:false, w:dw * .13};
      }
      if (f === "C2H6O"){
        var lw = w * .62, lh = w * .55, ly = yb - lh;
        C4.vessel({ctx:ctx}, function(c2){ c2.beginPath(); c2.moveTo(x - lw * .2, ly); c2.lineTo(x - lw * .2, ly + lh * .2); c2.quadraticCurveTo(x - lw / 2, ly + lh * .3, x - lw / 2, ly + lh * .6); c2.quadraticCurveTo(x - lw / 2, yb, x, yb); c2.quadraticCurveTo(x + lw / 2, yb, x + lw / 2, ly + lh * .6); c2.quadraticCurveTo(x + lw / 2, ly + lh * .3, x + lw * .2, ly + lh * .2); c2.lineTo(x + lw * .2, ly); c2.closePath(); }, {x:x - lw / 2, y:ly, w:lw, h:lh}, .65 * (.1 + .9 * rem), "#9fc7f0");
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x - lw * .22, ly - 6, lw * .44, 7); ctx.fillStyle = "#f3ead8"; ctx.fillRect(x - 2, ly - 14, 4, 9);
        ctx.restore(); return {x:x, y:ly - 14, blue:true, w:9};
      }
      /* bouteilles de gaz + brûleur */
      var cw = w * (f === "C4H10" ? .42 : .5), ch = w * (f === "C4H10" ? .7 : 1.0), cx = x - w * .22, col = f === "CH4" ? "#8fa0b6" : f === "C3H8" ? "#d9762b" : "#2f62b8";
      var gc = ctx.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0); gc.addColorStop(0, V3.shade(col, -.35)); gc.addColorStop(.35, V3.shade(col, .4)); gc.addColorStop(1, V3.shade(col, -.45));
      ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(cx - cw / 2, yb); ctx.lineTo(cx - cw / 2, yb - ch + cw * .35); ctx.quadraticCurveTo(cx, yb - ch - cw * .1, cx + cw / 2, yb - ch + cw * .35); ctx.lineTo(cx + cw / 2, yb); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#4c5767"; ctx.fillRect(cx - 5, yb - ch - 4, 10, 10);
      S.draw.text({ctx:ctx}, C4.uni(f), cx, yb - ch * .45, {size:12, color:"#fff", weight:800});
      var bx2 = x + w * .3, bh2 = w * .62;
      ctx.strokeStyle = "#2c3646"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 5, yb - ch + 1); ctx.bezierCurveTo(cx + 30, yb - ch - 10, bx2 - 20, yb - 10, bx2 - 6, yb - 8); ctx.stroke();
      var gbn = ctx.createLinearGradient(bx2 - 6, 0, bx2 + 6, 0); gbn.addColorStop(0, "#6c7685"); gbn.addColorStop(.5, "#dfe5ec"); gbn.addColorStop(1, "#5d6776"); ctx.fillStyle = gbn; ctx.fillRect(bx2 - 5, yb - bh2, 10, bh2); ctx.fillStyle = "#4c5767"; ctx.beginPath(); ctx.ellipse(bx2, yb - 3, 16, 5, 0, 0, 6.2832); ctx.fill();
      ctx.restore(); return {x:bx2, y:yb - bh2, blue:true, w:9};
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, f = fu.value, q = per(f), mm = m.value, p = st.p, mob = W < 460;
      var co2 = mm * q.co2, o2 = mm * q.o2, h2o = mm * q.h2o, V = co2 * 1000 / 44 * 24;
      var topH = mob ? 116 : 108, railH = mob ? 112 : 96, yf = mob ? H - 14 : H - railH - 6, sTop = mob ? topH + railH : topH;
      c.clear();
      var gw = ctx.createLinearGradient(0, 0, 0, yf); gw.addColorStop(0, "#eef3f8"); gw.addColorStop(1, "#d9e2ec"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yf);
      ctx.fillStyle = "rgba(120,140,165,.1)"; for (var yy = topH + 30; yy < yf; yy += 40) ctx.fillRect(0, yy, W, 1);
      var gf = ctx.createLinearGradient(0, yf, 0, H); gf.addColorStop(0, "#b9c2cd"); gf.addColorStop(.05, "#9aa4b1"); gf.addColorStop(1, "#7d8896"); ctx.fillStyle = gf; ctx.fillRect(0, yf, W, H - yf);
      if (mob){ var gr3 = ctx.createLinearGradient(0, topH, 0, topH + railH); gr3.addColorStop(0, "#8f9aa8"); gr3.addColorStop(1, "#7a8594"); ctx.fillStyle = gr3; ctx.fillRect(0, topH, W, railH); }
      /* ----- en haut : kg de CO₂ par kg brûlé, les six combustibles ----- */
      S.draw.panel(c, 8, 6, W - 16, topH - 10, {fill:"rgba(255,255,255,.9)"});
      S.draw.text(c, "kg de CO₂ par kg brûlé", 18, 18, {size:12, color:"#5f6b7a", align:"left"});
      var colW = (W - 32) / 6, base = topH - 30, maxV = 3.67;
      FU.slice().sort(function(a2, b2){ return per(b2[0]).co2 - per(a2[0]).co2; }).forEach(function(x, i){ var v = per(x[0]).co2, on = x[0] === f, bx = 16 + i * colW + colW * .28, bwc = colW * .44, bh = (base - 46) * v / maxV;
        var gg = ctx.createLinearGradient(bx, 0, bx + bwc, 0); var col = on ? "#24775a" : "#9aa5b4"; gg.addColorStop(0, V3.shade(col, .3)); gg.addColorStop(1, V3.shade(col, -.15)); ctx.fillStyle = gg; ctx.fillRect(bx, base - bh, bwc, bh);
        S.draw.text(c, v.toFixed(2).replace(".", ","), bx + bwc / 2, base - bh - 8, {size:12, color:on ? "#1d5e47" : "#5f6b7a", weight:on ? 800 : 700});
        S.draw.text(c, C4.uni(x[0]), bx + bwc / 2, base + 12, {size:mob ? 11.5 : 12, color:on ? "#1d5e47" : "#2c3a4e", weight:800}); });
      ctx.fillStyle = "#c3ccd7"; ctx.fillRect(14, base, W - 28, 1.5);
      /* ----- balance + combustible ----- */
      var zx = mob ? W * .2 : W * .17, bw = Math.min(130, W * (mob ? .34 : .25)), by = yf - 34, rem = 1 - p, burning = p > 0 && p < 1;
      V3.shadow(ctx, zx, yf, bw * .62, 8, .4);
      var gsc = ctx.createLinearGradient(0, by, 0, yf); gsc.addColorStop(0, "#e5eaf0"); gsc.addColorStop(1, "#8994a3"); ctx.fillStyle = gsc; C4.rr(ctx, zx - bw / 2, by + 6, bw, yf - by - 6, 6); ctx.fill();
      ctx.fillStyle = "#b7c0cc"; C4.rr(ctx, zx - bw * .46, by, bw * .92, 8, 3); ctx.fill();
      ctx.fillStyle = "#0b1f17"; C4.rr(ctx, zx - bw * .34, by + 11, bw * .68, 20, 3); ctx.fill();
      S.draw.text(c, S.fmt(mm * rem, mm * rem < 10 ? 2 : 1) + " kg", zx, by + 21.5, {size:13, color:"#7cf0a5", mono:true, weight:600});
      var fl = fuelObj(ctx, f, zx, by, bw, rem);
      if (burning) flame(ctx, fl.x, fl.y, Math.min(fl.blue ? 70 : 54, bw * .45), fl.w + 5, fl.blue);
      /* ----- hotte et tuyau ----- */
      var pipeY = sTop + 26, hx = fl.x, hy = Math.max(pipeY + 30, fl.y - 110), hw = Math.min(64, bw * .45);
      var bkW = Math.min(48, W * .11), bkH = 54, bkX = zx + bw / 2 + 10, bkY = by + 8 - bkH, bkc = bkX + bkW / 2, bagX0 = bkX + bkW + 12;
      var gh = ctx.createLinearGradient(hx - hw, 0, hx + hw, 0); gh.addColorStop(0, "#77818f"); gh.addColorStop(.5, "#e9edf2"); gh.addColorStop(1, "#6a7482");
      ctx.fillStyle = gh; ctx.beginPath(); ctx.moveTo(hx - hw, hy + 30); ctx.lineTo(hx - 9, hy); ctx.lineTo(hx + 9, hy); ctx.lineTo(hx + hw, hy + 30); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 12; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(hx, hy + 2); ctx.lineTo(hx, pipeY); ctx.lineTo(bagX0 + 20, pipeY); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx - 3, hy); ctx.lineTo(hx - 3, pipeY - 3); ctx.lineTo(bagX0 + 20, pipeY - 3); ctx.stroke();
      if (burning) for (var gI = 0; gI < 10; gI++){ var ph = (st.t * .9 + gI / 10) % 1, gx = hx + Math.sin(gI * 2.1 + st.t * 2) * 10 * (1 - ph), gy = fl.y - 40 - ph * (fl.y - 40 - hy - 20); if (gy > hy + 22){ ctx.fillStyle = "rgba(120,130,145," + (.35 * (1 - ph)) + ")"; ctx.beginPath(); ctx.arc(gx, gy, 5 + 6 * ph, 0, 6.2832); ctx.fill(); } }
      /* dioxygène de l'air : molécules O₂ qui entrent dans la flamme */
      if (burning) for (var oI = 0; oI < 3; oI++){ var po = (st.t * .5 + oI / 3) % 1, ox = fl.x - 14 - 34 * (1 - po), oy = fl.y - 6 + (oI % 2) * 9 - 6 * po; ctx.globalAlpha = Math.sin(po * Math.PI); V3.ball(ctx, ox - 5, oy, 6, "#d6392f"); V3.ball(ctx, ox + 5, oy, 6, "#d6392f"); ctx.globalAlpha = 1; }
      ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var o2w = ctx.measureText("O₂ de l'air").width + 12; ctx.restore();
      var o2x = Math.max(8, Math.min(W - 8 - o2w, hx - hw - 4 - o2w)); S.draw.text(c, "O₂ de l'air", o2x + 5, hy + 46, {size:12, color:"#b0302a", bg:"rgba(255,255,255,.85)", align:"left"});
      /* eau condensée : descend du tuyau dans un bécher */
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bkc, pipeY + 4); ctx.lineTo(bkc, bkY - 34); ctx.stroke();
      if (burning && h2o > 0){ var dp = (st.t * 1.6) % 1; ctx.fillStyle = "#3b8fd0"; ctx.beginPath(); ctx.arc(bkc, bkY - 32 + dp * 30, 2.8, 0, 6.2832); ctx.fill(); }
      V3.shadow(ctx, bkc, by + 8, bkW * .65, 4, .35);
      C4.beaker2({ctx:ctx, W:W, H:H}, bkX, bkY, bkW, bkH, h2o > 0 ? .08 + .8 * p * Math.min(1, h2o / Math.max(co2, 1e-9) * 1.3) : 0, "#4aa3df", {ticks:4});
      S.draw.text(c, h2o > 0 ? "H₂O " + S.fmt(h2o * p, h2o * p < 10 ? 2 : 1) + " L" : "pas d'eau", bkc, bkY - 14, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.9)"});
      /* ----- ballon de CO₂ à l'échelle d'une personne : place réservée au volume final ----- */
      var d = Math.pow(6 * (V / 1000) / Math.PI, 1 / 3), dNow = d * Math.pow(Math.max(p, .001), 1 / 3), zoneW = W - bagX0 - 10, avail = yf - pipeY - 60;
      var pxm = Math.min(avail / Math.max(1.8, d * 1.02), (zoneW - 14) / (d + .78));
      st.dsc = st.dsc ? st.dsc + (pxm - st.dsc) * .2 : pxm; pxm = st.dsc;
      var ph2 = 1.7 * pxm, perX = W - 18 - .42 * pxm, bR = dNow * pxm / 2, bcx = bagX0 + d * pxm / 2, bcy = yf - bR - 1;
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(bagX0 + 16, pipeY); ctx.lineTo(bcx, pipeY); ctx.lineTo(bcx, Math.max(pipeY, bcy - bR)); ctx.stroke();
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(15,27,45,.22)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bcx, yf - d * pxm / 2 - 1, d * pxm / 2, 0, 6.2832); ctx.stroke(); ctx.restore();
      person(ctx, perX, yf, ph2);
      if (bR > 1){
        V3.shadow(ctx, bcx, yf, bR * .9, Math.max(3, bR * .12), .35);
        var gB = ctx.createRadialGradient(bcx - bR * .35, bcy - bR * .4, bR * .1, bcx, bcy, bR); gB.addColorStop(0, "rgba(255,255,255,.75)"); gB.addColorStop(.6, "rgba(200,215,228,.45)"); gB.addColorStop(1, "rgba(120,140,160,.55)");
        ctx.fillStyle = gB; ctx.beginPath(); ctx.arc(bcx, bcy, bR, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(80,95,115,.6)"; ctx.lineWidth = 1.5; ctx.stroke();
        var nM = Math.min(26, Math.round(4 + 22 * p)), rr = C4.rnd(5);
        ctx.save(); ctx.beginPath(); ctx.arc(bcx, bcy, Math.max(0, bR - 3), 0, 6.2832); ctx.clip();
        for (var i = 0; i < nM; i++){ var a0 = rr() * 6.2832, r0 = Math.sqrt(rr()) * .78, sp = (rr() - .5) * .5, ang = a0 + st.t * sp, mx = bcx + Math.cos(ang) * r0 * bR, my = bcy + Math.sin(ang) * r0 * bR, sz = Math.max(2.2, Math.min(5, bR / 14)), ta = rr() * 6.28 + st.t * (rr() - .5), sq = Math.cos(ta * .7);
          V3.ball(ctx, mx - Math.cos(ta) * sz * 1.7 * sq, my - Math.sin(ta) * sz * 1.7, sz * .9, "#d6392f"); V3.ball(ctx, mx, my, sz, "#3f4856"); V3.ball(ctx, mx + Math.cos(ta) * sz * 1.7 * sq, my + Math.sin(ta) * sz * 1.7, sz * .9, "#d6392f"); }
        ctx.restore();
        ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(bcx - bR * .45, bcy - bR * .5, bR * .18, bR * .09, -.7, 0, 6.2832); ctx.fill();
      }
      var lbX = Math.max(70, Math.min(W - 74, bcx)), lbY = Math.max(pipeY + 30, yf - Math.max(d * pxm, ph2) - 40);
      S.draw.text(c, "CO₂ : " + S.fmt(co2 * p, co2 * p < 10 ? 2 : 1) + " kg", lbX, lbY, {size:mob ? 17 : 19, color:"#0f1b2d", bg:"rgba(255,255,255,.92)", weight:800});
      S.draw.text(c, "≈ " + grp(V * p) + " L", lbX, lbY + 24, {size:13, color:"#2c3a4e", bg:"rgba(255,255,255,.85)"});
      var scX = perX + ph2 * .17; ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(scX, yf); ctx.lineTo(scX, yf - ph2); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(scX - 4, yf - ph2); ctx.lineTo(scX + 4, yf - ph2); ctx.moveTo(scX - 4, yf - 1); ctx.lineTo(scX + 4, yf - 1); ctx.stroke(); ctx.restore();
      S.draw.text(c, "1,70 m", Math.min(W - 24, scX), yf - ph2 - 12, {size:12, color:"#2c3a4e"});
      /* ----- rails de Lavoisier : ce qui entre, ce qui sort ----- */
      var rx0 = mob ? 10 : 64, rx1 = W - 10, tot = mm + o2, ry = mob ? topH + 8 : yf + 12, rh = 22, gap = mob ? 52 : 44;
      function rail(y, segs, lab, txt){
        if (!mob) S.draw.text(c, lab, 10, y + rh / 2, {size:13, color:"#fff", align:"left", weight:800});
        var xx = rx0;
        segs.forEach(function(sg){ var w = sg[0] / tot * (rx1 - rx0); if (w <= 0) return; ctx.fillStyle = V3.rgba(sg[1], .3); ctx.fillRect(xx, y, w, rh); var gg = ctx.createLinearGradient(0, y, 0, y + rh); gg.addColorStop(0, V3.shade(sg[1], .35)); gg.addColorStop(1, sg[1]); ctx.fillStyle = gg; ctx.fillRect(xx, y, w * p, rh);
          ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.strokeRect(xx, y, w, rh);
          if (w > 40) S.draw.text(c, sg[2], xx + w / 2, y + rh / 2 + .5, {size:13, color:"#fff", weight:800}); xx += w; });
        S.draw.text(c, (mob ? lab + " : " : "") + txt, (rx0 + rx1) / 2, y + rh + 13, {size:13, color:"#fff", weight:700});
      }
      rail(ry, [[mm, "#3b4656", C4.uni(f)], [o2, "#2f6fd0", "O₂"]], "entre", S.fmt(mm, 2) + " + " + S.fmt(o2, 2) + " = " + S.fmt(tot, 2) + " kg");
      rail(ry + gap, [[co2, "#6f7c8a", "CO₂"], [h2o, "#2b98cc", "H₂O"]], "sort", S.fmt(co2, 2) + (h2o ? " + " + S.fmt(h2o, 2) : "") + " = " + S.fmt(co2 + h2o, 2) + " kg");
      S.draw.text(c, eqTxt(f), W / 2, sTop + 8, {size:13, color:"#2c3a4e", bg:"rgba(255,255,255,.85)"});
      ro.set(0, S.fmt(o2, 2) + " kg"); ro.set(1, S.fmt(co2, 2) + " kg"); ro.set(2, S.fmt(h2o, 2) + " kg"); ro.set(3, grp(V) + " L");
      nt.set("1 kg de " + FU.filter(function(x){ return x[0] === f; })[0][1] + " donne " + S.fmt(q.co2, 2) + " kg de CO₂. Pour " + S.fmt(mm, 1) + " kg : n(CO₂) = " + S.fmt(co2 * 1000 / 44, 1) + " mol, soit " + S.fmt(co2, 2) + " kg et " + grp(V) + " L à 20 °C (V = n × 24 L/mol). Eau condensée liquide : " + S.fmt(h2o, 2) + " kg ≈ " + S.fmt(h2o, 2) + " L (bécher et ballon ne sont pas à la même échelle). Les barres du haut comparent les combustibles à masse égale, pas à énergie égale.", "");
    });
    lp.play();
  }
});
