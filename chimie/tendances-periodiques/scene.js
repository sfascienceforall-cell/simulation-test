/* Scène animée de la page chimie/tendances-periodiques/ : simulation SFA originale (vague 7, 28/12/2026). Fichier assemblé : aides de dessin, données, scène. */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
var LABC = (function(){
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
/* aides communes de la vague 7 : nombres, textes, bandeau, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /(→)|_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] ? ["→", 3] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 1] : m[4] != null ? [m[4], 2] : m[5] != null ? [m[5].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[6].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ if (p[1] === 3){ v += s * 0.95; return; } ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; ctx.lineJoin = "round";
    /* « → » n'est pas dans la police : trait et pointe dessinés */
    function fleche(a, b, yy, st){ var h = s * 0.26, c0 = ctx.strokeStyle, l0 = ctx.lineWidth; ctx.lineCap = "round"; if (!st) ctx.strokeStyle = o.c || D.INK; ctx.lineWidth = s * 0.115 + (st ? l0 : 0); ctx.beginPath(); ctx.moveTo(a, yy); ctx.lineTo(b, yy); ctx.moveTo(b - h, yy - h); ctx.lineTo(b, yy); ctx.lineTo(b - h, yy + h); ctx.stroke(); ctx.strokeStyle = c0; ctx.lineWidth = l0; }
    function pass(st){ var xx = x0; P.forEach(function(p){ if (p[1] === 3){ fleche(xx + s * 0.06, xx + s * 0.86, y + s * 0.02, st); xx += s * 0.95; return; } var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; pass(1); }); ctx.fillStyle = o.c || D.INK; pass(0); ctx.restore(); return tw; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, w = D.tagW(ctx, t, o), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.94)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 7, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 12, o.w || 800) + 14; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.mn = 11;   /* corps minimal en pixels logiques : 11 px réels à l'écran */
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
  X.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "rgba(255,255,255,.95)"; };   /* liseré à la couleur de la carte, clair ou nuit */
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    var cs = mob ? 12 : 13, cw = chip && chip.t ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0;
    while (s > (o.mn || 15) && X.segW(ctx, big, s) + cw > W - 48) s -= 0.5;
    var bw = X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw && 24 + bw + cw < W - 18) D.tag(ctx, chip.t, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? Math.max(13, X.mn * 1.09) : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var m2 = X.mn * 1.09, t = X.pick(ctx, small, Math.max(m2, ss - 2), sw, W - 46); while (ss > m2 && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(m2, ss - 0.5); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.25);
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* graphe dans une carte : quadrillage léger, axes, graduations [[v, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B};
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
    a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1;
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; (o.xt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(a.X(t[0]), T); ctx.lineTo(a.X(t[0]), B); ctx.stroke(); }); (o.yt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(L, a.Y(t[0])); ctx.lineTo(R, a.Y(t[0])); ctx.stroke(); }); });
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 12, {s:Math.max(12, X.mn), w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - (o.gy || 7), a.Y(t[0]), {s:Math.max(12, X.mn), w:600, c:D.MUT, a:"right"}); });
    D.raw(ctx, function(){ D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
var D = X.D;
/* ---- ions, électrons, atomes ---- */
function boule(ctx, x, y, r, col, t, ts, tc){ if (r <= 0.3) return; D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }
/* texte en segments [texte, couleur] qui rétrécit pour tenir dans mw ; centré en x (ou à gauche, a = "left") */
function segFit(ctx, P, x, y, s, mw, a, halo){ while (s > X.mn && X.segW(ctx, P, s) > mw) s = Math.max(X.mn, s - 0.5); X.seg(ctx, P, x, y, s, a || "center", halo); return s; }
function txt(ctx, L, x, y, s, mw, o){ var t = X.pick(ctx, L, Math.max(12, X.mn, s - 2.5), (o && o.w) || 800, mw); o = o || {}; while (s > X.mn && D.tw(ctx, t, s, o.w || 800) > mw) s = Math.max(X.mn, s - 0.5); o.s = s; o.w = o.w || 800; return D.T(ctx, t, x, y, o); }
/* arrondi « à la main » : la moitié s'éloigne de zéro, comme on arrondit sur papier (1,0825 → 1,083) */
function arr(v, d){ var q = Math.pow(10, d), r = Math.round(Math.abs(v) * q + 1e-6) / q; return v < 0 && r ? -r : r; }
/* ---- déroulement commun : temps de la réaction (st.t), démo en boucle, curseur d'avancement, lecture / pause ---- */
/* courbe de temps : K = [[t, f], …] → position f dans la suite d'images clés, adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
function win(t, a, b, c, d){ return Math.min(X.u(t, a, b), 1 - X.u(t, c, d)); }   /* apparaît entre a et b, s'efface entre c et d */
/* o = {fin() : durée utile, hold : pause finale, cas : [réglages de la démo], pose(cas), av : libellé du curseur, rejoue() : quitte un réglage libre avant de relire la scène} */
function banc(k, o){ var st = {t:0, dt:0, play:true, i:0, T:0}, tick = X.clock(), av, pB, demo;
  function stop(){ demo.stop(); }
  st.stop = stop; st.go = function(){ st.t = 0; st.play = true; st.tourne = 0; lab(); }; function lab(){ var l = st.play && st.t < o.fin() ? "Pause" : "Lecture"; if (pB.textContent !== l) pB.textContent = l; }
  st.mk = function(){ av = o.av === false ? {value:0, set:function(){}} : k.slider(o.av || "Avancement de la réaction", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; if (o.rejoue) o.rejoue(); st.t = v / 100 * o.fin(); lab(); }); st.av = av;
    pB = k.button("Pause", function(){ stop(); if (o.rejoue) o.rejoue(); if (st.t >= o.fin()){ st.t = 0; st.play = true; } else st.play = !st.play; lab(); }, true); demo = D.demo(k, function(){ st.i = 0; o.pose(o.cas[0]); st.go(); }); st.demo = demo; };
  st.run = function(){ k.loop(function(){ var d = tick(); st.T += d; st.dt = d; if (st.play){ st.t += d; if (demo.on && st.t > o.fin() + o.hold){ st.i = (st.i + 1) % o.cas.length; o.pose(o.cas[st.i]); st.t = 0; } if (!demo.on && st.t >= o.fin()){ st.t = o.fin(); st.play = false; } } var p = Math.min(100, st.t / o.fin() * 100); if (o.av !== false && (Math.abs(p - av.value) >= 0.6 || p === 100 && av.value !== 100)) av.set(p); lab(); k.redraw(); }).play(); };
  return st; }
/* tourner la vue en glissant, ou toucher : renvoie le gestionnaire ; tap(p) est appelé si le doigt n'a presque pas bougé */
function gestes(c, st, V, o){ var a = null, mv = 0; c.pointer(function(type, p){
    if (type === "move"){ c.cv.style.cursor = o.cur ? o.cur(p) : "grab"; return; }
    if (type === "down"){ st.stop(); a = p; mv = 0; st.zone = o.zone ? o.zone(p) : "vue"; if (st.zone !== "vue" && o.drag) o.drag(st.zone, p, true); }
    else if (type === "drag" && a){ mv += Math.hypot(p.x - a.x, p.y - a.y); if (st.zone === "vue"){ M.spin(V, p, a, o.lim); st.tourne = 1; } else if (o.drag) o.drag(st.zone, p, false); a = p; }
    else if (type === "up"){ if (a && mv < 5 && o.tap) o.tap(p, st.zone); a = null; st.zone = null; } }); }
/* graphe esquissé dans une carte : axes fléchés sans graduation (« allure ») */
function axesAllure(ctx, L, T, R, B, yl, xl){ var dk = D.dk(ctx), col = dk ? "#8a97aa" : "#5f6b7a"; D.raw(ctx, function(){ D.arrow(ctx, L, B, L, T, col, 1.5, 7); D.arrow(ctx, L, B, R, B, col, 1.5, 7); }); if (yl) D.T(ctx, yl, L + 8, T + 5, {s:13, w:700, c:D.MUT, a:"left"}); if (xl) D.T(ctx, xl, R, B + 12, {s:13, w:700, c:D.MUT, a:"right"}); }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* scénario : étapes {d (durée), f (image clé visée), mv (durée du mouvement), w (attente avant de bouger)} */
function scen(L){ var t = 0; L.forEach(function(s){ s.t0 = t; t += s.d; s.t1 = t; }); L.T = t; L.at = function(t){ var i = 0; while (i < L.length - 1 && t >= L[i].t1) i++; var s = L[i], p = i ? L[i - 1].f : L.f0 || 0, w = s.w || 0, u = t - s.t0; return {i:i, s:s, u:u, f:s.f == null ? p : D.lerp(p, s.f, D.ease((u - w) / Math.min(s.mv || 9, s.d - w - 0.1)))}; }; var f = 0; L.forEach(function(s){ if (s.f == null) s.f = f; f = s.f; }); return L; }
/* bandeau : la plus longue version qui tient */
function tete(ctx, W, big, sm, col, chip, ss, fx){ var mob = W < 420, s = mob ? 21 : 25, mx = W - 50 - (chip && !mob ? D.tagW(ctx, chip.t, {s:13}) + 12 : 0); X.head(ctx, W, [[X.pick(ctx, big, s, 800, mx), col || D.INK]], sm, mob ? null : chip, {sw:700, sc:D.INK, ss:ss, fx:fx}); }
/* paragraphe : coupe aux espaces ; renvoie le y de la ligne suivante */
function para(ctx, t, x, y, mw, s, o){ var w = [], l = "", L = []; o = o || {}; String(t).replace(/ (?=[:;?!»])/g, "\u00a0").split(" ").forEach(function(q){ if (D.tw(ctx, q, s, o.w || 700) <= mw){ w.push(q); return; } q.replace(/-/g, "-\u0002").split("\u0002").forEach(function(z, i){ w.push(i ? "\u0001" + z : z); }); }); w.forEach(function(q){ var col = q.charAt(0) === "\u0001"; if (col) q = q.slice(1); var z = l ? l + (col ? "" : " ") + q : q; if (D.tw(ctx, z, s, o.w || 700) > mw && l){ L.push(l); l = q; } else l = z; }); L.push(l); L.forEach(function(q, i){ D.T(ctx, q, x, y + i * (s + 4), {s:s, w:o.w || 700, c:o.c || D.INK, a:o.a || "left", halo:o.halo}); }); return y + L.length * (s + 4); }
function melange(a, b, u){ return a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }); }
function rgbs(c, a){ return "rgba(" + c.join(",") + "," + (a == null ? 1 : a) + ")"; }
/* pastille ronde qui voyage (H⁺ bleu, e⁻ rouge) */
function grain(ctx, x, y, t, al){ var r = 10, plus = t === "H⁺"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = plus ? M.PLUS : M.MOINS; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); D.T(ctx, t, x, y + 0.5, {s:12, w:800, c:"#ffffff"}); ctx.restore(); }); }
/* caméra : cam(s, i, f0) dit, pour l'étape s, les atomes cités {A, fr (instants regardés), dir, face, up} ; l'angle est cherché une fois par étape, puis la vue y glisse ; au changement de cas elle y saute */
function camera(st, Q, q, V, i, cam){ Q.vu = Q.vu || []; function v(i){ if (Q.vu[i]) return Q.vu[i]; var s = Q.L[i], p = i ? v(i - 1) : null, f0 = i ? Q.L[i - 1].f : 0, o = cam(s, i, f0), fr = o && (o.fr || [D.lerp(f0, s.f, 0.5), s.f]); if (!o) return (Q.vu[i] = p || [0.3, 0.3]); if (o.fixe) return (Q.vu[i] = o.fixe); if (o.garde && p) return (Q.vu[i] = p); o.prev = p || o.prev; return (Q.vu[i] = M.vue(fr.map(function(f){ return f.length ? M.etat(q, f[0], f[1]) : M.etat(q, f); }), o.A, o)); }
  var w = v(i); if (!Q.pret){ Q.pret = 1; if (!st.tourne){ V.a = w[0]; V.b = w[1]; } st.cam = null; } if (st.tourne || st.zone) return; var e = Math.min(1, st.dt * 3.4); V.a += (w[0] + 0.05 * Math.sin(st.T * 0.7) - V.a) * e; V.b += (w[1] - V.b) * e; }
/* cadrage : tous les atomes visibles des images clés de l'étape tiennent dans R, sans à-coup ; l'image du moment est ramenée dans R2 si elle en sortait */
function boite(V, S, lim, B){ S.P.forEach(function(p, i){ if (S.al[i] <= lim) return; var r = M.rot(V.o ? M.sub(p, V.o) : p, V.a, V.b), s = 1 / (1 - r[2] * 0.022), h = M.EL[S.e[i]][1] * s; B[0] = Math.min(B[0], r[0] * s - h); B[1] = Math.min(B[1], r[1] * s - h); B[2] = Math.max(B[2], r[0] * s + h); B[3] = Math.max(B[3], r[1] * s + h); }); return B; }
function vise(B, R, max){ var sc = Math.min(max, (R[2] - R[0]) / (B[2] - B[0] + 0.05), (R[3] - R[1]) / (B[3] - B[1] + 0.05)); return {sc:sc, cx:(R[0] + R[2]) / 2 - (B[0] + B[2]) / 2 * sc, cy:(R[1] + R[3]) / 2 + (B[1] + B[3]) / 2 * sc}; }
function cadre(st, V, E, S, R, max, key){ var w = {a:V.a, b:V.b, o:V.o || [0, 0, 0]}, B = [9e9, 9e9, -9e9, -9e9], g = st.cam, e, N; E.forEach(function(s){ boite(w, s, 0.5, B); }); var t = vise(B, R, max); if (!g || st.camK !== key){ g = st.cam = t; st.camK = key; } else { e = Math.min(1, st.dt * 3.8); g.sc += (t.sc - g.sc) * e; g.cx += (t.cx - g.cx) * e; g.cy += (t.cy - g.cy) * e; }
  N = boite(w, S, 0.3, [9e9, 9e9, -9e9, -9e9]); g.sc = Math.min(g.sc, (R[2] - R[0] + 8) / (N[2] - N[0]), (R[3] - R[1] + 8) / (N[3] - N[1])); g.cx += Math.max(0, R[0] - 4 - (g.cx + N[0] * g.sc)) - Math.max(0, g.cx + N[2] * g.sc - R[2] - 4); g.cy += Math.max(0, R[1] - 4 - (g.cy - N[3] * g.sc)) - Math.max(0, g.cy - N[1] * g.sc - R[3] - 4); w.sc = g.sc; w.cx = g.cx; w.cy = g.cy; return w; }
/* images clés d'une étape : du départ à l'arrivée, puis l'arrivée seule */
function cles(q, f0, f1, u, d){ var a = u > 0.55 * d ? Math.ceil(f1) : Math.floor(f0), L = [], i, n = q.F.length - 1; for (i = a; i <= Math.ceil(f1); i++) L.push(M.etat(q, Math.min(n, i))); return L; }
/* étiquette posée à l'endroit le plus dégagé : C = places proposées (centres) ; évite les atomes, les étiquettes déjà posées (occ) et le bord de R ; la place est gardée tant qu'elle convient */
function pose(ctx, t, C, pr, R, occ, o, mem, key){ var w = D.tagW(ctx, t, o) / 2, h = (o.s + 9) / 2, best = null; C.forEach(function(p, n){ var x = D.clamp(p[0], R[0] + w, R[2] - w), y = D.clamp(p[1], R[1] + h, R[3] - h), bad = n * (o.pw || 0.4) + Math.hypot(x - p[0], y - p[1]) * 0.08 - (mem && mem[key] === n ? o.st || 3 : 0); pr.forEach(function(a){ if (a.al < 0.3) return; var d = a.r + 3 - Math.hypot(Math.max(0, Math.abs(x - a.x) - w), Math.max(0, Math.abs(y - a.y) - h)); if (d > 0) bad += 2 + d; }); occ.forEach(function(b){ if (Math.abs(x - b[0]) < w + b[2] + 3 && Math.abs(y - b[1]) < h + b[3] + 2) bad += 60; }); if (!best || bad < best[0]) best = [bad, n, x, y]; }); if (mem) mem[key] = best[1]; occ.push([best[2], best[3], w, h]); D.tag(ctx, t, best[2], best[3], o); return best; }
/* chevrons qui glissent le long d'une liaison p → r : déplacement de densité électronique ; at = intensité */
function glisse(ctx, p, r, T, at){ var dk = D.dk(ctx), an = Math.atan2(r.y - p.y, r.x - p.x), dd = Math.hypot(r.x - p.x, r.y - p.y); D.raw(ctx, function(){ for (var j = 0; j < 2; j++){ var u = (T * 0.7 + j / 2) % 1, d0 = dd * (0.28 + 0.44 * u); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * u) * (0.35 + 0.65 * at); ctx.translate(p.x + Math.cos(an) * d0, p.y + Math.sin(an) * d0); ctx.rotate(an); ctx.fillStyle = dk ? "#ff8b80" : D.RED; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-5, -6); ctx.lineTo(-2, 0); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }); }
/* halo diffus autour d'un point (densité électronique, charge) */
function nuage(ctx, x, y, r, c, a){ ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.rad(ctx, x, y, 0, r, [[0, D.rgba(c, 0.85)], [0.55, D.rgba(c, 0.38)], [1, D.rgba(c, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }
/* étiquette en deux couleurs : P = [[texte, couleur], …], centrée en x */
function tagSeg(ctx, P, x, y, s, st){ var w = X.segW(ctx, P, s) + 16, h = s + 10; D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.dk(ctx) ? D.N.tag : "rgba(255,255,255,.95)"; ctx.fill(); }); ctx.strokeStyle = st || "rgba(15,27,45,.25)"; ctx.lineWidth = 1; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.stroke(); X.seg(ctx, P, x, y + 0.5, s, "center"); return w; }
/* la boule H qui quitte la molécule devient elle-même H⁺ : blanche cerclée, puis bleue ; w = 0 → 1 */
function devientH(ctx, x, y, r, w, col, al){ var u = D.ease(X.u(w, 0.05, 0.4)), R = D.lerp(r, 10.5, D.ease(X.u(w, 0, 0.5))); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rgba(col, 0.35 * (1 - u)); ctx.beginPath(); ctx.arc(x, y, R + 6, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.rgba(col, 1 - u); ctx.lineWidth = 2; ctx.stroke(); M.ball(ctx, x, y, R, D.rgb([0, 1, 2].map(function(i){ return D.lerp(D.hex("#eef1f5")[i], D.hex(M.PLUS)[i], u) / 255; }))); D.T(ctx, u > 0.5 ? "H⁺" : "H", x, y + 0.5, {s:12.5, w:800, c:u > 0.5 ? "#ffffff" : "#13233a"}); ctx.restore(); }); }
/* lectures à côté du canevas : « — » tant que la scène n'a pas montré la réponse ; V = [[montré ?, texte], …], N = [montré ?, note, question, genre] */
function lectures(st, ro, nt, V, N){ var k = V.map(function(v){ return v[0] ? v[1] : "—"; }), n = N[0] ? N[1] : N[2], c = k.join("|") + "|" + n; if (st.lu === c) return; st.lu = c; k.forEach(function(v, i){ ro.set(i, v); }); nt.set(n, N[0] ? N[3] || "" : ""); }
/* rangée de pastilles d'état : ✓ vert (1), ✗ rouge (−1), en attente (0) ; largeurs selon le texte ; symboles dessinés ; Q = [[texte, état, entouré ?], …] */
function puces(ctx, xa, xb, y, h, Q){ var dk = D.dk(ctx), nr = xb - xa < 360, s = nr ? Math.max(X.mn, 12.4) : 15, r = nr ? 6.2 : 7.5, g = nr ? 4 : 5, tw = Q.map(function(q){ return D.tw(ctx, q[0], s, 800); }), tot = tw.reduce(function(a, b){ return a + b; }, 0), sup = (xb - xa - tot - 4 * (Q.length - 1)) / Q.length, x = xa; if (sup < 2 * r + g + 6){ r = 5; g = 3; }
  Q.forEach(function(q, j){ var w = tw[j] + sup, et = q[1], c = et > 0 ? D.GREEN : et < 0 ? D.RED : D.MUT, cs = dk && et ? SFA.night(c, "f") : c, x0 = x + (sup - 2 * r - g) / 2 + r, m = y + h / 2, z = r / 7.5; D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = et ? D.rgba(cs, dk ? 0.2 : 0.11) : dk ? "rgba(255,255,255,.06)" : "#eef2f7"; ctx.fill(); if (q[2]){ ctx.strokeStyle = cs; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; if (!et){ ctx.strokeStyle = dk ? "#7f8da3" : "#98a4b4"; ctx.beginPath(); ctx.arc(x0, m, r - 1.2, 0, 6.2832); ctx.stroke(); } else { ctx.fillStyle = cs; ctx.beginPath(); ctx.arc(x0, m, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#0f1a2b" : "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); if (et > 0){ ctx.moveTo(x0 - 3.4 * z, m + 0.2); ctx.lineTo(x0 - 0.9 * z, m + 2.9 * z); ctx.lineTo(x0 + 3.6 * z, m - 2.8 * z); } else { ctx.moveTo(x0 - 2.7 * z, m - 2.7 * z); ctx.lineTo(x0 + 2.7 * z, m + 2.7 * z); ctx.moveTo(x0 + 2.7 * z, m - 2.7 * z); ctx.lineTo(x0 - 2.7 * z, m + 2.7 * z); } ctx.stroke(); } });
    D.T(ctx, q[0], x0 + r + g, m + 0.5, {s:s, w:800, a:"left", c:et ? c : D.MUT}); x += w + 4; }); }
/* lobes d'une orbitale p portée par l'atome en p, normale n ; w = {al, col, vide, k (taille)} */
function lobesDe(ctx, ex, v, p, n, w){ var al = w.al == null ? 1 : w.al, k = w.k || 1; if (al < 0.02) return; var t1 = M.nrm(M.cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1])), t2 = M.cross(n, t1); [1, -1].forEach(function(s){ var E = M.ell(v, M.add(p, M.mul(n, (0.2 + 0.6 * k) * s)), [M.mul(n, 0.6 * k), M.mul(t1, 0.33 * k), M.mul(t2, 0.33 * k)]); ex.push({z:E.z + 0.02 * s, f:function(){ ctx.globalAlpha = al; M.lobe(ctx, E, w.col, 0.85, w.vide ? "vide" : ""); }}); }); }
/* électrons (points rouges ; gris s'ils ne comptent pas) à côté du point p */
function points(ctx, ex, v, p, nb, al, gris){ if (al < 0.03) return; var q = M.pr(v, p); ex.push({z:q.z + 0.6, f:function(){ ctx.globalAlpha = al; for (var j = 0; j < nb; j++){ ctx.fillStyle = gris ? "#7a8797" : M.MOINS; ctx.beginPath(); ctx.arc(q.x + (nb > 1 ? (j ? 5.5 : -5.5) : 0), q.y, 4.4, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke(); } }}); }
/* état dessinable à partir d'une molécule fixe : or = ordres des liaisons au départ et à l'arrivée [[i, j, o0, o1], …], u = avancement, ch = charges */
function fige(m, P, or, u, ch, orb){ var A = {b:(or || m.b).map(function(b){ return [b[0], b[1], b[2]]; }), ch:ch || {}, orb:orb || {}, al:null, C:[]}; return {q:m, P:P || m.P, A:A, B:A, u:u || 0, i:0, b:or || m.b.map(function(b){ return [b[0], b[1], b[2], b[2]]; }), e:m.e, ca:0}; }
/* flèche des électrons entre deux repères : g = [départ, arrivée], chacun un atome (numéro) ou une liaison [i, j] (son milieu) ; elle s'arrondit du côté le plus dégagé, choix gardé dans mem[key] */
function arcE(ctx, pr, g, tr, al, R, mem, key){ if (al < 0.03 || tr <= 0) return; function pos(z){ return z.length ? {x:(pr[z[0]].x + pr[z[1]].x) / 2, y:(pr[z[0]].y + pr[z[1]].y) / 2, r:3, l:[pr[z[0]], pr[z[1]]]} : pr[z]; } var A = pos(g[0]), B = pos(g[1]), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, best = null;
  [1, -1, 1.7, -1.7].forEach(function(s, n){ var nx = -dy / L * (s < 0 ? -1 : 1), ny = dx / L * (s < 0 ? -1 : 1), h = Math.max(20, L * 0.62) * Math.abs(s), a = {x:A.x + nx * (A.r + 1), y:A.y + ny * (A.r + 1)}, b = {x:B.x + nx * (B.r + 3), y:B.y + ny * (B.r + 3)}, C = [a, {x:a.x + nx * h, y:a.y + ny * h}, {x:b.x + nx * h, y:b.y + ny * h}, b], sc = n * 1.5, t; for (t = 0.15; t < 0.9; t += 0.1){ var u = 1 - t, x = u * u * u * a.x + 3 * u * u * t * C[1].x + 3 * u * t * t * C[2].x + t * t * t * b.x, y = u * u * u * a.y + 3 * u * u * t * C[1].y + 3 * u * t * t * C[2].y + t * t * t * b.y; pr.forEach(function(q){ if (q.al < 0.3) return; sc += Math.max(0, q.r + 5 - Math.hypot(q.x - x, q.y - y)); }); if (R) sc += Math.max(0, R[0] - x, x - R[2], R[1] - y, y - R[3]) * 2; } if (mem && mem[key] === n) sc -= 25; if (!best || sc < best[0]) best = [sc, n, C]; }); if (mem) mem[key] = best[1]; M.trace(ctx, best[2], tr, al); }
/* profil d'énergie : K = [[x, E], …] relié par demi-cosinus */
function profil(K, x){ var i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; var t = D.clamp((x - K[i][0]) / (K[i + 1][0] - K[i][0]), 0, 1); return K[i][1] + (K[i + 1][1] - K[i][1]) * (1 - Math.cos(Math.PI * t)) / 2; }
/* ---- éléments : symboles, noms, règle de Klechkowski ; couleurs des blocs, les mêmes que dans le tableau de la page ---- */
var SY = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr"];
SY[49] = "In"; SY[50] = "Sn"; SY[51] = "Sb"; SY[52] = "Te"; SY[53] = "I";
var NO = ["", "hydrogène", "hélium", "lithium", "béryllium", "bore", "carbone", "azote", "oxygène", "fluor", "néon", "sodium", "magnésium", "aluminium", "silicium", "phosphore", "soufre", "chlore", "argon", "potassium", "calcium", "scandium", "titane", "vanadium", "chrome", "manganèse", "fer", "cobalt", "nickel", "cuivre", "zinc", "gallium", "germanium", "arsenic", "sélénium", "brome", "krypton", "rubidium", "strontium"];
NO[49] = "indium"; NO[50] = "étain"; NO[51] = "antimoine"; NO[52] = "tellure"; NO[53] = "iode";
var LL = "spd", BL = {s:["#fde3c8", "#c2600f"], p:["#d6ecdc", "#0f7a5c"], d:["#d9e5f8", "#1a5fa8"]};
/* sous-couches rangées par n + l croissant, puis n croissant */
var ORD = (function(){ var a = [], n, l; for (n = 1; n <= 5; n++) for (l = 0; l < Math.min(n, 3); l++) a.push([n, l]); a.sort(function(x, y){ return x[0] + x[1] - y[0] - y[1] || x[0] - y[0]; }); return a.map(function(q){ return {k:q[0] + LL[q[1]], n:q[0], l:q[1], m:2 * q[1] + 1}; }); })(), SC = {}; ORD.forEach(function(o, i){ o.i = i; SC[o.k] = o; });
function klech(N){ var c = {}; ORD.forEach(function(o){ if (N > 0){ var m = Math.min(N, 2 * o.m); c[o.k] = m; N -= m; } }); return c; }
/* configuration réelle : Cr et Cu s'écartent de la règle */
function reel(Z){ var c = klech(Z); if (Z === 24) c["4s"] = 1, c["3d"] = 5; if (Z === 29) c["4s"] = 1, c["3d"] = 10; return c; }
/* un cation perd d'abord les électrons de la couche n la plus grande, p avant s */
function perd(c){ var b = null; ORD.forEach(function(o){ if (c[o.k] > 0 && (!b || o.n > b.n || o.n === b.n && o.l > b.l)) b = o; }); return b && b.k; }
function conf(Z, q){ if (q < 0) return klech(Z - q); var c = reel(Z), i, k; for (i = 0; i < q; i++){ k = perd(c); if (k) c[k]--; } return c; }
var GN = [[2, "He"], [10, "Ne"], [18, "Ar"], [36, "Kr"]];
/* écriture abrégée : [[texte, bloc ou null], …], ordre de remplissage */
function abrege(c){ var N = 0, i, g = null, core = {}, out = []; ORD.forEach(function(o){ N += c[o.k] || 0; }); for (i = GN.length - 1; i >= 0 && !g; i--) if (GN[i][0] < N){ var h = klech(GN[i][0]), ok = true; for (var k in h) if (c[k] !== h[k]) ok = false; if (ok){ g = GN[i]; core = h; } }
  if (g) out.push(["[" + g[1] + "]", null]); ORD.forEach(function(o){ if (c[o.k] > 0 && !core[o.k]) out.push([o.k + X.sup(c[o.k]), LL[o.l]]); }); return out; }
function seuls(c){ var n = 0; ORD.forEach(function(o){ var v = c[o.k] || 0; n += Math.min(v, o.m) - Math.max(0, v - o.m); }); return n; }
/* place dans le tableau : période, groupe, bloc */
function place(Z){ var c = klech(Z), per = 0, last = null, s; ORD.forEach(function(o){ if (c[o.k]){ per = Math.max(per, o.n); last = o; } }); s = c[per + "s"] || 0; return {p:per, b:LL[last.l], g:Z === 2 ? 18 : last.l === 0 ? s : last.l === 1 ? 12 + c[last.k] : s + c[last.k]}; }
function chg(q){ return q === 0 ? "" : (Math.abs(q) > 1 ? X.sup(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻"); }
/* ---------- tendances périodiques : 28 atomes dessinés à la même échelle, Z_eff qui serre le nuage, ionisation et électronégativité ---------- */
/* données de la page : rayon covalent (pm), énergie de première ionisation (kJ/mol), électronégativité de Pauling ; périodes 2 à 5, groupes 1, 2, 13 à 17 */
var GR = [1, 2, 13, 14, 15, 16, 17], TAB = [
  [[3, 128, 520.2, 0.98], [4, 96, 899.5, 1.57], [5, 84, 800.6, 2.04], [6, 76, 1086.5, 2.55], [7, 71, 1402.3, 3.04], [8, 66, 1313.9, 3.44], [9, 57, 1681.0, 3.98]],
  [[11, 166, 495.8, 0.93], [12, 141, 737.7, 1.31], [13, 121, 577.5, 1.61], [14, 111, 786.5, 1.90], [15, 107, 1011.8, 2.19], [16, 105, 999.6, 2.58], [17, 102, 1251.2, 3.16]],
  [[19, 203, 418.8, 0.82], [20, 176, 589.8, 1.00], [31, 122, 578.8, 1.81], [32, 120, 762.0, 2.01], [33, 119, 944.5, 2.18], [34, 120, 941.0, 2.55], [35, 120, 1139.9, 2.96]],
  [[37, 220, 403.0, 0.82], [38, 195, 549.5, 0.95], [49, 142, 558.3, 1.78], [50, 139, 708.6, 1.96], [51, 139, 830.6, 2.05], [52, 138, 869.3, 2.10], [53, 139, 1008.4, 2.66]]];
/* rayons ioniques (pm), Shannon, coordinence 6 */
var ION = {11:[102, 1], 12:[72, 2], 19:[138, 1], 20:[100, 2], 8:[140, -2], 9:[133, -1], 17:[181, -1], 16:[184, -2]};
var EL = {}; TAB.forEach(function(r, i){ r.forEach(function(q, j){ EL[q[0]] = {Z:q[0], r:q[1], e:q[2], x:q[3], i:i, j:j, n:i + 2, v:j < 2 ? j + 1 : j + 1, z:zeff(q[0])}; }); });
/* règles de Slater pour un électron externe s ou p : 0,35 par électron de la même couche, 0,85 par électron de la couche n − 1, 1 pour les autres */
function zeff(Z){ var c = klech(Z), n = 0, a = 0, b = 0, d = 0; ORD.forEach(function(o){ if (c[o.k] && o.l < 2) n = Math.max(n, o.n); }); ORD.forEach(function(o){ var v = c[o.k] || 0; if (o.n === n) a += v; else if (o.n === n - 1) b += v; else d += v; }); return Z - 0.35 * (a - 1) - 0.85 * b - d; }
var RAMP = ["#cde2fb", "#9ec5f4", "#6da7ec", "#3987e5", "#256abf", "#184f95", "#0d366b"];
function teinte(x){ var t = D.clamp((x - 0.8) / 3.2, 0, 1) * 6, i = Math.min(5, Math.floor(t)), a = D.hex(RAMP[i]), b = D.hex(RAMP[i + 1]); return "#" + a.map(function(v, j){ return ("0" + Math.round(v + (b[j] - v) * (t - i)).toString(16)).slice(-2); }).join(""); }
var CHEM = {}; [2, 3, 4, 5].forEach(function(p, i){ CHEM["p" + p] = {t:"p", n:p, L:TAB[i].map(function(q){ return q[0]; })}; }); GR.forEach(function(g, j){ CHEM["g" + g] = {t:"g", n:g, L:TAB.map(function(r){ return r[j][0]; })}; });
var PAIR = {i1:[11, 17], i2:[12, 8], i3:[19, 9], i4:[20, 16]};

SFA.sim({
  id:"tendances-periodiques", ch:"x", titre:"Tendances du tableau périodique", resume:"",
  but:"Regarde les atomes, tous dessinés à la même échelle : plus petits vers la droite, plus gros vers le bas. Touche un atome pour voir la charge effective qui serre son nuage, puis choisis une autre période, un autre groupe, ou un atome qui devient un ion.",
  build:function(k, S){
    var c = toile(k, 610), Q = null, G = {at:[]}, AM = "#e0a100";
    var st = banc(k, {av:"Avancement", fin:function(){ return Q ? Q.L.T : 10; }, hold:0.05, cas:["demo"], pose:function(){ prep("demo"); }});
    var ps = k.select("Parcours", [["p2", "Période 2, de Li à F"], ["p3", "Période 3, de Na à Cl"], ["p4", "Période 4, de K à Br"], ["p5", "Période 5, de Rb à I"], ["g1", "Groupe 1, de Li à Rb"], ["g2", "Groupe 2, de Be à Sr"], ["g13", "Groupe 13, de B à In"], ["g14", "Groupe 14, de C à Sn"], ["g15", "Groupe 15, de N à Sb"], ["g16", "Groupe 16, de O à Te"], ["g17", "Groupe 17, de F à I"], ["i1", "Ions : Na et Cl"], ["i2", "Ions : Mg et O"], ["i3", "Ions : K et F"], ["i4", "Ions : Ca et S"]], "p3", function(v){ st.stop(); prep(v); st.go(); });
    st.mk();
    var ro = k.readouts(["Rayon", "Énergie de 1<sup>re</sup> ionisation", "Électronégativité", "Z<sub>eff</sub>"]), nt = k.note("", ""); k.note("<b>À toi :</b> touche un atome, ou glisse d’un atome à l’autre. Rayons covalents (Cordero), énergies de première ionisation (NIST), électronégativités de Pauling, rayons ioniques de Shannon : les valeurs de l’outil ci-dessous. Z<sub>eff</sub> est calculée avec les règles de Slater, un modèle simple. Les métaux de transition et les gaz nobles ne sont pas dessinés.", "");
    function pm(Z){ return "rayon " + EL[Z].r + " pm"; }
    function prep(id){ var L = []; function e(d, big, sm, o){ var w = {d:d, f:0, big:big, sm:sm}; for (var y in o) w[y] = o[y]; L.push(w); }
      function chem(ch, dt){ var C = CHEM[ch]; C.L.forEach(function(Z, i){ e(dt, [maj(NO[Z]) + ", " + SY[Z] + " : " + pm(Z), SY[Z] + " : " + pm(Z)], C.t === "p" ? (C.n > 3 ? ["de plus en plus de protons, même couche n = " + C.n, "plus de protons, même couche n = " + C.n] : ["un proton de plus à chaque case, même couche n = " + C.n, "un proton de plus, même couche n = " + C.n]) : ["une couche de plus à chaque période", "une couche de plus à chaque fois"], {k:"at", ch:ch, i:i, Z:Z}); }); }
      function res(ch, d){ var C = CHEM[ch], a = C.L[0], b = C.L[C.L.length - 1]; if (C.t === "p") e(d, ["Vers la droite : plus petit"], C.n > 3 ? ["rayon de " + EL[a].r + " à " + EL[b].r + " pm, presque constant dès " + SY[C.L[3]], "presque constant dès " + SY[C.L[3]] + ", " + EL[b].r + " pm"] : ["Z_eff passe de " + X.fx(EL[a].z, 1) + " à " + X.fx(EL[b].z, 1) + " : le noyau tire plus fort", "Z_eff de " + X.fx(EL[a].z, 1) + " à " + X.fx(EL[b].z, 1) + " : il tire plus fort"], {k:"res", ch:ch, i:C.L.length - 1, Z:b, c:D.BLUE}); else e(d, ["Vers le bas : plus gros"], ["l’électron externe est plus loin, il est moins retenu", "électron plus loin, moins retenu"], {k:"res", ch:ch, i:C.L.length - 1, Z:b, c:"#c2600f"}); }
      /* av, avs : titre et phrase tant que le changement de taille n'est pas fini (tv secondes) ; le rayon de l'ion ne s'affiche qu'après */
      function ions(id){ var a = PAIR[id][0], b = PAIR[id][1], q = ION[a][1], ta = SY[a] + chg(q), tb = SY[b] + chg(-q), el = q > 1 ? q + " électrons" : "un électron", t1 = [SY[a] + " cède " + el], s1 = ["à la même échelle : " + SY[a] + " et " + SY[b], SY[a] + " et " + SY[b] + ", même échelle"]; e(id === "i1" && L.length ? 1.0 : 1.2, t1, s1, {k:"i0", p:id}); e(3.4, [ta + " : rayon " + ION[a][0] + " pm, plus petit", ta + " : " + ION[a][0] + " pm, plus petit"], ["il a perdu sa couche n = " + EL[a].n, "la couche n = " + EL[a].n + " est vide"], {k:"i1", p:id, c:D.BLUE, av:t1, avs:s1, tv:1.5}); e(3.9, [tb + " : rayon " + ION[b][0] + " pm, plus grand", tb + " : " + ION[b][0] + " pm, plus grand"], ["même noyau, plus d’électrons : ils se repoussent", "plus d’électrons, ils se repoussent"], {k:"i2", p:id, c:"#c2600f", av:[SY[b] + " gagne " + el], avs:["le noyau reste le même : " + b + " protons"], tv:1.6}); }
      if (id === "demo"){ e(1.5, ["Plus d’électrons, mais plus petit ?", "Cl plus petit que Na ?"], ["sodium : 11 électrons ; chlore : 17 électrons", "Na : 11 électrons ; Cl : 17 électrons"], {k:"q", ch:"p3", i:-1, Z:11}); chem("p3", 1.04); res("p3", 2.1); chem("g1", 1.1); res("g1", 2.0); e(3.4, ["F, le plus électronégatif"], ["petit, et Z_eff élevée : il attire fort les électrons", "petit, Z_eff élevée : il attire fort"], {k:"tout", ch:"p2", i:6, Z:9, c:D.BLUE, av:["Période 2 : de Li à F"], avs:["l’électronégativité augmente à chaque case", "l’électronégativité augmente"], tv:1.85}); ions("i1"); }
      else if (id.charAt(0) === "i") ions(id); else { chem(id, CHEM[id].t === "p" ? 1.04 : 1.1); res(id, 2.2); }
      Q = {id:id, L:scen(L), d:id === "demo"}; st.lu = null; if (id !== "demo") ps.set(id); else ps.set("p3"); }
    /* instant où l'atome de chaque case apparaît */
    function vu(Z){ var t = 99; Q.L.forEach(function(s){ var a = s.k === "at" && s.Z === Z ? s.t0 : s.k === "q" && (Z === 11 || Z === 17) ? s.t0 : s.k === "tout" ? s.t0 + 0.1 + 0.035 * (EL[Z].i * 7 + EL[Z].j) : 99; t = Math.min(t, a); }); return t; }
    function sous(p){ var r = null, m = 99; G.at.forEach(function(a){ var d = Math.hypot(a.x - p.x, a.y - p.y) - a.r; if (d < 9 && d < m){ m = d; r = a.Z; } }); return r; }
    function aller(Z){ var E = EL[Z], z = Q.L.at(st.t).s, ch = Q.id, i; if (!CHEM[ch] || CHEM[ch].L.indexOf(Z) < 0) ch = z.ch && CHEM[z.ch].t === "g" && CHEM[z.ch].L.indexOf(Z) < 0 || !z.ch || CHEM[z.ch].t === "p" ? "p" + E.n : "g" + GR[E.j]; st.stop(); if (Q.id !== ch) prep(ch); i = CHEM[ch].L.indexOf(Z); st.t = Q.L[i].t0 + 0.4; st.play = false; st.lu = null; }
    var gl = null; c.pointer(function(ty, p){ var z = sous(p); if (ty === "move"){ c.cv.style.cursor = z ? "pointer" : "default"; return; } if (ty === "down"){ gl = z; if (z) aller(z); } else if (ty === "drag" && gl && z && z !== gl){ gl = z; aller(z); } else if (ty === "up") gl = null; });
    function atome(ctx, x, y, r, col, al){ if (r < 0.5) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.15, [[0, D.shade(col, 0.6)], [0.45, col], [1, D.shade(col, -0.3)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
    /* atome vu de près : noyau, couches (n), électrons externes ; f = remplissage translucide */
    function couches(ctx, x, y, r, n, nv, Z, o){ var dk = D.dk(ctx), rn = Math.max(5, Math.min(o.rn || 10, r * 0.3)), i, a, rr; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x, y, 0, r, dk ? [[0, "rgba(120,165,240,.55)"], [0.7, "rgba(90,130,200,.32)"], [1, "rgba(90,130,200,.16)"]] : [[0, "rgba(150,186,232,.95)"], [0.7, "rgba(190,213,243,.75)"], [1, "rgba(214,229,249,.55)"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
        for (i = 1; i <= n; i++){ rr = i === n ? r : rn + (r - rn) * Math.pow(i / n, 1.05); ctx.strokeStyle = i === n ? (o.c || (dk ? "#8fb2ea" : "#3f6fae")) : dk ? "rgba(170,195,235,.45)" : "rgba(63,111,174,.42)"; ctx.lineWidth = i === n ? 2 : 1.1; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.2832); ctx.stroke(); }
        D.ball(ctx, x, y, rn, "#c8372d"); if (rn >= 9.5) D.T(ctx, "+" + Z, x, y + 0.5, {s:Math.max(11, X.mn - (rn < 11 ? 1 : 0)), w:800, c:"#ffffff", halo:null});
        for (i = 0; i < nv; i++){ a = -Math.PI / 2 + i / nv * 6.2832; var ex = x + r * Math.cos(a), ey = y + r * Math.sin(a), er = o.er || 3.6; ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.3; ctx.stroke(); } }); }
    function render(){ var z = Q.L.at(st.t), s = z.s; c.debut(); X.head(c.ctx, c.W, titre(c.ctx, s, z.u), s.av && z.u < s.tv ? s.avs : s.sm, null, {sw:700, sc:D.INK}); if (s.k.charAt(0) === "i") rIons(c.ctx, c.W, z); else rTab(c.ctx, c.W, z); c.fin(); lire(z); }
    function titre(ctx, s, u){ var mob = c.W < 420, sz = mob ? 21 : 26, B = s.big; if (s.av && u < s.tv) return [[X.pick(ctx, s.av, sz, 800, c.W - 48), D.INK]]; if (s.k === "at" && D.tw(ctx, "Magnésium, Mg : rayon 141 pm", sz, 800) > c.W - 48) B = B.slice(1); return [[X.pick(ctx, B, sz, 800, c.W - 48), s.c || D.INK]]; }
    /* parcours de Li à F : position du point ; F n'est atteint qu'à l'instant s.tv, quand le titre le nomme */
    function pas(s, u, N){ return u >= s.tv ? N - 1 : Math.min(N - 1.001, D.ease(X.u(u, 0.45, s.tv)) * (N - 1)); }
    function ih(Z, q){ return SY[Z] + "<sup>" + (Math.abs(q) > 1 ? Math.abs(q) : "") + (q > 0 ? "+" : "−") + "</sup>"; }
    function lie(t){ return t.replace(/ /g, "\u00a0"); }
    function deux(a, b, f, un){ return lie(SY[a] + " : " + f(EL[a]) + " ;") + " " + lie(SY[b] + " : " + f(EL[b]) + (un || "")); }   /* ions : valeurs des deux atomes */
    function lire(z){ var s = z.s, ion = s.k.charAt(0) === "i", E = ion ? null : EL[s.Z], ok = !ion && s.k !== "q", expl = ok && !Q.d, EV = E; if (s.k === "tout") EV = EL[CHEM[s.ch].L[Math.floor(pas(s, z.u, 7))]]; if (ion){ var a = PAIR[s.p][0], b = PAIR[s.p][1], q = ION[a][1], fin = s.k === "i2" && z.u >= s.tv, un = s.k === "i1" && z.u >= s.tv || s.k === "i2"; lectures(st, ro, nt, [[true, lie((un ? ih(a, q) + " : " + ION[a][0] : SY[a] + " : " + EL[a].r) + " pm,") + " " + lie((fin ? ih(b, -q) + " : " + ION[b][0] : SY[b] + " : " + EL[b].r) + " pm")], [true, deux(a, b, function(E){ return X.th(X.fx(E.e, 1)); }, " kJ/mol")], [true, deux(a, b, function(E){ return X.fx(E.x, 2); })], [true, deux(a, b, function(E){ return X.fx(E.z, 2); })]], [fin && !Q.d, "Le cation est plus petit que son atome : sa couche externe a disparu, et ce qui reste est plus attiré par le même noyau. L’anion est plus grand : même noyau, plus d’électrons. Atome : rayon covalent ; ion : rayon ionique. Ces deux définitions diffèrent, retiens le sens de la variation.", "Un électron passe du métal au non-métal. Que devient la taille de chacun ?", "ok"]); return; }
      var C = CHEM[s.ch], i = s.i, pr = i > 0 && EL[C.L[i - 1]], dip = pr && C.t === "p" && E.e < pr.e; lectures(st, ro, nt, [[ok, EV.r + " pm"], [ok, X.th(X.fx(EV.e, 1)) + " kJ/mol"], [ok, X.fx(EV.x, 2)], [ok, X.fx(EV.z, 2)]], [expl, "<b>" + maj(NO[s.Z]) + "</b> : " + (dip ? "l’énergie d’ionisation baisse un peu après " + SY[pr.Z] + ". " + (E.j === 2 ? "L’électron arraché est un " + E.n + "p, plus haut en énergie que les " + E.n + "s : il part plus facilement." : "Deux électrons " + E.n + "p partagent la même case : leur répulsion aide l’un d’eux à partir.") : C.t === "p" ? "dans une période, le nombre de protons augmente, mais les électrons s’ajoutent sur la même couche et s’écrantent mal : Z<sub>eff</sub> augmente, le nuage se resserre." + (E.n > 3 ? " Il se resserre surtout jusqu’au groupe 13 : de " + SY[C.L[3]] + " à " + SY[C.L[6]] + ", le rayon ne varie presque plus (" + C.L.slice(3).map(function(Z){ return EL[Z].r; }).join(", ") + " pm)." : "") : "dans un groupe, on ajoute une couche à chaque période : l’électron externe est plus loin du noyau, il est moins retenu." + (E.n === 4 && E.j > 1 ? " Ici le rayon augmente peu : dix électrons 3d, qui font mal écran, se sont ajoutés avant le bloc p." : "")), "Trois grandeurs, deux causes : la charge effective Z<sub>eff</sub>, qui augmente vers la droite, et la distance au noyau (n), qui augmente vers le bas.", dip ? "warn" : "ok"]); }
    /* ---- tableau à l'échelle, puis atome de près et courbes ---- */
    function rTab(ctx, W, z){ var s = z.s, u = z.u, dk = D.dk(ctx), mob = W < 420, hl = X.halo(ctx), y0 = 90, y1 = 386, C = CHEM[s.ch], N = C.L.length, nx = Q.L[z.i + 1], w = nx && nx.ch && s.k !== "q" && s.k !== "tout" ? D.ease(X.u(u, s.d - 0.45, s.d)) : 0, fp = s.k === "q" ? -1 : s.k === "tout" ? pas(s, u, N) : s.i + (s.k === "at" && nx && nx.ch === s.ch && nx.k === "at" ? Math.min(0.999, w) : 0), ie = Math.floor(fp), E = EL[fp < 0 ? s.Z : C.L[ie]], cm = [220, 195, 142, 139, 139, 138, 139], rm = [128, 166, 203, 220], tl = s.k === "tout", muet = tl || s.k === "res" && C.t === "g", i, j, sm = 0, sr = 0; cm.forEach(function(v){ sm += 2 * v; }); rm.forEach(function(v){ sr += 2 * v; });
      var g = mob ? 3.5 : 7, sep = mob ? 12 : 26, lx = mob ? 34 : 42, e = Math.min((W - lx - 18 - 6 * g - sep) / sm, (y1 - y0 - 44) / sr), larg = e * sm + 6 * g + sep; if (W > 640){ g = Math.min(30, (W - lx - 60 - e * sm - 60) / 6); sep = 60; larg = e * sm + 6 * g + sep; } var x = lx + (W - lx - 14 - larg) / 2, CX = [], RY = [], y = y0 + 32, mg = (y1 - y0 - 40 - e * sr) / 3; cm.forEach(function(v, j){ x += v * e; CX.push(x); x += v * e + g + (j === 1 ? sep : 0); }); mg = Math.min(mg, mob ? 24 : 14); y += Math.max(0, (y1 - y0 - 40 - e * sr - 3 * mg) / 2); rm.forEach(function(v){ y += v * e; RY.push(y); y += v * e + mg; });
      D.card(ctx, 10, y0, W - 20, y1 - y0); G.at = [];
      /* rangée ou colonne parcourue */
      D.raw(ctx, function(){ var fo = dk ? "rgba(90,150,240,.13)" : "rgba(26,95,168,.07)"; ctx.fillStyle = fo; if (s.k === "tout" || !C) return; if (C.t === "p"){ i = C.n - 2; D.rr(ctx, CX[0] - 220 * e - 5, RY[i] - rm[i] * e - 4, CX[6] + 139 * e - CX[0] + 220 * e + 10, 2 * rm[i] * e + 8, 10); } else { j = GR.indexOf(C.n); D.rr(ctx, CX[j] - cm[j] * e - 4, RY[0] - rm[0] * e - 6, 2 * cm[j] * e + 8, RY[3] + rm[3] * e - RY[0] + rm[0] * e + 10, 10); } ctx.fill(); });
      if (!muet) GR.forEach(function(n, j){ D.T(ctx, String(n), CX[j], y0 + 15, {s:13, w:700, c:D.MUT}); }); if (!muet) RY.forEach(function(v, i){ D.T(ctx, String(i + 2), mob ? 20 : 24, v, {s:13, w:700, c:D.MUT}); }); var xs = (CX[1] + 195 * e + CX[2] - 142 * e) / 2; D.raw(ctx, function(){ D.line(ctx, [[xs, y0 + 28], [xs, y1 - 10]], dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.16)", 1.2, [3, 4]); });
      TAB.forEach(function(r, i){ r.forEach(function(q, j){ var Z = q[0], a = vu(Z), w = Q.d ? D.ease(X.u(st.t, a, a + 0.35)) : 1, R = q[1] * e, xx = CX[j], yy = RY[i], act = Q.d || !C || C.L.indexOf(Z) >= 0 || s.k === "tout", col = teinte(q[3]), on = (s.k === "at" ? s.Z : E.Z) === Z && s.k !== "q"; G.at.push({Z:Z, x:xx, y:yy, r:R}); if (w < 0.98) atome(ctx, xx, yy, R, col, 0.2 * (1 - w)); if (w <= 0.02) return;
          if (on) D.raw(ctx, function(){ ctx.strokeStyle = AM; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xx, yy, R + 3.2, 0, 6.2832); ctx.stroke(); }); ctx.save(); ctx.globalAlpha = act ? 1 : 0.42; atome(ctx, xx, yy, R * w, col); if (w > 0.75) D.raw(ctx, function(){ D.T(ctx, SY[Z], xx, yy + 0.5, {s:Math.max(X.mn, Math.min(16, R * 0.85)), w:800, c:act && q[3] > 1.85 ? "#ffffff" : "#0f1b2d"}); }); ctx.restore(); }); });
      /* flèches de tendance */
      if (s.k === "res" || tl){ var af = D.ease(X.u(u, 0.05, 0.9)), cd = dk ? "#6aa8ff" : D.BLUE, cb0 = dk ? "#f0a35c" : "#c2600f", bl = dk ? D.N.card : "#ffffff"; D.raw(ctx, function(){ function fl(a, b, x, y, col){ D.line(ctx, [[a, b], [D.lerp(a, x, af), D.lerp(b, y, af)]], bl, 7); D.arrow(ctx, a, b, D.lerp(a, x, af), D.lerp(b, y, af), col, 3.2, 11); }
          if (tl){ var ye = y0 + 17, xe = mob ? 21 : 25, te = "électronégativité", se = mob ? 13 : 14.5, we = D.tw(ctx, te, se, 800) / 2 + 6; fl(CX[0] - 6, ye, CX[6] + 12, ye, cd); fl(xe, RY[3] + 14, xe, RY[0] - 6, cd); if (af > 0.6){ ctx.save(); ctx.globalAlpha = X.u(af, 0.6, 1); ctx.fillStyle = bl; ctx.fillRect(W / 2 - we, ye - 9, 2 * we, 18); D.T(ctx, te, W / 2, ye + 0.5, {s:se, w:800, c:cd}); ctx.translate(xe, (RY[0] + RY[3]) / 2 + 4); ctx.rotate(-Math.PI / 2); ctx.fillRect(-we, -9, 2 * we, 18); D.T(ctx, te, 0, 0.5, {s:se, w:800, c:cd}); ctx.restore(); } }
          else if (C.t === "p"){ var yp = C.n === 5 ? RY[3] - rm[3] * e - 8 : RY[C.n - 2] + rm[C.n - 2] * e + 7; fl(CX[0] - 6, yp, CX[6] + 10, yp, cd); } else { var xp = mob ? 21 : 25;   /* à la place des numéros de période, cachés pendant cette étape */ fl(xp, RY[0] - 4, xp, RY[3] + 10, cb0); } }); }
      /* ---- carte du bas ---- */
      var by = 394, bb = 602, P = s.k === "res" && w ? EL[nx.k === "tout" ? CHEM[nx.ch].L[0] : nx.Z] : null; function val(k){ if (fp < 0) return E[k]; if (P) return D.lerp(E[k], P[k], w); var a = Math.floor(fp), b = Math.min(N - 1, a + 1); return D.lerp(EL[C.L[a]][k], EL[C.L[b]][k], fp - a); } var lz = mob ? 132 : W > 640 ? 300 : 178, xl = 12 + lz / 2, yl = by + 84, ke = mob ? 0.215 : 0.255, Rr = val("r") * ke, Ze = val("z"); D.card(ctx, 10, by, W - 20, bb - by);
      /* flèches vers l'intérieur : longueur proportionnelle à Z_eff */
      D.raw(ctx, function(){ for (i = 0; i < 8; i++){ var a = i * Math.PI / 4 + Math.PI / 8, L = 6 + Ze * (mob ? 2.7 : 3.5), r1 = Rr + 6; D.arrow(ctx, xl + (r1 + L) * Math.cos(a), yl + (r1 + L) * Math.sin(a), xl + r1 * Math.cos(a), yl + r1 * Math.sin(a), dk ? "#f0a35c" : "#d9731a", 2.6, 8); } }); couches(ctx, xl, yl, Rr, E.n, E.v, E.Z, {rn:11, er:mob ? 3 : 3.6});
      D.T(ctx, SY[E.Z] + " : " + E.Z + " protons, n = " + E.n, xl, bb - 40, {s:mob ? Math.max(12, X.mn) : 14, w:700, c:D.INK}); D.T(ctx, "Z_eff = " + X.fx(E.z, 2), xl, bb - 18, {s:mob ? 17 : 19, w:800, c:"#c2600f"});
      /* deux courbes qui se tracent avec le parcours */
      var gx0 = 12 + lz + 12, gx1 = W - 24, px = function(i){ return gx0 + 10 + (gx1 - gx0 - 20) * i / (N - 1); }, vis = ie; D.raw(ctx, function(){ D.line(ctx, [[12 + lz + 2, by + 14], [12 + lz + 2, bb - 14]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.10)", 1.2); });
      function cou(k){ return E[k]; }   /* valeur du dernier point atteint : jamais en avance sur la courbe */
      [["e", 2050, D.GREEN, ["énergie d’ionisation : " + X.th(Math.round(cou("e"))) + " kJ/mol", "ionisation : " + X.th(Math.round(cou("e"))) + " kJ/mol", "E_i = " + X.th(Math.round(cou("e"))) + " kJ/mol"], ["énergie de 1^{re} ionisation", "1^{re} ionisation"]], ["x", 4.35, D.BLUE, ["électronégativité : " + X.fx(cou("x"), 2), "χ = " + X.fx(cou("x"), 2)], ["électronégativité"]]].forEach(function(q, h){ var ma = C.t === "g" ? 1.15 * Math.max.apply(null, C.L.map(function(Z){ return EL[Z][q[0]]; })) : q[1], ty = by + 17 + h * 88, pt = ty + 16, pb = ty + 66, cn = dk ? SFA.night(q[2], "f") : q[2], py = function(v){ return pb - v / ma * (pb - pt); }, L = vis < 0 ? q[4] : q[3], lg = L.map(function(t){ return t.replace(/: .* k/, ": 1 681 k").replace(/= .* k/, "= 1 681 k"); }), tt = L[lg.indexOf(X.pick(ctx, lg, 14, 800, gx1 - gx0))], ts = 14; while (ts > X.mn && D.tw(ctx, tt, ts, 800) > gx1 - gx0 + 4) ts -= 0.5; D.T(ctx, tt, gx0, ty, {s:ts, w:800, a:"left", c:q[2]});
        D.raw(ctx, function(){ D.line(ctx, [[gx0, pb], [gx1, pb]], dk ? "#5b6b84" : "#a9b4c2", 1.3); C.L.forEach(function(Z, i){ D.line(ctx, [[px(i), pt], [px(i), pb]], dk ? "rgba(130,160,210,.13)" : "rgba(19,35,58,.06)", 1); }); });
        var pts = [], n; for (n = 0; n <= fp + 1e-6; n++) pts.push([px(n), py(EL[C.L[n]][q[0]])]); if (fp > 0 && fp % 1 > 1e-6) pts.push([px(fp), py(val(q[0]))]);
        if (pts.length > 1) D.line(ctx, pts, q[2], 2.4); pts.forEach(function(p, i){ X.dot(ctx, p[0], p[1], q[2], i === pts.length - 1 ? 5.4 : 3.6); });
        if (!h) C.L.forEach(function(Z, i){ if (C.t !== "p" || !i || i > fp + 0.05 || EL[Z].e >= EL[C.L[i - 1]].e) return; D.T(ctx, EL[Z].n + "p" + (i === 2 ? "¹" : "⁴"), px(i), py(EL[Z].e) - 14, {s:Math.max(12, X.mn), w:700, c:D.MUT, halo:hl}); });
        if (h) C.L.forEach(function(Z, i){ D.T(ctx, SY[Z], px(i), pb + 15, {s:mob ? 12.5 : 14, w:i === vis ? 800 : 700, c:i === vis ? D.INK : D.MUT}); }); }); }
    /* ---- atome et ion à la même échelle ---- */
    /* départ doux, arrivée franche : le nuage n'attend pas près de sa taille finale pendant que l'étiquette dit encore l'ancien rayon */
    function elan(v){ return v * v; }
    function rIons(ctx, W, z){ var s = z.s, u = z.u, dk = D.dk(ctx), mob = W < 420, hl = X.halo(ctx), a = PAIR[s.p][0], b = PAIR[s.p][1], q = ION[a][1], A = EL[a], B = EL[b], ia = ION[a][0], ib = ION[b][0], y0 = 90, y1 = 416, ma = Math.max(A.r, ia), mb = Math.max(B.r, ib), e = Math.min((W - 60) / (2 * (ma + mb)), (y1 - y0 - 74) / (2 * Math.max(ma, mb)), 0.66), gp = Math.min(70, (W - 40 - 2 * e * (ma + mb)) / 2), xa = W / 2 - gp / 2 - e * mb + (e * (mb - ma)) / 2 - e * ma / 2 - e * ma / 2 + e * (mb - ma) / 2, tot = 2 * e * (ma + mb) + gp, x0 = (W - tot) / 2; xa = x0 + e * ma; var xb = x0 + tot - e * mb, rm = Math.max(ma, mb) * e, ym = (y0 + y1) / 2 - 14, yt = Math.min(y1 - 20, ym + rm + 30);
      /* départ de l'électron (i1), puis arrivée et gonflement (i2) */
      var ok1 = s.k === "i1" && u >= s.tv || s.k === "i2", ok2 = s.k === "i2" && u >= s.tv, f1 = s.k === "i0" ? 0 : ok1 ? 1 : D.ease(X.u(u, 0.1, s.tv)), sh = s.k === "i0" ? 0 : ok1 ? 1 : elan(X.u(u, 0.35, s.tv)), f2 = s.k !== "i2" ? 0 : ok2 ? 1 : elan(X.u(u, 0.05, s.tv)), sw = s.k !== "i2" ? 0 : ok2 ? 1 : elan(X.u(u, 0.35, s.tv)), ra = D.lerp(A.r, ia, sh) * e, rb = D.lerp(B.r, ib, sw) * e, ca = dk ? "#6aa8ff" : D.BLUE, cb = dk ? "#f0a35c" : "#c2600f", i; D.card(ctx, 10, y0, W - 20, y1 - y0);
      function fant(x, r, al){ if (al < 0.02) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = dk ? "#8a97aa" : "#8a95a3"; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(x, ym, r, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
      couches(ctx, xa, ym, ra, sh > 0.25 ? A.n - 1 : A.n, f1 > 0 ? (sh > 0.25 ? (A.n - 1 > 1 && A.Z > 4 ? 8 : 2) : 0) : A.v, a, {rn:16, er:4.4, c:ok1 ? ca : null}); couches(ctx, xb, ym, rb, B.n, ok2 ? 8 : B.v, b, {rn:16, er:4.4, c:ok2 ? cb : null}); fant(xa, A.r * e, sh); fant(xb, B.r * e, sw);
      if (f1 > 0 && !ok2) for (i = 0; i < q; i++){ var mx = W / 2, my = Math.max(y0 + 26, ym - rm - 6) + i * 25, S0 = [xa + A.r * e * (0.7 + 0.2 * i), ym - A.r * e * (0.7 - 0.34 * i)], an = -Math.PI / 2 - Math.PI / B.v * (1 + 2 * i), S2 = [xb + ib * e * Math.cos(an), ym + ib * e * Math.sin(an)], pt = f2 > 0 ? [D.lerp(mx, S2[0], f2), D.lerp(my, S2[1], f2 * f2)] : [D.lerp(S0[0], mx, f1), D.lerp(S0[1], my, Math.sqrt(f1))]; D.raw(ctx, function(){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(pt[0], pt[1], 6, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.stroke(); }); D.T(ctx, "e⁻", pt[0] + 10, pt[1], {s:15, w:800, a:"left", c:D.INK, halo:hl}); }
      var sz = mob ? 16 : 19; D.T(ctx, ok1 ? SY[a] + chg(q) + " : " + ia + " pm" : SY[a] + " : " + A.r + " pm", D.clamp(xa, 90, W), yt, {s:sz, w:800, c:ok1 ? D.BLUE : D.INK}); D.T(ctx, ok2 ? SY[b] + chg(-q) + " : " + ib + " pm" : SY[b] + " : " + B.r + " pm", Math.min(xb, W - 90), yt, {s:sz, w:800, c:ok2 ? "#c2600f" : D.INK});
      /* protons et électrons, comptés en barres */
      var by = 424, bb = 602, cw = (W - 20) / 2; D.card(ctx, 10, by, W - 20, bb - by); D.raw(ctx, function(){ D.line(ctx, [[W / 2, by + 14], [W / 2, bb - 40]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.10)", 1.2); });
      [[a, ok1 ? a - q : a, sh, SY[a], SY[a] + chg(q), D.BLUE], [b, ok2 ? b + q : b, sw, SY[b], SY[b] + chg(-q), "#c2600f"]].forEach(function(v, h){ var x0 = 24 + h * cw, lw = cw - 34, mxn = Math.max(b + q, a), ch = v[1] !== v[0]; D.T(ctx, ch ? v[4] : v[3], x0, by + 21, {s:18, w:800, a:"left", c:ch ? v[5] : D.INK});
        [["protons", v[0], "#c8372d"], ["électrons", v[1], dk ? "#c9d6ea" : "#13233a"]].forEach(function(w, j){ var y = by + 48 + j * 41; D.T(ctx, w[0] + " : " + w[1], x0, y, {s:14, w:700, a:"left", c:D.INK}); D.raw(ctx, function(){ D.rr(ctx, x0, y + 11, lw, 9, 4.5); ctx.fillStyle = dk ? "rgba(255,255,255,.08)" : "#e6ebf2"; ctx.fill(); D.rr(ctx, x0, y + 11, lw * w[1] / mxn, 9, 4.5); ctx.fillStyle = w[2]; ctx.fill(); }); }); });
      D.T(ctx, X.pick(ctx, ["pointillé : l’atome de départ ; rayon covalent, puis rayon ionique", "atome : rayon covalent ; ion : rayon ionique"], 12.5, 600, W - 44), W / 2, bb - 19, {s:Math.max(X.mn, 12.5), w:600, c:D.MUT}); }
    prep("demo"); k.draw(render); st.run();
  }
});
})();
