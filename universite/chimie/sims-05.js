/* Chimie BA1 · c05 · Thermochimie et spontanéité — contenu SFA original */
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
var R = 8.314;
function sciT(x, d){ if (!isFinite(x) || x === 0) return "0"; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e), sup = "⁰¹²³⁴⁵⁶⁷⁸⁹", es = String(Math.abs(e)).replace(/\d/g, function(q){ return sup[q]; }); if (Math.abs(+m.toFixed(d)) >= 10){ m /= 10; e++; es = String(Math.abs(e)).replace(/\d/g, function(q){ return sup[q]; }); } return (+m.toFixed(d)).toString().replace(".", ",") + "·10" + (e < 0 ? "⁻" : "") + es; }
/* ---------- 1. Cycle de Born–Haber (refonte vague 7, 26/12/2026 : les atomes et les ions bougent, l'escalier d'énergie se construit marche par marche) ---------- */
var MET = {Li:{sub:159.4, ie:520.2, r:76, ra:152}, Na:{sub:107.5, ie:495.8, r:102, ra:186}, K:{sub:89.0, ie:418.8, r:138, ra:227}, Cs:{sub:76.5, ie:375.7, r:167, ra:265}};
var HAL = {F:{at:79.4, ea:-328.0, r:133, ra:71, et:"g"}, Cl:{at:121.3, ea:-349.0, r:181, ra:99, et:"g"}, Br:{at:111.9, ea:-324.6, r:196, ra:114, et:"l"}, I:{at:106.8, ea:-295.2, r:220, ra:133, et:"s"}};
var DF = {LiF:-616.0,LiCl:-408.6,LiBr:-351.2,LiI:-270.4,NaF:-573.6,NaCl:-411.2,NaBr:-361.1,NaI:-287.8,KF:-567.3,KCl:-436.5,KBr:-393.8,KI:-327.9,CsF:-553.5,CsCl:-443.0,CsBr:-405.8,CsI:-346.6};
function lat(m, x){ var a = MET[m], b = HAL[x]; return a.sub + a.ie + b.at + b.ea - DF[m + x]; }
SFA.sim({
  id:"uc-c05-born-haber", ch:"c05", tag:"Thermochimie",
  titre:"Cycle de Born–Haber : l'énergie réticulaire des halogénures alcalins",
  resume:"Sublimation, ionisation, atomisation, attachement, cristallisation : les atomes deviennent des ions, puis un cristal, et l'escalier d'énergie donne l'énergie réticulaire U. Elle suit environ 1/(r₊ + r₋).",
  but:"Regarde chaque étape du cycle : en haut, les atomes et les ions ; en bas, l'escalier d'énergie. Glisse sur l'escalier pour revoir une étape, fais tourner le cristal. Choisis un métal alcalin et un halogène, puis compare les 16 sels : clique sur un point pour le choisir.",
  aRetenir:"Loi de Hess : ΔfH°(MX) = ΔsubH(M) + I₁(M) + ΔatH(X) + ΔH<sub>ea</sub>(X) + ΔH<sub>réseau</sub>. L'énergie réticulaire U = −ΔH<sub>réseau</sub> se déduit par différence. Elle croît quand les ions sont petits : U est à peu près proportionnelle à 1/(r₊ + r₋) (loi de Coulomb), d'où LiF &gt; NaF &gt; … &gt; CsI.",
  piege:"Chaque étape a son signe : sublimation, ionisation et atomisation sont endothermiques ; l'attachement d'un électron au chlore est exothermique (−349 kJ/mol) ; la formation du réseau l'est très fortement. Si ΔfH° d'un sel est très négative, ce n'est pas seulement le réseau : c'est le bilan de tout le cycle. Les valeurs sont des données de tables à 298 K ; les tailles dessinées respectent les rayons relatifs (rayons ioniques en coordinence 6).",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(620, {studio:true});
    D.adapt(c, function(w){ return w < 400 ? 606 : 620; });
    var vw = k.seg("Vue", [["cycle", "Le cycle, étape par étape"], ["comp", "Comparer les 16 sels"]], "cycle", function(){ halt(); st.t = END; });
    var ms = k.select("Métal alcalin M", [["Li", "lithium Li"], ["Na", "sodium Na"], ["K", "potassium K"], ["Cs", "césium Cs"]], "Na", function(){ halt(); st.t = END; });
    var hs = k.select("Halogène X", [["F", "fluor F"], ["Cl", "chlore Cl"], ["Br", "brome Br"], ["I", "iode I"]], "Cl", function(){ halt(); st.t = END; });
    k.button("▶ Rejouer le cycle", function(){ halt(); vw.set("cycle"); st.t = QT - 0.5; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["ΔfH°(MX, s), mesurée", "Somme des 4 étapes avant le réseau", "Énergie réticulaire U", "r₊ + r₋"]);
    var nt = k.note("", "");
    /* déroulement : question, quatre étapes de STP s, cristallisation, puis résultat à l'écran */
    var QT = 2.2, STP = 2.05, AN = 1.45, LT = 2.4, END = QT + 4 * STP + LT, HOLD = 6.5;
    var SEQ = [["cycle", "Na", "Cl"], ["comp"], ["cycle", "Li", "F"], ["comp"]], TOUR = [["Cs", "I"], ["K", "Br"], ["Na", "Cl"], ["Na", "F"], ["Li", "F"]]   /* des plus grands ions aux plus petits */;
    var st = {T:0, t:0, di:0, play:false, ya:0.5, yb:0.36, drag:null, tour:0, xe:5}, G = {}, rt = Q.rt();
    function halt(){ demo.stop(); st.play = false; }
    function begin(){ var q = SEQ[st.di]; st.t = 0; vw.set(q[0]); if (q[0] === "cycle"){ ms.set(q[1]); hs.set(q[2]); } else { st.tour = 0; st.xe = 2.4; ms.set(TOUR[0][0]); hs.set(TOUR[0][1]); } }
    /* avancement u : partie entière = étapes finies, partie décimale = étape en cours */
    function uOf(t){ if (t < QT) return 0; if (t > END - 1e-6) return 5; var q = (t - QT) / STP; if (q < 4){ var i = Math.floor(q); return i + Math.min(1, (q - i) * STP / AN) * 0.9999; } return 4 + D.clamp((t - QT - 4 * STP) / LT, 0, 1); }
    function tOf(u){ u = D.clamp(u, 0, 5); if (u >= 4) return QT + 4 * STP + (u - 4) * LT; var i = Math.floor(u); return QT + i * STP + (u - i) * AN; }
    c.pointer(function(type, p){
      var inS = G.sc && p.y > G.sc[1] && p.y < G.sc[1] + G.sc[3], inE = G.st && p.y > G.st[1] && p.y < G.st[1] + G.st[3], comp = vw.value === "comp", hit = null;
      if (comp && G.pts){ var bd = 20; G.pts.forEach(function(q){ var d = Math.hypot(p.x - q.x, p.y - q.y); if (d < bd){ bd = d; hit = q; } }); }
      if (type === "move"){ c.cv.style.cursor = hit ? "pointer" : inS ? "grab" : inE && !comp ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (inS){ halt(); st.drag = {k:"rot", x:p.x, y:p.y}; if (!comp && st.t < END) st.t = Math.max(st.t, QT); } else if (hit){ halt(); ms.set(hit.m); hs.set(hit.xx); k.redraw(); } else if (inE && !comp){ halt(); st.drag = {k:"u"}; } }
      if ((type === "down" || type === "drag") && st.drag){ if (st.drag.k === "rot"){ st.ya += (p.x - st.drag.x) * 0.01; st.yb = D.clamp(st.yb + (p.y - st.drag.y) * 0.01, -1.3, 1.3); st.drag.x = p.x; st.drag.y = p.y; } else { st.t = tOf(uAt(p.x)); render(); } }
      if (type === "up") st.drag = null;
    });
    /* bords des colonnes de l'escalier : le palier des atomes gazeux est plus large, pour sa valeur */
    var XJ = [0, 1, 2, 3, 4.2, 5.1, 6];
    function uAt(x){ var q = (x - G.x0) / G.w, j = 0; while (j < 5 && q > XJ[j + 1]) j++; return D.clamp(j + (q - XJ[j]) / (XJ[j + 1] - XJ[j]) - 0.45, 0, 5); }
    /* positions du cristal (en unités de d = r₊ + r₋) : type NaCl, ou type CsCl pour CsCl, CsBr et CsI */
    function crystal(m, x){ var L = [], i, j, l; if (m === "Cs" && x !== "F"){ var a = 2 / Math.sqrt(3); [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function(q){ L.push([q[0] * a, q[1] * a, q[2] * a, 1]); }); for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) for (l = -1; l <= 1; l += 2) L.push([i * a / 2, j * a / 2, l * a / 2, 0]); return L; }
      for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) for (l = -1; l <= 1; l++) L.push([i, j, l, (i + j + l) % 2 === 0 ? 1 : 0]); L.sort(function(p, q){ return (Math.abs(p[0]) + Math.abs(p[1]) + Math.abs(p[2])) - (Math.abs(q[0]) + Math.abs(q[1]) + Math.abs(q[2])); }); return L; }
    function half(x){ return "½ " + x + "₂(" + HAL[x].et + ")"; }
    /* ---- la scène : le métal, la molécule, l'électron, puis le cristal ---- */
    function scene(ctx, x, y, w, h, u, m, xx){
      var a = MET[m], b = HAL[xx], big = Math.max(a.ra, b.r), s = (w < 380 ? 26 : 32) / big, my = y + h * 0.52, T = st.T, lt = D.clamp(u - 4, 0, 1), i, hal = Q.halo(ctx);
      ctx.save(); D.rr(ctx, x, y, w, h, 12); ctx.clip();
      var fade = 1 - D.ease(D.clamp(lt / 0.35, 0, 1));
      var PM = [x + w * 0.45, my], PX = [x + w * 0.665, my], PE = [x + w * 0.555, y + h * 0.25], vb = Math.min(2.4, 1.6 + (u > 0 ? 0 : st.t * 0.5));
      /* solide métallique, qui continue hors du cadre à gauche */
      var R = a.ra * s, bx = x + R * 0.9, by = y + h - R * 0.75 - 4, u1 = D.ease(D.clamp(u, 0, 1)), top = [bx + 2 * R * 1.0, by - 2 * R * 1.74];
      if (fade > 0){ ctx.save(); ctx.globalAlpha = fade * (u > 1 ? D.lerp(1, 0.45, D.clamp(u - 1, 0, 1)) : 1);
        for (var j = 0; j < 3; j++) for (i = -1; i < 2; i++){ if (j === 2 && i === 1) continue; Q.atom(ctx, bx + (i * 2 + (j % 2 ? 1 : 0)) * R + Math.sin(T * 17 + i * 2 + j) * vb * 0.8, by - j * R * 1.74 + Math.cos(T * 19 + i * 2.6 + j * 3) * vb * 0.8, R, m); }
        ctx.restore(); }
      /* molécule X2 : un seul atome sert (½ X₂), l'autre est estompé */
      var u3 = D.clamp(u - 2, 0, 1), e3 = D.ease(u3), rx = b.ra * s, off = Math.sin(T * 1.6) * 3 * (1 - e3), xs = b.et === "g" ? 0.76 : 0.74, X1 = [D.lerp(x + w * xs, PX[0], e3), my + off], X2 = [D.lerp(x + w * xs + 2 * rx, x + w * 0.91, e3), my + off - e3 * h * 0.2];
      var u2 = D.clamp(u - 1, 0, 1), u4 = D.clamp(u - 3, 0, 1), rX = D.lerp(rx, b.r * s, D.ease(D.clamp((u4 - 0.55) / 0.45, 0, 1))), rM = D.lerp(R, a.r * s, D.ease(D.clamp(u2 / 0.6, 0, 1)));
      /* Br₂(l) et I₂(s) : la molécule n'est pas isolée, ses voisines sont estompées (désordonnées ou en rangées) */
      if (fade > 0 && b.et !== "g") (b.et === "s" ? [[0, -2.15, 0], [4.25, -2.15, 0], [4.25, 0, 0], [0, 2.15, 0], [4.25, 2.15, 0]] : [[-0.2, -2.6, 0.5], [3.9, -2.0, -0.7], [4.5, 0.7, 1.1], [0.3, 2.5, -0.35], [4.1, 2.9, 0.3]]).forEach(function(q, z){ var fl = b.et === "l" ? 3 : 1, gx = x + w * xs + rx + q[0] * rx + Math.sin(T * (fl === 3 ? 1.4 : 11) + z * 2) * fl, gy = my + q[1] * rx * (b.et === "s" ? 1 : 0.95) + Math.cos(T * (fl === 3 ? 1.2 : 12) + z) * fl, an = q[2] + (fl === 3 ? Math.sin(T * 0.9 + z) * 0.25 : 0); [-1, 1].forEach(function(o){ Q.atom(ctx, gx + Math.cos(an) * rx * o, gy + Math.sin(an) * rx * o, rx, xx, {a:(0.3 - 0.17 * e3) * fade}); }); });
      if (fade > 0){ if (u3 > 0 && u3 < 0.5) D.line(ctx, [[X1[0] + rx * 0.8, X1[1]], [X2[0] - rx * 0.8, X2[1]]], D.rgba("#c2610c", 1 - u3 * 2), 2, [3, 4]); Q.atom(ctx, X2[0], X2[1], rx, xx, {a:0.4 * fade}); }
      /* atome M : quitte le solide, flotte, devient M⁺ */
      var M = [D.lerp(top[0], PM[0], u1) + Math.sin(T * 1.3) * 3 * u1 * (1 - lt) + Math.sin(T * 21) * vb * 1.3 * (1 - u1), D.lerp(top[1], PM[1], u1) + Math.cos(T * 18) * vb * 1.3 * (1 - u1) - Math.sin(u1 * Math.PI) * 14 + Math.cos(T * 1.1) * 3 * u1 * (1 - lt)], X = [X1[0], X1[1] + (u > 3 ? Math.sin(T * 1.2 + 1) * 3 * (1 - lt) : 0)];
      if (lt < 0.001){
        if (u4 > 0 && u4 < 0.75) D.glow(ctx, X[0], X[1], rX * 1.9, "#5aa0ff", 0.5 * Math.sin(u4 / 0.75 * Math.PI));
        Q.atom(ctx, X[0], X[1], rX, xx, {ch:u4 >= 0.75 ? "−" : null});
        Q.atom(ctx, M[0], M[1], rM, m, {ch:u2 >= 0.6 ? "+" : null});
        /* électron : quitte M à l'étape 2, attend, rejoint X à l'étape 4 */
        if (u > 1 && u4 < 0.75){ var qe = D.ease(D.clamp(u2 / 0.8, 0, 1)), q4 = D.ease(D.clamp(u4 / 0.7, 0, 1)), ex = D.lerp(D.lerp(M[0], PE[0], qe), X[0], q4), ey = D.lerp(D.lerp(M[1], PE[1], qe), X[1], q4) + Math.sin(T * 2.3) * 3 * qe * (1 - q4); Q.elec(ctx, ex, ey, w < 380 ? 5 : 6, true); }
        var ly = function(r){ return my + r + 17; }, ts = w < 380 ? 14 : 15, tb = {s:ts, w:800, halo:hal};
        if (u1 < 1) D.T(ctx, m + "(s)", x + R * 3.7 + 10, y + h - 16, {s:ts, w:800, halo:hal, a:"left"}); else D.T(ctx, m + (u2 >= 0.6 ? "⁺(g)" : "(g)"), M[0], ly(R * (u2 >= 0.6 ? 0.7 : 1)), tb);
        D.T(ctx, u3 < 0.5 ? half(xx) : xx + (u4 >= 0.75 ? "⁻(g)" : "(g)"), u3 < 0.5 ? (X1[0] + X2[0]) / 2 : X[0], ly(u3 < 0.5 && b.et !== "g" ? rx * 3.7 : Math.max(rx, rX) * (u4 >= 0.75 ? 1 : 0.9)), tb);
      } else {
        /* cristallisation : les deux ions attirent les autres couples, le réseau se construit et tourne */
        var L = crystal(m, xx), d = a.r + b.r, cs = m === "Cs" && xx !== "F", RF = 0.62, ext = (cs ? 1.155 * d : 1.62 * d) + RF * Math.max(a.r, b.r), sc = (h / 2 - 9) / ext, cx = x + w / 2, cy = y + h / 2 - 1, items = [], n = L.length, firstX = -1;
        for (i = 0; i < n; i++) if (!L[i][3]){ firstX = i; break; }
        L.forEach(function(p, i){ var sg = p[3], r0 = (sg ? a.r : b.r) * RF * sc, own = i === 0 || i === firstX, st0 = own ? 0 : 0.12 + 0.5 * i / n, q = D.ease(D.clamp((lt - st0) / (own ? 0.45 : 0.34), 0, 1)), v = Q.rot(p, st.ya, st.yb), px = 1 / (1 - v[2] * 0.05), tx = cx + v[0] * d * sc * px, ty = cy - v[1] * d * sc * px, fx, fy, rr = r0 * px;
          if (own){ fx = sg ? PM[0] : PX[0]; fy = my; rr = D.lerp((sg ? a.r : b.r) * s, rr, q); } else { var an = i * 2.399; fx = cx + Math.cos(an) * w * 0.62; fy = cy + Math.sin(an) * h * 0.75; }
          if (q <= 0 && !own) return; items.push({z:v[2], x:D.lerp(fx, tx, q), y:D.lerp(fy, ty, q), r:rr, el:sg ? m : xx, ch:sg ? "+" : "−", a:own ? 1 : Math.min(1, q * 2.5)}); });
        /* arêtes du réseau : ions voisins de signes contraires (type NaCl), ou cube des anions (type CsCl) */
        var la = D.clamp((lt - 0.8) / 0.2, 0, 1); if (la > 0) for (i = 0; i < n; i++) for (var j2 = i + 1; j2 < n; j2++){ var dd = Math.hypot(L[i][0] - L[j2][0], L[i][1] - L[j2][1], L[i][2] - L[j2][2]); if (cs ? L[i][3] || L[j2][3] || dd > 1.2 : dd > 1.05) continue; var va = Q.rot(L[i], st.ya, st.yb), vb = Q.rot(L[j2], st.ya, st.yb), ka = d * sc / (1 - va[2] * 0.05), kb = d * sc / (1 - vb[2] * 0.05); items.push({z:(va[2] + vb[2]) / 2 - 0.02, ln:[[cx + va[0] * ka, cy - va[1] * ka], [cx + vb[0] * kb, cy - vb[1] * kb]]}); }
        items.sort(function(p, q){ return p.z - q.z; }).forEach(function(q){ if (q.ln){ D.line(ctx, q.ln, D.rgba("#5f6b7a", 0.55 * la), 1.6); return; } Q.atom(ctx, q.x, q.y, q.r, q.el, {ch:q.r > 6 ? q.ch : null, a:q.a, s:Math.max(12, Math.min(18, q.r * 1.2))}); });
        if (lt > 0.85){ D.T(ctx, m + xx + "(s)", x + 14, y + h - 16, {s:w < 380 ? 14 : 15, w:800, a:"left", halo:hal}); D.T(ctx, "↻ fais-le tourner", x + w - 14, y + h - 16, {s:12, w:700, a:"right", c:D.MUT, halo:hal}); }
      }
      ctx.restore();
    }
    /* ---- deux ions au contact, à la même échelle pour tous les sels ---- */
    function pair(ctx, x, y, w, h, m, xx){
      var a = MET[m], b = HAL[xx], s = Math.min((h - 74) / 440, w * 0.62 / 774), cy = y + 34 + 220 * s, d = (a.r + b.r) * s, x0 = x + w / 2 - d / 2 + (b.r - a.r) * s * -0.5, xa = x0, xb = x0 + d, yd = cy + 220 * s + 13;
      var ta = m + "⁺ : " + a.r + " pm", tb = xx + "⁻ : " + b.r + " pm", wa = D.tw(ctx, ta, 14, 800), wb = D.tw(ctx, tb, 14, 800), side = xa - a.r * s - 12 - wa >= x + 12 && xb + b.r * s + 12 + wb <= x + w - 12;
      if (side) D.T(ctx, "les deux ions au contact, à la même échelle", x + 16, y + 17, {s:12.5, w:700, a:"left", c:D.MUT});
      Q.atom(ctx, xb, cy, b.r * s, xx, {ch:"−", s:18}); Q.atom(ctx, xa, cy, a.r * s, m, {ch:"+", s:16});
      D.line(ctx, [[xa, cy + a.r * s * 0.4], [xa, yd]], D.rgba(D.INK, 0.35), 1, [3, 3]); D.line(ctx, [[xb, cy + b.r * s * 0.4], [xb, yd]], D.rgba(D.INK, 0.35), 1, [3, 3]);
      D.arrow(ctx, (xa + xb) / 2, yd, xa, yd, D.INK, 1.8, 7); D.arrow(ctx, (xa + xb) / 2, yd, xb, yd, D.INK, 1.8, 7);
      D.T(ctx, "r₊ + r₋ = " + (a.r + b.r) + " pm", (xa + xb) / 2, yd + 15, {s:15, w:800, halo:Q.halo(ctx)});
      D.T(ctx, ta, side ? xa - a.r * s - 12 : x + 16, side ? cy : y + 18, {s:14, w:800, a:side ? "right" : "left"});
      D.T(ctx, tb, side ? xb + b.r * s + 12 : x + w - 16, side ? cy : y + 18, {s:14, w:800, a:side ? "left" : "right"});
    }
    /* ---- l'escalier d'énergie ---- */
    function stairs(ctx, x, y, w, h, u, m, xx){
      var a = MET[m], b = HAL[xx], key = m + xx, E = [0, a.sub, a.sub + a.ie, a.sub + a.ie + b.at, a.sub + a.ie + b.at + b.ea, DF[key]], V = [a.sub, a.ie, b.at, b.ea, E[5] - E[4]], ph = w < 380, i;
      var x0 = x + 14, W1 = (w - 28) / 6, top = y + 50, bot = y + h - 26, hi = E[3], lo = E[5], hal = Q.halo(ctx), dk = D.dk(ctx); G.x0 = x0; G.w = W1; 
      function Y(v){ return bot - (v - lo) / (hi - lo) * (bot - top); } function X(j){ return x0 + XJ[j] * W1; }
      D.T(ctx, "énergie (kJ/mol)", x + 14, y + 16, {s:12.5, w:800, a:"left", c:D.MUT}); D.T(ctx, ph ? "↔ glisse pour revoir" : "↔ glisse pour revoir une étape", x + w - 14, y + 16, {s:12, w:700, a:"right", c:D.MUT});
      /* départ et chemin direct, connus dès le début */
      D.line(ctx, [[X(0), Y(0)], [X(1), Y(0)]], D.INK, 3.2); D.line(ctx, [[X(0), Y(lo)], [X(5), Y(lo)]], D.rgba(D.INK, 0.4), 1.4, [5, 5]);
      D.arrow(ctx, X(0) + 9, Y(0) + 4, X(0) + 9, Y(lo) - 3, D.BLUE, 4, 13);
      var s0 = ph ? 12 : 13.5; D.T(ctx, m + "(s) + " + half(xx), X(0) + 20, Y(0) + 13, {s:s0, w:800, a:"left"});
      var hLo = Y(lo) - Y(0), flat = hLo < 86, yf = flat ? Y(0) + 30 : (Y(0) + Y(lo)) / 2 + 10, wf = D.T(ctx, "Δ_{f}H° = " + Q.fx(E[5], 1), X(0) + 20, yf, {s:ph ? 14 : 15.5, w:800, a:"left", c:D.BLUE});
      if (flat) D.T(ctx, "(mesurée)", X(0) + 26 + wf, yf, {s:12, w:700, a:"left", c:D.MUT}); else D.T(ctx, "mesurée", X(0) + 20, yf + 18, {s:12.5, w:700, a:"left", c:D.MUT});
      var full = [null, m + "(g) + " + half(xx), m + "⁺(g) + e⁻ + " + half(xx), m + "⁺(g) + e⁻ + " + xx + "(g)", m + "⁺(g) + " + xx + "⁻(g)"]; if (W1 < 46) full = full.map(function(q){ return q && q.replace(/\(.\)/g, ""); });
      for (i = 0; i < 5; i++){ var p = D.clamp((u - i) * (i === 4 ? 1.05 : 1.15), 0, 1); if (u <= i) break; var up = V[i] > 0, col = up ? Q.UP : Q.DOWN, xa = X(i + 1), y1 = Y(E[i]), y2 = Y(E[i + 1]), yy = D.lerp(y1, y2, D.ease(p));
        if (Math.abs(yy - y1) > 3) D.arrow(ctx, xa, y1 + (up ? -2 : 2), xa, yy + (up ? 1 : -1), col, i === 4 ? 7 : 5, i === 4 ? 17 : 13);
        if (p >= 1){ D.line(ctx, [[X(i + 1), y2], [X(i + 2), y2]], D.INK, 3.2);
          if (i < 4){ var ts = Q.fit(ctx, full[i + 1], s0, 800, 11, (i === 0 ? 2 : i === 3 ? 2 : i + 1.9) * W1 - 12), rg = i === 3; D.T(ctx, full[i + 1], rg ? X(4) + 9 : X(i + 2) - (i === 2 ? 2 : 9), y2 + (i === 2 ? -13 : -10), {s:ts, w:800, a:rg ? "left" : "right", halo:hal}); } }
        var vs = ph ? 13 : 14.5, lb = Q.sg(V[i], 1), pl = X(i + 2) - xa;
        /* la valeur monte avec sa flèche ; petite marche : elle se place sous le palier du haut, à droite de la flèche (rien ne passe à cet endroit) */
        if (i < 4){ var tl = i === 2 ? Q.fit(ctx, lb, vs, 800, 11, pl - (ph ? 12 : 16)) : vs, gap = Math.abs(y1 - y2) - 4.4, tiny = i === 0 && gap < vs * 0.95, ly = i === 3 ? (y1 + y2) / 2 - 6 : (y1 + yy) / 2; if (tiny) tl = D.clamp(gap / 0.74, 12, vs); if (i === 2) ly = Math.max(ly, Math.min(y1, yy) + 4 + tl * 0.5);
          ctx.save(); ctx.globalAlpha = D.clamp((p - 0.12) / 0.25, 0, 1); D.T(ctx, lb, xa + (ph ? 6 : 10), ly, {s:tl, w:800, a:"left", c:col, halo:tiny || i === 2 ? null : hal}); ctx.restore(); }
        else {
          /* bilan des quatre étapes : du niveau de départ au niveau des ions gazeux */
          var xb = X(4) + 13, ym = (Y(0) + y1) / 2, sm = "+" + Q.fx(E[4], 1), pu = D.ease(D.clamp(p * 3, 0, 1)); ctx.save(); ctx.globalAlpha = pu; D.line(ctx, [[X(1) + 6, Y(0)], [xb + 9, Y(0)]], D.rgba(D.INK, 0.45), 1.3, [4, 4]); D.arrow(ctx, xb, ym, xb, y1 + 3, D.INK, 2.6, 9); D.arrow(ctx, xb, ym, xb, Y(0) - 2, D.INK, 2.6, 9); D.T(ctx, sm, xb - 9, ym + 2, {s:ph ? 14 : 16, w:800, a:"right", halo:hal, hw:5}); ctx.restore();
          D.T(ctx, "ΔH_{réseau} = " + (p >= 1 ? Q.fx(V[4], 1) : "?"), xa - 12, Y(0) + (flat ? Math.min(hLo - 11, 52) : ph ? 33 : 36), {s:ph ? 15.5 : 17, w:800, a:"right", c:col, halo:hal}); }
      }
      if (u >= 4.95) D.T(ctx, key + "(s)", X(5) + (W1 < 46 ? -8 : 6), Y(lo) + 14, {s:ph ? 13.5 : 15, w:800, a:"left"}); else D.T(ctx, key + "(s)", X(1) - 4 + W1 * 0.2, Y(lo) + 14, {s:ph ? 13 : 14, w:800, a:"left", c:D.MUT});
    }
    /* ---- nuage des 16 sels : U contre 1/(r₊ + r₋) ---- */
    function cloud(ctx, x, y, w, h, m, xx, shown){
      var l = x + 50, r = x + w - 18, t = y + 40, b = y + h - 38, dk = D.dk(ctx); G.pts = [];
      function X(v){ return l + (v - 2.4) / 2.6 * (r - l); } function Y(v){ return b - (v - 550) / 550 * (b - t); }
      D.T(ctx, "U (kJ/mol)", x + 14, y + 17, {s:13, w:800, a:"left"}); D.T(ctx, "clique sur un point", x + w - 14, y + 17, {s:12, w:700, a:"right", c:D.MUT});
      [600, 700, 800, 900, 1000, 1100].forEach(function(v){ D.line(ctx, [[l, Y(v)], [r, Y(v)]], D.rgba(D.INK, 0.08), 1); D.T(ctx, Q.fx(v, 0), l - 7, Y(v), {s:12, w:700, a:"right", c:D.MUT}); });
      [2.5, 3, 3.5, 4, 4.5, 5].forEach(function(v){ D.line(ctx, [[X(v), t], [X(v), b]], D.rgba(D.INK, 0.06), 1); D.T(ctx, S.fmt(v, 1), X(v), b + 12, {s:12, w:700, c:D.MUT}); });
      D.line(ctx, [[l, t], [l, b], [r, b]], D.rgba(D.INK, 0.4), 1.4); D.T(ctx, "1 / (r₊ + r₋)  en nm⁻¹", r, b + 28, {s:13, w:800, a:"right"});
      var P = []; Object.keys(MET).forEach(function(mm){ Object.keys(HAL).forEach(function(hh){ P.push({m:mm, xx:hh, v:1000 / (MET[mm].r + HAL[hh].r), U:lat(mm, hh)}); }); });
      var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0; P.forEach(function(q){ sx += q.v; sy += q.U; sxx += q.v * q.v; sxy += q.v * q.U; }); var sl = (n * sxy - sx * sy) / (n * sxx - sx * sx), ic = (sy - sl * sx) / n, xe = shown;
      if (xe > 2.52) D.line(ctx, [[X(2.5), Y(ic + sl * 2.5)], [X(xe), Y(ic + sl * xe)]], D.rgba(D.BLUE, 0.45), 2, [7, 6]);
      P.sort(function(p, q){ return p.v - q.v; }); var cur = null;
      P.forEach(function(q){ var px = X(q.v), py = Y(q.U), on = q.m === m && q.xx === xx; if (q.v > xe + 0.02 && !on) return; G.pts.push({x:px, y:py, m:q.m, xx:q.xx}); if (on) cur = [px, py, q]; else D.ball(ctx, px, py, 5, D.BLUE); });
      if (cur){ D.line(ctx, [[cur[0], cur[1]], [cur[0], b]], D.rgba(Q.DOWN, 0.6), 1.4, [4, 4]); D.line(ctx, [[l, cur[1]], [cur[0], cur[1]]], D.rgba(Q.DOWN, 0.6), 1.4, [4, 4]); D.ball(ctx, cur[0], cur[1], 9, Q.DOWN); var tl = m + xx + " : " + Q.fx(cur[2].U, 0), lft = cur[0] - 12 - D.tagW(ctx, tl, {s:15}) > l + 4; D.tag(ctx, tl, cur[0] + (lft ? -12 : 16), cur[1] - (lft ? 20 : -4), {s:15, a:lft ? "right" : "left", c:Q.DOWN}); }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 400, m = ms.value, xx = hs.value, a = MET[m], b = HAL[xx], comp = vw.value === "comp", u = comp ? 5 : uOf(st.t), sum = a.sub + a.ie + b.at + b.ea, U = lat(m, xx), key = m + xx, end = u >= 5;
      c.clear(); D.bg(ctx, W, H, 24);
      var o;
      if (comp) o = {big:"U(" + key + ") ≈ " + Q.fx(U, 0) + " kJ/mol", bc:Q.DOWN, small:["des ions plus petits s'attirent plus fort : U augmente", "ions plus petits : attraction plus forte"]};
      else if (end) o = {big:"U ≈ " + Q.fx(U, 0) + " kJ/mol", bc:Q.DOWN, bs:30, small:(W < 330 ? "U = " : "U = −ΔH_{réseau} = ") + Q.fx(sum, 1) + " − (" + Q.fx(DF[key], 1) + ") = " + Q.fx(U, 1), ss:16, chip:ph ? null : "énergie réticulaire"};
      else if (u <= 0) o = {big:"U(" + key + ") = ?", bs:30, small:["énergie libérée quand les ions gazeux forment le cristal", "quand les ions gazeux forment le cristal"], chip:ph ? null : "énergie réticulaire"};
      else { var i = Math.min(4, Math.floor(u)), V = [a.sub, a.ie, b.at, b.ea][i], N = ["sublimation", "ionisation", "atomisation", "attachement", "cristallisation"], eq = [m + "(s) → " + m + "(g)", m + "(g) → " + m + "⁺(g) + e⁻", half(xx) + " → " + xx + "(g)", xx + "(g) + e⁻ → " + xx + "⁻(g)", m + "⁺(g) + " + xx + "⁻(g) → " + key + "(s)"][i];
        o = i < 4 ? {big:Q.sg(V, 1) + " kJ/mol", bc:V > 0 ? Q.UP : Q.DOWN, bs:30, small:(i + 1) + " · " + N[i] + " : " + eq, ss:16, sc:D.INK, chip:ph ? null : V > 0 ? "à fournir" : "libérée", cc:V > 0 ? Q.UP : Q.DOWN} : {big:"ΔH_{réseau} = ?", bc:Q.DOWN, bs:30, small:"5 · " + N[4] + " : " + eq, ss:16, sc:D.INK, chip:ph ? null : "libérée", cc:Q.DOWN}; }
      o.h = ph ? 70 : 76; Q.head(ctx, W, o);
      var y1 = 10 + o.h + 10, h1 = comp ? (ph ? 208 : 216) : (ph ? 192 : 212), y2 = y1 + h1 + 10, h2 = H - y2 - 10;
      D.card(ctx, 10, y1, W - 20, h1); D.card(ctx, 10, y2, W - 20, h2); G.sc = [10, y1, W - 20, h1]; G.st = [10, y2, W - 20, h2];
      if (comp){ pair(ctx, 10, y1, W - 20, h1, m, xx); cloud(ctx, 10, y2, W - 20, h2, m, xx, demo.on ? st.xe : 5); }
      else { G.pts = null; scene(ctx, 10, y1, W - 20, h1, u, m, xx); stairs(ctx, 10, y2, W - 20, h2, u, m, xx); }
      ro.set(0, Q.fx(DF[key], 1) + " kJ/mol"); ro.set(1, u >= 4 ? Q.fx(sum, 1) + " kJ/mol" : "…"); ro.set(2, end ? Q.fx(U, 0) + " kJ/mol" : "…"); ro.set(3, a.r + " + " + b.r + " = " + (a.r + b.r) + " pm");
      nt.set(end ? "U = " + Q.fx(a.sub, 1) + " + " + Q.fx(a.ie, 1) + " + " + Q.fx(b.at, 1) + " + (" + Q.fx(b.ea, 1) + ") − (" + Q.fx(DF[key], 1) + ") = " + Q.fx(U, 1) + " kJ/mol. Le sel est stable, car l'énergie libérée par le réseau (" + Q.fx(U, 0) + ") dépasse nettement ce qu'il a fallu fournir pour obtenir les ions gazeux (" + Q.fx(sum, 0) + ")." : "On connaît ΔfH° (mesurée) et les quatre premières étapes : la loi de Hess donnera la dernière, la formation du réseau, qu'on ne mesure pas directement.", end ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(); st.T += dt; if (!st.drag) st.ya += dt * 0.35;
      if (demo.on || st.play){ st.t += dt; var comp = vw.value === "comp";
        if (comp){ var q = Math.min(TOUR.length - 1, Math.floor(st.t / 1.8)); if (q !== st.tour){ st.tour = q; ms.set(TOUR[q][0]); hs.set(TOUR[q][1]); } var v1 = 1000 / (MET[ms.value].r + HAL[hs.value].r) + 0.03; st.xe += (v1 - st.xe) * (1 - Math.exp(-dt * 4)); }
        if (demo.on && st.t > (comp ? TOUR.length * 1.8 + 3 : END + HOLD)){ st.di = (st.di + 1) % SEQ.length; begin(); }
        else if (st.play && st.t > END) st.play = false; }
      render(); });
    lp.play();
  }
});

/* ---------- 2. ΔG°, K et Q (refonte vague 7, 26/12/2026 : le mélange change de composition avec T, ΔH° et TΔS° se comparent, la droite se trace) ---------- */
/* dH en kJ/mol, dS en J/(mol·K), d : décimales affichées ; T : domaine utile ; L : domaine de log₁₀ Q ; kd : type de scène ; N : paquets dessinés ; V : volume (m³) de l'enceinte pour 1 mol */
var RXN = [
  {k:"nh3", nom:"N₂ + 3 H₂ ⇌ 2 NH₃ (synthèse)", eq:"N₂ + 3 H₂ ⇌ 2 NH₃", dH:-92.2, dS:-198.7, d:1, T:[250, 900], st:5, T0:300, dm:[300, 700], L:[-6, 9], kd:"gaz", N:6, R:[["N2", 1], ["H2", 3]], P:[["NH3", 2]], fr:"N₂ transformé", q:"À 300 K, NH₃ est favorisé. Et si on chauffe ?"},
  {k:"caco3", nom:"CaCO₃(s) ⇌ CaO(s) + CO₂(g)", eq:"CaCO₃(s) ⇌ CaO(s) + CO₂(g)", dH:178.3, dS:160.5, d:1, T:[700, 1400], st:5, T0:800, dm:[800, 1300], L:[-5, 3], kd:"sol", N:12, V:0.045, fr:"CaCO₃ décomposé", q:"À 800 K, le calcaire tient bon. Et si on chauffe ?"},
  {k:"h2og", nom:"H₂O(l) ⇌ H₂O(g)", eq:"H₂O(l) ⇌ H₂O(g)", dH:44.0, dS:118.8, d:1, T:[280, 460], st:1, T0:298, dm:[298, 430], L:[-3, 2], kd:"liq", N:20, V:0.015, fr:"eau évaporée", q:["À 298 K, l'eau reste surtout liquide. Et si on chauffe ?", "À 298 K : surtout liquide. Et si on chauffe ?"]},
  {k:"glace", nom:"H₂O(s) ⇌ H₂O(l)", eq:"H₂O(s) ⇌ H₂O(l)", dH:6.01, dS:22.0, d:2, T:[240, 310], st:1, T0:260, dm:[260, 290], L:[-0.25, 0.25], kd:"fus", N:19, fr:"glace fondue", q:"À 260 K, la glace est stable. Et si on chauffe ?"},
  {k:"ch4", nom:"CH₄ + 2 O₂ ⇌ CO₂ + 2 H₂O(g)", eq:"CH₄ + 2 O₂ ⇌ CO₂ + 2 H₂O(g)", dH:-802.3, dS:-5.3, d:1, T:[250, 1500], st:5, T0:300, dm:[300, 1500], L:[-10, 170], kd:"gaz", N:7, R:[["CH4", 1], ["O2", 2]], P:[["CO2", 1], ["H2O", 2]], fr:"CH₄ brûlé", q:"La combustion est très favorisée. Et si on chauffe ?"}
];
SFA.sim({
  id:"uc-c05-deltag-k", ch:"c05", tag:"Thermochimie",
  titre:"ΔG° = ΔH° − TΔS° = −RT ln K : le sens d'une réaction selon T et Q",
  resume:"Chauffe le mélange : ΔH° et TΔS° se comparent, ΔG° change de signe à T = ΔH°/ΔS°, K passe par 1 et la composition à l'équilibre bascule. Déplace Q : ΔG = ΔG° + RT ln Q donne le sens spontané.",
  but:"Regarde le mélange quand la température change : sa composition à l'équilibre suit K. Glisse sur la droite ΔG°(T) pour choisir T. Déplace Q (curseur, ou sur l'axe Q · K) pour sortir de l'équilibre et lire ΔG et le sens d'évolution, puis laisse évoluer. ΔH° et ΔS° sont supposés constants. Pendant la démo, seuls T, K et la composition changent ; l'axe Q · K apparaît dès que tu prends la main.",
  aRetenir:"ΔG° = ΔH° − TΔS° et ΔG° = −RT ln K ; ΔG = ΔG° + RT ln Q. ΔG &lt; 0 : sens direct spontané ; ΔG &gt; 0 : sens inverse ; ΔG = 0 : équilibre (Q = K). Si ΔH° et ΔS° ont le même signe, ΔG° change de signe à la température d'inversion T = ΔH°/ΔS°.",
  piege:"ΔG° n'est pas ΔG : le signe de ΔG° fixe K, pas le sens réel, qui dépend de Q. ΔG° &lt; 0 donne K &gt; 1 mais pas « la réaction se fait toujours », et K ne dit rien de la vitesse. ΔH° et ΔS° varient un peu avec T : le simulateur les suppose constants (approximation raisonnable sur quelques centaines de K). Unités : ΔH° en kJ/mol, ΔS° en J/(mol·K). Compositions calculées pour un mélange stœchiométrique sous 1 bar (réactions entre gaz), ou pour 1 mol dans une enceinte fermée (45 L pour CaCO₃, 15 L pour l'eau) : quand il n'y a plus de réactif, Q ne peut plus rejoindre K. Pour l'eau, les valeurs à 298 K donnent 370 K ; avec celles à 373 K (40,7 kJ/mol et 109 J/(mol·K)), on retrouve 373 K, l'ébullition sous 1 bar.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(630, {studio:true}), LN10 = Math.LN10, RD = {H2:0.6, N2:0.76, NH3:0.86, CO2:1.04, H2O:0.8, CH4:0.8, O2:0.76};
    D.adapt(c, function(w){ return w < 400 ? 616 : 630; });
    var rs = k.select("Réaction", RXN.map(function(r){ return [r.k, r.nom]; }), "nh3", function(){ halt(); load(); });
    var tt = k.slider("Température T", 250, 900, 5, 300, "K", function(){ halt(); free(); });
    var lq = k.slider("log₁₀ Q (hors équilibre)", -6, 9, 0.1, 0, "", function(v){ halt(); setQ(v); });
    k.button("▶ Laisser évoluer vers l'équilibre", function(){ halt(); free(); }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["ΔG°", "K", "ΔG", "Température d'inversion ΔH°/ΔS°", "Sens spontané"]);
    var nt = k.note("", "");
    var QT = 2.6, S1 = 3.6, PZ = 2.0, S2 = 3.2, HOLD = 5.6, SEQ = ["nh3", "caco3", "h2og"];
    var st = {T:0, t:0, di:0, temp:300, lg:0, free:true, s:[], v0:300, v1:300, full:false, drag:null}, G = {}, TR = [], M = null, rt = Q.rt();
    function halt(){ demo.stop(); st.full = true; } function free(){ st.free = true; }
    /* enceinte fermée, 1 mol : quand le réactif est épuisé, Q plafonne à RT/(V·10⁵) */
    function lgMax(){ return M.V ? Math.log10(R * Math.round(st.temp) / (1e5 * M.V)) : 1e9; }
    function setQ(v){ st.free = false; st.lg = Math.min(v, lgMax()); lq.set(Math.min(v, Math.floor(lgMax() * 10 + 1e-6) / 10)); }
    function cfg(){ return RXN.filter(function(x){ return x.k === rs.value; })[0]; }
    function load(){ var r = M = cfg(), e = tt.el; e.min = r.T[0]; e.max = r.T[1]; e.step = r.st; tt.set(r.T0); e = lq.el; e.min = r.L[0]; e.max = r.L[1]; lq.el.parentNode.style.display = r.kd === "fus" ? "none" : ""; st.temp = r.T0; st.free = true; st.lg = Math.min(calc(r.T0).lgE, lgMax()); st.v0 = st.v1 = r.T0; seed(); }
    function begin(){ rs.set(SEQ[st.di]); load(); st.t = 0; st.full = false; }
    /* grandeurs affichées : chaque valeur se recalcule à partir des nombres montrés (ΔG° arrondi → K) */
    function calc(T){ var r = M, Tr = Math.round(T), ts = Q.rd(Tr * r.dS / 1000, r.d), g = Q.rd(r.dH - ts, r.d); return {T:Tr, ts:ts, g:g, lgK:g ? -g * 1000 / (R * Tr * LN10) : 0, RT:R * Tr / 1000, lgE:-(r.dH * 1000 - Tr * r.dS) / (R * Tr * LN10)}; }   /* lgE : sans arrondi, pour la composition */
    /* fraction transformée quand le quotient réactionnel vaut 10^lg */
    function frac(lg, T){ var r = M; if (r.k === "nh3") return 1 - 2 / Math.sqrt(4 + Math.sqrt(27) * Math.pow(10, lg / 2)); if (r.k === "ch4"){ var q = Math.pow(10, Math.min(60, lg / 3)); return q / (1 + q); } if (r.V){ var z = Math.pow(10, lg) * 1e5 * r.V / (R * T); return z > 1 - 1e-6 ? 1 : z; } var K = calc(T).lgK; return K > 0 ? 1 : K < 0 ? 0 : 0.5; }
    /* une trajectoire par molécule (coordonnées 0…1) ; un état s par paquet : 0 = réactifs, 1 = produits */
    function seed(){ var g = Q.rnd(7), n = 0, r = M, i; if (r.kd === "gaz"){ r.R.concat(r.P).forEach(function(q){ n += q[1]; }); n *= r.N; } else n = r.N; TR = []; for (i = 0; i < n; i++){ var a = g() * 6.2832, v = 0.13 + g() * 0.12; TR.push({x:0.06 + 0.88 * g(), y:0.06 + 0.88 * g(), vx:Math.cos(a) * v, vy:Math.sin(a) * v * 1.4, r:g() * 6.28, w:(g() - 0.5) * 2.4, h:g()}); } var tg = nOn(); st.s = []; for (i = 0; i < r.N; i++) st.s.push(i < tg ? 1 : 0); }
    /* CaCO₃ et eau : nombre de blocs (ou de molécules) transformés, arrondi au bloc près ; au moins un dès 0,5 %, et au moins un de réactif tant que l'équilibre existe */
    function nOn(){ var f = frac(st.lg, st.temp), n = Math.round(f * M.N); if (M.V){ if (f >= 0.005) n = Math.max(1, n); if (f < 1) n = Math.min(M.N - 1, n); } return n; }
    function move(dt){ var f = Math.sqrt(st.temp / (M.k === "caco3" ? 900 : 300)); TR.forEach(function(q){ q.x += q.vx * dt * f; q.y += q.vy * dt * f; q.r += q.w * dt; if (q.x < 0.03){ q.x = 0.03; q.vx = Math.abs(q.vx); } if (q.x > 0.97){ q.x = 0.97; q.vx = -Math.abs(q.vx); } if (q.y < 0.04){ q.y = 0.04; q.vy = Math.abs(q.vy); } if (q.y > 0.96){ q.y = 0.96; q.vy = -Math.abs(q.vy); } });
      /* chocs entre molécules visibles : elles rebondissent au lieu de se traverser */
      var g = G.vs; if (g && M.kd !== "fus") for (var pass = 0; pass < 2; pass++) for (var a = 0; a < TR.length; a++){ var A = TR[a]; if (!A.on) continue; for (var b = a + 1; b < TR.length; b++){ var B = TR[b]; if (!B.on) continue; var dx = (B.x - A.x) * g[0], dy = (B.y - A.y) * g[1], d = Math.hypot(dx, dy) || 0.01, need = (A.rd + B.rd) * g[2]; if (d >= need) continue; var nx = dx / d, ny = dy / d, ps = Math.min(need - d, 60 * dt) / 2; A.x -= nx * ps / g[0]; A.y -= ny * ps / g[1]; B.x += nx * ps / g[0]; B.y += ny * ps / g[1]; var va = A.vx * g[0] * nx + A.vy * g[1] * ny, vb = B.vx * g[0] * nx + B.vy * g[1] * ny; if (va > vb){ var dv = va - vb; A.vx -= dv * nx / g[0]; A.vy -= dv * ny / g[1]; B.vx += dv * nx / g[0]; B.vy += dv * ny / g[1]; } } }
      var tg = nOn(), i, busy = 0; for (i = 0; i < M.N; i++){ var on = i < tg ? 1 : 0; if (st.s[i] !== on && busy < Math.max(3, M.N / 4)){ busy++; st.s[i] = on ? Math.min(1, st.s[i] + dt / 0.8) : Math.max(0, st.s[i] - dt / 0.8); } } }
    c.pointer(function(type, p){
      var g = G.g, a = G.a, inG = g && p.x > g.l - 10 && p.x < g.r + 12 && p.y > g.t - 8 && p.y < g.b + 16, inA = a && M.kd !== "fus" && p.y > a.y - 18 && p.y < a.y + 20 && p.x > a.l - 14 && p.x < a.r + 14;
      if (type === "move"){ c.cv.style.cursor = inG || inA ? "ew-resize" : "default"; return; }
      if (type === "down" && (inG || inA)){ halt(); st.drag = inG ? "T" : "Q"; }
      if ((type === "down" || type === "drag") && st.drag === "T"){ var v = g.iv(p.x), r = M; tt.set(Math.round(D.clamp(v, r.T[0], r.T[1]) / r.st) * r.st); st.temp = tt.value; free(); k.redraw(); }
      if ((type === "down" || type === "drag") && st.drag === "Q"){ setQ(Math.round(D.clamp(a.iv(p.x), M.L[0], M.L[1]) * 10) / 10); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* ---- l'enceinte et son contenu ---- */
    function vessel(ctx, x, y, w, h, T, fr){
      var r = M, dk = D.dk(ctx), i, u = Math.min(w / (h > 210 ? 11.2 : 12.6), h / 8.8), hot = D.clamp((T - r.T[0]) / (r.T[1] - r.T[0]), 0, 1), ph = 34, vh = h - ph;
      ctx.save(); D.rr(ctx, 10, y - 32, c.W - 20, h + 64, 12); ctx.clip();   /* le halo reste dans la carte */
      /* plaque chauffante et son afficheur */
      D.shadow(ctx, x + w / 2, y + h - 1, w * 0.5, 5, 0.22); D.box(ctx, x + 4, y + h - ph + 6, w - 8, ph - 8, "#dfe4ea", 7);
      D.raw(ctx, function(){ D.rr(ctx, x + 12, y + h - ph + 2, w - 24, 6, 3); ctx.fillStyle = "rgb(" + Math.round(D.lerp(120, 236, hot)) + "," + Math.round(D.lerp(130, 92, hot)) + "," + Math.round(D.lerp(145, 40, hot)) + ")"; ctx.fill(); });
      if (hot > 0.05) D.glow(ctx, x + w / 2, y + h - ph + 4, w * 0.42, "#ff8a3c", 0.28 * hot);
      ctx.restore(); D.lcd(ctx, x + w / 2 - 46, y + h - ph + 11, 92, 20, T + " K", 15);
      /* verre */
      ctx.save(); D.rr(ctx, x, y, w, vh, 12); ctx.fillStyle = dk ? "rgba(150,180,230,.07)" : D.lin(ctx, x, 0, x + w, 0, [[0, "#eaf1f8"], [0.12, "#f8fbfe"], [0.88, "#f8fbfe"], [1, "#e4edf6"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(170,195,235,.55)" : "#93a5bb"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      var pd = u * 0.85, X = function(q){ return x + pd + q.x * (w - 2 * pd); }, n = r.N, floor = r.kd === "sol" ? 0.46 : r.kd === "liq" ? 0.36 * (1 - st.s.reduce(function(a, b){ return a + b; }, 0) / n) : 0, Y = function(q){ return y + pd + q.y * (vh * (1 - floor) - 2 * pd + (floor ? pd * 0.6 : 0)); };
      G.vs = [w - 2 * pd, vh * (1 - floor) - 2 * pd + (floor ? pd * 0.6 : 0), u];
      ctx.save(); D.rr(ctx, x + 1, y + 1, w - 2, vh - 2, 11); ctx.clip();
      if (r.kd === "gaz"){
        var o = 0, sets = r.R.concat(r.P), idx = []; sets.forEach(function(q){ idx.push(o); o += q[1] * n; });
        for (i = 0; i < n; i++){ var s = st.s[i], mx = 0, my = 0, cn = 0, mem = [], j;
          sets.forEach(function(q, a){ for (j = 0; j < q[1]; j++){ var t = TR[idx[a] + i * q[1] + j]; mem.push([q[0], t, a < r.R.length]); if (a < r.R.length){ mx += X(t); my += Y(t); cn++; } } }); mx /= cn; my /= cn;
          if (s > 0.35 && s < 0.65) D.glow(ctx, mx, my, u * 2.2, "#ffc04d", 0.6 * (1 - Math.abs(s - 0.5) / 0.15));
          mem.forEach(function(q){ var on = q[2] ? s < 0.5 : s >= 0.5; q[1].on = q[2] ? s < 0.12 : s > 0.7; q[1].rd = RD[q[0]]; if (!on) return; var f = D.ease(q[2] ? s * 2 : (1 - s) * 2) * 0.94, tx = X(q[1]), ty = Y(q[1]); Q.mol(ctx, q[0], D.lerp(tx, mx, f), D.lerp(ty, my, f), u, q[1].r); }); }
      } else if (r.kd === "sol"){
        /* morceaux de solide : CaCO3 (beige) devient CaO (gris clair) quand son CO2 part */
        var pc = (w - 20) / 4 < 40 ? 3 : 4, nr = n / pc, bw = (w - 20) / pc, bh = Math.min(vh * (pc === 3 ? 0.085 : 0.11), 26); for (i = 0; i < n; i++){ var ci = i % pc, ri = Math.floor(i / pc), bx = x + 10 + ci * bw + (ri ? 0 : bw * 0.0), by = y + vh - 7 - (nr - ri) * (bh + 3), s1 = st.s[i], z = 1 - 0.10 * s1, col = [D.lerp(222, 176, s1), D.lerp(205, 190, s1), D.lerp(170, 206, s1)].map(Math.round), cs = "rgb(" + col.join(",") + ")";
          D.raw(ctx, function(){ D.rr(ctx, bx + bw * 0.04 + bw * (1 - z) / 2, by + bh * (1 - z), bw * 0.92 * z, bh * z, 5); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, D.shade(cs, dk ? -0.1 : 0.35)], [1, D.shade(cs, dk ? -0.4 : -0.12)]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.stroke(); var lab = s1 > 0.5 ? "CaO" : "CaCO_{3}"; D.T(ctx, lab, bx + bw / 2, by + bh / 2 + 1, {s:Q.fit(ctx, lab, 13, 800, 11, bw * 0.9), w:800, c:"#1c2a3d"}); });
          TR[i].on = s1 > 0.7; TR[i].rd = RD.CO2; if (s1 > 0.02){ var e1 = D.ease(s1); Q.mol(ctx, "CO2", D.lerp(bx + bw / 2, X(TR[i]), e1), D.lerp(by + bh * 0.3, Y(TR[i]), e1), u * (0.5 + 0.5 * e1), TR[i].r, Math.min(1, s1 * 2)); } }
      } else if (r.kd === "liq"){
        /* eau liquide : le niveau baisse quand des molécules passent en vapeur */
        var liq = 0; for (i = 0; i < n; i++) liq += 1 - st.s[i]; var lh = vh * 0.36 * liq / n, top = y + vh - lh - 2; if (liq > 0.02){ ctx.fillStyle = dk ? "rgba(90,150,230,.28)" : D.lin(ctx, 0, top, 0, y + vh, [[0, "rgba(150,200,240,.55)"], [1, "rgba(96,160,220,.60)"]]); ctx.beginPath(); ctx.moveTo(x, y + vh); ctx.lineTo(x, top); for (i = 0; i <= 20; i++) ctx.lineTo(x + w * i / 20, top + Math.sin(i * 0.9 + st.T * 2.2) * 1.4); ctx.lineTo(x + w, y + vh); ctx.closePath(); ctx.fill(); }
        for (i = 0; i < n; i++){ var p = TR[i], per = 10, kq = n - 1 - i, lx = x + w * ((kq % per) + 0.6 + (Math.floor(kq / per) % 2) * 0.35) / (per + 0.6), ly = y + vh - u * 0.95 - Math.floor(kq / per) * Math.max(u * 0.9, vh * 0.15) * (0.25 + 0.75 * liq / n), e2 = D.ease(st.s[i]); p.on = st.s[i] > 0.7; p.rd = RD.H2O; Q.mol(ctx, "H2O", D.lerp(lx + Math.sin(st.T * 2 + i * 2) * 3, X(p), e2), D.lerp(ly + Math.cos(st.T * 2.3 + i) * 2, Y(p), e2), u * 0.95, p.r + Math.sin(st.T * 1.4 + i) * 0.4); }
      } else {
        /* glace : molécules rangées en hexagones ; eau liquide : désordonnées, au fond */
        var hx = [], a, b2, R0 = Math.min((w - 2.4 * u) / 5.2, (vh - 2.2 * u) / 3.5), cx = x + w / 2, cy = y + vh * 0.5; [[-0.866, -0.75], [0.866, -0.75], [-1.732, 0.75], [0, 0.75], [1.732, 0.75]].forEach(function(q){ for (a = 0; a < 6; a++){ var px = q[0] + Math.sin(a * Math.PI / 3), py = q[1] + Math.cos(a * Math.PI / 3); if (!hx.some(function(z){ return Math.hypot(z[0] - px, z[1] - py) < 0.1; })) hx.push([px, py]); } });
        var nn = hx.length, liq2 = 0; hx.sort(function(p, q){ return p[1] - q[1]; }); for (i = 0; i < n; i++) liq2 += st.s[i]; var lh2 = vh * 0.46 * liq2 / n; if (lh2 > 2){ ctx.fillStyle = dk ? "rgba(90,150,230,.26)" : "rgba(140,195,238,.5)"; ctx.fillRect(x, y + vh - lh2, w, lh2); }
        if (st.s[0] < 0.5 || liq2 < n){ ctx.save(); ctx.globalAlpha = 1 - liq2 / n; for (a = 0; a < nn; a++) for (b2 = a + 1; b2 < nn; b2++) if (Math.hypot(hx[a][0] - hx[b2][0], hx[a][1] - hx[b2][1]) < 1.08) D.line(ctx, [[cx + hx[a][0] * R0, cy + hx[a][1] * R0], [cx + hx[b2][0] * R0, cy + hx[b2][1] * R0]], "#8fb4d8", 1.6, [3, 4]); ctx.restore(); }
        for (i = 0; i < Math.min(n, nn); i++){ var e3 = D.ease(st.s[i]), pr = 7, li = x + w * ((i % pr) + 0.62 + (Math.floor(i / pr) % 2) * 0.3) / (pr + 0.5) + Math.sin(st.T * 1.6 + i * 1.7) * u * 0.35, lj = y + vh - u * 0.8 - Math.floor(i / pr) * vh * 0.145 + Math.cos(st.T * 1.9 + i * 2.3) * u * 0.25, vb = 1.2 * Math.sin(st.T * 9 + i * 2); Q.mol(ctx, "H2O", D.lerp(cx + hx[i][0] * R0 + vb, li, e3), D.lerp(cy + hx[i][1] * R0, lj, e3), u * 0.95, D.lerp(i % 2 ? 0 : Math.PI, TR[i].r, e3)); }
      }
      ctx.restore();
      D.line(ctx, [[x + 7, y + 14], [x + 7, y + vh - 18]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.9)", 3);
    }
    /* ---- ΔH° et TΔS° côte à côte ; ΔG° = l'écart entre les deux ---- */
    function bars(ctx, x, y, w, h, v){
      var r = M, mx = Math.max(Math.abs(r.dH), Math.abs(r.T[1] * r.dS / 1000)), neg = r.dH < 0, fs = w < 140 ? 13 : 14.5, t0 = y + 44, zero = neg ? t0 + 24 : y + h - 26, len = neg ? y + h - 26 - zero : zero - t0 - 24, s = len / mx, xa = x + w * 0.24, xb = x + w * 0.76, bw = Math.min(40, w * 0.26), hal = Q.halo(ctx);
      function Y(e){ return zero - e * s; }
      D.T(ctx, "ΔH°", xa, neg ? zero - 14 : zero + 15, {s:fs, w:800, c:D.ORANGE === "#e08a1e" ? "#b4650a" : D.ORANGE}); D.T(ctx, "TΔS°", xb, neg ? zero - 14 : zero + 15, {s:fs, w:800, c:D.BLUE});
      [[xa, r.dH, "#e08a1e"], [xb, v.ts, "#2f7fd1"]].forEach(function(q){ var y0 = Math.min(zero, Y(q[1])), hh = Math.max(2, Math.abs(q[1]) * s); D.rr(ctx, q[0] - bw / 2, y0, bw, hh, 4); ctx.fillStyle = D.dk(ctx) ? q[2] : D.lin(ctx, q[0] - bw / 2, 0, q[0] + bw / 2, 0, [[0, D.shade(q[2], 0.25)], [1, q[2]]]); ctx.fill(); });
      D.line(ctx, [[x, zero], [x + w, zero]], D.rgba(D.INK, 0.55), 1.8);
      var yh = Y(r.dH), ys = Y(v.ts), col = v.g < 0 ? Q.DOWN : D.RED, mid = x + w / 2, sg = neg ? 1 : -1;
      D.T(ctx, Q.fx(r.dH, r.d), xa, yh + sg * 13, {s:fs, w:800, c:"#b4650a", halo:hal}); D.T(ctx, Q.fx(v.ts, r.d), xb, ys + sg * 13, {s:fs, w:800, c:D.BLUE, halo:hal});
      /* flèche ΔG° : du sommet de TΔS° à celui de ΔH° */
      D.line(ctx, [[xa + bw / 2, yh], [mid + 7, yh]], D.rgba(col, 0.6), 1.4, [3, 3]); D.line(ctx, [[xb - bw / 2, ys], [mid - 7, ys]], D.rgba(col, 0.6), 1.4, [3, 3]);
      var gf = "ΔG° = ΔH° − TΔS°", gl = "= " + Q.sg(v.g, r.d) + " kJ/mol", gs = Q.fit(ctx, gf, 15, 800, 11, w + 6); D.T(ctx, gf, mid, y + 9, {s:gs, w:800}); D.T(ctx, gl, mid, y + 29, {s:Q.fit(ctx, gl, gs + 1.5, 800, 11, w + 6), w:800, c:v.g ? col : D.BLUE});
      if (Math.abs(yh - ys) > 5) D.arrow(ctx, mid, ys, mid, yh, col, 4.5, Math.min(12, Math.abs(yh - ys) * 0.7));
    }
    /* ---- axe logarithmique : Q rejoint K ---- */
    function axis(ctx, x, y, w, h, v, mute){
      var r = M, L = r.L, l = x + 34, rr = x + w - 34, ay = y + 47, ph = w < 380, dl = v.lgK - st.lg, sat = !!r.V && v.lgE > lgMax() + 1e-6 && st.lg > lgMax() - 0.02, eq = r.kd === "fus" ? !v.g : !sat && Math.abs(dl) < 0.02, gQ = eq ? 0 : r.kd === "fus" ? v.g : Q.rd(v.g + Q.rd(v.RT * LN10 * st.lg, r.d), r.d), dir = gQ < 0 ? 1 : -1, col = eq ? D.BLUE : sat ? "#b4650a" : D.INK, fs = ph ? 14 : 15;
      var X = function(q){ return l + (D.clamp(q, L[0], L[1]) - L[0]) / (L[1] - L[0]) * (rr - l); }; G.a = {l:l, r:rr, y:ay, iv:function(px){ return L[0] + (px - l) / (rr - l) * (L[1] - L[0]); }};
      var lim = sat && !gQ;   /* juste à la limite : la dernière goutte vient de partir, Q ≈ K */ if (!gQ && !sat) eq = true; if (mute) return {g:gQ, eq:eq, dir:dir, sat:sat, lim:lim};
      var tl = r.kd === "fus" ? (eq ? "glace et eau coexistent" : dir > 0 ? "la glace fond" : "la glace est stable") : eq ? "Q = K : équilibre" : sat ? (r.k === "caco3" ? "plus de CaCO₃ : Q reste < K" : "plus d'eau liquide : Q reste < K").replace("reste < K", lim ? "≈ K" : "reste < K") : dir > 0 ? "Q < K : sens direct →" : "Q > K : ← sens inverse";
      if (sat && !eq && D.tw(ctx, tl + "ΔG = −00,0 kJ/mol", 13, 800) > w - 48) tl = tl.replace("Q reste < K", "Q < K"); fs = Math.min(fs, Q.fit(ctx, tl + "ΔG = −00,0 kJ/mol", fs, 800, 11, w - 48)); D.T(ctx, tl, x + 16, y + 15, {s:fs, w:800, a:"left", c:col}); D.T(ctx, "ΔG " + (lim ? "≈ 0" : "= " + (eq ? "0" : Q.sg(gQ, r.d))) + " kJ/mol", x + w - 16, y + 15, {s:fs, w:800, a:"right", c:col});
      D.line(ctx, [[l, ay], [rr, ay]], D.rgba(D.INK, 0.45), 2); var stp = L[1] - L[0] > 100 ? 50 : L[1] - L[0] > 12 ? 3 : L[1] - L[0] > 6 ? 2 : 1, e; for (e = Math.ceil(L[0] / stp) * stp; e <= L[1] + 1e-9; e += stp){ D.line(ctx, [[X(e), ay - 4], [X(e), ay + 4]], D.rgba(D.INK, 0.45), 1.4); D.T(ctx, e ? "10" + Q.sup(e) : "1", X(e), ay + 16, {s:12, w:700, c:D.MUT}); }
      var lgQ = r.kd === "fus" ? 0 : st.lg, xk = X(v.lgK), xq = X(lgQ); if (!eq && Math.abs(xk - xq) > 22) D.arrow(ctx, xq + (xk > xq ? 9 : -9), ay, xk + (xk > xq ? -9 : 9), ay, col, 4, 11);
      D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#6aa8ff" : D.BLUE; ctx.beginPath(); ctx.moveTo(xk, ay - 1); ctx.lineTo(xk - 8, ay - 14); ctx.lineTo(xk + 8, ay - 14); ctx.closePath(); ctx.fill(); }); D.T(ctx, "K", xk + (!eq && xk < xq ? -17 : 17), ay - 8, {s:14, w:800, c:D.BLUE, halo:Q.halo(ctx)});
      D.ball(ctx, xq, ay, 7.5, eq ? D.BLUE : col); if (Math.abs(xk - xq) > 12) D.T(ctx, "Q", xq + (xq > xk ? 16 : -16), ay - 10, {s:14, w:800, c:col, halo:Q.halo(ctx)});
      return {g:gQ, eq:eq, dir:dir, sat:sat, lim:lim};
    }
    /* ---- droite ΔG°(T), tracée par la température ---- */
    function graph(ctx, x, y, w, h, v){
      var r = M, l = x + 50, rr = x + w - 20, t = y + 32, b = y + h - 34, a0 = r.dH - r.T[0] * r.dS / 1000, a1 = r.dH - r.T[1] * r.dS / 1000, lo = Math.min(a0, a1, 0), hi = Math.max(a0, a1, 0), pad = (hi - lo) * 0.06; if (r.k !== "ch4"){ lo -= pad; } hi += pad; var hal = Q.halo(ctx), dk = D.dk(ctx), up = r.dS < 0, ti = r.dH * 1000 / r.dS, inv = ti > r.T[0] && ti < r.T[1];
      function X(T){ return l + (T - r.T[0]) / (r.T[1] - r.T[0]) * (rr - l); } function Y(g){ return b - (g - lo) / (hi - lo) * (b - t); }
      G.g = {l:l, r:rr, t:t, b:b, iv:function(px){ return r.T[0] + (px - l) / (rr - l) * (r.T[1] - r.T[0]); }};
      ctx.fillStyle = dk ? "rgba(62,207,154,.10)" : "rgba(15,122,92,.08)"; ctx.fillRect(l, Y(0), rr - l, b - Y(0)); ctx.fillStyle = dk ? "rgba(255,122,122,.09)" : "rgba(200,55,45,.06)"; ctx.fillRect(l, t, rr - l, Y(0) - t);
      D.T(ctx, "ΔG° (kJ/mol)", x + 14, y + 16, {s:13, w:800, a:"left"}); D.T(ctx, "T (K)", rr, b + 28, {s:13, w:800, a:"right"}); if (st.full) D.T(ctx, "↔ glisse pour changer T", x + w - 16, y + 16, {s:12, w:700, a:"right", c:D.MUT});
      function nice(sp, n){ var q = sp / n, p = Math.pow(10, Math.floor(Math.log10(q))), m = q / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
      var sy = nice(hi - lo, 4), sx = nice(r.T[1] - r.T[0], w < 380 ? 4 : 6), q; for (q = Math.ceil(lo / sy) * sy; q <= hi + 1e-9; q += sy){ var q1 = Math.abs(q) < 1e-9 ? 0 : q; if (Y(q1) < t + 2 && q1) continue; D.line(ctx, [[l, Y(q1)], [rr, Y(q1)]], D.rgba(D.INK, q1 ? 0.07 : 0.55), q1 ? 1 : 1.8); D.T(ctx, Q.fx(q1, sy < 1 ? 1 : 0), l - 7, Y(q1), {s:12, w:700, a:"right", c:D.MUT}); }
      for (q = Math.ceil(r.T[0] / sx) * sx; q <= r.T[1] + 1e-9; q += sx) D.T(ctx, Q.fx(q, 0), X(q), b + 14, {s:12, w:700, c:D.MUT});
      var kh = (Y(0) - t), kb = b - Y(0), zs = w < 380 ? 13 : 14; if (kb > 24) D.T(ctx, w < 380 ? "K > 1" : "K > 1 : produits favorisés", up ? rr - 8 : l + 8, r.k === "ch4" ? Y(0) + 40 : b - 12, {s:zs, w:800, a:up ? "right" : "left", c:Q.DOWN}); if (kh > 24) D.T(ctx, w < 380 ? "K < 1" : "K < 1 : réactifs favorisés", up ? l + 8 : rr - 8, t + 12, {s:zs, w:800, a:up ? "left" : "right", c:D.RED});
      var g = function(T){ return r.dH - T * r.dS / 1000; }, v0 = st.full ? r.T[0] : st.v0, v1 = st.full ? r.T[1] : st.v1; D.line(ctx, [[X(v0), Y(g(v0))], [X(v1), Y(g(v1))]], D.INK, 3.2);
      var T = st.temp, px = X(T), py = Y(g(T)); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8eef8" : D.INK; ctx.beginPath(); ctx.moveTo(px, b - 1); ctx.lineTo(px - 6, b + 7); ctx.lineTo(px + 6, b + 7); ctx.closePath(); ctx.fill(); }); if (Math.abs(py - Y(0)) > 8) D.arrow(ctx, px, Y(0), px, py, v.g < 0 ? Q.DOWN : D.RED, 4, 10);
      if (inv && (st.full || (ti >= st.v0 - 0.5 && ti <= st.v1 + 0.5))){ D.ball(ctx, X(ti), Y(0), 7, D.BLUE); var tx = "inversion : " + Math.round(ti) + " K", so = w < 380 ? 13 : 14, tw = D.tagW(ctx, tx, {s:so}); var edge = function(){ return up ? Math.max(X(ti) - 13 - tw, l - 2) : Math.min(X(ti) + 13, rr + 4 - tw); }; if (up ? edge() + tw > X(ti) + 10 : edge() < X(ti) + 2){ tx = Math.round(ti) + " K"; tw = D.tagW(ctx, tx, {s:so}); }   /* étiquette courte sur les petits écrans */
        D.tag(ctx, tx, edge() + tw / 2, Y(0) - (up ? 27 : 20), {s:so, c:D.BLUE}); }
      D.grip(ctx, px, py, v.g < 0 ? Q.DOWN : v.g > 0 ? D.RED : D.BLUE, 8);
    }
    /* K tout près de 1 : assez de chiffres pour lire K > 1 ou K < 1 */
    function kTxt(lg){ if (Math.abs(lg) < 1e-9) return "1"; for (var n = 2, t; n <= 5; n++){ t = Q.numL(lg, n); if (!/^1(,0+)?$/.test(t)) return t; } return t; }
    function render(){
      if (!st.free && st.lg > lgMax()) st.lg = lgMax(); var ctx = c.ctx, W = c.W, H = c.H, ph = W < 400, r = M, v = calc(st.temp), Kt = kTxt(v.lgK), col = v.g < 0 ? Q.DOWN : v.g > 0 ? D.RED : D.BLUE, fr = r.kd === "fus" ? st.s.reduce(function(a, b){ return a + b; }, 0) / r.N : frac(st.lg, st.temp), ask = demo.on && st.t < QT;
      c.clear(); D.bg(ctx, W, H, 24);
      var ti0 = r.dH * 1000 / r.dS, atI = Math.abs(st.temp - ti0) < 0.6 && !ask, o = {h:ph ? 70 : 74, big:"K = " + Kt, bs:30, bc:col, chip:"T = " + v.T + " K", cs:ph ? 15 : 16, cc:D.INK, small:ask ? r.q : atI && r.k === "h2og" ? "ébullition : 370 K calculé, 373 K mesuré" : v.g < 0 ? "ΔG° < 0, donc K > 1 : produits favorisés" : v.g > 0 ? "ΔG° > 0, donc K < 1 : réactifs favorisés" : "température d'inversion : ΔG° = 0, K = 1", ss:15.5, sc:ask ? D.INK : col}; Q.head(ctx, W, o);
      var x1 = 10, w1 = W - 20, y1 = 20 + o.h, band = !demo.on, h2 = band ? 76 : 0, h1 = band ? (ph ? 238 : 246) : (ph ? 306 : 316), y2 = y1 + h1 + 8, y3 = y2 + (band ? h2 + 8 : 0), h3 = H - y3 - 10; D.card(ctx, x1, y1, w1, h1); if (band) D.card(ctx, x1, y2, w1, h2); D.card(ctx, x1, y3, w1, h3);
      var vw = Math.round(w1 * (ph ? 0.60 : 0.60)); D.T(ctx, r.eq, x1 + 14, y1 + 17, {s:Q.fit(ctx, r.eq, 15, 800, 11, vw - 16), w:800, a:"left"});
      vessel(ctx, x1 + 14, y1 + 32, vw - 14, h1 - 32 - 32, v.T, fr);
      var ft = r.fr + " : " + (fr > 0.995 ? (r.V && fr < 1 ? "> 99" : fr < 0.99995 || r.k === "ch4" ? "≈ 100" : "100") : fr > 0 && fr < 0.0005 ? "< 0,1" : fr < 0.0995 ? S.fmt(fr * 100, 1) : Q.fx(fr * 100, 0)) + " %"; D.T(ctx, ft, x1 + 14 + (vw - 14) / 2, y1 + h1 - 15, {s:Q.fit(ctx, ft, 15, 800, 11, vw - 8), w:800, c:D.INK});
      bars(ctx, x1 + vw + (ph ? 8 : 16), y1 + 8, w1 - vw - (ph ? 16 : 30), h1 - 12, v);
      var a = axis(ctx, x1, y2, w1, h2, v, !band); if (!band) G.a = null; graph(ctx, x1, y3, w1, h3, v);
      /* lectures */
      var ti = r.dH * 1000 / r.dS, inv = ti > r.T[0] && ti < r.T[1], rtq = Q.rd(v.RT * LN10 * st.lg, r.d);
      if (st.free && r.kd !== "fus") lq.set(st.lg);
      ro.set(0, Q.sg(v.g, r.d) + " kJ/mol"); ro.set(1, Kt); ro.set(2, (a.lim ? "≈ 0" : a.eq ? "0" : Q.sg(a.g, r.d)) + " kJ/mol"); ro.set(3, inv ? Math.round(ti) + " K" : "pas d'inversion à température réaliste"); ro.set(4, a.eq ? "équilibre" : a.sat ? "→ direct, mais le réactif est épuisé" : a.dir > 0 ? "→ sens direct" : "← sens inverse");
      var why = r.k === "ch4" ? "TΔS° reste négligeable devant ΔH° : la combustion est favorisée à toute température réaliste." : r.dH < 0 ? "ΔH° &lt; 0 et ΔS° &lt; 0 : favorisée à basse température, défavorisée à haute température." : "ΔH° &gt; 0 et ΔS° &gt; 0 : favorisée par l'entropie, donc à haute température.";
      nt.set("ΔG° = " + Q.fx(r.dH, r.d) + " − " + v.T + " × " + (r.dS < 0 ? "(" + Q.fx(r.dS, 1) + ")" : Q.fx(r.dS, 1)) + "/1000 = " + Q.fx(v.g, r.d) + " kJ/mol ; K = exp(−ΔG°/RT) = " + Kt + (a.eq || r.kd === "fus" ? "" : " ; ΔG = " + Q.fx(v.g, r.d) + " + RT ln Q = " + Q.fx(v.g, r.d) + (rtq < 0 ? " − " : " + ") + Q.fx(Math.abs(rtq), r.d) + " = " + Q.fx(a.g, r.d) + " kJ/mol") + ". " + why + (a.sat ? (r.k === "caco3" ? " Tout le CaCO₃ est décomposé : la pression de CO₂ ne peut plus monter, Q reste inférieur à K et il n'y a pas d'équilibre." : " Toute l'eau est en vapeur : la pression ne peut plus monter, Q reste inférieur à K et il n'y a pas d'équilibre.") : "") + (r.V ? " Le dessin est arrondi au " + (r.k === "caco3" ? "bloc" : "vingtième") + " près." : "") + (r.k === "h2og" ? " Avec ΔH° et ΔS° à 298 K, on trouve une inversion à 370 K ; avec les valeurs à 373 K, on trouve 373 K : l'ébullition." : "") + (r.kd === "fus" ? " Glace et eau pures : leurs activités valent 1, donc Q = 1 et ΔG = ΔG° ; une seule des deux phases subsiste, sauf à 273 K." : "") + (Math.abs(v.T - 298) > 400 ? " Loin de 298 K, ΔH° et ΔS° ne sont plus vraiment constants : résultat indicatif." : ""), Math.abs(v.T - 298) > 400 ? "warn" : "ok");
    }
    load();
    k.draw(function(){ if (!demo.on && st.drag !== "T") st.temp = tt.value; render(); });
    var lp = k.loop(function(){ var dt = rt(); st.T += dt; var r = M;
      if (demo.on){ st.t += dt; var t = st.t - QT, ti = r.dH * 1000 / r.dS, T = t < 0 ? r.dm[0] : t < S1 ? D.lerp(r.dm[0], ti, D.ease(t / S1)) : t < S1 + PZ ? ti : t < S1 + PZ + S2 ? D.lerp(ti, r.dm[1], D.ease((t - S1 - PZ) / S2)) : r.dm[1]; st.temp = T; tt.set(T); if (t > S1 + PZ + S2 + HOLD){ st.di = (st.di + 1) % SEQ.length; begin(); } }
      st.v0 = Math.min(st.v0, st.temp); st.v1 = Math.max(st.v1, st.temp);
      if (st.free && demo.on) st.lg = Math.min(calc(st.temp).lgE, lgMax());   /* démo : la composition est celle de l'équilibre à la température affichée */
      else if (st.free){ var g = Math.min(calc(st.temp).lgE, lgMax()), d = g - st.lg, sp = (r.L[1] - r.L[0]) * 0.02; st.lg = Math.abs(d) < sp * dt * 6 + 0.004 ? g : st.lg + d * (1 - Math.exp(-dt * 3.2)); }
      move(dt); render(); });
    lp.play();
  }
});

/* ---------- 3. Énergies de liaison (refonte vague 7, 26/12/2026 : les liaisons se rompent puis se forment une à une, le compteur suit) ---------- */
var EB = {HH:436, ClCl:243, HCl:431, NN3:945, NH:391, CH:413, CC:347, CC2:614, OO2:498, CO2:799, CO2c:745, OH:463};
var NAMES = {HH:"H–H", ClCl:"Cl–Cl", HCl:"H–Cl", NN3:"N≡N", NH:"N–H", CH:"C–H", CC:"C–C", CC2:"C=C", OO2:"O=O", CO2:"C=O", OH:"O–H"};
/* modèles 3D (unité ≈ longueur dessinée d'une liaison) : atomes [élément, x, y, z], liaisons [i, j, ordre, clé] ; clé absente : liaison qui n'est ni rompue ni formée */
var ELM = (function(){ var t = 1.18 / Math.sqrt(3), s = Math.sqrt(3) / 2, M = {
  H2:{a:[["H", -0.52, 0, 0], ["H", 0.52, 0, 0]], b:[[0, 1, 1, "HH"]]}, Cl2:{a:[["Cl", -0.95, 0, 0], ["Cl", 0.95, 0, 0]], b:[[0, 1, 1, "ClCl"]]}, HCl:{a:[["H", -0.9, 0, 0], ["Cl", 0.55, 0, 0]], b:[[0, 1, 1, "HCl"]]},
  O2:{a:[["O", -0.72, 0, 0], ["O", 0.72, 0, 0]], b:[[0, 1, 2, "OO2"]]}, N2:{a:[["N", -0.7, 0, 0], ["N", 0.7, 0, 0]], b:[[0, 1, 3, "NN3"]]},
  H2O:{a:[["O", 0, 0.28, 0], ["H", -0.95, -0.46, 0], ["H", 0.95, -0.46, 0]], b:[[0, 1, 1, "OH"], [0, 2, 1, "OH"]]}, CO2:{a:[["O", -1.35, 0, 0], ["C", 0, 0, 0], ["O", 1.35, 0, 0]], b:[[0, 1, 2, "CO2"], [1, 2, 2, "CO2"]]},
  NH3:{a:[["N", 0, 0.25, 0], ["H", 0, -0.18, 1.02], ["H", 0.92, -0.18, -0.5], ["H", -0.92, -0.18, -0.5]], b:[[0, 1, 1, "NH"], [0, 2, 1, "NH"], [0, 3, 1, "NH"]]},
  CH4:{a:[["C", 0, 0, 0], ["H", t, t, t], ["H", -t, t, -t], ["H", t, -t, -t], ["H", -t, -t, t]], b:[[0, 1, 1, "CH"], [0, 2, 1, "CH"], [0, 3, 1, "CH"], [0, 4, 1, "CH"]]},
  C2H4:{a:[["C", -0.75, 0, 0], ["C", 0.75, 0, 0], ["H", -1.35, 0.98, 0], ["H", -1.35, -0.98, 0], ["H", 1.35, 0.98, 0], ["H", 1.35, -0.98, 0]], b:[[0, 1, 2, "CC2"], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]]},
  C2H6:{a:[["C", -0.82, 0, 0], ["C", 0.82, 0, 0], ["H", -1.22, 1.06, 0], ["H", -1.22, -0.53, 1.06 * s], ["H", -1.22, -0.53, -1.06 * s], ["H", 1.22, -1.06, 0], ["H", 1.22, 0.53, 1.06 * s], ["H", 1.22, 0.53, -1.06 * s]], b:[[0, 1, 1, "CC"], [0, 4, 1, "CH"], [1, 7, 1, "CH"], [0, 2, 1], [0, 3, 1], [1, 5, 1], [1, 6, 1]]}}; return M; })();
/* R, P : [modèle, x, y] ; map : pour chaque atome des produits, son numéro parmi les atomes des réactifs ; dh : mesure (kJ/mol) ; w : nombre d'H2O formées */
var REAC = [
  {k:"hcl", z:1.55, nom:"H₂ + Cl₂ → 2 HCl", R:[["H2", -2.1, 0], ["Cl2", 1.9, 0]], P:[["HCl", -1.95, 0], ["HCl", 2.05, 0]], map:[[0, 2], [1, 3]], dh:-184.6, w:0},
  {k:"nh3", z:1.2, nom:"N₂ + 3 H₂ → 2 NH₃", R:[["N2", -3.1, 0], ["H2", 0.9, 1.45], ["H2", 3.5, 0], ["H2", 0.9, -1.45]], P:[["NH3", -2.4, 0.1], ["NH3", 2.4, 0.1]], map:[[0, 2, 4, 6], [1, 3, 5, 7]], dh:-92.2, w:0},
  {k:"h2o", z:1.35, nom:"2 H₂ + O₂ → 2 H₂O(g)", R:[["H2", -2.8, 1.1], ["H2", -2.8, -1.1], ["O2", 2.5, 0]], P:[["H2O", -2.3, 0], ["H2O", 2.3, 0]], map:[[4, 0, 2], [5, 1, 3]], dh:-483.6, w:2},
  {k:"ch4", z:1, nom:"CH₄ + 2 O₂ → CO₂ + 2 H₂O(g)", R:[["CH4", -3.6, 0], ["O2", 2.9, 1.5], ["O2", 2.9, -1.5]], P:[["CO2", -3.2, 0], ["H2O", 3, 1.6], ["H2O", 3, -1.6]], map:[[5, 0, 7], [6, 1, 3], [8, 2, 4]], dh:-802.3, w:2},
  {k:"c2h4", z:1.38, nom:"C₂H₄ + H₂ → C₂H₆", R:[["C2H4", -2.0, 0], ["H2", 2.9, 0]], P:[["C2H6", 0, 0]], map:[[0, 1, 2, 3, 6, 4, 5, 7]], dh:-136.4, w:0}
];
SFA.sim({
  id:"uc-c05-energies-liaison", ch:"c05", tag:"Thermochimie",
  titre:"Estimer ΔH par les énergies de liaison",
  resume:"Les liaisons des réactifs se rompent une à une (énergie à fournir), celles des produits se forment (énergie libérée) : le compteur donne ΔH ≈ Σ liaisons rompues − Σ liaisons formées, à comparer à la mesure.",
  but:"Regarde chaque liaison se rompre, puis se former : le niveau d'énergie monte puis redescend. Clique sur une liaison pour la rompre toi-même, glisse sur le graphe pour revoir un instant. Choisis une réaction, puis teste l'effet de la valeur de l'énergie C=O et de l'état de l'eau (gaz ou liquide) sur l'écart avec la mesure.",
  aRetenir:"ΔH ≈ Σ E(liaisons rompues) − Σ E(liaisons formées) en phase gazeuse. Rompre coûte de l'énergie (+), former en libère (−). C'est une estimation : les énergies sont des moyennes sur de nombreuses molécules.",
  piege:"Les liaisons formées s'écrivent en négatif : ne les additionne pas avec le même signe. Valable en phase gazeuse : si l'eau est liquide, retire encore 44 kJ par mole d'eau condensée. Les énergies de C=O varient : 799 kJ/mol dans CO₂, ≈ 745 dans un aldéhyde ou une cétone ; choisir la mauvaise valeur fausse le résultat de ≈ 100 kJ. Le trajet dessiné (tout rompre, puis tout former) sert au bilan : ce n'est pas le mécanisme réel.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(620, {studio:true});
    D.adapt(c, function(w){ return w < 400 ? 606 : 620; });
    var rs = k.select("Réaction", REAC.map(function(r){ return [r.k, r.nom]; }), "ch4", function(){ halt(); load(); finish(); });
    var co = k.seg("E(C=O) retenue", [[799, "799 (dans CO₂)"], [745, "745 (carbonyle)"]], 799, function(){ halt(); finish(); });
    var lq = k.toggle("H₂O formée à l'état liquide (−44 kJ/mol)", false, function(){ halt(); load(); finish(); });
    k.button("▶ Rejouer la réaction", function(){ halt(); load(); st.p = 0; st.w = 0.4; st.goal = null; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["Σ liaisons rompues", "Σ liaisons formées", "ΔH estimé", "ΔH mesuré", "Écart"]);
    var nt = k.note("", "");
    var SEQ = ["ch4", "nh3", "h2o", "hcl"], HOLD = 6, QT = 2.4;
    var st = {T:0, p:0, w:QT, di:0, hold:0, play:false, goal:null, drag:false}, G = {}, M = null, rt = Q.rt();
    function halt(){ demo.stop(); st.play = false; st.goal = null; }
    function finish(){ st.p = M.N; }
    function begin(){ rs.set(SEQ[st.di]); co.set(799); lq.set(false); load(); st.p = 0; st.w = QT; st.hold = 0; }
    /* atomes, liaisons et positions « atomes séparés » (écartées par relaxation) */
    function load(){
      var r = REAC.filter(function(x){ return x.k === rs.value; })[0], at = [], br = [], fo = [], keep = [], i;
      r.R.forEach(function(m){ var o = at.length, T = ELM[m[0]]; T.a.forEach(function(a){ at.push({el:a[0], R:{m:m, l:a.slice(1)}}); }); T.b.forEach(function(b){ var q = {a:b[0] + o, b:b[1] + o, o:b[2], k:b[3]}; (b[3] ? br : keep).push(q); }); });
      r.P.forEach(function(m, mi){ var T = ELM[m[0]], mp = r.map[mi]; T.a.forEach(function(a, j){ at[mp[j]].P = {m:m, l:a.slice(1)}; }); T.b.forEach(function(b){ if (b[3]) fo.push({a:mp[b[0]], b:mp[b[1]], o:b[2], k:b[3]}); }); });
      /* corps rigides : atomes reliés par des liaisons conservées */
      var bod = at.map(function(a, j){ return j; }); keep.forEach(function(q){ var u = bod[q.a], v = bod[q.b]; bod = bod.map(function(z){ return z === v ? u : z; }); });
      var ids = bod.filter(function(v, j){ return bod.indexOf(v) === j; }), pos = ids.map(function(id, j){ var a = at[id]; return [(a.R.m[1] + a.R.l[0] * 1.4 + a.P.m[1]) / 2 + Math.cos(j * 2.4) * 0.3, (a.R.m[2] + a.R.l[1] * 1.4 + a.P.m[2]) / 2 + Math.sin(j * 2.4) * 0.3, keep.length && bod.filter(function(z){ return z === id; }).length > 1 ? 1.7 : 1.02]; });
      /* un atome séparé attend à l'écart des molécules encore entières et de celles déjà reformées avant lui */
      var obs = ids.map(function(id){ var o = [], mR = r.R.indexOf(at[id].R.m), mP = r.P.indexOf(at[id].P.m); at.forEach(function(a){ if (r.R.indexOf(a.R.m) > mR) o.push([a.R.m[1] + a.R.l[0], a.R.m[2] + a.R.l[1]]); if (r.P.indexOf(a.P.m) < mP) o.push([a.P.m[1] + a.P.l[0], a.P.m[2] + a.P.l[1]]); }); return o; });
      for (var it = 0; it < 500; it++){ pos.forEach(function(q, z){ obs[z].forEach(function(b){ var dx = q[0] - b[0], dy = q[1] - b[1], d = Math.hypot(dx, dy) || 0.01, need = q[2] + 0.35; if (d < need){ q[0] += dx / d * (need - d) * 0.5; q[1] += (dy / d || 0.3) * (need - d) * 0.5; } }); }); for (i = 0; i < pos.length; i++) for (var j = i + 1; j < pos.length; j++){ var dx = pos[j][0] - pos[i][0], dy = pos[j][1] - pos[i][1], d = Math.hypot(dx, dy) || 0.01, need = (pos[i][2] + pos[j][2]) * 1.02; if (d < need){ var f = (need - d) / d / 2; pos[i][0] -= dx * f; pos[i][1] -= dy * f; pos[j][0] += dx * f; pos[j][1] += dy * f; } } pos.forEach(function(q){ q[0] = D.clamp(q[0], -5.1 / r.z, 5.1 / r.z); q[1] = D.clamp(q[1], -(q[2] > 1.5 ? 0.75 : 2.05 / r.z), q[2] > 1.5 ? 0.75 : 2.05 / r.z); }); }
      at.forEach(function(a, j){ a.b = ids.indexOf(bod[j]); var h = at[bod[j]]; a.F = [pos[a.b][0], pos[a.b][1]]; a.off = [a.R.l[0] - h.R.l[0], a.R.l[1] - h.R.l[1], a.R.l[2] - h.R.l[2]]; });
      var cond = lq.value && r.w ? 1 : 0;
      M = {r:r, at:at, br:br, fo:fo, keep:keep, ord:br.map(function(q, j){ return j; }), nb:br.length, nf:fo.length, cond:cond, N:br.length + 1 + fo.length + cond, dt:Math.min(1.15, 10.4 / (br.length + fo.length))};
    }
    function en(key){ return key === "CO2" ? +co.value : EB[key]; }
    function sums(){ var sb = 0, sf = 0; M.br.forEach(function(q){ sb += en(q.k); }); M.fo.forEach(function(q){ sf += en(q.k); }); var cd = M.cond ? 44 * M.r.w : 0; return {sb:sb, sf:sf, cd:cd, dH:sb - sf - cd, exp:M.r.dh - cd}; }
    function list(L){ var o = []; L.forEach(function(q){ var f = o.filter(function(z){ return z[0] === q.k; })[0]; if (f) f[1]++; else o.push([q.k, 1]); }); return o; }
    function txt(L){ return list(L).map(function(q){ return q[1] + " " + NAMES[q[0]]; }).join(" + "); }
    /* p : 0 … nb = ruptures ; nb … nb + 1 = pause, atomes séparés ; puis nf formations ; puis condensation */
    function level(p){ var e = 0, j; for (j = 0; j < M.nb; j++) if (p >= j + 0.55) e += en(M.br[M.ord[j]].k); for (j = 0; j < M.nf; j++) if (p >= M.nb + 1 + j + 0.55) e -= en(M.fo[j].k); if (M.cond && p >= M.N - 0.45) e -= 44 * M.r.w; return e; }
    c.pointer(function(type, p){
      var hit = -1, inG = G.g && p.y > G.g.t - 10 && p.y < G.g.b + 14, inS = G.s && p.y > G.s[1] && p.y < G.s[1] + G.s[3];
      if (G.mid && inS){ var bd = 26; G.mid.forEach(function(q){ var d = Math.hypot(p.x - q[0], p.y - q[1]); if (d < bd){ bd = d; hit = q[2]; } }); }
      if (type === "move"){ c.cv.style.cursor = hit >= 0 ? "pointer" : inG ? "ew-resize" : inS ? "pointer" : "default"; return; }
      if (type === "down"){
        if (inG){ halt(); st.drag = true; }
        else if (inS){ var was = st.p; halt(); if (was >= M.N){ load(); st.p = 0; return; }
          var n = Math.min(M.nb, Math.ceil(was - 0.001)); if (hit >= 0 && n < M.nb){ var at0 = M.ord.indexOf(hit); if (at0 >= n){ M.ord.splice(at0, 1); M.ord.splice(n, 0, hit); st.p = n; st.goal = n + 1; } } else if (n >= M.nb){ st.goal = M.N; } } }
      if ((type === "down" || type === "drag") && st.drag){ st.p = D.clamp((p.x - G.g.l) / (G.g.r - G.g.l), 0, 1) * M.N; render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 400, s = sums(), p = st.p, T = st.T, end = p >= M.N, i, o, hal = Q.halo(ctx), e = level(p), q0 = p <= 0;
      c.clear(); D.bg(ctx, W, H, 24);
      var opr = Q.fx(s.sb, 0) + " − " + Q.fx(s.sf, 0) + (s.cd ? " − " + s.cd : "") + " = " + Q.sg(s.dH, 0), nb = M.nb, ndB = D.clamp(Math.floor(p + 0.45), 0, nb), ndF = D.clamp(Math.floor(p - nb - 1 + 0.45), 0, M.nf);
      /* la phrase et le compteur changent ensemble : on annonce une liaison quand elle vient d'être comptée */
      if (end) o = {big:"ΔH ≈ " + Q.sg(s.dH, 0) + " kJ/mol", bc:s.dH < 0 ? Q.DOWN : Q.UP, bs:30, small:[opr + " : réaction " + (s.dH < 0 ? "exothermique" : "endothermique"), opr], ss:15.5, chip:"mesuré : " + Q.sg(s.exp, 0), cc:D.INK, cs:ph ? 14 : 15};
      else if (q0) o = {big:"ΔH = ?", bs:30, small:["rompre des liaisons, en former d'autres : quel bilan ?", "liaisons rompues puis formées : quel bilan ?"], ss:15.5};
      else if (!ndB) o = {big:"0 kJ/mol", bs:30, small:"on commence par rompre les liaisons des réactifs", ss:16};
      else if (ndB < nb || p < nb + 0.25){ var kb = M.br[M.ord[ndB - 1]].k; o = {big:Q.sg(e, 0) + " kJ/mol", bc:Q.UP, bs:30, small:"liaison " + NAMES[kb] + " rompue : +" + en(kb), ss:16, sc:Q.UP, chip:"énergie fournie", cc:Q.UP}; }
      else if (!ndF) o = {big:"+" + Q.fx(s.sb, 0) + " kJ/mol", bc:Q.UP, bs:30, small:"toutes ces liaisons sont rompues : " + txt(M.br), ss:16, sc:Q.UP};
      else if (M.cond && p >= M.N - 0.45) o = {big:Q.sg(e, 0) + " kJ/mol", bc:Q.DOWN, bs:30, small:"condensation de l'eau : " + M.r.w + " × (−44) = −" + 44 * M.r.w, ss:16, sc:Q.DOWN, chip:"bilan en cours", cc:D.MUT};
      else { var kf = M.fo[ndF - 1].k; o = {big:Q.sg(e, 0) + " kJ/mol", bc:e < 0 ? Q.DOWN : D.INK, bs:30, small:"liaison " + NAMES[kf] + " formée : −" + en(kf), ss:16, sc:Q.DOWN, chip:"bilan en cours", cc:D.MUT}; }
      o.h = ph ? 70 : 76; Q.head(ctx, W, o);
      /* ---- la scène : molécules, atomes séparés, nouvelles molécules ---- */
      var y1 = 20 + o.h, h1 = ph ? 258 : 272, y2 = y1 + h1 + 10, h2 = H - y2 - 10, x1 = 10, w1 = W - 20; G.s = [x1, y1, w1, h1]; D.card(ctx, x1, y1, w1, h1);
      var cx = W / 2, cy = y1 + h1 / 2 + 10, u = Math.min(w1 / 11.9, (h1 - 60) / 5.6) * M.r.z;
      var eq = M.r.nom.replace("(g)", M.cond ? "(l)" : "(g)"); D.T(ctx, eq, cx, y1 + 19, {s:Q.fit(ctx, eq, ph ? 16 : 18, 800, 12, w1 - 24), w:800});
      var lastB = {}, firstF = {};
      M.br.forEach(function(q, j){ var n = M.ord.indexOf(j); [q.a, q.b].forEach(function(a){ var b = M.at[a].b; lastB[b] = Math.max(lastB[b] == null ? -1 : lastB[b], n); }); });
      M.fo.forEach(function(q, j){ [q.a, q.b].forEach(function(a){ var b = M.at[a].b; if (firstF[b] == null) firstF[b] = nb + 1 + j; }); });
      var cu = M.cond ? D.ease(D.clamp((p - (M.N - 1)) / 0.9, 0, 1)) : 0, py = 1.55 / (M.r.z > 1.2 ? 1.12 : 1);
      /* vue de chaque modèle : inclinaison et balancement choisis pour que tous les atomes restent visibles */
      var VIEW = {NH3:[0, 0.2, 0.42], CH4:[0.12, 0.26, 0.16], C2H6:[0.42, 0.16, 0.2], C2H4:[0.1, 0.35, 0.18], H2O:[0, 0.4, 0.1]};
      function place(site, phs){ var m = site.m, V = VIEW[m[0]] || [0, 0.5, 0.15], v = Q.rot(site.l, V[0] + Math.sin(T * 0.8 + phs + m[1]) * V[1], V[2]), mx = m[1], my = m[2]; if (cu && m[0] === "H2O"){ var wi = M.r.P.indexOf(m) - (M.r.k === "ch4" ? 1 : 0); mx = D.lerp(mx, (wi ? 1 : -1) * (M.r.k === "ch4" ? 1.5 : 1.35) + (M.r.k === "ch4" ? 1 : 0), cu); my = D.lerp(my, -py, cu); } if (cu && m[0] === "CO2") my += 0.85 * cu; return [cx + (mx + v[0]) * u, cy - (my + v[1]) * u + Math.sin(T * 1.3 + m[1] + m[2]) * 1.5, v[2]]; }
      function posAt(pp){ return M.at.map(function(a, j){ var r = place(a.R, 0), f = [cx + (a.F[0] + a.off[0]) * u + Math.sin(T * 1.1 + j) * 2, cy - (a.F[1] + a.off[1]) * u + Math.cos(T * 1.3 + j * 2) * 2, a.off[2]], pr = place(a.P, 0.7), l = D.ease(D.clamp((pp - lastB[a.b] - 0.25) / 0.75, 0, 1)), g = D.ease(D.clamp((pp - firstF[a.b]) / 0.6, 0, 1)); var o3 = [0, 1, 2].map(function(z){ return D.lerp(D.lerp(r[z], f[z], l), pr[z], g); }); o3[2] += 2.4 * Math.max(Math.sin(l * Math.PI), Math.sin(g * Math.PI));   /* un atome en route passe devant les autres */ return o3; }); }
      var pos = posAt(p);
      /* eau liquide : une nappe au fond, où les molécules se rangent */
      if (cu > 0){ ctx.save(); D.rr(ctx, x1 + 1, y1 + 1, w1 - 2, h1 - 2, 11); ctx.clip(); ctx.globalAlpha = cu; var yt = cy + (py - 0.95) * u + (1 - cu) * 30; ctx.fillStyle = D.lin(ctx, 0, yt, 0, y1 + h1, [[0, "rgba(150,200,240,.55)"], [1, "rgba(96,160,220,.60)"]]); ctx.beginPath(); ctx.moveTo(x1, y1 + h1); ctx.lineTo(x1, yt); for (i = 0; i <= 24; i++) ctx.lineTo(x1 + w1 * i / 24, yt + Math.sin(i * 0.8 + T * 2) * 1.8); ctx.lineTo(x1 + w1, y1 + h1); ctx.closePath(); ctx.fill(); ctx.restore(); }
      var items = [], tags = []; G.mid = [];
      function bond(q, a, pop, col){ var A = pos[q.a], B = pos[q.b]; items.push({z:Math.min(A[2], B[2]) - 0.1, f:function(){ if (a > 0) Q.bond(ctx, A[0], A[1], B[0], B[1], q.o, u * 0.2, a); if (pop > 0) D.glow(ctx, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2, u * 1.25, col, pop * 0.8); }}); return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }
      /* étiquette d'énergie : la place la plus dégagée autour de la liaison, d'après la trajectoire des atomes pendant toute l'étape */
      function spot(key, q, p0, p1, txt0){ if (st.sp && st.sp.key === key + "|" + W + rs.value) return st.sp.at; var Pz = [0, 0.33, 0.66, 1].map(function(f){ return posAt(D.lerp(p0, p1, f)); }), A = Pz[q.o ? 0 : 0][q.a], B = Pz[0][q.b], last = Pz[3], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; if (key.charAt(0) === "f"){ mx = (last[q.a][0] + last[q.b][0]) / 2; my = (last[q.a][1] + last[q.b][1]) / 2; } var hw = D.tw(ctx, txt0, ph ? 18 : 20, 800) / 2 + 3, best = null;
        [1.25, 1.6, 2.0, 2.5].forEach(function(R0, ri){ for (var a = 0; a < 16; a++){ var an = a * Math.PI / 8 - Math.PI / 2, tx = mx + Math.cos(an) * (R0 * u / Math.sqrt(M.r.z) + hw * 0.6), ty = my + Math.sin(an) * R0 * u / Math.sqrt(M.r.z); if (tx - hw < x1 + 6 || tx + hw > x1 + w1 - 6 || ty < y1 + 48 || ty > y1 + h1 - 30) continue; var dm = 1e9; Pz.forEach(function(P){ P.forEach(function(s0, ai){ var ra = (M.at[ai].el === "H" ? 0.36 : 0.52) * u, dx = Math.max(0, Math.abs(s0[0] - tx) - hw), dy = Math.max(0, Math.abs(s0[1] - ty) - 10); dm = Math.min(dm, Math.hypot(dx, dy) - ra); }); }); var sc = Math.min(dm, 9) - ri * 1.6; if (!best || sc > best.sc) best = {sc:sc, at:[tx, ty]}; } });
        st.sp = {key:key + "|" + W + rs.value, at:best ? best.at : [mx, Math.max(y1 + 50, my - u)]}; return st.sp.at; }
      M.keep.forEach(function(q){ bond(q, 1, 0); });
      M.br.forEach(function(q, j){ var n = M.ord.indexOf(j), v = p - n; if (v < 0.55){ var mid = bond(q, 1 - D.clamp((v - 0.15) / 0.4, 0, 1), v > 0 ? Math.sin(D.clamp(v / 0.55, 0, 1) * Math.PI) : 0, "#ff9a3c"); if (v <= 0) G.mid.push([mid[0], mid[1], j]); } if (v > 0.25 && v < 1){ var bs = spot("b" + n, q, n, n + 1, "+" + en(q.k)); tags.push(["+" + en(q.k), bs[0], bs[1], Q.UP, D.clamp(Math.min((v - 0.25) * 6, (1 - v) * 5), 0, 1)]); } });
      M.fo.forEach(function(q, j){ var v = p - nb - 1 - j; if (v > 0.3) bond(q, D.clamp((v - 0.3) / 0.3, 0, 1), v < 1 ? Math.sin(D.clamp((v - 0.3) / 0.7, 0, 1) * Math.PI) : 0, "#4cc38a"); if (v > 0.3 && v < 1){ var bs = spot("f" + j, q, nb + 1 + j, nb + 2 + j, "−" + en(q.k)); tags.push(["−" + en(q.k), bs[0], bs[1], Q.DOWN, D.clamp(Math.min((v - 0.3) * 6, (1 - v) * 5), 0, 1)]); } });
      M.at.forEach(function(a, j){ var rr = {H:0.36, C:0.5, N:0.5, O:0.5, Cl:0.62}[a.el] * u * (1 + pos[j][2] * 0.05); items.push({z:pos[j][2], f:function(){ Q.atom(ctx, pos[j][0], pos[j][1], rr, a.el, {lab:a.el, s:Math.max(11, rr * 0.95), lt:a.el !== "H"}); }}); });
      items.sort(function(a, b){ return a.z - b.z; }).forEach(function(q){ q.f(); });
      tags.forEach(function(q){ ctx.save(); ctx.globalAlpha = q[4]; D.T(ctx, q[0], q[1], q[2], {s:ph ? 18 : 20, w:800, c:q[3], halo:hal, hw:5}); ctx.restore(); });
      var cap = q0 ? (demo.on ? "" : "clique sur une liaison pour la rompre") : p >= nb && p < nb + 1 ? (M.keep.length ? "fragments séparés" : "atomes séparés") + (st.goal == null && !demo.on && !st.play && !st.drag ? " : clique pour former les produits" : "") : "";
      if (cap) D.T(ctx, cap, cx, y1 + h1 - 14, {s:Q.fit(ctx, cap, 14, 700, 11, w1 - 28), w:700, c:D.MUT, halo:hal});
      /* ---- le chemin d'énergie ---- */
      D.card(ctx, x1, y2, w1, h2);
      var tb = "rompre : " + txt(M.br), tf = "former : " + txt(M.fo), fs = Math.min(Q.fit(ctx, tb, 14, 800, 11, w1 / 2 - 22), Q.fit(ctx, tf, 14, 800, 11, w1 / 2 - 22));
      D.T(ctx, tb, x1 + 14, y2 + 16, {s:fs, w:800, a:"left", c:Q.UP}); D.T(ctx, tf, x1 + w1 - 14, y2 + 16, {s:fs, w:800, a:"right", c:Q.DOWN});
      var g = {l:x1 + 34, r:x1 + w1 - (ph ? 92 : 112), t:y2 + 58, b:y2 + h2 - 30}, lo = Math.min(0, s.dH, s.exp), hi = s.sb; G.g = g;
      function X(v){ return g.l + v / M.N * (g.r - g.l); } function Y(v){ return g.b - (v - lo) / (hi - lo) * (g.b - g.t); }
      D.line(ctx, [[g.l - 6, Y(0)], [x1 + w1 - 12, Y(0)]], D.rgba(D.INK, 0.4), 1.4, [5, 5]); D.T(ctx, "0", g.l - 13, Y(0), {s:14, w:800, c:D.MUT}); D.T(ctx, "énergie (kJ/mol)", x1 + 14, y2 + h2 - 14, {s:12, w:700, a:"left", c:D.MUT});
      var up = [[X(0), Y(0)]], dn = [], lv = 0, j, done = p, last = [X(0), Y(0)];
      function step(arr, i0, dE){ var v = done - i0; if (v <= 0) return; var a = X(i0 + 0.3), y0 = Y(lv), y9 = Y(lv + dE), f = D.ease(D.clamp((v - 0.3) / 0.5, 0, 1)); arr.push([Math.min(X(done), a), y0]); if (v > 0.3){ arr.push([a, D.lerp(y0, y9, f)]); if (f >= 1) arr.push([Math.min(X(done), X(i0 + 1)), y9]); } last = arr[arr.length - 1]; if (v >= 1 || f >= 1) lv += dE; }
      for (j = 0; j < nb; j++) step(up, j, en(M.br[M.ord[j]].k));
      if (done > nb){ up.push([X(Math.min(done, nb + 0.5)), Y(lv)]); dn.push([X(Math.min(done, nb + 0.5)), Y(lv)]); dn.push([X(Math.min(done, nb + 1)), Y(lv)]); last = dn[dn.length - 1]; for (j = 0; j < M.nf; j++) step(dn, nb + 1 + j, -en(M.fo[j].k)); if (M.cond) step(dn, M.N - 1, -44 * M.r.w); }
      D.line(ctx, up, Q.UP, 3.6); if (dn.length > 1) D.line(ctx, dn, Q.DOWN, 3.6);
      if (done >= nb) D.T(ctx, "+" + Q.fx(s.sb, 0), X(nb + 0.5), Y(s.sb) - 16, {s:ph ? 15 : 16, w:800, c:Q.UP});
      if (!end) D.grip(ctx, last[0], last[1], done > nb + 0.5 ? Q.DOWN : Q.UP, 7);
      else {
        /* bilan : ΔH estimé (flèche bleue) et niveau mesuré (trait gris), à la même échelle */
        var xa = g.r + 14, xe = x1 + w1 - 12, ye = Y(s.dH), ym = Y(s.exp); D.line(ctx, [[g.r, ye], [xa + 6, ye]], Q.DOWN, 3.6); if (Math.abs(Y(0) - ye) >= 8) D.arrow(ctx, xa, Y(0), xa, ye + (s.dH < 0 ? -2 : 2), D.BLUE, 5, Math.min(13, Math.abs(Y(0) - ye) * 0.6)); D.line(ctx, [[xa + 12, ym], [xe, ym]], "#6b7686", 4);
        D.T(ctx, "ΔH estimé", xe, Y(0) - 32, {s:ph ? 13 : 14, w:800, a:"right", c:D.BLUE}); D.T(ctx, "≈ " + Q.sg(s.dH, 0), xe, Y(0) - 13, {s:ph ? 17 : 19, w:800, a:"right", c:D.BLUE});
        D.T(ctx, "mesuré " + Q.sg(s.exp, 0), xe, Math.max(ye, ym) + 15, {s:ph ? 13 : 14.5, w:800, a:"right", c:D.dk(ctx) ? "#aab6c8" : "#4b5768"});
        D.T(ctx, "−" + Q.fx(s.sf, 0) + (s.cd ? " − " + s.cd : ""), X(nb + 1 + M.nf * 0.42) + 8, Y(s.sb - s.sf * 0.42) - 14, {s:ph ? 15 : 16, w:800, a:"left", c:Q.DOWN, halo:hal}); }
      /* lectures */
      var dev = s.dH - s.exp, pc = Math.abs(dev) / Math.abs(s.exp) * 100, warn = pc > 8;
      co.set(co.value); (function(){ var bx = k.ctrl.querySelectorAll(".seg")[0]; if (bx) bx.parentNode.style.display = M.r.k === "ch4" ? "" : "none"; })();
      var tg = k.ctrl.querySelector(".ctl.tg"); if (tg) tg.style.display = M.r.w ? "" : "none";
      ro.set(0, p >= nb ? "+" + Q.fx(s.sb, 0) + " kJ/mol" : "…"); ro.set(1, end ? "−" + Q.fx(s.sf, 0) + " kJ/mol" : "…"); ro.set(2, end ? Q.sg(s.dH, 0) + " kJ/mol" : "…"); ro.set(3, Q.sg(s.exp, 0) + " kJ/mol"); ro.set(4, end ? Q.sg(s.dH - Q.rd(s.exp, 0), 0) + " kJ/mol (" + S.fmt(pc, pc < 1 ? 1 : 0) + " %)" : "…");
      function dev2(L){ return list(L).map(function(q){ return q[1] + " × " + en(q[0]); }).join(" + "); }
      nt.set(end ? "ΔH ≈ (" + dev2(M.br) + ") − (" + dev2(M.fo) + ")" + (s.cd ? " − " + s.cd : "") + " = " + Q.fx(s.dH, 0) + " kJ/mol ; mesure : " + Q.fx(s.exp, 1) + " kJ/mol. " + (warn ? (M.r.k === "ch4" && +co.value === 745 ? "Écart supérieur à 8 % : 745 kJ/mol est la valeur d'un aldéhyde ou d'une cétone ; dans CO₂, C=O vaut 799." : "Écart supérieur à 8 % : ces énergies sont des moyennes sur de nombreuses molécules, elles ne décrivent pas exactement celles-ci.") : "Bonne estimation pour une méthode aussi simple.") + (M.keep.length ? " Les quatre liaisons C–H de C₂H₄ sont conservées : on ne les compte pas." : "") : "Rompre une liaison demande de l'énergie ; en former une en libère. Suis le niveau d'énergie sur le graphe.", end ? (warn ? "warn" : "ok") : "");
    }
    load();
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(); st.T += dt;
      if (demo.on || st.play){
        if (st.w > 0) st.w -= dt;
        else if (st.p < M.N) st.p = Math.min(M.N, st.p + dt / M.dt);
        else if (demo.on){ st.hold += dt; if (st.hold > HOLD){ st.di = (st.di + 1) % SEQ.length; begin(); } } else st.play = false;
      } else if (st.goal != null){ st.p = Math.min(st.goal, st.p + dt / M.dt); if (st.p >= st.goal) st.goal = null; }
      render(); });
    lp.play();
  }
});

/* ---------- 4. Calorimétrie ---------- */
var METAUX = [["Cu","cuivre",0.385],["Al","aluminium",0.897],["Fe","fer",0.449],["Zn","zinc",0.388],["Ag","argent",0.235],["Pb","plomb",0.129]];
SFA.sim({
  id:"uc-c05-calorimetrie", ch:"c05", tag:"Thermochimie",
  titre:"Calorimétrie : mélange thermique et neutralisation",
  resume:"Q = m·c·ΔT, bilan de chaleur nul dans un calorimètre : trouve la température finale d'un mélange ou la ΔT d'une neutralisation HCl/NaOH.",
  but:"Mode mélange : plonge un métal chaud dans de l'eau et regarde les deux températures se rejoindre en T<sub>f</sub>. Mode neutralisation : mélange un acide et une base fortes et lis l'élévation de température ; la quantité limitante fixe la chaleur dégagée. Le bouton « Rejouer » relance l'expérience.",
  aRetenir:"Σ Q = 0 dans un système isolé : m₁c₁(T<sub>f</sub> − T₁) + m₂c₂(T<sub>f</sub> − T₂) + C<sub>cal</sub>(T<sub>f</sub> − T₂) = 0. Pour une réaction : q = −n·ΔH, absorbée par la solution : ΔT = q/(m·c + C<sub>cal</sub>). ΔH<sub>neutralisation</sub> ≈ −55,8 kJ/mol de H₂O formée, acide fort + base forte.",
  piege:"Le calorimètre absorbe aussi de la chaleur (capacité C<sub>cal</sub>) : l'ignorer fait sous-estimer la chaleur dégagée. La réaction est limitée par le réactif en défaut. Modèle : solution diluée de masse volumique 1,00 g/mL et capacité thermique massique 4,18 J/(g·K), pertes de chaleur négligées.",
  build:function(k, S){
    var c = k.canvas(470);
    var md = k.seg("Mode", [["mix","Mélange eau + métal"],["neu","Neutralisation HCl + NaOH"]], "mix", function(){ tt = 0; });
    var mt = k.select("Métal (mélange)", METAUX.map(function(m){ return [m[0], m[1] + " (c = " + S.fmt(m[2], 3) + " J/(g·K))"]; }), "Cu");
    var m1 = k.slider("Masse du métal", 10, 500, 5, 100, "g");
    var t1 = k.slider("Température du métal", 30, 300, 5, 150, "°C");
    var m2 = k.slider("Masse d'eau", 50, 500, 5, 200, "g");
    var t2 = k.slider("Température initiale de l'eau", 5, 40, 1, 20, "°C");
    var cc = k.slider("Capacité du calorimètre C<sub>cal</sub>", 0, 200, 5, 20, "J/K");
    var ca = k.slider("Concentration HCl", 0.2, 2, 0.1, 1, "mol/L");
    var cb = k.slider("Concentration NaOH", 0.2, 2, 0.1, 1, "mol/L");
    var vv = k.slider("Volume de chaque solution", 25, 100, 5, 50, "mL");
    k.button("Rejouer l'expérience", function(){ tt = 0; }, true);
    var ro = k.readouts(["Résultat", "Chaleur échangée", "Détail"]);
    var nt = k.note("", "ok");
    var tt = 0;
    var MC = {Cu:"#c9803f", Al:"#b9c2cc", Fe:"#6b7280", Zn:"#9aa5b1", Ag:"#d8dee6", Pb:"#566070"};
    var lp = k.loop(function(dt){ if (tt < 9){ tt += dt; k.redraw(); } }); lp.play();
    function lerp(a, b, u){ return a + (b - a) * u; }
    function waterCol(T){ var f = Math.max(0, Math.min(1, (T - 5) / 70)); return "rgb(" + Math.round(lerp(150, 242, f)) + "," + Math.round(lerp(200, 170, f)) + "," + Math.round(lerp(242, 140, f)) + ")"; }
    function beaker(x, y, w, h, level, col, label){
      var ctx = c.ctx; ctx.save();
      ctx.fillStyle = col; ctx.globalAlpha = 0.85; S.draw.rrect(c, x + 3, y + h * (1 - level), w - 6, h * level - 3, 8); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = "#7c8a9c"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - 4, y - 6); ctx.lineTo(x, y); ctx.lineTo(x, y + h - 10); ctx.quadraticCurveTo(x, y + h, x + 10, y + h); ctx.lineTo(x + w - 10, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 10); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 4, y - 6); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 8, y + 12); ctx.lineTo(x + 8, y + h - 24); ctx.stroke();
      ctx.restore(); if (label) S.draw.text(c, label, x + w / 2, y + h + 16, {size:11.5, color:"#334155", weight:700});
    }
    function thermo(x, y, h, T, lo, hi){
      var ctx = c.ctx, f = Math.max(0, Math.min(1, (T - lo) / (hi - lo)));
      ctx.save(); ctx.fillStyle = "#fff"; ctx.strokeStyle = "#7c8a9c"; ctx.lineWidth = 2; S.draw.rrect(c, x - 6, y, 12, h, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d6392f"; S.draw.rrect(c, x - 2.5, y + h - 6 - f * (h - 18), 5, f * (h - 18) + 6, 2.5); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y + h + 4, 9, 0, 7); ctx.fillStyle = "#d6392f"; ctx.fill(); ctx.strokeStyle = "#7c8a9c"; ctx.stroke();
      for (var i = 0; i <= 4; i++){ var yy = y + h - 6 - i / 4 * (h - 18); S.draw.line(c, x + 7, yy, x + 12, yy, "#94a3b8", 1.2); S.draw.text(c, Math.round(lo + (hi - lo) * i / 4) + "", x + 16, yy, {size:9, color:"#64748b", align:"left"}); }
      ctx.restore();
    }
    k.draw(function(){
      var Pl = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, ph = W < 420, mixm = md.value === "mix";
      [mt, m1, t1, m2, t2].forEach(function(q){ q.el.parentNode.style.display = mixm ? "" : "none"; });
      [ca, cb, vv].forEach(function(q){ q.el.parentNode.style.display = mixm ? "none" : ""; });
      UC.bg(c, "#f6f9fc", "#ffffff");
      var g = 1 - Math.exp(-tt / 1.8), cwv = 4.184, sceneH = 230;
      var Tm, Tw, Tf, q, curves, tmax = 9, ylo, yhi;
      if (mixm){
        var M = METAUX.filter(function(x){ return x[0] === mt.value; })[0], cm = M[2];
        Tf = (m1.value * cm * t1.value + (m2.value * cwv + cc.value) * t2.value) / (m1.value * cm + m2.value * cwv + cc.value);
        q = m1.value * cm * (t1.value - Tf); Tm = lerp(t1.value, Tf, g); Tw = lerp(t2.value, Tf, g);
        ylo = Math.min(t2.value, Tf) - 8; yhi = t1.value + 12;
        var bw = Math.min(150, W * 0.4), bx = W / 2 - bw / 2 - (ph ? 10 : 20), by = 40, bh = 150, lev = Math.min(0.85, 0.4 + m2.value / 800);
        beaker(bx, by, bw, bh, lev, waterCol(Tw), "eau : " + S.fmt(Tw, 1) + " °C");
        /* bloc métallique chauffé */
        var mw = 26 + m1.value / 14, mx = bx + bw / 2 - mw / 2, my = by + bh - mw - 8;
        var hot = Math.max(0, Math.min(1, (Tm - 40) / 240));
        S.draw.glow(c, mx + mw / 2, my + mw / 2, mw * 1.6, "#ff7a2f", 0.1 + 0.65 * hot);
        var gr = ctx.createLinearGradient(mx, my, mx + mw, my + mw); gr.addColorStop(0, UC.shade(MC[mt.value] || "#9aa5b1", 0.4)); gr.addColorStop(1, UC.shade(MC[mt.value] || "#9aa5b1", -0.3));
        ctx.save(); ctx.fillStyle = gr; S.draw.rrect(c, mx, my, mw, mw, 4); ctx.fill(); ctx.fillStyle = "rgba(255,90,20," + (0.5 * hot) + ")"; S.draw.rrect(c, mx, my, mw, mw, 4); ctx.fill(); ctx.restore();
        S.draw.text(c, mt.value, mx + mw / 2, my + mw / 2, {size:12, color:"#fff", weight:800});
        S.draw.label(c, "métal : " + S.fmt(Tm, 0) + " °C", bx + bw / 2, by - 16, {color:"#9a3412", size:11.5});
        /* flux de chaleur */
        var flow = (1 - g) * Math.min(1, Math.abs(q) / 20000 + 0.35);
        for (var i = 0; i < 4; i++){ var u = ((tt * 0.9) + i / 4) % 1, ang = -Math.PI / 2 + (i - 1.5) * 0.7, rr = 18 + u * 38; ctx.save(); ctx.globalAlpha = flow * (1 - u); S.draw.arrow(c, mx + mw / 2 + Math.cos(ang) * (mw / 2 + 4), my + mw / 2 + Math.sin(ang) * (mw / 2 + 4), mx + mw / 2 + Math.cos(ang) * (mw / 2 + rr), my + mw / 2 + Math.sin(ang) * (mw / 2 + rr), "#e0452f", 2.6); ctx.restore(); }
        thermo(W - (ph ? 54 : 70), 40, 140, Tw, Math.floor(Math.min(t2.value, Tf) / 10) * 10, Math.ceil(Math.max(Tf, t2.value + 5) / 10) * 10);
        S.draw.text(c, "thermomètre (eau)", W - (ph ? 54 : 70), 26, {size:10, color:Pl.grey, weight:700});
        ro.set(0, "T<sub>f</sub> = " + S.fmt(Tf, 1) + " °C"); ro.set(1, S.fmt(q, 0) + " J cédés par le métal"); ro.set(2, "ΔT eau = " + S.fmt(Tf - t2.value, 1) + " K");
        nt.set("T<sub>f</sub> = (" + m1.value + " × " + S.fmt(cm, 3) + " × " + t1.value + " + (" + m2.value + " × 4,184 + " + cc.value + ") × " + t2.value + ") / (" + m1.value + " × " + S.fmt(cm, 3) + " + " + m2.value + " × 4,184 + " + cc.value + ") = " + S.fmt(Tf, 1) + " °C." + (Tf > 95 ? " Attention : eau proche de l'ébullition, la vaporisation (non modélisée) fausserait le résultat." : ""), Tf > 95 ? "warn" : "ok");
        curves = [[Tm, t1.value, Pl.red, "métal"], [Tw, t2.value, Pl.acc, "eau"]];
      } else {
        var na = ca.value * vv.value / 1000, nb = cb.value * vv.value / 1000, nr = Math.min(na, nb), qq = nr * 55.8e3, mtot = 2 * vv.value * 1.0, T0 = 20;
        var dT = qq / (mtot * 4.18 + cc.value), lim = Math.abs(na - nb) < 1e-9 ? "mélange stœchiométrique" : (na < nb ? "HCl en défaut : NaOH en excès" : "NaOH en défaut : HCl en excès");
        Tf = T0 + dT; Tw = lerp(T0, Tf, g); ylo = T0 - 3; yhi = Math.max(T0 + 8, Tf + 4); q = qq;
        var bw2 = Math.min(90, W * 0.24), lev1 = 0.35 + vv.value / 400, pour = Math.min(1, tt / 1.6);
        beaker(14, 70, bw2, 120, lev1 * (1 - pour * 0.9), "#d9e6f8", "HCl " + S.fmt(ca.value, 1) + " mol/L");
        beaker(W / 2 - bw2 / 2 - (ph ? 24 : 6), 70, bw2, 120, lev1 * (1 - pour * 0.9), "#f1dcec", "NaOH " + S.fmt(cb.value, 1) + " mol/L");
        var rx = W - bw2 - (ph ? 54 : 84); beaker(rx, 60, bw2 + 20, 140, Math.min(0.85, 0.15 + pour * (lev1 * 1.3)), waterCol(Tw), "mélange : " + S.fmt(Tw, 1) + " °C");
        S.draw.arrow(c, 14 + bw2 + 6, 110, rx - 4, 110, Pl.red, 2.6 * pour + 0.5);
        thermo(W - (ph ? 28 : 40), 40, 140, Tw, Math.floor(ylo / 5) * 5, Math.ceil(yhi / 5) * 5);
        ro.set(0, "ΔT = " + S.fmt(dT, 2) + " K"); ro.set(1, S.fmt(qq, 0) + " J"); ro.set(2, "n limitant = " + S.fmt(nr, 3) + " mol");
        nt.set("q = n·|ΔH| = " + S.fmt(nr, 3) + " × 55,8·10³ = " + S.fmt(qq, 0) + " J ; ΔT = q/(m·c + C<sub>cal</sub>) = " + S.fmt(qq, 0) + " / (" + S.fmt(mtot, 0) + " × 4,18 + " + cc.value + ") = " + S.fmt(dT, 2) + " K. " + lim + ". (n(HCl) = " + S.fmt(na, 3) + " mol ; n(NaOH) = " + S.fmt(nb, 3) + " mol)", "ok");
        curves = [[Tw, T0, Pl.red, "mélange"]];
      }
      /* graphe T(t) : l'expérience se déroule dans le temps */
      var gx0 = 52, gx1 = W - 14, gy0 = sceneH + 24, gy1 = H - 36;
      S.draw.panel(c, 8, sceneH + 6, W - 16, H - sceneH - 14, {shadow:false, title:"Température en fonction du temps"});
      function X(t){ return gx0 + t / tmax * (gx1 - gx0); } function Y(T){ return gy1 - (T - ylo) / (yhi - ylo) * (gy1 - gy0 - 10); }
      S.draw.line(c, gx0, gy1, gx1, gy1, "#94a3b8", 1.4); S.draw.line(c, gx0, gy0, gx0, gy1, "#94a3b8", 1.4);
      var step = (yhi - ylo) > 150 ? 50 : (yhi - ylo) > 60 ? 20 : (yhi - ylo) > 20 ? 10 : 5;
      for (var v = Math.ceil(ylo / step) * step; v <= yhi; v += step){ S.draw.line(c, gx0, Y(v), gx1, Y(v), "#eef1f5", 1); S.draw.text(c, v + "", gx0 - 6, Y(v), {size:9.5, color:Pl.grey, align:"right"}); }
      S.draw.text(c, "t", gx1, gy1 + 14, {size:10.5, color:Pl.grey, align:"right", weight:700});
      S.draw.line(c, gx0, Y(Tf), gx1, Y(Tf), Pl.green, 1.6, [5, 4]); S.draw.label(c, "T f = " + S.fmt(Tf, 1) + " °C", gx1 - 4, Y(Tf) - 11, {color:Pl.green, size:11, align:"right"});
      curves.forEach(function(cv){
        var T1 = cv[1], Tfin = Tf;
        ctx.save(); ctx.strokeStyle = cv[2]; ctx.lineWidth = 3; ctx.beginPath(); for (var s = 0; s <= 60; s++){ var t = Math.min(tt, tmax) * s / 60, gg = 1 - Math.exp(-t / 1.8), T = lerp(T1, Tfin, gg); s ? ctx.lineTo(X(t), Y(T)) : ctx.moveTo(X(t), Y(T)); } ctx.stroke(); ctx.restore();
        S.draw.dot(c, X(Math.min(tt, tmax)), Y(cv[0]), 5.5, cv[2]); S.draw.text(c, cv[3], gx0 + 6, Y(cv[1]) + (cv[1] > Tf ? -10 : 12), {size:10.5, color:cv[2], align:"left", weight:800});
      });
    });
  }
});

/* ---------- 5. Couplage de l'ATP (refonte vague 7, 26/12/2026 : le phosphate passe par un intermédiaire commun, les ΔG s'additionnent) ---------- */
/* ATP dessinée à plat (H omis), liaison ≈ 1 : adénine, ribose, trois phosphates ; [élément, x, y, groupe] (groupe 1 : le phosphate γ qui part) */
var ATP = (function(){
  var A = [["N", 0.951, 0.809], ["C", 0, 0.5], ["C", 0, -0.5], ["N", 0.951, -0.809], ["C", 1.539, 0], ["C", -0.866, -1], ["N", -1.732, -0.5], ["C", -1.732, 0.5], ["N", -0.866, 1], ["N", -0.866, -2],
    ["C", 1.26, 1.76], ["O", 2.231, 1.518], ["C", 2.761, 2.366], ["C", 2.118, 3.133], ["C", 1.19, 2.758], ["O", 2.42, 4.06], ["O", 0.36, 3.32], ["C", 3.6, 1.8], ["O", 4.5, 2.22],
    ["P", 5.6, 1.85], ["O", 5.6, 0.7], ["O", 5.6, 3.0], ["O", 6.65, 2.22], ["P", 7.7, 1.85], ["O", 7.7, 0.7], ["O", 7.7, 3.0], ["O", 8.75, 2.22],
    ["P", 9.85, 1.85, 1], ["O", 9.85, 0.7, 1], ["O", 9.85, 3.0, 1], ["O", 11, 1.85, 1]];
  var B = [[0, 1, 1], [1, 2, 2], [2, 3, 1], [3, 4, 2], [4, 0, 1], [2, 5, 1], [5, 6, 2], [6, 7, 1], [7, 8, 2], [8, 1, 1], [5, 9, 1], [0, 10, 1], [10, 11, 1], [11, 12, 1], [12, 13, 1], [13, 14, 1], [14, 10, 1], [13, 15, 1], [14, 16, 1], [12, 17, 1], [17, 18, 1], [18, 19, 1],
    [19, 20, 2], [19, 21, 1], [19, 22, 1], [22, 23, 1], [23, 24, 2], [23, 25, 1], [23, 26, 1], [26, 27, 1], [27, 28, 2], [27, 29, 1], [27, 30, 1]];
  /* phosphates tournés vers la gauche, centrés */
  return {a:A.map(function(q){ return [q[0], 4.7 - q[1], q[2] - 1.2, q[3] || 0]; }), b:B};
})();
SFA.sim({
  id:"uc-c05-couplage-atp", ch:"c05", tag:"Biologie",
  titre:"Couplage à l'ATP : rendre possible une réaction défavorable",
  resume:"Dans l'enzyme, l'ATP cède un phosphate à A, puis l'eau le libère : la réaction défavorable passe par cet intermédiaire commun, les ΔG s'additionnent et le bilan devient favorable.",
  but:"Regarde l'enzyme au travail : A seul ne donne presque pas de B ; l'ATP lui cède un phosphate (A–P), puis A–P devient B pendant qu'une molécule d'eau libère le phosphate Pi. En dessous, les ΔG s'ajoutent bout à bout. Glisse la poignée rouge pour changer ΔG°′ de A → B, règle les concentrations d'ATP, d'ADP et de Pi, et compare le rapport [B]/[A] à l'équilibre sans et avec couplage.",
  aRetenir:"ATP + H₂O → ADP + Pi : ΔG°′ = −30,5 kJ/mol (pH 7), mais ΔG réel = ΔG°′ + RT ln([ADP][Pi]/[ATP]) ≈ −50 kJ/mol dans la cellule, car le rapport ATP/ADP est maintenu très élevé. Pour une réaction couplée, les ΔG s'additionnent : le rapport [B]/[A] à l'équilibre est multiplié par exp(−ΔG<sub>ATP</sub>/RT).",
  piege:"Le couplage exige un intermédiaire commun (ici A–P, transfert d'un groupe phosphoryle), pas seulement deux réactions « en même temps ». L'enzyme accélère la réaction, elle ne change pas ΔG : c'est l'ATP qui « paie ». Le simulateur suppose 310 K, pH 7, Mg²⁺ ignoré, états standard de 1 mol/L pour ADP, Pi et ATP : il donne l'ordre de grandeur, et le ΔG affiché vaut pour [A] = [B]. A et B sont des molécules quelconques ; pour la phosphorylation du glucose, B est A–P lui-même (le glucose-6-phosphate) et le phosphate n'est pas libéré. Dans les pompes à ATP, c'est la protéine elle-même qui porte le phosphate et change de forme. Les charges négatives et les H de l'ATP ne sont pas dessinés.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(620, {studio:true}), RT = R * 310.15 / 1000;
    D.adapt(c, function(w){ return w < 400 ? 606 : 620; });
    var dga = k.slider("ΔG°′ de A → B", -10, 40, 0.1, 13.8, "kJ/mol", function(){ halt(); st.t = END; });
    var atp = k.slider("[ATP]", 0.5, 10, 0.1, 3, "mmol/L", function(){ halt(); st.t = END; });
    var adp = k.slider("[ADP]", 0.01, 2, 0.01, 0.3, "mmol/L", function(){ halt(); st.t = END; });
    var pi = k.slider("[Pi]", 0.5, 10, 0.1, 3, "mmol/L", function(){ halt(); st.t = END; });
    k.button("▶ Rejouer le couplage", function(){ halt(); st.t = T1 - 0.6; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["ΔG réel de l'hydrolyse de l'ATP", "[B]/[A] sans couplage", "[B]/[A] avec couplage", "Rapport multiplié par"]);
    var nt = k.note("", "");
    /* étapes : A seul · l'ATP arrive (T1) · transfert du phosphate (T2) · A–P tenu 2 s (T3) · l'eau entre et libère Pi (TW) · les ΔG s'ajoutent (T4) · résultat (T6) */
    var T1 = 1.5, TQ = 2.0, T2 = 3.3, T3 = 4.9, TW = 6.9, T4 = 8.9, T5 = 9.8, T6 = 10.9, END = 12.6, HOLD = 5.8;   /* TQ : la question reste lisible pendant que l'ATP approche */
    var SEQ = [[13.8, 3, 0.3, 3], [30, 3, 0.3, 3], [13.8, 1, 1.5, 8]], st = {T:0, t:0, di:0, play:false, drag:false}, G = {}, rt = Q.rt();
    function halt(){ demo.stop(); st.play = false; }
    function begin(){ var q = SEQ[st.di]; dga.set(q[0]); atp.set(q[1]); adp.set(q[2]); pi.set(q[3]); st.t = 0; }
    c.pointer(function(type, p){
      var hit = G.hx != null && Math.hypot(p.x - G.hx, p.y - G.hy) < 24;
      if (type === "move"){ c.cv.style.cursor = hit ? "ew-resize" : "default"; return; }
      if (type === "down" && hit){ halt(); st.drag = true; st.t = END; }
      if (type === "drag" && st.drag){ dga.set(Q.rd(D.clamp(G.iv(p.x), -10, 40), 1)); k.redraw(); }
      if (type === "up") st.drag = false;
    });
    /* ce que A donne sans aide */
    function much(A){ return A >= 10 ? "presque pas de B" : A > 0 ? "moins de B que de A" : A < 0 ? "plus de B que de A" : "autant de B que de A"; }
    function seg(a, b){ return D.ease(D.clamp((st.t - a) / (b - a), 0, 1)); }
    /* substrat : contour qui passe de l'hexagone (A) au carré arrondi (B) */
    function body(ctx, x, y, r, m){ var i, N = 72, pts = [], ca = [47, 111, 201], cb = [15, 122, 92], col = "rgb(" + ca.map(function(v, j){ return Math.round(D.lerp(v, cb[j], m)); }).join(",") + ")";
      function hexa(a){ var s = Math.PI / 3, q = ((a % s) + s) % s - s / 2; return Math.cos(Math.PI / 6) / Math.cos(q) * 0.88 + 0.12; } function sq(a){ return 0.98 / Math.pow(Math.pow(Math.abs(Math.cos(a)), 4) + Math.pow(Math.abs(Math.sin(a)), 4), 0.25); }
      for (i = 0; i < N; i++){ var a = i / N * 6.2832, q = D.lerp(hexa(a), sq(a), m); pts.push([x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]); }
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.beginPath(); pts.forEach(function(p, j){ if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.5, [[0, D.shade(col, 0.42)], [0.5, col], [1, D.shade(col, -0.35)]]); ctx.fill(); ctx.restore(); });
      D.raw(ctx, function(){ D.T(ctx, m > 0.5 ? "B" : "A", x, y + 1, {s:r * 0.95, w:800, c:"#ffffff"}); }); }
    /* groupe phosphate : P et ses O ; dir = angle de la liaison qui l'attache (O manquant de ce côté si lié) */
    function atoms(ctx, L, bonds, u){ bonds.forEach(function(b){ var p = L[b[0]], q = L[b[1]]; if (p && q) Q.bond(ctx, p[1], p[2], q[1], q[2], b[2], Math.max(1.8, u * 0.17), b[3]); });
      L.forEach(function(p){ if (p) Q.atom(ctx, p[1], p[2], u * (p[0] === "P" ? 0.56 : p[0] === "O" ? 0.42 : 0.38), p[0], {lab:p[0] === "P" && u > 11 ? "P" : null, s:Math.max(11, u * 0.72), lt:true}); }); }
    function scene(ctx, x, y, w, h, A, dg, tot){
      var T = st.T, ph = w < 380, u = Math.min(16, w * 0.0345), cy = y + h * 0.53, ax = x + w * (ph ? 0.2 : 0.205), r = ph ? 27 : 32, hal = Q.halo(ctx), dk = D.dk(ctx), fav = tot < 0, i;
      /* bilan défavorable : le phosphate amorce le transfert puis revient, A ne devient pas B */
      var e0 = seg(T1, T1 + 1.2), tr = fav ? seg(T2 + 0.2, T3) : st.t > T2 ? 0.16 * Math.pow(Math.sin((st.t - T2) * 1.6), 2) : 0, wa = fav ? seg(TW, TW + 1.05) : 0, fl = fav ? seg(TW + 1.0, TW + 1.5) : 0, go = fav ? seg(TW + 0.2, TW + 1.2) : 0, out = fav ? seg(TW + 1.45, T4 + 0.7) : 0;
      ctx.save(); D.rr(ctx, x, y, w, h, 12); ctx.clip();
      /* enzyme : masse claire creusée d'un site actif */
      var top = y + 34, bot = y + h - 26, br = 0.5 + 0.5 * Math.sin(T * 1.4);
      ctx.beginPath(); ctx.moveTo(x - 20, top + 14); ctx.bezierCurveTo(x + w * 0.06, top - 14, x + w * 0.2, top - 12, x + w * 0.31, top + 8 - br * 2); ctx.bezierCurveTo(x + w * 0.37, top + 20, x + w * 0.37, cy - r - 20, x + w * 0.27, cy - r - 13); ctx.bezierCurveTo(x + w * 0.03, cy - r - 13, x + w * 0.01, cy + r + 13, x + w * 0.27, cy + r + 15);
      ctx.bezierCurveTo(x + w * 0.4, cy + r + 16, x + w * 0.46, bot - 16, x + w * 0.54, bot - 6 + br * 2); ctx.bezierCurveTo(x + w * 0.66, bot + 8, x + w * 0.66, y + h + 40, x + w * 0.54, y + h + 40); ctx.lineTo(x - 20, y + h + 40); ctx.closePath();
      ctx.fillStyle = dk ? "rgba(120,140,190,.20)" : D.lin(ctx, 0, top, 0, y + h, [[0, "#e6eaf4"], [1, "#d3dbeb"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,175,225,.45)" : "#b4c0d6"; ctx.lineWidth = 1.6; ctx.stroke();
      D.T(ctx, "enzyme", x + 14, y + h - 15, {s:13, w:700, a:"left", c:D.MUT});
      /* A oscille : seul, il ne se transforme presque pas */
      var hop = st.t < T1 ? Math.max(0, Math.sin(st.t * 3.2)) * 0.16 : 0, m = Math.max(hop, go), wob = Math.sin(T * 2.1) * 1.4, ay = cy + wob * 0.3;
      var ox = ax + r + u * 0.6, a1 = ATP.a, gP = a1[27], px0 = x + w * (ph ? 0.69 : 0.665), sx = D.lerp(w * 0.62, 0, e0) + D.ease(tr) * w * 0.03 + out * w * 0.02, sy = D.lerp(-h * 0.35, 0, e0), jx = Math.sin(T * 1.7) * 1.2, jy = Math.cos(T * 1.5) * 1.2, L = [], CP = 1.15 * u;
      /* phosphore γ : sur l'ATP, puis sur A, puis libre dans la partie blanche */
      var hx = px0 + D.lerp(w * 0.62, 0, e0) + gP[1] * u, hy = cy + sy + (gP[2] - 0.6) * u, tx = ox + CP, fx = x + w * 0.535, fy = y + h * 0.31, qx = D.lerp(D.lerp(hx, tx, tr), fx, out), qy = D.lerp(D.lerp(hy, ay, tr) - Math.sin(tr * Math.PI) * u * 0.6, fy, out) + (out ? Math.sin(T * 1.3) * 2 * out : 0);
      /* O terminal : il passe devant P à chaque transfert (retournement), d'un côté puis de l'autre */
      var sw = fl > 0 ? Math.cos(fl * Math.PI) : -Math.cos(tr * Math.PI), sf = fl > 0 ? Math.sin(fl * Math.PI) : Math.sin(tr * Math.PI);
      a1.forEach(function(q, j){ L.push(q[3] ? (j === 30 ? [q[0], qx + sw * CP, qy + sf * 0.55 * u] : [q[0], qx + (q[1] - gP[1]) * u, qy + (q[2] - gP[2]) * u]) : [q[0], px0 + sx + q[1] * u + jx, cy + sy + (q[2] - 0.6) * u + jy]); });
      var B = ATP.b.map(function(b){ return b[0] === 26 && b[1] === 27 ? [26, 27, 1, 1 - D.clamp(tr * 4, 0, 1)] : b; }).filter(function(b){ return b[3] !== 0; });
      /* bras –OH de A : l'O reste sur A ; la liaison O–P se rompt dès que l'eau prend sa place */
      Q.bond(ctx, ax + r * 0.8, ay, ox, ay, 1, u * 0.17); if (tr > 0.75 && fl < 0.3) Q.bond(ctx, ox, ay, qx, qy, 1, u * 0.17, Math.min((tr - 0.75) * 4, 1 - fl / 0.3));
      /* l'eau entre par la droite, dans la zone blanche sous l'ADP */
      var WX = (1 - wa) * (1 - wa) * (x + w * 1.07) + 2 * wa * (1 - wa) * (x + w * 0.56) + wa * wa * (qx + CP), WY = (1 - wa) * (1 - wa) * (y + h * 0.84) + 2 * wa * (1 - wa) * (y + h * 0.83) + wa * wa * qy; if (fl > 0.4) Q.bond(ctx, WX, WY, qx, qy, 1, u * 0.17, (fl - 0.4) / 0.6);
      if (e0 > 0) atoms(ctx, L, B, u);
      /* molécule d'eau : elle arrive par la droite, son O se lie à P, un H reste sur chaque O */
      var hA = Math.max(1 - D.clamp(tr * 5, 0, 1), D.clamp((fl - 0.6) / 0.4, 0, 1)), wO = null;
      if (fav && st.t > TW){ var wx = WX, wy = WY; wO = [wx, wy];
        var h2 = 1 - D.clamp(fl / 0.6, 0, 1); [[0.62, -0.55, 1], [0.62, 0.55, h2]].forEach(function(q){ if (q[2] > 0){ Q.bond(ctx, wx, wy, wx + q[0] * u, wy + q[1] * u, 1, u * 0.13, q[2]); Q.atom(ctx, wx + q[0] * u, wy + q[1] * u, u * 0.29, "H", {a:q[2]}); } }); Q.atom(ctx, wx, wy, u * 0.42, "O"); }
      if (hA > 0){ Q.bond(ctx, ox, ay, ox + u * 0.55, ay - u * 0.6, 1, u * 0.13, hA); Q.atom(ctx, ox + u * 0.55, ay - u * 0.6, u * 0.29, "H", {a:hA}); }
      Q.atom(ctx, ox, ay, u * 0.42, "O");
      if (tr > 0 && tr < 1) D.glow(ctx, qx, qy, u * 2.6, "#ffb23e", 0.45 * Math.sin(tr * Math.PI)); if (fl > 0 && fl < 1) D.glow(ctx, qx, qy, u * 2.6, "#5aa0ff", 0.45 * Math.sin(fl * Math.PI));
      body(ctx, ax, ay, r * (1 + 0.06 * Math.sin(go * Math.PI)), m);
      /* étiquettes */
      if (st.t < TQ){ ctx.save(); ctx.globalAlpha = D.clamp((TQ - st.t) / 0.25, 0, 1); var q1 = "A seul : " + much(A), q2 = "à l'équilibre, [B]/[A] = " + Q.num(Math.exp(-A / RT), 2), mw = w * 0.58 - 12; D.T(ctx, q1, x + w * 0.42, cy - 10, {s:Q.fit(ctx, q1, ph ? 15 : 17, 800, 11, mw), w:800, a:"left"}); D.T(ctx, q2, x + w * 0.42, cy + 14, {s:Q.fit(ctx, q2, ph ? 13 : 14.5, 700, 11, mw), w:700, a:"left", c:D.MUT}); ctx.restore(); }
      var ls = ph ? 16 : 18; if (e0 > 0.4) D.T(ctx, tr < 0.5 ? "ATP" : "ADP", px0 + sx - 0.2 * u, cy + sy - 2.9 * u, {s:ls, w:800, halo:hal});
      if (tr > 0.9 && wa < 0.5) D.T(ctx, "A–P", ox + u * 0.9, cy - u * 2.4, {s:ls, w:800, halo:hal, c:"#b4650a"});
      if (wO && wa < 0.93){ ctx.save(); ctx.globalAlpha = D.clamp(Math.min((0.93 - wa) / 0.15, (x + w - 26 - wO[0] - u * 0.2) / 14), 0, 1);   /* jamais coupée par le bord */ D.T(ctx, "H₂O", wO[0] + u * 0.2, wO[1] + u * 1.75, {s:ls - 1, w:800, halo:hal, c:D.BLUE}); ctx.restore(); }
      if (out > 0.75) D.T(ctx, "Pi", qx - u * 2.3, qy, {s:ls, w:800, halo:hal, c:"#b4650a"});
      var say = st.t < TQ ? "" : !fav ? (st.t < T4 ? "l'ATP n'apporte pas assez d'énergie" : "le bilan reste défavorable : moins de B que de A") : st.t < T2 ? "l'ATP se fixe à côté de A" : st.t < T3 ? "un phosphate passe de l'ATP à A" : st.t < TW ? "A–P : l'intermédiaire commun" : st.t < TW + 0.7 ? "une molécule d'eau entre" : st.t < T4 + 0.4 ? "A–P devient B pendant que l'eau libère Pi" : "bilan : A + ATP + H₂O → B + ADP + Pi";
      if (say) D.T(ctx, say, x + w - 14, y + 17, {s:Q.fit(ctx, say, ph ? 14 : 16, 800, 11, w - 28), w:800, a:"right", c:st.t >= T3 && st.t < TW && fav ? "#b4650a" : D.INK, halo:hal});
      ctx.restore();
    }
    /* ---- les ΔG mis bout à bout ---- */
    function sums(ctx, x, y, w, h, A, dg, tot){
      var l = x + 16, r = x + w - 16, lo = -80, hi = 45, X = function(v){ return l + (v - lo) / (hi - lo) * (r - l); }, ph = w < 380, r1 = y + 52, r2 = r1 + 38, r3 = r2 + 40, s = ph ? 14 : 15, hal = Q.halo(ctx), z = X(0); G.iv = function(px){ return lo + (px - l) / (r - l) * (hi - lo); };
      var g2 = seg(T4 + 0.2, T5 + 0.3), g3 = seg(T6 - 0.6, T6 + 0.4), ax0 = y + 26, ax1 = y + h - 10;
      D.T(ctx, "ΔG (kJ/mol)", l, y + 14, {s:12.5, w:800, a:"left", c:D.MUT});
      D.line(ctx, [[z, ax0], [z, ax1]], D.rgba(D.INK, 0.5), 1.6); D.T(ctx, "0", z, y + 15, {s:13, w:800});
      if (!ph) D.T(ctx, "défavorable →", r, y + 14, {s:12, w:700, a:"right", c:D.RED}); D.T(ctx, "← favorable", z - 14, y + 14, {s:12, w:700, a:"right", c:Q.DOWN});
      /* étiquettes posées d'un seul côté du zéro, pour ne pas chevaucher l'axe */
      function lab(t, right, yy, col, sz){ D.T(ctx, t, right ? z + 9 : z - 9, yy - 17, {s:Q.fit(ctx, t, sz || s, 800, 12, right ? r - z - 9 : z - 9 - l), w:800, a:right ? "left" : "right", c:col, halo:hal, hw:5}); }
      if (Math.abs(A) > 0.8) D.arrow(ctx, z, r1, X(A), r1, D.RED, 6, 15); lab("A → B : " + Q.sg(A, 1), A >= 0, r1, D.RED);
      G.hx = X(A) + 1; G.hy = r1; if (g2 > 0){ if (A >= 0) D.line(ctx, [[X(A), r1 + 8], [X(A), r2]], D.rgba(D.RED, 0.5), 1.3, [3, 3]); var e2 = D.lerp(A, tot, g2); if (Math.abs(X(e2) - X(A)) > 4) D.arrow(ctx, X(A), r2, X(e2), r2, Q.DOWN, 6, 15); if (g2 > 0.55) lab("ATP : " + Q.sg(dg, 1), false, r2, Q.DOWN); }
      if (g3 > 0){ var cl = tot < 0 ? D.BLUE : D.ORANGE; var e3 = tot * g3; if (Math.abs(X(e3) - z) > 4) D.arrow(ctx, z, r3, X(e3), r3, cl, 9, 18); if (g3 > 0.6) lab((ph ? "" : "couplage : ") + Q.sg(A, 1) + (dg < 0 ? " − " : " + ") + Q.fx(Math.abs(dg), 1) + " = " + Q.sg(tot, 1), false, r3, cl, ph ? 15 : 16); }
      D.grip(ctx, G.hx, G.hy, D.RED, 8);
    }
    /* ---- rapport [B]/[A] à l'équilibre, échelle logarithmique ---- */
    function big(v){ var u = v >= 1e9 ? [1e9, " milliards"] : v >= 1e6 ? [1e6, " millions"] : [1, ""], q = Number((v / u[0]).toPrecision(2)); return "× " + Q.fx(q, q < 10 ? 1 : 0) + u[1]; }
    function ratio(ctx, x, y, w, h, K0, K1, KF){
      var l = x + 26, r = x + w - 26, lo = -8, hi = 14, X = function(v){ return l + (D.clamp(v, lo, hi) - lo) / (hi - lo) * (r - l); }, ph = w < 380, a = y + 62, l0 = Math.log10(K0), l1 = Math.log10(K1), s = ph ? 14 : 15, g = seg(T6 + 0.4, END), hal = Q.halo(ctx), e;
      D.T(ctx, "[B]/[A] à l'équilibre", x + 16, y + 14, {s:12.5, w:800, a:"left", c:D.MUT});
      D.line(ctx, [[l, a], [r, a]], D.rgba(D.INK, 0.45), 2); for (e = -8; e <= 12; e += 4){ D.line(ctx, [[X(e), a - 5], [X(e), a + 5]], D.rgba(D.INK, 0.45), 1.5); D.T(ctx, e ? "10" + Q.sup(e) : "1", X(e), a + 17, {s:12, w:700, c:D.MUT}); }
      function lab(t, v, yy, col){ var tw = D.tw(ctx, t, s, 800); D.T(ctx, t, D.clamp(X(v), x + 16 + tw / 2, x + w - 16 - tw / 2), yy, {s:s, w:800, c:col, halo:hal}); }
      if (g > 0){ var xe = X(D.lerp(D.clamp(l0, lo, hi), l1, g)); if (Math.abs(xe - X(l0)) > 24) D.arrow(ctx, X(l0) + (xe > X(l0) ? 9 : -9), a, xe - 9, a, Q.DOWN, 5, 13); D.ball(ctx, xe, a, 8, D.BLUE); }
      D.ball(ctx, X(l0), a, 8, D.RED); var ts = "sans ATP : " + Q.num(K0, 2), ws = D.tw(ctx, ts, s, 800), xs = D.clamp(X(l0) + 14 - ws, x + 16, x + w - 16 - ws); D.T(ctx, ts, xs, a - 20, {s:s, w:800, a:"left", c:D.RED, halo:hal});
      if (g > 0.95){ lab("avec ATP : " + Q.num(K1, 2), l1, a + 36, D.BLUE); var tf = big(KF), sf = Q.fit(ctx, tf, ph ? 18 : 21, 800, 12, x + w - 16 - xs - ws - 12), wf = D.tw(ctx, tf, sf, 800); D.T(ctx, tf, D.clamp((X(l0) + X(l1)) / 2, xs + ws + 12 + wf / 2, x + w - 16 - wf / 2), a - 22, {s:sf, w:800, c:Q.DOWN, halo:hal}); }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 400, A = Q.rd(dga.value, 1), q = adp.value * 1e-3 * pi.value * 1e-3 / (atp.value * 1e-3), dgx = -30.5 + RT * Math.log(q), dg = Q.rd(dgx, 1), tot = Q.rd(A + dg, 1), K0 = Math.exp(-A / RT), K1 = Math.exp(-(A + dgx) / RT), t = st.t, o, end = t >= T6;
      c.clear(); D.bg(ctx, W, H, 24);
      if (t < TQ) o = {big:"ΔG°′ = " + Q.sg(A, 1) + " kJ/mol", bc:A > 0 ? D.RED : Q.DOWN, small:A > 0 ? ["A → B est défavorable : comment la cellule fait-elle ?", "défavorable : comment fait la cellule ?"] : "A → B est déjà favorable"};
      else if (tot >= 0 && !end) o = t < T4 + 0.2 ? {big:"A + ATP + H₂O → ?", small:"l'enzyme rapproche les deux réactions"} : {big:"ΔG(ATP) = " + Q.sg(dg, 1) + " kJ/mol", bc:Q.DOWN, small:["hydrolyse de l'ATP aux concentrations choisies", "hydrolyse, aux concentrations choisies"]};
      else if (t < T2) o = {big:"A + ATP → ?", small:"l'enzyme couple les deux réactions"};
      else if (t < TW) o = {big:"A + ATP → A–P + ADP", small:["A–P est l'intermédiaire commun aux deux réactions", "A–P : l'intermédiaire commun"]};
      else if (t < T4 + 0.2) o = {big:"A–P + H₂O → B + Pi", small:t < TW + 0.7 ? "une molécule d'eau entre dans l'enzyme" : ["l'eau libère le phosphate pendant que A devient B", "l'eau libère Pi pendant que A devient B"]};
      else if (!end) o = {big:"ΔG(ATP) = " + Q.sg(dg, 1) + " kJ/mol", bc:Q.DOWN, small:["hydrolyse de l'ATP aux concentrations choisies", "hydrolyse, aux concentrations choisies"]};
      else o = {big:"ΔG = " + Q.sg(tot, 1) + " kJ/mol", bc:tot < 0 ? D.BLUE : D.ORANGE, bs:30, small:[(tot < 0 ? " : la réaction couplée est favorable" : " : encore défavorable"), (tot < 0 ? " : favorable" : " : défavorable")].map(function(q){ return Q.sg(A, 1) + (dg < 0 ? " − " : " + ") + Q.fx(Math.abs(dg), 1) + " = " + Q.sg(tot, 1) + q; }), chip:tot < 0 ? "favorable" : "défavorable", cc:tot < 0 ? D.BLUE : D.ORANGE};
      o.h = ph ? 70 : 74; o.ss = 15; Q.head(ctx, W, o);
      var y1 = 20 + o.h, h2 = 152, h3 = 108, h1 = H - y1 - h2 - h3 - 30, y2 = y1 + h1 + 10, y3 = y2 + h2 + 10;
      D.card(ctx, 10, y1, W - 20, h1); D.card(ctx, 10, y2, W - 20, h2); D.card(ctx, 10, y3, W - 20, h3);
      scene(ctx, 10, y1, W - 20, h1, A, dg, tot); sums(ctx, 10, y2, W - 20, h2, A, dg, tot); ratio(ctx, 10, y3, W - 20, h3, K0, K1, Math.exp(-dgx / RT));
      ro.set(0, t >= T4 ? Q.fx(dg, 1) + " kJ/mol" : "…"); ro.set(1, Q.num(K0, 2)); ro.set(2, t >= END - 0.1 ? Q.num(K1, 2) : "…"); ro.set(3, t >= END - 0.1 ? "× " + Q.num(K1 / K0, 2) : "…");
      nt.set(end ? "ΔG(ATP) = −30,5 + 2,579 × ln[(" + S.fmt(adp.value, 2) + "·10⁻³ × " + S.fmt(pi.value, 1) + "·10⁻³)/(" + S.fmt(atp.value, 1) + "·10⁻³)] = " + Q.fx(dg, 1) + " kJ/mol, aux concentrations choisies. Couplage : ΔG = ΔG°′(A → B, avec [A] = [B]) + ΔG(ATP) = " + Q.fx(A, 1) + " + (" + Q.fx(dg, 1) + ") = " + Q.fx(tot, 1) + " kJ/mol, " + (tot < 0 ? "réaction globale favorable." : "encore défavorable : il faut un rapport ATP/ADP plus élevé ou plusieurs ATP.") : "Seule, la réaction A → B " + (A > 0 ? "est défavorable (ΔG°′ > 0)" : A < 0 ? "est déjà favorable (ΔG°′ < 0)" : "a un ΔG°′ nul") + " : à l'équilibre, " + much(A) + "." + " Regarde l'ATP apporter l'énergie qui manque.", end && tot >= 0 ? "warn" : end ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(); st.T += dt;
      if (demo.on || st.play){ st.t += dt; if (demo.on && st.t > END + HOLD){ st.di = (st.di + 1) % SEQ.length; begin(); } else if (st.play && st.t > END){ st.t = END; st.play = false; } }
      render(); });
    lp.play();
  }
});
})();
