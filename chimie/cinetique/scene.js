/* SFA · scène animée de la page chimie/cinetique/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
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
/* erlenmeyer : (x, yb) milieu du fond, h hauteur, rb demi-largeur du fond, rn demi-largeur du col ; f = niveau (0 à 1 du corps) ; renvoie la surface */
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
/* ---------- A → produits : la solution bleue pâlit, on trace [A], ln[A] et 1/[A] ; la règle posée dessus dit laquelle est droite, donc l'ordre ---------- */
/* mêmes conventions que les outils de la page : v = −d[A]/dt = k[A]ⁿ ; ouverture à k = 0,10, [A]₀ = 1,00 mol/L, ordre 1 */
var LN2 = Math.LN2, NM = ["[A]", "ln[A]", "1/[A]"], KU = ["mol·L⁻¹·s⁻¹", "s⁻¹", "L·mol⁻¹·s⁻¹"], CG = [["#1a5fa8", "#7fb2ff"], ["#6a45b5", "#b79cff"], ["#a85800", "#ffb35c"]];
function Ct(n, k, a, t){ return n === 0 ? Math.max(0, a - k * t) : n === 1 ? a * Math.exp(-k * t) : a / (1 + k * a * t); }
function dvie(n, k, a){ return n === 0 ? a / (2 * k) : n === 1 ? LN2 / k : 1 / (k * a); }
/* durée filmée : 7 mesures espacées d'un temps « rond » ; ordre 0 jusqu'à la fin de A, ordre 1 quatre demi-vies, ordre 2 trois demi-vies */
function pasM(n, k, a){ var r = (n === 0 ? a / k : n === 1 ? 4 * LN2 / k : 7 / (k * a)) / 7, p = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / p, L = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], i = 0; while (L[i] < m - 1e-6) i++; return +(L[i] * p).toPrecision(6); }
function Fr(r, A){ return r === 0 ? A : r === 1 ? Math.log(A) : 1 / A; }
/* solution bleue : loi de Beer–Lambert canal par canal */
function bleu(A, dk){ return [0, 1, 2].map(function(j){ return Math.round((dk ? [196, 214, 236] : [243, 248, 252])[j] * Math.exp(-[2.5, 1.12, 0.22][j] * A)); }); }
function tl(t){ return X.th(+Number(t).toPrecision(3)); }

SFA.sim({
  id:"cinetique", ch:"x", titre:"Cinétique chimique", resume:"",
  but:"A, bleu, se transforme en produits incolores : la solution pâlit. On mesure [A] et on trace trois graphes à la fois. Pose la règle sur chacun : un seul est une droite, il donne l’ordre et k. Change l’ordre, k ou [A]₀, touche un graphe et glisse dessus.",
  build:function(k, S){
    var c = toile(k, 610), Q = null, G = {R:[]}, V = {w:[1, 0.36, 0.36], M:{}, P:{}}, lib = null, DEF = {n:1, k:0.10, a:1};
    var st = banc(k, {av:"Avancement de la réaction", fin:function(){ return Q ? Q.L.T : 10; }, hold:0.05, cas:["demo"], pose:function(){ prep(true); }, rejoue:function(){ lib = null; }});
    var os = k.seg("Ordre de la réaction A → produits", [["0", "Ordre 0"], ["1", "Ordre 1"], ["2", "Ordre 2"]], "1", libre), ks = k.slider("Constante de vitesse k", 0.02, 0.5, 0.01, 0.1, "", libre), as = k.slider("[A]<sub>0</sub> concentration initiale", 0.2, 2, 0.05, 1, "mol/L", libre);
    st.mk(); propre([os]);
    var ro = k.readouts(["Constante de vitesse k", "Demi-vie t<sub>½</sub>", "[A] mesurée", "Graphe qui est une droite"]), nt = k.note("", ""); k.note("Convention : v = −d[A]/dt = k[A]<sup>n</sup>, comme dans les outils ci-dessous. ln[A] est le logarithme de la valeur numérique de [A] en mol/L. Mesures idéales, sans erreur ; temps accéléré.", "");
    function libre(){ st.stop(); lib = null; if (os.value === "") os.set("1"); prep(false); st.go(); }
    function etapes(L, n, kk, a, court){ function e(d, kd, o){ var w = {d:d, k:kd, n:n, kk:kk, a:a, g:0}; for (var y in o) w[y] = o[y]; L.push(w); } var dt = pasM(n, kk, a), T = 7 * dt, A = [0, 2, 1].filter(function(r){ return r !== n; }).concat([n]), un = "toutes les " + tl(dt) + " s";
      e(1.5, "run", {f0:0, f1:0.24, big:["Quel est l’ordre de la réaction ?", "Quel est l’ordre ?"], sm:["A, bleu, donne des produits incolores", "A, bleu → produits incolores"]});
      e(4.4, "run", {f0:0.24, f1:1, big:["On mesure [A] " + un, "[A] mesurée " + un, "[A], " + un], sm:["les mêmes mesures sur trois graphes : [A], ln[A], 1/[A]", "trois graphes : [A], ln[A], 1/[A]"]});
      A.forEach(function(r){ var ok = r === n; e(ok ? 2.1 : 1.7, "test", {g:r, big:[ok ? NM[r] + " est une droite : ordre " + n : NM[r] + " : une courbe", ok ? NM[r] + " droite : ordre " + n : NM[r] + " : une courbe"], c:ok ? "v" : null, sm:ok ? !n && Ct(0, kk, a, T) <= 0 ? ["les points touchent la règle tant qu’il reste du A", "droite tant qu’il reste du A"] : ["tous les points touchent la règle", "les points touchent la règle"] : ["les points s’écartent de la règle : pas l’ordre " + r, "loin de la règle : pas l’ordre " + r]}); });
      var p = pente(n, kk, a, dt); e(2.7, "pente", {g:n, c:"v", big:["k = " + p.k + " " + KU[n], "k = " + p.k + " " + KU[n]], sm:["pente = " + p.dy + " ÷ " + p.dx + " s = " + p.s + " " + KU[n] + (n === 2 ? " = +k" : " = −k"), "pente = " + p.dy + " ÷ " + p.dx + " s = " + p.s, "pente = " + p.dy + " ÷ " + p.dx + " = " + p.s]});
      vies(L, n, kk, a, n === 1 ? 4.35 : 4.9, true); return L; }
    /* pente lue entre la première et la dernière mesure utilisable */
    function pente(n, kk, a, dt){ var i = 7, A; while (i > 1 && (A = Ct(n, kk, a, i * dt)) < 0.04 * a) i--; var dy = Fr(n, Ct(n, kk, a, i * dt)) - Fr(n, a), dx = i * dt, q = X.fit(function(z){ return X.rd(X.rd(dy, z) / dx, 2) === X.rd(dy / dx, 2); }, 3, 6); return {i:i, dy:X.sg(dy, q).replace("-", "−"), dx:tl(dx), s:(dy < 0 ? "−" : "") + X.sg(Math.abs(dy / dx), 2), k:X.sg(Math.abs(dy / dx), 2)}; }
    function moins(s){ return s.replace("-", "−"); }
    /* demi-vies successives : la réaction est rejouée, [A] est divisée par 2 trois fois */
    function vies(L, n, kk, a, d, seul){ var H = [], t = 0, A = a, i, T = 7 * pasM(n, kk, a); for (i = 0; i < 3; i++){ var h = dvie(n, kk, A); t += h; H.push({h:h, t:t, a:A}); A /= 2; } var N = H.map(function(q){ return X.sg(q.h, 3) + " s"; }), fix = n === 1 ? 2.0 : 2.4, att = n === 1 ? 0.35 : 0.4, run = d - att - fix;   /* tracé, puis réponse immobile pendant fix */
      L.push({d:d, k:"vie", n:n, kk:kk, a:a, g:0, H:H, run:run, att:att, N:N, seul:seul}); }
    function prep(d){ var L = []; if (d){ os.set("1"); ks.set(DEF.k); as.set(DEF.a); etapes(L, 1, DEF.k, DEF.a); vies(L, 2, DEF.k, DEF.a, 4.9); vies(L, 0, DEF.k, DEF.a, 4.9); L.push({d:2.8, k:"bilan", n:1, kk:DEF.k, a:DEF.a, g:0, big:["Le graphe qui est droit donne l’ordre", "Le graphe droit donne l’ordre"], sm:["pentes : −k (ordre 0), −k (ordre 1), +k (ordre 2)", "pentes : −k, −k et +k"]}); }
      else etapes(L, +os.value, ks.value, as.value); Q = {d:d, L:scen(L)}; st.lu = null; }
    /* gestes : toucher un graphe, puis glisser pour lire un instant */
    function quel(p){ var r = -1; G.R.forEach(function(q, i){ if (q && X.inBox(q, p, 3)) r = i; }); return r; }
    c.pointer(function(ty, p){ var r = quel(p); if (ty === "move"){ c.cv.style.cursor = r >= 0 ? (lib && lib.g === r ? "ew-resize" : "pointer") : "default"; return; } if (ty === "down" && r >= 0){ var z = Q.L.at(st.t).s, E = z.k === "bilan" ? {n:r, kk:z.kk, a:z.a} : z; st.stop(); st.play = false; if (Q.d){ os.set(String(E.n)); prep(false); } lib = {g:r, n:E.n, kk:E.kk, a:E.a, t:lib && lib.n === E.n ? lib.t : 0.5, on:true, vu:G.f === r}; st.t = Q.L.filter(function(s){ return s.k === "test" && s.g === r; })[0].t1 - 0.02; /* « Lecture » repart de ce graphe */ } if (lib && lib.on && ty !== "up" && G.ax && V.w[lib.g] > 0.9) lib.t = D.clamp((p.x - G.ax.L) / (G.ax.R - G.ax.L), 0, 1); if (ty === "up" && lib) lib.on = false; });
    /* état à l'instant de la démo */
    function etat(){ if (lib) return {n:lib.n, kk:lib.kk, a:lib.a, g:lib.g, tr:lib.t * 7 * pasM(lib.n, lib.kk, lib.a), tout:true, regle:lib.g, u:9, k:"lib", w:poids(lib.g)};
      var z = Q.L.at(st.t), s = z.s, T = 7 * pasM(s.n, s.kk, s.a), E = {n:s.n, kk:s.kk, a:s.a, g:s.g, tr:T, u:z.u, k:s.k, s:s, w:poids(s.g)}; if (s.k === "run") E.tr = T * D.lerp(s.f0, s.f1, D.clamp(z.u / s.d, 0, 1)); if (s.k === "test") E.regle = s.g; if (s.k === "pente"){ E.regle = null; E.tri = D.ease(z.u / 0.7); }
      if (s.k === "vie"){ E.tr = s.H[2].t * D.clamp((z.u - s.att) / s.run, 0, 1); E.w = [1, 0, 0]; } if (s.k === "bilan"){ E.w = [1, 1, 1]; E.bilan = true; } return E; }
    function poids(g){ return [0, 1, 2].map(function(i){ return i === g ? 1 : 0.36; }); }
    function titre(E){ if (E.k === "lib"){ var ok = E.g === E.n; return {big:[ok ? NM[E.g] + " est une droite : ordre " + E.n : NM[E.g] + " : une courbe"], c:ok ? "v" : null, sm:["t = " + X.sg(E.tr, 3) + " s : [A] = " + conc(E) + " mol/L" + (E.g && Ct(E.n, E.kk, E.a, E.tr) > 0 ? ", " + NM[E.g] + " = " + moins(X.sg(Fr(E.g, Ct(E.n, E.kk, E.a, E.tr)), 3)) : ""), "t = " + X.sg(E.tr, 3) + " s : [A] = " + conc(E) + " mol/L"]}; }
      if (E.k !== "vie") return E.s; var s = E.s, m = 0; s.H.forEach(function(h){ if (E.tr >= h.t - 1e-9) m++; }); var o = {c:m ? "v" : null};
      if (s.seul && s.n === 1){ o.big = m === 0 ? ["En combien de temps [A] est divisée par 2 ?", "[A] divisée par 2 : quand ?"] : m < 3 ? ["t_{½} = " + s.N[0], "t_{½} = " + s.N[0]] : ["t_{½} = " + s.N[0] + ", toujours la même", "t_{½} = " + s.N[0] + ", constante"]; o.sm = m < 3 ? ["la demi-vie t_{½} : [A] est divisée par 2", "la demi-vie : [A] ÷ 2"] : ["ordre 1 : t_{½} = ln 2 ÷ k, elle ne dépend pas de [A]_{0}", "ordre 1 : t_{½} = ln 2 ÷ k"]; }
      else { var t = "Ordre " + s.n + " : "; if (m < 3){ m = 0; o.c = null; } o.big = m === 0 ? [t + "et la demi-vie ?", t + "t_{½} ?"] : [t + s.N.slice(0, m).join(", "), "t_{½} : " + s.N.slice(0, m).join(", ")]; o.sm = s.n === 2 ? ["t_{½} double à chaque fois ; la droite, c’est 1/[A]", "t_{½} double ; la droite : 1/[A]"] : s.n === 0 ? ["t_{½} est divisée par 2 ; la droite, c’est [A]", "t_{½} ÷ 2 ; la droite : [A]"] : ["t_{½} reste la même ; la droite, c’est ln[A]", "t_{½} constante ; droite : ln[A]"]; if (m === 0) o.sm = s.seul ? ["la réaction repart de [A]_{0} = " + X.sg(s.a, 3) + " mol/L", "[A]_{0} = " + X.sg(s.a, 3) + " mol/L"] : ["même départ : " + X.sg(s.a, 3) + " mol/L, même valeur de k", "même départ, même valeur de k"]; }
      return o; }
    function haut(A, n){ return X.sg(A * (1 + 1e-9), n); }   /* 0,04375 → 0,0438 partout : la moitié s'arrondit vers le haut, sans dépendre du calcul */
    function conc(E){ var A = Ct(E.n, E.kk, E.a, E.tr); return A <= 0 ? "0" : haut(A, 3); }
    function render(){ c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), E = etat(), sel = E.k === "bilan" ? "" : String(E.n); if (Q.d && os.value !== sel) os.set(sel); var A = Ct(E.n, E.kk, E.a, E.tr), dt = pasM(E.n, E.kk, E.a), T = 7 * dt, VE = tc(ctx, "#0f7a5c", "#4fd0a0"), BL = tc(ctx, CG[0][0], CG[0][1]), z = titre(E), i;
      var sy = tete(ctx, W, z.big, z.sm, z.c === "v" ? VE : null), sh = 246; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      /* ---- erlenmeyer sur son appareil de mesure : temps et [A] ---- */
      var bw = mob ? 142 : 196, bx = 22, bh = 56, by = sy + sh - bh - 12, cx = bx + bw / 2, eh = by - sy - 18, col = bleu(A, dk), bas = by + 1; D.shadow(ctx, cx, by + bh + 3, bw * 0.55, 6, 0.24);
      D.box(ctx, bx, by, bw, bh, "#e6eaf0", 9); var lw = (bw - 24) / 2; ["temps", mob ? "[A] mol/L" : "[A] en mol/L"].forEach(function(t, j){ D.T(ctx, t, bx + 8 + j * (lw + 8) + lw / 2, by + 11, {s:12, w:800, c:D.MUT}); D.lcd(ctx, bx + 8 + j * (lw + 8), by + 21, lw, 27, j ? conc3(A, E.a) : X.th(X.fx(E.tr, T < 9.5 ? 2 : T < 95 ? 1 : 0)) + " s", mob ? 15 : 18); });
      G.y = erlen(ctx, cx, bas, eh, Math.min(bw * 0.40, 80), 15, 0.62, col, null, E.tr >= T * 0.999 && E.k !== "run" ? 0.4 : st.T * 6);
      /* ---- loupe : molécules suivies, 40 par mol/L ---- */
      var r = mob ? 76 : Math.min(98, (sh - 48) / 2), lx = W - 24 - r - (W > 640 ? (W - 640) * 0.3 : 0), ly = sy + 14 + r, n0 = Math.round(40 * E.a), nA = Math.round(40 * A); X.lens(ctx, lx, ly, r, function(){ D.raw(ctx, function(){ ctx.fillStyle = "rgba(" + bleu(A * 0.5, dk).join(",") + "," + (dk ? 0.35 : 0.8) + ")"; ctx.fillRect(lx - r, ly - r, 2 * r, 2 * r); }); molecules(ctx, lx, ly, r, n0, nA); }, [cx + Math.min(bw * 0.40, 80) * 0.45, bas - 30], [cx, bas - 30, Math.min(bw * 0.40, 80) * 0.82]);
      var yl = sy + sh - 17, tA = "A : " + nA + " sur " + n0, tP = "produits", sL = mob ? 13 : 14, gL = 16, wA = 18 + D.tw(ctx, "A : " + n0 + " sur " + n0, sL, 800), wL = wA + gL + 20 + D.tw(ctx, tP, sL, 800), un = wL < W - 22 - (bx + bw + 8), x0 = un ? D.clamp(lx - wL / 2, bx + bw + 8, W - 22 - wL) : D.clamp(lx - wA / 2, bx + bw + 8, W - 22 - wA), yA = un ? yl : ly + r + 21; if (!un) yl = yA + 21; mol(ctx, x0 + 7, yA, 7, 0, 0); D.T(ctx, tA, x0 + 18, yA, {s:sL, w:800, c:BL, a:"left"}); if (un) x0 += wA + gL; mol(ctx, x0 + 7, yl, 6.5, 1, 0); D.T(ctx, tP, x0 + 20, yl, {s:sL, w:800, c:D.MUT, a:"left"});
      /* ---- trois graphes en accordéon ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var kr = 1 - Math.exp(-st.dt * 7), tot = 0, gap = 8, x = 18, wi = W - 36 - 2 * gap; V.w = V.w.map(function(w, j){ w += (E.w[j] - w) * kr; if (Math.abs(w - E.w[j]) < 0.004) w = E.w[j]; tot += w; return w; }); G.f = E.g;
      for (i = 0; i < 3; i++){ var w = wi * V.w[i] / tot; G.R[i] = w > 24 ? [x, gy + 4, x + w, gy + gh - 4] : null; if (w > 24) graphe(ctx, i, x, gy + 4, w, gh - 8, E, V.w[i], dt); x += w + gap * Math.min(1, V.w[i] * 3) + (V.w[i] < 0.33 ? gap * (1 - Math.min(1, V.w[i] * 3)) / 2 : 0); }
      c.fin(); lire(E, A); }
    function conc3(A, a){ return A <= 0 ? "0" : haut(A, A < 0.01 ? 2 : 3); }
    /* une molécule A : boule bleue ; u : 0 = A, 1 = coupée en deux produits pâles ; f = éclair au moment de la réaction */
    function mol(ctx, x, y, r, u, f, an){ var dk = D.dk(ctx); an = an || 0; D.raw(ctx, function(){ if (f > 0.02){ ctx.fillStyle = "rgba(255,196,84," + (0.55 * f).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(x, y, r * (1.2 + 1.1 * (1 - f)), 0, 6.2832); ctx.fill(); } if (u < 0.02){ D.ball(ctx, x, y, r, "#2468b8"); ctx.strokeStyle = "rgba(10,35,80,.45)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); return; } var q = r * 0.66, d = q * (0.35 + 0.72 * u), cc = mixc("#2468b8", dk ? "#9fb0c8" : "#cfd8e3", u); [-1, 1].forEach(function(s){ D.ball(ctx, x + s * d * Math.cos(an), y + s * d * Math.sin(an), q, cc); ctx.strokeStyle = "rgba(40,60,90,.45)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x + s * d * Math.cos(an), y + s * d * Math.sin(an), q, 0, 6.2832); ctx.stroke(); }); }); }
    function molecules(ctx, x, y, R, n, nA){ var rr = D.clamp(R * 0.52 / Math.sqrt(n), 3.4, 8), O = V.P[n], i, E = [], M = V.M; if (!O){ O = V.P[n] = []; for (i = 0; i < n; i++) O.push(i); O.sort(function(a, b){ return haz(a, 7) - haz(b, 7); }); O = V.P[n] = O.map(function(v, j){ return O.indexOf(j); }); }
      for (i = 0; i < n; i++){ var q = M[i] || (M[i] = {u:0, f:0, v:0}), goal = O[i] >= nA ? 1 : 0; if (goal > q.v) q.f = 1; q.v = goal; q.u = D.clamp(q.u + (goal ? st.dt / 0.35 : -st.dt / 0.1), 0, 1); q.f = Math.max(0, q.f - st.dt / 0.5); var a = i * 2.39996, d = R * 0.90 * Math.sqrt((i + 0.6) / n), w = R * 0.05; E.push({q:q, m:1, x:x + d * Math.cos(a) + w * Math.sin(st.T * (0.9 + haz(i, 1)) + i * 2.1), y:y + d * Math.sin(a) + w * Math.cos(st.T * (0.8 + haz(i, 2)) + i * 1.7), c:[[0, 0, rr * (1 + 0.12 * q.u)]], a:i + st.T * 0.5 * (i % 2 ? 1 : -1)}); }
      X.sep(E, 2, 24, X.inDisk(x, y, R - 4)); E.forEach(function(e){ mol(ctx, e.x, e.y, rr, D.ease(e.q.u), e.q.f, e.a); }); }
    /* un graphe de l'accordéon ; f = 1 : grand, gradué, avec la règle ; f = 0 : réduit à sa courbe */
    function graphe(ctx, r, x, y, w, h, E, wt, dt){ var dk = D.dk(ctx), n = E.bilan ? r : E.n, f = E.bilan ? 0 : D.ease((wt - 0.42) / 0.5), col = tc(ctx, CG[r][0], CG[r][1]), hl = X.halo(ctx), dg = E.bilan ? pasM(n, E.kk, E.a) : dt, T = 7 * dg, a0 = E.a, mn = 0.04 * a0, i, VE = tc(ctx, "#0f7a5c", "#4fd0a0");
      function A(t){ return Ct(n, E.kk, a0, t); } var te = T; if (n === 0) te = Math.min(T, a0 * 0.96 / E.kk); var ye = Fr(r, Math.max(mn, A(T))), ys = Fr(r, a0), lo = r === 0 ? 0 : Math.min(ye, ys), hi = r === 0 ? a0 : Math.max(ye, ys), pd = (hi - lo) * 0.09; if (r === 0) hi = a0 * 1.08; else { lo -= pd; hi += pd; }
      if (f < 0.98){ ctx.fillStyle = dk ? "rgba(130,160,210,.08)" : "rgba(19,35,58,.035)"; D.raw(ctx, function(){ ctx.globalAlpha = 1 - f; D.rr(ctx, x, y + 2, w, h - 4, 8); ctx.fill(); ctx.globalAlpha = 1; }); }
      var nom = E.bilan ? NM[r] : NM[r]; D.T(ctx, nom, x + D.lerp(w / 2, 6 + D.tw(ctx, nom, 15, 800) / 2, f), y + 16, {s:15, w:800, c:col}); al(ctx, f, function(){ if (f > 0.95) D.T(ctx, r === 0 ? "en mol/L" : r === 1 ? "" : "en L/mol", x + 14 + D.tw(ctx, nom, 15, 800), y + 16, {s:12, w:700, c:D.MUT, a:"left"}); });
      var gt = grad(lo, hi, 5), gw = 0; gt.forEach(function(q){ gw = Math.max(gw, D.tw(ctx, q[1], 12, 600)); }); var ax = {L:x + D.lerp(9, gw + 15, f), R:x + w - D.lerp(9, 12, f), T:y + D.lerp(38, 40, f), B:y + h - D.lerp(E.bilan ? 34 : E.k === "lib" ? 26 : 14, 36, f)}; ax.X = function(t){ return ax.L + t / T * (ax.R - ax.L); }; ax.Y = function(v){ return ax.B - (v - lo) / (hi - lo) * (ax.B - ax.T); }; if (E.g === r && f > 0.5) G.ax = ax;
      al(ctx, f, function(){ if (f < 0.4) return; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1; gt.forEach(function(q){ ctx.beginPath(); ctx.moveTo(ax.L, ax.Y(q[0])); ctx.lineTo(ax.R, ax.Y(q[0])); ctx.stroke(); }); }); gt.forEach(function(q){ D.T(ctx, q[1], ax.L - 9, ax.Y(q[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
        var lx = "t (s)", mw = D.tw(ctx, lx, 13, 800), g2 = grad(0, T, (ax.R - ax.L) < 200 ? 3 : 5); g2.forEach(function(q){ var X0 = ax.X(q[0]); if (X0 + D.tw(ctx, q[1], 12, 600) / 2 < ax.R - mw - 4) D.T(ctx, q[1], X0, ax.B + 13, {s:12, w:600, c:D.MUT}); }); D.T(ctx, lx, ax.R + 2, ax.B + 13, {s:13, w:800, a:"right"}); });
      D.raw(ctx, function(){ D.line(ctx, [[ax.L, ax.T - 4], [ax.L, ax.B], [ax.R, ax.B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      /* courbe et mesures */
      var tr = E.tout || E.k !== "run" && E.k !== "vie" ? T : E.tr, P = [], N = 90; if (E.bilan) tr = Math.min(T, n === 0 ? a0 / E.kk : T) * D.clamp((E.u - r * 0.35) / 0.8, 0, 1); for (i = 0; i <= N; i++){ var t = tr * i / N; if (r && A(t) < mn) break; P.push([ax.X(t), ax.Y(Fr(r, A(t)))]); } if (E.k === "vie"){ var P0 = []; for (i = 0; i <= N; i++) P0.push([ax.X(T * i / N), ax.Y(A(T * i / N))]); D.line(ctx, P0, D.rgba(col, 0.28), 2); }
      var pi = dernier(n, E, dg, r), L0 = [ax.X(0), ax.Y(ys)], L1 = [ax.X(pi * dg), ax.Y(Fr(r, A(pi * dg)))];
      if (E.regle === r && f > 0.6) regle(ctx, ax, r, n, E, L0, L1, pi, dg, A, r === n);
      if (P.length > 1) D.line(ctx, P, E.regle === r && r !== n ? D.rgba(col, 0.55) : col, f > 0.5 || E.bilan ? 3 : 2.2);
      for (i = 0; i <= 7; i++) if (i * dg <= tr + 1e-9 && !(r && A(i * dg) < mn) && !E.bilan && !(E.k === "vie")) X.dot(ctx, ax.X(i * dg), ax.Y(Fr(r, A(i * dg))), col, D.lerp(2.6, 4.6, f));
      if (E.k === "run" && !(r && E.tr > 0 && A(E.tr) < mn)){ var X1 = ax.X(E.tr), Y1 = ax.Y(Fr(r, A(E.tr))); D.raw(ctx, function(){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X1, Y1, D.lerp(3, 4.5, f), 0, 6.2832); ctx.fill(); }); }
      if (E.bilan) al(ctx, X.u(E.u, r * 0.35 + 0.5, r * 0.35 + 0.9), function(){ D.T(ctx, "ordre " + r, x + w / 2, y + h - 16, {s:15, w:800, c:VE}); });
      if (E.tri && E.g === r) triangle(ctx, ax, r, n, E, L0, L1, pi, dg, A, col, E.tri);
      if (E.k === "vie" && r === 0) demivies(ctx, ax, E, col);
      if (E.k === "lib" && r === E.g){ var cu = A(E.tr), Xc = ax.X(E.tr), Yc = r && cu < mn ? null : ax.Y(Fr(r, Math.max(cu, 1e-9))); D.line(ctx, [[Xc, ax.T], [Xc, ax.B]], tc(ctx, "#5f6b7a", "#a9b8cc"), 1.4, [4, 4]); if (Yc != null) D.raw(ctx, function(){ D.grip(ctx, Xc, Yc, col, 8); }); }
      if (E.k === "lib" && r !== E.g && w > 50) D.T(ctx, "touche", x + w / 2, y + h - 12, {s:12, w:700, c:D.MUT}); }
    function dernier(n, E, dg, r){ var i = 7; while (i > 1 && Ct(n, E.kk, E.a, i * dg) < 0.04 * E.a) i--; return i; }
    /* la règle : son bord passe par la première et la dernière mesure ; l'écart avec les points est teinté */
    function regle(ctx, ax, r, n, E, a, b, pi, dg, A, ok){ var dk = D.dk(ctx), an = Math.atan2(b[1] - a[1], b[0] - a[0]), Lg = Math.hypot(b[0] - a[0], b[1] - a[1]), md = Math.floor(pi / 2 + 0.5), dev = ax.Y(Fr(r, A(md * dg))) - (a[1] + (b[1] - a[1]) * md / pi), sd = dev > 0 ? -1 : 1, u = D.ease(E.u / 0.55), e = 26, i; if (ok) sd = an > 0 ? -1 : 1;
      if (!ok && E.u > 0.5) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.9 * X.u(E.u, 0.5, 0.9); ctx.fillStyle = dk ? "rgba(255,140,90,.30)" : "rgba(224,96,42,.20)"; ctx.beginPath(); for (i = 0; i <= 40; i++){ var t = pi * dg * i / 40, q = [ax.X(t), ax.Y(Fr(r, A(t)))]; if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.closePath(); ctx.fill(); ctx.restore(); });
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(ax.L - 6, ax.T - 14, ax.R - ax.L + 16, ax.B - ax.T + 14); ctx.clip(); ctx.globalAlpha = 0.2 + 0.8 * u; ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.translate(0, sd * (1 - u) * 60); var x0 = -16, w = Lg + 32; ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = dk ? "rgba(255,214,120,.34)" : "rgba(255,219,120,.62)"; ctx.fillRect(x0, sd > 0 ? 0 : -e, w, e); ctx.shadowColor = "transparent"; ctx.strokeStyle = dk ? "#e0b04a" : "#b98a1c"; ctx.lineWidth = 1.2; ctx.strokeRect(x0, sd > 0 ? 0 : -e, w, e); ctx.lineWidth = 1; for (i = 4; i < w; i += 6){ ctx.beginPath(); ctx.moveTo(x0 + i, 0); ctx.lineTo(x0 + i, sd * (((i - 4) / 6) % 5 ? 5 : 10)); ctx.stroke(); } ctx.restore(); });
      if (!ok && E.u > 0.8){ var tm = md * dg, mx = ax.X(tm), my = ax.Y(Fr(r, A(tm))), ry = a[1] + (b[1] - a[1]) * md / pi, co = tc(ctx, "#c2410c", "#ff9a66"); D.raw(ctx, function(){ D.arrow(ctx, mx, ry, mx, my + (ry < my ? -6 : 6), co, 2, 7); }); } }
    /* triangle de la pente */
    function triangle(ctx, ax, r, n, E, a, b, pi, dg, A, col, u){ var p = pente(n, E.kk, E.a, dg), VE = tc(ctx, "#0f7a5c", "#4fd0a0"), hl = X.halo(ctx), dn = b[1] > a[1], cx = dn ? a[0] : b[0], cy = dn ? b[1] : a[1]; D.line(ctx, dn ? [a, [cx, D.lerp(a[1], cy, u)]] : [a, [D.lerp(a[0], cx, u), cy]], VE, 2.4, [6, 4]); if (u > 0.5) D.line(ctx, dn ? [[cx, cy], [D.lerp(cx, b[0], u * 2 - 1), cy]] : [[cx, cy], [cx, D.lerp(cy, b[1], u * 2 - 1)]], VE, 2.4, [6, 4]);
      al(ctx, X.u(u, 0.7, 1), function(){ var s = 14, t1 = "Δt = " + p.dx + " s", nd = ["Δ[A]", "Δ ln[A]", "Δ(1/[A])"][r], v2 = "= " + (p.dy.charAt(0) === "−" ? "" : "+") + p.dy;
        /* largeur libre entre le côté vertical et la droite, au-dessus de la ligne y */
        function libre(y){ return Math.abs(D.lerp(a[0], b[0], (y - 9 - a[1]) / (b[1] - a[1])) - cx) - 16; }
        var une = nd + " " + v2, y1 = D.lerp(dn ? a[1] : b[1], cy, 0.62), sd = dn ? 1 : -1, al2 = dn ? "left" : "right"; if (D.tw(ctx, une, s, 800) < (dn ? libre(y1) : libre(y1))) D.T(ctx, une, cx + 8 * sd, y1, {s:s, w:800, c:VE, a:al2, halo:hl}); else { D.T(ctx, nd, cx + 8 * sd, cy - 45, {s:s, w:800, c:VE, a:al2, halo:hl}); D.T(ctx, v2, cx + 8 * sd, cy - 28, {s:s, w:800, c:VE, a:al2, halo:hl}); }
        D.T(ctx, t1, (dn ? cx + b[0] : a[0] + cx) / 2, cy - 11, {s:s, w:800, c:VE, halo:hl}); }); }
    /* demi-vies : escalier sur la courbe, durées écrites sous l'axe des marches */
    function demivies(ctx, ax, E, col){ var H = E.s.H, dk = D.dk(ctx), hl = X.halo(ctx), CT = [["rgba(26,95,168,.16)", "rgba(127,178,255,.22)"], ["rgba(26,95,168,.09)", "rgba(127,178,255,.13)"]], x0 = ax.L, RG = [-99]; H.forEach(function(h, i){ var t0 = h.t - h.h, X0 = ax.X(t0), X1 = ax.X(Math.min(h.t, E.tr)), Y0 = ax.Y(h.a), Y1 = ax.Y(h.a / 2); if (E.tr <= t0) return; D.raw(ctx, function(){ ctx.fillStyle = CT[i % 2][dk ? 1 : 0]; ctx.fillRect(X0, ax.T, X1 - X0, ax.B - ax.T); });
          if (E.tr < h.t - 1e-9) return; var XX = ax.X(h.t); D.line(ctx, [[ax.L, Y1], [XX, Y1], [XX, ax.B]], tc(ctx, "#5f6b7a", "#a9b8cc"), 1.4, [4, 4]); var tx = E.s.N[i], s = 15, w = D.tw(ctx, tx, s, 800); if (w > XX - X0 - 4) s = Math.max(12, s * (XX - X0 - 4) / w); var wd = D.tw(ctx, tx, s, 800), dd = wd <= XX - X0 - 2 && (X0 + XX - wd) / 2 > RG[0] + 7, ww = D.tw(ctx, tx, 14, 800); D.T(ctx, tx, dd ? (X0 + XX) / 2 + (s < 15 && !i ? 3 : 0) : D.clamp((X0 + XX) / 2, ax.L + ww / 2 - 4, ax.R - ww / 2 + 6), dd ? ax.T + 12 : ax.T - (i ? 9 : 5), {s:dd ? s : 14, w:800, c:tc(ctx, "#0f7a5c", "#4fd0a0"), halo:hl}); if (dd) RG[0] = (X0 + XX + wd) / 2; });   /* 7 px au moins entre deux durées, sinon une sur deux passe au-dessus */
      H.forEach(function(h, i){ if (E.tr < h.t - 1e-9) return; X.dot(ctx, ax.X(h.t), ax.Y(h.a / 2), col, 5.5); var t = haut(h.a / 2, 3), xx = ax.X(h.t) + 10; if (xx + D.tw(ctx, t, 13, 800) > ax.R + 6) return; D.T(ctx, t, xx, ax.Y(h.a / 2) - 11, {s:13, w:800, c:col, a:"left", halo:hl}); }); var Xc = ax.X(E.tr), Yc = ax.Y(Ct(E.n, E.kk, E.a, E.tr)); D.raw(ctx, function(){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(Xc, Yc, 5, 0, 6.2832); ctx.fill(); }); }
    var uK = null; function lire(E, A){ var kd = E.k === "pente" && E.u > 0.6 || E.k === "vie" || E.k === "bilan" || E.k === "lib", dr = E.k === "test" && E.g === E.n && E.u > 0.5 || kd, vi = E.k === "vie" && E.tr >= E.s.H[0].t || E.k === "lib" || E.k === "bilan", bi = E.k === "bilan", n = E.n, t = X.sg(ks.value, 2) + (bi ? "" : " <i>" + KU[n].replace(/⁻¹/g, "<sup>−1</sup>") + "</i>"); if (uK !== t + ks.value){ uK = t + ks.value; ks.el.parentNode.querySelector("output").innerHTML = t; } var out = ks.el.parentNode.querySelector("output"); if (!bi && out.innerHTML.indexOf("<sup>") < 0) out.innerHTML = t;
      if (V.no !== n){ V.no = n; ro.el.children[1].querySelector("small").innerHTML = "Demi-vie t<sub>½</sub>" + (n === 1 || bi ? "" : " (la première)"); } lectures(st, ro, nt, [[kd, X.sg(E.kk, 2) + (bi ? "" : " " + KU[n].replace(/⁻¹/g, "<sup>−1</sup>"))], [vi && !bi, X.sg(dvie(n, E.kk, E.a), 3) + " s"], [true, conc(E) + " mol/L"], [dr, bi ? "un par ordre" : NM[n]]], [dr, bi ? "Ordre 0 : [A] est droite, de pente −k. Ordre 1 : ln[A], de pente −k. Ordre 2 : 1/[A], de pente +k. L’unité de k change avec l’ordre." : n === 0 ? "Ordre 0 : la vitesse ne dépend pas de [A]. [A] baisse en ligne droite, de pente −k, et chaque demi-vie dure la moitié de la précédente." : n === 1 ? "Ordre 1 : ln[A] baisse en ligne droite, de pente −k. La demi-vie ln 2/k est toujours la même : elle ne dépend pas de [A]<sub>0</sub>." : "Ordre 2 : 1/[A] monte en ligne droite, de pente +k. Chaque demi-vie dure le double de la précédente.", "Mêmes mesures, trois graphes. Lequel est une droite ?", "ok"]); }
    prep(true); k.draw(render); st.run(); st.etat = etat;
  }
});
})();
