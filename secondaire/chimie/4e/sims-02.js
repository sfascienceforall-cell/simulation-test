/* Chimie 4e · chapitre 2 · La mole et le nombre d'Avogadro */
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
/* ---------- c4-c02-echelle : zoom sur l'échelle des puissances de 10 (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c02-echelle", ch:"c02", tag:"Échelle",
  titre:"Où se range une mole sur l'échelle des grands nombres ?",
  resume:"Un zoom parcourt l'échelle des puissances de 10 : combien d'entités dans n mol, face au nombre d'humains, de grains de sable ou de molécules d'une goutte d'eau ?",
  but:"Regarde le zoom parcourir l'échelle : d'une graduation à la suivante, le nombre est multiplié par 10. Fais glisser l'échelle à la souris (ou règle n) de 10⁻¹⁴ mol à 100 mol, ou touche un repère pour y aller : N = n·N<sub>A</sub> se place parmi des nombres que tu connais. En bas, une entité qui tourne et l'échantillon qui en contient N, avec sa masse m = n·M.",
  aRetenir:"1 mol = 6,02·10²³ entités (N<sub>A</sub>). N = n · N<sub>A</sub>. Une mole est un paquet, comme une douzaine, mais énorme : même une toute petite quantité de matière contient un nombre gigantesque de particules.",
  piege:"Une mole n'est pas une masse : 1 mol d'eau pèse 18 g, 1 mol d'or pèse 197 g. Ce qui est identique, c'est le nombre d'entités.",
  build:function(k, S){
    var D = LABC, V = C4V, NA = 6.02e23, LNA = Math.log10(NA);
    var c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return 600; });
    var SUB = {H2O:{nom:"eau", ent:"molécule", f:"H_{2}O", rho:1, kind:"liq"}, NaCl:{nom:"sel", ent:"paire d'ions", f:"Na⁺ et Cl⁻", rho:2.16, kind:"salt"}, Au:{nom:"or", ent:"atome", f:"Au", rho:19.3, kind:"gold"}, O2:{nom:"dioxygène", ent:"molécule", f:"O_{2}", rho:32 / 24000, kind:"gas"}};
    var sub = k.select("Substance", [["H2O","Eau H₂O (molécules)"],["NaCl","Sel NaCl (unités formulaires)"],["Au","Or Au (atomes)"],["O2","Dioxygène O₂ (molécules)"]], "H2O", function(){ stop(); });
    var lg = k.slider("log₁₀ de n (n = 10 puissance …)", -14, 2, 0.05, 0, "", function(){ stop(); st.trav = null; st.zoom = 0; });
    var demo = D.demo(k, function(){ st.di = 0; st.hold = 0; st.trav = null; st.zt = null; st.zoom = 0; lg.set(0); });
    var ro = k.readouts(["n", "N = n·N<sub>A</sub>", "Masse m", "Repère le plus proche"]);
    var nt = k.note("", "ok");
    /* repères : exposant (log₁₀ du nombre), libellé, nom court (vue d'ensemble), valeur, dessin, couleur */
    var MK = [
      {e:Math.log10(8e9), nm:["humains", "sur Terre"], sh:"humains", v:"8·10⁹", ic:"people", col:"#0e7f96", txt:"humains sur Terre"},
      {e:Math.log10(4e13), nm:["cellules d'un", "corps humain"], sh:"cellules", v:"4·10¹³", ic:"cell", col:"#6236c4", txt:"cellules d'un corps humain"},
      {e:Math.log10(4.35e17), nm:["secondes depuis", "le Big Bang"], sh:"secondes", v:"4,4·10¹⁷", ic:"clock", col:"#b45309", txt:"secondes depuis le Big Bang"},
      {e:Math.log10(7.5e18), nm:["grains de sable", "sur Terre"], sh:"grains de sable", v:"7,5·10¹⁸", ic:"sand", col:"#8a5a12", txt:"grains de sable sur Terre"},
      {e:Math.log10(0.05 / 18 * NA), nm:["molécules d'une", "goutte d'eau"], sh:"goutte", v:"1,7·10²¹", ic:"drop", col:"#1a5fa8", txt:"molécules d'eau dans une goutte"},
      {e:LNA, nm:["1 mole"], sh:"1 mole", v:"6,02·10²³", ic:"mole", col:"#c8372d", txt:"entités dans 1 mole"}
    ];
    /* démo : la mole, on redescend aux humains, on remonte repère par repère, puis vue d'ensemble de toute l'échelle */
    var STEPS = [{go:5, d:0, h:2.6}, {go:0, d:2.2, h:1.5}, {go:1, d:1.6, h:1.5}, {go:2, d:1.6, h:1.5}, {go:3, d:1.2, h:1.5}, {go:4, d:1.6, h:1.5}, {go:5, d:1.6, h:2.0}, {zoom:1, d:1.5, h:2.6}, {zoom:0, d:1.2, h:0.6}];
    var st = {di:0, hold:0, trav:null, zt:null, zoom:0, T:0, drag:null, hint:true}, G = {};
    function stop(){ demo.stop(); }
    function go(to, dur){ st.trav = {from:lg.value, to:Math.max(-14, Math.min(2, to)), t:0, dur:dur || 1.4}; }
    function fmtSig(x, sg){ if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))); if (e < -2 || e > 4) return C4.sciU(x, 2); return S.fmt(x, Math.max(0, sg - 1 - e)); }
    function fmtN(x){ return x >= 0.01 && x < 1000 ? fmtSig(x, 3) : C4.sciU(x, 2); }
    function fmtM(g){ return g >= 1000 ? fmtSig(g / 1000, 3) + " kg" : g >= 0.01 ? fmtSig(g, 3) + " g" : C4.sciU(g, 2) + " g"; }
    function fmtV(v, kind){ if (kind === "gas" && v >= 1000) return fmtSig(v / 1000, 3) + " L"; var u = kind === "liq" || kind === "gas" ? " mL" : " cm³"; return v >= 0.01 ? fmtSig(v, 3) + u : C4.sciU(v, 2) + u; }
    c.pointer(function(type, p){
      var inScene = G.sy && p.y > G.sy && p.y < G.sy + G.sh, inOv = G.ov && p.y > G.ov.y - 16 && p.y < G.ov.y + 14 && p.x > G.ov.x0 - 10 && p.x < G.ov.x1 + 10;
      var hit = -1; (G.ic || []).forEach(function(q){ if (Math.abs(p.x - q.x) < q.r && Math.abs(p.y - q.y) < q.r) hit = q.i; });
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : hit >= 0 || inOv ? "pointer" : inScene ? "grab" : "default"; return; }
      if (type === "down"){
        if (inOv){ stop(); st.hint = false; st.zoom = 0; go((G.ov.e0 + (p.x - G.ov.x0) / (G.ov.x1 - G.ov.x0) * (G.ov.e1 - G.ov.e0)) - LNA, 0.9); return; }
        if (inScene){ stop(); st.hint = false; st.trav = null; st.zt = null; st.drag = {x:p.x, lg:lg.value, moved:false, hit:hit}; }
      }
      if (type === "drag" && st.drag){ if (Math.abs(p.x - st.drag.x) > 4) st.drag.moved = true; if (st.drag.moved){ st.zoom = 0; lg.set(Math.max(-14, Math.min(2, st.drag.lg - (p.x - st.drag.x) / G.pd))); k.redraw(); } }
      if (type === "up" && st.drag){ if (!st.drag.moved && st.drag.hit >= 0){ st.zoom = 0; go(MK[st.drag.hit].e - LNA, 1.1); } st.drag = null; }
    });
    /* ---- petits dessins plats des repères ---- */
    function icon(ctx, kind, x, y, s, col){
      ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
      if (kind === "people"){
        [[-0.3, 0.85], [0.3, 0.85], [0, 1]].forEach(function(q){ var px = x + q[0] * s, sc = q[1], hr = s * 0.12 * sc, top = y - s * 0.3 * sc + (1 - sc) * s * 0.2;
          ctx.fillStyle = D.lin(ctx, px - s * 0.14, 0, px + s * 0.14, 0, [[0, D.shade(col, sc < 1 ? 0.25 : 0.1)], [1, D.shade(col, -0.2)]]);
          ctx.beginPath(); ctx.arc(px, top, hr, 0, 6.2832); ctx.fill();
          D.rr(ctx, px - s * 0.14 * sc, top + hr + s * 0.03, s * 0.28 * sc, s * 0.42 * sc, s * 0.1 * sc); ctx.fill(); });
      } else if (kind === "cell"){
        ctx.fillStyle = D.rgba(col, 0.16); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, s * 0.47, s * 0.38, -0.25, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = D.lin(ctx, x - s * 0.1, y - s * 0.15, x + s * 0.2, y + s * 0.15, [[0, D.shade(col, 0.3)], [1, D.shade(col, -0.15)]]); ctx.beginPath(); ctx.arc(x + s * 0.06, y - s * 0.02, s * 0.15, 0, 6.2832); ctx.fill();
        ctx.fillStyle = D.rgba(col, 0.45); [[-0.26, 0.1, 0.07], [-0.12, -0.2, 0.05], [0.28, 0.12, 0.06]].forEach(function(o){ ctx.beginPath(); ctx.ellipse(x + o[0] * s, y + o[1] * s, o[2] * s * 1.4, o[2] * s, 0.5, 0, 6.2832); ctx.fill(); });
      } else if (kind === "clock"){
        var r = s * 0.38, cy = y + s * 0.06;
        ctx.fillStyle = D.shade(col, -0.1); D.rr(ctx, x - s * 0.07, cy - r - s * 0.16, s * 0.14, s * 0.1, 2); ctx.fill(); ctx.fillRect(x - s * 0.03, cy - r - s * 0.07, s * 0.06, s * 0.08);
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * 0.07); ctx.beginPath(); ctx.arc(x, cy, r, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = D.rgba(col, 0.6); ctx.lineWidth = 1.5; for (var i = 0; i < 12; i++){ var a = i / 12 * 6.2832; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78); ctx.lineTo(x + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9); ctx.stroke(); }
        var ha = st.T * 1.2; ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x + Math.sin(ha) * r * 0.7, cy - Math.cos(ha) * r * 0.7); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, cy, 2.5, 0, 6.2832); ctx.fill();
      } else if (kind === "sand"){
        ctx.fillStyle = D.lin(ctx, 0, y - s * 0.3, 0, y + s * 0.35, [[0, "#f2d08a"], [1, "#c9953f"]]);
        ctx.beginPath(); ctx.moveTo(x - s * 0.52, y + s * 0.32); ctx.quadraticCurveTo(x - s * 0.18, y - s * 0.32, x + s * 0.04, y - s * 0.26); ctx.quadraticCurveTo(x + s * 0.3, y - s * 0.18, x + s * 0.52, y + s * 0.32); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(120,80,20,.45)"; var rr = C4.rnd(7); for (var j = 0; j < 22; j++){ var u = rr() * 2 - 1, hgt = (1 - Math.abs(u)) * 0.55, gx = x + u * s * 0.44, gy = y + s * 0.3 - rr() * hgt * s; ctx.beginPath(); ctx.arc(gx, gy, 1.2, 0, 6.2832); ctx.fill(); }
      } else if (kind === "drop"){
        var dr = s * 0.3, dcy = y + s * 0.12;
        ctx.fillStyle = D.rad(ctx, x - dr * 0.4, dcy - dr * 0.4, dr * 0.1, dr * 1.4, [[0, "#9ccaf5"], [0.6, "#3d8fdc"], [1, "#1a5fa8"]]);
        ctx.beginPath(); ctx.moveTo(x, y - s * 0.46); ctx.bezierCurveTo(x + dr * 0.35, dcy - dr * 1.2, x + dr, dcy - dr * 0.55, x + dr, dcy); ctx.arc(x, dcy, dr, 0, Math.PI); ctx.bezierCurveTo(x - dr, dcy - dr * 0.55, x - dr * 0.35, dcy - dr * 1.2, x, y - s * 0.46); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.ellipse(x - dr * 0.38, dcy - dr * 0.2, dr * 0.14, dr * 0.3, 0.3, 0, 6.2832); ctx.fill();
      } else if (kind === "mole"){
        var bw = s * 0.62, bh = s * 0.72, bx = x - bw / 2, by = y - bh / 2 + s * 0.04;
        ctx.fillStyle = D.lin(ctx, 0, by + bh * 0.45, 0, by + bh, [[0, "rgba(120,175,228,.7)"], [1, "rgba(60,130,210,.8)"]]); ctx.fillRect(bx + 2, by + bh * 0.45, bw - 4, bh * 0.55 - 2);
        ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 3, by - 2); ctx.lineTo(bx, by + 2); ctx.lineTo(bx, by + bh - 3); ctx.quadraticCurveTo(bx, by + bh, bx + 3, by + bh); ctx.lineTo(bx + bw - 3, by + bh); ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 3); ctx.lineTo(bx + bw, by); ctx.stroke();
      }
      ctx.restore();
    }
    function sample(ctx, kind, x, yb, L){
      ctx.save();
      if (kind === "liq"){ var w = L * 0.8, h = L, bx = x - w / 2, by = yb - h;
        ctx.fillStyle = D.lin(ctx, 0, by + h * 0.3, 0, yb, [[0, "rgba(120,175,228,.75)"], [1, "rgba(55,125,205,.85)"]]); ctx.fillRect(bx + 1.5, by + h * 0.3, w - 3, h * 0.7 - 1.5);
        ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = Math.max(1.2, Math.min(2, L / 25)); ctx.beginPath(); ctx.moveTo(bx - 2, by - 1); ctx.lineTo(bx, by + 2); ctx.lineTo(bx, yb); ctx.lineTo(bx + w, yb); ctx.lineTo(bx + w, by); ctx.stroke();
      } else if (kind === "salt"){
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb - L * 0.55, 0, yb, [[0, "#ffffff"], [1, "#d7dde5"]]); ctx.beginPath(); ctx.moveTo(x - L * 0.55, yb); ctx.quadraticCurveTo(x - L * 0.2, yb - L * 0.62, x, yb - L * 0.58); ctx.quadraticCurveTo(x + L * 0.25, yb - L * 0.55, x + L * 0.55, yb); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); });
      } else if (kind === "gold"){
        var gw = L, gh = L * 0.42;
        ctx.fillStyle = D.lin(ctx, x - gw / 2, 0, x + gw / 2, 0, [[0, "#9c7414"], [0.45, "#f7dc7a"], [1, "#a87d16"]]);
        ctx.beginPath(); ctx.moveTo(x - gw / 2, yb); ctx.lineTo(x - gw * 0.34, yb - gh); ctx.lineTo(x + gw * 0.34, yb - gh); ctx.lineTo(x + gw / 2, yb); ctx.closePath(); ctx.fill();
      } else {
        var r = L / 2, cy = yb - r - L * 0.12;
        ctx.fillStyle = D.rad(ctx, x - r * 0.35, cy - r * 0.4, r * 0.1, r, [[0, "rgba(255,255,255,.9)"], [0.5, "rgba(170,205,240,.55)"], [1, "rgba(90,140,200,.6)"]]);
        ctx.beginPath(); ctx.arc(x, cy, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,100,160,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "rgba(60,100,160,.8)"; ctx.beginPath(); ctx.moveTo(x, cy + r); ctx.lineTo(x - 3, cy + r + 5); ctx.lineTo(x + 3, cy + r + 5); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    /* libellé sur plaque blanche : le pointillé passe dessous */
    function plate(ctx, lines, x, y0, dk){
      var w = 0; lines.forEach(function(l){ w = Math.max(w, D.tw(ctx, l[0], l[1], 800)); });
      var h = lines.reduce(function(a, l){ return a + l[1] + 3; }, 0) + 6;
      if (dk) D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x - w / 2 - 6, y0 - 4, w + 12, h, 6); ctx.fillStyle = "rgba(22,36,58,.95)"; ctx.fill(); ctx.restore(); });
      else { ctx.save(); D.rr(ctx, x - w / 2 - 6, y0 - 4, w + 12, h, 6); ctx.fillStyle = "rgba(255,255,255,.96)"; ctx.fill(); ctx.restore(); }
      var y = y0 + 2; lines.forEach(function(l){ y += l[1] / 2 + 1; D.T(ctx, l[0], x, y, {s:l[1], w:l[3] || 700, c:l[2]}); y += l[1] / 2 + 2; });
      return {w:w + 12, h:h};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var n = Math.pow(10, lg.value), N = n * NA, e = lg.value + LNA, sb = SUB[sub.value], M = C4.M(sub.value), m = n * M, Vol = m / sb.rho, z = D.ease(st.zoom);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : N, et entre quelles puissances de 10 il se range ---- */
      var hh = 70, p10 = Math.floor(e + 1e-9), de = /^[aeiouéo]/.test(sb.nom) ? "d'" + sb.nom : "de " + sb.nom;
      D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "N = " + C4.sciU(N, 2) + (mob ? "" : " entités"), 26, 10 + 27, {s:mob ? 23 : 27, w:800, c:D.INK, a:"left"});
      D.T(ctx, "dans n = " + fmtN(n) + " mol " + de + " · N = n × N_A", 26, 10 + 54, {s:13, w:600, c:D.MUT, a:"left"});
      var pt = mob ? "10" + C4.supU(p10) + " à 10" + C4.supU(p10 + 1) : "entre 10" + C4.supU(p10) + " et 10" + C4.supU(p10 + 1);
      D.tag(ctx, pt, W - 24, 10 + 27, {s:15, c:D.BLUE, a:"right"});
      /* ---- scène : l'échelle zoomée ---- */
      var sy = 90, sh = 350; G.sy = sy; G.sh = sh;
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var spanN = mob ? 6 : 7, span = D.lerp(spanN, 17.5, z), ec = D.lerp(e, 17.5, z), pd = (W - 20) / span, cx = W / 2, ry = sy + 290; G.pd = pd;
      function X(v){ return cx + (v - ec) * pd; }
      ctx.save(); D.rr(ctx, 10, sy, W - 20, sh, 12); ctx.clip();
      D.T(ctx, "1 graduation = × 10", 24, sy + 17, {s:W < 340 ? 11.5 : 13, w:800, c:"#a85f0a", a:"left"});
      if (st.hint && !demo.on) D.T(ctx, mob ? "↔ glisse l'échelle" : "↔ fais glisser l'échelle", W - 24, sy + 17, {s:13, w:700, c:D.MUT, a:"right"});
      /* aiguille : la valeur actuelle de N */
      var xn = X(e);
      D.line(ctx, [[xn, sy + 32], [xn, ry]], D.rgba(D.BLUE, 0.6), 2, [5, 4]);
      D.tag(ctx, "N", xn, sy + 18, {s:13, c:D.BLUE});
      /* règle logarithmique */
      var v0 = Math.floor(ec - span / 2) - 1, v1 = Math.ceil(ec + span / 2) + 1, every = pd < 34 ? 3 : 1;
      D.line(ctx, [[10, ry], [W - 10, ry]], D.INK, 2);
      for (var v = v0; v <= v1; v++){
        if (v < 8 || v > 27) continue;
        var xv = X(v);
        D.line(ctx, [[xv, ry - 9], [xv, ry + 9]], D.INK, 2);
        if (pd > 30) for (var q = 2; q <= 9; q++){ var xq = X(v + Math.log10(q)); D.line(ctx, [[xq, ry - (q === 5 ? 6 : 4)], [xq, ry + (q === 5 ? 6 : 4)]], D.rgba(D.INK, 0.45), 1); }
        var lw = D.tw(ctx, "10" + C4.supU(v), 13, 800);
        if (v % every === 0 && xv - lw / 2 > 14 && xv + lw / 2 < W - 14) D.T(ctx, "10" + C4.supU(v), xv, ry + 21, {s:13, w:800, c:D.MUT});
      }
      /* repères : rangée du haut (libellé au-dessus) et rangée du bas (libellé dessous) ; icône et libellé apparaissent ensemble */
      var s0 = D.lerp(mob ? 52 : 56, 34, z), near = 0, dn = 99, full = z > 0.5; G.ic = [];
      var items = [];
      MK.forEach(function(mk, j){
        var x = X(mk.e), d = Math.abs(e - mk.e); if (d < dn){ dn = d; near = j; }
        var lines = full ? [[mk.sh, 13, D.MUT]] : mk.nm.map(function(t){ return [t, 13, D.MUT]; }).concat([["≈ " + mk.v, 15, mk.col, 800]]);
        var w = 0; lines.forEach(function(l){ w = Math.max(w, D.tw(ctx, l[0], l[1], 800)); }); w += 12;
        var lx = D.clamp(x, 16 + w / 2, W - 16 - w / 2), off = Math.abs(lx - x), al = full ? 1 : D.clamp((w / 2 - 6 - off) / 14, 0, 1) * D.clamp((Math.min(x, W - x) - 10) / 14, 0, 1);
        if (al <= 0.01) return;
        var h = lines.reduce(function(a, l){ return a + l[1] + 3; }, 0) + 6, top = j % 2 === 0, iy = top ? sy + 120 : sy + 180, py = top ? iy - s0 * 0.66 - 4 - h : iy + s0 * 0.66 + 6;
        items.push({mk:mk, j:j, x:x, iy:iy, al:al, lines:lines, lx:lx, py:py, h:h, top:top, hit:d < 0.06 && !full});
      });
      items.forEach(function(it){ ctx.save(); ctx.globalAlpha = it.al; var ly = it.top ? it.iy + s0 / 2 + 4 : it.py + it.h + 2; D.line(ctx, [[it.x, ly], [it.x, ry - 2]], D.rgba(it.mk.col, 0.6), 1.4, [3, 3]); ctx.fillStyle = it.mk.col; ctx.beginPath(); ctx.arc(it.x, ry, 4.5, 0, 6.2832); ctx.fill(); ctx.restore(); });
      items.forEach(function(it){
        ctx.save(); ctx.globalAlpha = it.al;
        if (it.hit){ D.glow(ctx, it.x, it.iy, s0 * 0.95, it.mk.col, 0.22); ctx.strokeStyle = it.mk.col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(it.x, it.iy, s0 * 0.64, 0, 6.2832); ctx.stroke(); }
        icon(ctx, it.mk.ic, it.x, it.iy, s0, it.mk.col);
        plate(ctx, it.lines, it.lx, it.py + 4, dk);
        ctx.restore();
        G.ic.push({x:it.x, y:it.iy, r:s0 * 0.7, i:it.j});
      });
      /* aiguille : marque sur la règle */
      ctx.fillStyle = D.BLUE; ctx.beginPath(); ctx.moveTo(xn, ry + 1); ctx.lineTo(xn - 7, ry - 11); ctx.lineTo(xn + 7, ry - 11); ctx.closePath(); ctx.fill();
      D.glow(ctx, xn, ry, 16, D.BLUE, 0.25);
      /* chute de la démo : 1 mole, comparée aux grains de sable */
      if (Math.abs(lg.value) < 0.02 && z < 0.03){
        var ratio = N / 7.5e18, rtxt = S.fmt(Math.round(ratio / 1000) * 1000, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        /* la plaque se pose à droite du libellé voisin (goutte d'eau) sans le rogner, et reste dans le cadre */
        var t1 = "≈ " + rtxt + " fois les grains", t2 = "de sable sur Terre", fc = 14, lft = 14;
        items.forEach(function(it){ if (it.top && it.lx < cx){ var wi = 0; it.lines.forEach(function(l){ wi = Math.max(wi, D.tw(ctx, l[0], l[1], 800)); }); lft = Math.max(lft, it.lx + wi / 2 + 10); } });
        while (fc > 11 && Math.max(D.tw(ctx, t1, fc, 800), D.tw(ctx, t2, fc, 800)) + 12 > W - 14 - lft) fc -= 0.5;
        var wc = Math.max(D.tw(ctx, t1, fc, 800), D.tw(ctx, t2, fc, 800)) + 12;
        plate(ctx, [[t1, fc, D.INK, 800], [t2, fc, D.INK, 800]], D.clamp(W / 2 + (mob ? 30 : 40), lft + wc / 2, W - 14 - wc / 2), sy + 40, dk);
      }
      if (full) D.tag(ctx, "toute l'échelle : de 10⁹ à 10²⁶", cx, sy + 260, {s:13, c:D.BLUE});
      ctx.restore();
      /* vue d'ensemble : toute l'échelle, la fenêtre du zoom en surbrillance */
      var ov = {x0:52, x1:W - 56, y:sy + sh - 20, e0:9, e1:26}; G.ov = ov;
      function OX(v){ return ov.x0 + (v - ov.e0) / (ov.e1 - ov.e0) * (ov.x1 - ov.x0); }
      var w0 = Math.max(ov.x0, OX(ec - span / 2)), w1 = Math.min(ov.x1, OX(ec + span / 2));
      ctx.save(); ctx.fillStyle = D.rgba(D.BLUE, dk ? 0.12 : 0.06); ctx.beginPath(); ctx.moveTo(14, ry + 32); ctx.lineTo(W - 14, ry + 32); ctx.lineTo(w1, ov.y - 7); ctx.lineTo(w0, ov.y - 7); ctx.closePath(); ctx.fill(); ctx.restore();
      D.line(ctx, [[ov.x0, ov.y], [ov.x1, ov.y]], D.rgba(D.INK, 0.5), 1.5);
      for (v = ov.e0; v <= ov.e1; v++) D.line(ctx, [[OX(v), ov.y - 2.5], [OX(v), ov.y + 2.5]], D.rgba(D.INK, 0.4), 1);
      MK.forEach(function(mk){ ctx.fillStyle = mk.col; ctx.beginPath(); ctx.arc(OX(mk.e), ov.y, 3, 0, 6.2832); ctx.fill(); });
      ctx.save(); D.rr(ctx, w0, ov.y - 7, w1 - w0, 14, 4); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      D.T(ctx, "10⁹", ov.x0 - 10, ov.y, {s:13, w:700, c:D.MUT, a:"right"}); D.T(ctx, "10²⁶", ov.x1 + 10, ov.y, {s:13, w:700, c:D.MUT, a:"left"});
      /* ---- en bas : une entité, puis l'échantillon ---- */
      var by = sy + sh + 10, bh = H - by - 10; D.card(ctx, 10, by, W - 20, bh);
      D.T(ctx, "de l'entité à l'échantillon", 24, by + 17, {s:13, w:800, c:D.MUT, a:"left"});
      var lr = W < 340 ? 30 : mob ? 40 : 44, lx = 24 + lr + 2, lyy = by + 30 + (mob ? 40 : 44);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, lyy, lr, 0, 6.2832); if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(20,32,52,.9)"; ctx.fill(); }); else { ctx.fillStyle = "#f7f9fc"; ctx.fill(); } ctx.clip();
      var ef = sub.value, es = sub.value === "NaCl" ? 2.1 : V.size(ef), rot = st.T * 0.6;
      if (ef === "NaCl"){ var rq = 0.55 * lr / es; D.ball(ctx, lx - Math.cos(rot) * rq * 0.95, lyy - Math.sin(rot) * rq * 0.95, rq * 0.62, V.col(D, ctx, "Na")); D.ball(ctx, lx + Math.cos(rot) * rq * 0.9, lyy + Math.sin(rot) * rq * 0.9, rq * 1.18, V.col(D, ctx, "Cl")); }
      else V.draw(ctx, D, ef, lx, lyy, 0.55 * lr / es, rot);
      ctx.restore();
      ctx.strokeStyle = dk ? "#8fa3bf" : "#5b6e86"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, lyy, lr, 0, 6.2832); ctx.stroke();
      D.T(ctx, "1 " + sb.ent + " : " + sb.f, 24, by + bh - 13, {s:13, w:700, c:D.MUT, a:"left"});
      var colW = W < 340 ? 104 : mob ? 120 : 140, colX = W - 24 - colW / 2, ax0 = lx + lr + 10, ax1 = W - 24 - colW - 6;
      D.arrow(ctx, ax0, lyy, ax1, lyy, D.BLUE, 2.2, 10);
      D.T(ctx, "× " + C4.sciU(N, 2), (ax0 + ax1) / 2, lyy - 15, {s:W < 340 ? 12 : 15, w:800, c:D.BLUE});
      D.T(ctx, "N = n × N_A", (ax0 + ax1) / 2, lyy + 16, {s:W < 340 ? 12 : 13, w:700, c:D.MUT});
      D.T(ctx, "m = n × M", colX, by + 17, {s:13, w:800, c:D.MUT});
      D.T(ctx, fmtM(m), colX, by + 39, {s:mob ? 17 : 19, w:800, c:D.GREEN});
      var gorgee = sub.value === "H2O" && m > 9 && m < 36;
      if (gorgee) D.T(ctx, "≈ une gorgée", colX, by + 58, {s:13, w:800, c:D.BLUE});
      var L = 44 * Math.cbrt(Vol / 18), Lmax = Math.min(50, bh - (gorgee ? 96 : 82)), syb = by + bh - 30;
      /* moins de 0,1 mm de côté (V < 10⁻⁶ mL) : invisible à l'œil nu ; au-dessus, visible mais trop petit pour le dessin */
      if (Vol < 1e-6) D.T(ctx, "invisible à l'œil nu", colX, syb - 14, {s:13, w:700, c:D.MUT});
      else if (L < 2.5) ["minuscule,", "trop petit pour", "ce dessin"].forEach(function(t, q){ D.T(ctx, t, colX, syb - 34 + q * 16, {s:13, w:700, c:D.MUT}); });
      else sample(ctx, sb.kind, colX, syb, Math.min(Lmax, L));
      D.T(ctx, "V ≈ " + fmtV(Vol, sb.kind) + (L > Lmax ? " (réduit)" : ""), colX, by + bh - 13, {s:13, w:700, c:D.MUT});
      /* ---- lectures et note ---- */
      var mk = MK[near];
      function ro3(x){ return x >= 0.01 && x < 1000 ? fmtSig(x, 3) : S.sci(x, 2); }   /* 3 chiffres significatifs, comme dans le dessin */
      ro.set(0, ro3(n) + " mol"); ro.set(1, S.sci(N, 2)); ro.set(2, ro3(m) + " g"); ro.set(3, mk.txt);
      var nom = sb.nom === "eau" ? "d'eau" : sb.nom === "or" ? "d'or" : "de " + sb.nom;
      nt.set("N vaut environ " + S.sci(N / 7.5e18, 2) + " fois le nombre de grains de sable sur Terre (≈ 7,5·10<sup>18</sup>) et " + S.sci(N / 8e9, 2) + " fois le nombre d'humains. 1 mol " + nom + " pèse " + S.fmt(M, 1) + " g : M = " + S.fmt(M, 1) + " g/mol.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.trav){ st.trav.t += dt / st.trav.dur; lg.set(D.lerp(st.trav.from, st.trav.to, D.ease(st.trav.t))); if (st.trav.t >= 1){ lg.set(st.trav.to); st.trav = null; } }
      else if (st.zt){ st.zt.t += dt / st.zt.dur; st.zoom = D.lerp(st.zt.from, st.zt.to, D.clamp(st.zt.t, 0, 1)); if (st.zt.t >= 1){ st.zoom = st.zt.to; st.zt = null; } }
      else if (demo.on){ st.hold += dt; var sp = STEPS[st.di]; if (st.hold > sp.h){ st.hold = 0; st.di = st.di + 1 >= STEPS.length ? 1 : st.di + 1; var nx = STEPS[st.di];
        if (nx.zoom != null) st.zt = {from:st.zoom, to:nx.zoom, t:0, dur:nx.d}; else go(MK[nx.go].e - LNA, nx.d); } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c02-sacs", ch:"c02", tag:"Classique",
  titre:"Même nombre de particules, masses différentes",
  resume:"Six sacs : à quantité de matière égale, les masses diffèrent ; à masse égale, c'est le nombre de particules qui diffère.",
  but:"Choisis ce qu'on garde identique : la quantité de matière n, ou la masse m. Compte les particules dans chaque sac et compare les masses. Clique sur un sac pour le détailler.",
  aRetenir:"À quantité de matière égale, le nombre d'entités est égal, mais la masse dépend de la masse molaire : m = n · M. À masse égale, c'est le sac de plus petite M qui contient le plus de particules.",
  piege:"« 1 mol d'eau et 1 mol de fer ont la même masse » est faux : 18 g contre 56 g. Et 100 g de chacun ne contiennent pas le même nombre de particules.",
  build:function(k, S){
    var c = k.canvas(350), P = S.draw.palette;
    var subs = [["C","carbone",P.ink],["H2O","eau",P.teal],["Fe","fer","#8a4b2b"],["NaCl","sel",P.violet],["Cu","cuivre",P.orange],["Au","or","#b8860b"]];
    var mode = k.seg("On garde identique", [["n","la quantité de matière n"],["m","la masse m"]], "n", function(v){ nS.el.parentNode.style.display = v === "n" ? "" : "none"; mS.el.parentNode.style.display = v === "m" ? "" : "none"; });
    var nS = k.slider("Quantité de matière n (chaque sac)", 0.1, 3, 0.1, 1, "mol");
    var mS = k.slider("Masse m (chaque sac)", 20, 300, 10, 100, "g");
    mS.el.parentNode.style.display = "none";
    var ro = k.readouts(["N dans chaque sac", "Sac le plus lourd", "Sac le plus léger"]);
    var nt = k.note("", "");
    var st = {sel:-1}, rd = C4.rnd(13), J = []; for (var i = 0; i < 60; i++) J.push([rd(), rd()]);
    c.pointer(function(type, p){ if (type !== "down") return; var bw = (c.W - 16) / 6, i = Math.floor((p.x - 8) / bw); st.sel = (i === st.sel || i < 0 || i > 5) ? -1 : i; k.redraw(); });
    k.draw(function(){
      var byN = mode.value === "n", W = c.W, ctx = c.ctx, bw = (W - 16) / 6, base = 262, small = W < 460;
      var nn = subs.map(function(s){ return byN ? nS.value : mS.value / C4.M(s[0]); });
      var ms = subs.map(function(s, i){ return nn[i] * C4.M(s[0]); }), mmax = Math.max.apply(0, ms);
      C4.bg(c, base + 4);
      var cnt = subs.map(function(s, i){ return byN ? Math.max(1, Math.round(nS.value * 5)) : Math.min(45, Math.max(1, Math.round(nn[i] * 1.8))); });
      subs.forEach(function(s, i){
        var cx = 8 + (i + .5) * bw, sw = bw * .8, h = byN ? Math.max(Math.ceil(cnt[i] / 5) * (small ? 9 : 11) + 30, 34 + 130 * ms[i] / mmax) : 160, top = base - h, tw = sw * .15;
        function path(cx0){ ctx.beginPath(); ctx.moveTo(cx - tw, top); ctx.bezierCurveTo(cx - sw / 2 - 4, top + h * .2, cx - sw / 2, top + h * .55, cx - sw / 2 + 3, base - 7); ctx.quadraticCurveTo(cx - sw / 2 + 5, base, cx - sw / 2 + 14, base); ctx.lineTo(cx + sw / 2 - 14, base); ctx.quadraticCurveTo(cx + sw / 2 - 5, base, cx + sw / 2 - 3, base - 7); ctx.bezierCurveTo(cx + sw / 2, top + h * .55, cx + sw / 2 + 4, top + h * .2, cx + tw, top); ctx.closePath(); }
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; path(); ctx.fillStyle = "#f3ead7"; ctx.fill(); ctx.restore();
        ctx.save(); path(); ctx.clip();
        for (var j = 0; j < cnt[i]; j++){ var col = j % 5, row = Math.floor(j / 5), px = cx - sw * .36 + (col + .5 + (J[j][0] - .5) * .4) * sw * .72 / 5, py = base - 10 - row * (small ? 9 : 11) - J[j][1] * 3; if (py > top + 6) S.draw.dot(c, px, py, small ? 3 : 3.6, s[2]); }
        ctx.restore();
        ctx.lineWidth = st.sel === i ? 3 : 1.6; ctx.strokeStyle = st.sel === i ? P.acc : "#a08a5c"; path(); ctx.stroke();
        S.draw.line(c, cx - tw - 2, top + 4, cx + tw + 2, top + 4, P.red, 3);
        S.draw.label(c, byN ? S.fmt(ms[i], 1) + " g" : S.fmt(nn[i], 2) + " mol", cx, top - 14, {size:small ? 11.5 : 12.5, color:P.ink});
        S.draw.text(c, C4.uni(s[0]), cx, base + 20, {size:small ? 13 : 14.5, color:P.ink, math:true});
        if (!small) C4.t(c, s[1], cx, base + 38, {size:12, color:P.grey, weight:600});
      });
      C4.t(c, byN ? "Chaque sac : même nombre de particules (" + C4.sciU(nS.value * 6.02e23, 2) + ")" : "Chaque sac pèse " + S.fmt(mS.value, 0) + " g : les nombres de particules diffèrent", W / 2, 16, {size:12.5, color:P.acc});
      var iMax = ms.indexOf(mmax), iMin = ms.indexOf(Math.min.apply(0, ms));
      if (byN){ ro.set(0, S.sci(nS.value * 6.02e23, 2)); ro.set(1, subs[iMax][1] + " : " + S.fmt(mmax, 1) + " g"); ro.set(2, subs[iMin][1] + " : " + S.fmt(ms[iMin], 1) + " g"); }
      else { var iN = nn.indexOf(Math.max.apply(0, nn)); ro.set(0, "différent selon le sac"); ro.set(1, subs[iN][1] + " : " + S.sci(nn[iN] * 6.02e23, 2)); ro.set(2, subs[5][1] + " : " + S.sci(nn[5] * 6.02e23, 2)); }
      if (st.sel >= 0){ var q = st.sel; nt.set("<b>" + subs[q][1] + " " + C4.sub(subs[q][0]) + "</b> : M = " + S.fmt(C4.M(subs[q][0]), 1) + " g/mol ; n = " + S.fmt(nn[q], 3) + " mol ; m = n·M = " + S.fmt(ms[q], 1) + " g ; N = " + S.sci(nn[q] * 6.02e23, 2) + " entités.", "ok"); }
      else nt.set(byN ? "Même n, même N : seule la masse change, parce que M change." : "Même masse, mais M différente : n = m / M n'est pas le même, donc le nombre de particules non plus.", "");
    });
  }
});

/* ---------- c4-c02-oleique : la goutte d'acide oléique s'étale sur l'eau saupoudrée (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c02-oleique", ch:"c02", tag:"Expérience",
  titre:"Estimer N_A avec un film d'acide oléique",
  resume:"Une goutte d'une solution très diluée d'acide oléique tombe sur une cuve d'eau saupoudrée de talc : le solvant s'évapore et l'acide s'étale en un disque d'une seule molécule d'épaisseur. On mesure son diamètre, on en déduit l'épaisseur du film, puis un ordre de grandeur du nombre d'Avogadro.",
  but:"On dépose une goutte d'une solution très diluée d'acide oléique ; le solvant s'évapore et il reste une masse m d'acide. Regarde la goutte tomber et le film repousser le talc en s'étalant, puis la règle mesurer le diamètre D du disque : le calcul se déroule ligne par ligne jusqu'à N<sub>A</sub>. Règle la masse d'acide et le diamètre mesuré (curseurs, ou glisse le bord du disque à la souris), touche la cuve pour refaire tomber une goutte, et compare les deux modèles de molécule.",
  aRetenir:"Surface du disque S = π·D²/4. Épaisseur du film e = V / S, avec V = m / ρ. En comptant le volume occupé par une molécule, N = V / V<sub>molécule</sub>, puis N<sub>A</sub> = N / n avec n = m / M. Même avec un modèle grossier, on trouve un ordre de grandeur de 10²² à 10²⁴.",
  piege:"Un modèle trop simple (molécule « cubique ») donne, avec les réglages de départ, un résultat environ 30 fois trop petit : la molécule est longue et mince, pas cubique. Le résultat dépend fortement du diamètre mesuré (puissance 6 dans le modèle cubique). Le talc ne sert qu'à voir le bord du film, qui est invisible.",
  build:function(k, S){
    var D = LABC, V = C4V, RHO = 0.895, MO = 282, NA0 = 6.02e23, KP = 0.5, TRW = 44, TRD = 33;
    var c = k.canvas(600, {studio:true});
    function geo(W){ var mob = W < 520, x0 = 38, tw = W - 2 * x0, pxcm = tw / TRW, dp = TRD * pxcm * KP, sy = 98, ty = sy + 50, sh = 50 + dp + 22 + 30 + 20;
      var y2 = sy + sh + 10, h2 = mob ? 228 : 152; return {mob:mob, x0:x0, tw:tw, pxcm:pxcm, depth:dp, ty:ty, sy:sy, sh:sh, cx:W / 2, cy:ty + dp / 2, y2:y2, h2:h2, H:y2 + h2 + 10}; }
    D.adapt(c, function(w){ return Math.round(geo(w).H); });
    function stop(){ demo.stop(); }
    var m = k.slider("Masse d'acide dans la goutte", 0.02, 0.10, 0.01, 0.05, "mg", function(){ stop(); st.t = REV; st.once = true; });
    var Dm = k.slider("Diamètre du film mesuré", 11, 32, 0.1, 16.7, "cm", function(){ stop(); st.t = REV; st.once = true; });
    var mod = k.seg("Modèle de molécule", [["cube","Cube (arête e)"],["baton","Bâtonnet 0,5 nm × 0,5 nm"]], "baton", function(){ stop(); });
    var demo = D.demo(k, function(){ st.t = 0; st.once = false; st.cyc = 0; mod.set("baton"); });
    var ro = k.readouts(["Épaisseur e", "n d'acide oléique", "N molécules", "N<sub>A</sub> estimé"]);
    var nt = k.note("", "");
    /* chronologie d'une goutte : chute, étalement, mesure de D (4,8 s), puis le calcul ligne par ligne */
    var MEAS = 4.8, STEP = 0.6, NL = 6, REV = MEAS + NL * STEP, CYC = REV + 3.4;
    var st = {t:0, T:0, once:false, cyc:0, drag:false, hint:true}, G = {};
    var rp = C4.rnd(29), PW = []; for (var i = 0; i < 700; i++) PW.push([rp() * 2 - 1, rp() * 2 - 1, 0.8 + rp() * 0.9, rp()]);
    var RING = []; for (i = 0; i < 260; i++) RING.push([rp() * 6.2832, rp(), 0.7 + rp() * 0.8]);
    /* contour du film : courbe lisse fermée (28 points de contrôle, ± 3 %, interpolation de Catmull-Rom périodique) */
    var RK = []; for (i = 0; i < 28; i++) RK.push(1 + (rp() * 2 - 1) * 0.03);
    function rim(th){ var u = ((th / 6.2832) % 1 + 1) % 1 * 28, i0 = Math.floor(u), t = u - i0, p0 = RK[(i0 + 27) % 28], p1 = RK[i0 % 28], p2 = RK[(i0 + 1) % 28], p3 = RK[(i0 + 2) % 28];
      return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t); }
    function eT(x){ return S.fmt(x, x < 1 ? 3 : 2); }   /* e : au moins 3 chiffres significatifs */
    /* toutes les valeurs affichées, chacune calculée à partir des valeurs affichées avant elle */
    function vals(){
      var Dc = V.rd(Dm.value, 1), Sc = Math.round(Math.PI * Dc * Dc / 4), Vc = V.r3(m.value / 1000 / RHO), e0 = Vc / Sc * 1e7, enm = V.rd(e0, e0 < 1 ? 3 : 2), n = V.r3(m.value / 1000 / MO);
      var N = V.r3(mod.value === "cube" ? Vc * 1e21 / Math.pow(enm, 3) : Vc * 1e21 / (enm * 0.25)), NA = V.r3(N / n);
      return {D:Dc, S:Sc, V:Vc, enm:enm, n:n, N:N, NA:NA, pct:Math.round(NA / NA0 * 100), pT:NA / NA0 < 0.01 ? "moins de 1 %" : Math.round(NA / NA0 * 100) + " %"};
    }
    function ph(t){ return {pip:D.clamp(t / 0.9, 0, 1), fall:D.clamp((t - 0.9) / 0.4, 0, 1), spread:D.clamp((t - 1.3) / 2.5, 0, 1), lift:D.clamp((t - 1.6) / 1.0, 0, 1), meas:D.clamp((t - 3.8) / 1.0, 0, 1), line:Math.floor((t - MEAS) / STEP + 1e-6) + 1}; }
    c.pointer(function(type, p){
      var g = G.g; if (!g) return;
      var dx = (p.x - g.cx) / g.pxcm, dy = (p.y - g.cy) / (g.pxcm * KP), rcm = Math.sqrt(dx * dx + dy * dy), R = G.R || 1;
      var inTray = p.x > g.x0 && p.x < g.x0 + g.tw && p.y > g.ty && p.y < g.ty + g.depth, nearEdge = inTray && Math.abs(rcm - R) < Math.max(1.2, R * 0.16) && st.t >= MEAS;
      if (type === "move"){ c.cv.style.cursor = st.drag || nearEdge ? "ew-resize" : inTray ? "pointer" : "default"; return; }
      if (type === "down" && nearEdge){ stop(); st.drag = true; st.hint = false; }
      else if (type === "down" && inTray){ stop(); st.hint = false; st.t = 0; st.once = true; }
      if ((type === "down" || type === "drag") && st.drag){ Dm.set(D.clamp(Math.round(2 * rcm * 10) / 10, 11, 32)); st.t = REV; k.redraw(); }
      if (type === "up") st.drag = false;
    });
    function molecule(ctx, x, yw, enm, sc, cube, a, dk){
      var h = enm * sc;
      if (cube){ var s = h, d = s * 0.28;
        ctx.fillStyle = "#e3a64a"; ctx.fillRect(x - s / 2, yw - s, s, s);
        ctx.fillStyle = "#f3c77c"; ctx.beginPath(); ctx.moveTo(x - s / 2, yw - s); ctx.lineTo(x - s / 2 + d, yw - s - d); ctx.lineTo(x + s / 2 + d, yw - s - d); ctx.lineTo(x + s / 2, yw - s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#b9792a"; ctx.beginPath(); ctx.moveTo(x + s / 2, yw - s); ctx.lineTo(x + s / 2 + d, yw - s - d); ctx.lineTo(x + s / 2 + d, yw - d); ctx.lineTo(x + s / 2, yw); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(90,50,10,.45)"; ctx.lineWidth = 1; ctx.strokeRect(x - s / 2, yw - s, s, s); return; }
      var hr = Math.max(3, 0.25 * sc), segs = D.clamp(Math.round(h / 7), 3, 16), amp = Math.max(1.6, 0.12 * sc);
      ctx.save(); ctx.translate(x, yw); ctx.rotate(a); ctx.translate(-x, -yw);
      ctx.strokeStyle = dk ? "#dfe8f5" : "#4a5566"; ctx.lineWidth = Math.max(1.6, sc * 0.08); ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x, yw - hr);
      for (var j = 1; j <= segs; j++) ctx.lineTo(x + (j % 2 ? amp : -amp), yw - hr - (h - hr) * j / segs);
      if (dk) D.raw(ctx, function(){ ctx.strokeStyle = "#dfe8f5"; ctx.stroke(); }); else ctx.stroke(); D.ball(ctx, x, yw - hr * 0.6, hr, "#d6392f"); ctx.restore();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, g = geo(W), mob = g.mob, dk = D.dk(ctx), v = vals(), P = ph(st.t), cube = mod.value === "cube", i;
      G.g = g; c.clear(); D.bg(ctx, W, H, 24);
      var shown = st.t >= REV - 1e-6, good = v.pct > 50 && v.pct < 200;
      /* ---- carte du haut : N_A, révélé à la fin du calcul ---- */
      var hh = 78; D.card(ctx, 10, 10, W - 20, hh);
      var big = "N_A ≈ " + (shown ? C4.sciU(v.NA, 2) + " mol⁻¹" : "?");
      D.T(ctx, big, 26, 10 + 26, {s:mob ? 23 : 26, w:800, c:D.INK, a:"left"});
      var small = shown ? v.pT + " de 6,02·10²³ mol⁻¹ · modèle " + (cube ? "cube" : "bâtonnet") : P.meas < 1 ? "la goutte s'étale : on va mesurer son diamètre" : st.cyc % 2 && demo.on ? "2ᵉ essai : même film, modèle cube…" : "D mesuré : le calcul se déroule…";
      D.T(ctx, small, 26, 10 + 63, {s:13, w:600, c:D.MUT, a:"left"});
      if (shown){ var verdict = good ? "bon ordre de grandeur" : v.pct < 50 ? "trop petit" : "trop grand", vw = D.tagW(ctx, verdict, {s:14});
        if (D.tw(ctx, big, mob ? 23 : 26, 800) + vw + 56 < W) D.tag(ctx, verdict, W - 24, 10 + 26, {s:14, c:good ? D.GREEN : V.LIM, a:"right"}); }
      /* ---- la cuve, vue en plongée ---- */
      D.card(ctx, 10, g.sy, W - 20, g.sh, {fill:"rgba(255,255,255,.92)"});
      D.T(ctx, mob ? "eau + talc · vue en plongée" : "cuve d'eau saupoudrée de talc · vue en plongée", 24, g.sy + 16, {s:13, w:800, c:D.MUT, a:"left"});
      var x0 = g.x0, ty = g.ty, tw = g.tw, dp = g.depth, wallF = 14, wallB = 14, ins = tw * 0.05;
      /* bac en trapèze : le fond (côté éloigné) est 10 % plus étroit que le bord avant */
      function hwAt(y){ return tw / 2 - ins * D.clamp((ty + dp - y) / dp, 0, 1.2); }
      function water(){ ctx.beginPath(); ctx.moveTo(x0 + ins, ty); ctx.lineTo(x0 + tw - ins, ty); ctx.lineTo(x0 + tw, ty + dp); ctx.lineTo(x0, ty + dp); ctx.closePath(); }
      D.shadow(ctx, g.cx, ty + dp + wallF + 12, tw * 0.55, 7, 0.22);
      D.raw(ctx, function(){
        var ti = ins * 1.1, tt = ty - wallB - 8;
        function outer(yb){ ctx.beginPath(); ctx.moveTo(x0 - 9 + ti + 6, tt); ctx.lineTo(x0 + tw + 9 - ti - 6, tt); ctx.quadraticCurveTo(x0 + tw + 9 - ti, tt, x0 + tw + 9 - ti + 0.6, tt + 6); ctx.lineTo(x0 + tw + 9, yb - 6); ctx.quadraticCurveTo(x0 + tw + 9, yb, x0 + tw + 3, yb); ctx.lineTo(x0 - 3, yb); ctx.quadraticCurveTo(x0 - 9, yb, x0 - 9, yb - 6); ctx.lineTo(x0 - 9 + ti - 0.6, tt + 6); ctx.quadraticCurveTo(x0 - 9 + ti, tt, x0 - 9 + ti + 6, tt); ctx.closePath(); }
        ctx.fillStyle = dk ? "#3a4558" : D.lin(ctx, 0, ty + dp, 0, ty + dp + wallF + 6, [[0, "#e6eaef"], [1, "#b7c0cc"]]); outer(ty + dp + wallF + 6); ctx.fill();
        ctx.fillStyle = dk ? "#4a5568" : "#f4f6f9"; outer(ty + dp + 6); ctx.fill();
        ctx.strokeStyle = dk ? "rgba(200,215,235,.25)" : "rgba(19,35,58,.18)"; ctx.lineWidth = 1; outer(ty + dp + wallF + 6); ctx.stroke();
        ctx.fillStyle = dk ? "#5a6678" : D.lin(ctx, 0, ty - wallB, 0, ty, [[0, "#d9dfe6"], [1, "#bcc6d2"]]); ctx.beginPath(); ctx.moveTo(x0 + ins * 1.1, ty - wallB); ctx.lineTo(x0 + tw - ins * 1.1, ty - wallB); ctx.lineTo(x0 + tw - ins, ty); ctx.lineTo(x0 + ins, ty); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, ty, 0, ty + dp, [[0, "#6b93ae"], [1, "#557c98"]]); water(); ctx.fill();
      });
      /* le film : eau propre, contour un peu irrégulier, rayon réel (cm) qui grandit */
      var Rf = v.D / 2, sp = 1 - Math.pow(1 - P.spread, 3), R = Rf * sp, cx = g.cx, cy = g.cy; G.R = Rf;
      function edge(th, rr){ var r = rr * rim(th); return [cx + Math.cos(th) * r * g.pxcm, cy + Math.sin(th) * r * g.pxcm * KP]; }
      ctx.save(); water(); ctx.clip();
      D.raw(ctx, function(){
        if (R > 0){
          ctx.beginPath(); for (var a = 0; a <= 64; a++){ var q = edge(a / 64 * 6.2832, R); if (a) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.closePath();
          ctx.fillStyle = D.lin(ctx, 0, cy - R * g.pxcm * KP, 0, cy + R * g.pxcm * KP, [[0, "#86abc4"], [1, "#77a0bb"]]); ctx.fill();
          ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.10)"; ctx.beginPath(); ctx.ellipse(cx, cy - R * g.pxcm * KP * 0.45, R * g.pxcm * 0.55, R * g.pxcm * KP * 0.16, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        }
        /* talc : repoussé contre le bord du film, en bourrelet */
        PW.forEach(function(q){
          var py = cy + q[1] * dp / 2, px = cx + q[0] * hwAt(py);
          if (R > 0){ var ex = (px - cx) / g.pxcm, ey = (py - cy) / (g.pxcm * KP), d = Math.sqrt(ex * ex + ey * ey), th = Math.atan2(ey, ex), rr = R * rim(th);
            if (d < rr){ var f = 1 + 0.01 + q[3] * q[3] * 0.06; var pp = edge(th, R * f); px = pp[0]; py = pp[1]; } }
          ctx.fillStyle = "rgba(250,244,222," + (0.6 + q[3] * 0.4) + ")"; ctx.beginPath(); ctx.arc(px, py, q[2], 0, 6.2832); ctx.fill();
        });
        if (R > 0) RING.forEach(function(q){ var pp = edge(q[0], R * (1.008 + q[1] * 0.035)); ctx.fillStyle = "rgba(252,248,232,.85)"; ctx.beginPath(); ctx.arc(pp[0], pp[1], q[2], 0, 6.2832); ctx.fill(); });
      });
      ctx.restore();
      /* pipette : descend, lâche la goutte, remonte hors du cadre */
      ctx.save(); D.rr(ctx, 10, g.sy, W - 20, g.sh, 12); ctx.clip();
      if (P.lift < 1 && P.pip > 0){
        var tipY = cy - 30 - (1 - D.ease(P.pip)) * 60 - D.ease(P.lift) * 240, pw = 12, topY = tipY - 130;
        D.raw(ctx, function(){
          ctx.fillStyle = dk ? "rgba(160,190,230,.25)" : "rgba(235,243,250,.95)"; ctx.beginPath(); ctx.moveTo(cx - pw / 2, topY + 30); ctx.lineTo(cx + pw / 2, topY + 30); ctx.lineTo(cx + pw / 2, tipY - 26); ctx.lineTo(cx + 2, tipY); ctx.lineTo(cx - 2, tipY); ctx.lineTo(cx - pw / 2, tipY - 26); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#7d8da3"; ctx.lineWidth = 1.3; ctx.stroke();
          ctx.fillStyle = "rgba(240,214,120,.8)"; ctx.fillRect(cx - pw / 2 + 2, tipY - 50, pw - 4, 26);
          ctx.fillStyle = D.lin(ctx, cx - 11, 0, cx + 11, 0, [[0, "#9b2c22"], [0.45, "#d65a48"], [1, "#8a2a22"]]); D.rr(ctx, cx - 11, topY, 22, 34, 9); ctx.fill();
        });
        if (P.fall < 1 && P.pip >= 1){ var dyy = tipY + 5 + (cy - tipY - 5) * P.fall * P.fall; D.raw(ctx, function(){ ctx.fillStyle = "rgba(244,214,110,.95)"; ctx.beginPath(); ctx.ellipse(cx, dyy, 3.2, 4.2, 0, 0, 6.2832); ctx.fill(); }); }
      }
      ctx.restore();
      /* règle posée sur le rebord avant, en cm */
      var rY = ty + dp + 6, rL = x0 + 2, rW = tw - 4, rH = 24;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.16)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1; ctx.fillStyle = dk ? "rgba(225,232,240,.94)" : "rgba(252,252,246,.98)"; D.rr(ctx, rL, rY, rW, rH, 3); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; D.rr(ctx, rL, rY, rW, rH, 3); ctx.stroke();
        var nmax = Math.floor((rW - 26) / g.pxcm);
        for (var cm = 0; cm <= nmax; cm++){ var xx = rL + 4 + cm * g.pxcm, big5 = cm % 5 === 0; ctx.strokeStyle = "#2b333d"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xx, rY); ctx.lineTo(xx, rY + (big5 ? 9 : 5)); ctx.stroke();
          if (big5 && cm % (mob ? 10 : 5) === 0 && xx < rL + rW - 34) D.T(ctx, String(cm), xx, rY + 16, {s:12, w:700, c:"#2b333d"}); }
        D.T(ctx, "cm", rL + rW - 6, rY + 16, {s:12, w:800, c:"#2b333d", a:"right"}); });
      /* mesure du diamètre */
      if (P.meas > 0){
        ctx.save(); ctx.globalAlpha = D.ease(P.meas);
        var xl = cx - Rf * rim(Math.PI) * g.pxcm, xr = cx + Rf * rim(0) * g.pxcm, lc = "rgba(255,232,150,.95)";
        D.line(ctx, [[xl, cy], [xl, rY]], lc, 1.6, [4, 3]); D.line(ctx, [[xr, cy], [xr, rY]], lc, 1.6, [4, 3]);
        var ay = ty + dp - 16; D.arrow(ctx, (xl + xr) / 2, ay, xl + 1, ay, "#ffe08a", 2, 8); D.arrow(ctx, (xl + xr) / 2, ay, xr - 1, ay, "#ffe08a", 2, 8);
        D.tag(ctx, "D = " + S.fmt(v.D, 1) + " cm", (xl + xr) / 2, ay - 17, {s:15, c:D.INK});
        ctx.restore();
      }
      var hint = mob ? "↔ glisse le bord du film · touche la cuve" : "↔ glisse le bord du film · touche la cuve : nouvelle goutte", fy2 = g.sy + g.sh - 13;
      if (shown && cube){ var fac = Number((NA0 / v.NA).toPrecision(2)), ft = fac >= 2 ? "≈ " + V.grp(fac) + " fois trop petit : la molécule n'est pas un cube" : "modèle cube", tf = 14; while (tf > 12 && D.tagW(ctx, ft, {s:tf}) > W - 36) tf -= 0.5; D.tag(ctx, ft, W / 2, fy2, {s:tf, c:V.LIM}); }
      else if (!shown && st.cyc % 2 && demo.on) D.tag(ctx, "2ᵉ essai : modèle cube", W / 2, fy2, {s:14, c:D.BLUE});
      else if (st.hint && !demo.on) D.T(ctx, hint, W / 2, fy2 + 2, {s:13, w:700, c:D.MUT});
      else D.T(ctx, "la règle mesure le diamètre D du film", W / 2, fy2 + 2, {s:13, w:700, c:D.MUT});
      /* ---- vue de côté et calcul ---- */
      var y2 = g.y2, h2 = g.h2; D.card(ctx, 10, y2, W - 20, h2);
      var sideW = mob ? W - 20 : (W - 20) * 0.5, sx0 = 24, sx1 = Math.min(10 + sideW - 88, sideW - 20 - D.tw(ctx, eT(v.enm) + " nm", 15, 800));
      /* titre assez court pour laisser passer la barre « 1 nm » la plus longue (44 px) */
      var ttl = ["vue de côté (très agrandie)", "vue de côté (agrandie)", "vue de côté"].filter(function(t){ return 24 + D.tw(ctx, t, 13, 800) + 10 < 10 + sideW - 14 - D.tw(ctx, "1 nm", 13, 700) - 6 - 44; })[0] || "vue de côté";
      D.T(ctx, ttl, 24, y2 + 17, {s:13, w:800, c:D.MUT, a:"left"});
      var sc = D.clamp(46 / v.enm, 3, 44), yw = y2 + 94;   /* e va de 0,28 nm à 11,8 nm : la couche tient toujours sous le titre */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yw, 0, yw + 20, [[0, dk ? "rgba(70,130,200,.55)" : "rgba(120,175,228,.75)"], [1, dk ? "rgba(40,90,160,.45)" : "rgba(80,140,210,.55)"]]); ctx.fillRect(20, yw, 10 + sideW - 30, 20); });
      D.raw(ctx, function(){ D.T(ctx, "eau", 28, yw + 10, {s:13, w:800, c:dk ? "#e8f1ff" : "#1a4f86", a:"left"}); });
      var wmol = cube ? v.enm * sc : 0.5 * sc, serre = !cube && wmol < 6.5, nmol = Math.max(1, Math.floor((sx1 - sx0) / (cube ? wmol + 1 : serre ? 9 : wmol))), mid = (nmol - 1) / 2, vis = Math.max(0, sp);
      for (i = 0; i < nmol; i++){ if (Math.abs(i - mid) > vis * (mid + 0.6)) continue; var xm = sx0 + (i + 0.5) * (sx1 - sx0) / nmol; molecule(ctx, xm, yw, v.enm, sc, cube, Math.sin(st.T * 2.2 + i * 1.7) * 0.05, dk); }
      if (vis > 0.95){
        var topY = yw - v.enm * sc, ax = sx1 + 14;
        D.line(ctx, [[sx1 + 2, topY], [ax + 6, topY]], D.rgba(D.BLUE, 0.6), 1, [3, 3]);
        D.arrow(ctx, ax, yw - 1, ax, topY + 1, D.BLUE, 1.8, 7); D.arrow(ctx, ax, topY + 1, ax, yw - 1, D.BLUE, 1.8, 7);
        var ye = Math.min((yw + topY) / 2, yw - 19); D.T(ctx, "e", ax + 9, ye - 9, {s:15, w:800, c:D.BLUE, a:"left"});
        D.T(ctx, shown || P.line >= 3 ? eT(v.enm) + " nm" : "?", ax + 9, ye + 9, {s:15, w:800, c:D.BLUE, a:"left"});
        if (!cube){ var xa0 = sx0 + (Math.floor(nmol * 0.72) + 0.5) * (sx1 - sx0) / nmol; if (serre) D.T(ctx, "molécules espacées pour la lisibilité", sx0, topY - 12, {s:12, w:700, c:D.MUT, a:"left"}); else { D.T(ctx, "0,5 nm", xa0, topY - 14, {s:13, w:700, c:D.MUT}); D.line(ctx, [[xa0 - wmol / 2, topY - 4], [xa0 + wmol / 2, topY - 4]], D.MUT, 1.4); } }
      }
      var sbx = 10 + sideW - 14 - D.tw(ctx, "1 nm", 13, 700) - 6 - sc; D.line(ctx, [[sbx, y2 + 17], [sbx + sc, y2 + 17]], D.INK, 2); D.T(ctx, "1 nm", sbx + sc + 6, y2 + 17, {s:13, w:700, c:D.MUT, a:"left"});
      /* calcul, ligne par ligne, aligné sur les « = » */
      var L = [["S", "π·D²/4 = " + S.fmt(v.S, 0) + " cm²"], ["V", "m / ρ = " + C4.sciU(v.V, 2) + " cm³"], ["e", "V / S = " + eT(v.enm) + " nm"],
               ["N", (cube ? "V / e³ = " : "V / (e × 0,25 nm²) = ") + C4.sciU(v.N, 2)], ["n", "m / M = " + C4.sciU(v.n, 2) + " mol"], ["N_A", "N / n = " + C4.sciU(v.NA, 2) + " mol⁻¹"]];
      var cx0 = mob ? 24 : 10 + sideW + 10, cy0 = mob ? yw + 24 : y2 + 30, lh = 18, xe = cx0 + 34, nShow = shown ? NL : Math.max(0, Math.min(NL, P.line));
      if (!mob) D.T(ctx, "calcul", cx0, y2 + 17, {s:13, w:800, c:D.MUT, a:"left"});
      L.forEach(function(l, j){
        if (j >= nShow) return;
        var y = cy0 + j * lh + 8, on = true, cur = j === nShow - 1 && !shown, last = j === NL - 1, fs = 14, rt = l[1];
        while (fs > 12 && xe + 12 + D.tw(ctx, rt, fs, 700) > W - 20) fs -= 0.5;
        if (cur || (shown && last)){ ctx.fillStyle = dk ? "rgba(106,168,255,.14)" : "rgba(26,95,168,.08)"; D.rr(ctx, cx0 - 6, y - lh / 2, W - 14 - cx0, lh, 5); ctx.fill(); }
        var col = on ? (last ? D.INK : D.INK) : D.rgba(D.INK, 0.28), w = last ? 800 : 700;
        D.T(ctx, l[0], xe - 6, y, {s:fs, w:w, c:col, a:"right"}); D.T(ctx, "=", xe, y, {s:fs, w:w, c:col});
        D.T(ctx, on ? rt : "…", xe + 8, y, {s:fs, w:w, c:col, a:"left"});
      });
      /* lectures */
      ro.set(0, eT(v.enm) + " nm"); ro.set(1, S.sci(v.n, 3) + " mol"); ro.set(2, S.sci(v.N, 2)); ro.set(3, S.sci(v.NA, 2));
      nt.set((good ? "Bon ordre de grandeur : à un facteur 2 près." : v.pct < 50 ? "Trop petit : ce modèle sous-estime le nombre de molécules (ou le diamètre mesuré est trop petit)." : "Trop grand : le diamètre mesuré ou le modèle surestime N.") + " Ici, D = " + S.fmt(v.D, 1) + " cm, donc S = π·D²/4 = " + S.fmt(v.S, 0) + " cm² ; N<sub>A</sub> estimé : " + v.pT + " de 6,02·10<sup>23</sup> mol<sup>−1</sup>.", good ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (!demo.on || st.once){ if (st.t < REV) st.t = Math.min(REV, st.t + dt); }
      else { st.t += dt; if (st.t > (st.cyc % 2 ? REV + 4.2 : CYC)){ st.cyc++; if (st.cyc % 2){ mod.set("cube"); st.t = MEAS; } else { mod.set("baton"); st.t = 0; } } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c02-souffle", ch:"c02", tag:"Niche",
  titre:"Combien de molécules dans un souffle ?",
  resume:"Souffle dans un ballon : la loupe montre les molécules d'air qui s'agitent, le compteur en annonce des milliers de milliards de milliards. n = V / V_m, puis N = n·N_A.",
  but:"Souffle dans le ballon (bouton) ou étire-le à la main, change la température et le type d'air. La loupe montre la composition, le graphe relie le volume au nombre de molécules.",
  aRetenir:"Pour un gaz : n = V / V<sub>m</sub> (V<sub>m</sub> ≈ 24 L/mol à 20 °C et 1 atm), puis N = n · N<sub>A</sub> (N<sub>A</sub> = 6,02·10<sup>23</sup> mol<sup>−1</sup>). Le nombre de molécules est proportionnel au volume ; à volume égal, il diminue quand la température augmente (le gaz se dilate).",
  piege:"Même un petit volume de gaz contient un nombre énorme de molécules, mais elles sont très espacées : une mole de gaz occupe 24 L, pas un dé à coudre. Et V<sub>m</sub> = 24 L/mol ne vaut qu'à 20 °C et 1 atm : à 37 °C (air expiré chaud), une mole occupe environ 25,4 L.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.62}), g = k.canvas(170), P = S.draw.palette;
    var V = k.slider("Volume d'air dans le ballon", 0.1, 6, 0.05, 0.5, "L");
    var T = k.slider("Température du gaz", 0, 40, 1, 20, "°C");
    var air = k.seg("Air", [["in","Air inspiré"],["ex","Air expiré"]], "in");
    var ro = k.readouts(["V_m à cette température", "Quantité de matière n", "Nombre de molécules N", "Masse d'air", "dont O₂", "dont CO₂"]);
    var nt = k.note("", "");
    var COMP = {in:[["N₂", .78, 28, "#2f56b3"], ["O₂", .21, 32, "#c23a2f"], ["Ar", .01, 40, "#7b3fb0"], ["CO₂", 0.0004, 44, "#3b4656"]],
                ex:[["N₂", .78, 28, "#2f56b3"], ["O₂", .17, 32, "#c23a2f"], ["CO₂", .04, 44, "#3b4656"], ["Ar", .01, 40, "#7b3fb0"]]};
    var blow = null;
    k.button("Souffler (+0,5 L)", function(){ if (V.value < 6) blow = {t:0, from:V.value, to:Math.min(6, V.value + 0.5)}; }, true);
    k.button("Vider le ballon", function(){ V.set(0.1); blow = null; });
    /* molécules de la loupe */
    var rnd = C4.rnd(11), mol = [];
    for (var i = 0; i < 46; i++) mol.push({x:rnd(), y:rnd(), vx:rnd() - .5, vy:rnd() - .5, a:rnd() * 6.28, w:(rnd() - .5) * 4, r:rnd()});
    var lp = k.loop(function(dt){
      var sp = 0.16 * Math.sqrt((T.value + 273) / 293);
      mol.forEach(function(m){ m.x += m.vx * sp * dt; m.y += m.vy * sp * dt; m.a += m.w * dt; if (m.x < 0 || m.x > 1){ m.vx = -m.vx; m.x = Math.max(0, Math.min(1, m.x)); } if (m.y < 0 || m.y > 1){ m.vy = -m.vy; m.y = Math.max(0, Math.min(1, m.y)); } });
      if (blow){ blow.t += dt / 1.1; V.set(Math.round(C4.lerp(blow.from, blow.to, C4.ease(blow.t)) * 100) / 100); if (blow.t >= 1){ V.set(blow.to); blow = null; } }
      k.redraw();
    });
    lp.play();
    function vals(){ var Vm = 24 * (T.value + 273) / 293, n = V.value / Vm, comp = COMP[air.value], M = 0; comp.forEach(function(q){ M += q[1] * q[2]; }); return {Vm:Vm, n:n, N:n * 6.02e23, m:n * M, M:M, comp:comp}; }
    var G = {}, gx = null;
    c.pointer(function(type, p){
      if (!G.r || (type !== "down" && type !== "drag")) return;
      if (type === "down") G.on = Math.abs(Math.hypot(p.x - G.bx, p.y - G.by) - G.r) < 30 || Math.hypot(p.x - G.bx, p.y - G.by) < G.r;
      if (!G.on) return;
      var rr = Math.max(6, Math.hypot(p.x - G.bx, p.y - G.by)), v = 6 * Math.pow(Math.min(1, rr / G.R0), 3);
      blow = null; V.set(Math.round(Math.max(0.1, v) * 20) / 20); k.redraw();
    });
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; blow = null; V.set(Math.round(Math.max(0.1, Math.min(6, gx.ix(p.x))) * 20) / 20); k.redraw(); });
    function molecule(ctx, x, y, a, s, kind, col){
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      function at(dx, r, cc){ var gr = ctx.createRadialGradient(dx - r * .35, -r * .35, r * .1, dx, 0, r); gr.addColorStop(0, "rgba(255,255,255,.85)"); gr.addColorStop(.35, cc); gr.addColorStop(1, cc); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(dx, 0, r, 0, 7); ctx.fill(); }
      if (kind === "Ar") at(0, s * 1.05, col);
      else if (kind === "CO₂"){ at(-s * 1.1, s * .85, "#c23a2f"); at(s * 1.1, s * .85, "#c23a2f"); at(0, s * .9, "#3b4656"); }
      else { at(-s * .55, s * .8, col); at(s * .55, s * .8, col); }
      ctx.restore();
    }
    k.draw(function(){
      var v = vals(), W = c.W, H = c.H, ctx = c.ctx, small = W < 420;
      C4.bg(c, H - 18);
      /* personne de profil */
      var hx = small ? 46 : 70, hy = H * 0.5, hr = small ? 30 : 40;
      ctx.save(); ctx.fillStyle = "#f0c8a0"; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill();
      ctx.fillStyle = "#5b3b25"; ctx.beginPath(); ctx.arc(hx - 4, hy - 6, hr * 1.02, Math.PI * 0.95, Math.PI * 1.9); ctx.fill();
      ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(hx + hr * 0.45, hy - hr * 0.2, 3, 0, 7); ctx.fill();
      var puff = blow ? 1 + 0.25 * Math.sin(Math.min(1, blow.t) * Math.PI) : 1;
      ctx.fillStyle = "#e9a98a"; ctx.beginPath(); ctx.ellipse(hx + hr * 0.55, hy + hr * 0.38, 7 * puff, 6 * puff, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#3f5f9f"; ctx.fillRect(hx - hr * 0.7, hy + hr * 0.85, hr * 1.3, H - 18 - hy - hr * 0.85); ctx.restore();
      /* ballon : V ∝ r³ */
      var R0 = Math.min(H * 0.44, (W - hx - hr - 30) * 0.42), r = R0 * Math.cbrt(V.value / 6), bx = hx + hr + 22 + r, by = hy;
      G = {R0:R0, r:r, bx:bx, by:by, on:G.on};
      ctx.save(); ctx.strokeStyle = "#a3271a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + hr * 0.62, hy + hr * 0.38); ctx.lineTo(bx - r - 2, by + 4); ctx.stroke();
      var gb = ctx.createRadialGradient(bx - r * .35, by - r * .4, r * .1, bx, by, r); gb.addColorStop(0, "rgba(255,200,190,.75)"); gb.addColorStop(1, "rgba(224,80,70,.55)");
      ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(160,40,30,.7)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      /* filet d'air pendant le souffle */
      if (blow) for (var j = 0; j < 6; j++){ var f = ((blow.t * 3 + j / 6) % 1); S.draw.dot(c, C4.lerp(hx + hr * 0.62, bx - r, f), C4.lerp(hy + hr * 0.38, by + 4, f) + Math.sin(f * 9 + j) * 2, 2.6, "rgba(47,86,179,.55)"); }
      /* loupe */
      var lr = Math.min(small ? 62 : 86, H * 0.36), lx = W - lr - 12, ly = lr + 14;
      S.draw.line(c, bx + r * 0.5, by - r * 0.3, lx - lr * 0.7, ly + lr * 0.6, "rgba(15,27,45,.35)", 1.5, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fillStyle = "#fbfcfe"; ctx.fill(); ctx.clip();
      var cum = [], acc = 0; v.comp.forEach(function(q){ acc += q[1]; cum.push([acc, q]); });
      var dens = Math.max(0.35, Math.min(1, 293 / (T.value + 273)));
      mol.forEach(function(m, mi){
        if (mi >= Math.round(46 * dens)) return;
        var q = cum.filter(function(z){ return m.r < z[0]; })[0]; q = q ? q[1] : v.comp[0];
        if (air.value === "in" && q[0] === "CO₂") q = v.comp[0];
        molecule(ctx, lx - lr + 8 + m.x * (2 * lr - 16), ly - lr + 8 + m.y * (2 * lr - 16), m.a, small ? 3.6 : 4.6, q[0], q[3]);
      });
      ctx.restore(); ctx.save(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.stroke(); ctx.restore();
      var lg = v.comp.filter(function(q){ return q[1] >= 0.01; });
      lg.forEach(function(q, i){ var yy = ly + lr + 14 + Math.floor(i / 2) * 16, xx = lx - lr + (i % 2) * lr; molecule(ctx, xx + 6, yy, 0, 3.6, q[0], q[3]); S.draw.text(c, q[0] + " " + S.fmt(q[1] * 100, 0) + " %", xx + 15, yy, {size:11, align:"left", color:"#2c3a4e"}); });
      S.draw.display(c, C4.sciU(v.N, 2), small ? 66 : 84, 28, {w:small ? 120 : 150, h:40, size:small ? 15 : 17, caption:"MOLÉCULES (N)"});
      C4.t(c, "glisse le bord du ballon", bx, Math.min(H - 28, by + r + 16), {size:11.5, color:"#5f6b7a", weight:600});
      /* graphe N(V) */
      g.clear();
      var Nmax = 6 / 24 * 293 / 273 * 6.02e23 / 1e22 * 1.02;
      gx = S.draw.axes(g, {x0:0, x1:6, y0:0, y1:Nmax, xl:"V (L)", yl:"N (×10²²)", stepX:1, l:44});
      S.draw.fn(g, gx, function(x){ return x / 24 * 6.02e23 / 1e22; }, "#b8c0cc", 1.6, [5, 4]);
      S.draw.fn(g, gx, function(x){ return x / v.Vm * 6.02e23 / 1e22; }, P.acc, 3);
      C4.tag(g, "pointillé : 20 °C · bleu : " + S.fmt(T.value, 0) + " °C", g.W - 12, gx.Y(2.2), "#2c3a4e", 11, "right");
      S.draw.line(g, gx.X(V.value), gx.Y(0), gx.X(V.value), gx.Y(v.N / 1e22), "#b8c0cc", 1, [3, 3]);
      C4.ion(g, gx.X(V.value), gx.Y(v.N / 1e22), 7, P.red, "", {});
      ro.set(0, S.fmt(v.Vm, 1) + " L/mol"); ro.set(1, S.fmt(v.n, 4) + " mol"); ro.set(2, S.sci(v.N, 2)); ro.set(3, S.fmt(v.m, 3) + " g");
      var o2 = v.comp.filter(function(q){ return q[0] === "O₂"; })[0][1], co2 = v.comp.filter(function(q){ return q[0] === "CO₂"; })[0][1];
      ro.set(4, S.sci(o2 * v.N, 2)); ro.set(5, S.sci(co2 * v.N, 2));
      var base = "Modèle : gaz parfait, V<sub>m</sub> = 24 L/mol à 20 °C proportionnel à la température absolue ; air sec (vapeur d'eau négligée), M moyenne = " + S.fmt(v.M, 1) + " g/mol.";
      nt.set("Un ballon de " + S.fmt(V.value, 2) + " L contient " + S.sci(v.N, 2) + " molécules. " + base, "");
    });
  }
});
