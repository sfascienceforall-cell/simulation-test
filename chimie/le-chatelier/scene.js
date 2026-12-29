/* SFA · scène animée de la page chimie/le-chatelier/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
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
    var ss = mob ? 13 : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var t = X.pick(ctx, small, o.fx ? ss : Math.max(X.mn, ss - 2), sw, W - 46); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.5);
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
/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* position dans une suite d'instants : K = [[t, v], …], adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* texte qui suit la démo : L = [[t0, texte], …] → dernier texte commencé */
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
/* couleur de texte : version claire ou version nuit */
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
/* dessine fn dans les couleurs exactes du canevas, avec une opacité */
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
/* gaine de verre : dégradé horizontal clair, contour */
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
/* corps minimal garanti partout : 11 px réels, même quand la scène est réduite sur un téléphone étroit ; D.T0 = sans minimum (lettres des atomes) */
var DT = D.T; D.tw0 = D.tw; D.T0 = function(ctx, t, x, y, o){ var w = D.tw, r; D.tw = D.tw0; r = DT(ctx, t, x, y, o); D.tw = w; return r; }; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
/* les anciennes pages posent leurs classes sur tous les boutons au chargement : on rend aux boutons à choix de la scène leur style et leur état ; L = [réglages k.seg] */
function propre(L){ /* la page repeint les curseurs toutes les 150 ms (retard visible pendant la démo) : ceux de la scène sont peints par le moteur seul */
  [].forEach.call(document.querySelectorAll("#scene input[type=range]"), function(r){ Object.defineProperty(r, "_sv", {configurable:true, get:function(){ return r.value + "|" + r.min + "|" + r.max; }, set:function(){}}); });
  function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
/* ---------- 2 NO₂ (brun) ⇌ N₂O₄ (incolore) dans une seringue thermostatée : comprimer change Q, chauffer change K ---------- */
/* mêmes données que « K en fonction de T » (cours, ch. 10) : N₂O₄ ⇌ 2 NO₂, ΔH° = +57,2 kJ/mol, ΔS° = +175,8 J/(mol·K), p° = 1 bar ; ici la réaction est écrite dans l'autre sens et K est en concentrations (c° = 1 mol/L), comme dans les outils de la page */
var RG = 8.314, RB = 0.08314, NT = 1.5e-3;   /* NT : 1,5 mmol d'azote (NO₂ + 2 N₂O₄) dans la seringue */
function Kc(T){ return Math.exp(57200 / (RG * T) - 175.8 / RG) * RB * T; }
/* part a de l'azote sous forme NO₂ à l'équilibre : 2K·[NO₂]² + [NO₂] − c = 0 */
function aeq(V, T){ var c = NT / V, K = Kc(T); return (-1 + Math.sqrt(1 + 8 * K * c)) / (4 * K) / c; }
function etatG(V, T, a){ var c = NT / V, n = a * c, d = (1 - a) * c / 2; return {no2:n, n2o4:d, Q:d / (n * n), P:(n + d) * RB * T}; }
var BR = "#8a3f0d";
/* teinte du gaz : loi de Beer–Lambert canal par canal (NO₂ absorbe surtout le bleu, puis le vert), même épaisseur traversée (vue de côté) */
function teinte(c){ return "rgb(" + [255 * Math.exp(-22 * c), 250 * Math.exp(-50 * c), 244 * Math.exp(-85 * c)].map(Math.round).join(",") + ")"; }

SFA.sim({
  id:"le-chatelier", ch:"x", titre:"Équilibre chimique et Le Chatelier", resume:"",
  but:"Une seringue bouchée contient NO₂, brun, en équilibre avec N₂O₄, incolore. Pousse le piston, puis chauffe le bain : regarde la couleur, compare Q à K et vois dans quel sens la réaction évolue.",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> pousse le piston, puis chauffe le bain.", ""), V = k.slider("Volume (glisse aussi le piston)", 20, 50, 1, 50, "mL", stop), T = k.slider("Température du bain", 298, 373, 1, 298, "K", stop);
    k.button("Comprimer de moitié", function(){ stop(); st.vb = Math.max(20, Math.round(V.value / 2)); }, true); k.button("Chauffer à 348 K", function(){ stop(); st.tb = 348; }); k.button("Revenir au départ", function(){ stop(); st.vb = 50; st.tb = 298; });
    var bC = k.ctrl.querySelector(".btns .btn"), demo = D.demo(k, function(){ st.t = 0; zero(); });
    var ro = k.readouts(["Q", "K à cette température", "[NO₂]", "[N₂O₄]", "Pression totale"]), nt = k.note("", "");
    var st = {t:0, T:0, dt:0, a:aeq(0.05, 298), H:[], th:0, sh:0, b:[], mem:{}, vb:null, tb:null, drag:false, c0:0}, G = {}, tick = X.clock(), NP = 12, PERM = [4, 9, 1, 11, 6, 2, 8, 0, 10, 5, 3, 7];
    function zero(){ V.set(50); T.set(298); st.a = aeq(0.05, 298); st.H = []; st.th = 0; st.sh = 0; st.b = PERM.map(function(p, i){ return PERM[i] < 3 ? 1 : 0; }); st.mem = {}; st.vb = st.tb = st.tf = null; } zero();
    function stop(){ if (demo.on){ st.H = st.H.slice(-60); } demo.stop(); st.vb = st.tb = st.tf = null; T.set(Math.round(T.value)); }
    c.pointer(function(type, p){ var on = X.inBox(G.pis, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (type === "down" && on){ stop(); st.drag = true; st.dx = p.x - G.xp; } if (st.drag && type === "drag") V.set(D.clamp(Math.round((p.x - st.dx - G.x0) / G.L * 50), 20, 50)); if (type === "up") st.drag = false; });
    var TD = 24, TX = [[0, "On comprime : le gaz fonce ou pâlit ?"], [1.5, "Volume divisé par 2 : [NO₂] double, il fonce"], [3.9, "Q < K : 2 NO₂ → N₂O₄, le gaz pâlit"], [5.9, ["Vers le côté qui a le moins de moles de gaz", "Vers le moins de moles de gaz"]], [7.9, "Il reste plus foncé qu’au départ"], [10.4, "Et si on chauffe le bain ?"], [12, ["2 NO₂ → N₂O₄ libère de la chaleur : K chute", "Réaction exothermique : K chute"]], [14, "Q > K : N₂O₄ → 2 NO₂, le gaz fonce"], [18.5, "Équilibre à chaud : bien plus de NO₂"], [21, "Comprimer change Q, chauffer change K"]];
    function drive(t){ V.set(tf([[1.5, 50], [2.2, 25]], t)); T.set(Math.round(tf([[12, 298], [14, 348]], t))); }
    function render(){
      /* la seringue s’arrête à 20 mL : sous 40 mL, on ne peut plus diviser le volume par 2 */
      var lb = V.value >= 40 ? "Comprimer de moitié" : "Comprimer à 20 mL (minimum)"; if (bC.textContent !== lb) bC.textContent = lb;
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), on = demo.on, t = st.t, dt = st.dt, v = V.value / 1000, te = T.value, K = Kc(te), ae = aeq(v, te), i, j;
      /* évolution ralentie vers l'équilibre ; dans la démo, on fige d'abord le mélange pour voir Q changer seul */
      if (!(on && (t < 3.9 || (t >= 12 && t < 14)))) st.a = ae + (st.a - ae) * Math.exp(-dt / 0.68);
      var e = etatG(v, te, st.a); if (Math.abs(Math.log(e.Q / K)) < 0.004){ st.a = ae; e = etatG(v, te, ae); } var eq = X.sg(e.Q, 3) === X.sg(K, 3), sens = eq ? 0 : e.Q < K ? 1 : -1;
      if (dt > 0){ st.th += dt; if (!st.H.length || st.th - st.H[st.H.length - 1][0] > 0.07) st.H.push([st.th, e.no2, e.n2o4]); while (st.H.length > 2 && st.H[1][0] < st.th - 14) st.H.shift(); }
      var OR = tc(ctx, "#b8620a", "#ffb35c"), GR = tc(ctx, "#0f7a5c", "#4fd0a0"), BN = tc(ctx, BR, "#f0a060"), GI = tc(ctx, "#4a5f80", "#a9bcd8"), BL = tc(ctx, "#1a5fa8", "#7fb2ff");
      var big = eq ? [["Q = K = " + X.sg(K, 3), GR]] : [["Q = " + X.sg(e.Q, 3), OR], [sens > 0 ? " < " : " > "], ["K = " + X.sg(K, 3), D.INK]], vt = X.fx(V.value, V.value % 1 ? 1 : 0) + " mL", tt = Math.round(te) + " K";
      var sy = X.head(ctx, W, big, ["2 NO₂ ⇌ N₂O₄ · V = " + vt + " · T = " + tt + " · Q = [N₂O₄] / [NO₂]²", "V = " + vt + " · T = " + tt + " · Q = [N₂O₄] / [NO₂]²", "V = " + vt + " · T = " + tt], {t:eq ? "équilibre" : sens > 0 ? "→ N₂O₄" : "→ NO₂", c:eq ? GR : OR}, {sw:700, sc:D.INK});
      /* ---- seringue dans son manchon d'eau ---- */
      var sh = 300; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      txt(ctx, on ? dit(TX, t) : eq ? "Q = K : la composition ne change plus" : sens > 0 ? "Q < K : 2 NO₂ → N₂O₄" : "Q > K : N₂O₄ → 2 NO₂", 24, sy + 19, mob ? 15 : 17, W - 48, {a:"left", c:eq && !on ? GR : D.INK});
      var hb = mob ? 92 : 106, x0 = 24 + 24, L = (W - 48 - 24 - 24) / 1.6, cy = sy + 40 + 16 + hb / 2, y0 = cy - hb / 2, y1 = cy + hb / 2, xp = x0 + L * V.value / 50, rod = 0.6 * L + 12, xe = xp + rod, jx0 = x0 - 12, jx1 = x0 + L + 8, jy0 = y0 - 15, jy1 = y1 + 15, heat = X.u(te, 298, 373); G.x0 = x0; G.L = L; G.xp = xp; G.pis = [xp - 4, cy - 34, xe + 12, cy + 34];
      D.shadow(ctx, (jx0 + jx1) / 2, jy1 + 7, (jx1 - jx0) * 0.5, 7, 0.22);
      /* thermostat et tuyaux d'eau */
      var bx = 24, bw = mob ? 118 : 158, byy = sy + sh - 72, bh = 58; D.raw(ctx, function(){ [[jx0 + 11, bx + 18], [jx0 + 27, bx + 34]].forEach(function(q, z){ var P = [[q[1], byy + 6], [q[1], byy - 16], [q[0], jy1 + 20], [q[0], jy1 - 2]]; [[9, dk ? "#33435c" : "#9fb0c4"], [5.4, mixc(dk ? "#4b83c4" : "#a9d0f2", dk ? "#c0553f" : "#f2a08a", heat)]].forEach(function(w){ ctx.strokeStyle = w[1]; ctx.lineWidth = w[0]; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke(); }); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2; ctx.setLineDash([3, 13]); ctx.lineDashOffset = (z ? 1 : -1) * st.T * 26; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke(); ctx.setLineDash([]); }); });
      /* manchon : eau bleue à froid, rosée à chaud */
      D.raw(ctx, function(){ D.rr(ctx, jx0, jy0, jx1 - jx0, jy1 - jy0, 13); ctx.fillStyle = D.lin(ctx, 0, jy0, 0, jy1, [0, 0.5, 1].map(function(z){ return [z, D.rgba(D.dk(ctx) ? mixc("#3f77b8", "#b2503c", heat) : mixc(z === 0.5 ? "#d9ebfa" : "#b4d6f4", z === 0.5 ? "#fde2da" : "#f6b4a2", heat), dk ? 0.5 : 1)]; })); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
        for (i = 0; i < 14; i++){ var u = (st.T * (0.10 + 0.12 * heat) + X.hs(i, 3)) % 1, bxx = D.lerp(jx0 + 14, jx1 - 14, X.hs(i, 5)), top = i % 2; ctx.fillStyle = "rgba(255,255,255," + (0.35 + 0.5 * heat).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(D.lerp(jx0 + 10, jx1 - 10, (X.hs(i, 5) + u) % 1), top ? jy0 + 7.5 : jy1 - 7.5, 1.7, 0, 6.2832); ctx.fill(); } });
      /* corps de la seringue, embout bouché */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1a2940" : "#fbfdff"; D.rr(ctx, x0, y0, L, hb, 5); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, cy - 8, 0, cy + 8, [[0, "#e58a80"], [0.5, "#c8372d"], [1, "#8c2119"]]); D.rr(ctx, x0 - 30, cy - 9, 15, 18, 4); ctx.fill(); ctx.fillStyle = dk ? "#8fa0b8" : "#cfdae6"; ctx.fillRect(x0 - 16, cy - 6, 16, 12); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.strokeRect(x0 - 16, cy - 6, 16, 12);
        /* gaz : la teinte suit [NO₂] */
        ctx.save(); D.rr(ctx, x0, y0, L, hb, 5); ctx.clip(); ctx.fillStyle = teinte(e.no2); ctx.fillRect(x0, y0, xp - x0, hb); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, "rgba(255,255,255,.30)"], [0.22, "rgba(255,255,255,.02)"], [0.8, "rgba(0,0,0,0)"], [1, "rgba(20,10,0,.16)"]]); ctx.fillRect(x0, y0, L, hb); ctx.restore(); });
      molecules();
      /* légende des deux molécules, à droite du manchon, sous la tige */
      [["NO₂", " : brun", 1], ["N₂O₄", " : incolore", 0]].forEach(function(q, z){ var lx = jx1 + (mob ? 14 : 18), tient = lx + 28 + D.tw(ctx, "N₂O₄ : incolore", 14, 800) < W - 18, ly = cy + 47 + z * (tient ? 21 : 36); G.no2(q[2] ? lx + 11 : lx + 4.5, ly, q[2] ? 0 : Math.PI, q[2], 7.2); if (!q[2]){ G.no2(lx + 16.5, ly, 0, 0, 7.2); D.line(ctx, [[lx + 7, ly], [lx + 14, ly]], dk ? "#b9c8de" : "#4a5f80", 2.2); } D.T(ctx, tient ? q[0] + q[1] : q[0], lx + 28, ly, {s:14, w:800, c:q[2] ? BN : GI, a:"left"}); if (!tient) D.T(ctx, q[1].replace(" : ", ""), lx + 28, ly + 16, {s:13, w:700, c:q[2] ? BN : GI, a:"left"}); });
      /* piston, tige, graduations */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, cy - 11, 0, cy + 11, dk ? [[0, "#7787a0"], [0.4, "#c3d0e2"], [1, "#566580"]] : [[0, "#c2ccd8"], [0.4, "#ffffff"], [1, "#9aa8b9"]]); ctx.fillRect(xp + 12, cy - 10, rod - 10, 20); ctx.strokeStyle = dk ? "#4a5a72" : "#7d8a9b"; ctx.lineWidth = 1.2; ctx.strokeRect(xp + 12, cy - 10, rod - 10, 20);
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, "#6b7787"], [0.25, "#4a5563"], [1, "#1f2731"]]); D.rr(ctx, xp, y0 + 1.5, 15, hb - 3, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.2)"; [4, 9].forEach(function(z){ ctx.fillRect(xp + z, y0 + 3, 1.4, hb - 6); });
        ctx.fillStyle = D.lin(ctx, 0, cy - 30, 0, cy + 30, dk ? [[0, "#93a3bb"], [0.4, "#d5e0ee"], [1, "#5d6d87"]] : [[0, "#cfd8e2"], [0.4, "#ffffff"], [1, "#93a1b3"]]); D.rr(ctx, xe, cy - 29, 9, 58, 4); ctx.fill(); ctx.strokeStyle = dk ? "#4a5a72" : "#7d8a9b"; ctx.stroke();
        ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; D.rr(ctx, x0, y0, L, hb, 5); ctx.stroke(); ctx.fillStyle = dk ? "#9fb0c8" : "#8ea0b5"; D.rr(ctx, x0 + L - 1, y0 - 12, 7, hb + 24, 3); ctx.fill();
        for (i = 0; i <= 10; i++){ var gx = x0 + L * i / 10; ctx.strokeStyle = dk ? "rgba(230,238,250,.75)" : "rgba(19,35,58,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx, y1); ctx.lineTo(gx, y1 - (i % 2 ? 6 : 11)); ctx.stroke(); } });
      for (i = 1; i <= 5; i++) D.T(ctx, i * 10 + (i === 5 && !mob ? " mL" : ""), x0 + L * i / 5, jy1 + 11, {s:13, w:700, c:D.MUT});
      if ((on && t > 1.2 && t < 2.6) || st.drag || st.vb != null) D.raw(ctx, function(){ D.arrow(ctx, Math.min(W - 16, xe + 30), cy - 42, Math.min(W - 16, xe + 30) - 40, cy - 42, "#e08a1e", 5, 14); });
      /* boîtier du thermostat */
      D.box(ctx, bx, byy, bw, bh, "#e6eaf0", 9); D.T(ctx, "bain thermostaté", bx + 10, byy + 13, {s:12, w:800, c:D.MUT, a:"left"}); D.lcd(ctx, bx + 9, byy + 24, mob ? 60 : 78, 26, tt, mob ? 17 : 19); D.T(ctx, Math.round(te - 273) + " °C", bx + (mob ? 74 : 96), byy + 37, {s:mob ? 13 : 15, w:800, a:"left", c:te > 300 ? tc(ctx, "#c8372d", "#ff8a7e") : D.INK});
      /* jauge Q / K, échelle logarithmique */
      var gl = bx + bw + (mob ? 24 : 34), gr = W - 34, yg = byy + 30; function xg(z){ return D.lerp(gl, gr, D.clamp(Math.log10(z) / 3, 0, 1)); } var xk = xg(K), xq = xg(e.Q);
      D.raw(ctx, function(){ D.rr(ctx, gl - 7, yg - 5, gr - gl + 14, 10, 5); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); if (!eq){ ctx.fillStyle = dk ? "rgba(255,179,92,.55)" : "#f3c98a"; ctx.fillRect(Math.min(xk, xq), yg - 5, Math.abs(xk - xq), 10); } });
      [1, 10, 100, 1000].forEach(function(z){ D.line(ctx, [[xg(z), yg + 5], [xg(z), yg + 9]], D.MUT, 1.2); });
      if (Math.abs(xq - gl) > 24) D.T(ctx, "1", gl, yg + 20, {s:12, w:600, c:D.MUT}); if (Math.abs(xq - gr) > 34) D.T(ctx, "1\u202f000", gr, yg + 20, {s:12, w:600, c:D.MUT});
      D.line(ctx, [[xk, yg - 13], [xk, yg + 12]], GR, 3.4); D.T(ctx, "K", xk, yg - 23, {s:17, w:800, c:GR}); X.dot(ctx, xq, yg, eq ? GR : OR, 7); D.T(ctx, "Q", xq, yg + 23, {s:17, w:800, c:eq ? GR : OR});
      if (!eq && Math.abs(xk - xq) > 26) D.arrow(ctx, xq + (xk > xq ? 11 : -11), yg, xk + (xk > xq ? -4 : 4), yg, tc(ctx, "#8a4a06", "#ffe0b5"), 2.4, 8);
      /* ---- concentrations et teinte au cours du temps ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10, ym = on ? 0.043 : 0.068, xs = Math.max(0, st.th - 14), yt = (on ? [0, 1, 2, 3, 4] : [0, 2, 4, 6]).map(function(z){ return [z / 100, String(z)]; }); D.card(ctx, 10, gy, W - 20, gh);
      var a = X.plot(ctx, {L:48, R:W - 38 - D.tw(ctx, "[N₂O₄]", 15, 800), T:gy + 34, B:gy + gh - 44, x0:xs, x1:xs + 14, y0:0, y1:ym, xt:[], yt:yt, yl:"concentration (10⁻² mol/L)", ylx:22});
      X.clipFn(ctx, a, function(){ [[2, GI], [1, BN]].forEach(function(q){ D.line(ctx, st.H.map(function(h){ return [a.X(h[0]), a.Y(h[q[0]])]; }).concat([[a.X(st.th), a.Y(q[0] === 1 ? e.no2 : e.n2o4)]]), q[1], 3); }); });
      var xn = a.X(st.th), ya = a.Y(e.no2), yb = a.Y(e.n2o4); X.dot(ctx, xn, yb, GI, 5); X.dot(ctx, xn, ya, BN, 5); if (Math.abs(ya - yb) < 17){ var md = (ya + yb) / 2, sg = ya <= yb ? 1 : -1; ya = md - 8.5 * sg; yb = md + 8.5 * sg; } if (Math.max(ya, yb) > a.B - 7){ var dz = Math.max(ya, yb) - a.B + 7; ya -= dz; yb -= dz; } D.T(ctx, "[NO₂]", xn + 10, ya, {s:15, w:800, c:BN, a:"left", halo:X.halo(ctx)}); D.T(ctx, "[N₂O₄]", xn + 10, yb, {s:15, w:800, c:GI, a:"left", halo:X.halo(ctx)});
      /* frise de couleur : la teinte du gaz à chaque instant */
      var fy = a.B + 8, fh = 16; D.raw(ctx, function(){ D.rr(ctx, a.L, fy, a.R - a.L, fh, 4); ctx.fillStyle = dk ? "#1a2940" : "#fbfdff"; ctx.fill(); ctx.save(); ctx.clip(); st.H.forEach(function(h, z){ var xa = Math.max(a.L, a.X(h[0])), nx = st.H[z + 1] ? a.X(st.H[z + 1][0]) : xn; ctx.fillStyle = teinte(h[1]); ctx.fillRect(xa, fy, Math.max(0, nx - xa) + 0.6, fh); }); ctx.restore(); ctx.strokeStyle = dk ? "#5d6b80" : "#b9c3cf"; ctx.lineWidth = 1; D.rr(ctx, a.L, fy, a.R - a.L, fh, 4); ctx.stroke(); });
      var ral = "temps (ralenti)", rw = D.tw(ctx, ral, 13, 700); D.T(ctx, ral, W - 24, fy + fh + 11, {s:13, w:700, c:D.INK, a:"right"}); D.T(ctx, X.pick(ctx, ["couleur du gaz au cours du temps", "couleur du gaz"], 13, 700, W - 24 - rw - 14 - a.L), a.L, fy + fh + 11, {s:13, w:700, c:D.MUT, a:"left"});
      c.fin();
      ro.set(0, X.sg(e.Q, 3)); ro.set(1, X.sg(K, 3)); ro.set(2, X.htm(X.sci(e.no2, 3)) + " mol/L"); ro.set(3, X.htm(X.sci(e.n2o4, 3)) + " mol/L"); ro.set(4, X.fx(e.P, 2) + " bar");
      nt.set((eq ? "Q = K : les deux réactions continuent, à la même vitesse." : sens > 0 ? "Q &lt; K : il se forme N₂O₄ jusqu’à ce que Q rejoigne K." : "Q &gt; K : N₂O₄ se dissocie jusqu’à ce que Q redescende à K.") + " K ne dépend que de T : le piston change Q, jamais K. <i>K sans unité, concentrations en mol/L (c° = 1 mol/L) ; ΔH° = −57,2 kJ/mol pour 2 NO₂ → N₂O₄ : K diminue quand on chauffe. 24 atomes N suivis, seringue vue de côté. Évolution très ralentie : en vrai, l’équilibre s’établit presque aussitôt et le gaz comprimé s’échauffe un peu.</i>", eq ? "ok" : "");
      /* molécules : 12 paires, une part a est dissociée en deux NO₂ ; les paires se relaient (équilibre dynamique) */
      function molecules(){ var w = xp - x0, nD = Math.round(NP * st.a), rN = D.clamp(Math.sqrt(0.4 * L * hb * 0.36 / (20 * Math.PI)), 4.6, 8.4), q1 = rN / 2.7, dN = q1 * 3.6, E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-9 * dt), sp = 1 + 0.9 * heat;
        function no2(x, y, an, b, R0){ var rn = R0 || rN, q1 = rn / 2.7; D.raw(ctx, function(){ if (b > 0.02){ ctx.fillStyle = D.rgba(mixc(dk ? "#ffbe82" : "#ffd6aa", dk ? "#c77c42" : "#d58a4c", X.u(te, 300, 345)), 0.88 * b); ctx.beginPath(); ctx.arc(x, y, rn + 1, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.rgba(BR, 0.8 * b); ctx.lineWidth = 1.2; ctx.stroke(); } [-1, 1].forEach(function(z){ M_(x + Math.cos(an + z * 1.12) * q1 * 1.75, y + Math.sin(an + z * 1.12) * q1 * 1.75, q1 * 0.98, "#d63a2f"); }); M_(x, y, q1 * 1.02, "#2f5fd0"); }); }
        G.no2 = no2;
        function M_(x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.05, [[0, D.shade(col, 0.55)], [0.45, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
        function pos(id, x, y, z){ var g = M[id] || z || [x, y]; return [D.lerp(g[0], x, kr), D.lerp(g[1], y, kr)]; }
        for (j = 0; j < NP; j++){ var goal = ((PERM[j] - Math.floor(st.sh)) % NP + NP) % NP < nD ? 1 : 0; st.b[j] = D.clamp((st.b[j] == null ? goal : st.b[j]) + (goal ? 1 : -1) * dt / 0.5, 0, 1);
          var b = st.b[j], ux = (j % 4 + 0.5) / 4 + (X.hs(j, 3) - 0.5) * 0.10, uy = (Math.floor(j / 4) + 0.5) / 3 + (X.hs(j, 4) - 0.5) * 0.12, px = x0 + ux * w + Math.sin(st.T * 1.3 * sp + j * 2.1) * w * 0.035, py = y0 + uy * hb + Math.cos(st.T * 1.1 * sp + j * 1.6) * 5, an = j * 1.3 + st.T * 0.25 * (j % 2 ? 1 : -1), P;
          var hx = Math.cos(an) * dN / 2, hy = Math.sin(an) * dN / 2;
          if (b <= 0.3){ var u1 = M["n" + j + -1], u2 = M["n" + j + 1]; P = pos("m" + j, px, py, u1 && u2 && [(u1[0] + u2[0]) / 2, (u1[1] + u2[1]) / 2]); E.push({id:"m" + j, x:P[0], y:P[1], m:1, c:[[-hx, -hy, rN], [hx, hy, rN]], k:1, a:an, b:b / 0.3}); }
          else { var m0 = M["m" + j]; [-1, 1].forEach(function(sd){ P = pos("n" + j + sd, px + sd * Math.max(rN * 1.5, w * 0.075), py + sd * (j % 2 ? 1 : -1) * hb * 0.10, m0 && [m0[0] + sd * hx, m0[1] + sd * hy]); E.push({id:"n" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, rN + 1]], k:2, a:(sd > 0 ? 0 : Math.PI) + an + st.T * 0.4 * sd, b:X.u(b, 0.3, 0.9)}); }); } }
        X.sep(E, 2.4, 40, X.inRect(x0 + 4, y0 + 4, xp - 2, y1 - 11)); E.forEach(function(q){ M2[q.id] = [q.x, q.y]; if (q.k === 2) no2(q.x, q.y, q.a, q.b); else { D.raw(ctx, function(){ ctx.lineCap = "round"; [[4.6, "#22344f"], [2.6, "#b9c8de"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0] * rN / 7.5; ctx.globalAlpha = 1 - 0.7 * q.b; ctx.beginPath(); ctx.moveTo(q.x + q.c[0][0], q.y + q.c[0][1]); ctx.lineTo(q.x + q.c[1][0], q.y + q.c[1][1]); ctx.stroke(); }); ctx.globalAlpha = 1; }); no2(q.x + q.c[0][0], q.y + q.c[0][1], Math.PI + q.a, 0); no2(q.x + q.c[1][0], q.y + q.c[1][1], q.a, 0); } }); st.mem = M2; st.E = E; }
    }
    propre([]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.sh += dt * 0.35; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; zero(); } drive(st.t); } else { if (st.vb != null){ var d = st.vb - V.value; if (Math.abs(d) < 0.5){ V.set(st.vb); st.vb = null; } else V.set(V.value + D.clamp(d, -st.dt * 40, st.dt * 40)); } if (st.tb != null){ if (st.tf == null) st.tf = T.value; var d2 = st.tb - st.tf; if (Math.abs(d2) < 0.6){ T.set(st.tb); st.tb = st.tf = null; } else { st.tf += D.clamp(d2, -st.dt * 28, st.dt * 28); T.set(Math.round(st.tf)); } } } render(); }).play();
  }
});
})();
