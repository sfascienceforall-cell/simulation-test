/* Chimie BA1 · chapitre c09 : additions sur les alcènes — simulations SFA originales (refonte vague 7, 26/12/2026) */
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
(function(){
/* aides du lot « additions sur les alcènes » (26/12/2026) : nombres, bandeau, verrerie, loupe, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(window.LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 2] : m[4] != null ? [m[4].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[5].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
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
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    var cs = mob ? 12 : 13, cw = chip && chip.t ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0;
    while (s > (o.mn || 15) && X.segW(ctx, big, s) + cw > W - 48) s -= 0.5;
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
  X.bench = function(ctx, x0, x1, y){ D.raw(ctx, function(){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); }); };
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
  /* loupe : disque clair cerclé, dessin fn découpé dedans ; pointillés tangents vers le point observé « from », arrêtés au bord du récipient (stop = x de la paroi, ou [cx, cy, r] pour un ballon) */
  X.lens = function(ctx, x, y, r, fn, from, stop){ var dk = D.dk(ctx);
    if (from){ var dx = from[0] - x, dy = from[1] - y, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(Math.min(1, r / L));
      [-1, 1].forEach(function(s){ var px = x + r * Math.cos(a + s * b), py = y + r * Math.sin(a + s * b), u = 1; if (typeof stop === "function"){ for (u = 0; u < 1; u += 0.01) if (stop(D.lerp(px, from[0], u), D.lerp(py, from[1], u))) break; } else if (stop && stop.length){ for (u = 0; u < 1; u += 0.01) if (Math.hypot(D.lerp(px, from[0], u) - stop[0], D.lerp(py, from[1], u) - stop[1]) < stop[2]) break; } else if (stop != null) u = D.clamp((stop - px) / (from[0] - px), 0, 1);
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
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 12, {s:12, w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - 7, a.Y(t[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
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
function segFit(ctx, P, x, y, s, mw, a, halo){ while (s > 11 && X.segW(ctx, P, s) > mw) s -= 0.5; X.seg(ctx, P, x, y, s, a || "center", halo); return s; }
function txt(ctx, L, x, y, s, mw, o){ var t = X.pick(ctx, L, Math.max(12, s - 2.5), (o && o.w) || 800, mw); o = o || {}; while (s > 11 && D.tw(ctx, t, s, o.w || 800) > mw) s -= 0.5; o.s = s; o.w = o.w || 800; return D.T(ctx, t, x, y, o); }
/* arrondi « à la main » : la moitié s'éloigne de zéro, comme on arrondit sur papier (1,0825 → 1,083) */
function arr(v, d){ var q = Math.pow(10, d), r = Math.round(Math.abs(v) * q + 1e-6) / q; return v < 0 && r ? -r : r; }
/* ---- moteur moléculaire 3D (géométrie calculée ici, dessin en boules et bâtons sur le canevas 2D) ---- */
var M = (function(){
  var M = {}, PI = Math.PI, TET = 109.47;
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a){ return Math.sqrt(dot(a, a)); } function nrm(a){ var l = len(a) || 1; return mul(a, 1 / l); } function mix(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  M.add = add; M.sub = sub; M.mul = mul; M.dot = dot; M.cross = cross; M.len = len; M.nrm = nrm; M.mix = mix;
  /* couleur, rayon dessiné (Å), rayon de contact (Å), mobilité */
  var EL = M.EL = {C:["#5a6577", 0.38, 1.7, 0.35], H:["#eef1f5", 0.25, 1.2, 1], O:["#d63a2f", 0.38, 1.5, 0.3], Br:["#a9502c", 0.54, 1.85, 0.12], I:["#7b3fa8", 0.6, 1.98, 0.1], B:["#d99a4e", 0.42, 1.7, 0.35], Hg:["#8f9bab", 0.56, 1.6, 0.08], Os:["#4b8a8f", 0.56, 1.6, 0.08], Pd:["#b4bdc9", 1.3, 1.6, 0]};
  var LB = {"C-C":1.54, "C-H":1.09, "Br-C":1.94, "C-O":1.43, "H-O":0.96, "B-C":1.58, "B-H":1.19, "C-Hg":2.08, "Hg-O":2.05, "C-I":2.14, "Br-Br":2.28, "Br-H":1.41, "H-H":0.74, "O-Os":1.9, "I-I":2.67, "H-Pd":1.7};
  function blen(m, b){ var a = m.e[b[0]], c = m.e[b[1]], h0 = m.hy[b[0]] > 116, h1 = m.hy[b[1]] > 116, L = LB[a < c ? a + "-" + c : c + "-" + a] || 1.5;
    if (a === "C" && c === "C") L = b[2] >= 2 ? 1.34 : b[2] === 1.5 ? 1.39 : h0 && h1 ? 1.47 : h0 || h1 ? 1.50 : 1.54;
    if (b[2] === 2 && (a === "Os" || c === "Os")) L = 1.71;
    if (m.pont != null && (b[0] === m.pont || b[1] === m.pont)) L += 0.14; return L; }
  /* ajoute un atome ; renvoie son numéro */
  function at(m, e, p, par, hy, o){ m.e.push(e); m.hy.push(hy || TET); m.P.push(p); var i = m.e.length - 1; if (par != null) m.b.push([par, i, o || 1]); return i; }
  M.atom = at;
  /* groupe R au bout d'une direction d ; ref = direction d'où l'on compte la torsion (le premier enfant est à l'opposé) */
  var KID = {Me:["H", "H", "H"], Et:["Me", "H", "H"], iPr:["H", "Me", "Me"], tBu:["Me", "Me", "Me"]};
  function grow(m, par, d, ref, g){ if (g === "H") return at(m, "H", add(m.P[par], mul(d, 1.09)), par); var i = at(m, "C", add(m.P[par], mul(d, 1.52)), par), e1 = nrm(sub(ref, mul(d, dot(ref, d)))), e2 = cross(d, e1);
    KID[g].forEach(function(q, j){ var f = [PI, PI / 3, -PI / 3][j]; grow(m, i, add(mul(d, 1 / 3), mul(add(mul(e1, Math.cos(f)), mul(e2, Math.sin(f))), 0.9428)), mul(d, -1), q); }); return i; }
  /* distances imposées par la géométrie : longueurs de liaison, angles de valence (distances 1-3), C=C plane (distances 1-4) */
  function cons(m){ var N = m.e.map(function(){ return []; }), C = [], B = {}, L = {}; m.C0 = N;
    m.b.forEach(function(b){ N[b[0]].push(b[1]); N[b[1]].push(b[0]); var l = blen(m, b); B[b[0] + "," + b[1]] = B[b[1] + "," + b[0]] = 1; L[b[0] + "," + b[1]] = L[b[1] + "," + b[0]] = l; C.push([b[0], b[1], l]); });
    function ang(j, i, k){ if (m.ang){ var v = m.ang(j, i, k); if (v) return v; } return m.hy[j]; }
    function d13(j, i, k){ var a = L[j + "," + i], b = L[j + "," + k]; return Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ang(j, i, k) * PI / 180)); }
    N.forEach(function(Q, j){ for (var a = 0; a < Q.length; a++) for (var b = a + 1; b < Q.length; b++){ var i = Q[a], k = Q[b]; if (B[i + "," + k] || i === m.pont || k === m.pont || j === m.pont) continue; C.push([i, k, d13(j, i, k)]); } });
    m.b.forEach(function(b){ if (b[2] < 1.5) return; var i = b[0], j = b[1], ax = nrm(sub(m.P[j], m.P[i])), l0 = L[i + "," + j];
      N[i].forEach(function(p){ if (p === j) return; N[j].forEach(function(q){ if (q === i || p === q || B[p + "," + q]) return; var a = L[i + "," + p], c = L[j + "," + q], t1 = ang(i, p, j) * PI / 180, t2 = ang(j, q, i) * PI / 180, u = sub(m.P[p], m.P[i]), v = sub(m.P[q], m.P[j]); u = sub(u, mul(ax, dot(u, ax))); v = sub(v, mul(ax, dot(v, ax)));
        var s = dot(u, v) > 0 ? 1 : -1, X = -a * Math.cos(t1) - c * Math.cos(t2) + l0, Y = a * Math.sin(t1) - s * c * Math.sin(t2); C.push([p, q, Math.sqrt(X * X + Y * Y)]); }); }); });
    return C; }
  function proj(C, P, W, n){ for (var it = 0; it < n; it++) for (var k = 0; k < C.length; k++){ var c = C[k], a = P[c[0]], b = P[c[1]], x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, wa = W[c[0]], wb = W[c[1]], s = (d - c[2]) / d * (c[3] == null ? 1 : c[3]) / (wa + wb || 1);
      a[0] += x * s * wa; a[1] += y * s * wa; a[2] += z * s * wa; b[0] -= x * s * wb; b[1] -= y * s * wb; b[2] -= z * s * wb; } }
  function mob(m){ return m.e.map(function(e){ return EL[e][3]; }); }
  /* conformation décalée : chaque liaison C–C entre carbones sp³ (hors cycle) tourne du plus petit angle qui met les groupes à 60° ; m.anti = [X, Y] : ces deux atomes à 180° */
  function diedre(P, a, b, c, d){ var u = sub(P[b], P[a]), v = sub(P[c], P[b]), w = sub(P[d], P[c]), n1 = cross(u, v), n2 = cross(v, w); return Math.atan2(dot(cross(n1, n2), nrm(v)), dot(n1, n2)); }
  M.diedre = diedre;
  function decale(m){ var R = m.ring || []; m.b.forEach(function(b){ var i = b[0], j = b[1]; if (m.e[i] !== "C" || m.e[j] !== "C" || b[2] > 1 || m.hy[i] > 112 || m.hy[j] > 112 || (R.indexOf(i) >= 0 && R.indexOf(j) >= 0)) return; var A = M.nb(m, i).filter(function(q){ return q !== j; }), B = M.nb(m, j).filter(function(q){ return q !== i; }); if (A.length < 3 || B.length < 3) return;
      var S = M.side(m, i, j), T = M.side(m, j, i), g = S.length <= T.length, w; function lourd(L){ return m.n0 && L.some(function(q){ return q >= m.n0 && m.e[q] !== "H"; }); } if (i < 2 && j < 2 && lourd(S) !== lourd(T)) g = !lourd(S);   /* on tourne le côté qui ne porte pas le groupe ajouté */ if (m.anti && i < 2 && j < 2){ w = diedre(m.P, m.anti[0], i, j, m.anti[1]); if (M.nb(m, i).indexOf(m.anti[0]) < 0) w = diedre(m.P, m.anti[1], i, j, m.anti[0]); w = PI - w; } else { w = diedre(m.P, A[0], i, j, B[0]); var q = PI * 2 / 3, r = ((w % q) + q) % q; w = PI / 3 - r; }
      if (g) M.turn(m.P, S.filter(function(x){ return x !== j; }), i, j, w); else M.turn(m.P, T.filter(function(x){ return x !== i; }), i, j, -w); }); }
  /* met la molécule en forme : les atomes non liés s'écartent un peu (conformation décalée), puis les distances imposées sont rétablies */
  function relax(m, n){ if (m.ring && m.hy[0] < 112 && m.hy[1] < 112 && !m.chaise){ m.chaise = 1; [[1, 0.35], [0, -0.35], [m.ring[2], -0.2], [m.ring[5], 0.2]].forEach(function(z){ [z[0]].concat(M.nb(m, z[0]).filter(function(j){ return m.ring.indexOf(j) < 0; })).forEach(function(j){ m.P[j][1] += z[1] * m.hel; }); }); }   /* la chaise part du bon côté du demi-siège */
    var C = cons(m), P = m.P, W = mob(m), N = m.C0, Q = [], i, j; n = n == null ? 260 : n;
    for (i = 0; i < P.length; i++){ var D = {}, F = [i], d = 0; D[i] = 0; while (F.length){ d++; var G = []; F.forEach(function(x){ N[x].forEach(function(y){ if (D[y] == null){ D[y] = d; G.push(y); } }); }); F = G; } for (j in D) if (+j > i && D[j] >= 3) Q.push([i, +j, (EL[m.e[i]][2] + EL[m.e[j]][2]) * (D[j] === 3 ? 1.22 : 1.05)]); }
    for (var it = 0; it < n; it++){ var k = 0.12 * (1 - it / n) + 0.01; Q.forEach(function(q){ var a = P[q[0]], b = P[q[1]], v = sub(b, a), d = len(v) || 1e-6; if (d >= q[2]) return; var s = k * (q[2] - d) / d / (W[q[0]] + W[q[1]]); P[q[0]] = add(a, mul(v, -s * W[q[0]])); P[q[1]] = add(b, mul(v, s * W[q[1]])); }); proj(C, P, W, 3); }
    proj(C, P, W, 160); m.C = C; if (n) decale(m); return m; }
  M.relax = relax; M.proj = proj; M.mob = mob;
  M.nb = function(m, i){ var r = []; m.b.forEach(function(b){ if (b[0] === i) r.push(b[1]); else if (b[1] === i) r.push(b[0]); }); return r; };
  /* normale au plan des voisins d'un atome trigonal, orientée vers +y (s = 1) ou −y (s = −1) */
  M.norm = function(m, i, s){ var N = M.nb(m, i).filter(function(j){ return j !== m.pont; }).slice(0, 3).map(function(j){ return m.P[j]; }), n = N.length > 2 ? nrm(cross(sub(N[1], N[0]), sub(N[2], N[0]))) : [0, 1, 0]; return mul(n, (n[1] < 0 ? -1 : 1) * (s || 1)); };
  /* fait tourner une partie de la molécule (set) autour de l'axe p → q */
  M.turn = function(P, set, p, q, w){ var o = P[p], k = nrm(sub(P[q], o)), c = Math.cos(w), s = Math.sin(w); set.forEach(function(i){ var v = sub(P[i], o); P[i] = add(o, add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c)))); }); };
  /* atomes du côté de j quand on coupe la liaison i-j */
  M.side = function(m, i, j){ var S = {}, F = [j]; S[i] = 2; S[j] = 1; while (F.length){ var x = F.pop(); M.nb(m, x).forEach(function(y){ if (!S[y]){ S[y] = 1; F.push(y); } }); } return Object.keys(S).filter(function(q){ return S[q] === 1; }).map(Number); };
  /* ---- alcènes : Ca à gauche, Cb à droite (Cb est le plus substitué), plan de la double liaison = xz, faces = +y et −y ---- */
  var AL = M.AL = {
    et:{n:"éthène", a:["H", "H"], b:["H", "H"], num:["C1", "C2"]}, pr:{n:"propène", a:["H", "H"], b:["Me", "H"], num:["C1", "C2"]}, b1:{n:"but-1-ène", a:["H", "H"], b:["Et", "H"], num:["C1", "C2"]},
    ib:{n:"2-méthylpropène", a:["H", "H"], b:["Me", "Me"], num:["C1", "C2"]}, mb2:{n:"2-méthylbut-2-ène", a:["Me", "H"], b:["Me", "Me"], num:["C3", "C2"]}, mb1:{n:"3-méthylbut-1-ène", a:["H", "H"], b:["iPr", "H"], num:["C1", "C2"]},
    dmb:{n:"3,3-diméthylbut-1-ène", a:["H", "H"], b:["tBu", "H"], num:["C1", "C2"]}, cb2:{n:"cis-but-2-ène", a:["H", "Me"], b:["H", "Me"], num:["C2", "C3"]}, tb2:{n:"trans-but-2-ène", a:["H", "Me"], b:["Me", "H"], num:["C2", "C3"]},
    dm2:{n:"2,3-diméthylbut-2-ène", a:["Me", "Me"], b:["Me", "Me"], num:["C2", "C3"]}, ch:{n:"cyclohexène", ring:1, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, mch:{n:"1-méthylcyclohexène", ring:1, a:["H", ""], b:["Me", ""], num:["C2", "C1"]},
    d13:{n:"cyclohexa-1,3-diène", ring:1, di:3, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, d14:{n:"cyclohexa-1,4-diène", ring:1, di:4, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, bz:{n:"benzène", ring:1, di:6, a:["H", ""], b:["H", ""], num:["C1", "C2"]}
  };
  M.alk = function(id, hel, ang){ var s = AL[id], m = {e:[], hy:[], P:[], b:[], ch:{}, orb:{pi:1}, id:id}, i, X = [1, 0, 0]; at(m, "C", [-0.67, 0, 0], null, 120); at(m, "C", [0.67, 0, 0], 0, 120, s.di === 6 ? 1.5 : 2); if (ang) m.ang = ang;
    [[0, -1, s.a], [1, 1, s.b]].forEach(function(q){ [1, -1].forEach(function(z, j){ var g = q[2][j]; if (g) grow(m, q[0], [q[1] * 0.5, 0, z * 0.866], [-q[1], 0, 0], g); }); });
    if (s.ring){ var h = (hel || 1) * 0.34, sp = {3:[4, 5], 4:[3, 6].slice(0, 0), 6:[3, 4, 5, 6]}, R = [[1.5, 0, -1.3], [0.76, h, -2.55], [-0.76, -h, -2.55], [-1.5, 0, -1.3]], p = 1, ix = []; if (s.di) h = 0;
      R.forEach(function(r, j){ var pl = s.di === 6 || (s.di === 3 && j < 2) || (s.di === 4 && (j === 1 || j === 2)); if (s.di === 6) r = [[1.4, 0, -1.2], [0.7, 0, -2.4], [-0.7, 0, -2.4], [-1.4, 0, -1.2]][j]; if (s.di && s.di !== 6) r = [r[0], s.di === 3 && j > 1 ? (j === 2 ? 0.3 : 0.1) : 0, r[2]]; p = at(m, "C", r, p, pl ? 120 : 111, s.di === 6 ? 1.5 : (s.di === 3 && j === 1) || (s.di === 4 && j === 2) ? 2 : 1); ix.push(p); }); m.b.push([p, 0, s.di === 6 ? 1.5 : 1]); m.ring = [0, 1].concat(ix); m.hel = hel || 1; if (s.di !== 6) m.ang = function(j, i, k){ var R = this.ring, a = R.indexOf(i) >= 0 && R.indexOf(k) >= 0; return this.hy[j] > 119.5 && R.indexOf(j) >= 0 ? (a ? 123 : 118.5) : 0; };   /* C=C dans un cycle à six : angle interne ≈ 123° */
      ix.forEach(function(q){ var N = M.nb(m, q).filter(function(z){ return m.e[z] === "C"; }), out = nrm(sub(m.P[q], mul(add(m.P[N[0]], m.P[N[1]]), 0.5))); if (m.hy[q] > 116) at(m, "H", add(m.P[q], mul(out, 1.09)), q); else [1, -1].forEach(function(z){ at(m, "H", add(m.P[q], add(mul(out, 0.6), [0, z * 0.9, 0])), q); }); }); }
    m.n0 = m.e.length; relax(m, s.ring ? 200 : 260); m.ca = 0; m.cb = 1; if (id === "mb1" || id === "dmb"){ m.c3 = M.nb(m, 1).filter(function(q){ return q > 1 && m.e[q] === "C"; })[0]; } return m; };
  M.clone = function(m){ return {e:m.e.slice(), hy:m.hy.slice(), P:m.P.map(function(p){ return p.slice(); }), b:m.b.map(function(b){ return b.slice(); }), C:m.C, pont:m.pont, ch:Object.assign({}, m.ch), orb:Object.assign({}, m.orb), al:Object.assign({}, m.al || {}), lp:m.lp ? Object.assign({}, m.lp) : null, ring:m.ring}; };
  return M;
})();
/* ---- réactions : suites d'images clés {positions, liaisons, charges, orbitales}, interpolées à l'écran en gardant les longueurs de liaison ---- */
(function(){
  var PI = Math.PI, TET = 109.47, add = M.add, sub = M.sub, mul = M.mul, nrm = M.nrm, dot = M.dot, cross = M.cross;
  function snap(q, m, o){ var f = M.clone(m); if (o) for (var z in o) f[z] = o[z]; if (!f.C) f.C = []; q.F.push(f); return f; }
  function rmb(m, i, j){ m.b = m.b.filter(function(b){ return !((b[0] === i && b[1] === j) || (b[0] === j && b[1] === i)); }); }
  function ord(m, i, j, o){ m.b.forEach(function(b){ if ((b[0] === i && b[1] === j) || (b[0] === j && b[1] === i)) b[2] = o; }); }
  function up(m, i, d, L){ return add(m.P[i], mul(d, L)); }
  /* remet en parapluie les H d'un CH₃ lié à par */
  function umb(m, i, par){ var K = M.nb(m, i).filter(function(j){ return j !== par; }), d = nrm(sub(m.P[i], m.P[par])), r = Math.abs(d[0]) < 0.8 ? [1, 0, 0] : [0, 0, 1], e1 = nrm(sub(r, mul(d, dot(r, d)))), e2 = cross(d, e1); K.forEach(function(k, j){ var f = PI + j * 2 * PI / 3; m.P[k] = add(m.P[i], mul(add(mul(d, 1 / 3), mul(add(mul(e1, Math.cos(f)), mul(e2, Math.sin(f))), 0.9428)), 1.09)); }); }
  /* directions des H d'une molécule d'eau dont le doublet pointe vers d */
  function eau(m, O, H, d){ var r = Math.abs(d[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0], e = nrm(sub(r, mul(d, dot(r, d)))); m.P[H[0]] = add(m.P[O], mul(add(mul(d, -0.6), mul(e, 0.8)), 0.96)); m.P[H[1]] = add(m.P[O], mul(add(mul(d, -0.6), mul(e, -0.8)), 0.96)); }
  function mid(m){ return mul(add(m.P[m.ca], m.P[m.cb]), 0.5); }
  function start(id, hel, ang){ var m = M.alk(id, hel, ang), k = {ca:0, cb:1, c3:m.c3}; m.ca = 0; m.cb = 1; m.al = {}; return {m:m, q:{id:id, F:[], n0:m.n0, ca:0, cb:1, c3:m.c3}}; }
  function seal(q, m){ q.e = m.e.slice(); q.F.forEach(function(f){ f.ca = 0; f.cb = 1; }); return q; }
  /* transposition 1,2 : l'atome (ou le CH₃) g quitte c3 avec ses deux électrons et se fixe sur y */
  function migre(q, m, y){ var c3 = m.c3 != null ? m.c3 : q.c3, n = M.norm(m, y, 1), S = M.side(m, y, c3).filter(function(i){ return i !== c3; }), me = q.id === "dmb", K = M.nb(m, c3).filter(function(i){ return i !== y && (me ? m.e[i] === "C" : m.e[i] === "H"); }), best = null, w, g;
    for (w = 0; w < 72; w++) K.forEach(function(i){ var P = m.P.map(function(p){ return p.slice(); }); M.turn(P, S, y, c3, w * PI / 36); var s = dot(nrm(sub(P[i], P[c3])), n) - 0.004 * Math.min(w, 72 - w); if (!best || s > best[0]) best = [s, w * PI / 36, i]; });
    M.turn(m.P, S, y, c3, best[1]); g = best[2]; m.mig = g; snap(q, m, {k:"aligne", mig:g});
    rmb(m, c3, g); m.b.push([y, g, 1]); m.P[g] = up(m, y, n, me ? 1.54 : 1.09); m.hy[y] = TET; m.hy[c3] = 120; if (me) umb(m, g, y); m.ch = Object.assign({}, m.ch); delete m.ch[y]; m.ch[c3] = "+"; m.orb = {vide:c3}; M.relax(m, 200); snap(q, m, {k:"transpose", mig:g}); q.mig = g; return c3; }
  var R = M.R = {};
  /* HBr : H⁺ sur x, cation sur y, puis Br⁻ */
  R.hbr = function(id, x, o){ o = o || {}; var s = start(id, o.hel), m = s.m, q = s.q, y = 1 - x, c0 = mid(m), H = M.atom(m, "H", add(c0, [0, 4.5, 0])), B = M.atom(m, "Br", add(c0, [0, 5.91, 0]), H); q.x = x; q.y = y; q.H = H; q.Nu = B; m.ch[H] = "δ+"; m.ch[B] = "δ−"; M.relax(m, 0);
    m.P[H] = add(c0, [0, 4.5, 0]); m.P[B] = add(c0, [0, 5.91, 0]); snap(q, m, {k:"loin"}); m.P[H] = add(c0, [0, 1.95, 0]); m.P[B] = add(c0, [0, 3.36, 0]); snap(q, m, {k:"pres"});
    rmb(m, H, B); m.b.push([x, H, 1]); m.P[H] = up(m, x, [0, 1, 0], 1.09); m.hy[x] = TET; ord(m, 0, 1, 1); m.ch = {}; m.ch[y] = "+"; m.ch[B] = "−"; m.orb = {vide:y}; M.relax(m, 200); m.P[B] = add(mid(m), [0, 3.05, 0]); snap(q, m, {k:"cation"});
    var c = y; if (q.c3 != null && y === 1 && !o.sans){ m.c3 = q.c3; c = migre(q, m, y); } q.C = c;
    var n = M.norm(m, c, 1); m.P[B] = up(m, c, n, 2.75); snap(q, m, {k:"Nu"}); m.P[B] = up(m, c, n, 1.94); m.b.push([c, B, 1]); m.hy[c] = TET; m.ch = {}; m.orb = {}; M.relax(m, 260); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* H₃O⁺ puis H₂O : hydratation acide ; le catalyseur H₃O⁺ est rendu à la fin */
  R.h2o = function(id, x, o){ o = o || {}; var s = start(id, o.hel), m = s.m, q = s.q, y = 1 - x, c0 = mid(m), H = M.atom(m, "H", [0, 4.5, 0]), O = M.atom(m, "O", [0, 5.46, 0], H), h1 = M.atom(m, "H", [0, 6, 0], O), h2 = M.atom(m, "H", [0, 6, 0], O), O2 = M.atom(m, "O", [0, -6, 0]), h3 = M.atom(m, "H", [0, -6, 0], O2), h4 = M.atom(m, "H", [0, -6, 0], O2), W = [O2, h3, h4]; q.x = x; q.y = y; q.H = H; q.Nu = O; q.W = O2; M.relax(m, 0);
    function pose(y0){ m.P[H] = add(c0, [0, y0, 0]); m.P[O] = add(c0, [0, y0 + 0.98, 0]); eau(m, O, [h1, h2], [0, -1, 0]); } function seau(P){ m.P[O2] = P; eau(m, O2, [h3, h4], [0, 1, 0]); }
    seau(add(c0, [0, -5.5, 0])); W.forEach(function(i){ m.al[i] = 0; }); m.ch[O] = "+"; pose(4.4); snap(q, m, {k:"loin"}); pose(1.95); snap(q, m, {k:"pres"});
    rmb(m, H, O); m.b.push([x, H, 1]); m.P[H] = up(m, x, [0, 1, 0], 1.09); m.hy[x] = TET; ord(m, 0, 1, 1); m.ch = {}; m.ch[y] = "+"; m.orb = {vide:y}; M.relax(m, 200); m.P[O] = add(mid(m), [0, 3.2, 0]); eau(m, O, [h1, h2], [0, -1, 0]); seau(add(c0, [0, -5.5, 0])); snap(q, m, {k:"cation"});
    var c = y; if (q.c3 != null && y === 1 && !o.sans){ m.c3 = q.c3; c = migre(q, m, y); } q.C = c;
    var n = M.norm(m, c, 1); m.P[O] = up(m, c, n, 2.7); eau(m, O, [h1, h2], mul(n, -1)); snap(q, m, {k:"Nu"}); m.P[O] = up(m, c, n, 1.5); eau(m, O, [h1, h2], mul(n, -1)); m.b.push([c, O, 1]); m.hy[c] = TET; m.ch = {}; m.ch[O] = "+"; m.orb = {}; var k; for (k = 0; k < 1; k++) M.relax(m, 260);
    /* le H cédé pointe vers l'extérieur : on tourne le groupe OH₂ autour de C–O */
    var hp = h1, sx = m.P[c][0] >= 0 ? 1 : -1, bw = null; for (k = 0; k < 24; k++){ var PP = m.P.map(function(p){ return p.slice(); }); M.turn(PP, [h1, h2], c, O, k * PI / 12); var sc = PP[h1][0] * sx - 0.35 * PP[h1][2]; if (!bw || sc > bw[0]) bw = [sc, k * PI / 12]; } M.turn(m.P, [h1, h2], c, O, bw[1]); M.relax(m, 0); q.hp = hp; var d = nrm(sub(m.P[hp], m.P[O])); m.P[O2] = add(m.P[hp], mul(d, 4.2)); eau(m, O2, [h3, h4], mul(d, -1)); snap(q, m, {k:"oxonium"});
    m.P[O2] = add(m.P[hp], mul(d, 1.75)); eau(m, O2, [h3, h4], mul(d, -1)); W.forEach(function(i){ m.al[i] = 1; }); snap(q, m, {k:"base"});
    rmb(m, O, hp); m.b.push([O2, hp, 1]); var KP = m.P.map(function(p){ return p.slice(); }); m.ch = {}; m.ch[O2] = "+"; M.relax(m, 200); m.P[O2] = add(KP[O2], mul(d, 0.35)); m.P[hp] = add(m.P[O2], mul(d, -0.98)); eau(m, O2, [h3, h4], mul(d, -1)); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* Br₂ : ion bromonium sur la face du dessus, puis Br⁻ attaque y par-dessous */
  R.br2 = function(id, y, o){ o = o || {}; var x = 1 - y, s = start(id, o.hel != null ? o.hel : x === 0 ? -1 : 1, o.ang), m = s.m, q = s.q, c0 = mid(m), sg = y ? 1 : -1, A = M.atom(m, "Br", [0, 0, 0]), B = M.atom(m, "Br", [0, 0, 0], A); q.x = x; q.y = y; q.El = A; q.Nu = B; M.relax(m, 0);
    m.P[A] = add(c0, [0, 4.4, 0]); m.P[B] = add(c0, [0, 6.68, 0]); snap(q, m, {k:"loin"}); m.P[A] = add(c0, [0, 2.45, 0]); m.P[B] = add(c0, [0, 4.75, 0]); m.ch[A] = "δ+"; m.ch[B] = "δ−"; snap(q, m, {k:"pres"});
    rmb(m, A, B); m.b.push([0, A, 1], [1, A, 1]); m.pont = A; m.hy[0] = m.hy[1] = 117; ord(m, 0, 1, 1); m.P[A] = add(c0, [0, 1.92, 0]); m.ch = {}; m.ch[A] = "+"; m.ch[B] = "−"; m.orb = {}; M.relax(m, 160); var c1 = mid(m), z0 = s.m.ring ? 1.6 : 0; m.P[B] = add(c1, [sg * 1.6, 4.7, z0 * 0.5]); snap(q, m, {k:"pont"});
    m.P[B] = add(m.P[y], [sg * 3.0, 0.9, z0]); snap(q, m, {k:"tour"}); var n = M.norm(m, y, -1); m.P[B] = up(m, y, nrm(add(n, [0, -1.2, 0])), 2.85); snap(q, m, {k:"Nu"});
    rmb(m, y, A); m.pont = null; m.b.push([y, B, 1]); m.P[B] = up(m, y, n, 1.94); m.P[A] = up(m, x, [0, 1, 0], 1.94); m.hy[0] = m.hy[1] = TET; m.ch = {}; m.anti = [A, B]; M.relax(m, s.m.ring ? 300 : 260); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* OsO₄ (ou KMnO₄ froid) : les deux O arrivent ensemble sur la même face s = ±1 ; ester cyclique, puis hydrolyse */
  R.oso4 = function(id, f, o){ o = o || {}; f = f || 1; var s = start(id, o.hel != null ? o.hel : 1), m = s.m, q = s.q, c0 = mid(m), O1 = M.atom(m, "O", [0, 0, 0]), O2 = M.atom(m, "O", [0, 0, 0]), Z = M.atom(m, "Os", [0, 0, 0], O1, 109), O3 = M.atom(m, "O", [0, 0, 0], Z, 109, 2), O4 = M.atom(m, "O", [0, 0, 0], Z, 109, 2), H1 = M.atom(m, "H", [0, 0, 0], O1), H2 = M.atom(m, "H", [0, 0, 0], O2); m.b.push([O2, Z, 1]); q.x = 0; q.y = 1; q.El = O1; q.Nu = O2; q.Os = Z; M.relax(m, 0); var P0 = m.P.map(function(p){ return p.slice(); });
    function hyd(){ m.P[H1] = add(m.P[O1], [-0.75, f * 0.6, 0]); m.P[H2] = add(m.P[O2], [0.75, f * 0.6, 0]); } function pose(h){ m.P[O1] = add(c0, [-1.3, f * h, 0]); m.P[O2] = add(c0, [1.3, f * h, 0]); m.P[Z] = add(c0, [0, f * (h + 1.15), 0]); m.P[O3] = add(c0, [0, f * (h + 2.2), 1.36]); m.P[O4] = add(c0, [0, f * (h + 2.2), -1.36]); hyd(); }
    m.al[H1] = m.al[H2] = 0; m.b = m.b.filter(function(b){ return b[1] !== H1 && b[1] !== H2; }); pose(4.2); snap(q, m, {k:"loin"}); pose(2.3); snap(q, m, {k:"pres"});
    m.b.push([0, O1, 1], [1, O2, 1]); ord(m, 0, 1, 1); ord(m, Z, O3, 2); m.hy[0] = m.hy[1] = TET; m.P[O1] = up(m, 0, [-0.2, f, 0], 1.43); m.P[O2] = up(m, 1, [0.2, f, 0], 1.43); m.P[Z] = add(c0, [0, f * 2.6, 0]); m.P[O3] = add(c0, [0, f * 3.5, 1.3]); m.P[O4] = add(c0, [0, f * 3.5, -1.3]); m.orb = {}; m.b.push([O1, H1, 1], [O2, H2, 1]); m.b = m.b.filter(function(b){ return b[1] !== H1 && b[1] !== H2; }); M.relax(m, m.ring ? 160 : 0); hyd(); snap(q, m, {k:"ester"});
    rmb(m, Z, O1); rmb(m, Z, O2); m.b.push([O1, H1, 1], [O2, H2, 1]); m.al[H1] = m.al[H2] = 1; [Z, O3, O4].forEach(function(i){ m.al[i] = 0; }); var c2 = mid(m); if (m.ring){ for (var i = 0; i < q.n0; i++) m.P[i] = P0[i].slice(); m.P[O1] = up(m, 0, [0, f, 0], 1.43); m.P[O2] = up(m, 1, [0, f, 0], 1.43); m.chaise = 0; } hyd(); M.relax(m, m.ring ? 260 : 0); if (!m.ring) M.turn(m.P, M.side(m, 0, 1).filter(function(j){ return j !== 1; }), 0, 1, -M.diedre(m.P, O1, 0, 1, O2)); m.P[Z] = add(c2, [0, f * 5, 0]); m.P[O3] = add(c2, [0, f * 5.9, 1.3]); m.P[O4] = add(c2, [0, f * 5.9, -1.3]); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* H₂ sur un métal : les deux H arrivent par la face posée sur le métal (dessous) ; ys = niveau des H adsorbés */
  R.h2 = function(id, x, o){ o = o || {}; var s = start(id, o.hel, o.ang), m = s.m, q = s.q, y = 1 - x, X = m.P.length, nH = o.n || 1, L = [], i, D = o.db || [[0, 1]]; q.x = x; q.y = y; m.al = {};
    for (i = 0; i < nH; i++){ var a = M.atom(m, "H", [0, 0, 0]), b = M.atom(m, "H", [0, 0, 0], a); L.push([a, b]); } q.Hs = L; q.H = L[0][0]; q.H2 = L[0][1]; M.relax(m, 0); q.ys = -1.25; q.sur = 1;
    var base = m.P.map(function(p){ return p.slice(); }), Z = [[-3.3, 0.5], [3.4, 0.3], [-3.1, -2.4]]; function lift(h){ for (i = 0; i < X; i++) m.P[i] = add(base[i], [0, h, 0]); }
    function gaz(h){ L.forEach(function(p, j){ m.P[p[0]] = [Z[j][0] - 0.37, q.ys + h, Z[j][1]]; m.P[p[1]] = [Z[j][0] + 0.37, q.ys + h, Z[j][1]]; }); }
    function pose(j, p){ var d = D[j]; m.P[p[0]] = [base[d[0]][0] * 1.5, q.ys, base[d[0]][2] * (j ? 1.2 : 1)]; m.P[p[1]] = [base[d[1]][0] * 1.5, q.ys, base[d[1]][2] * (j ? 1.2 : 1)]; }
    lift(3.4); gaz(3.2); snap(q, m, {k:"loin"}); gaz(0.15); lift(2.6); snap(q, m, {k:"H2pose"}); L.forEach(function(p){ rmb(m, p[0], p[1]); }); L.forEach(function(p, j){ m.P[p[0]] = [Z[j][0] - 0.95, q.ys, Z[j][1]]; m.P[p[1]] = [Z[j][0] + 0.95, q.ys, Z[j][1]]; }); lift(2.2); snap(q, m, {k:"coupe"}); L.forEach(function(p, j){ pose(j, p); }); lift(0.55); snap(q, m, {k:"pose"});
    L.forEach(function(p, j){ [0, 1].forEach(function(h){ var c = D[j][h]; m.b.push([c, p[h], 1]); m.hy[c] = TET; var n = M.norm(m, c, -1); m.P[p[h]] = up(m, c, n, 1.09); if (!h){ if (j === 0) { m.orb = {}; } ord(m, D[j][0], D[j][1], 1); if (o.ar && !j){ m.b.forEach(function(b){ if (b[2] === 1.5) b[2] = 1; }); ord(m, D[1][0], D[1][1], 2); ord(m, D[2][0], D[2][1], 2); } } if (!o.vite || h) { M.relax(m, 60); snap(q, m, {k:h ? "deux" : "un"}); } }); });
    var c0 = mid(m)[1]; M.relax(m, 260); for (i = 0; i < m.P.length; i++) m.P[i] = add(m.P[i], [0, (m.ring ? 2.0 : 2.5) - c0, 0]); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* HBr + peroxydes : Br· sur x, radical sur y, puis H pris à HBr */
  R.rad = function(id, x, o){ var s = start(id), m = s.m, q = s.q, y = 1 - x, c0 = mid(m), A = M.atom(m, "Br", [0, 0, 0]), H = M.atom(m, "H", [0, 0, 0]), B = M.atom(m, "Br", [0, 0, 0], H); q.x = x; q.y = y; q.El = A; q.H = H; q.Nu = A; M.relax(m, 0); m.al[H] = m.al[B] = 0; function hb(h){ m.P[H] = add(m.P[y], [0, -h, 0]); m.P[B] = add(m.P[H], [0, -1.41, 0]); }
    m.ch[A] = "•"; m.P[A] = add(m.P[x], [0, 4.6, 0]); hb(4.5); snap(q, m, {k:"loin"}); m.P[A] = up(m, x, [0, 1, 0], 2.8); snap(q, m, {k:"pres"}); m.b.push([x, A, 1]); m.P[A] = up(m, x, [0, 1, 0], 1.94); m.hy[x] = TET; ord(m, 0, 1, 1); m.ch = {}; m.orb = {un:y}; M.relax(m, 220); hb(4.5); snap(q, m, {k:"radical"});
    var n = M.norm(m, y, -1); m.al[H] = m.al[B] = 1; m.P[H] = up(m, y, n, 2.1); m.P[B] = up(m, y, n, 3.51); snap(q, m, {k:"Nu"}); rmb(m, H, B); m.b.push([y, H, 1]); m.P[H] = up(m, y, n, 1.09); m.hy[y] = TET; m.orb = {}; m.ch = {}; m.ch[B] = "•"; var pb = m.P[B].slice(); M.relax(m, 260); m.P[B] = add(pb, [0, -0.9, 0]); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* BH₃ puis H₂O₂/HO⁻ : B et H du même côté, puis B remplacé par OH au même endroit */
  R.bh3 = function(id, x, o){ var s = start(id, x === 0 ? 1 : 1), m = s.m, q = s.q, y = 1 - x, c0 = mid(m), B = M.atom(m, "B", [0, 0, 0], null, 120), H = M.atom(m, "H", [0, 0, 0], B), a = M.atom(m, "H", [0, 0, 0], B), b = M.atom(m, "H", [0, 0, 0], B), O = M.atom(m, "O", [0, 0, 0]), h = M.atom(m, "H", [0, 0, 0], O), sx = x ? 1 : -1; q.x = x; q.y = y; q.El = B; q.H = H; q.Nu = O; M.relax(m, 0); m.al[O] = m.al[h] = 0;
    function pose(y0){ m.P[B] = [m.P[x][0], y0, 0]; m.P[H] = [m.P[x][0] - sx * 1.19, y0, 0]; m.P[a] = [m.P[x][0] + sx * 0.55, y0 + 0.35, 1.0]; m.P[b] = [m.P[x][0] + sx * 0.55, y0 + 0.35, -1.0]; m.P[O] = [m.P[x][0], y0 + 4, 0]; m.P[h] = [m.P[x][0], y0 + 5, 0]; }
    pose(4.4); snap(q, m, {k:"loin"}); pose(2.25); m.ch[B] = "δ−"; m.ch[y] = "δ+"; snap(q, m, {k:"pres"}); rmb(m, B, H); m.b.push([x, B, 1], [y, H, 1]); ord(m, 0, 1, 1); m.hy[0] = m.hy[1] = TET; m.P[B] = up(m, x, [0, 1, 0], 1.58); m.P[H] = up(m, y, [0, 1, 0], 1.09); m.ch = {}; m.orb = {}; M.relax(m, m.ring ? 260 : 40);
    var bz = null, kz, PZ; for (kz = 0; kz < 24; kz++){ PZ = m.P.map(function(p){ return p.slice(); }); M.turn(PZ, [a, b], x, B, kz * PI / 12); var mz = Math.max(PZ[a][2], PZ[b][2]); if (!bz || mz < bz[0]) bz = [mz, kz * PI / 12]; } M.turn(m.P, [a, b], x, B, bz[1]);   /* BH₂ libre de tourner : aucun H devant B */
    m.P[O] = add(m.P[B], [sx * 2.6, 2.2, 0]); m.P[h] = add(m.P[O], [0.3, 0.9, 0]); snap(q, m, {k:"borane"});
    m.P[O] = add(m.P[B], [sx * 1.6, 1.3, 0]); m.P[h] = add(m.P[O], [0.3, 0.9, 0]); m.al[O] = m.al[h] = 1; m.ch[O] = "−"; snap(q, m, {k:"Nu"}); m.ch = {}; rmb(m, x, B); m.b.push([x, O, 1]); m.al[B] = m.al[a] = m.al[b] = 0; var d = nrm(sub(m.P[B], m.P[x])), pb = [B, a, b].map(function(i){ return add(m.P[i], [-sx * 1.4, 2.6, 0]); }); m.P[O] = up(m, x, d, 1.43); m.P[h] = add(m.P[O], add(mul(d, 0.4), [sx * 0.8, 0, 0])); M.relax(m, 260); [B, a, b].forEach(function(i, j){ m.P[i] = pb[j]; }); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* Hg(OAc)₂/H₂O puis NaBH₄ : ion mercurinium ponté (pas de cation libre), H₂O par-dessous, Hg remplacé par H */
  R.hg = function(id, y, o){ var x = 1 - y, s = start(id, x === 0 ? -1 : 1), m = s.m, q = s.q, c0 = mid(m), sg = y ? 1 : -1, A = M.atom(m, "Hg", [0, 0, 0]), O = M.atom(m, "O", [0, 0, 0]), h1 = M.atom(m, "H", [0, 0, 0], O), h2 = M.atom(m, "H", [0, 0, 0], O), H = M.atom(m, "H", [0, 0, 0]); q.x = x; q.y = y; q.El = A; q.Nu = O; q.H = H; M.relax(m, 0); m.al[O] = m.al[h1] = m.al[h2] = m.al[H] = 0; function w(P, d){ m.P[O] = P; eau(m, O, [h1, h2], d); }
    m.ch[A] = "+"; m.P[A] = add(c0, [0, 4.4, 0]); m.P[H] = add(c0, [0, 6, 0]); w(add(c0, [sg * 1.2, -5, 0]), [0, 1, 0]); snap(q, m, {k:"loin"}); m.P[A] = add(c0, [0, 2.7, 0]); snap(q, m, {k:"pres"}); m.b.push([0, A, 1], [1, A, 1]); m.pont = A; m.hy[0] = m.hy[1] = 117; ord(m, 0, 1, 1); m.P[A] = add(c0, [0, 2.0, 0]); m.orb = {}; M.relax(m, 160); m.P[H] = add(c0, [0, 6, 0]); snap(q, m, {k:"pont"});
    var n = M.norm(m, y, -1); m.al[O] = m.al[h1] = m.al[h2] = 1; w(up(m, y, n, 2.9), mul(n, -1)); snap(q, m, {k:"Nu"}); rmb(m, y, A); m.pont = null; m.b.push([y, O, 1]); w(up(m, y, n, 1.43), mul(n, -1)); m.P[A] = up(m, x, [0, 1, 0], 2.08); m.hy[0] = m.hy[1] = TET; m.ch = {}; m.ch[O] = "+"; m.anti = [A, O]; M.relax(m, 260); snap(q, m, {k:"oxonium"});
    var pl = m.P[h2].slice(), dd = nrm(sub(pl, m.P[O])); rmb(m, O, h2); m.ch = {}; M.relax(m, 80); m.P[h2] = add(pl, mul(dd, 1.6)); m.al[h2] = 0; m.P[H] = add(m.P[A], [0, 2.4, 0]); snap(q, m, {k:"alcool"}); var dA = nrm(sub(m.P[A], m.P[x])), pA = add(m.P[A], [-sg * 0.4, 2.4, 0]); rmb(m, x, A); m.b.push([x, H, 1]); m.anti = [H, O]; m.al[H] = 1; m.al[A] = 0; m.P[H] = up(m, x, dA, 1.09); M.relax(m, 200); m.P[A] = pA; m.P[h2] = add(pl, mul(dd, 2)); snap(q, m, {k:"produit"}); return seal(q, m); };
  /* ---- image à l'instant f (0 à n − 1) ---- */
  function key(b){ return b[0] < b[1] ? b[0] + "," + b[1] : b[1] + "," + b[0]; }
  function pair(q, i){ q.J = q.J || []; if (q.J[i]) return q.J[i]; var A = q.F[i], B = q.F[i + 1], C = {}, L = [], D = {}, bl = []; A.C.forEach(function(c){ C[key(c)] = [c[2], null]; }); B.C.forEach(function(c){ var k = key(c); if (C[k]) C[k][1] = c[2]; else C[k] = [null, c[2]]; }); for (var k in C){ var z = k.split(","); L.push([+z[0], +z[1], C[k][0], C[k][1]]); }
    A.b.forEach(function(b){ D[key(b)] = [b[2], 0]; }); B.b.forEach(function(b){ var k = key(b); if (D[k]) D[k][1] = b[2]; else D[k] = [0, b[2]]; }); for (k in D){ z = k.split(","); bl.push([+z[0], +z[1], D[k][0], D[k][1]]); } return (q.J[i] = {L:L, b:bl}); }
  M.at = function(q, f){ var n = q.F.length, i = Math.max(0, Math.min(n - 2, Math.floor(f))), u = Math.max(0, Math.min(1, f - i)), A = q.F[i], B = q.F[i + 1], J = pair(q, i), P = A.P.map(function(p, k){ return M.mix(p, B.P[k], u); });
    if (u > 0.001 && u < 0.999){ var C = []; J.L.forEach(function(c){ if (c[2] != null && c[3] != null) C.push([c[0], c[1], c[2] + (c[3] - c[2]) * u, 1]); }); M.proj(C, P, M.mob({e:q.e}), 8); }
    return {q:q, P:P, A:A, B:B, u:u, i:i, b:J.b, e:q.e, ca:0, cb:1}; };
  /* transforme toute la suite : S = ±1 par axe (miroir ou rotation d'un demi-tour) */
  M.sym = function(q, S){ var r = Object.assign({}, q); r.J = null; r.F = q.F.map(function(f){ var g = M.clone(f); for (var z in f) if (!(z in g)) g[z] = f[z]; g.P = f.P.map(function(p){ return [p[0] * S[0], p[1] * S[1], p[2] * S[2]]; }); return g; }); return r; };
  /* configuration d'un centre : rang des quatre voisins du plus au moins prioritaire */
  M.rs = function(P, c, W){ var a = sub(P[W[0]], P[W[3]]), b = sub(P[W[1]], P[W[3]]), d = sub(P[W[2]], P[W[3]]); return dot(a, cross(b, d)) > 0 ? "S" : "R"; };
})();
/* ---- dessin des molécules : boules, bâtons en volume, lobes des orbitales, flèches courbes, métal ---- */
(function(){
  var PI = Math.PI, EL = M.EL, add = M.add, sub = M.sub, mul = M.mul, nrm = M.nrm, cross = M.cross;
  var NC = {C:"#8794a9", Pd:"#76839a"}, PLUS = M.PLUS = "#1a5fa8", MOINS = M.MOINS = "#c8372d", PI_C = "#7c5ce0";
  function el(dk, e){ return dk && NC[e] || EL[e][0]; }
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  M.rot = rot;
  /* vue : {a, b, sc (px/Å), cx, cy, o (point visé), r (rotation propre facultative)} */
  M.pr = function(V, p){ var q = V.o ? sub(p, V.o) : p, r = rot(q, V.a, V.b), s = 1 / (1 - r[2] * 0.022); return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s}; };
  function mixc(h, g, u){ var a = D.hex(h), b = D.hex(g); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * u); }).join(",") + ")"; }
  function ball(ctx, x, y, r, col){ if (r < 0.4) return; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.62)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); }
  M.ball = ball;
  function stick(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, k = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * k, y0 + ny * k, x0 - nx * k, y0 - ny * k); g.addColorStop(0, D.shade(col, -0.12)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.45)); ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = "butt"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); if (dash) ctx.setLineDash([]); }
  /* contour d'un ellipsoïde de centre c et demi-axes A (vecteurs) */
  function ell(V, c, A){ var P = M.pr(V, c), a = 0, b = 0, d = 0; A.forEach(function(v){ var r = rot(v, V.a, V.b); a += r[0] * r[0]; b += r[0] * r[1]; d += r[1] * r[1]; }); var t = (a + d) / 2, q = Math.sqrt((a - d) * (a - d) / 4 + b * b), an = 0.5 * Math.atan2(2 * b, a - d), k = V.sc * P.s; return {x:P.x, y:P.y, z:P.z, rx:Math.sqrt(t + q) * k, ry:Math.sqrt(Math.max(0.0004, t - q)) * k, an:-an}; }
  function lobe(ctx, e, col, al, mode){ ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.scale(1, e.ry / e.rx);
    if (mode === "vide"){ ctx.fillStyle = D.rgba(col, 0.10 * al); ctx.beginPath(); ctx.arc(0, 0, e.rx, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.strokeStyle = D.rgba(col, 0.95 * al); ctx.lineWidth = 1.7; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.ellipse(0, 0, e.rx, e.ry, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); return; }
    ctx.fillStyle = D.rad(ctx, -e.rx * 0.25, -e.rx * 0.3, 0, e.rx * 1.25, [[0, D.rgba(D.dk(ctx) ? "#b7a4ff" : "#a78cf5", 0.62 * al)], [0.7, D.rgba(col, 0.40 * al)], [1, D.rgba(col, 0.30 * al)]]); ctx.beginPath(); ctx.arc(0, 0, e.rx, 0, 6.2832); ctx.fill(); ctx.restore(); }
  /* normale locale au plan d'un carbone trigonal, dans l'image interpolée */
  function nor(S, i){ var N = [], F = S.u < 0.5 ? S.A : S.B; F.b.forEach(function(b){ if (b[0] === i) N.push(b[1]); else if (b[1] === i) N.push(b[0]); }); if (N.length < 3) return [0, 1, 0]; var n = nrm(cross(sub(S.P[N[1]], S.P[N[0]]), sub(S.P[N[2]], S.P[N[0]]))); return n[1] < 0 ? mul(n, -1) : n; }
  M.nor = nor;
  /* dessine l'état S ; o = {al, num:[…] (noms des carbones), hi:{i:couleur}, ex:[{z, f}], clip:[x0,y0,x1,y1] (les entités libres s'effacent près du bord), txt (faux : pas de lettres)} ; renvoie les atomes projetés */
  M.draw = function(ctx, V, S, o){ o = o || {}; var dk = D.dk(ctx), bg = dk ? "#16243a" : "#ffffff", G = o.al == null ? 1 : o.al, A = S.A, B = S.B, u = S.u, L = [], g0 = ctx.globalAlpha, N = S.P.length, i;
    var core = {}; (function(){ var st = [S.ca], ad = {}; S.b.forEach(function(b){ if ((b[2] && u < 0.5) || (b[3] && u >= 0.5) || (b[2] && b[3])){ (ad[b[0]] = ad[b[0]] || []).push(b[1]); (ad[b[1]] = ad[b[1]] || []).push(b[0]); } }); core[S.ca] = 1; while (st.length){ var x = st.pop(); (ad[x] || []).forEach(function(y){ if (!core[y]){ core[y] = 1; st.push(y); } }); } })();
    var pr = S.P.map(function(p, k){ var q = M.pr(V, p), a0 = A.al && A.al[k] != null ? A.al[k] : 1, a1 = B.al && B.al[k] != null ? B.al[k] : 1, al = a0 + (a1 - a0) * u; q.r = EL[S.e[k]][1] * V.sc * q.s; if (o.clip && !core[k]){ var d = Math.min(q.x - o.clip[0], o.clip[2] - q.x, q.y - o.clip[1], o.clip[3] - q.y) - q.r; al *= D.clamp(d / 6, 0, 1); } q.al = al * G; q.i = k; return q; });
    if (o.clip) for (i = 0; i < 3; i++) S.b.forEach(function(b){ if (b[2] && b[3] && !core[b[0]]){ var a = Math.min(pr[b[0]].al, pr[b[1]].al); pr[b[0]].al = pr[b[1]].al = a; } });
    var zs = pr.map(function(q){ return q.z; }), z1 = Math.max.apply(null, zs), z0 = Math.min.apply(null, zs), zr = Math.max(3, z1 - z0);
    function fog(z){ return (dk ? 0.35 : 0.32) * D.clamp((z1 - z) / zr, 0, 1); }
    S.b.forEach(function(b){ var p = S.P[b[0]], q = S.P[b[1]], a = Math.min(pr[b[0]].al, pr[b[1]].al), o0 = b[2], o1 = b[3], ex = !o0 ? D.clamp((u - 0.25) / 0.65, 0, 1) : !o1 ? D.clamp(1 - u / 0.7, 0, 1) : 1, cass = !o0 || !o1, dir = nrm(sub(q, p)), r0 = EL[S.e[b[0]]][1] * 0.8, r1 = EL[S.e[b[1]]][1] * 0.8, l = M.len(sub(q, p)); if (a * ex < 0.02 || l < r0 + r1 || (cass && l > 3.6)) return;
      var s = add(p, mul(dir, r0)), e = sub(q, mul(dir, r1)), or0 = o0 + ((o1 || o0) - o0) * u, or = !o0 ? o1 : !o1 ? o0 : or0, cc = S.e[b[0]] === "C" && S.e[b[1]] === "C", db = or > 1.02 ? Math.min(1, (or - 1) * (or0 === 1.5 ? 1.2 : 1)) : 0, of = [0, 0, 0]; if (db){ var nn = cc && S.nPi ? S.nPi : nor(S, S.e[b[0]] === "C" ? b[0] : b[1]); of = mul(nrm(cross(dir, nn)), 0.125); }
      var col = dk ? "#9aa7bb" : "#9aa4b2"; (db ? [[1, 1], [-1, db]] : [[0, 1]]).forEach(function(k){ var a0 = M.pr(V, add(s, mul(of, k[0] * (db || 1)))), b0 = M.pr(V, add(e, mul(of, k[0] * (db || 1)))), z = (a0.z + b0.z) / 2; L.push({z:z - 0.02, f:function(){ ctx.globalAlpha = g0 * a * ex * k[1]; stick(ctx, a0.x, a0.y, b0.x, b0.y, V.sc * (db ? 0.12 : 0.165) * (a0.s + b0.s) / 2, mixc(col, bg, fog(z)), cass && ex < 0.97 ? [Math.max(2.5, V.sc * 0.13), Math.max(2, V.sc * 0.09)] : null); }}); }); });
    pr.forEach(function(q, k){ if (q.al < 0.02) return; var e = S.e[k], hi = o.hi && o.hi[k]; L.push({z:q.z, f:function(){ ctx.globalAlpha = g0 * q.al; if (hi){ ctx.fillStyle = D.rgba(hi, 0.35); ctx.beginPath(); ctx.arc(q.x, q.y, q.r + Math.max(4, V.sc * 0.13), 0, 6.2832); ctx.fill(); ctx.strokeStyle = hi; ctx.lineWidth = 2; ctx.stroke(); } ball(ctx, q.x, q.y, q.r, mixc(el(dk, e), bg, fog(q.z)));
      if (o.txt !== false && (e === "Br" || e === "O" || e === "Hg" || e === "Os" || e === "B" || (o.lab && o.lab[k]))){ var t = o.lab && o.lab[k] || e, s0 = Math.min(15, q.r * (t.length > 1 ? 0.95 : 1.15)); if (s0 >= 8.5) D.T(ctx, t, q.x, q.y + 0.5, {s:s0, w:800, c:e === "H" || e === "Hg" ? "#13233a" : "#ffffff"}); } }}); });
    /* orbitales : nuage π, orbitale p vide du cation, orbitale à un électron du radical */
    var piA = (A.orb.pi || 0) * (1 - u) + (B.orb.pi || 0) * u; if (o.orb !== false){
      if (piA > 0.02){ var c = mul(add(S.P[S.ca], S.P[S.cb]), 0.5), n = nrm(add(nor(S, S.ca), nor(S, S.cb))), ax = sub(S.P[S.cb], S.P[S.ca]), xx = nrm(ax), yy = cross(n, xx); [1, -1].forEach(function(s){ var E = ell(V, add(c, mul(n, 0.78 * s)), [mul(xx, 1.12), mul(n, 0.42), mul(yy, 0.55)]); L.push({z:E.z + 0.05, f:function(){ ctx.globalAlpha = g0 * G * piA; lobe(ctx, E, PI_C, 1); }}); }); }
      [["vide", PLUS], ["un", "#b87400"]].forEach(function(z){ [[A, 1 - u], [B, u]].forEach(function(F, h){ var j = F[0].orb[z[0]]; if (j == null || F[1] < 0.02 || (h && A.orb[z[0]] === j)) return; var w = !h && B.orb[z[0]] === j ? 1 : D.clamp(F[1] * 1.6 - 0.6, 0, 1), n = nor(S, j), t1 = nrm(cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1])), t2 = cross(n, t1); if (w < 0.02) return;
        [1, -1].forEach(function(s){ var E = ell(V, add(S.P[j], mul(n, 0.98 * s)), [mul(n, 0.68), mul(t1, 0.42), mul(t2, 0.42)]); L.push({z:E.z + 0.02 * s, f:function(){ ctx.globalAlpha = g0 * G * w; lobe(ctx, E, z[1], 1, "vide"); if (z[0] === "un" && s > 0){ ctx.fillStyle = z[1]; ctx.beginPath(); ctx.arc(E.x, E.y, 3.6, 0, 6.2832); ctx.fill(); } }}); }); }); }); }
    (o.ex || []).forEach(function(x){ L.push(x); });
    L.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ L.forEach(function(q){ q.f(); }); ctx.globalAlpha = g0; });
    /* charges : + en bleu, − en rouge ; δ en pastille claire */
    [[A, 1 - u], [B, u]].forEach(function(F, h){ for (var k in F[0].ch){ var t = F[0].ch[k], same = (h ? A : B).ch[k] === t; if (h && same) continue; var w = same ? 1 : D.clamp(F[1] * 2 - 1, 0, 1), q = pr[k]; if (w * q.al < 0.05) continue; ctx.save(); ctx.globalAlpha = g0 * w * q.al; badge(ctx, q, t, o.bs || 9, S.e[k]); ctx.restore(); } });
    if (o.num){ var na = o.numA == null ? 1 : o.numA; if (na > 0.02) [S.ca, S.cb].forEach(function(j, h){ var q = pr[j]; if (pr.some(function(w, n){ return n !== j && w.al > 0.3 && w.z > q.z && Math.hypot(w.x - q.x, w.y - q.y) < w.r + 2; })) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = g0 * na * G; D.T(ctx, o.num[h].replace("C", ""), q.x, q.y + 0.5, {s:Math.max(11, Math.min(15, q.r * 1.05)), w:800, c:"#ffffff"}); ctx.restore(); }); }); }
    pr.core = core; return pr; };
  function badge(ctx, q, t, r, e){ D.raw(ctx, function(){ var x = q.x + q.r * 0.78 + r * 0.45, y = q.y - q.r * 0.78 - r * 0.35;
    if (t.length > 1){ var c = t === "δ+" ? PLUS : MOINS; D.tag(ctx, t, x + 5, y, {s:13, w:800, c:c, bg:"rgba(255,255,255,.95)", stroke:c}); return; }
    ctx.fillStyle = t === "+" ? PLUS : t === "−" ? MOINS : "#b87400"; ctx.beginPath(); ctx.arc(x, y, t === "•" ? 4 : r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1.5; ctx.stroke(); if (t === "•") return;
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.48, y); ctx.lineTo(x + r * 0.48, y); if (t === "+"){ ctx.moveTo(x, y - r * 0.48); ctx.lineTo(x, y + r * 0.48); } ctx.stroke(); }); }
  M.badge = badge;
  /* doublet : deux points rouges à côté d'un atome, vers un point visé ; renvoie leur milieu */
  M.dbl = function(ctx, q, to, al){ var a = Math.atan2(to.y - q.y, to.x - q.x), x = q.x + Math.cos(a) * (q.r + 5), y = q.y + Math.sin(a) * (q.r + 5); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.dk(ctx) ? "#ff8b80" : MOINS; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.arc(x - Math.sin(a) * 3.6 * s, y + Math.cos(a) * 3.6 * s, 2.3, 0, 6.2832); ctx.fill(); }); ctx.restore(); }); return {x:x + Math.cos(a) * 4, y:y + Math.sin(a) * 4}; };
  /* flèche courbe des électrons : part de p0 (doublet ou liaison), arrive sur p1 ; k = courbure, u = tracé, r1 = retrait à l'arrivée */
  M.arc = function(ctx, p0, p1, k, u, al, r1){ if (u <= 0.03 || al < 0.03) return; var dk = D.dk(ctx), dx = p1.x - p0.x, dy = p1.y - p0.y, L = Math.hypot(dx, dy); if (L < 6) return; var mx = (p0.x + p1.x) / 2 - dy * k, my = (p0.y + p1.y) / 2 + dx * k, ax = p1.x - mx, ay = p1.y - my, la = Math.hypot(ax, ay) || 1, ex = p1.x - ax / la * (r1 || 0), ey = p1.y - ay / la * (r1 || 0), P = [], n = 26, i, col = dk ? "#ff8b80" : MOINS;
    for (i = 0; i <= n; i++){ var t = i / n * Math.min(1, u), a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; P.push([a * p0.x + b * mx + c * ex, a * p0.y + b * my + c * ey]); }
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; [[dk ? "#16243a" : "#ffffff", 6], [col, 2.6]].forEach(function(z, h){ var hs = 10, q = P[n], w = P[n - 5], an = Math.atan2(q[1] - w[1], q[0] - w[0]); ctx.strokeStyle = ctx.fillStyle = z[0]; ctx.lineWidth = z[1]; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(p, j){ if (j > n - 4 && u >= 1) return; if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - Math.cos(an - 0.42) * hs, q[1] - Math.sin(an - 0.42) * hs); ctx.lineTo(q[0] - Math.cos(an + 0.42) * hs, q[1] - Math.sin(an + 0.42) * hs); ctx.closePath(); if (!h) ctx.stroke(); else ctx.fill(); }); ctx.restore(); }); };
  M.pm = function(a, b, u){ u = u == null ? 0.5 : u; return {x:a.x + (b.x - a.x) * u, y:a.y + (b.y - a.y) * u}; };
  /* cadrage : la molécule (atomes reliés à Ca) tient dans le rectangle pour toutes les images clés de from à to, sous l'angle de vue actuel ; tp = place gardée au-dessus, bt = au-dessous (en Å) */
  M.fit = function(q, V, R, o){ o = o || {}; var x0 = 9, x1 = -9, y0 = 9, y1 = -9; q.F.forEach(function(f, k){ if (o.from != null && k < o.from || o.to != null && k > o.to) return; var st = [0], c = {0:1}; while (st.length){ var x = st.pop(); f.b.forEach(function(b){ var y = b[0] === x ? b[1] : b[1] === x ? b[0] : -1; if (y >= 0 && !c[y]){ c[y] = 1; st.push(y); } }); }
      if (o.inc && (typeof o.inc === "function" || f.k === "base" || f.k === "produit")) (typeof o.inc === "function" ? o.inc(f.k) : o.inc).forEach(function(i){ c[i] = 1; });
      for (var i in c){ var p = V.o ? sub(f.P[i], V.o) : f.P[i], r = rot(p, V.a, V.b), h = EL[q.e[i]][1]; x0 = Math.min(x0, r[0] - h); x1 = Math.max(x1, r[0] + h); y0 = Math.min(y0, r[1] - h); y1 = Math.max(y1, r[1] + h); } });
    y1 += o.tp || 0; y0 -= o.bt || 0; if (o.sym){ y1 = Math.max(y1, -y0); y0 = -y1; } var w = R[2] - R[0], h = R[3] - R[1], sc = Math.min(o.max || 60, w / (x1 - x0 + 0.3), h / (y1 - y0 + 0.3)); V.sc = sc; V.cx = (R[0] + R[2]) / 2 - (x0 + x1) / 2 * sc; V.cy = (R[1] + R[3]) / 2 + (y0 + y1) / 2 * sc; return V; };
  /* surface de métal : une couche d'atomes (et une seconde, décalée) vue en perspective ; ajoutée aux objets triés en profondeur */
  M.metal = function(ctx, V, ys, nx, nz, al){ var ex = [], dk = D.dk(ctx), i, j, l, a = 2.75, h = a * 0.866; for (l = 1; l >= 0; l--) for (j = -nz; j <= nz; j++) for (i = -nx; i <= nx; i++) (function(i, j, l){ var p = [i * a + (((j % 2) + 2) % 2) * a / 2 + (l ? a / 2 : 0), ys - 2.24 * l, j * h + (l ? h / 3 : 0)], q = M.pr(V, p), r = a / 2 * V.sc * q.s; ex.push({z:q.z - (l ? 1.6 : 0.9), f:function(){ ctx.globalAlpha = al == null ? 1 : al; ball(ctx, q.x, q.y, r, dk ? (l ? "#3c4a60" : "#5d6d86") : l ? "#a9b3c1" : "#c3cbd6"); }}); })(i, j, l); return ex; };
  /* glisser = tourner la vue ; V = {a, b} ; renvoie vrai pendant le glissé */
  M.spin = function(V, p, q, lim){ V.a += (p.x - q.x) * 0.011; V.b = D.clamp(V.b + (p.y - q.y) * 0.011, lim ? lim[0] : -1.5, lim ? lim[1] : 1.5); };
  /* rotations d'ensemble : quaternions, interpolation */
  M.qax = function(ax, w){ var s = Math.sin(w / 2); return [Math.cos(w / 2), ax[0] * s, ax[1] * s, ax[2] * s]; };
  M.slerp = function(p, q, u){ var d = p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3], e = d < 0 ? -1 : 1, w = Math.acos(Math.min(1, Math.abs(d))), s = Math.sin(w), a = s < 1e-4 ? 1 - u : Math.sin((1 - u) * w) / s, b = (s < 1e-4 ? u : Math.sin(u * w) / s) * e; return p.map(function(v, i){ return v * a + q[i] * b; }); };
  M.qrot = function(q, v){ var u = [q[1], q[2], q[3]], t = mul(cross(u, v), 2); return add(add(v, mul(t, q[0])), cross(u, t)); };
  /* rotation qui amène le repère (i, j, k) de P sur celui de Q : i → j porte l'axe, k fixe le demi-plan ; renvoie {q, m0, m1} (milieux de i-j) */
  M.cale = function(P, I, Q, J){ function rep(A, K){ var x = nrm(sub(A[K[1]], A[K[0]])), w = sub(A[K[2]], A[K[0]]), y = nrm(sub(w, mul(x, M.dot(w, x)))); return [x, y, cross(x, y)]; } var a = rep(P, I), b = rep(Q, J), R = [0, 1, 2].map(function(r){ return [0, 1, 2].map(function(c){ return b[0][r] * a[0][c] + b[1][r] * a[1][c] + b[2][r] * a[2][c]; }); }), t = R[0][0] + R[1][1] + R[2][2], q, s;
    if (t > 0){ s = Math.sqrt(t + 1) * 2; q = [s / 4, (R[2][1] - R[1][2]) / s, (R[0][2] - R[2][0]) / s, (R[1][0] - R[0][1]) / s]; } else { var i = R[0][0] > R[1][1] && R[0][0] > R[2][2] ? 0 : R[1][1] > R[2][2] ? 1 : 2, j = (i + 1) % 3, k = (i + 2) % 3; s = Math.sqrt(1 + R[i][i] - R[j][j] - R[k][k]) * 2; q = [(R[k][j] - R[j][k]) / s, 0, 0, 0]; q[1 + i] = s / 4; q[1 + j] = (R[j][i] + R[i][j]) / s; q[1 + k] = (R[k][i] + R[i][k]) / s; }
    return {q:q, m0:mul(add(P[I[0]], P[I[1]]), 0.5), m1:mul(add(Q[J[0]], Q[J[1]]), 0.5)}; };
  var CA = {}; M.get = function(k, f){ if (!CA[k]) CA[k] = f(); return CA[k]; };
})();
/* ---- déroulement commun : temps de la réaction (st.t), démo en boucle, curseur d'avancement, lecture / pause ---- */
/* courbe de temps : K = [[t, f], …] → position f dans la suite d'images clés, adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
function win(t, a, b, c, d){ return Math.min(X.u(t, a, b), 1 - X.u(t, c, d)); }   /* apparaît entre a et b, s'efface entre c et d */
/* o = {fin() : durée utile, hold : pause finale, cas : [réglages de la démo], pose(cas), av : libellé du curseur} */
function banc(k, o){ var st = {t:0, dt:0, play:true, i:0, T:0}, tick = X.clock(), av, pB, demo;
  function stop(){ demo.stop(); }
  st.stop = stop; st.go = function(){ st.t = 0; st.play = true; st.tourne = 0; lab(); }; function lab(){ pB.textContent = st.play && st.t < o.fin() ? "Pause" : "Lecture"; }
  st.mk = function(){ av = k.slider(o.av || "Avancement de la réaction", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; st.t = v / 100 * o.fin(); lab(); }); st.av = av;
    pB = k.button("Pause", function(){ stop(); if (st.t >= o.fin()){ st.t = 0; st.play = true; } else st.play = !st.play; lab(); }, true); demo = D.demo(k, function(){ st.i = 0; o.pose(o.cas[0]); st.go(); }); st.demo = demo; };
  st.run = function(){ k.loop(function(){ var d = tick(); st.T += d; st.dt = d; if (st.play){ st.t += d; if (demo.on && st.t > o.fin() + o.hold){ st.i = (st.i + 1) % o.cas.length; o.pose(o.cas[st.i]); st.t = 0; } if (!demo.on && st.t >= o.fin()){ st.t = o.fin(); st.play = false; } var p = Math.min(100, st.t / o.fin() * 100); if (Math.abs(p - av.value) >= 0.5 || p === 100) av.set(p); lab(); } k.redraw(); }).play(); };
  return st; }
/* tourner la vue en glissant, ou toucher : renvoie le gestionnaire ; tap(p) est appelé si le doigt n'a presque pas bougé */
function gestes(c, st, V, o){ var a = null, mv = 0; c.pointer(function(type, p){
    if (type === "move"){ c.cv.style.cursor = o.cur ? o.cur(p) : "grab"; return; }
    if (type === "down"){ st.stop(); a = p; mv = 0; st.zone = o.zone ? o.zone(p) : "vue"; if (st.zone !== "vue" && o.drag) o.drag(st.zone, p, true); }
    else if (type === "drag" && a){ mv += Math.hypot(p.x - a.x, p.y - a.y); if (st.zone === "vue"){ M.spin(V, p, a, o.lim); st.tourne = 1; } else if (o.drag) o.drag(st.zone, p, false); a = p; }
    else if (type === "up"){ if (a && mv < 5 && o.tap) o.tap(p, st.zone); a = null; st.zone = null; } }); }
/* graphe esquissé dans une carte : axes fléchés sans graduation (« allure ») */
function axesAllure(ctx, L, T, R, B, yl, xl){ var dk = D.dk(ctx), col = dk ? "#8a97aa" : "#5f6b7a"; D.raw(ctx, function(){ D.arrow(ctx, L, B, L, T, col, 1.5, 7); D.arrow(ctx, L, B, R, B, col, 1.5, 7); }); if (yl) D.T(ctx, yl, L + 8, T + 5, {s:13, w:700, c:D.MUT, a:"left"}); if (xl) D.T(ctx, xl, R, B + 12, {s:13, w:700, c:D.MUT, a:"right"}); }
/* nom long dans un encadré étroit : coupure possible entre les parties du nom */
function ces(s){ return String(s).replace(/(bromo|méthyl)(?=[a-zé])/g, "$1&shy;"); }
/* lectures à côté du canevas : « — » tant que la scène n'a pas montré la réponse ; V = [[montré ?, texte], …], N = [montré ?, note, question] */
function lectures(st, ro, nt, V, N){ var k = V.map(function(v){ return v[0] ? v[1] : "—"; }), n = N[0] ? N[1] : N[2], c = k.join("|") + "|" + n; if (st.lu === c) return; st.lu = c; k.forEach(function(v, i){ ro.set(i, v); }); nt.set(n, N[3] || ""); }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- 1. Addition électrophile : les deux carbocations côte à côte, profil d'énergie qui se trace (refonte vague 7, 26/12/2026) ---------- */
/* d = degré du cation si le + est sur Cb ou sur Ca ; al = groupes alkyle voisins ; p = produits [formule, nom] pour HBr et H₂O : Cb porte le nucléophile, puis Ca */
var AE = {
  pr:{d:[2, 1], hbr:[["CH₃–CHBr–CH₃", "2-bromopropane"], ["CH₃–CH₂–CH₂Br", "1-bromopropane"]], h2o:[["CH₃–CHOH–CH₃", "propan-2-ol"], ["CH₃–CH₂–CH₂OH", "propan-1-ol"]]},
  ib:{d:[3, 1], hbr:[["(CH₃)₃C–Br", "2-bromo-2-méthylpropane"], ["(CH₃)₂CH–CH₂Br", "1-bromo-2-méthylpropane"]], h2o:[["(CH₃)₃C–OH", "2-méthylpropan-2-ol"], ["(CH₃)₂CH–CH₂OH", "2-méthylpropan-1-ol"]]},
  b1:{d:[2, 1], rac:1, hbr:[["CH₃–CHBr–CH₂–CH₃", "2-bromobutane"], ["CH₃–(CH₂)₂–CH₂Br", "1-bromobutane"]], h2o:[["CH₃–CHOH–CH₂–CH₃", "butan-2-ol"], ["CH₃–(CH₂)₂–CH₂OH", "butan-1-ol"]]},
  ch:{d:[2, 2], hbr:[["C₆H₁₁–Br", "bromocyclohexane"], ["C₆H₁₁–Br", "bromocyclohexane"]], h2o:[["C₆H₁₁–OH", "cyclohexanol"], ["C₆H₁₁–OH", "cyclohexanol"]]},
  mb2:{d:[3, 2], hbr:[["(CH₃)₂CBr–CH₂–CH₃", "2-bromo-2-méthylbutane"], ["(CH₃)₂CH–CHBr–CH₃", "2-bromo-3-méthylbutane"]], h2o:[["(CH₃)₂COH–CH₂–CH₃", "2-méthylbutan-2-ol"], ["(CH₃)₂CH–CHOH–CH₃", "3-méthylbutan-2-ol"]]},
  mb1:{d:[2, 1], tr:1, hbr:[["(CH₃)₂CBr–CH₂–CH₃", "2-bromo-2-méthylbutane"], ["(CH₃)₂CH–CH₂–CH₂Br", "1-bromo-3-méthylbutane"]], h2o:[["(CH₃)₂COH–CH₂–CH₃", "2-méthylbutan-2-ol"], ["(CH₃)₂CH–CH₂–CH₂OH", "3-méthylbutan-1-ol"]]}
};
var DEG = ["", "primaire", "secondaire", "tertiaire"], NIV = {1:190, 2:120, 3:70}, NBA = ["", "1 groupe alkyle donneur", "2 groupes alkyle donneurs", "3 groupes alkyle donneurs"], NBS = ["", "1 alkyle donneur", "2 alkyles donneurs", "3 alkyles donneurs"];
/* profil : énergie (échelle libre) le long des images clés ; bosse = état de transition */
function profil(q, deg, tr, s0){ var F = q.F, E = [], W = [], H = [], e = 20, i, n = F.length; F.forEach(function(f, j){ if (f.k === "cation") e = NIV[deg]; if (f.k === "transpose") e = NIV[deg + 1]; if (f.k === "oxonium") e = -2; if (f.k === "produit") e = -34; E.push(e); });
  for (i = 0; i < n - 1; i++){ var k = F[i + 1].k; W.push(k === "pres" ? 0.10 : k === "cation" ? 0.9 : k === "aligne" ? 0.06 : k === "transpose" ? 0.5 : k === "Nu" ? 0.16 : k === "base" ? 0.12 : k === "oxonium" ? 0.55 : F[i].k === "base" ? 0.45 : 0.72); H.push(k === "cation" ? 45 : k === "transpose" ? 22 : (k === "oxonium" || (k === "produit" && F[i].k === "Nu")) ? 24 : k === "produit" ? 20 : 0); }
  var X0 = [0], s = 0; W.forEach(function(w){ s += w; X0.push(s); }); if (s0) s = s0; return {E:E, W:W, H:H, s:s, X:X0.map(function(x){ return x / s; })}; }
function surProfil(p, f){ var n = p.W.length, i = Math.min(n - 1, Math.max(0, Math.floor(f))), u = Math.min(1, f - i), a = p.E[i], b = p.E[i + 1], x = p.X[i] + (p.X[i + 1] - p.X[i]) * u; if (!p.H[i]) return [x, a + (b - a) * u];
  /* sommet en us, demi-cosinus de part et d'autre : la courbe passe par les deux niveaux et par le sommet */
  var t = Math.max(a, b) + p.H[i], r = Math.sqrt((t - a) / Math.max(1, t - b)), us = r / (1 + r); us = D.clamp(us, 0.3, 0.7); return [x, u < us ? a + (t - a) * (1 - Math.cos(Math.PI * u / us)) / 2 : b + (t - b) * (1 - Math.cos(Math.PI * (1 - u) / (1 - us))) / 2]; }

SFA.sim({
  id:"uc-c09-addition-electrophile", ch:"c09", tag:"Markovnikov",
  titre:"Additions sur un alcène : produit, cation et mécanisme",
  resume:"H⁺ se fixe sur l’un ou l’autre carbone de C=C : les deux carbocations en 3D, côte à côte, et leur profil d’énergie. Le plus stable gagne (Markovnikov).",
  but:"H⁺ peut se fixer sur l’un ou l’autre carbone de la double liaison : les deux carbocations se forment côte à côte, pendant que leurs profils d’énergie se tracent. Le plus stable l’emporte, puis Br⁻ ou H₂O s’y fixe. Glisse sur une molécule pour la tourner, touche l’autre cation pour suivre sa voie, glisse sur le profil pour avancer ou reculer.",
  aRetenir:"Cation : 3° &gt; 2° &gt; 1° (hyperconjugaison, effet inductif donneur des groupes alkyle). Markovnikov : H va sur le carbone le plus hydrogéné, le nucléophile sur le carbone le plus substitué, car on passe par le cation le plus stable. Un carbocation peut se transposer (glissement d’un H ou d’un CH₃ voisin) vers un cation plus stable. H⁺ est rendu à la fin de l’hydratation : c’est un catalyseur.",
  piege:"Réciter « H va où il y a déjà des H » sans regarder le cation : c’est la stabilité du cation qui décide. Oublier la transposition quand le carbone voisin peut donner un cation plus stable. Chercher un cation avec Br₂ : il donne un ion bromonium ponté.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var V = {a:0.18, b:0.48}, G = {}, Q = null;
    var st = banc(k, {fin:function(){ return Q ? Q.T : 10; }, hold:3.6, cas:[["pr", "hbr"], ["ib", "h2o"], ["mb1", "hbr"]], pose:function(z){ al.set(z[0]); re.set(z[1]); vo.set("s"); prep(); }});
    var al = k.select("Alcène", Object.keys(AE).map(function(z){ return [z, M.AL[z].n]; }), "pr", function(){ st.stop(); prep(); st.go(); });
    var re = k.seg("Réactif", [["hbr", "HBr"], ["h2o", "H₂O / H⁺"]], "hbr", function(){ st.stop(); prep(); st.go(); });
    var vo = k.seg("Voie suivie jusqu’au produit", [["s", "cation le plus stable"], ["a", "l’autre cation"]], "s", function(){ st.stop(); prep(); if (st.t > 5.6) st.t = 5.6; st.play = true; });
    st.mk();
    var ro = k.readouts(["Cation le plus stable", "Produit majoritaire", "Autre produit"]), nt = k.note("", "");
    function prep(){ var id = al.value, r = re.value, z = AE[id]; Q = {id:id, r:r, z:z, w:vo.value === "s" ? 0 : 1, eq:z.d[0] === z.d[1], q:[M.get(id + r + "0", function(){ return M.R[r](id, 0); }), M.get(id + r + "1", function(){ return M.R[r](id, 1); })]};
      Q.p = [profil(Q.q[0], z.d[0], z.tr), profil(Q.q[1], z.d[1])]; Q.p[1 - Q.w] = profil(Q.q[1 - Q.w], z.d[1 - Q.w], Q.w ? z.tr : 0, Q.p[Q.w].s);
      /* horaire de la voie suivie : approche, flèches, protonation, comparaison, (transposition), attaque, (déprotonation) */
      var F = Q.q[Q.w].F, K = [[0, 0], [1.3, 1], [2.9, 1], [3.9, 2], [6.3, 2]], t = 6.3, i, A = {}; Q.A = A; for (i = 3; i < F.length; i++){ var n = F[i].k, d = n === "aligne" ? 0.7 : n === "transpose" ? 1 : n === "Nu" ? 1.1 : n === "base" ? 0.8 : 0.9; t += d; K.push([t, i]); A[n] = t; var w = n === "aligne" ? 0.8 : n === "transpose" ? 1.3 : n === "Nu" ? 0.8 : n === "base" ? 0.9 : n === "oxonium" ? 0.5 : 0; if (w){ t += w; K.push([t, i]); } } Q.K = K; Q.T = t + 0.2;
      Q.K2 = K.slice(0, 5);
      Q.R = [Q.eq ? "les deux sont secondaires" : DEG[z.d[0]] + (z.tr ? ", puis tertiaire" : ""), ces(z[r][0][1]) + (z.rac ? " (racémique)" : ""), Q.eq ? "aucun" : ces(z[r][1][1]) + " (traces)"]; Q.vu = 0;
      var nu = r === "hbr" ? "Br⁻" : "H₂O"; Q.N = ("<b>" + maj(M.AL[id].n) + " + " + (r === "hbr" ? "HBr" : "H₂O, catalyse H⁺") + ".</b> Étape 1, lente : la liaison π prend H⁺" + (r === "hbr" ? " à HBr" : " à H₃O⁺") + ", un carbocation se forme. " + (Q.eq ? "Les deux carbones de C=C portent les mêmes groupes : un seul cation possible, donc un seul produit. " : "Le cation " + DEG[z.d[0]] + " est plus stable que le cation " + DEG[z.d[1]] + " : sa barrière est plus basse, il se forme bien plus vite. ") + (z.tr ? "Transposition : l’H voisin glisse avec ses deux électrons, le cation secondaire devient tertiaire (l’attaque directe, minoritaire, donne le " + (r === "hbr" ? "2-bromo-3-méthylbutane" : "3-méthylbutan-2-ol") + "). " : "") + "Étape suivante, rapide : " + nu + " donne un doublet au carbone chargé" + (r === "h2o" ? ", puis une molécule d’eau reprend H⁺ : le catalyseur est rendu." : ".") + " Profil schématique : seules les hauteurs relatives comptent."); }
    gestes(c, st, V, {zone:function(p){ return G.pf && p.y > G.pf[1] ? "pf" : "vue"; }, cur:function(p){ return G.pf && p.y > G.pf[1] ? "ew-resize" : "grab"; },
      drag:function(z, p){ var P = Q.p[Q.w], u = D.clamp((p.x - G.pf[0]) / (G.pf[2] - G.pf[0]), 0, 1), f = 0, i; for (i = 0; i < 200; i++) if (surProfil(P, (P.W.length) * i / 200)[0] <= u) f = P.W.length * i / 200; st.play = false; var b = 0; for (i = 0; i <= 600; i++){ var t = Q.T * i / 600; if (tf(Q.K, t) <= f + 0.004) b = t; } st.t = b; st.av.set(b / Q.T * 100); },
      tap:function(p, z){ if (z !== "vue" || !G.div || p.y < 90 || st.t < 3) return; var w = p.x < G.div ? 0 : 1; if (w !== Q.w && !Q.eq){ vo.set(w ? "a" : "s"); var t = st.t; prep(); st.t = Math.min(t, 5.6); st.play = true; } }});
    function moins(p){ return Q.r === "hbr" ? "Br⁻" : "H₂O"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = st.t, z = Q.z, r = Q.r, w = Q.w, GR = D.GREEN, OR = "#b3661a", nu = moins();
      if (st.play && !st.zone) V.a += (0.18 + 0.15 * Math.sin(st.T * 0.5) - V.a) * Math.min(1, st.dt * 1.2) * (st.demo.on ? 1 : 0);
      c.clear(); D.bg(ctx, W, H, 24);
      if (t > 4.7) Q.vu = Math.max(Q.vu, 1); if (t >= Q.A.produit - 0.15) Q.vu = 2;
      lectures(st, ro, nt, [[Q.vu > 0, Q.R[0]], [Q.vu > 1, Q.R[1]], [Q.vu > 1, Q.R[2]]], [Q.vu > 1, Q.N, "<b>" + maj(M.AL[Q.id].n) + " + " + (r === "hbr" ? "HBr" : "H₂O, catalyse H⁺") + ".</b> Avant de regarder : quel cation est le plus stable, et où se fixera " + nu + " ?"]);
      var f = tf(Q.K, t), f2 = Q.eq ? f : Math.min(2, f), cat = f >= 1.95, comp = t > 4.7, fin = t >= Q.A.produit - 0.15, sp = D.ease(X.u(t, 2.3, 3.0)), gr = Q.eq ? 0 : D.ease(X.u(t, 5.5, 6.3)), P = z[r];
      /* ---- bandeau ---- */
      var big, sm, bc = D.INK, chip = null, nm = M.AL[Q.id].n, cw = w === 0 ? GR : OR, tr = z.tr && !w;
      if (t >= 1.55 && t < 2.9){ big = "La liaison π attaque H⁺"; sm = ["ses deux électrons vont vers H" + (r === "hbr" ? ", Br⁻ s’en va" : ", H₂O s’en va"), "ses deux électrons vont vers H"]; }
      else if (t < 2.9){ big = X.pick(ctx, [maj(nm) + " + " + (r === "hbr" ? "HBr" : "H₂O (H⁺)") + " → ?", maj(nm) + " + " + (r === "hbr" ? "HBr" : "H₂O")], mob ? 20 : 23, 800, W - 50); sm = Q.eq ? "où va H⁺ ?" : ["H⁺ se fixe sur " + M.AL[Q.id].num[0] + " ou sur " + M.AL[Q.id].num[1] + " ?"]; }
      else if (!comp){ big = Q.eq ? "Deux cations identiques" : X.pick(ctx, ["Deux carbocations possibles", "Deux cations possibles"], mob ? 21 : 25, 800, W - 50); sm = ["H⁺ prend les deux électrons de la liaison π", "H⁺ prend les électrons π"]; }
      else if (f <= 2.02){ big = Q.eq ? "Un seul cation possible" : X.pick(ctx, ["Cation " + DEG[z.d[0]] + " : le plus stable", DEG[z.d[0]].charAt(0).toUpperCase() + DEG[z.d[0]].slice(1) + " : le plus stable"], mob ? 20 : 23, 800, W - 50); bc = GR; sm = Q.eq ? ["H⁺ sur C1 ou C2 : même cation secondaire", "même cation secondaire"] : [z.d[0] + " groupes alkyle donneurs contre " + z.d[1] + " : barrière plus basse", z.d[0] + " alkyles donneurs contre " + z.d[1]]; }
      else if (tr && t < Q.A.transpose + 1.1){ big = t < Q.A.transpose - 0.1 ? "Le cation se transpose" : X.pick(ctx, ["Cation tertiaire : plus stable", "Cation tertiaire"], mob ? 20 : 23, 800, W - 50); bc = GR; sm = ["l’H voisin glisse avec ses deux électrons", "l’H voisin glisse avec 2 e⁻"]; }
      else if (!fin && !(r === "h2o" && t > Q.A.oxonium - 0.1)){ big = nu + (w ? " attaque aussi l’autre" : " attaque le cation"); bc = cw; sm = ["un doublet de " + nu + " vers l’orbitale vide du C⁺", "un doublet vers l’orbitale vide"]; }
      else if (!fin){ big = X.pick(ctx, ["H₂O reprend un H⁺", "H₂O reprend H⁺"], 23, 800, W - 50); bc = cw; sm = ["le catalyseur H₃O⁺ est rendu", "H₃O⁺ est rendu"]; }
      else { big = maj(P[w][1]); bc = cw; var nl = M.AL[Q.id].num; sm = Q.eq ? ["un seul produit : les deux carbones sont équivalents", "un seul produit possible"] : w ? ["voie minoritaire : seulement des traces", "voie minoritaire : des traces"] : tr ? ["majoritaire, après transposition du cation", "majoritaire, après transposition"] : ["Markovnikov : H sur " + nl[0] + ", " + (r === "hbr" ? "Br" : "OH") + " sur " + nl[1] + (z.rac ? " ; racémique" : ""), "H sur " + nl[0] + ", " + (r === "hbr" ? "Br" : "OH") + " sur " + nl[1]]; if (!mob && !Q.eq) chip = {t:w ? "traces" : "majoritaire", c:cw}; }
      X.head(ctx, W, [[big, bc]], sm, chip, {sw:700, sc:D.INK});
      /* ---- scène : deux volets ---- */
      var y0 = 90, y1 = 390, x0 = 10, x1 = W - 10, wide = mob ? 0.66 : 0.64, md = D.lerp((x0 + x1) / 2, w ? x0 + (x1 - x0) * (1 - wide) : x0 + (x1 - x0) * wide, gr); G.div = sp > 0.5 ? md : null;
      D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      if (sp > 0.02) D.raw(ctx, function(){ D.line(ctx, [[md, y0 + 14], [md, y1 - 14]], dk ? "rgba(150,180,230," + 0.3 * sp + ")" : "rgba(19,35,58," + 0.16 * sp + ")", 1.4); });
      [0, 1].forEach(function(i){ if (i && sp <= 0.02) return; var a0 = D.lerp(x0, i ? md : x0, sp), a1 = D.lerp(x1, i ? x1 : md, sp), S0 = M.at(Q.q[i], i === w ? f : f2), q = Q.q[i], lose = i !== w && !Q.eq, yb = y1 - D.lerp(12, 76, sp), yt = y0 + D.lerp(24, 16, sp), A1 = lose ? 1 - 0.5 * gr : 1, last = q.F.length - 1;
        var R = [a0 + 12, yt, a1 - 12, yb], NG = r === "hbr" ? [q.Nu] : [q.Nu, q.Nu + 1, q.Nu + 2], v = {a:V.a, b:V.b, o:[0, 0, 0]}, big1 = D.lerp(1, 0, sp);
        M.fit(q, v, R, {from:1, to:lose ? 2 : last, max:mob ? 46 : 56, inc:function(z){ return z === "pres" ? [q.H].concat(NG) : z === "cation" || z === "aligne" || z === "transpose" || z === "Nu" ? NG : []; }}); if (!lose && r === "h2o"){ var uz = D.ease(X.u(t, Q.A.oxonium, Q.A.base)); if (uz > 0){ var v2 = {a:V.a, b:V.b, o:[0, 0, 0]}; M.fit(q, v2, R, {from:1, max:mob ? 46 : 56, inc:[q.W, q.W + 1, q.W + 2, q.hp]}); v.sc = D.lerp(v.sc, v2.sc, uz); v.cx = D.lerp(v.cx, v2.cx, uz); v.cy = D.lerp(v.cy, v2.cy, uz); } } var hi = null, C1 = q.F[2].orb.vide;
        if (comp && f < 2.4 && !Q.eq){ hi = {}; M.nb(q.F[2], C1).forEach(function(j){ if (q.e[j] === "C") hi[j] = i ? OR : GR; }); }
        ctx.save(); ctx.beginPath(); ctx.rect(a0, y0, a1 - a0, y1 - y0); ctx.clip();
        var pr = M.draw(ctx, v, S0, {al:A1 * (i ? X.u(sp, 0.3, 0.9) : 1), num:M.AL[Q.id].num, numA:1 - X.u(t, 3.4, 3.9), hi:hi, clip:[a0 + 2, y0 + 2, a1 - 2, y1 - 2], lab:(function(){ var L = {}; L[q.H] = "H"; if (q.hp != null && t > Q.A.oxonium - 0.4) L[q.hp] = "H"; return L; })()});
        /* flèches courbes */
        var N = q.Nu, aa = win(t, 1.35, 1.5, 2.75, 3.1) * (i ? sp : 1); if (aa > 0){ var pi = M.pr(v, [i ? 0.25 : -0.25, 0.72, 0]); M.arc(ctx, pi, pr[q.H], 0.45, X.u(t, 1.4, 1.95), aa, pr[q.H].r + 2); M.arc(ctx, M.pm(pr[q.H], pr[N], 0.45), pr[N], -2.3, X.u(t, 1.75, 2.25), aa, pr[N].r + 1); }
        if (!lose){ if (tr && Q.A.aligne){ var a2 = win(t, Q.A.aligne + 0.05, Q.A.aligne + 0.2, Q.A.transpose - 0.35, Q.A.transpose - 0.05); if (a2 > 0) M.arc(ctx, M.pm(pr[q.c3], pr[q.mig], 0.62), pr[1], 0.55, X.u(t, Q.A.aligne + 0.1, Q.A.aligne + 0.6), a2, pr[1].r + 2); }
          var tn = Q.A.Nu, a3 = win(t, tn - 0.5, tn - 0.3, tn + 0.85, tn + 1.2); if (a3 > 0){ var pd = M.dbl(ctx, pr[N], pr[q.C], a3); M.arc(ctx, pd, pr[q.C], 0.35, X.u(t, tn, tn + 0.5), a3, pr[q.C].r + 2); }
          if (r === "h2o"){ var tb = Q.A.base, a4 = win(t, tb - 0.3, tb - 0.1, tb + 0.95, tb + 1.25); if (a4 > 0){ var p2 = M.dbl(ctx, pr[q.W], pr[q.hp], a4); M.arc(ctx, p2, pr[q.hp], 0.5, X.u(t, tb, tb + 0.4), a4, pr[q.hp].r + 1); M.arc(ctx, M.pm(pr[q.hp], pr[N], 0.45), pr[N], 0.9, X.u(t, tb + 0.3, tb + 0.7), a4, pr[N].r + 1); } } }
        ctx.restore();
        /* textes du volet */
        if (sp > 0.05){ var mx = a1 - a0 - 20, xm = (a0 + a1) / 2, col = i ? OR : GR, NL = M.AL[Q.id].num, deg = z.d[i], th = i === w && tr && t > Q.A.transpose - 0.1 ? 3 : deg; ctx.save(); ctx.globalAlpha = X.u(sp, 0.7, 1) * (lose ? 1 - 0.35 * gr : 1); txt(ctx, ["H⁺ sur " + NL[i]], xm, y1 - 60, 15, mx, {c:D.INK}); ctx.restore();
          var la = X.u(t, 3.7, 4.1); if (la > 0){ ctx.save(); ctx.globalAlpha = la * (lose ? 1 - 0.35 * gr : 1); var fi = !lose && fin, ox = !lose && !fin && r === "h2o" && t > Q.A.oxonium - 0.35; var co = D.tw(ctx, "cation secondaire", 14.5, 800) <= (x1 - x0) / 2 - 20; txt(ctx, fi ? [P[i][0]] : ox ? ["ion oxonium"] : lose && gr > 0.4 && mob || !co && gr < 0.5 ? [DEG[th]] : ["cation " + DEG[th], DEG[th]], xm, y1 - 39, 17, mx, {c:Q.eq ? GR : col}); if (fi) txt(ctx, Q.eq ? ["même produit"] : [w ? "minoritaire (traces)" : "majoritaire"], xm, y1 - 18, 14, mx, {c:D.MUT, w:700}); else if (ox) txt(ctx, ["la charge + est sur O"], xm, y1 - 18, 14, mx, {c:D.MUT, w:700}); else if (comp || Q.eq) txt(ctx, lose && gr > 0.5 ? ["minoritaire"] : gr < 0.5 && Math.max(D.tw(ctx, NBA[z.d[0]], 13, 700), D.tw(ctx, NBA[z.d[1]], 13, 700)) > (x1 - x0) / 2 - 20 ? [NBS[th]] : [NBA[th], NBS[th]], xm, y1 - 18, 14, mx, {c:D.MUT, w:700}); ctx.restore(); } } });
      /* ---- profil d'énergie ---- */
      var py = 398, pb = 600, L = 34, Rr = W - 26, T = py + 16, B = pb - 26; D.card(ctx, 10, py, W - 20, pb - py); G.pf = [L + 8, py, Rr - 14, pb]; axesAllure(ctx, L, T, Rr, B, "énergie", "avancement");
      function PX(u){ return L + 10 + u * (Rr - 14 - L - 10); } function PY(e){ return B - 12 - (e + 40) / 285 * (B - T - 34); }
      var od = w ? [0, 1] : [1, 0]; od.forEach(function(i){ var p = Q.p[i], ff = i === w ? f : f2, col = Q.eq ? GR : i ? OR : GR, pts = [], n = 160, j; if (Q.eq && i !== w) return; for (j = 0; j <= n; j++){ var q = surProfil(p, ff * j / n); pts.push([PX(q[0]), PY(q[1])]); } ctx.save(); if (i !== w) ctx.globalAlpha = 1 - 0.45 * gr; D.line(ctx, pts, col, i === w ? 3.6 : 3, i === w ? null : [7, 5]);
        ctx.restore(); });
      var lb = X.u(t, 3.9, 4.3); if (lb > 0){ ctx.save(); ctx.globalAlpha = lb; var hl = X.halo(ctx), xc = PX(Q.p[0].X[2]); if (Q.eq) D.T(ctx, "secondaire", xc, PY(NIV[2]) + 17, {s:14, w:800, c:GR, halo:hl}); else { var xo = PX(Q.p[1].X[2]); ctx.save(); ctx.globalAlpha = lb * (w ? 1 : 1 - 0.3 * gr); D.T(ctx, DEG[z.d[1]], xo + (w && f > 2.2 ? 0 : 13), PY(NIV[z.d[1]]) + (w && f > 2.2 ? -28 : -2), {s:14, w:800, c:OR, halo:hl, a:w && f > 2.2 ? "center" : "left"}); ctx.restore(); ctx.save(); ctx.globalAlpha = lb * (w ? 1 - 0.3 * gr : 1); D.T(ctx, DEG[z.d[0]], xc, PY(NIV[z.d[0]]) + 17, {s:14, w:800, c:GR, halo:hl}); ctx.restore(); }
        if (tr && t > Q.A.transpose - 0.1) D.T(ctx, "tertiaire", PX(Q.p[0].X[4]), PY(NIV[3]) + 17, {s:14, w:800, c:GR, halo:hl}); if (fin) D.T(ctx, "produit", PX(1) - 13, PY(-34) + 1, {s:14, w:800, c:cw, a:"right", halo:hl}); ctx.restore(); }
      D.T(ctx, X.pick(ctx, ["alcène + " + (r === "hbr" ? "HBr" : "H₃O⁺")], 13, 700, 200), PX(0) - 2, PY(20) + 17, {s:13, w:700, c:D.MUT, a:"left", halo:X.halo(ctx)});
      od.forEach(function(i){ if (Q.eq && i !== w) return; var q = surProfil(Q.p[i], i === w ? f : f2); if (i !== w && t < 2.9) return; X.dot(ctx, PX(q[0]), PY(q[1]), Q.eq ? GR : i ? OR : GR, 7); });
    }
    prep(); k.draw(render); st.run();
  }
});

/* ---------- 2. Stabilité des alcènes : hydrogénation sur le métal, chaleur dégagée, encombrement du cis (refonte vague 7, 26/12/2026) ---------- */
/* ΔH° d'hydrogénation (kJ/mol) ; n = nombre de H₂ ; db = doubles liaisons réduites ; at = valeur attendue pour des C=C isolées (n × 120) */
var HY = {
  c4:{t:"butane", lo:100, hi:134, st:10, m:[["b1", 127, "monosubstitué"], ["cb2", 120, "disubstitué"], ["tb2", 116, "disubstitué"]], q:"Quel butène est le plus stable ?", qs:["quel butène est le plus stable ?"], sq:["H₂ se coupe sur le métal ; les trois donnent le même butane", "les trois donnent le même butane", "même butane : on compare la chaleur"]},
  sub:{t:"alcane", lo:100, hi:146, st:10, m:[["et", 137, "0 groupe"], ["pr", 125, "1 groupe"], ["ib", 119, "2 groupes"], ["mb2", 113, "3 groupes"], ["dm2", 111, "4 groupes"]], q:"Plus de groupes, plus stable ?", sq:["on ajoute des groupes alkyle sur C=C", "de 0 à 4 groupes sur C=C"]},
  conj:{t:"cyclohexane", lo:0, hi:395, st:100, m:[["ch", 120, "1 C=C", 1, 120], ["d13", 232, "2 C=C conjuguées", 2, 240], ["bz", 208, "aromatique", 3, 360]], q:"Benzène : 3 fois une C=C ?", sq:["chaque C=C isolée dégage 120 kJ/mol", "une C=C isolée : 120 kJ/mol"]}
};
var HN = {b1:["but-1-ène"], cb2:["cis-but-", "2-ène"], tb2:["trans-but-", "2-ène"], et:["éthène"], pr:["propène"], ib:["2-méthyl-", "propène"], mb2:["2-méthyl-", "but-2-ène"], dm2:["2,3-diméthyl-", "but-2-ène"], ch:["cyclohexène"], d13:["cyclohexa-", "1,3-diène"], bz:["benzène"]};
/* angles réels du cis et du trans : C=C–C ≈ 127° et 124° (l'alcène s'ouvre un peu) */
function ouvre(an){ return function(j, i, k){ if (j > 1 || this.hy[j] < 118) return 0; var o = 1 - j, v = i === o ? k : k === o ? i : -1; return v < 0 ? 360 - an - 118 : this.e[v] === "C" ? an : 118; }; }
/* cis ou trans au repos : un C–H de chaque CH₃ dans le plan, face à C=C ; renvoie la molécule et les deux H les plus proches entre CH₃ */
function repos(id){ var m = M.alk(id, 1, ouvre(id === "cb2" ? 127 : 124)), me = [0, 1].map(function(c){ return M.nb(m, c).filter(function(j){ return j > 1 && m.e[j] === "C"; })[0]; }), best = null; me.forEach(function(q, c){ var hs = M.nb(m, q).filter(function(j){ return m.e[j] === "H"; }), w = -M.diedre(m.P, hs[0], q, c, 1 - c); M.turn(m.P, hs, c, q, -w); if (Math.abs(M.diedre(m.P, hs[0], q, c, 1 - c)) > 0.02) M.turn(m.P, hs, c, q, 2 * w); });
  M.nb(m, me[0]).forEach(function(a){ M.nb(m, me[1]).forEach(function(b){ if (m.e[a] !== "H" || m.e[b] !== "H") return; var d = M.len(M.sub(m.P[a], m.P[b])); if (!best || d < best[0]) best = [d, a, b]; }); }); var z = M.clone(m); z.k = "repos"; return {q:{id:id, F:[z, z], e:m.e, ca:0, cb:1}, m:m, d:best[0], a:best[1], b:best[2], me:me}; }

SFA.sim({
  id:"uc-c09-stabilite-hydrogenation", ch:"c09", tag:"Thermochimie",
  titre:"Chaleur d’hydrogénation et stabilité des alcènes",
  resume:"H₂ se coupe sur le métal et passe sur la double liaison : la chaleur dégagée compare la stabilité des alcènes (but-1-ène, cis, trans), puis la gêne entre les CH₃ du cis en 3D.",
  but:"H₂ se pose sur le métal et se coupe en deux H, l’alcène se couche à plat et reçoit les deux H par la même face. La chaleur dégagée fait monter la colonne : moins il y en a, plus l’alcène de départ était stable. Touche une colonne pour rejouer cette réaction, glisse sur la scène pour la tourner, change de série pour la substitution et le benzène.",
  aRetenir:"Alcènes qui donnent le même alcane : ΔH°(hydrogénation) mesure la stabilité relative. Stabilité : tétrasubstitué &gt; trisubstitué &gt; disubstitué &gt; monosubstitué &gt; éthène ; trans &gt; cis (gêne stérique). La conjugaison stabilise de quelques kJ/mol (≈ 8 kJ/mol pour le cyclohexa-1,3-diène, ≈ 15 kJ/mol pour le penta-1,3-diène) ; le benzène l’est bien plus (≈ 150 kJ/mol).",
  piege:"Comparer des alcènes qui ne donnent pas le même alcane : leurs ΔH° ne se comparent alors qu’à peu près. Croire que l’alcène qui dégage le plus est le plus stable : c’est l’inverse, il partait de plus haut. Confondre « plus stable » et « réagit moins vite ».",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var V = {a:0.35, b:0.4}, Q = null, COL = ["#b3661a", "#6b4fc0", "#0f7a5c", "#0b7a86", "#5b6678"], G = {};
    var st = banc(k, {fin:function(){ return Q ? Q.T : 16; }, hold:2.6, cas:["c4", "sub", "conj"], pose:function(z){ se.set(z); prep(); }});
    var se = k.seg("Série", [["c4", "Isomères C₄H₈ → butane"], ["sub", "Degré de substitution"], ["conj", "Conjugaison et benzène"]], "c4", function(){ st.stop(); prep(); st.go(); });
    st.mk(); var bC = k.button("Voir l’encombrement cis / trans", function(){ st.stop(); if (se.value !== "c4"){ se.set("c4"); prep(); } st.t = Q.t3; st.play = true; });
    var ro = k.readouts(["Le plus stable de la série", "ΔH° d’hydrogénation", "Écart avec le moins stable"]), nt = k.note("", "");
    function seq(id){ return M.get("hy" + id, function(){ var o = id === "d13" ? {n:2, db:[[0, 1], [2, 3]]} : id === "bz" ? {n:3, ar:1, db:[[0, 1], [2, 3], [4, 5]]} : {}; if (id === "cb2") o.ang = ouvre(127); if (id === "tb2") o.ang = ouvre(124); if (o.db){ var a = M.alk(id), R = a.ring; o.db = o.db.map(function(d){ return [R[d[0]], R[d[1]]]; }); } return M.R.h2(id, 0, o); }); }
    function prep(){ var s = HY[se.value], n = s.m.length, d0 = n === 3 ? 4.9 : n === 4 ? 3.75 : 4, d1 = n === 3 ? 2.9 : n === 4 ? 2.45 : 2.25; Q = {s:s, n:n, T0:[], d:[], q:s.m.map(function(z){ return seq(z[0]); })}; var t = 0; s.m.forEach(function(z, i){ var d = i ? d1 : d0; Q.T0.push(t); Q.d.push(d); t += d; }); Q.tf = t; Q.t3 = t + 2.4; Q.T = se.value === "c4" ? t + 7.2 : t + 2.6; if (se.value === "c4"){ Q.r = [M.get("rcis", function(){ return repos("cb2"); }), M.get("rtrans", function(){ return repos("tb2"); })]; }
      var v = s.m.map(function(z){ return z[1]; }), mn = Math.min.apply(null, v), mx = Math.max.apply(null, v);
      Q.R = se.value === "conj" ? ["benzène", "−208 kJ/mol pour 3 H₂", "152 kJ/mol sous 3 C=C isolées"] : [M.AL[s.m[v.indexOf(mn)][0]].n, "−" + mn + " kJ/mol", (mx - mn) + " kJ/mol"]; Q.vu = 0;
      Q.N = (se.value === "c4" ? "<b>Même alcane, le butane :</b> les trois ΔH° se comparent directement. −127 pour le but-1-ène (une C=C portée par un seul groupe), −120 pour le cis, −116 pour le trans : le cis est 4 kJ/mol plus haut que le trans parce que ses deux CH₃ se gênent. Valeurs expérimentales arrondies (à 1 ou 3 kJ/mol près selon les sources)." : se.value === "sub" ? "<b>Plus C=C porte de groupes alkyle, moins l’hydrogénation dégage de chaleur :</b> l’alcène de départ est déjà plus stable (hyperconjugaison avec les C–H voisins). Les alcanes formés ne sont pas les mêmes : la comparaison est indicative. Valeurs expérimentales arrondies (à 1 ou 3 kJ/mol près selon les sources)." : "<b>Énergie de résonance du benzène :</b> trois C=C isolées dégageraient 3 × 120 = 360 kJ/mol ; on mesure 208 kJ/mol, soit 152 kJ/mol de moins : le benzène est plus stable d’autant. <b>Conjugaison :</b> pour deux C=C isolées, on attendrait 2 × 120 = 240 kJ/mol ; le cyclohexa-1,3-diène en dégage 232, soit environ 8 kJ/mol de stabilisation. Valeurs expérimentales arrondies (à 1 ou 3 kJ/mol près selon les sources)."); }
    /* molécule en cours, avancement u de sa réaction */
    function cur(t){ var i = 0; while (i < Q.n - 1 && t >= Q.T0[i + 1]) i++; return [i, D.clamp((t - Q.T0[i]) / Q.d[i], 0, 1)]; }
    /* la première molécule montre tout (H₂ arrive et se coupe) ; pour les suivantes, les H sont déjà posés */
    function pos(q, u, i){ var n = q.F.length - 1, na = n - 4; if (i) return u < 0.24 ? tf([[0, 2], [0.2, 3], [0.24, 3]], u) : u < 0.5 ? 3 + (u - 0.24) / 0.26 * na : u < 0.6 ? 3 + na : 3 + na + D.ease((u - 0.6) / 0.4); return u < 0.5 ? tf([[0, 0], [0.17, 1], [0.21, 1], [0.32, 2], [0.36, 2], [0.48, 3], [0.5, 3]], u) : u < 0.73 ? 3 + D.clamp((u - 0.5) / 0.23, 0, 1) * na : u < 0.78 ? 3 + na : 3 + na + D.ease((u - 0.78) / 0.22); }
    gestes(c, st, V, {lim:[0.12, 1.45], zone:function(p){ return G.b && p.y > G.b[1] ? "b" : "vue"; }, cur:function(p){ return G.b && p.y > G.b[1] ? "pointer" : "grab"; }, drag:function(z, p, d){ if (!d) return; var i = Math.floor((p.x - G.b[0]) / G.b[2]); if (i >= 0 && i < Q.n){ st.t = Q.T0[i]; st.play = true; } }});
    function pied(ctx, L, x, y, s, mx){ L.forEach(function(q, j){ txt(ctx, [q], x, y + j * (s + 2), s, mx, {c:D.INK}); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = st.t, s = Q.s, c4 = se.value === "c4", cj = se.value === "conj", C = cur(t), i = C[0], u = C[1], m = s.m[i], q = Q.q[i], fini = t >= Q.tf, enc = c4 ? D.ease(X.u(t, Q.t3 - 0.5, Q.t3 + 0.2)) : 0, col = function(j){ return COL[cj && j === 2 ? 2 : j % 5]; };
      function ch(j){ var a = Q.T0[j] + Q.d[j] * (j ? 0.24 : 0.5), b = Q.T0[j] + Q.d[j] * (j ? 0.5 : 0.73); return D.clamp((t - a) / (b - a), 0, 1); }
      if (fini) Q.vu = 1; lectures(st, ro, nt, Q.R.map(function(z){ return [Q.vu, z]; }), [Q.vu, Q.N, "<b>" + s.q + "</b> Compare la hauteur des colonnes : moins l’hydrogénation dégage de chaleur, plus l’alcène de départ était stable."]);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var big, sm, bc = D.INK, nm = M.AL[m[0]].n, w = W - 50;
      if (enc > 0.5){ var fd = t > Q.t3 + 1.6; big = X.pick(ctx, fd ? ["Cis : 4 kJ/mol de plus que le trans", "Cis : + 4 kJ/mol"] : ["Pourquoi le trans l’emporte ?", "Pourquoi le trans ?"], mob ? 20 : 23, 800, w); sm = fd ? ["dans le cis, les deux CH₃ se gênent", "les deux CH₃ du cis se gênent"] : ["regarde les CH₃, à leur vraie taille", "les CH₃ à leur vraie taille"]; bc = fd ? COL[1] : D.INK; }
      else if (fini){ bc = D.GREEN; if (c4){ big = X.pick(ctx, ["trans-but-2-ène : le plus stable", "Trans : le plus stable"], mob ? 20 : 23, 800, w); sm = ["il dégage le moins : 116 kJ/mol, contre 120 et 127", "116 kJ/mol, contre 120 et 127"]; } else if (cj){ big = X.pick(ctx, ["Benzène : stabilisé de 152 kJ/mol", "Benzène : 152 kJ/mol de moins"], mob ? 19 : 23, 800, w); sm = ["3 × 120 = 360 attendus, 208 mesurés"]; } else { big = X.pick(ctx, ["Plus substitué, plus stable", "Plus substitué = plus stable"], mob ? 21 : 24, 800, w); sm = ["de 137 à 111 kJ/mol quand C=C passe de 0 à 4 groupes", "de 137 à 111 kJ/mol, de 0 à 4 groupes"]; } }
      else if (t < 1.35){ big = X.pick(ctx, [s.q], 24, 800, w); sm = s.sq; }
      else if (ch(i) >= 1){ big = X.pick(ctx, [nm + " : ΔH° = −" + m[1] + " kJ/mol", nm + " : −" + m[1] + " kJ/mol", (cj ? HN[m[0]][HN[m[0]].length - 1] : c4 ? nm.split("-but")[0] : nm) + " : −" + m[1] + " kJ/mol", (cj || c4 ? "" : i + " groupe" + (i > 1 ? "s" : "") + " : ") + "−" + m[1] + " kJ/mol", "ΔH° = −" + m[1] + " kJ/mol"], mob ? 18 : 21, 800, w); bc = col(i); sm = [m[1] + " kJ/mol dégagés vers " + (c4 ? "le butane" : cj ? "le cyclohexane" : "l’alcane"), m[1] + " kJ/mol dégagés"]; }
      else { var nh = m[3] || 1; big = X.pick(ctx, [nm + " + " + coef2(nh) + "H₂", nm], mob ? 20 : 23, 800, w); sm = c4 && !i && u < 0.5 ? ["l’alcène se couche, sa liaison π contre le métal", "l’alcène se couche sur le métal"] : ["les H passent sur C=C, par la même face (syn)", "les H passent sur C=C (syn)"]; }
      X.head(ctx, W, [[maj(big), bc]], sm, null, {sw:700, sc:D.INK});
      /* ---- scène ---- */
      var x0 = 10, x1 = W - 10, y0 = 90, y1 = 380; D.card(ctx, x0, y0, x1 - x0, y1 - y0); ctx.save(); ctx.beginPath(); D.rr(ctx, x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2, 11); ctx.clip();
      if (st.demo.on) V.a += (0.35 + 0.2 * Math.sin(st.T * 0.4) - V.a) * Math.min(1, st.dt * 1.2);
      if (enc < 1){ ctx.save(); ctx.globalAlpha = 1 - enc; var f = pos(q, u, i), S0 = M.at(q, f), v = {a:V.a, b:V.b, o:[0, 0.6, 0]}, sc = Math.min((x1 - x0) / 9.6, (y1 - y0) / 7.6, 46); v.sc = sc; v.cx = (x0 + x1) / 2; v.cy = y0 + (y1 - y0) * 0.52; if (cj || m[0] === "dm2") v.o = [0, 0.6, cj ? -0.8 : 0];
        var h0 = i ? 0.24 : 0.5, hot = Math.sin(Math.PI * D.clamp((u - h0) / 0.42, 0, 1)); if (hot > 0) D.raw(ctx, function(){ var g = M.pr(v, [0, -1.2, 0]); D.glow(ctx, g.x, g.y, sc * 4.4, "#ff9a3c", 0.5 * hot); });
        var ex = M.metal(ctx, v, q.ys - 0.75, 2, 2, 1); if (hot > 0) ex.push({z:-9, f:function(){}});
        var fd2 = i > 0 || t > 0.3 ? X.u(u, 0, 0.05) * (1 - X.u(u, 0.96, 1) * (i < Q.n - 1 ? 1 : 0)) : 1; if (i === 0) fd2 = 1 - X.u(u, 0.96, 1);
        if (dk) D.raw(ctx, function(){}); var pr = M.draw(ctx, v, S0, {ex:ex, al:Math.max(0.001, fd2), lab:(function(){ var L = {}; q.Hs.forEach(function(p){ L[p[0]] = L[p[1]] = "H"; }); return L; })()}); if (fd2 < 0.01) ex.forEach(function(){});
        if (hot > 0.05) onde(ctx, pr, v, hot, st.T, x1, y0);
        D.T(ctx, "métal (Pt, Pd ou Ni)", x0 + 12, y1 - 16, {s:14, w:700, a:"left", c:D.INK, halo:X.halo(ctx), hw:4}); ctx.restore(); }
      if (enc > 0) duel(ctx, x0, x1, y0, y1, enc, t - Q.t3, mob, dk);
      ctx.restore();
      /* ---- colonnes de chaleur ---- */
      var by = 388, bb = 600; D.card(ctx, 10, by, W - 20, bb - by); var L = 46, R = W - 18, cw = (R - L) / Q.n, B = bb - (cj && mob ? 44 : 44), T = by + 48, zg = s.lo > 0, Y = function(x){ return B - (zg ? 14 : 0) - (x - s.lo) / (s.hi - s.lo) * (B - T - (zg ? 14 : 0)); }; G.b = [L, by, cw];
      D.T(ctx, X.pick(ctx, ["chaleur dégagée (kJ/mol)"], 14, 800, W - 60), 24, by + 19, {s:14, w:800, a:"left", c:D.INK}); if (zg) D.T(ctx, "axe coupé", R, by + 19, {s:12, w:700, a:"right", c:D.MUT});
      D.raw(ctx, function(){ var gc = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; for (var g = s.lo + (zg ? s.st : 0); g <= s.hi; g += s.st) D.line(ctx, [[L, Y(g)], [R, Y(g)]], gc, 1); }); for (var g = s.lo + (zg ? s.st : 0); g <= s.hi; g += s.st) if (!zg || (g - s.lo) % 10 === 0) D.T(ctx, String(g), L - 7, Y(g), {s:12, w:600, a:"right", c:D.MUT});
      s.m.forEach(function(z, j){ var p = ch(j), xc = L + cw * (j + 0.5), bw = Math.min(cw * 0.56, 70), cl = col(j), on = j === i && !fini; if (on) D.raw(ctx, function(){ D.rr(ctx, L + cw * j + 2, by + 34, cw - 4, bb - by - 40, 8); ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(26,95,168,.06)"; ctx.fill(); });
        if (p > 0){ var top = Y(s.lo + (z[1] - s.lo) * p); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, top, 0, B, [[0, "#ffb45e"], [1, dk ? "#8a5a24" : "#ffe2bf"]]); ctx.fillRect(xc - bw / 2, top, bw, B - top); if (zg){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.beginPath(); ctx.moveTo(xc - bw / 2 - 2, B - 9); ctx.lineTo(xc, B - 14); ctx.lineTo(xc + bw / 2 + 2, B - 9); ctx.lineTo(xc + bw / 2 + 2, B - 5); ctx.lineTo(xc, B - 10); ctx.lineTo(xc - bw / 2 - 2, B - 5); ctx.closePath(); ctx.fill(); } }); D.line(ctx, [[xc - bw / 2 - 4, top], [xc + bw / 2 + 4, top]], cl, 4);
          if (p >= 1) D.T(ctx, String(z[1]), xc, top - 13, {s:mob ? 15 : 17, w:800, c:cl, halo:X.halo(ctx)}); }
        if (Q.n === 5 && cw < 76){ txt(ctx, [j + " R"], xc, B + 14, 15, cw - 3, {c:D.INK}); if (!j) txt(ctx, ["R = groupes alkyle portés par C=C"], (L + R) / 2, B + 33, 13, R - L, {c:D.MUT, w:700}); } else pied(ctx, mob || Q.n > 3 ? HN[z[0]] : [HN[z[0]].join("")], xc, HN[z[0]].length > 1 && (mob || Q.n > 3) ? B + 14 : B + 20, 13, cw - 3);
        if (cj && z[4] > z[1] && p >= 1){ var ye = Y(z[4]); D.line(ctx, [[xc - bw / 2 - 4, ye], [xc + bw / 2 + 4, ye]], D.RED, 2, [5, 4]); if (j === 1) D.T(ctx, "240 attendus", xc, top - 31, {s:13, w:800, c:D.RED, halo:X.halo(ctx)}); if (j === 2){ D.T(ctx, "360 attendus", xc + bw / 2 + 4, ye - 10, {s:13, w:800, a:"right", c:D.RED, halo:X.halo(ctx)}); D.arrow(ctx, xc - bw / 2 - 3, ye + 1, xc - bw / 2 - 3, Y(z[1]) - 1, D.RED, 2, 7); if (cw - bw / 2 - 11 - D.tw(ctx, "− 152", 16, 800) > D.tw(ctx, "240 attendus", 13, 800) / 2 + 4) D.T(ctx, "− 152", xc - bw / 2 - 11, (ye + Y(z[1])) / 2, {s:16, w:800, a:"right", c:D.RED, halo:X.halo(ctx)}); else D.T(ctx, "− 152", xc + 4, ye + 12, {s:14, w:800, c:D.RED, halo:X.halo(ctx)}); } } });
      D.line(ctx, [[L, B], [R, B]], D.INK, 2);
      if (fini && !cj){ var bs = Math.min.apply(null, s.m.map(function(z){ return z[1]; })), pf = X.u(t, Q.tf, Q.tf + 0.5); ctx.save(); ctx.globalAlpha = pf; D.line(ctx, [[L, Y(bs)], [R, Y(bs)]], D.GREEN, 1.6, [6, 5]); s.m.forEach(function(z, j){ if (z[1] === bs) return; var xc = L + cw * (j + 0.5); D.raw(ctx, function(){ D.T(ctx, "+ " + (z[1] - bs), xc, Y(bs) + 14, {s:15, w:800, c:dk ? "#ffe2bf" : "#7a4a10"}); }); }); ctx.restore(); }
    }
    function coef2(n){ return n > 1 ? n + " " : ""; }
    /* chaleur : ondes qui s'élèvent du métal */
    function onde(ctx, pr, v, h, T, xr, yt){ D.raw(ctx, function(){ for (var i = -1; i <= 1; i++){ var x = v.cx + i * v.sc * 2.9, y = v.cy + v.sc * 0.4 - ((T * 34 + i * 17) % 50), P = []; for (var j = 0; j <= 14; j++) P.push([x + Math.sin(j * 0.9) * 4, y - j * 2.6]); ctx.save(); ctx.globalAlpha = 0.75 * h; D.line(ctx, P, "#e0701a", 2.6); ctx.restore(); } }); }
    /* cis et trans à leur vraie taille : sphères de van der Waals en transparence, distance H···H */
    function duel(ctx, x0, x1, y0, y1, al, t, mob, dk){ var md = (x0 + x1) / 2; D.raw(ctx, function(){ D.line(ctx, [[md, y0 + 14], [md, y1 - 14]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.16)", 1.4); });
      Q.r.forEach(function(r, h){ var a0 = h ? md : x0, a1 = h ? x1 : md, v = {a:0.0 + 0.12 * Math.sin(st.T * 0.5), b:1.25 + (V.b - 0.4) * 0.6, o:[0, 0, h ? 0 : -0.75]}, sc = Math.min((a1 - a0 - 10) / 6.9, 40), S0 = M.at(r.q, 0), gr = X.u(t, 0.2, 1.0), ds = X.u(t, 1.1, 1.6), cl = h ? COL[2] : COL[1]; v.sc = sc; v.cx = (a0 + a1) / 2; v.cy = y0 + 130; ctx.save(); ctx.globalAlpha = al; var ex = [];
        if (gr > 0) r.me.forEach(function(j){ [j].concat(M.nb(r.m, j).filter(function(q){ return r.m.e[q] === "H"; })).forEach(function(q){ var p = M.pr(v, r.m.P[q]), R = M.EL[r.m.e[q]][2] * sc * p.s * gr, choc = !h && (q === r.a || q === r.b); ex.push({z:p.z - 0.6, f:function(){ ctx.globalAlpha = al * 0.32; ctx.fillStyle = choc ? "#e0554a" : dk ? "#7f93b3" : "#8fa6c6"; ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 6.2832); ctx.fill(); ctx.globalAlpha = al * 0.75; ctx.strokeStyle = choc ? "#c8372d" : dk ? "#9db0cf" : "#6d86aa"; ctx.lineWidth = choc ? 1.8 : 1; ctx.stroke(); }}); }); });
        var pr = M.draw(ctx, v, S0, {ex:ex, al:al, orb:false}); ctx.globalAlpha = al * ds; if (ds > 0){ var pa = pr[r.a], pb = pr[r.b], c1 = h ? D.INK : D.RED; D.line(ctx, [[pa.x, pa.y], [pb.x, pb.y]], c1, 2, h ? [5, 4] : null); [pa, pb].forEach(function(p){ D.raw(ctx, function(){ ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(p.x, p.y, 2.6, 0, 6.2832); ctx.fill(); }); }); txt(ctx, ["H···H ≈ " + X.fx(r.d / 10, 1) + " nm"], v.cx, y1 - 46, 16, a1 - a0 - 16, {c:h ? D.GREEN : D.RED}); txt(ctx, h ? ["loin : pas de gêne"] : ["moins que 2 × 0,12 nm : gêne", "< 0,24 nm : gêne"], v.cx, y1 - 23, 14, a1 - a0 - 16, {c:D.MUT, w:700}); }
        ctx.globalAlpha = al; txt(ctx, [h ? "trans" : "cis"], v.cx, y0 + 22, 17, 120, {c:cl}); ctx.restore(); }); }
    prep(); k.draw(render); st.run();
  }
});

/* ---------- 3. Stéréochimie de l'addition : les deux voies en 3D, puis les deux produits qu'on essaie de superposer (refonte vague 7, 26/12/2026) ---------- */
/* S = symétrie qui donne la seconde voie ; X = 1 : on superpose en échangeant les deux carbones ; méso : les deux coïncident */
var ST = {
  cis:{n:"cis-but-2-ène", id:"cb2", num:["C2", "C3"], anti:{S:[-1, 1, 1], X:1, rac:1, su:"CH₃ tombe sur H"}, syn:{S:[-1, -1, 1], rac:0, plan:0}, nom:{anti:"2,3-dibromobutane", syn:"butane-2,3-diol"}},
  trans:{n:"trans-but-2-ène", id:"tb2", num:["C2", "C3"], anti:{S:[-1, 1, -1], rac:0, plan:1}, syn:{S:[1, -1, 1], rac:1, su:"CH₃ tombe sur H"}, nom:{anti:"2,3-dibromobutane", syn:"butane-2,3-diol"}},
  cy:{n:"cyclohexène", id:"ch", num:["C1", "C2"], anti:{S:[-1, 1, 1], rac:1, su:"Br tombe sur H"}, syn:{S:[-1, -1, 1], rac:0}, nom:{anti:"trans-1,2-dibromocyclohexane", syn:"cis-cyclohexane-1,2-diol"}}
};
/* descripteurs R/S lus sur les positions 3D : X > carbone voisin porteur de X > carbone alkyle > H */
function descr(q){ var F = q.F[q.F.length - 1], P = F.P; return [0, 1].map(function(c){ var N = M.nb(F, c), o = 1 - c, x = N.filter(function(j){ return q.e[j] === "Br" || q.e[j] === "O"; })[0], h = N.filter(function(j){ return q.e[j] === "H"; })[0], a = N.filter(function(j){ return j !== o && q.e[j] === "C"; })[0]; return M.rs(P, c, [x, o, a, h]); }); }

SFA.sim({
  id:"uc-c09-stereochimie-addition", ch:"c09", tag:"Stéréospécificité",
  titre:"Addition syn ou anti : méso ou racémique ?",
  resume:"Br₂ (anti, par l’ion bromonium) ou OsO₄ (syn) sur un alcène cis ou trans, en 3D : les deux voies côte à côte, puis les deux produits qu’on essaie de superposer.",
  but:"L’alcène est plan : le réactif arrive par une de ses deux faces. Regarde les deux voies possibles se dérouler en 3D, puis les deux produits glisser l’un sur l’autre : s’ils coïncident, c’est une seule molécule (méso) ; sinon, ce sont deux énantiomères (racémique). Glisse sur les molécules pour les tourner, change d’alcène et de mode d’addition.",
  aRetenir:"Alcène cis + addition anti → racémique (R,R + S,S) ; trans + anti → méso (R,S). Alcène cis + addition syn → méso ; trans + syn → racémique. La réaction est stéréospécifique : l’alcène (Z ou E) détermine le stéréoisomère. Un mélange racémique est optiquement inactif (ee = 0) ; un méso aussi (plan de symétrie interne).",
  piege:"Dire que « méso = racémique » : le méso est UNE molécule achirale, le racémique est un mélange 50/50 de deux énantiomères. Un excès énantiomérique demande un réactif ou un catalyseur chiral : sans cela, les deux voies ont la même énergie d’activation, donc 50 % chacune et ee = 0.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var V = {a:0.12, b:0.42}, Q = null, CA = "#6b4fc0", CB = "#0b7a86";
    var st = banc(k, {fin:function(){ return Q ? Q.T : 10; }, hold:3.4, cas:[["cis", "anti"], ["trans", "anti"], ["cis", "syn"]], pose:function(z){ al.set(z[0]); mo.set(z[1]); pt.set(50); prep(); }});
    var al = k.seg("Alcène", [["cis", "cis-but-2-ène"], ["trans", "trans-but-2-ène"], ["cy", "cyclohexène"]], "cis", chg);
    var mo = k.seg("Addition", [["anti", "anti (Br₂)"], ["syn", "syn (OsO₄ ou KMnO₄ froid : diol)"]], "anti", chg);
    st.mk();
    var pt = k.slider("Part des molécules qui suivent la voie de gauche", 0, 100, 5, 50, "%", function(){ st.stop(); if (st.t < Q.s1){ st.t = Q.s1 + 0.2; } });
    var ro = k.readouts(["Produit", "Pouvoir rotatoire", "Excès énantiomérique (ee)"]), nt = k.note("", "");
    function chg(){ st.stop(); prep(); st.go(); }
    function prep(){ var z = ST[al.value], m = mo.value, g = z[m], anti = m === "anti"; Q = {z:z, m:m, g:g, anti:anti}; var q0 = M.get(z.id + m, function(){ return anti ? M.R.br2(z.id, 1) : M.R.oso4(z.id, 1, {hel:1}); }); Q.q = [q0, M.get(z.id + m + "b", function(){ return M.sym(q0, g.S); })]; Q.d = Q.q.map(descr); var F0 = Q.q[0].F[q0.F.length - 1], F1 = Q.q[1].F[q0.F.length - 1], rg = q0.F[0].ring, r0 = q0.El, r1 = g.X ? q0.Nu : r0; function ctr(P){ var s = [0, 0, 0]; rg.forEach(function(j){ s = M.add(s, M.mul(P[j], 1 / 6)); }); return P.concat([s]); } var A0 = rg ? ctr(F0.P) : F0.P, A1 = rg ? ctr(F1.P) : F1.P; if (rg) r0 = r1 = F0.P.length;   /* cycle : on superpose les deux C et le centre du cycle */
      Q.cal = M.cale(A1, g.X ? [1, 0, r1] : [0, 1, r1], A0, [0, 1, r0]);
      Q.vu = 0; Q.K = anti ? [[0, 0], [1.2, 1], [2.2, 1], [3.1, 2], [4.7, 2], [5.5, 3], [6.1, 4], [6.7, 4], [7.5, 5]] : [[0, 0], [1.1, 0.35], [2.4, 1], [3.3, 1], [4.3, 2], [5.4, 2], [6.4, 3]];
      Q.sp = anti ? [3.9, 4.6] : [0.9, 1.6]; Q.tp = anti ? 7.5 : 6.4; Q.s0 = Q.tp + 1.4; Q.s1 = Q.s0 + 1.3; Q.T = Q.s1 + (g.plan != null ? 2.6 : 0.6); Q.pl = Q.s1 + 1.0; }
    function lab(i){ var d = Q.g.rac ? Q.d[i] : ["R", "S"], n = Q.z.num;   /* méso : R reçoit le plus petit numéro */ return "(" + n[0].slice(1) + d[0] + "," + n[1].slice(1) + d[1] + ")"; }
    gestes(c, st, V, {});
    function plan(ctx, v, P, al, col, tx, dy){ if (al < 0.02) return; var p = P.map(function(z){ return M.pr(v, z); }); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); p.forEach(function(z, i){ if (i) ctx.lineTo(z.x, z.y); else ctx.moveTo(z.x, z.y); }); ctx.closePath(); ctx.fillStyle = D.rgba(col, 0.13); ctx.fill(); ctx.strokeStyle = D.rgba(col, 0.55); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = st.t, z = Q.z, g = Q.g, anti = Q.anti, X1 = anti ? "Br₂" : "OsO₄";
      if (!st.tourne) V.a += (0.12 + 0.15 * Math.sin(st.T * 0.45) + (!g.rac && g.plan != null ? 0.38 * D.ease(X.u(t, Q.s1, Q.pl + 0.6)) : 0) - V.a) * Math.min(1, st.dt * 2);
      c.clear(); D.bg(ctx, W, H, 24);
      var f = tf(Q.K, t), sp = D.ease(X.u(t, Q.sp[0], Q.sp[1])), su = D.ease(X.u(t, Q.s0, Q.s1)), ok = t >= Q.s1, prod = t >= Q.tp - 0.05, fus = X.u(su, 0, 1);
      /* ---- bandeau ---- */
      var big, sm, bc = D.INK, chip = null, r = g.rac, nn = z.num;
      if (ok){ var ee = r ? Math.abs(2 * pt.value - 100) : 0; if (r){ big = ee === 0 ? "Racémique : (R,R) + (S,S)" : ee === 100 ? "Un seul énantiomère" : "Excès de " + lab(pt.value > 50 ? 0 : 1); bc = "#b3661a"; sm = ee === 0 ? ["addition " + Q.m + " : deux énantiomères, 50 % / 50 %", "deux énantiomères, 50/50"] : ["ee = " + ee + " % : il faut un réactif chiral", "ee = " + ee + " % : réactif chiral"]; } else { big = X.pick(ctx, ["Une seule molécule : méso (R,S)", "Méso (R,S) : une molécule", "Méso : une molécule"], mob ? 20 : 23, 800, W - 50); bc = D.GREEN; sm = ["addition " + Q.m + " : les deux voies donnent la même", "les deux voies donnent la même"]; } }
      else if (prod){ big = X.pick(ctx, ["Deux produits : identiques ?", "Produits identiques ?"], mob ? 21 : 24, 800, W - 50); sm = t < Q.s0 ? ["une voie donne " + lab(0) + ", l’autre " + lab(1), lab(0) + " et " + lab(1)] : ["on fait glisser l’un sur l’autre", "on les superpose"]; }
      else if (anti){ if (t >= 1.5 && t < 2.65){ big = "La liaison π attaque Br₂"; sm = ["Br₂ se polarise : Br δ+ du côté de l’alcène", "Br δ+ du côté de l’alcène"]; } else if (t < 2.65){ big = X.pick(ctx, [z.n + " + Br₂ → ?", z.n + " + Br₂"], mob ? 19 : 23, 800, W - 50); sm = ["quel stéréoisomère obtient-on ?"]; } else if (t < 4.7){ big = "Ion bromonium"; sm = ["Br⁺ relie les deux C et bloque la face du dessus", "Br⁺ bloque la face du dessus"]; } else { big = X.pick(ctx, ["Br⁻ attaque par-dessous : anti", "Br⁻ par-dessous : anti"], mob ? 21 : 24, 800, W - 50); sm = ["sur " + nn[1] + " ou sur " + nn[0] + " : autant de chances", "sur " + nn[1] + " ou " + nn[0] + ", au hasard"]; } }
      else { if (t >= 1.5 && t < 2.65){ big = X.pick(ctx, ["Par le dessus ou le dessous", "Dessus ou dessous"], mob ? 21 : 24, 800, W - 50); sm = ["les deux faces de l’alcène sont équivalentes", "les deux faces sont équivalentes"]; } else if (t < 2.65){ big = X.pick(ctx, [z.n + " + OsO₄ → ?", z.n + " + OsO₄"], mob ? 19 : 23, 800, W - 50); sm = ["deux faces : dessus ou dessous"]; } else if (t < 5.1){ big = X.pick(ctx, ["Les deux O du même côté : syn", "Deux O du même côté : syn"], mob ? 20 : 23, 800, W - 50); sm = ["OsO₄ se fixe d’un seul coup : ester cyclique", "ester cyclique d’osmium"]; } else { big = X.pick(ctx, ["L’eau libère le diol", "Diol"], 24, 800, W - 50); sm = ["l’osmium part, les deux OH restent en place", "les deux OH restent en place"]; } }
      X.head(ctx, W, [[maj(big), bc]], sm, chip, {sw:700, sc:D.INK});
      /* ---- scène ---- */
      var x0 = 10, x1 = W - 10, y0 = 90, y1 = 452, md = W / 2; D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      var dv = sp * (1 - su); if (dv > 0.02) D.raw(ctx, function(){ D.line(ctx, [[md, y0 + 14], [md, y1 - 14]], dk ? "rgba(150,180,230," + 0.3 * dv + ")" : "rgba(19,35,58," + 0.18 * dv + ")", 1.4, prod ? [6, 5] : null); });
      var v = {a:V.a, b:V.b, o:[0, 0, 0]}, hs = sp * (1 - su), RA = [D.lerp(x0 + 12, x0 + (mob ? 5 : 9), sp), y0 + 14, D.lerp(x1 - 12, md - (mob ? 3 : 7), hs), y1 - D.lerp(20, 62, Math.max(sp, su))], q = Q.q[0], last = q.F.length - 1, tw = !g.rac && g.plan ? D.ease(X.u(t, Q.pl, Q.pl + 1.1)) : 0;
      M.fit(q, v, RA, {from:1, max:mob ? 50 : 60, inc:function(z){ return z === "Nu" ? [q.Nu] : []; }}); if (t < (anti ? 3.2 : 6.4)){ var v1 = {a:V.a, b:V.b, o:[0, 0, 0]}; M.fit(q, v1, RA, {from:0, to:anti ? 2 : 1, sym:!anti, max:mob ? 50 : 60, inc:function(z){ return z === "pres" ? (anti ? [q.El, q.Nu] : [q.El, q.Nu, q.Os, q.Os + 1, q.Os + 2]) : []; }}); var uf = anti ? D.ease(X.u(t, 2.4, 3.2)) : D.ease(X.u(t, 5.4, 6.4)); ["sc", "cx", "cy"].forEach(function(z){ v[z] = D.lerp(v1[z], v[z], uf); }); }
      var up = D.ease(X.u(t, Q.tp - 0.4, Q.tp + 0.7)); if (up > 0){ var v3 = {a:V.a, b:V.b, o:[0, 0, 0]}; M.fit(q, v3, RA, {from:last, tp:0.2, bt:0.2, max:mob ? 50 : 60}); ["sc", "cx", "cy"].forEach(function(z){ v[z] = D.lerp(v[z], v3[z], up); }); }
      if (g.rac){ var kz = D.lerp(1, z.id === "ch" ? 0.92 : 0.84, su), mx0 = (RA[0] + RA[2]) / 2, my0 = (RA[1] + RA[3]) / 2; v.sc *= kz; v.cx = mx0 + (v.cx - mx0) * kz; v.cy = my0 + (v.cy - my0) * kz; } var cxA = v.cx, off = cxA - (RA[0] + RA[2]) / 2, cxB = D.lerp((md + 8 + x1 - 10) / 2 - off, cxA, su);
      var sA = M.at(q, f), sB = M.at(Q.q[1], f), qm = M.qax([0, 1, 0], -2 * V.a), qa = M.slerp(qm, Q.cal.q, su), to = M.mix(M.qrot(qm, Q.cal.m0), Q.cal.m1, su); sB.P = sB.P.map(function(p){ return M.add(M.qrot(qa, M.sub(p, Q.cal.m0)), to); }); if (tw){ var F = q.F[last]; M.turn(sA.P, M.side(F, 0, 1).filter(function(j){ return j !== 1; }), 0, 1, Math.PI * tw); }
      /* atomes qui ne coïncident pas */
      var hiA = null; if (su > 0.97 && r){ hiA = {}; var act = {}; act = M.nb(q.F[last], 0).concat(M.nb(q.F[last], 1)); act.forEach(function(j){ if (j < 2) return; var hit = sB.P.some(function(p, n){ return q.e[n] === q.e[j] && M.len(M.sub(p, sA.P[j])) < 0.5; }); if (!hit && (q.e[j] !== "C" || !q.F[0].ring || 1)) hiA[j] = D.RED; }); }
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      /* plan de la double liaison : ses deux faces */
      var pa = 1 - X.u(t, anti ? 2.3 : 3.4, anti ? 3 : 4), E = 1.75; [[v.cx, 1, 1], [cxB, X.u(sp, 0.3, 1), 0]].forEach(function(h){ if (pa * h[1] < 0.02) return; var vv = {a:h[2] ? V.a : -V.a, b:V.b, sc:v.sc, cx:h[0], cy:v.cy, o:[0, 0, 0]}; E = q.F[0].ring ? 2.2 : 1.75; ctx.save(); if (sp > 0.5){ ctx.beginPath(); ctx.rect(h[2] ? x0 : md, y0, md - x0, y1 - y0); ctx.clip(); } plan(ctx, vv, [[-E * 1.25, 0, -E], [E * 1.25, 0, -E], [E * 1.25, 0, E], [-E * 1.25, 0, E]], pa * h[1], "#5f7ea8"); ctx.restore(); });
      var pB = X.u(sp, 0.3, 0.95) * D.lerp(1, 0.55, su), show = sp > 0.02, clA = [x0 + 2, y0 + 2, D.lerp(x1, md, hs) - 2, y1 - 2], clB = [D.lerp(x0, md, hs) + 2, y0 + 2, x1 - 2, y1 - 2], na = 1 - X.u(f, last - 0.6, last), lb = {}; if (tw > 0 || (ok && !r)) pB *= 1 - X.u(t, Q.s1, Q.s1 + 0.4);
      var vB = {a:v.a, b:v.b, sc:v.sc, cx:cxB, cy:v.cy, o:[0, 0, 0]}, ex = []; if (!r && g.plan != null){ var pp = X.u(t, Q.pl + (g.plan ? 0.9 : 0), Q.pl + (g.plan ? 1.5 : 0.6)); if (pp > 0) ex.push({z:0.01, f:function(){ plan(ctx, v, [[0, -1.6, -1.8], [0, 1.6, -1.8], [0, 1.6, 1.8], [0, -1.6, 1.8]], pp, "#0f7a5c"); }}); }
      if (pB > 0.02 && show && su > 0) M.draw(ctx, vB, sB, {al:pB, clip:clB}); var pA = M.draw(ctx, v, sA, {num:nn, numA:na, clip:clA, hi:hiA, ex:ex}), pr2 = pB > 0.02 && show && su <= 0 ? M.draw(ctx, vB, sB, {al:pB, num:nn, numA:na, clip:clB}) : null;
      /* flèches courbes des électrons */
      if (anti){ var a1 = win(t, 1.2, 1.35, 2.5, 2.8); if (a1 > 0){ M.arc(ctx, M.pr(v, [0, 0.75, 0]), pA[q.El], 0.5, X.u(t, 1.25, 1.75), a1, pA[q.El].r + 2); M.arc(ctx, M.pm(pA[q.El], pA[q.Nu], 0.5), pA[q.Nu], -1.6, X.u(t, 1.6, 2.1), a1, pA[q.Nu].r + 1); }
        var a2 = win(t, 5.95, 6.1, 6.95, 7.2); if (a2 > 0) [[pA, Q.q[0], 1], [pr2, Q.q[1], -1]].forEach(function(h){ if (!h[0]) return; var p = h[0], n = h[1]; var d = M.dbl(ctx, p[n.Nu], p[n.y], a2); M.arc(ctx, d, p[n.y], -0.4 * h[2], X.u(t, 6.15, 6.6), a2, p[n.y].r + 1); M.arc(ctx, M.pm(p[n.y], p[n.El], 0.5), p[n.El], 0.7 * h[2], X.u(t, 6.4, 6.8), a2, p[n.El].r + 1); }); }
      /* descripteurs R et S près des carbones */
      if (prod){ var dp = X.u(t, Q.tp, Q.tp + 0.4); [[pA, 0, 1], [pr2, 1, 1]].forEach(function(h){ if (!h[0] || (h[1] === 0 && su > 0.02 && !(ok && !r) )) return; [0, 1].forEach(function(j){ var p = h[0][j]; if (h[0].some(function(w, n){ return n !== j && w.al > 0.3 && w.z > p.z && Math.hypot(w.x - p.x, w.y - p.y) < w.r + 2; })) return; ctx.save(); ctx.globalAlpha = dp; D.raw(ctx, function(){ D.T(ctx, Q.d[h[1]][j], p.x, p.y + 0.5, {s:Math.max(12, Math.min(16, p.r * 1.15)), w:800, c:"#ffffff"}); }); ctx.restore(); }); }); }
      ctx.restore();
      /* textes sous les molécules */
      var tx = X.u(sp, 0.7, 1) * (1 - X.u(su, 0, 0.3)), wd = md - x0 - 18, L1 = anti ? ["Br⁻ attaque " + nn[1], "Br⁻ attaque " + nn[0]] : ["par le dessus", "par le dessous"], L3 = anti ? ["Br⁻ sur " + nn[1], "Br⁻ sur " + nn[0]] : L1;
      if (!anti && t < 1.0){ ctx.save(); ctx.globalAlpha = 1 - X.u(t, 0.7, 1); var c1 = M.pr(v, [0, 2.1, 0]), c2 = M.pr(v, [0, -2.1, 0]); D.T(ctx, "face du dessus", W / 2, y0 + 24, {s:15, w:800, c:D.INK}); D.T(ctx, "face du dessous", W / 2, y1 - 24, {s:15, w:800, c:D.INK}); ctx.restore(); }
      if (tx > 0){ ctx.save(); ctx.globalAlpha = tx; [[(x0 + md) / 2, 0, CA], [(md + x1) / 2, 1, CB]].forEach(function(h){ if (!prod) txt(ctx, [L1[h[1]], L3[h[1]]], h[0], y1 - 34, 16, wd, {c:D.INK}); else { txt(ctx, [L1[h[1]], L3[h[1]]], h[0], y1 - 46, 14, wd, {c:D.MUT, w:700}); txt(ctx, [lab(h[1])], h[0], y1 - 22, 19, wd, {c:r ? (h[1] ? CB : CA) : D.GREEN}); } }); ctx.restore(); }
      if (su > 0.4){ ctx.save(); ctx.globalAlpha = X.u(su, 0.4, 0.9); if (!ok) txt(ctx, ["on superpose les deux produits"], W / 2, y1 - 34, 16, x1 - x0 - 30, {c:D.INK}); else if (r){ txt(ctx, [g.su + " : non superposables", "non superposables"], W / 2, y1 - 42, 17, x1 - x0 - 30, {c:D.RED}); txt(ctx, ["deux molécules différentes, images dans un miroir", "deux énantiomères"], W / 2, y1 - 20, 14, x1 - x0 - 30, {c:D.MUT, w:700}); } else { txt(ctx, ["elles coïncident : même molécule"], W / 2, y1 - 42, 17, x1 - x0 - 30, {c:D.GREEN}); txt(ctx, g.plan != null && t > Q.pl + (g.plan ? 0.9 : 0) ? ["plan de symétrie interne : achirale", "plan de symétrie : achirale"] : g.plan ? ["on tourne autour de C–C…"] : g.plan === 0 ? ["R d’un côté, S de l’autre"] : ["la chaise bascule sans cesse : achirale", "achirale en moyenne"], W / 2, y1 - 20, 14, x1 - x0 - 30, {c:D.MUT, w:700}); } ctx.restore(); }
      /* ---- cent molécules ---- */
      var by = 460, bb = 600; D.card(ctx, 10, by, W - 20, bb - by); var nA = Math.round(pt.value), n = Math.round(100 * X.u(t, Q.tp + 0.2, Q.s1)), cols = 25, sx = (W - 56) / cols, R1 = Math.min(5.6, sx * 0.4), gy = by + 46, ry = Math.min(15, sx + 1);
      D.T(ctx, "Sur 100 molécules", 24, by + 20, {s:15, w:800, a:"left", c:D.INK}); D.raw(ctx, function(){ for (var i = 0; i < 100; i++){ var cx = 28 + sx * (i % cols + 0.5), cy = gy + Math.floor(i / cols) * ry, on = i < n, isA = ((i * 61 + 7) % 100) < nA, co = !r ? "#0f7a5c" : isA ? CA : CB; ctx.beginPath(); ctx.arc(cx, cy, R1, 0, 6.2832); if (on){ ctx.fillStyle = dk ? D.nhex(co) : co; ctx.fill(); } else { ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(19,35,58,.2)"; ctx.lineWidth = 1.1; ctx.stroke(); } } });
      if (n >= 100){ var ly = bb - 20, ee2 = Math.abs(2 * nA - 100); if (r) segFit(ctx, [[nA + " " + lab(0), CA], [mob ? " · " : "   ·   ", D.MUT], [(100 - nA) + " " + lab(1), CB], [mob ? " · " : "   ·   ", D.MUT], ["ee = " + ee2 + " %", D.INK]], W / 2, ly, 16, W - 44); else segFit(ctx, [["100 " + lab(0) + " méso", D.GREEN], [mob ? " · " : "   ·   ", D.MUT], [mob ? "inactif" : "optiquement inactif", D.INK]], W / 2, ly, 16, W - 44); }
      /* lectures */
      var EE = Math.abs(2 * pt.value - 100), nom = z.nom[Q.m]; if (ok) Q.vu = 1; nom = ces(nom);
      lectures(st, ro, nt, [[Q.vu, r ? (EE === 0 ? nom + " racémique" : nom + ", ee = " + EE + " %") : nom + " méso"], [Q.vu, r ? (EE === 0 ? "nul (mélange 50/50)" : "non nul") : "nul (molécule achirale)"], [Q.vu, r ? EE + " %" : "sans objet"]], [Q.vu, (anti ? "<b>Addition anti :</b> l’ion bromonium bloque la face où Br s’est fixé ; Br⁻ arrive par la face opposée, sur l’un ou l’autre carbone. " : "<b>Addition syn :</b> OsO₄ apporte ses deux O ensemble, par la même face (dessus ou dessous) ; l’hydrolyse libère le diol sans toucher aux liaisons C–O. ") + (r ? "Les deux voies sont images l’une de l’autre dans un miroir : même énergie d’activation, donc 50 % de " + lab(0) + " et 50 % de " + lab(1) + "." + (EE ? " Un autre partage demande un réactif ou un catalyseur chiral : ici ee = |" + nA + " − " + (100 - nA) + "| = " + EE + " %." : "") : "Les deux voies donnent la même molécule, " + lab(0) + " : le partage entre les voies ne change rien. (On numérote la chaîne pour que le centre R ait le plus petit numéro.)") + (al.value === "cy" ? (anti ? " Les deux Br sont d’abord diaxiaux, puis la chaise peut basculer." : " Dans la chaise, un OH est axial et l’autre équatorial ; le basculement échange les deux : en moyenne, la molécule est achirale.") : ""), "<b>Deux voies, un ou deux produits ?</b> Suis les deux voies, puis regarde si les deux produits coïncident quand on les superpose."]);
    }
    prep(); k.draw(render); st.run();
  }
});

/* ---------- 4. Explorer les additions : prédire, puis voir la molécule se transformer (refonte vague 7, 26/12/2026) ---------- */
/* ---- données de l'exploration : noms des produits (Cb porte le nucléophile = « m », Ca = « a », après transposition = « t »), formules topologiques ---- */
var XN = {
  pr:{mBr:"2-bromopropane", aBr:"1-bromopropane", mOH:"propan-2-ol", aOH:"propan-1-ol", di:"1,2-dibromopropane", h:"propane"},
  b1:{mBr:"2-bromobutane", aBr:"1-bromobutane", mOH:"butan-2-ol", aOH:"butan-1-ol", di:"1,2-dibromobutane", h:"butane"},
  ib:{mBr:"2-bromo-2-méthylpropane", aBr:"1-bromo-2-méthylpropane", mOH:"2-méthylpropan-2-ol", aOH:"2-méthylpropan-1-ol", di:"1,2-dibromo-2-méthylpropane", h:"2-méthylpropane"},
  mb2:{mBr:"2-bromo-2-méthylbutane", aBr:"2-bromo-3-méthylbutane", mOH:"2-méthylbutan-2-ol", aOH:"3-méthylbutan-2-ol", di:"2,3-dibromo-2-méthylbutane", h:"2-méthylbutane"},
  mb1:{mBr:"2-bromo-3-méthylbutane", tBr:"2-bromo-2-méthylbutane", aBr:"1-bromo-3-méthylbutane", mOH:"3-méthylbutan-2-ol", tOH:"2-méthylbutan-2-ol", aOH:"3-méthylbutan-1-ol", di:"1,2-dibromo-3-méthylbutane", h:"2-méthylbutane"},
  dmb:{mBr:"3-bromo-2,2-diméthylbutane", tBr:"2-bromo-2,3-diméthylbutane", aBr:"1-bromo-3,3-diméthylbutane", mOH:"3,3-diméthylbutan-2-ol", tOH:"2,3-diméthylbutan-2-ol", aOH:"3,3-diméthylbutan-1-ol", di:"1,2-dibromo-3,3-diméthylbutane", h:"2,2-diméthylbutane"},
  cb2:{sy:1, mBr:"2-bromobutane", mOH:"butan-2-ol", di:"2,3-dibromobutane", dio:"butane-2,3-diol", h:"butane"},
  tb2:{sy:1, mBr:"2-bromobutane", mOH:"butan-2-ol", di:"2,3-dibromobutane", dio:"butane-2,3-diol", h:"butane"},
  ch:{sy:1, mBr:"bromocyclohexane", mOH:"cyclohexanol", di:"trans-1,2-dibromocyclohexane", cis:"cis-1,2-dibromocyclohexane", dio:"cyclohexane-1,2-diol", h:"cyclohexane"},
  mch:{mBr:"1-bromo-1-méthylcyclohexane", aBr:"1-bromo-2-méthylcyclohexane", mOH:"1-méthylcyclohexan-1-ol", aOH:"trans-2-méthylcyclohexan-1-ol", di:"trans-1,2-dibromo-1-méthylcyclohexane", cis:"cis-1,2-dibromo-1-méthylcyclohexane", h:"méthylcyclohexane"}
};
/* produits chiraux formés à partir de réactifs achiraux : racémiques */
var XR = {b1:["mBr", "mOH", "di"], pr:["di"], mb2:["aBr", "aOH", "di"], mb1:["mBr", "mOH", "di"], dmb:["mBr", "mOH", "di"], cb2:["mBr", "mOH", "di"], tb2:["mBr", "mOH"], ch:["di"], mch:["aBr", "aOH", "di"]};
/* squelettes : points (0 = Ca, 1 = Cb), liaisons [i, j] ; Ca=Cb double ; C3 = indice 2 pour les transpositions */
var XS = {
  pr:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25]], b:[[0, 1], [1, 2]]}, b1:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25], [2.6, -0.25]], b:[[0, 1], [1, 2], [2, 3]]},
  ib:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25], [0.87, -1.25]], b:[[0, 1], [1, 2], [1, 3]]}, mb2:{p:[[1.73, 0.25], [0.87, -0.25], [0, 0.25], [0.87, -1.25], [2.6, -0.25]], b:[[0, 1], [1, 2], [1, 3], [0, 4]]},
  mb1:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25], [2.6, -0.25], [1.73, 1.25]], b:[[0, 1], [1, 2], [2, 3], [2, 4]]}, dmb:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25], [2.6, -0.25], [1.73, 1.25], [2.6, 0.75]], b:[[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]]},
  dmbT:{p:[[0, 0.25], [0.87, -0.25], [1.73, 0.25], [2.6, -0.25], [1.73, 1.25], [0.87, -1.25]], b:[[0, 1], [1, 2], [2, 3], [2, 4], [1, 5]]},
  cb2:{p:[[0.5, -0.4], [1.5, -0.4], [0, 0.47], [2, 0.47]], b:[[0, 1], [0, 2], [1, 3]]}, tb2:{p:[[0.87, -0.25], [1.73, 0.25], [0, 0.25], [2.6, -0.25]], b:[[0, 1], [0, 2], [1, 3]]},
  ch:{p:[[0.5, -0.87], [-0.5, -0.87], [-1, 0], [-0.5, 0.87], [0.5, 0.87], [1, 0]], b:[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]}, mch:{p:[[0.5, -0.87], [-0.5, -0.87], [-1, 0], [-0.5, 0.87], [0.5, 0.87], [1, 0], [-1.37, -1.37]], b:[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6]]}
};
/* meilleure direction libre autour d'un point du squelette */
function libre(s, i, pris){ var A = pris ? pris.slice() : [], best = null; s.b.forEach(function(b){ var j = b[0] === i ? b[1] : b[1] === i ? b[0] : -1; if (j >= 0) A.push(Math.atan2(s.p[j][1] - s.p[i][1], s.p[j][0] - s.p[i][0])); }); for (var k = 0; k < 24; k++){ var a = -Math.PI / 2 + k * Math.PI / 12, m = 9; A.forEach(function(b){ var d = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); m = Math.min(m, d); }); if (!best || m > best[0] + 0.02) best = [m, a]; } return best[1]; }
/* substituants d'un produit : [[atome, texte, 0 plat | 1 coin plein | −1 hachuré], …] */
function subst(id, kind){ var X = kind.slice(1), t = kind.charAt(0); if (kind === "h" || kind === "ene") return []; if (kind === "di") return id === "ch" ? [[0, "Br", 1], [1, "Br", -1]] : id === "mch" ? [[0, "Br", 1], [1, "Br", -1]] : [[0, "Br", 0], [1, "Br", 0]]; if (kind === "cis") return [[0, "Br", 1], [1, "Br", 1]]; if (kind === "dio") return [[0, "OH", 0], [1, "OH", 0]];
  if (kind === "rac") return id === "cb2" ? [[0, "Br", 1], [1, "Br", -1]] : [[0, "Br", 1], [1, "Br", 1]]; if (kind === "meso") return id === "cb2" ? [[0, "Br", 1], [1, "Br", 1]] : [[0, "Br", 1], [1, "Br", -1]];
  if (id === "mch" && kind === "aOH") return [[0, "OH", 1], [1, "@6", -1]];   /* « @6 » : la liaison vers le point 6 (CH₃) est hachurée */ return [[t === "m" ? 1 : t === "a" ? 0 : 2, X, 0]]; }
/* réactifs */
var XQ = {
  hbr:{t:"HBr", l:"HBr", s:"HBr"}, h2o:{t:"H₂O / H⁺", l:"H₂O (H⁺)", s:"H₂O"}, br2:{t:"Br₂", l:"Br₂", s:"Br₂"}, rad:{t:"HBr + peroxydes (ROOR)", l:"HBr (ROOR)", s:"HBr"}, h2:{t:"H₂ / Pd", l:"H₂ (Pd)", s:"H₂"}, bh3:{t:"BH₃, puis H₂O₂ / HO⁻", l:"BH₃, puis H₂O₂", s:"BH₃"}, hg:{t:"Hg(OAc)₂ / H₂O, puis NaBH₄", l:"Hg(OAc)₂, H₂O", s:"Hg(OAc)₂"}
};
var XDEG = {pr:2, b1:2, ib:3, mb2:3, mb1:2, dmb:2, cb2:2, tb2:2, ch:2, mch:3};
/* issue d'une réaction : x = carbone de la suite 3D, k = produit formé, C = propositions, textes */
function issue(id, r){ var n = XN[id], sy = n.sy, tr = !!n.tBr, d = DEG[XDEG[id]], o = {}, X = r === "hbr" || r === "rad" ? "Br" : "OH", num = M.AL[id].num, N = function(k){ return n[k]; };
  if (r === "hbr" || r === "h2o"){ o.x = 0; o.k = tr ? "t" + X : "m" + X; o.C = sy ? ["m" + X, X === "Br" ? "di" : "dio"] : tr ? ["a" + X, "m" + X, "t" + X] : ["a" + X, "m" + X]; o.I = tr ? "carbocation secondaire, puis tertiaire" : "carbocation " + d; o.G = sy ? "sans objet : alcène symétrique" : tr ? "Markovnikov, puis transposition" : "Markovnikov : " + X + " sur " + num[1]; o.Z = "ni syn ni anti : le cation est plan"; o.P = X === "Br" ? "H⁺ se fixe pour donner le cation le plus stable, puis Br⁻ attaque ce cation." : "H⁺ se fixe pour donner le cation le plus stable, H₂O l’attaque, puis H⁺ est rendu."; if (tr) o.P += " Le cation secondaire voisin d’un carbone plus substitué se transpose en tertiaire (glissement d’un " + (id === "dmb" ? "CH₃" : "H") + ")."; }
  if (r === "rad"){ o.x = 0; o.k = sy ? "mBr" : "aBr"; o.C = sy ? ["mBr", "di"] : ["aBr", "mBr"]; o.I = "radical " + d; o.G = sy ? "sans objet : alcène symétrique" : "anti-Markovnikov : Br sur " + num[0]; o.Z = id === "mch" ? "mélange cis et trans" : "ni syn ni anti"; o.P = "Br· (et non H⁺) s’additionne en premier et forme le radical le plus stable ; H· est ensuite pris à HBr. Ce renversement ne marche qu’avec HBr, pas avec HCl ni HI."; }
  if (r === "br2"){ var cy = id === "ch" || id === "mch", b2 = id === "cb2" || id === "tb2"; o.x = 1; o.k = b2 ? (id === "cb2" ? "rac" : "meso") : "di"; o.C = cy ? ["di", "cis"] : b2 ? ["rac", "meso"] : ["mBr", "di"]; o.I = "ion bromonium ponté"; o.G = "sans objet : un Br sur chaque carbone"; o.Z = "addition anti"; o.P = "Br⁺ ponte les deux carbones, Br⁻ attaque par la face opposée : pas de cation libre, donc pas de transposition."; }
  if (r === "h2"){ o.x = 0; o.k = "h"; o.C = ["h", "mOH"]; o.I = "aucun ion : H liés au métal"; o.G = "sans objet : un H sur chaque carbone"; o.Z = "addition syn"; o.P = "H₂ se coupe sur le métal ; les deux H passent sur la face de l’alcène posée sur le métal."; }
  if (r === "bh3"){ o.x = 0; o.k = sy ? "mOH" : "aOH"; o.C = sy ? ["mOH", "dio"] : tr ? ["aOH", "mOH", "tOH"] : ["aOH", "mOH"]; o.I = "aucun ion : étape concertée"; o.G = sy ? "sans objet : alcène symétrique" : "anti-Markovnikov : OH sur " + num[0]; o.Z = "addition syn de H et de BH₂"; o.P = "B se fixe sur le carbone le moins encombré, H sur l’autre, en une seule étape et du même côté ; H₂O₂ / HO⁻ remplace ensuite B par OH, au même endroit. Pas de cation, donc pas de transposition."; }
  if (r === "hg"){ o.x = 1; o.k = "mOH"; o.C = sy ? ["mOH", "dio"] : tr ? ["aOH", "mOH", "tOH"] : ["aOH", "mOH"]; o.I = "ion mercurinium ponté"; o.G = sy ? "sans objet : alcène symétrique" : "Markovnikov : OH sur " + num[1]; o.Z = "OH et Hg en anti, puis H remplace Hg"; o.P = "Hg²⁺ ponte les deux carbones, H₂O attaque le plus substitué ; NaBH₄ remplace Hg par H. Pas de cation libre, donc pas de transposition."; }
  o.N = nomP(id, o.k); o.R = (XR[id] || []).indexOf(o.k) >= 0 || o.k === "rac"; return o; }
function nomP(id, k){ return k === "rac" || k === "meso" ? XN[id].di : XN[id][k] || (k === "dio" ? "diol" : ""); }
function nomC(id, k){ return k === "rac" ? "racémique" : k === "meso" ? "méso" : nomP(id, k); }
/* versions courtes, pour les écrans étroits */
var XCT = {"sans objet : un Br sur chaque carbone":"un Br sur chaque C", "sans objet : un H sur chaque carbone":"un H sur chaque C", "sans objet : alcène symétrique":"alcène symétrique", "Markovnikov, puis transposition":"Markov., puis transpos.", "carbocation secondaire, puis tertiaire":"cation 2°, puis 3°", "aucun ion : H liés au métal":"H liés au métal", "aucun ion : étape concertée":"étape concertée", "ni syn ni anti : le cation est plan":"ni syn ni anti", "OH et Hg en anti, puis H remplace Hg":"OH et Hg en anti", "addition syn de H et de BH₂":"addition syn (H, BH₂)", "anti-Markovnikov : OH sur C1":"anti-Markov. : OH sur C1", "anti-Markovnikov : OH sur C2":"anti-Markov. : OH sur C2", "anti-Markovnikov : OH sur C3":"anti-Markov. : OH sur C3", "anti-Markovnikov : Br sur C1":"anti-Markov. : Br sur C1", "anti-Markovnikov : Br sur C2":"anti-Markov. : Br sur C2", "anti-Markovnikov : Br sur C3":"anti-Markov. : Br sur C3"};
/* formule topologique dans une case ; ech = échelle maximale (px par liaison) */
function topo(ctx, id, kind, x, y, w, h, ech){ var s = XS[id === "dmb" && kind.charAt(0) === "t" ? "dmbT" : id], L = subst(id, kind), pr = {}, E = [], x0 = 9, x1 = -9, y0 = 9, y1 = -9, dk = D.dk(ctx), ink = D.INK, H = {};
  L.forEach(function(l){ if (l[1].charAt(0) === "@"){ H[l[0] + "," + l[1].slice(1)] = l[2]; return; } var a = libre(s, l[0], pr[l[0]]); (pr[l[0]] = pr[l[0]] || []).push(a); E.push([l[0], l[1], l[2], s.p[l[0]][0] + Math.cos(a), s.p[l[0]][1] + Math.sin(a), a]); });
  s.p.concat(E.map(function(e){ return [e[3] + (e[1].length > 1 ? 0.32 * Math.sign(Math.cos(e[5]) || 1) : 0), e[4] + 0.2 * Math.sin(e[5])]; })).forEach(function(p){ x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  var u = Math.min(ech || 26, (w - 14) / (x1 - x0 + 0.5), (h - 6) / (y1 - y0 + 0.5)), ox = x - (x0 + x1) / 2 * u, oy = y - (y0 + y1) / 2 * u, P = function(p){ return [ox + p[0] * u, oy + p[1] * u]; };
  function lien(a, b, m){ if (!m){ D.line(ctx, [a, b], ink, 2.2); return; } var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; if (m > 0){ ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + nx * 4, b[1] + ny * 4); ctx.lineTo(b[0] - nx * 4, b[1] - ny * 4); ctx.closePath(); ctx.fill(); } else for (var i = 1; i <= 6; i++){ var f = i / 6, k = 0.8 + 3.4 * f; D.line(ctx, [[a[0] + dx * f + nx * k, a[1] + dy * f + ny * k], [a[0] + dx * f - nx * k, a[1] + dy * f - ny * k]], ink, 1.5); } }
  s.b.forEach(function(b){ var a = P(s.p[b[0]]), c = P(s.p[b[1]]); lien(a, c, H[b[0] + "," + b[1]] || 0); if (kind === "ene" && b[0] === 0 && b[1] === 1){ var dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy), sg = s.p.length > 5 ? -1 : 1, nx = -dy / l * 4.5 * sg, ny = dx / l * 4.5 * sg; D.line(ctx, [[a[0] + dx * 0.12 + nx, a[1] + dy * 0.12 + ny], [a[0] + dx * 0.88 + nx, a[1] + dy * 0.88 + ny]], ink, 2.2); } });
  E.forEach(function(e){ var a = P(s.p[e[0]]), b = P([e[3], e[4]]), q = 0.72, c = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; lien(a, c, e[2]); D.T(ctx, e[1] === "OH" && Math.cos(e[5]) < -0.3 ? "HO" : e[1], b[0] + (e[1].length > 1 ? 4 * Math.sign(Math.round(Math.cos(e[5]) * 9)) : 0), b[1] + 1, {s:Math.max(12, Math.min(15, u * 0.62)), w:800, c:e[1] === "Br" ? (dk ? "#e79a72" : "#a9502c") : D.RED}); }); }

SFA.sim({
  id:"uc-c09-entraineur-additions", ch:"c09", tag:"Exploration",
  titre:"Explorer les additions : prévois le produit, puis regarde",
  resume:"Dix alcènes, sept réactifs : choisis, prévois ce qui va se former, puis regarde la molécule se transformer en 3D et lis la régiosélectivité et la stéréochimie.",
  but:"Choisis un alcène et un réactif. Avant de lancer la réaction, demande-toi ce qui va se former et touche ta prévision (elle n’est pas notée). La molécule se transforme alors en 3D : tu lis l’intermédiaire, la régiosélectivité et la stéréochimie au moment où elles se décident. Glisse sur la molécule pour la tourner.",
  aRetenir:"Avant de répondre, quatre questions : (1) y a-t-il un cation ? (2) une transposition est-elle possible ? (3) l’addition est-elle syn, anti, ou ni l’une ni l’autre ? (4) Markovnikov ou l’inverse ? HBr et H₂O/H⁺ : cation, Markovnikov. HBr + peroxydes et BH₃ : anti-Markovnikov. Br₂ : anti. H₂/Pd et BH₃ : syn. Hg(OAc)₂ : Markovnikov sans transposition.",
  piege:"Appliquer « Markovnikov » partout. Les peroxydes n’inversent que HBr. L’hydroboration et l’oxymercuration évitent les transpositions, l’hydratation acide non.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var V = {a:0.2, b:0.45}, Q = null, G = {tu:[]}, CY = "#1a5fa8";
    var st = banc(k, {fin:function(){ return Q ? Q.T : 10; }, hold:3.4, cas:[["pr", "bh3"], ["ch", "br2"], ["mch", "h2o"], ["pr", "rad"]], pose:function(z){ al.set(z[0]); re.set(z[1]); prep(); }});
    var al = k.select("Alcène", Object.keys(XN).map(function(z){ return [z, M.AL[z].n]; }), "pr", chg);
    var re = k.select("Réactif", Object.keys(XQ).map(function(z){ return [z, XQ[z].t]; }), "bh3", chg);
    k.button("Lancer la réaction ▶", function(){ st.stop(); st.t = Q.t0; st.play = true; Q.att = 0; }, true);
    st.mk();
    var ro = k.readouts(["Produit", "Intermédiaire", "Régiosélectivité", "Stéréochimie"]), nt = k.note("", "");
    /* après un choix : la réaction attend, le temps de prévoir */
    function chg(){ st.stop(); prep(); st.t = 0; st.play = true; Q.att = 1; }
    var DU = {pres:[1.0, 0.75], cation:[0.9, 1.1], aligne:[0.6, 0.7], transpose:[0.9, 0.8], Nu:[0.9, 0.7], produit:[0.9, 0], oxonium:[0.9, 0.3], base:[0.7, 0.6], pont:[0.9, 1.0], tour:[0.8, 0], H2pose:[0.8, 0.2], coupe:[0.6, 0.3], pose:[0.9, 0.4], un:[0.8, 0.1], deux:[0.8, 0.3], radical:[0.9, 1.1], borane:[1.0, 1.1], alcool:[0.7, 0.5]};
    function prep(){ var id = al.value, r = re.value, o = issue(id, r), q = M.get(id + r + o.x, function(){ return M.R[r](id, o.x); }), t = 1.6, K = [[0, 0], [1.6, 0.35]], A = {}; q.F.forEach(function(f, i){ if (!i) return; var d = DU[f.k] || [0.9, 0.4]; t += i === 1 ? 0.8 : d[0]; K.push([t, i]); A[f.k] = t; if (d[1]){ t += d[1]; K.push([t, i]); } });
      Q = {id:id, r:r, o:o, q:q, K:K, A:A, T:t + 0.3, t0:1.6, att:0, ch:null, d:[K[1], 0]}; var last = q.F.length - 1; Q.tI = A.cation || A.pont || A.radical || A.borane || A.coupe; Q.tP = A.produit;
      ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); nt.set("<b>Que va-t-il se former ?</b> Touche une des propositions du cadre, ou lance la réaction.", ""); st.nk = null; }
    gestes(c, st, V, {zone:function(p){ return G.tu.some(function(z){ return X.inBox(z, p); }) ? "tu" : "vue"; }, cur:function(p){ return G.tu.some(function(z){ return X.inBox(z, p); }) ? "pointer" : "grab"; }, tap:function(p, z){ G.tu.forEach(function(b, i){ if (X.inBox(b, p)){ Q.ch = i; if (st.t < Q.tP){ st.t = Math.max(st.t, Q.t0); st.play = true; Q.att = 0; } } }); }});
    var CAP = {
      pres:{hbr:["H⁺ arrive sur la liaison π", "HBr le lui apporte"], h2o:["H⁺ arrive sur la liaison π", "H₃O⁺ le lui apporte"], br2:["Br₂ approche et se polarise", "Br δ+ du côté de la liaison π"], rad:["Br· s’ajoute en premier", "un atome de brome, formé par ROOR"], bh3:[["B se place sur le C le moins encombré", "B va sur le C le moins encombré", "B sur le C le moins encombré"], "et H sur l’autre, en même temps"], hg:["Hg²⁺ approche de la liaison π", "(ici HgOAc⁺)"]},
      cation:["Carbocation", "orbitale vide, plan"], aligne:["Un voisin peut glisser", "avec ses deux électrons"], transpose:["Cation tertiaire", "la transposition stabilise le cation"], radical:["Radical", "un électron seul sur le carbone"], borane:["Alkylborane", "B et H du même côté : addition syn"], pont:{br2:["Ion bromonium", "la face du dessus est bloquée"], hg:["Ion mercurinium", "la face du dessus est bloquée"]}, tour:["Br⁻ attaque par-dessous", "face opposée au pont : anti"],
      Nu:{hbr:["Br⁻ attaque le cation", "un doublet vers l’orbitale vide"], h2o:["H₂O attaque le cation", "un doublet vers l’orbitale vide"], br2:["Br⁻ attaque par-dessous", "face opposée au pont : anti"], rad:["Le radical prend H à HBr", "un nouveau Br· repart : c’est une chaîne"], bh3:[["H₂O₂ / HO⁻ remplace B par OH", "OH remplace B"], "au même endroit, du même côté"], hg:["H₂O attaque par-dessous", "sur le C le plus substitué"]}, oxonium:["L’oxygène porte la charge +", "il va perdre H⁺"], base:["H₂O reprend un H⁺", "le catalyseur est rendu"], alcool:["NaBH₄ remplace Hg par H", "l’OH ne bouge plus"], H2pose:["H₂ se pose sur le métal", "Pd, Pt ou Ni"], coupe:["H₂ se coupe en deux H", "chacun lié au métal"], pose:["L’alcène se couche à plat", "sa liaison π contre le métal"], un:["Un premier H passe sur C=C", "par la face du métal"], deux:["Le second H, même face", "addition syn"]};
    function cap(key){ var z = CAP[key]; return z ? (z.length ? z : z[Q.r]) || ["", ""] : ["", ""]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), o = Q.o, q = Q.q, last = q.F.length - 1, w = W - 50; if (Q.att && st.t > Q.t0){ st.t = Q.t0; st.play = false; } var t = st.t, fin = t >= Q.tP - 0.1, deb = t <= Q.t0 + 0.02, f = tf(Q.K, t), nx = Math.min(last, Math.ceil(f - 0.02)), ky = q.F[nx].k; if (ky === "produit") ky = q.F[last - 1].k;
      if (st.demo.on || st.dt && Q.att && !st.zone) V.a += (0.2 + 0.16 * Math.sin(st.T * 0.5) - V.a) * Math.min(1, st.dt * 1.2);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var nm = M.AL[Q.id].n, big, sm, bc = D.INK, ss = {sw:700, sc:D.INK, mn:13}, nf = o.N;
      if (fin){ big = X.pick(ctx, [nf], mob ? 17 : 20, 800, w); bc = D.GREEN; var ch = Q.ch != null ? o.C[Q.ch] : null; sm = ch && ch !== o.k ? ["tu prévoyais : " + nomC(Q.id, ch), "prévu : " + nomC(Q.id, ch)] : ch ? ["c’est ce que tu prévoyais" + (o.R ? " ; racémique" : o.k === "meso" ? " ; méso" : "")] : [o.R ? "racémique : autant de R que de S" : o.k === "meso" ? "méso : une seule molécule, achirale" : o.k === "h" ? "un seul produit" : "produit majoritaire"]; }
      else if (deb){ big = X.pick(ctx, [nm + " + " + XQ[Q.r].l, nm + " + " + XQ[Q.r].s], mob ? 18 : 20, 800, w); sm = ["que va-t-il se former ?"]; }
      else { var C = cap(ky); big = X.pick(ctx, Array.isArray(C[0]) ? C[0] : [C[0]], mob ? 19 : 22, 800, w); sm = [C[1]]; if (ky === "cation") big = "Carbocation " + DEG[XDEG[Q.id]]; if (ky === "radical") big = "Radical " + DEG[XDEG[Q.id]]; }
      X.head(ctx, W, [[maj(big), bc]], sm, null, ss);
      /* ---- scène ---- */
      var x0 = 10, x1 = W - 10, y0 = 90, y1 = 366; D.card(ctx, x0, y0, x1 - x0, y1 - y0); ctx.save(); D.rr(ctx, x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2, 11); ctx.clip();
      var v = {a:V.a, b:V.b, o:[0, 0, 0]}, R = [x0 + 14, y0 + 20, x1 - 14, y1 - 14], ex = [], sur = q.sur, S0 = M.at(q, f), nu = q.Nu, hf = 1;
      if (sur){ v.o = [0, 0.7 + 0.8 * X.u(f, last - 1, last), S0.q.F[0].ring ? -0.8 : 0]; v.sc = Math.min((x1 - x0) / 9.4, 42); v.cx = W / 2; v.cy = y0 + (y1 - y0) * 0.52; ex = M.metal(ctx, v, q.ys - 0.75, 2, 2, 1); }
      else { /* cadrage image clé par image clé : la caméra suit la réaction */
        var vis = function(z){ var L = []; q.F.forEach(function(g){ if (g.k !== z || z === "loin" || z === "tour" || z === "aligne" || z === "transpose" || (z === "produit" && Q.r !== "h2o")) return; q.e.forEach(function(e, i){ if (i >= q.n0 && !(g.al && g.al[i] === 0) && !(z === "cation" && e !== "H") && !(z === "pont" && i === q.Nu)) L.push(i); }); }); return L; }, i0 = Math.min(last - 1, Math.floor(f)), v1 = {a:V.a, b:V.b, o:[0, 0, 0]}, uf = D.clamp(f - i0, 0, 1), mxs = mob ? 46 : 54; M.fit(q, v, R, {from:i0, to:i0, max:mxs, inc:vis}); M.fit(q, v1, R, {from:i0 + 1, to:i0 + 1, max:mxs, inc:vis}); ["sc", "cx", "cy"].forEach(function(z){ v[z] = D.lerp(v[z], v1[z], uf); }); }
      var lb = {}; if (q.H != null) lb[q.H] = "H"; if (sur) q.Hs.forEach(function(p){ lb[p[0]] = lb[p[1]] = "H"; });
      var pr = M.draw(ctx, v, S0, {clip:[x0 + 2, y0 + 2, x1 - 2, y1 - 2], num:M.AL[Q.id].num, lab:lb, ex:ex, numA:sur && f > 2.4 ? 1 - X.u(f, 2.4, 3) : 1});
      /* flèches courbes : π vers l'électrophile, doublet vers le carbone attaqué */
      var A = Q.A, el = q.El != null ? q.El : q.H; if (Q.r !== "rad" && !sur && A.pres){ var a1 = win(t, A.pres - 0.1, A.pres + 0.05, A.pres + 0.75, A.pres + 1.05); if (a1 > 0) M.arc(ctx, M.pr(v, [0, 0.72, 0]), pr[el], 0.45, X.u(t, A.pres, A.pres + 0.55), a1, pr[el].r + 2); if (a1 > 0 && (Q.r === "hbr" || Q.r === "h2o" || Q.r === "br2")) M.arc(ctx, M.pm(pr[el], pr[nu], 0.45), pr[nu], -2.2, X.u(t, A.pres + 0.25, A.pres + 0.75), a1, pr[nu].r + 1); if (a1 > 0 && Q.r === "bh3") M.arc(ctx, M.pm(pr[q.El], pr[q.H], 0.5), pr[q.y], -0.4, X.u(t, A.pres + 0.25, A.pres + 0.75), a1, pr[q.y].r + 1); }
      if (Q.r !== "rad" && Q.r !== "bh3" && !sur && A.Nu){ var a2 = win(t, A.Nu - 0.25, A.Nu - 0.05, A.Nu + 0.7, A.Nu + 1.0), cb = q.C != null ? q.C : q.y; if (a2 > 0){ var pd = M.dbl(ctx, pr[nu], pr[cb], a2); M.arc(ctx, pd, pr[cb], 0.35, X.u(t, A.Nu, A.Nu + 0.45), a2, pr[cb].r + 2); } }
      if (A.aligne){ var a3 = win(t, A.aligne, A.aligne + 0.15, A.aligne + 0.75, A.aligne + 1.05); if (a3 > 0) M.arc(ctx, M.pm(pr[q.c3], pr[q.mig], 0.62), pr[1], 0.55, X.u(t, A.aligne + 0.05, A.aligne + 0.55), a3, pr[1].r + 2); }
      if (A.oxonium && Q.r === "h2o"){ var a4 = win(t, A.base - 0.2, A.base, A.base + 0.6, A.base + 0.9); if (a4 > 0){ var p2 = M.dbl(ctx, pr[q.W], pr[q.hp], a4); M.arc(ctx, p2, pr[q.hp], 0.5, X.u(t, A.base, A.base + 0.4), a4, pr[q.hp].r + 1); } }
      if (sur) D.T(ctx, "métal (Pd)", x0 + 12, y1 - 16, {s:14, w:700, a:"left", c:D.INK, halo:X.halo(ctx), hw:4});
      if (Q.r === "hg" && pr[q.El].al > 0.5) D.T(ctx, "HgOAc", pr[q.El].x - 22, Math.max(y0 + 12, pr[q.El].y - pr[q.El].r - 9), {s:13, w:800, c:D.MUT, halo:X.halo(ctx)});
      ctx.restore();
      /* ---- propositions et lecture ---- */
      var by = 374, bb = 600, n = o.C.length, gp = 8, tw = (W - 20 - gp * (n - 1)) / n, zf = D.ease(X.u(t, Q.tP - 0.1, Q.tP + 0.35)), th = 134; G.tu = [];
      o.C.forEach(function(kd, i){ var x = 10 + i * (tw + gp), y = by, me = Q.ch === i, bon = kd === o.k, dim = fin && !bon ? 1 - 0.55 * zf : 1; G.tu.push([x, y, x + tw, y + th]); ctx.save(); ctx.globalAlpha = dim; D.card(ctx, x, y, tw, th); var sc = me ? CY : fin && bon ? D.GREEN : null; if (sc){ ctx.save(); if (fin && bon && !me) ctx.globalAlpha = zf; ctx.strokeStyle = fin && bon ? D.GREEN : sc; ctx.lineWidth = 2.6; D.rr(ctx, x + 1.5, y + 1.5, tw - 3, th - 3, 11); ctx.stroke(); ctx.restore(); }
        var dbl = kd === "rac"; topo(ctx, Q.id, kd, x + tw / 2, y + 47, tw - 6, 82, mob ? 27 : 32); var L = coupeNom(ctx, nomC(Q.id, kd), tw - 12, 13); L.forEach(function(s, j){ txt(ctx, [s], x + tw / 2, y + (L.length > 2 ? 92 : L.length > 1 ? 97 : 104) + j * (L.length > 2 ? 14 : 15), 13, tw - 10, {c:D.INK}); }); if (me) txt(ctx, ["ta prévision"], x + tw / 2, y + th - 9, 12, tw - 10, {c:CY}); ctx.restore(); });
      var cy = by + th + 7; D.card(ctx, 10, cy, W - 20, bb - cy); var LI = [["Intermédiaire", o.I, t >= Q.tI - 0.05], ["Régiosélectivité", o.G, fin], ["Stéréochimie", o.Z, fin]]; LI.forEach(function(z, i){ var y = cy + 17 + i * 25.5, xl = 24, wl = D.tw(ctx, "Régiosélectivité", 13, 700) + (mob ? 9 : 14); D.T(ctx, z[0], xl, y, {s:13, w:700, a:"left", c:D.MUT}); var x = xl + wl; if (z[2]) txt(ctx, [z[1], XCT[z[1]] || z[1]], x, y, 15, W - 22 - x, {a:"left", c:D.INK}); else D.T(ctx, "?", x, y, {s:15, w:800, a:"left", c:D.MUT}); });
      if (fin && st.nk !== "p"){ st.nk = "p"; ro.set(0, ces(o.N) + (o.R ? " (racémique)" : o.k === "meso" ? " (méso)" : "")); ro.set(1, o.I); ro.set(2, o.G); ro.set(3, o.Z); nt.set("<b>" + maj(nm) + " + " + XQ[Q.r].t + " → " + o.N + (o.R ? " (racémique)" : o.k === "meso" ? " (méso)" : "") + ".</b> " + o.P, "ok"); }
    }
    /* nom coupé en deux ou trois lignes, après un trait d'union ou devant la racine (« ~ » : trait d'union ajouté seulement si on coupe là) */
    function coupeNom(ctx, s, mw, z){ if (D.tw(ctx, s, z, 800) <= mw) return [s]; var P = s.replace(/-/g, "-|").replace(/([a-zé])(butan|propan|cyclohex)/g, "$1~|$2").split("|"), n = P.length, best = null; function J(a, b){ var t = P.slice(a, b).join(""); return t.slice(0, -1).replace(/~/g, "") + (t.slice(-1) === "~" ? (b < n ? "-" : "") : t.slice(-1)); } function essai(L){ var m = Math.max.apply(null, L.map(function(q){ return D.tw(ctx, q, z, 800); })); if (!best || m < best[0]) best = [m, L]; }
      for (var i = 1; i < n; i++) essai([J(0, i), J(i, n)]); if (best && best[0] > mw * 1.09){ best = null; for (i = 1; i < n - 1; i++) for (var j = i + 1; j < n; j++) essai([J(0, i), J(i, j), J(j, n)]); } return best ? best[1] : [s]; }
    prep(); k.draw(render); st.run();
  }
});

/* ---------- 5. Indice d'iode : I₂ se fixe sur les C=C, l'excès est dosé en retour (refonte vague 7, 26/12/2026) ---------- */
/* triglycérides homogènes : M (g/mol), d = C=C par molécule, dc = C=C par chaîne */
var TG = {sat:{n:"tripalmitine", M:807.32, d:0, dc:0, ch:"16:0"}, ole:{n:"trioléine", M:885.43, d:3, dc:1, ch:"18:1"}, lin:{n:"trilinoléine", M:879.38, d:6, dc:2, ch:"18:2"}, lnc:{n:"trilinolénine", M:873.33, d:9, dc:3, ch:"18:3"}}, TK = ["sat", "ole", "lin", "lnc"], MI2 = 253.81;
var GR = {beurre:{n:"beurre", de:"de matière grasse du beurre", ds:"du beurre", f:[67, 29, 3, 1]}, coco:{n:"coco", de:"d’huile de coco", ds:"de l’huile de coco", f:[92, 6, 2, 0]}, olive:{n:"olive", de:"d’huile d’olive", ds:"de l’huile d’olive", f:[15, 75, 9, 1]}, tournesol:{n:"tournesol", de:"d’huile de tournesol", ds:"de l’huile de tournesol", f:[10, 25, 64, 1]}, lin:{n:"lin", de:"d’huile de lin", ds:"de l’huile de lin", f:[10, 20, 15, 55]}};
/* dosage : prise 0,200 g, I₂ versé 25,00 mL à 0,1000 mol/L (2,5000 mmol), thiosulfate 0,1000 mol/L, lecture au centième de mL */
var DO = {m:0.2, n0:2.5, c:0.1};
function huile(w){ var t = w[0] + w[1] + w[2] + w[3], f = t > 0 ? w.map(function(x){ return x / t; }) : [1, 0, 0, 0], cc = 0, nt = 0; TK.forEach(function(z, i){ cc += f[i] * 100 / TG[z].M * TG[z].d; nt += f[i] * 100 / TG[z].M; });   /* mol pour 100 g */
  var fx0 = cc / 100 * DO.m * 1000, V = Math.round((DO.n0 - fx0) * 2 / DO.c * 100) / 100, re = V * DO.c / 2, fi = DO.n0 - re; return {f:f, cc:cc, tg:cc / nt, H2:cc * 0.0821 * 298, V:V, re:re, fi:fi, iv:fi / 1000 * MI2 / DO.m * 100}; }
/* dix chaînes représentatives : arrondi au plus fort reste */
function dixChaines(f){ var a = f.map(function(x){ return Math.floor(x * 10 + 1e-9); }), r = f.map(function(x, i){ return [x * 10 - a[i], i]; }).sort(function(p, q){ return q[0] - p[0]; }), s = a[0] + a[1] + a[2] + a[3], L = []; for (var k = 0; s < 10; k++, s++) a[r[k % 4][1]]++; a.forEach(function(n, i){ for (var j = 0; j < n; j++) L.push(i); }); return L; }
function erlen(ctx, x, yb, h, rb, rn, f, col, plume, bar){ var dk = D.dk(ctx), yt = yb - h, yc = yt + h * 0.26, ys = yb - 3 - (yb - yc - 6) * f, rr = 9;
  function lg(y){ return y <= yc ? rn : D.lerp(rn, rb, (y - yc) / (yb - yc)); }
  function path(){ ctx.beginPath(); ctx.moveTo(x - rn - 3, yt - 1); ctx.lineTo(x - rn, yt + 3); ctx.lineTo(x - rn, yc - 5); ctx.quadraticCurveTo(x - rn, yc, x - rn - 3, yc + 6); ctx.lineTo(x - rb + 2, yb - rr); ctx.quadraticCurveTo(x - rb - 2, yb, x - rb + rr, yb); ctx.lineTo(x + rb - rr, yb); ctx.quadraticCurveTo(x + rb + 2, yb, x + rb - 2, yb - rr); ctx.lineTo(x + rn + 3, yc + 6); ctx.quadraticCurveTo(x + rn, yc, x + rn, yc - 5); ctx.lineTo(x + rn, yt + 3); ctx.lineTo(x + rn + 3, yt - 1); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(240,246,252,.75)"; ctx.fill(); ctx.clip(); var w = lg(ys);
    ctx.fillStyle = "rgba(" + col.join(",") + "," + (dk ? 0.78 : 0.92) + ")"; ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    if (plume && plume.a > 0.01){ var g = D.rad(ctx, x, ys + 5, 1, w * 0.62, [[0, D.rgba(plume.c, 0.75 * plume.a)], [0.5, D.rgba(plume.c, 0.3 * plume.a)], [1, D.rgba(plume.c, 0)]]); ctx.fillStyle = g; ctx.fillRect(x - w, ys, 2 * w, yb - ys); }
    ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(10,40,80,.16)"], [0.18, "rgba(255,255,255,.12)"], [0.75, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.14)"]]); ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x - w - 2, ys - 0.6, 2 * w + 4, 1.6);
    /* barreau aimanté qui tourne au fond */
    var bw = 5 + 13 * Math.abs(Math.cos(bar)); ctx.fillStyle = "#f7f9fb"; D.rr(ctx, x - bw, yb - 10, 2 * bw, 6, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rn - 6, yc + 18); ctx.lineTo(x - rb + 13, yb - 18); ctx.stroke(); });
  return ys; }
/* pipette jaugée : ampoule et pointe ; (x, y1) = bas de la pointe, lv = liquide restant */
function pipette(ctx, x, y0, y1, lv, col){ var dk = D.dk(ctx), ym = y0 + (y1 - y0) * 0.42, h = 17, w = 10; function p(){ ctx.beginPath(); ctx.moveTo(x - 2.6, y0); ctx.lineTo(x - 2.6, ym - h); ctx.quadraticCurveTo(x - w, ym - h + 4, x - w, ym - h + 13); ctx.lineTo(x - w, ym + h - 13); ctx.quadraticCurveTo(x - w, ym + h - 4, x - 2.6, ym + h); ctx.lineTo(x - 2, y1 - 6); ctx.lineTo(x - 1, y1); ctx.lineTo(x + 1, y1); ctx.lineTo(x + 2, y1 - 6); ctx.lineTo(x + 2.6, ym + h); ctx.quadraticCurveTo(x + w, ym + h - 4, x + w, ym + h - 13); ctx.lineTo(x + w, ym - h + 13); ctx.quadraticCurveTo(x + w, ym - h + 4, x + 2.6, ym - h); ctx.lineTo(x + 2.6, y0); }
  D.raw(ctx, function(){ ctx.save(); p(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(170,200,240,.14)" : "rgba(226,236,247,.85)"; ctx.fill(); ctx.clip(); ctx.fillStyle = col; var yl = D.lerp(y1, ym - h - 6, lv); ctx.fillRect(x - w, yl, 2 * w, y1 - yl); ctx.restore(); p(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke(); }); }
/* couleur de la solution : w = fraction de l'I₂ encore libre ; jaune pâle (huile) → violet (I₂) */
function violet(w){ var a = [247, 240, 206], b = [104, 40, 150], u = Math.pow(D.clamp(w, 0, 1), 0.62); return a.map(function(v, i){ return Math.round(v + (b[i] - v) * u); }); }

SFA.sim({
  id:"uc-c09-indice-iode", ch:"c09", tag:"Lipides",
  titre:"Indice d’iode : mesurer l’insaturation d’une huile",
  resume:"I₂ se fixe sur les C=C des acides gras, sa couleur pâlit, puis l’iode restant est dosé au thiosulfate : l’indice d’iode du beurre, de l’olive, du tournesol et du lin.",
  but:"On verse un excès connu d’I₂ sur 0,200 g d’huile : chaque C=C en fixe un, la solution pâlit. Le thiosulfate dose ensuite l’I₂ qui reste, et la différence donne l’indice d’iode (g de I₂ fixés par 100 g de matière grasse). Choisis une graisse ou compose la tienne, puis compare la couleur, le nombre de C=C et l’indice.",
  aRetenir:"I₂ s’additionne sur C=C comme Br₂ : 1 mol de I₂ par mole de C=C. Indice d’iode = 100 × n(C=C) × M(I₂)/M(graisse) (par 100 g). Trioléine ≈ 86 ; trilinoléine ≈ 173 ; trilinolénine ≈ 262. Les huiles liquides (insaturées) ont un indice élevé ; les graisses solides (saturées), un indice faible.",
  piege:"Compter les C=C par triglycéride (3 chaînes !) : la trioléine a 3 C=C, pas 1. Confondre indice d’iode (g I₂/100 g) et quantité de matière. Oublier que I₂ + 2 S₂O₃²⁻ : il faut diviser par deux la quantité de thiosulfate. Modèle simplifié : on ignore les chaînes autres que ces 4 types et les isomères trans.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var Q = null, V0 = {a:0, b:0}, VI = "#7b3fa8", T1 = 1.7, T2 = 5.0, T3 = 5.7, T4 = 8.5, L1 = 8.7, L2 = 9.7, L3 = 10.7, TC = 12.9;
    var st = banc(k, {av:"Avancement de l’expérience", fin:function(){ return 14.2; }, hold:3.2, cas:["olive", "lin", "beurre", "tournesol"], pose:function(z){ pr.set(z); GR[z].f.forEach(function(x, i){ sl[i].set(x); }); prep(); }});
    var pr = k.select("Matière grasse", [["olive", "huile d’olive"], ["tournesol", "huile de tournesol"], ["lin", "huile de lin"], ["beurre", "beurre (matière grasse)"], ["coco", "huile de coco"], ["", "personnalisée"]], "olive", function(v){ st.stop(); if (GR[v]) GR[v].f.forEach(function(x, i){ sl[i].set(x); }); prep(); st.go(); });
    var sl = [["Saturés (tripalmitine)", 15], ["Trioléine (C18:1)", 75], ["Trilinoléine (C18:2)", 9], ["Trilinolénine (C18:3)", 1]].map(function(z){ return k.slider(z[0], 0, 100, 1, z[1], "%", function(){ st.stop(); pr.set(""); prep(); st.t = 14.2; st.play = false; }); });
    st.mk();
    var ro = k.readouts(["Indice d’iode", "C=C par triglycéride (moyenne)", "C=C pour 100 g", "H₂ pour tout hydrogéner 100 g (25 °C, 1 atm)"]), nt = k.note("", "");
    function prep(){ var w = sl.map(function(s){ return s.value; }), tot = w[0] + w[1] + w[2] + w[3], h = huile(w), g = GR[pr.value]; Q = {h:h, g:g, L:dixChaines(h.f), n:g ? g.n : "ton mélange", de:g ? g.de : "de matière grasse"}; Q.nc = Q.L.reduce(function(a, i){ return a + TG[TK[i]].dc; }, 0); Q.sp = Q.L.map(function(i){ return TK[i]; });
      if (tot <= 0){ ["—", "—", "—", "—"].forEach(function(z, i){ ro.set(i, z); }); st.lu = null; nt.set("Mets au moins un composant : pour l’instant, la scène montre une graisse entièrement saturée.", "warn"); return; }
      Q.R = [S.fmt(h.iv, 1) + " g I₂/100 g", X.fx(h.tg, 1), S.fmt(h.cc * 1000, 0) + " mmol", X.fx(h.H2, 2) + " L"]; Q.vu = 0;
      Q.N = ("<b>" + (h.iv < 50 ? "Graisse très saturée, solide ou pâteuse à température ambiante." : h.iv < 100 ? "Huile surtout mono-insaturée (type olive, indice ≈ 75 à 90)." : h.iv < 150 ? "Huile riche en acide linoléique (type tournesol)." : "Huile siccative, très insaturée : elle s’oxyde et durcit à l’air (type lin).") + "</b> Composition ramenée à 100 % : " + TK.map(function(z, i){ return TG[z].n + " " + S.fmt(h.f[i] * 100, 0) + " %"; }).join(", ") + ". Au laboratoire, on verse plutôt ICl (réactif de Wijs), plus rapide que I₂, on laisse réagir à l’abri de la lumière, on fait un essai à blanc, et l’empois d’amidon rend la fin du dosage plus nette ; l’indice s’exprime toujours en I₂."); }
    c.pointer(function(type, p){ if (type === "down"){ var h = G.mini && G.mini.filter(function(z){ return X.inBox(z.b, p); })[0]; st.stop(); if (h){ pr.set(h.id); GR[h.id].f.forEach(function(x, i){ sl[i].set(x); }); prep(); st.t = 14.2; st.play = false; } } else if (type === "move") c.cv.style.cursor = G.mini && G.mini.some(function(z){ return X.inBox(z.b, p); }) ? "pointer" : "default"; });
    var G = {};
    /* une chaîne : zigzag vertical, C=C cis qui la coude ; u[i] = avancement de l'addition sur la i-ème C=C ; renvoie les places des I */
    function chaine(ctx, x, y0, dy, ax, dc, n, u, rI, al, lt, cwd){ var sn = 1, P = [], db = dc === 0 ? [] : dc === 1 ? [9] : dc === 2 ? [9, 12] : [9, 12, 15], sg = 1, th = cwd < 32 ? 0.13 : 0.18, dir = db.length % 2 ? 1 : 1, xx = 0, i, j, out = [], dk = D.dk(ctx), tilt = db.length ? th * (1 - u[0]) : 0;
      for (i = 1; i <= n; i++){ var k = db.indexOf(i), ko = db.indexOf(i - 1), e = ko >= 0 ? u[ko] : 0; if (i > 1){ if (ko >= 0) sg = sg * D.lerp(1, -1, e); else sg = -sg; xx += dy * Math.tan(tilt) * (ko >= 0 ? 0 : 1); } P.push([xx + sg * ax, y0 + (i - 1) * dy, sg]); if (k >= 0){ sn = -sn; tilt = sn * th * (1 - (k + 1 < u.length ? Math.max(u[k], u[k + 1]) : u[k])); } }
      /* centre la chaîne sur sa colonne */
      var a = 1e9, b = -1e9; P.forEach(function(p){ a = Math.min(a, p[0]); b = Math.max(b, p[0]); }); var sh = x - (a + b) / 2; P.forEach(function(p){ p[0] += sh; });
      var g = ctx.globalAlpha; ctx.globalAlpha = g * al; for (i = 1; i < n; i++){ j = db.indexOf(i); if (j < 0) D.line(ctx, [P[i - 1], P[i]], dk ? "#a8b4c7" : "#4a5568", lt); }
      db.forEach(function(d, q){ var A = P[d - 1], B = P[d], w = 1 - u[q]; D.line(ctx, [A, B], w > 0.5 ? "#d9731a" : dk ? "#a8b4c7" : "#4a5568", lt); if (w > 0.02){ var s = A[2] > 0 ? -1 : 1; ctx.save(); ctx.globalAlpha *= w; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(255,170,90,.35)" : "rgba(255,170,80,.38)"; ctx.lineWidth = lt * 3.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0] + s * 2, A[1]); ctx.lineTo(B[0] + s * 2, B[1]); ctx.stroke(); }); D.line(ctx, [A, B], "#d9731a", lt); D.line(ctx, [[A[0] + s * lt * 1.8, A[1] + 1], [B[0] + s * lt * 1.8, B[1] - 1]], "#d9731a", lt); ctx.restore(); }
        var kA = A[2] >= 0 ? 1 : -1; out.push([[A[0] + kA * (rI + 1.4), A[1]], [B[0] - kA * (rI + 1.4), B[1]], A, B]); });
      /* tête : liaison ester vers le glycérol */
      D.raw(ctx, function(){ D.ball(ctx, P[0][0], P[0][1], lt * 1.5, "#d63a2f"); }); ctx.globalAlpha = g; return out; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = st.t, h = Q.h, HL = X.halo(ctx), w0 = W - 50; c.clear(); D.bg(ctx, W, H, 24);
      var pour = X.u(t, 0.25, 1.5), fixe = D.ease(X.u(t, T1 + 0.3, T2)), nf = h.fi * fixe, V = h.V * D.clamp((t - T3) / (T4 - T3), 0, 1), res = Math.max(0, DO.n0 * pour - nf - V * DO.c / 2), eq = t >= T4, bur = X.u(t, T2, T2 + 0.5), rep = t >= L3;
      if (rep) Q.vu = 1; if (Q.R) lectures(st, ro, nt, Q.R.map(function(z){ return [Q.vu, z]; }), [Q.vu, Q.N, "<b>Dosage en retour.</b> On connaît l’I₂ versé ; le thiosulfate dose celui qui reste ; la différence s’est fixée sur les C=C. L’indice d’iode est la masse de I₂ fixée par 100 g de matière grasse."]);
      /* ---- bandeau ---- */
      var big, sm, bc = D.INK, chip = null, ivs = S.fmt(Math.round(h.iv), 0); if (t < T1){ big = X.pick(ctx, ["Combien de C=C " + (Q.g ? (Q.g.n === "beurre" ? "dans le beurre ?" : "dans l’huile ?") : "?"), "Combien de C=C ?"], 23, 800, w0); sm = ["on verse un excès connu de I₂ sur 0,200 g", "excès connu de I₂ sur 0,200 g"]; }
      else if (t < T2 + 0.1){ big = Q.nc ? "I₂ se fixe sur les C=C" : "Aucune C=C : I₂ reste libre"; if (D.tw(ctx, big, 21, 800) > w0) big = "Aucune C=C ici"; bc = VI; sm = ["une molécule de I₂ par C=C : la couleur pâlit", "un I₂ par C=C : la couleur pâlit"]; }
      else if (!eq){ big = "Thiosulfate : " + X.fx(V, 2) + " mL"; sm = ["il consomme l’I₂ resté libre, jusqu’à l’incolore", "il consomme l’I₂ resté libre"]; }
      else if (!rep){ big = X.pick(ctx, ["Incolore à V = " + X.fx(h.V, 2) + " mL", "Incolore : " + X.fx(h.V, 2) + " mL"], mob ? 19 : 23, 800, w0); sm = ["plus aucun I₂ libre : on calcule ce qui s’est fixé", "on calcule l’I₂ fixé"]; }
      else { big = "Indice d’iode = " + ivs; bc = VI; sm = t < TC ? [ivs + " g de I₂ fixés par 100 g " + Q.de, ivs + " g de I₂ pour 100 g"] : ["plus il y a de C=C, plus l’indice est grand", "plus de C=C, indice plus grand"]; if (!mob) chip = {t:Q.n, c:VI}; }
      X.head(ctx, W, [[big, bc]], sm, chip, {sw:700, sc:D.INK});
      /* ---- verrerie ---- */
      var y0 = 90, y1 = 306; D.card(ctx, 10, y0, W - 20, y1 - y0); var bx = mob ? 74 : 104, yE = y1 - 16, hE = 104, rB = mob ? 46 : 52, rn = 13; X.bench(ctx, 22, bx + rB + 20, yE + 1.5); D.shadow(ctx, bx, yE + 3, rB + 6, 4, 0.22);
      var fr = res / DO.n0, niv = 0.24 + 0.2 * pour + 0.3 * V / 50, ys = erlen(ctx, bx, yE, hE, rB, rn, niv, pour < 0.02 ? [246, 222, 130] : violet(fr), pour > 0 && pour < 1 ? {a:0.8, c:VI} : t > T3 && !eq ? {a:0.55, c:"#f7f0ce"} : null, st.T * 9), yP = yE - hE + 6;
      if (t < T1 + 0.45){ ctx.save(); ctx.globalAlpha = 1 - X.u(t, T1, T1 + 0.4); pipette(ctx, bx, y0 + 8, yP - 2, 1 - pour, VI); if (pour > 0 && pour < 1) X.drops(ctx, bx, yP, ys, st.T, VI, 3); ctx.restore(); }
      if (bur > 0){ ctx.save(); ctx.globalAlpha = bur; X.burette(ctx, bx, y0 + 8, yP - 2, 1 - V / 50, dk ? "rgba(170,205,240,.55)" : "rgba(150,190,228,.75)", t > T3 && !eq); if (t > T3 && !eq) X.drops(ctx, bx, yP, ys, st.T, "#9dbfe2", 3); ctx.restore(); }
      /* bilan de l'iode */
      var gx = bx + rB + (mob ? 14 : 34), gw = W - 24 - gx, by = y0 + 52, bh = 24; txt(ctx, ["I₂ versé : 2,5000 mmol"], gx, y0 + 22, mob ? 14 : 16, gw, {a:"left", c:D.INK}); var un = gw / DO.n0, wF = nf * un, wR = res * un, wT = V * DO.c / 2 * un;
      D.raw(ctx, function(){ D.rr(ctx, gx, by, gw, bh, 6); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "#22324a" : "#e8ecf2"; ctx.fillRect(gx, by, gw, bh); ctx.fillStyle = "#e08a1e"; ctx.fillRect(gx, by, wF, bh); ctx.fillStyle = VI; ctx.fillRect(gx + wF, by, wR, bh); ctx.fillStyle = dk ? "#6f9ccb" : "#9dbfe2"; ctx.fillRect(gx + wF + wR, by, wT, bh); ctx.restore(); });
      var LG = [["fixé sur C=C", "#c46f10", t > T1 + 0.3 && h.fi > 0], ["encore libre", VI, pour > 0 && !eq], ["dosé par S₂O₃²⁻", dk ? "#8fbbe8" : "#2f6ea8", t > T3]], ly = by + bh + 18; LG.forEach(function(z, i){ var y = ly + i * 20; ctx.save(); ctx.globalAlpha = z[2] ? 1 : 0.28; D.raw(ctx, function(){ ctx.fillStyle = z[1]; D.rr(ctx, gx, y - 5, 11, 11, 3); ctx.fill(); }); txt(ctx, [z[0]], gx + 18, y + 1, 14, gw - 18, {a:"left", c:D.INK}); ctx.restore(); });
      if (t > T2){ ctx.save(); ctx.globalAlpha = bur; txt(ctx, ["I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻"], gx, y1 - 46, 15, gw, {a:"left", c:D.INK, w:700}); txt(ctx, ["S₂O₃²⁻ 0,1000 mol/L : " + X.fx(V, 2) + " mL", "S₂O₃²⁻ : " + X.fx(V, 2) + " mL"], gx, y1 - 22, 15, gw, {a:"left", c:"#2f6ea8"}); ctx.restore(); }
      else { ctx.save(); ctx.globalAlpha = 1 - X.u(t, T2 - 0.4, T2); txt(ctx, ["25,00 mL à 0,1000 mol/L", "25,00 mL, 0,1000 mol/L"], gx, y1 - 46, 15, gw, {a:"left", c:VI, w:700}); txt(ctx, ["sur 0,200 g " + Q.de, "sur 0,200 g"], gx, y1 - 22, 15, gw, {a:"left", c:D.INK, w:700}); ctx.restore(); }
      /* ---- dix chaînes d'acides gras ---- */
      var gd = 1 - D.ease(X.u(t, T2, T2 + 0.55)), cy = 314, cb = D.lerp(488, 602, gd), L = Q.L, mg = mob ? 25 : 32, cw = (W - 2 * mg) / 10, dy = (cb - cy - 62 - 20 * gd) / 17, ax = Math.min(dy * 0.56, cw * 0.13), rI = Math.min(cw * 0.15, dy * 0.8), y2 = cy + 38, lt = D.lerp(2.2, 3.1, gd), nI = 0; D.card(ctx, 10, cy, W - 20, cb - cy); var kC = 0, tot = Q.nc, ps = [];
      L.forEach(function(q, i){ var z = TG[TK[q]], n = q === 0 ? 16 : 18, u = []; for (var j = 0; j < z.dc; j++, kC++){ var a = T1 + 0.4 + (T2 - T1 - 1.1) * ((kC * 7) % Math.max(1, tot)) / Math.max(1, tot); if (tot % 7 === 0) a = T1 + 0.4 + (T2 - T1 - 1.1) * ((kC * 5) % tot) / tot; u.push([X.u(t, a + 0.45, a + 0.75), X.u(t, a, a + 0.5), kC]); } var x = mg + cw * (i + 0.5), pI = chaine(ctx, x, y2, dy, ax, z.dc, n, u.map(function(e){ return e[0]; }), rI, 1, lt, cw); pI.forEach(function(e, j){ ps.push([e, u[j], x]); }); D.T(ctx, z.ch, x, cb - 12 - 20 * gd, {s:mob ? 11 : 12.5, w:700, c:q ? "#a85a10" : D.MUT}); });
      ps.forEach(function(q){ var e = q[0], u = q[1]; if (u[1] <= 0) return; var mA = [(e[2][0] + e[3][0]) / 2, (e[2][1] + e[3][1]) / 2], s0 = [D.clamp(q[2] + (X.hs(u[2], 3) - 0.5) * 60, 34, W - 34), cy + 32], f = D.ease(u[1]), g = u[0], pc = [D.lerp(s0[0], mA[0] + rI + 5, f), D.lerp(s0[1], mA[1], f)], i1 = [pc[0], pc[1] - rI * 0.85], i2 = [pc[0], pc[1] + rI * 0.85], A = [D.lerp(i1[0], e[0][0], g), D.lerp(i1[1], e[0][1], g)], B = [D.lerp(i2[0], e[1][0], g), D.lerp(i2[1], e[1][1], g)]; if (g >= 1) nI++; ctx.save(); ctx.globalAlpha = X.u(u[1], 0, 0.3); D.raw(ctx, function(){ [A, B].forEach(function(p){ M.ball(ctx, p[0], p[1], rI, VI); }); }); ctx.restore(); });
      if (gd > 0.76){ ctx.save(); ctx.globalAlpha = X.u(gd, 0.75, 1); txt(ctx, ["18:1 = 18 carbones, 1 C=C ; en rouge, le lien vers le glycérol", "18:1 = 18 carbones et 1 C=C"], W / 2, cb - 11, 13, W - 44, {c:D.MUT, w:700}); ctx.restore(); }
      var tc = tot ? nI + " / " + tot + " C=C occupées" : "aucune C=C", tq = X.pick(ctx, ["10 chaînes d’acides gras", "10 chaînes grasses", "10 chaînes"], 14, 800, W - 58 - D.tw(ctx, tot ? "21 / 21 C=C occupées" : tc, 14, 800)); D.T(ctx, tq, 22, cy + 17, {s:14, w:800, a:"left", c:D.INK, halo:HL}); D.T(ctx, tc, W - 22, cy + 17, {s:14, w:800, a:"right", c:tot && nI === tot ? VI : "#c46f10", halo:HL});
      /* ---- calcul, puis comparaison ---- */
      var z0 = 496, z1 = 602, cp = D.ease(X.u(t, TC - 0.3, TC + 0.2)); G.mini = null; if (gd < 1){ ctx.save(); ctx.globalAlpha = X.u(1 - gd, 0.6, 1); D.card(ctx, 10, z0, W - 20, z1 - z0); ctx.restore(); }
      if (cp < 0.45 && gd < 0.1){ ctx.save(); ctx.globalAlpha = (1 - X.u(cp, 0, 0.45)) * X.u(1 - gd, 0.9, 1); var LL = [["libre : ½ × 0,1000 × " + X.fx(h.V, 2) + " = " + X.fx(h.re, 4) + " mmol", L1], ["fixé : 2,5000 − " + X.fx(h.re, 4) + " = " + X.fx(h.fi, 4) + " mmol", L2], ["indice : " + X.fx(h.fi, 4) + "·10⁻³ × 253,81 ÷ 0,200 × 100 = " + X.fx(h.iv, 1), L3]]; LL.forEach(function(q, i){ var a = X.u(t, q[1], q[1] + 0.3), y = z0 + 23 + i * 29.5; if (a > 0){ ctx.save(); ctx.globalAlpha *= a; txt(ctx, [q[0], q[0].replace("indice : ", "")], 24, y, 16, W - 48, {a:"left", c:i === 2 ? VI : D.INK}); ctx.restore(); } else if (i === 0 || t < q[1] && t >= LL[i - 1][1]) D.T(ctx, ["I₂ resté libre : ?", "I₂ fixé : ?", "indice d’iode : ?"][i], 24, y, {s:15, w:700, a:"left", c:D.MUT}); }); ctx.restore(); }
      if (cp > 0.55){ ctx.save(); ctx.globalAlpha = X.u(cp, 0.55, 1); var K = ["coco", "beurre", "olive", "tournesol", "lin"], mw = (W - 24) / 5; if (cp > 0.9) G.mini = []; K.forEach(function(z, i){ var g = GR[z], hh = huile(g.f), x = 12 + mw * (i + 0.5), on = Q.g === g; if (cp > 0.9) G.mini.push({id:z, b:[12 + mw * i, z0, 12 + mw * (i + 1), z1]}); if (on) D.raw(ctx, function(){ D.rr(ctx, x - mw / 2 + 2, z0 + 4, mw - 4, z1 - z0 - 8, 9); ctx.fillStyle = dk ? "rgba(170,120,220,.18)" : "rgba(123,63,168,.09)"; ctx.fill(); }); mini(ctx, x, z0 + 56, violet((DO.n0 - hh.fi) / DO.n0)); D.T(ctx, S.fmt(Math.round(hh.iv), 0), x, z0 + 72, {s:18, w:800, c:on ? VI : D.INK}); D.T(ctx, g.n, x, z0 + 92, {s:mob ? 12 : 14, w:700, c:on ? VI : D.MUT}); }); ctx.restore(); }
    }
    /* petit erlenmeyer de comparaison (couleur après fixation, même dose d'I₂) */
    function mini(ctx, x, yb, col){ var dk = D.dk(ctx); D.raw(ctx, function(){ function p(){ ctx.beginPath(); ctx.moveTo(x - 5, yb - 44); ctx.lineTo(x - 5, yb - 32); ctx.lineTo(x - 19, yb - 5); ctx.quadraticCurveTo(x - 20, yb, x - 15, yb); ctx.lineTo(x + 15, yb); ctx.quadraticCurveTo(x + 20, yb, x + 19, yb - 5); ctx.lineTo(x + 5, yb - 32); ctx.lineTo(x + 5, yb - 44); } ctx.save(); p(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(240,246,252,.75)"; ctx.fill(); ctx.clip(); ctx.fillStyle = "rgb(" + col.join(",") + ")"; ctx.fillRect(x - 22, yb - 20, 44, 22); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(x - 22, yb - 20.5, 44, 1.3); ctx.restore(); p(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.stroke(); }); }
    prep(); k.draw(render); st.run();
  }
});

})();
