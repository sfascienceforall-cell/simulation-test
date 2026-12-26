/* Chimie BA1 · L01 · Mole, nomenclature inorganique et stœchiométrie — simulations SFA originales */
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
/* CHU : atomes, ions et molécules dessinés, nombres et en-tête (lot CC, vague 7, 26/12/2026) ; même bloc dans sims-05, sims-L01 et sims-L06, le premier chargé sert */
window.CHU = window.CHU || (function(){
  var X = {}, D = window.LABC;
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", F:"#5aa34a", Cl:"#2f9e63", Br:"#a0522d", I:"#6a3d9a", S:"#c9a227", P:"#e08a1e", Li:"#c0628f", Na:"#8e5bd0", K:"#5b67c9", Cs:"#3f8fa8", Ca:"#7f8fa6", Al:"#7f8fa6", Fe:"#9a6a4f", Mg:"#7f8fa6", Cu:"#c8743a", Ag:"#aab4c0"};
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", F:"#8fd37e", Cl:"#5fd39a", Br:"#d98a5e", I:"#b08be8", S:"#f0cf55", P:"#ffb454", Li:"#e79abc", Na:"#b48cf0", K:"#95a0f2", Cs:"#7cc6dc", Ca:"#a9b8cc", Al:"#a9b8cc", Fe:"#d19c7e", Mg:"#a9b8cc", Cu:"#e59a62", Ag:"#cfd8e2"};
  X.UP = "#c2610c"; X.DOWN = "#0f7a5c";   /* énergie à fournir / énergie libérée */
  X.col = function(ctx, el){ return (D.dk(ctx) ? X.NCOL : X.COL)[el] || "#8a95a3"; };
  /* horloge réelle : la démo garde son rythme même si l'affichage ralentit */
  X.rt = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* nombres : décimales fixes, virgule, vrai signe moins ; séparateur de milliers fin */
  X.rd = function(x, d){ var p = Math.pow(10, d || 0), v = Math.round(Math.abs(x) * p + 1e-7) / p; return x < 0 && v ? -v : v; };
  X.fx = function(x, d){ var v = X.rd(x, d), s = Math.abs(v).toFixed(d || 0).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 ? "−" : "") + s.join(","); };
  X.sg = function(x, d){ return (X.rd(x, d) > 0 ? "+" : "") + X.fx(x, d); };
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  X.sup = function(e){ return (e < 0 ? "⁻" : "") + String(Math.abs(e)).replace(/\d/g, function(q){ return SUP[+q]; }); };
  /* n chiffres significatifs ; notation scientifique hors de [0,01 ; 10 000[ */
  X.num = function(x, n){ if (!(x > 0)) return "0"; n = n || 2; var e = Math.floor(Math.log10(x) + 1e-12), m = X.rd(x / Math.pow(10, e), n - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.fx(m * Math.pow(10, e), Math.max(0, n - 1 - e)); return X.fx(m, n - 1) + "·10" + X.sup(e); };
  /* même chose à partir du logarithme décimal (très grandes constantes) */
  X.numL = function(lg, n){ var e = Math.floor(lg + 1e-12), m = X.rd(Math.pow(10, lg - e), (n || 2) - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.num(Math.pow(10, lg), n); return X.fx(m, (n || 2) - 1) + "·10" + X.sup(e); };
  /* taille de police qui fait tenir un texte */
  X.fit = function(ctx, t, s, w, min, max){ min = min || 11; while (s > min && D.tw(ctx, t, s, w || 800) > max) s -= 0.5; return s; };
  /* atome ou ion en volume ; o = {a, ch (signe écrit), lab, ring} */
  X.atom = function(ctx, x, y, r, el, o){ o = o || {}; if (r <= 0.3) return; var dk = D.dk(ctx), col = o.col || X.col(ctx, el);
    ctx.save(); if (o.a != null) ctx.globalAlpha = ctx.globalAlpha * D.clamp(o.a, 0, 1);
    D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); if (!dk && (el === "H" || el === "Ag" || o.edge)){ ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
      var t = o.ch || o.lab; if (t){ var pale = el === "H" || el === "Ag"; D.T(ctx, t, x, y + 0.5, {s:o.s || Math.max(11, r * 0.95), w:800, c:pale || (dk && !o.lt) ? "#13233a" : "#ffffff"}); } });
    ctx.restore(); };
  /* électron : petite bille bleue cerclée, étiquetée si demandé */
  X.elec = function(ctx, x, y, r, lab){ D.raw(ctx, function(){ D.glow(ctx, x, y, r * 2.4, "#5aa0ff", 0.55); D.ball(ctx, x, y, r, "#1f6fe0"); }); if (lab) D.T(ctx, "e⁻", x, y - r - 9, {s:14, w:800, c:D.BLUE, halo:"rgba(255,255,255,.95)"}); };
  /* bâton de liaison (ordre 1, 2, 3) entre deux points */
  X.bond = function(ctx, x1, y1, x2, y2, o, w, a){ var dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, offs = o === 2 ? [-1, 1] : o === 3 ? [-1.7, 0, 1.7] : [0], lw = o === 3 ? w * 0.5 : o === 2 ? w * 0.6 : w, dk = D.dk(ctx);
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = ctx.globalAlpha * (a == null ? 1 : a); ctx.lineCap = "round"; offs.forEach(function(q){ var ox = nx * q * w * 0.72, oy = ny * q * w * 0.72; [[dk ? "#1d2737" : "rgba(40,48,60,.55)", lw + 1.6], [dk ? "#93a0b4" : "#8893a3", lw]].forEach(function(s){ ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.beginPath(); ctx.moveTo(x1 + ox, y1 + oy); ctx.lineTo(x2 + ox, y2 + oy); ctx.stroke(); }); }); ctx.restore(); }); };
  /* molécules compactes vues de face : [élément, x, y] en unités, rayon par élément */
  X.RAD = {H:0.30, C:0.40, N:0.40, O:0.40, F:0.38, Cl:0.48, S:0.48, Fe:0.52, Al:0.52, Mg:0.52, Ca:0.54, Cu:0.52, Ag:0.56, P:0.5};
  X.SHP = {H2:[["H", -0.24, 0], ["H", 0.24, 0]], O2:[["O", -0.31, 0], ["O", 0.31, 0]], N2:[["N", -0.31, 0], ["N", 0.31, 0]], H2O:[["O", 0, -0.12], ["H", -0.42, 0.22], ["H", 0.42, 0.22]],
    NH3:[["N", 0, 0.02], ["H", -0.48, 0.26], ["H", 0.48, 0.26], ["H", 0, -0.5]], NO:[["N", -0.31, 0], ["O", 0.31, 0]], CH4:[["C", 0, 0], ["H", -0.42, -0.36], ["H", 0.42, -0.36], ["H", -0.42, 0.36], ["H", 0.42, 0.36]], CO2:[["O", -0.62, 0], ["C", 0, 0], ["O", 0.62, 0]],
    C3H8:[["C", -0.62, 0.12], ["C", 0, -0.14], ["C", 0.62, 0.12], ["H", -1.08, -0.16], ["H", -0.74, 0.62], ["H", -0.46, -0.42], ["H", -0.2, -0.64], ["H", 0.14, 0.42], ["H", 0.46, -0.42], ["H", 0.74, 0.62], ["H", 1.08, -0.16]],
    HCl:[["Cl", 0.14, 0], ["H", -0.46, 0]], AlCl3:[["Al", 0, 0.02], ["Cl", 0, -0.76], ["Cl", -0.68, 0.42], ["Cl", 0.68, 0.42]], Fe2O3:[["Fe", -0.46, 0.3], ["Fe", 0.46, 0.3], ["O", -0.82, -0.3], ["O", 0, -0.36], ["O", 0.82, -0.3]],
    Fe:[["Fe", 0, 0]], Al:[["Al", 0, 0]], Cu:[["Cu", 0, 0]], Ag:[["Ag", 0, 0]], "Ag+":[["Ag", 0, 0]], "Cu2+":[["Cu", 0, 0]]};
  /* glucose (forme cyclique) : 5 C et 1 O dans l'anneau, CH2OH, 4 OH, H répartis autour */
  X.SHP.C6H12O6 = (function(){ var L = [], i, a, R = 0.72; for (i = 0; i < 6; i++){ a = (-30 + 60 * i) * Math.PI / 180; L.push([i === 0 ? "O" : "C", R * Math.cos(a), R * Math.sin(a)]); }
    [[2, 1, "O"], [3, 1, "O"], [4, 1, "O"], [1, 1, "O"], [5, 1, "C"]].forEach(function(q){ a = (-30 + 60 * q[0]) * Math.PI / 180; L.push([q[2], 1.36 * Math.cos(a), 1.36 * Math.sin(a)]); });
    var c6 = L[10], o6 = [c6[1] + 0.62, c6[2] - 0.2]; L.push(["O", o6[0], o6[1]]);
    [1, 2, 3, 4].forEach(function(q){ a = (-30 + 60 * q + 22) * Math.PI / 180; L.push(["H", 1.72 * Math.cos(a), 1.72 * Math.sin(a)]); }); L.push(["H", o6[0] + 0.42, o6[1] + 0.2]);
    [1, 2, 3, 4, 5].forEach(function(q){ a = (-30 + 60 * q - 26) * Math.PI / 180; L.push(["H", 1.02 * Math.cos(a), 1.02 * Math.sin(a)]); }); L.push(["H", c6[1] - 0.42, c6[2] - 0.2]); L.push(["H", c6[1] + 0.02, c6[2] - 0.52]); return L; })();
  X.CHG = {"Ag+":"+", "Cu2+":"2+"};
  X.box = function(f){ var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; X.SHP[f].forEach(function(a){ var r = X.RAD[a[0]]; x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return {w:x1 - x0, h:y1 - y0, cx:(x0 + x1) / 2, cy:(y0 + y1) / 2}; };
  X.mol = function(ctx, f, x, y, u, rot, a){ var cs = Math.cos(rot || 0), sn = Math.sin(rot || 0); X.SHP[f].map(function(q){ return q; }).sort(function(p, q){ return X.RAD[q[0]] - X.RAD[p[0]]; }).forEach(function(q){ X.atom(ctx, x + (q[1] * cs - q[2] * sn) * u, y + (q[1] * sn + q[2] * cs) * u, X.RAD[q[0]] * u, q[0], {a:a, ch:X.CHG[f], s:Math.max(11, u * 0.42)}); }); };
  /* formule pour LABC.T : H2O → H_{2}O ; les charges s'écrivent en exposant */
  X.f = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/(\d+)/g, "_{$1}"); };
  X.h = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/\d/g, function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); };
  /* première formulation qui tient à la taille mini (textes plus courts sur petit téléphone) */
  X.pick = function(ctx, L, s, w, max){ if (typeof L === "string") return L; for (var i = 0; i < L.length - 1; i++) if (D.tw(ctx, L[i], s, w || 800) <= max) return L[i]; return L[L.length - 1]; };
  /* carte du haut : grand nombre, phrase, pastille ; o = {big, bc, small, sc, chip, cc, h} */
  X.head = function(ctx, W, o){ var h = o.h || 74, x = 26, max = W - 52, cw = 0; D.card(ctx, 10, 10, W - 20, h);
    if (o.chip){ cw = D.tagW(ctx, o.chip, {s:o.cs || 14}); }
    var bs = X.fit(ctx, o.big, o.bs || 28, 800, 17, max - (cw ? cw + 12 : 0));
    if (cw && D.tw(ctx, o.big, bs, 800) + cw + 10 > max){ cw = 0; bs = X.fit(ctx, o.big, o.bs || 28, 800, 15, max); }
    D.T(ctx, o.big, x, 10 + h * 0.36, {s:bs, w:800, a:"left", c:o.bc || D.INK});
    if (cw) D.tag(ctx, o.chip, W - 24, 10 + h * 0.36, {s:o.cs || 14, a:"right", c:o.cc || D.MUT});
    if (o.small){ o.small = X.pick(ctx, o.small, 12, 700, max); var ss = X.fit(ctx, o.small, o.ss || 15, 700, 11, max); D.T(ctx, o.small, x, 10 + h * 0.75, {s:ss, w:700, a:"left", c:o.sc || D.MUT}); } return h; };
  /* rotation 3D : a autour de la verticale, b autour de l'horizontale */
  X.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  /* liseré des étiquettes : blanc, traduit en bleu nuit par la palette du mode studio */
  X.halo = function(){ return "rgba(255,255,255,.95)"; };
  X.rnd = function(seed){ var a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  return X;
})();
(function(){
/* masses molaires (g/mol), tableau IUPAC arrondi à 3 décimales */
var AM = {H:1.008, C:12.011, N:14.007, O:15.999, Na:22.990, Mg:24.305, Al:26.982, S:32.06, Cl:35.45, Fe:55.845};
var COL = {H:"#e4e9f0", C:"#3b4350", N:"#2f5fb3", O:"#c0392b", Cl:"#2e8b57", Al:"#8d9aab", Fe:"#9a5b32", Mg:"#c9a227", S:"#d4b200"};
var RAD = {H:0.30, C:0.45, N:0.45, O:0.45, Cl:0.55, Al:0.6, Fe:0.6, Mg:0.55, S:0.55};
var SUB = "₀₁₂₃₄₅₆₇₈₉";
function sub(f){ return f.replace(/(\d+)/g, function(m){ return m.split("").map(function(d){ return SUB[+d]; }).join(""); }); }
function parse(f){
  var o = {}, re = /([A-Z][a-z]?)(\d*)/g, m;
  while ((m = re.exec(f))) o[m[1]] = (o[m[1]] || 0) + (m[2] ? +m[2] : 1);
  return o;
}
function atomsOf(f){ var p = parse(f), l = []; Object.keys(p).forEach(function(e){ for (var i = 0; i < p[e]; i++) l.push(e); }); return l; }
function molarMass(f){ var p = parse(f), s = 0; Object.keys(p).forEach(function(e){ s += p[e] * AM[e]; }); return s; }
function gcd(a, b){ return b ? gcd(b, a % b) : a; }

/* géométries 2D schématiques : [élément, x, y] et liaisons [i, j, ordre] (longueur de liaison ≈ 1) */
var LAY = {
  H2:{a:[["H",-.5,0],["H",.5,0]], b:[[0,1,1]]},
  O2:{a:[["O",-.6,0],["O",.6,0]], b:[[0,1,2]]},
  N2:{a:[["N",-.55,0],["N",.55,0]], b:[[0,1,3]]},
  Cl2:{a:[["Cl",-.7,0],["Cl",.7,0]], b:[[0,1,1]]},
  HCl:{a:[["H",-.6,0],["Cl",.6,0]], b:[[0,1,1]]},
  H2O:{a:[["H",-.85,.45],["H",.85,.45],["O",0,-.3]], b:[[0,2,1],[1,2,1]]},
  NH3:{a:[["N",0,0],["H",0,-1.05],["H",-.92,.55],["H",.92,.55]], b:[[0,1,1],[0,2,1],[0,3,1]]},
  CH4:{a:[["C",0,0],["H",-.8,-.8],["H",.8,-.8],["H",-.8,.8],["H",.8,.8]], b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
  CO2:{a:[["O",-1.25,0],["C",0,0],["O",1.25,0]], b:[[0,1,2],[1,2,2]]},
  AlCl3:{a:[["Al",0,0],["Cl",0,-1.25],["Cl",-1.08,.62],["Cl",1.08,.62]], b:[[0,1,1],[0,2,1],[0,3,1]]},
  Fe:{a:[["Fe",0,0]], b:[]}, Al:{a:[["Al",0,0]], b:[]}, Mg:{a:[["Mg",0,0]], b:[]}, S:{a:[["S",0,0]], b:[]},
  MgO:{a:[["Mg",-.55,0],["O",.55,0]], b:[]},
  FeS:{a:[["Fe",-.6,0],["S",.6,0]], b:[]}
};
var HEX = [[0,0],[1,0],[.5,.87],[-.5,.87],[-1,0],[-.5,-.87],[.5,-.87],[2,0],[1.5,.87],[1,1.73],[0,1.73],[-1,1.73],[-1.5,.87],[-2,0],[-1.5,-.87],[-1,-1.73],[0,-1.73],[1,-1.73],[1.5,-.87],[3,0],[2.5,.87],[2,1.73],[1.5,2.6],[.5,2.6],[-.5,2.6],[-1.5,2.6],[-2,1.73],[-2.5,.87],[-3,0],[-2.5,-.87]];
var CACHE = {};
function mol(f){
  if (CACHE[f]) return CACHE[f];
  var m;
  if (LAY[f]) m = {a:LAY[f].a.map(function(q){ return {el:q[0], x:q[1], y:q[2]}; }), b:LAY[f].b};
  else {   /* amas schématique : atomes lourds au centre, hydrogène autour */
    var l = atomsOf(f).sort(function(p, q){ return (p === "H") - (q === "H"); });
    m = {a:l.map(function(e, i){ return {el:e, x:HEX[i][0] * 0.9, y:HEX[i][1] * 0.9}; }), b:[], cluster:true};
  }
  var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  m.a.forEach(function(q){ var r = RAD[q.el]; x0 = Math.min(x0, q.x - r); x1 = Math.max(x1, q.x + r); y0 = Math.min(y0, q.y - r); y1 = Math.max(y1, q.y + r); });
  m.w = x1 - x0; m.h = y1 - y0; m.cx = (x0 + x1) / 2; m.cy = (y0 + y1) / 2;
  CACHE[f] = m; return m;
}
function atom(ctx, el, x, y, r, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "#ffffffcc"); g.addColorStop(0.25, COL[el]); g.addColorStop(1, COL[el]);
  ctx.fillStyle = COL[el]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}
function bond(ctx, x1, y1, x2, y2, order, w, alpha){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = "#13233a"; ctx.lineWidth = w; ctx.lineCap = "round";
  var offs = order === 1 ? [0] : order === 2 ? [-w * 1.1, w * 1.1] : [-w * 1.8, 0, w * 1.8];
  offs.forEach(function(o){ ctx.beginPath(); ctx.moveTo(x1 + nx * o, y1 + ny * o); ctx.lineTo(x2 + nx * o, y2 + ny * o); ctx.stroke(); });
  ctx.restore();
}
/* dessine une molécule centrée en (cx, cy), 1 unité = u pixels */
function drawMol(ctx, f, cx, cy, u, alpha){
  var m = mol(f);
  m.b.forEach(function(q){
    var A = m.a[q[0]], B = m.a[q[1]];
    bond(ctx, cx + (A.x - m.cx) * u, cy + (A.y - m.cy) * u, cx + (B.x - m.cx) * u, cy + (B.y - m.cy) * u, q[2], Math.max(1.2, u * 0.06), alpha == null ? 1 : alpha);
  });
  m.a.forEach(function(q){ atom(ctx, q.el, cx + (q.x - m.cx) * u, cy + (q.y - m.cy) * u, RAD[q.el] * u, alpha); });
}
function ease(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

/* ---------- 1. Équilibrer une équation (refonte vague 7, 26/12/2026 : le raisonnement avant chaque coefficient, puis les atomes se recombinent) ---------- */
/* st : étapes du raisonnement [élément à corriger, coefficients après l'étape, ce qu'on fait] ; sol : plus petits coefficients entiers */
AM.Cu = 63.546; AM.Ag = 107.868;
var RX = [
  {nom:"Synthèse de l'eau", R:["H2","O2"], P:["H2O"], sol:[2,1,2], st:[["O", [1,1,2], "je mets 2 devant H₂O"], ["H", [2,1,2], "je mets 2 devant H₂"]]},
  {nom:"Synthèse de l'ammoniac (Haber–Bosch)", R:["N2","H2"], P:["NH3"], sol:[1,3,2], st:[["N", [1,1,2], "je mets 2 devant NH₃"], ["H", [1,3,2], "je mets 3 devant H₂"]]},
  {nom:"Combustion du méthane", R:["CH4","O2"], P:["CO2","H2O"], sol:[1,2,1,2], st:[["H", [1,1,1,2], "je mets 2 devant H₂O"], ["O", [1,2,1,2], "je mets 2 devant O₂"]]},
  {nom:"Combustion du propane", R:["C3H8","O2"], P:["CO2","H2O"], sol:[1,5,3,4], st:[["C", [1,1,3,1], "je mets 3 devant CO₂"], ["H", [1,1,3,4], "je mets 4 devant H₂O"], ["O", [1,5,3,4], "je termine par O₂ : 5 × 2 = 10"]]},
  {nom:"Rouille : oxydation du fer", R:["Fe","O2"], P:["Fe2O3"], sol:[4,3,2], st:[["O", [1,3,2], "3 × 2 = 2 × 3 : 3 O₂ et 2 Fe₂O₃"], ["Fe", [4,3,2], "je mets 4 devant Fe"]]},
  {nom:"Aluminium + acide chlorhydrique", R:["Al","HCl"], P:["AlCl3","H2"], sol:[2,6,2,3], st:[["Cl", [1,3,1,1], "je mets 3 devant HCl"], ["H", [1,6,2,3], "3 est impair : je double, puis 3 H₂"], ["Al", [2,6,2,3], "je mets 2 devant Al"]]},
  {nom:"Respiration : oxydation du glucose", R:["C6H12O6","O2"], P:["CO2","H2O"], sol:[1,6,6,6], st:[["C", [1,1,6,1], "je mets 6 devant CO₂"], ["H", [1,1,6,6], "je mets 6 devant H₂O"], ["O", [1,6,6,6], "18 − 6 (glucose) = 12 : 6 O₂"]]},
  {nom:"Oxydation de l'ammoniac (procédé Ostwald)", R:["NH3","O2"], P:["NO","H2O"], sol:[4,5,4,6], st:[["H", [2,1,1,3], "2 × 3 = 3 × 2 : 2 NH₃ et 3 H₂O"], ["N", [2,1,2,3], "je mets 2 devant NO"], ["O", [4,5,4,6], "5 est impair : je double, puis 5 O₂"]]},
  {nom:"Cuivre et ions argent (avec des ions)", R:["Cu","Ag+"], P:["Cu2+","Ag"], sol:[1,2,1,2], st:[["charge", [1,2,1,1], "je mets 2 devant Ag⁺"], ["Ag", [1,2,1,2], "je mets 2 devant Ag"]]}
];
SFA.sim({
  id:"uc-L01-equilibrer", ch:"L01", tag:"Stœchiométrie",
  titre:"Équilibrer une équation : les atomes se recombinent",
  resume:"On repère l'élément qui n'est pas équilibré, on change un coefficient, on recompte ; puis chaque atome des réactifs trouve sa place dans un produit.",
  but:"Suis le raisonnement : quel élément n'a pas le même nombre d'atomes à gauche et à droite, et quel coefficient changer ? Touche ▲ ou ▼ au-dessus et en dessous d'une formule (ou les curseurs) pour le faire toi-même. Quand l'équation est équilibrée, lance « Recombiner les atomes » : chaque atome des réactifs se retrouve dans un produit.",
  aRetenir:"Une équation équilibrée conserve chaque élément : le nombre d'atomes de chaque élément est le même à gauche et à droite (donc la masse aussi). S'il y a des ions, la charge totale est aussi la même des deux côtés. On ne modifie que les <b>coefficients</b>, jamais les indices d'une formule. On cherche les plus petits entiers.",
  piege:"Changer un indice (écrire H₂O₂ au lieu de H₂O) change la substance : on n'équilibre qu'avec les coefficients. Et 4 H₂ + 2 O₂ → 4 H₂O est équilibrée mais pas simplifiée : divise par 2. Avec des ions, compter les atomes ne suffit pas : Cu + Ag⁺ → Cu²⁺ + Ag conserve les atomes, mais pas la charge. Fe₂O₃ (solide ionique) et AlCl₃ solide ne sont pas faits de molécules : on dessine une unité de formule.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(610, {studio:true}), CH = {"Ag+":1, "Cu2+":2}, UF = {Fe2O3:1, AlCl3:1};
    D.adapt(c, function(w){ return w < 400 ? 600 : 610; });
    var QT = 2.4, RD = 1.7, SEE = 1.15, WT = 0.8, RC = 4.8, HOLD = 5, SEQ = [3, 2, 7, 8];
    var st = {T:0, t:0, di:0, k:-1, mode:"demo", amp:1, prev:null, born:{}, rec:0, hold:0, why:0}, G = {btn:[]}, rt = Q.rt();
    var sel = k.select("Réaction", RX.map(function(r, i){ return [i, r.nom]; }), 3, function(){ demo.stop(); setup(); st.mode = "libre"; });
    var sl = []; for (var q = 0; q < 4; q++) sl.push(k.slider("Coefficient " + (q + 1), 1, 9, 1, 1, "", function(){ user(); }));
    k.button("Recombiner les atomes ▶", function(){ demo.stop(); if (tally().ok){ st.mode = "rec"; st.rec = 0; } else { st.mode = "libre"; st.why = 1.6; } }, true);
    k.button("Équilibrer pas à pas", function(){ demo.stop(); setup(); st.t = QT - 0.6; st.mode = "pas"; });
    k.button("Remettre à 1", function(){ demo.stop(); setup(); st.mode = "libre"; });
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["Atomes à gauche", "Atomes à droite", "Masse à gauche (coefficients en moles)", "Masse à droite (coefficients en moles)"]);
    var nt = k.note("", "");
    function rx(){ return RX[+sel.value]; } function all(){ return rx().R.concat(rx().P); }
    function user(){ demo.stop(); st.mode = "libre"; st.rec = 0; }
    function setup(){ var A = all(); sl.forEach(function(s, i){ var d = s.el.parentNode; d.style.display = i < A.length ? "" : "none"; var lab = d.querySelector("label span"); if (lab) lab.textContent = "Coefficient de " + (A[i] ? Q.h(A[i]) : ""); s.set(1); }); st.t = 0; st.k = -1; st.rec = 0; st.hold = 0; st.prev = null; st.born = {}; st.why = 0; }
    function begin(){ sel.set(SEQ[st.di]); setup(); st.mode = "demo"; }
    function comp(f){ if (CH[f]){ var o = {}; o[f.replace(/\d?\+$/, "")] = 1; return o; } return parse(f); }
    function mass(f){ var p = comp(f), s = 0; Object.keys(p).forEach(function(e){ s += p[e] * AM[e]; }); return s; }
    function co(){ return all().map(function(f, i){ return Math.round(sl[i].value); }); }
    function tally(cc){ var r = rx(), A = all(), nR = r.R.length, v = cc || co(), els = [], L = {}, P = {}, mL = 0, mP = 0, ions = false; A.forEach(function(f, i){ var p = comp(f); Object.keys(p).forEach(function(e){ if (els.indexOf(e) < 0){ els.push(e); L[e] = 0; P[e] = 0; } (i < nR ? L : P)[e] += v[i] * p[e]; }); if (i < nR) mL += v[i] * mass(f); else mP += v[i] * mass(f); if (CH[f]) ions = true; });
      if (ions){ els.push("charge"); L.charge = 0; P.charge = 0; A.forEach(function(f, i){ (i < nR ? L : P).charge += v[i] * (CH[f] || 0); }); }
      return {els:els, L:L, R:P, mL:mL, mR:mP, v:v, g:v.reduce(function(a, b){ return gcd(a, b); }, 0), ok:els.every(function(e){ return L[e] === P[e]; })}; }
    c.pointer(function(type, p){
      if (type === "down" && st.mode === "demo" && demo.on && G.pan && p.y > G.pan[0] && p.y < G.pan[1]){ user(); return; } var hit = null; G.btn.forEach(function(b){ if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) hit = b; });
      if (type === "move"){ c.cv.style.cursor = hit ? "pointer" : "default"; return; }
      if (type === "down" && hit){ user(); var s = sl[hit.i]; s.set(s.value + hit.d); k.redraw(); }
    });
    /* disposition : une colonne par espèce, la formule dessinée autant de fois que son coefficient ; une seule échelle d'atomes pour toutes les
       colonnes, calculée pour les coefficients du moment et pour ceux de la solution (elle ne change donc pas pendant la démonstration) */
    function layout(W, v, top, h, wide){ var r = rx(), A = all(), n = A.length, nR = r.R.length, gP = wide ? 16 : 12, gA = wide ? 52 : 36, gp = 0.4, free = W - 36 - (n - 2) * gP - gA, u, need, x = 18, out = [], bx = A.map(Q.box), mx = v.map(function(q, j){ return Math.max(q, r.sol[j]); });
      for (u = wide ? 44 : 36; u > 6; u -= 0.5){ need = mx.map(function(m, j){ var rows = Math.max(1, Math.floor(h / ((bx[j].h + gp) * u))), cols = Math.ceil(m / rows); return h < (bx[j].h + 0.1) * u ? 1e9 : Math.max(cols * (bx[j].w + gp) * u, 30); }); if (need.reduce(function(a, b){ return a + b; }, 0) <= free) break; }
      var ex = (free - need.reduce(function(a, b){ return a + b; }, 0)) / n;
      A.forEach(function(f, j){ if (j === nR){ out.arrow = [x, x + gA]; x += gA; } else if (j){ (out.plus = out.plus || []).push(x + gP / 2); x += gP; } var cw = need[j] + ex, m = v[j], b = bx[j], rmax = Math.max(1, Math.floor(h / ((b.h + gp) * u))), cols = Math.ceil(m / rmax), rows = Math.ceil(m / cols);
        var L = []; for (var i = 0; i < m; i++){ var ci = i % cols, ri = Math.floor(i / cols), inR = Math.min(cols, m - ri * cols); L.push([x + cw / 2 + (ci - (inR - 1) / 2) * (b.w + gp) * u - b.cx * u, top + h / 2 + (ri - (rows - 1) / 2) * (b.h + gp) * u - b.cy * u + Math.sin(st.T * 1.7 + j * 1.3 + i * 2.1) * 1.6 * st.amp, Math.sin(st.T * 1.5 + j * 2 + i * 1.7) * 0.13 * st.amp]); }
        out.push({f:f, x:x + cw / 2, cw:cw, u:u, L:L}); x += cw; }); return out; }
    /* appariement atome par atome : chaque atome des réactifs reçoit une place dans un produit */
    function pairs(lay, nR){ var from = {}, to = [], o = []; lay.forEach(function(s, j){ s.L.forEach(function(p, i){ Q.SHP[s.f].forEach(function(a){ var cs = Math.cos(p[2]), sn = Math.sin(p[2]), q = {el:a[0], x:p[0] + (a[1] * cs - a[2] * sn) * s.u, y:p[1] + (a[1] * sn + a[2] * cs) * s.u, u:s.u, j:j, i:i}; if (j < nR) (from[a[0]] = from[a[0]] || []).push(q); else to.push(q); }); }); });
      Object.keys(from).forEach(function(e){ from[e].sort(function(a, b){ return a.y - b.y || b.x - a.x; }); }); var mols = []; to.forEach(function(q){ var id = q.j + "-" + q.i, m = mols.indexOf(id); if (m < 0) m = mols.push(id) - 1; q.m = m; });
      to.forEach(function(q){ var s = from[q.el] && from[q.el].shift(); if (s) o.push({a:s, b:q}); }); o.n = mols.length; return o; }
    function pop(key, i){ var b = st.born[key]; return b && i >= b.from ? D.clamp((st.T - b.t) / 0.35, 0, 1) : 1; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), r = rx(), A = all(), n = A.length, nR = r.R.length, v = co(), ta = tally(v), good = ta.ok && ta.g === 1, i, hal = Q.halo(ctx);
      if (!st.prev || st.prev.length !== n) st.prev = v.slice(); v.forEach(function(x, j){ if (x > st.prev[j]) st.born[j] = {from:st.prev[j], t:st.T}; else if (x < st.prev[j]) st.born[j] = null; st.prev[j] = x; });
      /* étape de raisonnement en cours */
      var steps = r.st, run = st.mode === "demo" || st.mode === "pas", ph = run && st.t >= QT ? Math.min(steps.length, (st.t - QT) / (RD + SEE)) : -1, si = Math.floor(ph), step = ph >= 0 && si < steps.length ? steps[si] : null, done = step ? (ph - si) * (RD + SEE) >= RD : false, hot = step ? step[0] : null;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- équation en grand ---- */
      var hh = wide ? 74 : 68; D.card(ctx, 10, 10, W - 20, hh, {stroke:good ? "rgba(15,122,92,.5)" : null});
      var T = []; A.forEach(function(f, j){ if (j) T.push([j === nR ? "→" : "+", D.MUT]); if (v[j] > 1) T.push([String(v[j]), D.BLUE, 5]); T.push([Q.f(f), D.INK]); });
      var es = wide ? 29 : 25; function wid(s){ var w = 0; T.forEach(function(p, z){ w += D.tw(ctx, p[0], s, 800) + (z < T.length - 1 ? p[2] || s * 0.33 : 0); }); return w; } while (es > 15 && wid(es) > W - 44) es -= 0.5;
      var ex = W / 2 - wid(es) / 2; T.forEach(function(p){ D.T(ctx, p[0], ex, 10 + hh * 0.37, {s:es, w:800, c:p[1], a:"left"}); ex += D.tw(ctx, p[0], es, 800) + (p[2] || es * 0.33); });
      function nm(e){ return e === "charge" ? "charge" : e; } function va(e, x){ return e === "charge" ? (x > 0 ? "+" : "") + x : x; }
      var bad = ta.els.filter(function(e){ return ta.L[e] !== ta.R[e]; });
      var stt = good ? (st.rec >= 1 ? ["les mêmes atomes, réarrangés : la masse est conservée", "mêmes atomes, même masse"] : ["équation équilibrée, plus petits coefficients entiers", "équilibrée, plus petits entiers"]) : ta.ok ? "équilibrée, mais pas simplifiée : divise tout par " + ta.g : run && st.t < QT ? ["cette équation n'est pas équilibrée : que corriger ?", "pas équilibrée : que corriger ?"] : "pas encore équilibrée : " + bad.map(nm).join(", ");
      stt = Q.pick(ctx, stt, 12, 800, W - 44); D.T(ctx, stt, W / 2, 10 + hh * 0.77, {s:Q.fit(ctx, stt, wide ? 15 : 14, 800, 11, W - 44), w:800, c:good ? D.GREEN : ta.ok ? "#b4650a" : D.RED});
      /* ---- raisonnement, avant chaque changement ---- */
      var ry = 20 + hh, rh = 56, l1 = "", l2 = "", c1 = D.RED, c2 = D.BLUE; D.card(ctx, 10, ry, W - 20, rh);
      if (step){ var tb = tally(si ? steps[si - 1][1] : A.map(function(){ return 1; })), e0 = step[0]; l1 = done ? nm(e0) + " : " + va(e0, ta.L[e0]) + " à gauche, " + va(e0, ta.R[e0]) + " à droite" + (ta.L[e0] === ta.R[e0] ? "  ✓" : "") : nm(e0) + " : " + va(e0, tb.L[e0]) + " à gauche, " + va(e0, tb.R[e0]) + " à droite"; c1 = done && ta.L[e0] === ta.R[e0] ? D.GREEN : D.RED; l2 = done && ta.L[e0] === ta.R[e0] ? "" : "→ " + step[2]; }
      else if (st.mode === "rec" || st.rec > 0){ l1 = st.rec < 1 ? Q.pick(ctx, ["chaque atome des réactifs trouve sa place dans un produit", "chaque atome trouve sa place à droite"], 12, 800, W - 44) : "aucun atome perdu, aucun atome créé"; c1 = D.GREEN; l2 = Q.pick(ctx, ["pour ces coefficients en moles : ", "en moles : "].map(function(q){ return q + S.fmt(ta.mL, 2) + " g à gauche, " + S.fmt(ta.mR, 2) + " g à droite"; }), 12, 800, W - 60); c2 = D.MUT; }
      else if (good){ l1 = ta.els.map(function(e){ return nm(e) + " " + va(e, ta.L[e]) + " = " + va(e, ta.R[e]); }).join("  ·  "); c1 = D.GREEN; l2 = "tu peux recombiner les atomes"; c2 = D.MUT; if (run) l2 = "les atomes peuvent se recombiner"; }
      else if (ta.ok){ l1 = "les atomes sont conservés"; c1 = D.GREEN; l2 = "→ divise chaque coefficient par " + ta.g; }
      else if (run){ l1 = "compte les atomes de chaque élément"; c1 = D.INK; l2 = "à gauche, puis à droite"; c2 = D.MUT; }
      else { l1 = nm(bad[0]) + " : " + va(bad[0], ta.L[bad[0]]) + " à gauche, " + va(bad[0], ta.R[bad[0]]) + " à droite"; l2 = st.why > 0 ? "équilibre d'abord l'équation" : "→ change un coefficient (▲ ou ▼)"; }
      if (step && !done) D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ff7a7a" : D.RED; D.rr(ctx, 18, ry + 10, 4, rh - 20, 2); ctx.fill(); });
      D.T(ctx, l1, W / 2, ry + (l2 ? 18 : rh / 2), {s:Q.fit(ctx, l1, wide ? 17 : 15.5, 800, 11, W - 52), w:800, c:c1}); D.T(ctx, l2, W / 2, ry + 40, {s:Q.fit(ctx, l2, wide ? 17 : 15.5, 800, 11, W - 60), w:800, c:c2});
      /* ---- comptage en bas ---- */
      var ne = ta.els.length, rH = 30, th = 26 + ne * rH + 6, ty = H - 10 - th, my = ry + rh + 10, mh = ty - 10 - my; D.card(ctx, 10, my, W - 20, mh); D.card(ctx, 10, ty, W - 20, th);
      /* ---- molécules ---- */
      var auto = st.mode === "demo" && demo.on, uf = A.some(function(f){ return UF[f]; }) ? 13 : 0, bH = auto ? 0 : 24, top = my + 8 + bH + 26, ah = mh - (8 + bH + 26) - (24 + uf + bH + (auto ? 0 : 8)), lay = layout(W, v, top, ah, wide), rec = st.rec, live = st.mode === "rec" || rec > 0; G.btn = []; G.pan = [my, my + mh];
      if (lay.plus) lay.plus.forEach(function(x){ D.T(ctx, "+", x, top + ah / 2, {s:20, w:800, c:D.MUT}); });
      D.arrow(ctx, lay.arrow[0] + 5, top + ah / 2, lay.arrow[1] - 5, top + ah / 2, D.MUT, 2.8, 10);
      lay.forEach(function(s, j){ var isP = j >= nR, al = live ? (isP ? D.lerp(1, 0.16, D.clamp(rec / 0.06, 0, 1)) : 0.12) : 1; s.L.forEach(function(p, z){ var u2 = pop(j, z); Q.mol(ctx, s.f, p[0], p[1], s.u * (0.25 + 0.75 * D.ease(u2)) * (1 + 0.1 * Math.sin(u2 * Math.PI)), p[2], al * Math.min(1, u2 * 2)); });
        var cT = my + 8, cB = top + ah + 24 + uf, hl = step && !done && step[1][j] !== v[j], blink = 0.5 + 0.5 * Math.sin(st.T * 9);
        if (auto && hl) D.glow(ctx, s.x, cT + bH + 12, 24, "#7fb2ff", 0.35 + 0.6 * blink); if (!auto) [[1, "▲", cT], [-1, "▼", cB]].forEach(function(b){ var w = Math.min(50, s.cw), off = b[0] < 0 ? v[j] <= 1 : v[j] >= 9; if (hl && b[0] > 0) D.glow(ctx, s.x, b[2] + bH / 2, 22, "#7fb2ff", 0.3 + 0.6 * blink); D.T(ctx, b[1], s.x, b[2] + bH / 2, {s:17, w:800, c:off ? D.rgba(D.INK, 0.25) : D.BLUE}); G.btn.push({x:s.x - w / 2, y:b[2] - (b[0] > 0 ? 4 : 26), w:w, h:bH + 30, i:j, d:b[0]}); });
        var bp = st.born[j] ? D.clamp((st.T - st.born[j].t) / 0.35, 0, 1) : 1; D.T(ctx, String(v[j]), s.x, cT + bH + 12, {s:(wide ? 22 : 20) * (1 + 0.4 * Math.sin(bp * Math.PI)), w:800, c:v[j] > 1 ? D.BLUE : D.rgba(D.INK, 0.4)});
        var fl = Q.f(s.f); D.T(ctx, fl, s.x, top + ah + 11, {s:Q.fit(ctx, fl, wide ? 16 : 14.5, 800, 11, s.cw + 10), w:800}); if (UF[s.f]) D.T(ctx, "unité de formule", s.x, top + ah + 27, {s:11, w:700, c:D.MUT}); });
      if (live){ var PR = pairs(lay, nR), rnd = Q.rnd(5); PR.map(function(p){ var t0 = 0.04 + 0.64 * p.b.m / Math.max(1, PR.n - 1 || 1), jit = rnd() * 0.04, f = D.clamp((rec - t0 - jit) / 0.27, 0, 1), rr = Q.RAD[p.a.el] * p.a.u, e = D.ease(f), arc = Math.sin(f * Math.PI) * (rnd() - 0.5) * ah * 0.5; return [D.lerp(p.a.x, p.b.x, e), D.clamp(D.lerp(p.a.y, p.b.y, e) + arc, Math.min(top + rr, p.a.y, p.b.y), Math.max(top + ah - rr, p.a.y, p.b.y)), Q.RAD[p.a.el] * D.lerp(p.a.u, p.b.u, e), p.a.el, f, Q.CHG[f < 0.5 ? A[p.a.j] : A[p.b.j]]]; }).sort(function(a, b){ var fa = a[4] > 0 && a[4] < 1, fb = b[4] > 0 && b[4] < 1; return fa - fb || b[2] - a[2]; }).forEach(function(q){ Q.atom(ctx, q[0], q[1], q[2], q[3], {ch:q[5]}); }); }
      /* ---- atomes comptés de chaque côté ---- */
      var mid = W / 2, half = Math.min(170, mid - 10 - 42 - 34); D.T(ctx, "à gauche", mid - 42 - 34, ty + 14, {s:12.5, w:800, c:D.MUT}); D.T(ctx, "à droite", mid + 42 + 34, ty + 14, {s:12.5, w:800, c:D.MUT});
      ta.els.forEach(function(e, j){ var yy = ty + 26 + (j + 0.5) * rH, eq = ta.L[e] === ta.R[e], on = hot === e && !done, cnt = run && st.t < QT && Math.floor(st.t / (QT / ne)) === j; if (cnt) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(106,168,255,.18)" : "rgba(26,95,168,.10)"; D.rr(ctx, 15, yy - rH / 2 + 1, W - 30, rH - 2, 6); ctx.fill(); }); if (on) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,122,122," + (0.10 + 0.10 * Math.sin(st.T * 9)) + ")" : "rgba(200,55,45," + (0.09 + 0.06 * Math.sin(st.T * 9)) + ")"; D.rr(ctx, 15, yy - rH / 2 + 1, W - 30, rH - 2, 6); ctx.fill(); });
        if (e === "charge") D.T(ctx, "charge", 20, yy, {s:13, w:800, a:"left"}); else Q.atom(ctx, 32, yy, 11.5, e, {lab:e, s:11.5, lt:e !== "H"});
        [[ta.L[e], -1], [ta.R[e], 1]].forEach(function(sd){ var m = sd[0]; if (m > 24){ var nx = mid + sd[1] * 58; Q.atom(ctx, nx, yy, 8, e); D.T(ctx, "× " + m, nx + sd[1] * 14, yy, {s:14, w:800, a:sd[1] < 0 ? "right" : "left"}); return; } var rows = m > 24 ? 2 : m > 12 ? 2 : 1, per = Math.max(1, Math.ceil(m / rows)), br = Math.min(8, (half - 4) / (per * 2.25), (rH - 5) / (rows * 2.25)); for (i = 0; i < m; i++){ var cx = mid + sd[1] * (44 + br + (i % per) * br * 2.25), cy = yy + (Math.floor(i / per) - (rows - 1) / 2) * br * 2.25; if (e === "charge") D.raw(ctx, function(){ ctx.fillStyle = "#b4650a"; ctx.beginPath(); ctx.arc(cx, cy, br, 0, 6.2832); ctx.fill(); D.line(ctx, [[cx - br * 0.5, cy], [cx + br * 0.5, cy]], "#ffffff", 1.8); D.line(ctx, [[cx, cy - br * 0.5], [cx, cy + br * 0.5]], "#ffffff", 1.8); }); else Q.atom(ctx, cx, cy, br, e); } });
        D.tag(ctx, va(e, ta.L[e]) + (eq ? " = " : " ≠ ") + va(e, ta.R[e]), mid, yy, {s:14, c:eq ? D.GREEN : D.RED, bg:dk ? null : eq ? "#e6f3ee" : "#fbeae8"}); });
      /* lectures */
      var sL = 0, sR = 0; ta.els.forEach(function(e){ if (e !== "charge"){ sL += ta.L[e]; sR += ta.R[e]; } }); ro.set(0, sL); ro.set(1, sR); ro.set(2, S.fmt(ta.mL, 2) + " g"); ro.set(3, S.fmt(ta.mR, 2) + " g");
      function side(a, b){ return A.slice(a, b).map(function(f, j){ return (v[a + j] > 1 ? v[a + j] + " " : "") + Q.h(f); }).join(" + "); } var eqn = "<b>" + side(0, nR) + " → " + side(nR, n) + "</b><br>";
      nt.set(good ? eqn + "Équilibrée avec les plus petits coefficients entiers : chaque élément" + (ta.els.indexOf("charge") >= 0 ? ", la charge" : "") + " et la masse (" + S.fmt(ta.mL, 2) + " g pour ces coefficients en moles) sont conservés." : ta.ok ? eqn + "Équilibrée, mais pas avec les plus petits coefficients entiers : divise-les tous par " + ta.g + "." : eqn + "Pas équilibrée : " + bad.map(function(e){ return nm(e) + " (" + va(e, ta.L[e]) + " ≠ " + va(e, ta.R[e]) + ")"; }).join(", ") + ". Change un coefficient, jamais un indice.", good ? "ok" : ta.ok ? "warn" : "");
    }
    setup(); begin();
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(); st.T += dt; var hold = st.mode === "rec" || st.rec > 0 && st.rec < 1; st.amp = D.clamp(st.amp + (hold ? -2.5 : 1.2) * dt, 0, 1); if (st.why > 0) st.why -= dt;
      if (st.mode === "demo" || st.mode === "pas"){ st.t += dt; var S0 = rx().st, u = st.t - QT, i = Math.floor(u / (RD + SEE)); if (u >= 0 && i < S0.length && i !== st.k && u - i * (RD + SEE) >= RD){ st.k = i; S0[i][1].forEach(function(x, j){ sl[j].set(x); }); }
        if (u > S0.length * (RD + SEE) + WT){ if (st.rec < 1) st.rec = Math.min(1, st.rec + dt / RC); else { st.hold += dt; if (st.mode === "demo" && demo.on && st.hold > HOLD){ st.di = (st.di + 1) % SEQ.length; begin(); } else if (st.mode === "pas") st.mode = "fin"; } } }
      else if (st.mode === "rec"){ st.rec = Math.min(1, st.rec + dt / RC); if (st.rec >= 1) st.mode = "fin"; }
      render(); });
    lp.play();
  }
});

/* ---------- 2. Réactif limitant : la balance et les molécules ---------- */
var LIM = [
  {nom:"Synthèse de l'ammoniac : N₂ + 3 H₂ → 2 NH₃", R:[["N2",1],["H2",3]], P:[["NH3",2]]},
  {nom:"Synthèse de l'eau : 2 H₂ + O₂ → 2 H₂O", R:[["H2",2],["O2",1]], P:[["H2O",2]]},
  {nom:"Combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O", R:[["CH4",1],["O2",2]], P:[["CO2",1],["H2O",2]]},
  {nom:"Combustion du magnésium : 2 Mg + O₂ → 2 MgO", R:[["Mg",2],["O2",1]], P:[["MgO",2]]},
  {nom:"Sulfure de fer : Fe + S → FeS", R:[["Fe",1],["S",1]], P:[["FeS",1]]}
];
SFA.sim({
  id:"uc-L01-reactif-limitant", ch:"L01", tag:"Stœchiométrie",
  titre:"Réactif limitant : la balance des « recettes »",
  resume:"Pèse deux réactifs : la balance montre lequel s'épuise le premier, et les molécules réagissent une à une.",
  but:"Règle les masses des deux réactifs. Pour chacun, la balance compare n/ν, le nombre de « recettes » complètes qu'il permet. Le plus petit est le réactif limitant. Lance la réaction pour voir les molécules se consommer, puis lis les masses finales et le rendement.",
  aRetenir:"Pour a A + b B → produits : n(A)/a et n(B)/b donnent l'avancement maximal ξ<sub>max</sub> de chaque réactif ; le <b>plus petit</b> désigne le réactif limitant. Produits : n = ν·ξ<sub>max</sub> ; excès restant : n − ν·ξ<sub>max</sub>. Rendement = quantité obtenue / quantité théorique.",
  piege:"Le réactif limitant n'est pas celui dont on a la plus petite masse (ni la plus petite quantité de matière) : il faut diviser par le coefficient stœchiométrique. 10 g de H₂ (≈ 5 mol) est en gros excès devant 10 g de N₂ (≈ 0,36 mol).",
  build:function(k, S){
    var c = k.canvas(420);
    var P = S.draw.palette;
    var st = {rx:LIM[0], t:0, parts:null};
    var sel = k.select("Réaction", LIM.map(function(r, i){ return [i, r.nom]; }), 0, function(v){ st.rx = LIM[+v]; reset(); });
    var mA = k.slider("Masse du réactif 1", 0.5, 60, 0.5, 10, "g", function(){ reset(); });
    var mB = k.slider("Masse du réactif 2", 0.5, 60, 0.5, 10, "g", function(){ reset(); });
    var eta = k.slider("Rendement réel", 40, 100, 1, 100, "%");
    var ro = k.readouts(["n(réactif 1)", "n(réactif 2)", "Réactif limitant", "Avancement ξ<sub>max</sub>", "Excès restant", "Produit obtenu"]);
    var nt = k.note("", "ok");
    function reset(){ st.t = 0; st.parts = null; lp.pause(); k.redraw(); }
    var lp = k.loop(function(dt){ st.t += dt; step(dt); k.redraw(); });
    k.button("Lancer la réaction ▶", function(){ reset(); st.started = true; init(); lp.play(); }, true);
    k.button("Réinitialiser", function(){ reset(); });
    function calc(){
      var rx = st.rx, n = [mA.value / molarMass(rx.R[0][0]), mB.value / molarMass(rx.R[1][0])];
      var xi = [n[0] / rx.R[0][1], n[1] / rx.R[1][1]], lim = xi[0] <= xi[1] ? 0 : 1;
      return {n:n, xi:xi, lim:lim, x:Math.min(xi[0], xi[1]), eq:Math.abs(xi[0] - xi[1]) < 1e-9};
    }
    /* particules : 1 particule = u mol (arrondi), la disposition est indicative */
    function init(){
      var rx = st.rx, cc = calc(), u = Math.max(cc.n[0], cc.n[1]) / 22;
      var cnt = [Math.max(1, Math.round(cc.n[0] / u)), Math.max(1, Math.round(cc.n[1] / u))];
      var ps = [];
      for (var i = 0; i < 2; i++) for (var j = 0; j < cnt[i]; j++) ps.push({sp:i, f:rx.R[i][0], x:Math.random(), y:Math.random(), vx:(Math.random() - .5) * .18, vy:(Math.random() - .5) * .18, state:"free"});
      var nev = Math.floor(Math.min(cnt[0] / rx.R[0][1], cnt[1] / rx.R[1][1])), npr = nev * rx.P.reduce(function(a, p){ return a + p[1]; }, 0);
      var cols = Math.max(1, Math.min(6, Math.ceil(Math.sqrt(Math.max(1, npr) * 1.5)))), rows = Math.max(1, Math.ceil(npr / cols));
      st.parts = {list:ps, cnt:cnt, products:[], timer:0, done:0, u:u, cols:cols, rows:rows};
    }
    function step(dt){
      var pp = st.parts; if (!pp) return; var rx = st.rx;
      pp.list.forEach(function(p){
        if (p.state === "free"){ p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < .04 || p.x > .96) p.vx *= -1; if (p.y < .06 || p.y > .94) p.vy *= -1; p.x = Math.max(.02, Math.min(.98, p.x)); p.y = Math.max(.02, Math.min(.98, p.y)); }
        else if (p.state === "move"){ p.k += dt / 0.9; var q = ease(p.k); p.x = p.x0 + (p.tx - p.x0) * q; p.y = p.y0 + (p.ty - p.y0) * q; if (p.k >= 1){ p.state = "gone"; } }
      });
      pp.products.forEach(function(p){ if (p.k < 1){ p.k += dt / 0.8; var q = ease(p.k); p.x = p.x0 + (p.tx - p.x0) * q; p.y = p.y0 + (p.ty - p.y0) * q; } });
      pp.timer += dt;
      if (pp.timer > 0.55){
        pp.timer = 0;
        var fa = pp.list.filter(function(p){ return p.sp === 0 && p.state === "free"; }), fb = pp.list.filter(function(p){ return p.sp === 1 && p.state === "free"; });
        var na = rx.R[0][1], nb = rx.R[1][1];
        if (fa.length >= na && fb.length >= nb){
          var cx = .5, cy = .5, i;
          for (i = 0; i < na; i++){ var p = fa[i]; p.state = "move"; p.k = 0; p.x0 = p.x; p.y0 = p.y; p.tx = cx; p.ty = cy; }
          for (i = 0; i < nb; i++){ var q = fb[i]; q.state = "move"; q.k = 0; q.x0 = q.x; q.y0 = q.y; q.tx = cx; q.ty = cy; }
          rx.P.forEach(function(pr){
            for (var j = 0; j < pr[1]; j++){
              var idx = pp.products.length;
              pp.products.push({f:pr[0], k:0, x0:cx, y0:cy, x:cx, y:cy, tx:((idx % pp.cols) + .5) / pp.cols, ty:(Math.floor(idx / pp.cols) + .5) / pp.rows});
            }
          });
          pp.done++;
        } else if (!pp.finished){ pp.finished = true; }
      }
    }
    c.pointer(function(){});
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, rx = st.rx, cc = calc(), eta_ = eta.value / 100;
      c.clear();
      var names = [rx.R[0][0], rx.R[1][0]];
      /* --- balance en haut --- */
      var cx = W / 2, py = 34, d = Math.max(-1, Math.min(1, (cc.xi[1] - cc.xi[0]) / Math.max(cc.xi[0], cc.xi[1]))) ;
      /* le plateau le plus « plein » est celui du réactif en excès : il descend */
      var ang = d * 0.22;   /* d>0 : réactif 2 en excès → plateau droit descend */
      var arm = Math.min(W * 0.34, 210), ay = py + 20;
      var lxL = cx - Math.cos(ang) * arm, lxR = cx + Math.cos(ang) * arm;
      var lyL = ay - Math.sin(ang) * arm, lyR = ay + Math.sin(ang) * arm;
      /* pied */
      ctx.fillStyle = "#c9d1dc"; ctx.beginPath(); ctx.moveTo(cx - 14, py + 112); ctx.lineTo(cx + 14, py + 112); ctx.lineTo(cx, ay); ctx.closePath(); ctx.fill();
      S.draw.line(c, cx - 26, py + 112, cx + 26, py + 112, "#8a95a3", 4);
      S.draw.line(c, lxL, lyL, lxR, lyR, P.ink, 5);
      S.draw.dot(c, cx, ay, 6, P.acc);
      [[lxL, lyL, 0], [lxR, lyR, 1]].forEach(function(q){
        var i = q[2], col = i === 0 ? P.acc : P.amber, lim = cc.lim === i && !cc.eq;
        S.draw.line(c, q[0], q[1], q[0], q[1] + 30, "#8a95a3", 1.5);
        ctx.fillStyle = col; ctx.globalAlpha = .13; ctx.fillRect(q[0] - 62, q[1] + 30, 124, 8); ctx.globalAlpha = 1;
        S.draw.line(c, q[0] - 62, q[1] + 30, q[0] + 62, q[1] + 30, col, 4);
        /* blocs « recettes » : n/ν arrondi à l'entier le plus proche en blocs pleins + fraction */
        var xi = cc.xi[i], unit = Math.max(cc.x / 4, Math.max(cc.xi[0], cc.xi[1]) / 14);
        var nb = Math.round(xi / unit);
        for (var b = 0; b < nb && b < 16; b++){
          var bx = q[0] - 58 + (b % 8) * 14.5, by = q[1] + 28 - 12 - Math.floor(b / 8) * 13;
          ctx.fillStyle = col; ctx.globalAlpha = lim ? 1 : .7; ctx.fillRect(bx, by, 13, 11); ctx.globalAlpha = 1;
        }
        S.draw.text(c, sub(names[i]) + " : ξ = " + S.fmt(xi, xi < 1 ? 3 : 2) + " mol", q[0], q[1] + 55, {size:12, color:col});
        S.draw.text(c, "n/ν = " + S.fmt(cc.n[i], 3) + " / " + rx.R[i][1], q[0], q[1] + 71, {size:10.5, color:P.grey, weight:600});
        if (lim) S.draw.text(c, "LIMITANT", q[0], q[1] + 87, {size:11, color:P.red});
      });
      S.draw.text(c, cc.eq ? "Proportions stœchiométriques : aucun excès" : "Le plateau qui descend contient le réactif en excès", cx, 12, {size:11.5, color:P.grey, weight:600});
      /* --- boîtes de particules --- */
      var by0 = py + 142, bhh = H - by0 - 8, bw = (W - 40) / 2;
      var bx0 = 10, bx1 = 30 + bw;
      ctx.fillStyle = "#f6f8fb"; ctx.fillRect(bx0, by0, bw, bhh); ctx.fillRect(bx1, by0, bw, bhh);
      S.draw.text(c, "Avant → pendant", bx0 + 6, by0 + 9, {size:10.5, color:P.grey, align:"left"});
      S.draw.text(c, "Produits formés", bx1 + 6, by0 + 9, {size:10.5, color:P.grey, align:"left"});
      S.draw.arrow(c, bx0 + bw + 2, by0 + bhh / 2, bx1 - 2, by0 + bhh / 2, P.ink, 2);
      var pp = st.parts, us = 17;
      if (!pp){
        /* aperçu statique de l'état initial */
        var u0 = Math.max(cc.n[0], cc.n[1]) / 22, c0 = [Math.max(1, Math.round(cc.n[0] / u0)), Math.max(1, Math.round(cc.n[1] / u0))];
        for (var i = 0; i < 2; i++) for (var j = 0; j < c0[i]; j++){
          var hx = Math.sin((i * 50 + j) * 12.9898) * 43758.5453, hy = Math.sin((i * 50 + j) * 78.233) * 12345.678; hx -= Math.floor(hx); hy -= Math.floor(hy);
          drawMol(ctx, names[i], bx0 + 20 + hx * (bw - 40), by0 + 22 + hy * (bhh - 36), us, 1);
        }
      } else {
        pp.list.forEach(function(p){ if (p.state === "gone") return; drawMol(ctx, p.f, bx0 + 20 + p.x * (bw - 40), by0 + 22 + p.y * (bhh - 36), us, 1); });
        pp.products.forEach(function(p){ drawMol(ctx, p.f, bx0 + 20 + p.x * (bw - 40) + (p.k >= 1 ? bw + 20 : p.k * (bw + 20)) * 1, by0 + 22 + p.y * (bhh - 36), us, 1); });
        var left = pp.list.filter(function(p){ return p.state === "free"; });
        if (pp.finished && st.t > 0) S.draw.text(c, "Terminé : " + left.length + " molécule(s) en excès", bx0 + 6, by0 + bhh - 8, {size:10.5, color:P.red, align:"left"});
      }
      S.draw.text(c, "1 molécule dessinée ≈ " + S.sci(Math.max(cc.n[0], cc.n[1]) / 22, 2) + " mol (schéma arrondi)", W - 10, H - 4, {size:9.5, color:P.grey, align:"right", weight:600});
      /* --- lectures --- */
      var r = rx.R, M0 = molarMass(r[0][0]), M1 = molarMass(r[1][0]), xmax = cc.x, exIdx = cc.eq ? -1 : 1 - cc.lim;
      ro.set(0, S.fmt(cc.n[0], 3) + " mol"); ro.set(1, S.fmt(cc.n[1], 3) + " mol");
      ro.set(2, cc.eq ? "aucun (mélange stœchiométrique)" : sub(names[cc.lim]));
      ro.set(3, S.fmt(xmax, 3) + " mol");
      var restTxt = "—";
      if (exIdx >= 0){ var nr = cc.n[exIdx] - rx.R[exIdx][1] * xmax; restTxt = S.fmt(nr, 3) + " mol (" + S.fmt(nr * molarMass(names[exIdx]), 2) + " g de " + sub(names[exIdx]) + ")"; }
      ro.set(4, restTxt);
      var ptxt = rx.P.map(function(p){ var nn = p[1] * xmax * eta_; return S.fmt(nn * molarMass(p[0]), 2) + " g de " + sub(p[0]) + " (" + S.fmt(nn, 3) + " mol)"; }).join(" + ");
      ro.set(5, ptxt);
      var theo = rx.P.map(function(p){ return p[1] * xmax * molarMass(p[0]); }).reduce(function(a, b){ return a + b; }, 0);
      nt.set("ξ<sub>max</sub> = min(" + S.fmt(cc.xi[0], 3) + " ; " + S.fmt(cc.xi[1], 3) + ") = " + S.fmt(xmax, 3) + " mol. Masse totale des réactifs " + S.fmt(mA.value + mB.value, 2) + " g ; produits théoriques " + S.fmt(theo, 2) + " g + excès " + S.fmt(exIdx >= 0 ? (cc.n[exIdx] - rx.R[exIdx][1] * xmax) * molarMass(names[exIdx]) : 0, 2) + " g = " + S.fmt(theo + (exIdx >= 0 ? (cc.n[exIdx] - rx.R[exIdx][1] * xmax) * molarMass(names[exIdx]) : 0), 2) + " g : la masse est conservée." + (eta.value < 100 ? " Avec un rendement de " + eta.value + " %, la masse de produit réellement isolée est plus faible." : ""), "ok");
    });
  }
});
})();
