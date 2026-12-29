/* SFA · scène animée de la page chimie/proprietes-colligatives/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; bloc privé de ce fichier */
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
/* aides de dessin (vague 7, décembre 2026) : nombres, bandeau, verrerie, loupe, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(LABC);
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
    var m12 = X.mn * 12 / 11, ss = Math.max(m12, mob ? 13 : 14), sw = o.sw || 600; if (o.ss) ss = o.ss; var t = X.pick(ctx, small, o.fx ? ss : Math.max(m12, ss - 2), sw, W - 46);   /* version choisie pour rester à 12 px au moins à l'écran */ while (ss > m12 && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(m12, ss - 0.5); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.5);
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
/* ---- déroulement commun du lot OD : horloge, démo en boucle, avancement, textes, couleurs ---- */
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
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function lectures(st, ro, nt, V, N){ var k = V.map(function(v){ return v[0] ? v[1] : "—"; }), n = N[0] ? N[1] : N[2], c = k.join("|") + "|" + n; if (st.lu === c) return; st.lu = c; k.forEach(function(v, i){ ro.set(i, v); }); nt.set(n, N[0] ? N[3] || "" : ""); }
function para(ctx, t, x, y, mw, s, o){ var w = [], l = "", L = []; o = o || {}; String(t).replace(/ (?=[:;?!»])/g, "\u00a0").split(" ").forEach(function(q){ if (D.tw(ctx, q, s, o.w || 700) <= mw){ w.push(q); return; } q.replace(/-/g, "-\u0002").split("\u0002").forEach(function(z, i){ w.push(i ? "\u0001" + z : z); }); }); w.forEach(function(q){ var col = q.charAt(0) === "\u0001"; if (col) q = q.slice(1); var z = l ? l + (col ? "" : " ") + q : q; if (D.tw(ctx, z, s, o.w || 700) > mw && l){ L.push(l); l = q; } else l = z; }); L.push(l); L.forEach(function(q, i){ D.T(ctx, q, x, y + i * (s + 4), {s:s, w:o.w || 700, c:o.c || D.INK, a:o.a || "left", halo:o.halo}); }); return y + L.length * (s + 4); }
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
D.T0 = D.T; D.tw0 = D.tw; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
function propre(L){ function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
/* scénario : étapes {d (durée), …} ; at(t) donne l'étape, son numéro et le temps u écoulé dedans */
function scen(L){ var t = 0; L.forEach(function(s){ s.t0 = t; t += s.d; s.t1 = t; }); L.T = t; L.at = function(t){ var i = 0; while (i < L.length - 1 && t >= L[i].t1) i++; return {i:i, s:L[i], u:t - L[i].t0}; }; return L; }
/* graduations « rondes » : pas 1, 2 ou 5 × 10ⁿ, n intervalles au plus */
function pas125(span, n){ var r = span / n, p = Math.pow(10, Math.floor(Math.log(r) / Math.LN10 + 1e-9)), m = r / p; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * p; }
function grad(a, b, n){ var s = pas125(b - a, n), d = Math.max(0, -Math.floor(Math.log(s) / Math.LN10 + 1e-9)), T = [], v; for (v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) T.push([v, X.fx(+v.toFixed(d), d)]); return T; }
/* bandeau : première version du gros titre qui tient à la largeur mesurée ; big = [texte, …] ou [[segments], …] */
function tete(ctx, W, big, sm, c, chip){ var mob = W < 420, s = mob ? 20 : 25, mx = W - 50 - (chip ? D.tagW(ctx, chip.t, {s:mob ? 12 : 13}) + 14 : 0), B = big.map(function(q){ return typeof q === "string" ? [[q, c || D.INK]] : q; }), i = 0; while (i < B.length - 1 && X.segW(ctx, B[i], s) > mx) i++; return X.head(ctx, W, B[i], sm, chip, {sw:700, sc:D.INK}); }
function haz(i, s){ return X.hs(i, s); }
/* ---------- un globule rouge en coupe dans trois solutions : l'eau suit Π = i·C·R·T, le globule gonfle et éclate, garde sa forme, ou se plisse ---------- */
/* valeurs de la page : intérieur ≈ 0,30 osmol/L, bande isotonique ± 0,02, éclatement du dessin quand le volume dépasse 1,65 fois celui du départ (≈ 0,18 osmol/L), R = 0,0821 L·atm/(mol·K) */
var RA = 0.0821, OC = 0.30, TOL = 0.02, LYS = 1.65, MNA = 22.99 + 35.45;
var SO = {NaCl:{n:"NaCl", i:2, ions:[["Na⁺", "#6a45b5", "+"], ["Cl⁻", "#1f8a5f", "−"]]}, glucose:{n:"glucose", i:1, ions:[["glucose", "#1f8a5f", ""]]}, uree:{n:"urée", i:1, passe:true, ions:[["urée", "#12999f", ""]]}, CaCl2:{n:"CaCl₂", i:3, ions:[["Ca²⁺", "#1a5fa8", "2+"], ["Cl⁻", "#1f8a5f", "−"], ["Cl⁻", "#1f8a5f", "−"]]}, KBr:{n:"KBr", i:2, ions:[["K⁺", "#6a45b5", "+"], ["Br⁻", "#b8620a", "−"]]}};
/* forme du globule : profil biconcave d'Evans et Fung (µm) au repos, sphère quand le volume atteint LYS fois celui du départ ; z(ρ) = ½ cos(πs)·(C0 + C2ρ² + C4ρ⁴), ρ = sin(πs) */
var FO = (function(){ var A = {R:3.91, c:[0.81, 7.83, -4.39]}, B; function vol(f){ var v = 0, n = 300; for (var i = 0; i < n; i++){ var r = (i + 0.5) / n; v += r * Math.sqrt(1 - r * r) * (f.c[0] + f.c[1] * r * r + f.c[2] * r * r * r * r); } return 2 * Math.PI * f.R * f.R * v / n; } var V0 = vol(A), Rs = Math.pow(LYS * V0 * 3 / (4 * Math.PI), 1 / 3), T = []; B = {R:Rs, c:[2 * Rs, 0, 0]};
  function mix(s){ return {R:D.lerp(A.R, B.R, s), c:A.c.map(function(v, i){ return D.lerp(v, B.c[i], s); })}; } for (var i = 0; i <= 60; i++) T.push([vol(mix(i / 60)) / V0, i / 60]);
  return function(v){ if (v >= 1){ for (var i = 1; i <= 60; i++) if (T[i][0] >= v || i === 60){ var u = D.clamp((v - T[i - 1][0]) / (T[i][0] - T[i - 1][0]), 0, 1); return D.lerp(T[i - 1][1], T[i][1], u) < 1 ? mix(D.lerp(T[i - 1][1], T[i][1], u)) : B; } } v = Math.max(0.42, v); var q = (1 - v) / 0.5, R = A.R * (1 - 0.10 * q), k = v / Math.pow(R / A.R, 2); return {R:R, c:A.c.map(function(z){ return z * k; }), pli:q}; }; })();

SFA.sim({
  id:"proprietes-colligatives", ch:"x", titre:"Osmose, cryoscopie et loi de Henry", resume:"",
  but:"Un globule rouge coupé en deux, dans une solution que tu choisis. L’eau traverse sa membrane, les ions non : regarde-le gonfler jusqu’à éclater, garder sa forme ou se plisser. Glisse le repère sur l’échelle pour changer la concentration, puis essaie l’urée.",
  build:function(k, S){
    var c = toile(k, 610), Q = null, G = {}, V = {v:1};
    var st = banc(k, {av:"Avancement", fin:function(){ return Q ? Q.L.T : 10; }, hold:0.05, cas:["demo"], pose:function(){ prep(true); }});
    var so = k.select("Soluté", [["NaCl", "NaCl (2 ions)"], ["glucose", "glucose (ne traverse pas)"], ["uree", "urée (traverse la membrane)"], ["CaCl2", "CaCl₂ (3 ions)"], ["KBr", "KBr (2 ions)"]], "NaCl", libre), cs = k.slider("C concentration", 0, 0.4, 0.005, 0.15, "mol/L", libre), ts = k.slider("T température", 0, 40, 1, 37, "°C", libre);
    k.button("Eau pure", function(){ so.set("NaCl"); cs.set(0); libre(); }); k.button("NaCl 0,9 %", function(){ so.set("NaCl"); cs.set(0.15); libre(); }); k.button("Urée 0,30 mol/L", function(){ so.set("uree"); cs.set(0.3); libre(); });
    st.mk(); var ro = k.readouts(["Osmolarité i · C", "Π dehors", "Π dedans", "Tonicité"]), nt = k.note("", ""); k.note("Intérieur du globule : environ 0,30 osmol/L de particules qui ne traversent pas la membrane, comme dans l’outil ci-dessous. Modèle simple : tout le contenu se dilue ou se concentre ; le seuil d’éclatement (0,18 osmol/L) et les plis sont qualitatifs. Bande isotonique de ± 0,02 osmol/L : choix d’affichage. Électrolytes forts : i = nombre d’ions. À chaque réglage, un globule neuf est plongé dans la solution.", "");
    function libre(){ st.stop(); V.neuf = Math.abs(V.v - 1) > 0.03 || V.b > 0; prep(false); Q.L[0].neuf = V.neuf ? 1 : 0; V.v = 1; V.b = 0; st.go(); }
    function osm(s, C){ return SO[s].i * C; } function Pi(o){ return o * RA * (ts.value + 273.15); }
    function atm(p){ return p < 0.005 ? "0" : X.sg(p, 3); }
    function prep(d){ var L = []; function e(d, o){ o.d = d; o.C0 = o.C0 == null ? o.C : o.C0; o.s = o.s || "NaCl"; L.push(o); }
      if (d){ so.set("NaCl"); cs.set(0.15); ts.set(37); 
        e(1.5, {k:"q", C:0.15, big:["Un globule rouge dans l’eau salée ?", "Globule dans l’eau salée ?"], sm:["l’eau traverse sa membrane, les ions non", "l’eau passe, les ions non"]});
        e(2.7, {k:"iso", C:0.15, c:"v", big:["Isotonique : il garde sa forme", "Isotonique : même forme"], sm:["NaCl 0,15 mol/L (≈ 0,9 %) : autant d’eau entre que sort", "NaCl ≈ 0,9 % : l’eau entre et sort autant", "NaCl ≈ 0,9 % : flux égaux"]});
        e(2.3, {k:"hypo", C0:0.15, C:0.05, v:[1, 1.24], big:["Hypotonique : l’eau entre"], c:"b", sm:["on dilue : NaCl 0,05 mol/L, moins de particules dehors", "on dilue : NaCl 0,05 mol/L"]});
        e(2.2, {k:"hypo", C:0.05, v:[1.24, LYS], big:["Il gonfle : presque une sphère", "Il gonfle en sphère"], c:"b", sm:["Π dedans est plus grande que Π dehors", "Π dedans > Π dehors"]});
        e(2.4, {k:"lyse", C:0.05, v:[LYS, LYS], b:1, c:"r", big:["Il éclate : hémolyse"], sm:["la membrane se déchire, l’hémoglobine sort", "l’hémoglobine sort"]});
        e(2.6, {k:"hyper", C:0.30, neuf:1, v:[1, 0.72], big:["Hypertonique : l’eau sort"], c:"o", sm:["un autre globule, dans NaCl 0,30 mol/L", "autre globule, NaCl 0,30 mol/L"]});
        e(2.7, {k:"hyper", C:0.30, r:1.32, v:[0.72, 0.5], big:["Il se vide et se plisse", "Il se plisse"], c:"o", sm:["l’eau sort jusqu’à ce que Π dedans = Π dehors", "jusqu’à Π dedans = Π dehors"]});
        e(1.7, {k:"uq", s:"uree", C:0.30, neuf:1, big:["Et 0,30 mol/L d’urée ?"], sm:["0,30 osmol/L, comme dans le globule", "0,30 osmol/L, comme dedans"]});
        e(2.3, {k:"ur", s:"uree", C:0.30, ur:[0, 1], v:[1, 1.1], big:["L’urée traverse la membrane", "L’urée traverse"], c:"o", sm:["elle entre : elle ne retient pas l’eau dehors", "elle ne retient pas l’eau dehors"]});
        e(2.3, {k:"ur", s:"uree", C:0.30, ur:[1, 1], v:[1.1, LYS], big:["L’eau suit : il gonfle"], c:"b", sm:["Π dedans dépasse Π dehors", "Π dedans > Π dehors"]});
        e(3.2, {k:"lyse", s:"uree", C:0.30, ur:[1, 1], v:[LYS, LYS], b:1, c:"r", big:["Même osmolarité, mais hypotonique", "Hypotonique quand même"], sm:["seules comptent les particules qui ne traversent pas", "seul compte ce qui ne traverse pas"]}); }
      else { var s = so.value, C = cs.value, o = osm(s, C), ef = SO[s].passe ? 0 : o, vt = ef > 0 ? OC / ef : 9, ly = vt > LYS, ton = ef < OC - TOL - 1e-9 ? 0 : ef > OC + TOL + 1e-9 ? 2 : 1, v0 = 1, juste = Math.abs(ef - OC) < 0.0025; if (ton === 1) vt = OC / ef; var nm = s === "NaCl" ? "NaCl" : SO[s].n, ct = nm + " " + X.fx(C, 3).replace(/0$/, "") + " mol/L"; if (C === 0) ct = "eau pure"; var P = ["Π dehors = " + atm(Pi(o)) + " atm", "Π = " + atm(Pi(o)) + " atm"];
        if (SO[s].passe && C > 0) e(1.8, {k:"ur", s:s, C:C, ur:[0, 1], v:[v0, Math.max(v0, 1.1)], c:"o", big:["L’urée traverse la membrane", "L’urée traverse"], sm:["elle entre : elle ne retient pas l’eau dehors", "elle ne retient pas l’eau dehors"]}), v0 = Math.max(v0, 1.1);
        var ur = SO[s].passe && C > 0 ? [1, 1] : null;
        if (ton === 1) e(3, {k:"iso", s:s, C:C, v:[v0, vt], c:"v", big:["Isotonique : il garde sa forme", "Isotonique : même forme"], sm:[ct + " : " + P[0] + (juste ? ", comme dedans" : ", presque comme dedans"), ct + " : " + P[1], ct]});
        else if (ton === 0){ e(3.4, {k:"hypo", s:s, C:C, ur:ur, v:[v0, ly ? LYS : vt], c:"b", big:[ly ? "Hypotonique : l’eau entre" : "Hypotonique : il gonfle"], sm:[ct + " : " + P[0], ct + " : " + P[1], ct]}); if (ly) e(2.4, {k:"lyse", s:s, C:C, ur:ur, v:[LYS, LYS], b:1, c:"r", big:["Il éclate : hémolyse"], sm:[ct + " : l’hémoglobine sort", ct]}); }
        else e(3.6, {k:"hyper", s:s, C:C, v:[v0, vt], c:"o", big:["Hypertonique : il se plisse", "Hypertonique"], sm:[ct + " : " + P[0], ct + " : " + P[1], ct]}); }
      Q = {d:d, L:scen(L)}; st.lu = null; }
    /* échelle d'osmolarité : glisser le repère */
    var OX = 0.7, gr = false; c.pointer(function(ty, p){ var on = G.ax && p.y > G.ax.y - 62 && p.y < G.ax.y + 34 && p.x > G.ax.L - 12 && p.x < G.ax.R + 12; if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (ty === "down") gr = on; if (gr && ty !== "up"){ var o = D.clamp((p.x - G.ax.L) / (G.ax.R - G.ax.L), 0, 1) * OX, s = Q.d ? Q.L.at(st.t).s.s : so.value; so.set(s); cs.set(Math.round(Math.min(0.4, o / SO[s].i) * 200) / 200); libre(); } if (ty === "up") gr = false; });
    function etat(){ var z = Q.L.at(st.t), s = z.s, u = D.clamp(z.u / s.d, 0, 1), entre = s.k === "ur" && s.ur[0] < 1, uv = entre ? D.clamp((u - 0.55) / 0.45, 0, 1) : s.r ? D.clamp(u * s.r, 0, 1) : u, v = s.v ? D.lerp(s.v[0], s.v[1], Q.d || entre ? uv : D.ease(u * 1.15)) : 1, E = {s:s, u:z.u, C:D.lerp(s.C0, s.C, D.ease(z.u / 0.7)), v:v, vt:s.v ? s.v[1] : 1, ur:s.ur ? D.lerp(s.ur[0], s.ur[1], D.ease(u * 1.9)) : 0, b:s.b ? X.u(z.u, 0, 1.8) : 0, a:s.neuf ? X.u(z.u, 0.05, 0.45) : 1, so:s.s}; E.o = osm(s.s, E.C); E.oi = OC / v + E.ur * E.o; return E; }
    function render(){ var E = etat(), s = E.s; V.v = E.v; V.b = E.b; if (Q.d){ if (so.value !== E.so) so.set(E.so); if (Math.abs(cs.value - E.C) > 1e-6) cs.set(E.C); } c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), CC = {v:tc(ctx, "#0f7a5c", "#4fd0a0"), b:tc(ctx, "#1a5fa8", "#7fb2ff"), r:tc(ctx, "#b3261e", "#ff8a7e"), o:tc(ctx, "#b8620a", "#ffb35c")}, hl = X.halo(ctx), sy = tete(ctx, W, s.big, s.sm, CC[s.c]), sh = 292;
      /* ---- la solution ---- */
      D.card(ctx, 10, sy, W - 20, sh); D.raw(ctx, function(){ D.rr(ctx, 14, sy + 4, W - 28, sh - 8, 9); ctx.fillStyle = D.lin(ctx, 0, sy, 0, sy + sh, dk ? [[0, "#17304c"], [1, "#12263d"]] : [[0, "#eaf4fd"], [1, "#d3e6f7"]]); ctx.fill(); });
      var tB = "particules du globule", l2 = 26 + 2 * Math.min((W - 28) * 0.60 / 7.82, 30.5) + 8 + D.tw(ctx, "2 µm", 13, 800) + 30 + D.tw(ctx, tB, 13.5, 800) + 24 + D.tw(ctx, "Na⁺Cl⁻eau", 13.5, 800) + 78 > W - 24, LG = l2 ? 54 : 34, R = {x0:14, y0:sy + 4, x1:W - 14, y1:sy + sh - 4 - LG}, pm = Math.min((W - 28) * 0.60 / 7.82, 30.5), cx = W / 2, cy = sy + (sh - LG) / 2 + D.lerp(14, 1, D.clamp((E.v - 1) / (LYS - 1), 0, 1)), f = FO(E.v), e = 0.40; ctx.save(); D.rr(ctx, 14, sy + 4, W - 28, sh - 8, 9); ctx.clip();
      if (E.b > 0) D.raw(ctx, function(){ var r = 60 + 230 * E.b, qx = cx + f.R * pm * 0.86, qy = cy - f.R * pm * 0.5; ctx.fillStyle = D.rad(ctx, qx, qy, 0, r, [[0, "rgba(200,45,45," + (0.55 * (1 - 0.45 * E.b)).toFixed(2) + ")"], [0.5, "rgba(200,45,45," + (0.28 * (1 - 0.3 * E.b)).toFixed(2) + ")"], [1, "rgba(200,45,45,0)"]]); ctx.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); });
      V.tg = [24 + D.tagW(ctx, E.o < 0.0005 ? "eau pure" : SO[E.so].n + " " + X.fx(E.C, 3) + " mol/L", {s:mob ? 13 : 15}) + 3, sy + 22 + (mob ? 14 : 15)]; solute(ctx, E, R, cx, cy, f, pm); al(ctx, E.a, function(){ globule(ctx, cx, cy, f, pm, e, E, 1); }); dedans(ctx, E, cx, cy, f, pm); eau(ctx, E, cx, cy, f, pm); ctx.restore();
      /* étiquettes de la solution */
      var ns = SO[E.so], tt = E.o < 0.0005 ? "eau pure" : ns.n + " " + X.fx(E.C, 3) + " mol/L"; D.tag(ctx, tt, 24, sy + 22, {s:mob ? 13 : 15, a:"left"}); D.tag(ctx, Math.round(ts.value) + " °C", W - 24, sy + 22, {s:mob ? 13 : 15, a:"right"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 14, sy + 4, W - 28, sh - 8, 9); ctx.clip(); ctx.fillStyle = dk ? "#1c3451" : "#f4f9fe"; ctx.fillRect(14, sy + sh - 4 - LG, W - 28, LG); ctx.fillStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.12)"; ctx.fillRect(14, sy + sh - 4 - LG, W - 28, 1); ctx.restore(); }); var bx = 26, by = sy + sh - 21, yE = l2 ? sy + sh - 42 : by, Lb = 2 * pm; D.raw(ctx, function(){ D.line(ctx, [[bx, by - 4], [bx, by + 4]], dk ? "#c3cfdf" : "#3b4a5e", 2); D.line(ctx, [[bx + Lb, by - 4], [bx + Lb, by + 4]], dk ? "#c3cfdf" : "#3b4a5e", 2); D.line(ctx, [[bx, by], [bx + Lb, by]], dk ? "#c3cfdf" : "#3b4a5e", 2); }); D.T(ctx, "2 µm", bx + Lb + 8, by, {s:13, w:800, a:"left"}); var xb = l2 ? W - 24 - D.tw(ctx, tB, 13.5, 800) : bx + Lb + 8 + D.tw(ctx, "2 µm", 13, 800) + 34; bille(ctx, xb - 12, by, 5.6); D.T(ctx, tB, xb, by, {s:13.5, w:800, a:"left"});
      /* légende : espèces présentes */
      var K = [], vu = {}; ns.ions.forEach(function(q){ if (!vu[q[0]] && E.o > 0.0005){ vu[q[0]] = 1; K.push([q[0], q[1], q[2]]); } }); K.push(["eau", "eau"]); var xl = W - 24; for (var i = K.length - 1; i >= 0; i--){ var w = D.tw(ctx, K[i][0], 13.5, 800); D.T(ctx, K[i][0], xl, yE, {s:13.5, w:800, a:"right"}); xl -= w + 10; if (K[i][1] === "eau") h2o(ctx, xl, yE, 0.4, 1.25); else ion(ctx, xl, yE, K[i][1], K[i][2], 6); xl -= 16; }
      /* ---- Π dehors, Π dedans, échelle ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var P0 = Pi(E.o), P1 = Pi(E.oi), T = X.fx(ts.value + 273.15, 2), iC = ns.i + " × " + X.fx(E.C, 3), sF = mob ? 13 : 15; D.T(ctx, "pression osmotique Π = i·C·R·T", 24, gy + 16, {s:sF, w:800, a:"left"}); segFit(ctx, E.o < 0.0005 ? [["dehors : eau pure, aucune particule, Π = 0", CC.b]] : [["dehors : " + iC + " × 0,0821 × " + T, CC.b]], 24, gy + 36, sF, W - 48, "left");
      var x0 = 24 + D.tw(ctx, "dehors", 14, 800) + 10, x1 = W - 24 - D.tw(ctx, "15,3 atm", mob ? 14 : 16, 800) - 8, pmx = P0 > 17.6 ? 33 : 18; [["dehors", P0, "#2f72c4", CC.b], ["dedans", E.b > 0 ? 0 : P1, "#c2403a", CC.r]].forEach(function(q, j){ var y = gy + 57 + j * 20, L = D.clamp(q[1] / pmx, 0, 1) * (x1 - x0); D.T(ctx, q[0], 24, y, {s:14, w:800, c:q[3], a:"left"}); D.raw(ctx, function(){ D.rr(ctx, x0, y - 6, x1 - x0, 12, 6); ctx.fillStyle = dk ? "rgba(150,180,230,.12)" : "rgba(19,35,58,.06)"; ctx.fill(); if (L > 2){ D.rr(ctx, x0, y - 6, L, 12, 6); ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 6, [[0, D.shade(q[2], 0.25)], [1, D.shade(q[2], -0.1)]]); ctx.fill(); } }); D.T(ctx, j && E.b > 0 ? "éclaté" : atm(q[1]) + " atm", W - 24, y, {s:mob ? 14 : 16, w:800, c:q[3], a:"right"}); });
      var a = {L:26, R:W - 28, y:gy + gh - 32}; a.X = function(o){ return a.L + D.clamp(o / OX, 0, 1) * (a.R - a.L); }; G.ax = a; D.raw(ctx, function(){ D.line(ctx, [[22, gy + 88], [W - 22, gy + 88]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.10)", 1); }); txt(ctx, ["particules dehors qui ne traversent pas (osmol/L)", "dehors, sans traverser (osmol/L)", "ne traversent pas (osmol/L)"], (a.L + a.R) / 2, gy + 101, mob ? 13.5 : 14, W - 48, {w:800, c:D.INK}); D.raw(ctx, function(){ [[0, OC / LYS, "#d8554c"], [OC / LYS, OC - TOL, "#eda05a"], [OC - TOL, OC + TOL, "#35a57c"], [OC + TOL, OX, "#d9a13a"]].forEach(function(q){ ctx.fillStyle = q[2]; ctx.fillRect(a.X(q[0]), a.y - 5, a.X(q[1]) - a.X(q[0]) - 1.2, 10); }); });
      var ef = ns.passe ? E.o * (1 - E.ur) : E.o, hors = ef > OX + 0.004; (mob ? [0, 0.18, 0.3, 0.6] : [0, 0.1, 0.18, 0.3, 0.4, 0.5, 0.6]).forEach(function(o){ if (hors && o === 0.6) return; D.T(ctx, X.fx(o, o === 0 ? 0 : 2), a.X(o), a.y + 17, {s:12, w:700, c:D.MUT}); }); var sc = Math.min(8, (W - 40) / 55); [[0.075, 1.65, "éclate", CC.r], [0.30, 1, "garde sa forme", CC.v], [0.545, 0.5, "se plisse", CC.o]].forEach(function(q){ var x = a.X(q[0]); globule(ctx, x, a.y - 47, FO(q[1]), sc * (q[1] > 1 ? 0.72 : 1), 0.40, {b:0, v:q[1], mini:1}, 0); D.T(ctx, mob && q[2] === "garde sa forme" ? "isotonique" : q[2], x, a.y - 21, {s:13.5, w:800, c:q[3], halo:hl}); });
      if (hors) D.T(ctx, X.fx(ef, 2) + " →", a.R + 6, a.y + 17, {s:12, w:800, c:D.INK, a:"right"}); var xm = a.X(ef); D.raw(ctx, function(){ D.grip(ctx, xm, a.y, "#13233a", 8.5); });
      c.fin(); var ton = s.k === "iso" || s.k === "q" ? 1 : s.k === "hyper" ? 2 : 0, vr = s.k !== "q" && s.k !== "uq"; lectures(st, ro, nt, [[true, X.fx(E.o, 3) + " osmol/L"], [true, atm(P0) + " atm"], [E.b === 0, atm(P1) + " atm"], [vr, ["hypotonique", "isotonique", "hypertonique"][ton]]], [vr, ns.passe && s.C > 0 && s.k !== "iso" ? "L’urée traverse la membrane : elle s’égalise de part et d’autre et ne retient pas l’eau dehors. Pour le globule, c’est comme de l’eau pure. Osmolarité et tonicité sont deux choses différentes." : ton === 1 && Math.abs(E.o - OC) > 0.0025 ? "Presque autant de particules dehors que dedans : l’eau entre et sort presque autant, le volume change à peine." : ton === 1 ? "Π = " + atm(Pi(E.o)) + " atm = " + X.th(+(Pi(E.o) * 101.325).toPrecision(3)) + " kPa des deux côtés : autant d’eau entre que sort. Le sérum physiologique (NaCl 0,9 %) est isotonique." : ton === 0 ? "Moins de particules dehors que dedans : l’eau entre, vers le côté le plus concentré. En dessous d’environ 0,18 osmol/L, le globule devient sphérique, puis éclate." : "Plus de particules dehors que dedans : l’eau sort. Le globule perd du volume, sa membrane se plisse.", "L’eau traverse la membrane dans les deux sens ; le flux net va vers le côté où il y a le plus de particules.", ton === 1 ? "ok" : "warn"]); }
    /* ---- dessin ---- */
    function ion(ctx, x, y, col, t, r){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); if (t !== "−"){ ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); } ctx.stroke(); } }); }
    function h2o(ctx, x, y, an, z){ z = z || 1; D.raw(ctx, function(){ [-1, 1].forEach(function(s){ var a = an + s * 0.91; ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 3.6 * z, y + Math.sin(a) * 3.6 * z, 2.1 * z, 0, 6.2832); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#d63a2f"; ctx.beginPath(); ctx.arc(x, y, 3.2 * z, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,10,10,.5)"; ctx.stroke(); }); }
    /* point de la surface : s de 0 (haut) à 1 (bas), th de 0 à π (moitié arrière), en µm */
    function pt(f, s, th){ var r = Math.sin(Math.PI * s), q = f.c[0] + f.c[1] * r * r + f.c[2] * r * r * r * r, z = 0.5 * Math.cos(Math.PI * s) * q, R = f.R * r; if (f.pli > 0){ var b = Math.pow(Math.abs(Math.sin(9 * Math.PI * s) * Math.cos(5 * th)), 1.6), a = 0.62 * Math.min(1.1, f.pli) * b; R += a * r; z += a * Math.cos(Math.PI * s); } return [R * Math.cos(th), R * Math.sin(th), z]; }
    function demi(f, x){ /* demi-épaisseur de la coupe à l'abscisse x (µm) */ var r = Math.min(1, Math.abs(x) / f.R); return 0.5 * Math.sqrt(1 - r * r) * (f.c[0] + f.c[1] * r * r + f.c[2] * r * r * r * r); }
    function globule(ctx, cx, cy, f, pm, el, E, fin){ var dk = D.dk(ctx), ce = Math.cos(el), se = Math.sin(el), nS = E.mini ? 10 : 24, nT = E.mini ? 8 : 18, i, j, F = [], pal = D.clamp((E.v - 1) / 0.65, -0.6, 1), gh = E.b || 0, base = pal > 0 ? mel([206, 52, 52], [228, 112, 108], pal * 0.8) : mel([206, 52, 52], [150, 30, 38], -pal); if (gh) base = mel(base, [238, 190, 190], gh);
      function pr(p){ return [cx + p[0] * pm, cy - (p[2] * ce + p[1] * se) * pm]; } function mel(a, b, u){ return a.map(function(v, i){ return v + (b[i] - v) * u; }); }
      D.raw(ctx, function(){ if (!E.mini) D.shadow(ctx, cx, cy + f.R * pm * 0.45 + demi(f, 0) * pm + 14, f.R * pm * 0.8, 10, 0.10);
        for (i = 0; i < nS; i++) for (j = 0; j < nT; j++){ var A = pt(f, i / nS, j / nT * Math.PI), B = pt(f, (i + 1) / nS, j / nT * Math.PI), C = pt(f, (i + 1) / nS, (j + 1) / nT * Math.PI), Dd = pt(f, i / nS, (j + 1) / nT * Math.PI), u = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], v = [Dd[0] - B[0], Dd[1] - B[1], Dd[2] - B[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map(function(q){ return q / m; }); var fc = -n[1] * ce + n[2] * se; F.push({y:(A[1] + B[1] + C[1] + Dd[1]) / 4 - (A[2] + C[2]) * 0.02, P:[A, B, C, Dd].map(pr), l:-n[0] * 0.38 + n[2] * 0.72 - n[1] * 0.35, d:fc}); }
        F.sort(function(a, b){ return b.y - a.y; }); F.forEach(function(q){ var sg = q.d < 0 ? -1 : 1, l = D.clamp(0.56 + 0.44 * q.l * sg, 0.18, 1.1), k = sg < 0 ? 0.62 : 1, col = base.map(function(v){ return Math.round(D.clamp((l > 0.75 ? v + (255 - v) * (l - 0.75) * 0.9 : v * (0.42 + 0.77 * l)) * k, 0, 255)); }); ctx.fillStyle = ctx.strokeStyle = "rgb(" + col.join(",") + ")"; ctx.lineWidth = 0.8; ctx.beginPath(); q.P.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.stroke(); });
        /* face coupée : intérieur rouge (hémoglobine), membrane à deux feuillets */
        var N = E.mini ? 30 : 80, O = []; for (i = 0; i <= N; i++) O.push(pr(pt(f, i / N, 0))); for (i = N; i >= 0; i--) O.push(pr(pt(f, i / N, Math.PI))); function tr(){ ctx.beginPath(); O.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }
        tr(); var c1 = mel(base, [255, 255, 255], 0.30), c2 = mel(base, [60, 0, 10], 0.12); ctx.fillStyle = D.rad(ctx, cx, cy, 0, f.R * pm, [[0, rgb(c1)], [0.75, rgb(base)], [1, rgb(c2)]]); ctx.fill();
        if (E.mini){ tr(); ctx.strokeStyle = "#7d1d22"; ctx.lineWidth = 1.4; ctx.stroke(); return; } var g0 = gh > 0 ? Math.round(N * (0.30 - 0.05 * gh)) : -1, g1 = Math.round(N * (0.30 + 0.05 * gh)); [[6.5, "#7d1d22"], [3.6, "#f6c9a8"], [1.1, "#b4513f"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); var dr = false; for (i = 0; i <= N; i++){ if (g0 >= 0 && i > g0 && i < g1){ dr = false; continue; } var p = O[i]; if (dr) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); dr = true; } for (i = N + 1; i < O.length; i++) ctx.lineTo(O[i][0], O[i][1]); ctx.stroke(); }); }); }
    function rgb(a){ return "rgb(" + a.map(Math.round).join(",") + ")"; }
    function bille(ctx, x, y, r){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, "#ffcf7a"); ctx.strokeStyle = "rgba(90,30,0,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    /* particules internes : elles suivent la déformation */
    function dedans(ctx, E, cx, cy, f, pm){ if (E.a < 0.5) return; var i, n = 8, ce = Math.cos(0.40), dk = D.dk(ctx); for (i = 0; i < n; i++){ var x = (-0.80 + 1.6 * (i + 0.5) / n) * f.R, h = demi(f, x) * 0.62, y = (i % 4 < 2 ? 1 : -1) * h * (0.25 + 0.6 * haz(i, 4)), ox = Math.sin(st.T * 0.9 + i * 2.2) * 0.10, oy = Math.cos(st.T * 1.1 + i * 1.4) * 0.10 * h, px = cx + (x + ox) * pm, py = cy - (y + oy) * ce * pm; if (E.b > 0 && i % 2){ var u = D.ease(X.u(E.b, 0.05 + i * 0.05, 0.75 + i * 0.03)); var q = [[1.06, 0.98], [1.42, 0.66], [1.17, 0.24], [1.50, 0.12]][(i - 1) / 2]; px = D.lerp(px, cx + f.R * pm * q[0] + 5 * Math.sin(st.T * 0.8 + i), u); py = D.lerp(py, cy - f.R * pm * q[1] + 5 * Math.cos(st.T * 0.9 + i * 2), u); } bille(ctx, px, py, 5.6); }
      /* urée entrée dans le globule */
      if (E.ur > 0){ var m = Math.round(8 * E.C / 0.3); for (i = 0; i < m; i++){ var w = D.clamp(E.ur * 1.5 - i / m * 0.5, 0, 1), a = (i * 0.618 % 1) * 1.5 - 0.75, X1 = cx + a * f.R * pm + 6 * Math.sin(st.T + i), Y1 = cy - (i % 2 ? -1 : 1) * demi(f, a * f.R) * (0.12 + 0.62 * haz(i, 11)) * pm + 4 * Math.cos(st.T * 0.9 + i * 2.3), X0 = cx + a * 1.3 * f.R * pm, Y0 = cy - (i % 2 ? -1 : 1) * (f.R * pm * 0.55 + 40); if (w > 0.02) ion(ctx, D.lerp(X0, X1, D.ease(w)), D.lerp(Y0, Y1, D.ease(w)), "#12999f", "", 5.4); } } }
    /* solutés dehors : nombre proportionnel à l'osmolarité (160 par osmol/L), repoussés autour du globule */
    function solute(ctx, E, R, cx, cy, f, pm){ var n = E.o * 160, ns = SO[E.so], i, w = R.x1 - R.x0, h = R.y1 - R.y0, a = f.R * pm + 16, hh = 0; for (i = 0; i <= 10; i++) hh = Math.max(hh, demi(f, f.R * i / 10)); var bT = hh * pm * 0.92 + f.R * pm * 0.39 * 0.85 + 14, bB = hh * pm * 0.92 + 16, L = []; for (i = 0; i < Math.ceil(n); i++){ var x = R.x0 + 9 + ((i * 0.7548776662 + 0.31) % 1) * (w - 18), y = R.y0 + 9 + ((i * 0.5698402910 + 0.17) % 1) * (h - 18); if (y < R.y0 + 42 && (x < R.x0 + 178 || x > R.x1 - 84)) y += 40 + 46 * haz(i, 9); x += 6 * Math.sin(st.T * (0.7 + 0.5 * haz(i, 1)) + i); y += 6 * Math.cos(st.T * (0.6 + 0.5 * haz(i, 2)) + i * 1.7); var dx = (x - cx) / a, dy = (y - cy) / (y < cy ? bT : bB), q = Math.hypot(dx, dy); if (q < 1.25){ var t = (1 + 0.25 * Math.pow(q / 1.25, 2)) / Math.max(q, 0.02); x = cx + dx * t * a; y = cy + dy * t * (y < cy ? bT : bB); } x = D.clamp(x, R.x0 + 8, R.x1 - 8); y = D.clamp(y, R.y0 + 8, R.y1 - 8); L.push([x, y, Math.min(1, n - i)]); }
      L.forEach(function(p, i){ var q = ns.ions[i % ns.ions.length]; al(ctx, p[2], function(){ ion(ctx, p[0], p[1], q[1], q[2], ns.i === 1 ? 5.2 : 5); }); }); }
    /* eau : molécules qui traversent la membrane dans les deux sens ; le flux net suit l'écart de Π */
    function eau(ctx, E, cx, cy, f, pm){ if (E.b > 0.4 || E.a < 0.6) return; var s = E.s, net = s.k === "hypo" ? 1 : s.k === "hyper" ? -1 : s.k === "ur" && E.v > 1.004 ? 1 : 0; if (Math.abs(E.oi / Math.max(E.o, 1e-6) - 1) < 0.012) net = 0;   /* Π dedans = Π dehors : plus de flux net */ var n = 14, ce = Math.cos(0.40), BL = "#1f6fd0", i; if (net) D.raw(ctx, function(){ [[0.13, 0], [0.13, 1], [0.87, 0], [0.87, 1], [0.5, 0], [0.5, 1]].forEach(function(q, n){ var p = coupe(f, q[0], q[1]), pl = 6 * Math.sin(st.T * 5); if (n === 1 && V.tg){ /* flèche du haut à gauche : décalée vers la droite tant qu'elle passe sous l'étiquette de la solution */ for (var h = q[0]; h > 0.02; h -= 0.01){ p = coupe(f, h, 1); var bas = cy - p[1] * ce * pm, ha = bas - p[3] * 50, xg = cx + p[0] * pm + Math.min(0, p[2] * 50) - 8; if (ha > V.tg[1] || xg > V.tg[0]) break; } } var r0 = net > 0 ? 44 + pl : 12 + pl, r1 = net > 0 ? 14 + pl : 42 + pl; D.arrow(ctx, cx + p[0] * pm + p[2] * r0, cy - p[1] * ce * pm - p[3] * r0, cx + p[0] * pm + p[2] * r1, cy - p[1] * ce * pm - p[3] * r1, BL, 5, 13); }); });
      for (i = 0; i < n; i++){ var ins = net === 0 ? i % 2 : net > 0 ? i % 7 !== 0 : i % 7 === 0, u = (st.T * (0.55 + 0.25 * haz(i, 6)) + haz(i, 8)) % 1, z = (i + 0.5) / n, sd = z < 0.5 ? 0 : 1, sv = 0.06 + 0.88 * (z < 0.5 ? z * 2 : (z - 0.5) * 2), p = coupe(f, sv, sd), w = ins ? 1 - u : u, r = D.lerp(-Math.min(18, demi(f, p[0]) * pm * 0.7), 34, w); al(ctx, Math.min(1, 5 * Math.min(u, 1 - u)), function(){ h2o(ctx, cx + p[0] * pm + p[2] * r, cy - p[1] * ce * pm - p[3] * r, i + st.T * 2, 1.15); }); } }
    /* point du contour de la coupe et normale sortante : côté 0 = droite, 1 = gauche */
    function coupe(f, s, sd){ var g = {R:f.R, c:f.c}, a = pt(g, s, 0), b = pt(g, Math.min(1, s + 0.01), 0), o = pt(g, Math.max(0, s - 0.01), 0), tx = b[0] - o[0], tz = b[2] - o[2], L = Math.hypot(tx, tz) || 1, nx = -tz / L, nz = tx / L, e = f.pli ? 0.3 * f.pli : 0; if (nx * a[0] < 0 && Math.abs(nz) < 0.3 || nz * a[2] < 0 && Math.abs(nz) > 0.3){ nx = -nx; nz = -nz; } var m = sd ? -1 : 1; return [m * (a[0] + nx * e), a[2] + nz * e, m * nx, nz]; }
    prep(true); k.draw(render); st.run();
  }
});
})();
