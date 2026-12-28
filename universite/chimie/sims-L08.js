/* Chimie BA1 · L08 · Solutions et propriétés colligatives — simulations SFA originales */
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
/* UCE : aides du lot « cinétique et cryoscopie » (26/12/2026) : nombres, bandeau, instruments, graphe ; même bloc dans chaque fichier, le premier chargé sert */
window.UCE = window.UCE || (function(){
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
    var mob = W < 420, hh = 72, s = mob ? 23 : 27, cs = mob ? 12 : 13, ct = null; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    /* variantes : {a:[segments longs, segments courts]} ; la première qui tient dans la largeur mesurée (à 19 px au moins) */
    if (big.a){ var bl = big.a, bi = 0; while (bi < bl.length - 1 && X.segW(ctx, bl[bi], 20) > W - 50) bi++; big = bl[bi]; }
    if (chip && chip.t) (Array.isArray(chip.t) ? chip.t : [chip.t]).some(function(t){ if (X.segW(ctx, big, mob ? 20 : 24) + D.tagW(ctx, t, {s:cs}) + 12 <= W - 50){ ct = t; return true; } return false; });
    var cw = ct ? D.tagW(ctx, ct, {s:cs}) + 12 : 0;
    while (s > 16 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5;
    X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw) D.tag(ctx, ct, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? 13 : 14, sw = o.sw || 600, t = X.pick(ctx, small, ss, sw, W - 46); while (ss > 11 && D.tw(ctx, t, ss, sw) > W - 46) ss -= 0.5;
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* ---- verrerie ---- */
  X.LIQ = function(dk, a){ a = a == null ? 1 : a; return dk ? "rgba(90,140,200," + (0.30 * a).toFixed(3) + ")" : "rgba(196,221,243," + (0.75 * a).toFixed(3) + ")"; };
  X.bench = function(ctx, x0, x1, y){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); };
  /* graphe dans une carte : quadrillage léger, axes, graduations [[v, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B};
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
    a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1;
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; (o.xt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(a.X(t[0]), T); ctx.lineTo(a.X(t[0]), B); ctx.stroke(); }); (o.yt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(L, a.Y(t[0])); ctx.lineTo(R, a.Y(t[0])); ctx.stroke(); }); });
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + (o.ty || 12), {s:12, w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - (o.tx || 7), a.Y(t[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
    D.line(ctx, [[L, T - 5], [L, B], [R, B]], "#5f6b7a", 1.4);
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* boule cerclée, avec un signe au centre */
  X.ball = function(ctx, x, y, r, col, t, ts, tc){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); };
  /* chronomètre : couronne, trotteuse à la fraction f du tour */
  X.chrono = function(ctx, x, y, r, f){ var dk = D.dk(ctx); D.raw(ctx, function(){
    ctx.fillStyle = D.lin(ctx, x - 4, 0, x + 4, 0, [[0, "#6d7a8c"], [0.5, "#c3ccd8"], [1, "#5c6878"]]); D.rr(ctx, x - 3.5, y - r - 8, 7, 9, 2); ctx.fill(); D.rr(ctx, x - 7, y - r - 11, 14, 5, 2.5); ctx.fill();
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, "#e8edf3"], [1, "#8d99a9"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
    ctx.fillStyle = dk ? "#101b2c" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 6.2832); ctx.fill();
    var R = r - 4, a = f * 6.2832 - 1.5708; ctx.fillStyle = dk ? "rgba(255,170,90,.22)" : "rgba(224,138,30,.18)"; if (f > 0){ ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 1, -1.5708, a); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.3; for (var i = 0; i < 12; i++){ var b = i * 0.5236, q = i % 3 ? 3 : 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(b) * (R - 1.5), y + Math.sin(b) * (R - 1.5)); ctx.lineTo(x + Math.cos(b) * (R - 1.5 - q), y + Math.sin(b) * (R - 1.5 - q)); ctx.stroke(); }
    ctx.strokeStyle = "#e0602a"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 4, y - Math.sin(a) * 4); ctx.lineTo(x + Math.cos(a) * (R - 5), y + Math.sin(a) * (R - 5)); ctx.stroke(); ctx.fillStyle = dk ? "#dfe8f5" : "#13233a"; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 6.2832); ctx.fill(); }); };
  /* lignes de calcul : segments [texte, couleur], ou {a:[version longue, …, version courte]} : la première qui tient à la largeur mesurée ; corps réduit en dernier recours ; mi = corps minimal des versions longues (exposants lisibles) */
  X.lines = function(ctx, L, x, y, dy, mw, s, a){ L.forEach(function(q, j){ if (!q) return; if (q.a){ var i = 0; while (i < q.a.length - 1 && (X.segW(ctx, q.a[i], q.mi && i < q.a.length - 1 ? q.mi : Math.max(12.5, s - 2)) > mw || (q.mi > s && i < q.a.length - 1))) i++; q = q.a[i]; } var z = s; while (z > 11 && X.segW(ctx, q, z) > mw) z -= 0.5; X.seg(ctx, q, x, y + j * dy, z, a || "left"); }); };
  /* place libre pour une étiquette de w × s px (alignée à gauche) : parmi les candidates [x, y], celle que les courbes L et les cadres O [x0, y0, x1, y1] gênent le moins */
  X.place = function(C, w, s, L, O, B){ var best = 1e9, r = C[0]; C.forEach(function(q, j){ var x0 = q[0] - 3, x1 = q[0] + w + 3, y0 = q[1] - s * 0.62, y1 = q[1] + s * 0.62, n = j * 0.01; if (x0 < B[0] || x1 > B[2] || y0 < B[1] || y1 > B[3]) n += 1000;
      O.forEach(function(o){ if (x0 < o[2] && x1 > o[0] && y0 < o[3] && y1 > o[1]) n += 100; });
      L.forEach(function(P){ for (var i = 1; i < P.length; i++){ var m = Math.max(1, Math.ceil(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / 4)); for (var k = 0; k < m; k++){ var x = D.lerp(P[i - 1][0], P[i][0], k / m), y = D.lerp(P[i - 1][1], P[i][1], k / m); if (x > x0 && x < x1 && y > y0 && y < y1) n += 1; } } });
      if (n < best){ best = n; r = q; } }); r.n = best; return r; };
  /* titre d'étape d'une scène : variantes de la plus longue à la plus courte, durée minimale garantie */
  X.msg = function(ctx, o, m, W, y, c, T, force){ var s = W < 420 ? 15 : 17; m = X.hold(o, m, T, force); X.step(ctx, X.pick(ctx, m, s - 1, 800, W - 46), 24, y, W - 46, c || D.INK, s); };
  /* un message reste affiché 1,2 s au moins : o garde le message en cours ; force = geste de l'élève ou début d'une étape */
  X.hold = function(o, m, T, force){ var k = String(Array.isArray(m) ? m[0] : m); if (force || o.k == null || T < o.T || (k !== o.k && T - o.T >= 1.2)){ if (k !== o.k){ o.T = T; } o.k = k; o.m = m; } else if (k === o.k) o.m = m; return o.m; };
  /* graduations « rondes » : pas 1, 2 ou 5 × 10ⁿ, n intervalles au plus */
  X.step125 = function(span, n){ var r = span / n, p = Math.pow(10, Math.floor(Math.log(r) / Math.LN10 + 1e-9)), m = r / p; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * p; };
  X.ticks = function(a, b, n, one){ var s = X.step125(b - a, n), d = Math.max(0, -Math.floor(Math.log(s) / Math.LN10 + 1e-9)), T = [], v; for (v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) T.push([v, X.fx(+v.toFixed(d), d)]); return T; };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
(function(){
var R = 8.314, RHO = 997, G = 9.81;
function nice(x){ var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
function rnd(i){ var h = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return h - Math.floor(h); }
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function ball(ctx, x, y, r, hex, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, shade(hex, 0.75)); g.addColorStop(0.45, hex); g.addColorStop(1, shade(hex, -0.45));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.restore();
}
var SOL = {
  none:{n:"eau pure", i:0, M:0, ions:[]},
  glu:{n:"glucose (i = 1)", i:1, M:180.16, ions:["#d08a3c"], f:"C₆H₁₂O₆"},
  ure:{n:"urée (i = 1)", i:1, M:60.06, ions:["#7b5cb8"], f:"CO(NH₂)₂"},
  sac:{n:"saccharose (i = 1)", i:1, M:342.30, ions:["#c0392b"], f:"C₁₂H₂₂O₁₁"},
  nacl:{n:"NaCl (i = 2)", i:2, M:58.44, ions:["#2f5fb3","#2e8b57"], f:"NaCl"},
  cacl2:{n:"CaCl₂ (i = 3)", i:3, M:110.98, ions:["#c9a227","#2e8b57","#2e8b57"], f:"CaCl₂"}
};
var SOLOPT = Object.keys(SOL).map(function(q){ return [q, SOL[q].n]; });

/* ---------- 1. Osmose : le tube en U et la colonne qui monte ---------- */
SFA.sim({
  id:"uc-L08-osmose", ch:"L08", tag:"Colligatives",
  titre:"Osmose : le tube en U et la colonne qui monte",
  resume:"Deux solutions séparées par une membrane semi-perméable : l'eau passe, la colonne monte jusqu'à équilibrer la pression osmotique. Ajoute une pression pour inverser le flux.",
  but:"Choisis le soluté et la concentration de chaque côté. Les molécules d'eau traversent la membrane vers le côté le plus concentré en particules (osmolarité = i·c) et le niveau monte jusqu'à ce que ρ·g·h compense la différence de pression osmotique. Applique une pression sur le côté concentré : au-delà de ΔΠ, l'eau repart dans l'autre sens (osmose inverse).",
  aRetenir:"Π = i·c·R·T (van 't Hoff, solutions diluées), avec c en mol/m³ pour obtenir des pascals. L'eau traverse la membrane vers la solution la plus concentrée en particules osmotiquement actives. À l'équilibre ρ·g·h = ΔΠ − P<sub>appliquée</sub>. Deux solutions de même osmolarité sont isotoniques : pas de flux net.",
  piege:"Ce n'est pas la concentration molaire qui compte, mais le nombre de particules : 0,15 mol/L de NaCl (≈ 0,30 osmol/L) est isotonique à 0,30 mol/L de glucose. Et 1 osmol/L à 25 °C donne déjà ≈ 2,5 MPa (≈ 25 atm) : la colonne théorique dépasse 250 m, d'où l'échelle automatique.",
  build:function(k, S){
    var c = k.canvas(380);
    var P = S.draw.palette;
    var st = {h:0, parts:[[], []], water:[], t:0, side:1};
    var sa = k.select("Côté gauche : soluté", SOLOPT, "none", function(){ st.parts = [[], []]; });
    var ca = k.slider("Concentration gauche", 0, 1, 0.01, 0, "mol/L");
    var sb = k.select("Côté droit : soluté", SOLOPT, "glu", function(){ st.parts = [[], []]; });
    var cb = k.slider("Concentration droite", 0, 1, 0.01, 0.1, "mol/L");
    var th = k.slider("Température", 5, 45, 1, 25, "°C");
    var pa = k.slider("Pression appliquée sur le côté concentré", 0, 4000, 10, 0, "kPa");
    k.button("Isotonique : glucose vs NaCl", function(){ sa.set("glu"); ca.set(0.30); sb.set("nacl"); cb.set(0.15); pa.set(0); st.parts = [[], []]; }, false);
    k.button("Plasma vs eau (37 °C)", function(){ sa.set("none"); ca.set(0); sb.set("nacl"); cb.set(0.15); th.set(37); pa.set(0); st.parts = [[], []]; }, false);
    k.button("Dessalement par osmose inverse", function(){ sa.set("none"); ca.set(0); sb.set("nacl"); cb.set(0.6); th.set(25); pa.set(4000); st.parts = [[], []]; }, false);
    var ro = k.readouts(["Osmolarité gauche", "Osmolarité droite", "Π gauche", "Π droite", "ΔΠ", "Hauteur de colonne h"]);
    var nt = k.note("", "ok");
    function calc(){
      var T = th.value + 273.15, A = SOL[sa.value], B = SOL[sb.value];
      var oa = A.i * (sa.value === "none" ? 0 : ca.value), ob = B.i * (sb.value === "none" ? 0 : cb.value);
      var Pa = oa * 1000 * R * T / 1000, Pb = ob * 1000 * R * T / 1000;   /* kPa */
      var dP = Math.abs(Pb - Pa), high = Pb >= Pa ? 1 : 0;
      var net = dP - pa.value;       /* kPa, positif : l'eau va vers le côté concentré */
      return {T:T, oa:oa, ob:ob, Pa:Pa, Pb:Pb, dP:dP, high:high, net:net, heq:net * 1000 / (RHO * G), eq:dP < 1e-9};
    }
    var lp = k.loop(function(dt){
      var cc = calc(); st.t += dt;
      var tau = 1.8; st.h += (cc.heq - st.h) * (1 - Math.exp(-dt / tau));
      /* particules de soluté : leur nombre suit la concentration */
      [[sa, ca, 0], [sb, cb, 1]].forEach(function(q){
        var s = SOL[q[0].value], want = q[0].value === "none" ? 0 : Math.round(q[1].value * 24), arr = st.parts[q[2]];
        while (arr.length < want){ arr.push({x:rnd(arr.length * 7 + q[2] * 3 + st.t * 0.0) , y:rnd(arr.length * 13 + 5 + q[2]), vx:(rnd(arr.length + 9) - .5), vy:(rnd(arr.length + 21) - .5)}); }
        while (arr.length > want) arr.pop();
        arr.forEach(function(p){ p.x += p.vx * dt * 0.35; p.y += p.vy * dt * 0.35; if (p.x < 0.04 || p.x > 0.96) p.vx *= -1; if (p.y < 0.04 || p.y > 0.96) p.vy *= -1; p.x = Math.max(.02, Math.min(.98, p.x)); p.y = Math.max(.02, Math.min(.98, p.y)); if (Math.random() < dt * 0.8){ p.vx = Math.random() - .5; p.vy = Math.random() - .5; } });
      });
      /* molécules d'eau qui traversent la membrane : flux net tant que le niveau n'a pas atteint l'équilibre */
      if (cc.dP > 1e-9){
        var toward = cc.high === 1 ? 1 : -1, flowDir = (cc.net >= 0 ? 1 : -1) * toward;
        var imb = Math.min(1, Math.abs(cc.net - st.h * RHO * G / 1000) / Math.max(cc.dP, 50));
        if (Math.random() < dt * (3 + 22 * imb)) st.water.push({k:0, dir:flowDir, y:Math.random()});
        if (Math.random() < dt * 3) st.water.push({k:0, dir:-flowDir, y:Math.random()});
      } else if (Math.random() < dt * 5){ st.water.push({k:0, dir:Math.random() < .5 ? 1 : -1, y:Math.random()}); }
      st.water.forEach(function(w){ w.k += dt / 0.9; });
      st.water = st.water.filter(function(w){ return w.k < 1; });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, cc = calc(), cx = W / 2;
      c.clear();
      var armW = Math.min(110, W * 0.26), bottom = H - 50, chanH = 46, top = 46, yM = H * 0.52;
      var xl0 = cx - armW - 34, xl1 = cx - 34, xr0 = cx + 34, xr1 = cx + armW + 34;
      var hs = nice(Math.max(Math.abs(cc.heq), Math.abs(st.h), 0.05)), vis = Math.max(-92, Math.min(92, st.h / hs * 80));
      /* niveau de chaque bras : le côté concentré monte quand vis > 0 */
      var hiR = cc.high === 1, yHi = yM - vis / 2, yLo = yM + vis / 2;
      var yL = hiR ? yLo : yHi, yR = hiR ? yHi : yLo;
      if (cc.dP < 1e-9){ yL = yR = yM - vis / 2 * 0; }
      /* contenant en U */
      var tubeCol = "#8a95a3";
      function fillSide(x0, x1, y, tint, ions){
        ctx.fillStyle = "rgba(90,169,201,.30)"; ctx.fillRect(x0, y, x1 - x0, bottom - y);
        if (tint > 0){ ctx.fillStyle = "rgba(208,138,60," + Math.min(.28, tint * .35) + ")"; ctx.fillRect(x0, y, x1 - x0, bottom - y); }
      }
      var tintA = Math.min(1, cc.oa), tintB = Math.min(1, cc.ob);
      fillSide(xl0, xl1, yL, tintA); fillSide(xr0, xr1, yR, tintB);
      /* canal du bas */
      ctx.fillStyle = "rgba(90,169,201,.30)"; ctx.fillRect(xl1, bottom - chanH + 6, xr0 - xl1, chanH - 6);
      ctx.fillRect(xl0, bottom, xr1 - xl0, 0);
      ctx.strokeStyle = tubeCol; ctx.lineWidth = 3; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(xl0, top); ctx.lineTo(xl0, bottom); ctx.lineTo(xr1, bottom); ctx.lineTo(xr1, top); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xl1, top); ctx.lineTo(xl1, bottom - chanH); ctx.lineTo(xr0, bottom - chanH); ctx.lineTo(xr0, top); ctx.stroke();
      /* membrane au milieu du canal */
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = P.red; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(cx, bottom - chanH); ctx.lineTo(cx, bottom); ctx.stroke(); ctx.restore();
      S.draw.text(c, "membrane semi-perméable", cx, bottom + 16, {size:10.5, color:P.red});
      /* solutés */
      [[xl0, xl1, yL, 0, sa, tintA], [xr0, xr1, yR, 1, sb, tintB]].forEach(function(q){
        var arr = st.parts[q[3]], s = SOL[q[4].value], y0 = q[2] + 6, hh = bottom - q[2] - 12;
        arr.forEach(function(p, idx){
          s.ions.forEach(function(col, j){
            var ox = (rnd(idx * 5 + j * 11) - .5) * 0.05, oy = (rnd(idx * 3 + j * 7) - .5) * 0.05;
            ball(ctx, q[0] + 8 + (p.x + ox) * (q[1] - q[0] - 16), y0 + (p.y + oy) * hh, 4.2, col, 1);
          });
        });
      });
      /* eau qui traverse */
      st.water.forEach(function(w){
        var x = cx + w.dir * (w.k - 0.5) * 70, y = bottom - chanH + 10 + w.y * (chanH - 18);
        ball(ctx, x, y, 3.2, "#5aa9c9", 1);
      });
      /* pression appliquée : piston sur le côté concentré */
      if (pa.value > 0){
        var px0 = hiR ? xr0 : xl0, px1 = hiR ? xr1 : xl1, yy = hiR ? yR : yL;
        ctx.fillStyle = "#5f6b7a"; ctx.fillRect(px0 + 2, yy - 8, px1 - px0 - 4, 8);
        var nw = Math.max(1, Math.round(pa.value / 1000));
        for (var w2 = 0; w2 < nw; w2++){ ctx.fillStyle = "#3b4350"; ctx.fillRect(px0 + 14, yy - 8 - (w2 + 1) * 9, px1 - px0 - 28, 8); }
        S.draw.text(c, S.fmt(pa.value, 0) + " kPa", (px0 + px1) / 2, yy - 8 - (nw + 1) * 9 - 6, {size:11, color:P.ink});
      }
      /* flèche de colonne */
      if (cc.dP > 1e-9 && Math.abs(vis) > 3){
        var xa = hiR ? xr1 + 14 : xl0 - 14;
        S.draw.line(c, xa - 5, yHi, xa + 5, yHi, P.red, 2); S.draw.line(c, xa - 5, yLo, xa + 5, yLo, P.red, 2);
        S.draw.arrow(c, xa, yLo, xa, yHi, P.red, 2); S.draw.arrow(c, xa, yHi, xa, yLo, P.red, 2);
        S.draw.text(c, "h", xa + (hiR ? 10 : -10), (yHi + yLo) / 2, {size:12, color:P.red});
      }
      S.draw.text(c, "gauche", (xl0 + xl1) / 2, top - 18, {size:11.5, color:P.grey});
      S.draw.text(c, "droite", (xr0 + xr1) / 2, top - 18, {size:11.5, color:P.grey});
      S.draw.text(c, "échelle de h : 80 px ≈ " + S.fmt(hs, hs < 1 ? 2 : 0) + " m", 8, H - 8, {size:9.5, color:P.grey, align:"left", weight:600});
      if (cc.dP > 1e-9) S.draw.text(c, cc.net > 0 ? "l'eau va vers la solution la plus concentrée" : cc.net < 0 ? "osmose inverse : l'eau est chassée vers le côté dilué" : "pression appliquée = ΔΠ : plus de flux net", W / 2, H - 26, {size:10.5, color:cc.net < 0 ? P.red : P.acc, align:"center", weight:800});
      /* lectures */
      function atm(p){ return S.fmt(p / 101.325, 1) + " atm"; }
      ro.set(0, S.fmt(cc.oa, 3) + " osmol/L"); ro.set(1, S.fmt(cc.ob, 3) + " osmol/L");
      ro.set(2, S.fmt(cc.Pa, 0) + " kPa (" + atm(cc.Pa) + ")"); ro.set(3, S.fmt(cc.Pb, 0) + " kPa (" + atm(cc.Pb) + ")");
      ro.set(4, S.fmt(cc.dP, 0) + " kPa (" + atm(cc.dP) + ")");
      ro.set(5, S.fmt(Math.abs(st.h), Math.abs(st.h) < 10 ? 2 : 1) + " m" + (st.h < -0.005 ? " (sens inversé)" : ""));
      var msg;
      if (cc.dP < 1e-9) msg = "Les deux côtés ont la même osmolarité : ils sont isotoniques, aucun flux net d'eau (les molécules d'eau passent autant dans un sens que dans l'autre).";
      else if (cc.net > 0) msg = "Le côté " + (cc.high ? "droit" : "gauche") + " est plus concentré. À l'équilibre : ρ·g·h = ΔΠ − P<sub>appl.</sub> = " + S.fmt(cc.net, 0) + " kPa, soit h = " + S.fmt(cc.heq, cc.heq < 10 ? 2 : 1) + " m d'eau.";
      else if (cc.net < 0) msg = "La pression appliquée (" + S.fmt(pa.value, 0) + " kPa) dépasse ΔΠ = " + S.fmt(cc.dP, 0) + " kPa : l'eau est refoulée à travers la membrane vers le côté dilué. C'est le principe du dessalement par osmose inverse.";
      else msg = "La pression appliquée compense exactement ΔΠ : le niveau ne bouge pas.";
      var warn = (cc.oa > 1 || cc.ob > 1.1) ? " Au-delà d'environ 1 osmol/L, la loi de van 't Hoff devient approximative." : "";
      nt.set(msg + " (i supposé entier : dissociation totale idéale.)" + warn, (cc.oa > 1 || cc.ob > 1.1 || cc.net < 0) ? "warn" : "ok");
    });
  }
});

/* ---------- 2. Cryoscopie : deux tubes dans un bain froid, la courbe se trace ---------- */
var X = window.UCE, D = X.D;
var SLV = {
  eau:{n:"eau", p:"eau pure", s:"eau", Tf:0, Kf:1.86, Teb:100, Keb:0.512, Cp:4.18, L:334, bm:2, sol:["glu", "sac", "eg", "ure", "nacl", "cacl2"], haut:true},
  benz:{n:"benzène", p:"benzène pur", s:"benzène", Tf:5.5, Kf:5.12, Teb:80.1, Keb:2.53, Cp:1.74, L:127, bm:1, sol:["naph", "biph"]},
  acet:{n:"acide acétique", p:"acide acétique pur", s:"ac. acétique", Tf:16.6, Kf:3.90, Teb:118.1, Keb:3.07, Cp:2.05, L:195, bm:0.45, sol:["naph", "biph"]}
};
var CRY = {
  glu:{n:"glucose (i = 1)", s:"glucose", i:1, M:180.16, e:[["glucose", "#c9822b", 1]]}, sac:{n:"saccharose (i = 1)", s:"saccharose", i:1, M:342.30, e:[["saccharose", "#c0392b", 1]]}, eg:{n:"éthylène glycol (i = 1, antigel)", s:"glycol", i:1, M:62.07, e:[["éthylène glycol", "#2f95a5", 1]]},
  ure:{n:"urée (i = 1)", s:"urée", i:1, M:60.06, e:[["urée", "#7b5cb8", 1]]}, nacl:{n:"NaCl (i = 2)", s:"NaCl", i:2, M:58.44, e:[["Na⁺", "#8e5bd0", 1], ["Cl⁻", "#2f9e63", 1]]}, cacl2:{n:"CaCl₂ (i = 3)", s:"CaCl₂", i:3, M:110.98, e:[["Ca²⁺", "#e0862a", 1], ["Cl⁻", "#2f9e63", 2]]},
  naph:{n:"naphtalène (i = 1)", s:"naphtalène", i:1, M:128.17, e:[["naphtalène", "#6a7f3a", 1]]}, biph:{n:"biphényle (i = 1)", s:"biphényle", i:1, M:154.21, e:[["biphényle", "#b0567a", 1]]}
};
/* bilan d'énergie, par kg de solvant : refroidissement en (T − T_bain) (constante de temps 240 s pour le liquide) ; pendant la congélation, la chaleur retirée fige le solvant pur et la solution se concentre : T = T_f − ΔT_f/(1 − x). On s'arrête à x = 35 % de solvant solide dans la solution. */
var TAU = 240, DT0 = 3, XF = 0.35;
function refroidir(sv, dTf, Tb){
  var T0 = sv.Tf + DT0, tA = TAU * Math.log((T0 - Tb) / (sv.Tf - Tb)), tB = TAU * Math.log((T0 - Tb) / (sv.Tf - dTf - Tb)), r = sv.Cp / (TAU * sv.L), N = 400, h = XF / N, tt = [tB], i, t = tB;
  function g(x){ return 1 / (r * (sv.Tf - dTf / (1 - x) - Tb)); }   /* dt/dx */
  for (i = 0; i < N; i++){ t += h * (g(i * h) + 4 * g((i + 0.5) * h) + g((i + 1) * h)) / 6; tt.push(t); }
  function liq(t){ return Tb + (T0 - Tb) * Math.exp(-t / TAU); }
  function xs(t){ if (t <= tB) return 0; if (t >= tt[N]) return XF; var a = 0, b = N, m; while (b - a > 1){ m = (a + b) >> 1; if (tt[m] > t) b = m; else a = m; } return h * (a + (t - tt[a]) / (tt[b] - tt[a])); }
  return {tA:tA, tB:tB, tE:tt[N], Tp:function(t){ return t <= tA ? liq(t) : sv.Tf; }, xp:function(t){ return t <= tA ? 0 : Math.min(1, r * (sv.Tf - Tb) * (t - tA)); }, Ts:function(t){ return t <= tB ? liq(t) : sv.Tf - dTf / (1 - xs(t)); }, xs:xs};
}
SFA.sim({
  id:"uc-L08-cryoscopie", ch:"L08", tag:"Colligatives",
  titre:"Cryoscopie : la courbe de refroidissement",
  resume:"Deux tubes dans un bain froid : le solvant pur gèle d’abord, la solution plus tard. Mesure ΔT<sub>f</sub> = i·K<sub>f</sub>·b.",
  but:"Le tube de gauche contient le solvant pur, celui de droite la solution. Suis les deux thermomètres : les cristaux apparaissent plus bas dans la solution, de ΔT<sub>f</sub>. Ce sont des cristaux de solvant pur : la solution qui reste se concentre, et sa température continue de descendre. Change le soluté et la molalité, ou glisse sur la courbe.",
  aRetenir:"ΔT<sub>f</sub> = i·K<sub>f</sub>·b avec b la molalité (mol de soluté par kg de <b>solvant</b>) et K<sub>f</sub> une constante du solvant (eau : 1,86 K·kg·mol<sup>−1</sup>). Pour un solvant donné, ΔT<sub>f</sub> ne dépend que du nombre de particules dissoutes, pas de leur nature. Même loi pour l’élévation ébullioscopique : ΔT<sub>eb</sub> = i·K<sub>eb</sub>·b (eau : 0,512 K·kg·mol<sup>−1</sup>).",
  piege:"La molalité se rapporte à la masse de solvant (en kg), pas au volume de solution. Et il faut compter les particules : NaCl donne i = 2, CaCl₂ i = 3 (dissociation totale idéale). Si on prend i = 1 pour NaCl, on trouve une masse molaire apparente égale à la moitié de la vraie.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var sl = k.select("Solvant", Object.keys(SLV).map(function(q){ return [q, SLV[q].n]; }), "eau", function(){ accorde(); neuf(); });
    var so = k.select("Soluté", Object.keys(CRY).map(function(q){ return [q, CRY[q].n]; }), "nacl", neuf);
    var bS = k.slider("Molalité b", 0, 2, 0.05, 0.5, "mol/kg", neuf);
    var tS = k.slider("Temps écoulé", 0, 100, 1, 0, "%", function(){ demo.stop(); st.play = false; st.mot = null; st.g = 1; st.F = true; });
    k.button("Lecture ▶ / pause", function(){ demo.stop(); st.mot = null; st.F = true; if (tS.value >= 100){ tS.set(0); st.play = true; } else st.play = !st.play; st.w = inv(tS.value); }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["ΔT<sub>f</sub> = i·K<sub>f</sub>·b", "Début de congélation (solution)", "Soluté pour 100 g de solvant", "Masse molaire trouvée si on prend i = 1", "ΔT<sub>eb</sub> = i·K<sub>eb</sub>·b", "Ébullition de la solution"]);
    var nt = k.note("", "ok");
    var st = {M:{}, F:true, g:1, t:0, T:0, w:0, cfg:-1, play:false, mot:null, drag:false, mem:{}, dt:0}, G = {}, tick = X.clock(), MC = {k:""};
    /* solutés compatibles avec le solvant : les autres sont grisés dans la liste */
    function accorde(){ var ok = SLV[sl.value].sol; Array.prototype.forEach.call(so.el.options, function(o){ o.disabled = ok.indexOf(o.value) < 0; }); if (ok.indexOf(so.value) < 0) so.set(ok[0]);
      bS.el.max = SLV[sl.value].bm; bS.set(bS.value); }   /* au-delà de bm, le soluté finirait par cristalliser lui aussi */
    function neuf(){ demo.stop(); st.mot = null; st.mem = {}; st.play = false; st.g = 1; st.F = true; tS.set(100); }
    function mod(){ var key = sl.value + so.value + bS.value; if (MC.k === key) return MC; var sv = SLV[sl.value], sx = CRY[so.value], dT = sx.i * sv.Kf * bS.value, Tb = 5 * Math.floor((sv.Tf - Math.max(20, 1.54 * dT + 10)) / 5); MC = refroidir(sv, dT, Tb); MC.k = key; MC.Tb = Tb; MC.dT = dT; return MC; }
    /* film : descente en 2,1 s, premiers cristaux de la solution à 3,4 s, arrêt sur T_f pendant 1,8 s, puis congélation jusqu'à 12,2 s */
    function film(w){ var M = mod(), P = [[0, 0], [2.1, M.tA], [3.4, M.tB + 1e-6], [5.2, M.tB + 1e-6], [12.2, M.tE]], i; if (w >= 12.2) return 100; for (i = 1; i < 5; i++) if (w <= P[i][0]) return 100 * D.lerp(P[i - 1][1], P[i][1], (w - P[i - 1][0]) / (P[i][0] - P[i - 1][0])) / M.tE; return 100; }
    function inv(v){ var a = 0, b = 12.2, m, i; for (i = 0; i < 24; i++){ m = (a + b) / 2; if (film(m) < v) a = m; else b = m; } return b; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (type === "down" && on){ demo.stop(); st.mot = null; st.play = false; st.g = 1; st.drag = true; } if (st.drag) st.F = true; if (st.drag && type !== "up"){ tS.set(D.clamp(G.ax.ix(p.x) * 60 / mod().tE * 100, 0, 100)); render(); } if (type === "up") st.drag = false; });
    function cristal(ctx, x, y, r, s, dk){ if (r < 1) return; ctx.beginPath(); for (var i = 0; i < 6; i++){ var g = s * 6.28 + i * 1.0472, q = r * (0.84 + 0.22 * X.hs(i + 1, s * 100)); ctx[i ? "lineTo" : "moveTo"](x + Math.cos(g) * q, y + Math.sin(g) * q); } ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, dk ? [[0, "#dcebfa"], [1, "#7fa6cf"]] : [[0, "#ffffff"], [0.55, "#f3f9ff"], [1, "#b4d3ef"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4d6f99" : "#5f97cb"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.moveTo(x - r * 0.45, y - r * 0.1); ctx.lineTo(x + r * 0.2, y - r * 0.45); ctx.stroke(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), sv = SLV[sl.value], sx = CRY[so.value], b = bS.value, M = mod(), dT = M.dT, t = tS.value / 100 * M.tE, Tp = M.Tp(t), Ts = M.Ts(t), xp = M.xp(t), xs = M.xs(t), pr = t >= M.tA, ps = t >= M.tB - 1e-6 && b > 0, i, nul = b < 0.001, Tfs = sv.Tf - dT;
      var CPu = "#5f6b7a", CSo = dk ? "#7fb2ff" : "#1a5fa8", CR = dk ? "#ff8a7e" : "#c8372d";
      function dg(v){ return X.fx(v, 2); } function net(v, d){ return X.fx(v, d).replace(/,0+$/, "").replace(/(,\d*[1-9])0+$/, "$1"); }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var eau = sl.value === "eau", nom = eau ? (nul ? "eau pure" : so.value === "nacl" ? "eau salée" : "eau + " + sx.s) : sv.s + " + " + sx.s, big, small, chip = null;
      if (nul){ big = [["ΔT_{f} = 0"]]; small = ["pas de soluté : les deux tubes gèlent à " + net(sv.Tf, 1) + " °C", "les deux tubes gèlent à " + net(sv.Tf, 1) + " °C"]; }
      else if (ps){ big = [["ΔT_{f} = " + dg(dT) + " K", CR]]; small = ["la solution gèle à " + dg(Tfs) + " °C, le solvant pur à " + net(sv.Tf, 1) + " °C", "solution : " + dg(Tfs) + " °C, pas " + net(sv.Tf, 1) + " °C"]; chip = {t:"i = " + sx.i, c:CSo}; }
      else if (pr){ var Pn = sv.p.charAt(0).toUpperCase() + sv.p.slice(1), gl = net(sv.Tf, 1) + " °C"; big = {a:[[[Pn + " : gèle à " + gl]], [[Pn + " : " + gl]], [["Solvant pur : " + gl]]]}; small = ["", "la solution est encore liquide"]; small[0] = "la solution est à " + dg(Ts) + " °C et reste liquide"; }
      else { big = {a:[[[eau ? "Eau pure ou " + nom + " ?" : "Pur ou en solution ?"]], [["Pure ou en solution ?"]]]}; small = ["laquelle gèle en premier, et à quelle température ?", "lequel des deux gèle en premier ?"]; if (!eau) small[0] = "lequel gèle en premier, et à quelle température ?"; }
      var sy = X.head(ctx, W, big, small, chip);
      /* ---- scène : bain froid, deux tubes, deux sondes ---- */
      var sh = 260, un = ps && dg(Ts) === dg(Tfs);   /* un : premiers cristaux, tant que l’afficheur indique T_f */ D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = (!ps || un) && st.mot || (nul ? ["Deux tubes identiques : même palier", "Deux tubes identiques"] : !pr ? ["Les deux tubes refroidissent dans le bain", "Les deux tubes refroidissent"] : !ps ? [(eau ? "L’eau pure gèle" : "Le solvant pur gèle") + " : palier à " + net(sv.Tf, 1) + " °C", "Le solvant pur gèle"] : un ? ["Premiers cristaux dans la solution"] : ["Les cristaux sont purs : la solution se concentre", "Cristaux purs, solution concentrée", "La solution se concentre"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F); st.F = false;
      var bx = 24, bw = W - 48, bT = sy + 92, bB = sy + sh - 34, tw = sm ? 66 : mob ? 78 : Math.min(108, W * 0.215), cxs = [W * (sm ? 0.29 : 0.28), W * (sm ? 0.71 : 0.72)], tT = sy + 66, tB = bB - 9, CR2 = [[], []], yp = D.lerp(tT + 30, tB, 0.62), rb = tw / 2, lv = tT + 30;
      D.shadow(ctx, W / 2, bB + 5, bw * 0.52, 6, 0.2);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, bT, 0, bB, dk ? [[0, "rgba(70,120,190,.34)"], [1, "rgba(40,80,150,.5)"]] : [[0, "#cfe2f4"], [1, "#a9c9e8"]]); D.rr(ctx, bx, bT + 10, bw, bB - bT - 10, 8); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(bx + 1, bT + 10, bw - 2, 1.6);
        /* brume froide au-dessus du bain */
        for (i = 0; i < 9; i++){ var fx2 = bx + 16 + ((i * 0.117 + st.T * 0.012 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * (bw - 32); ctx.fillStyle = D.rad(ctx, fx2, bT + 9, 0, 24, [[0, dk ? "rgba(190,215,245,.12)" : "rgba(255,255,255,.8)"], [1, "rgba(255,255,255,0)"]]); ctx.save(); ctx.translate(0, (bT + 9) * 0.68); ctx.scale(1, 0.32); ctx.beginPath(); ctx.arc(fx2, bT + 9, 24, 0, 6.2832); ctx.fill(); ctx.restore(); } });
      function tube(x){ ctx.beginPath(); ctx.moveTo(x - rb, tT); ctx.lineTo(x - rb, tB - rb * 0.8); ctx.bezierCurveTo(x - rb, tB, x - rb * 0.55, tB, x, tB); ctx.bezierCurveTo(x + rb * 0.55, tB, x + rb, tB, x + rb, tB - rb * 0.8); ctx.lineTo(x + rb, tT); }
      function demiL(y){ var d = y - (tB - rb * 0.8); return d <= 0 ? rb : rb * Math.sqrt(Math.max(0, 1 - Math.pow(d / (rb * 0.86), 2.4))); }   /* demi-largeur intérieure à la hauteur y */
      [0, 1].forEach(function(z){ var x = cxs[z], f = z ? xs : xp, hl = tB - lv, bas = 0, T = z ? Ts : Tp;
        D.raw(ctx, function(){ ctx.save(); tube(x); ctx.closePath(); ctx.fillStyle = dk ? "#1d2c44" : "#f5f9fd"; ctx.fill(); ctx.clip(); ctx.fillStyle = dk ? "rgba(90,150,215,.38)" : "#d3e7f7"; ctx.fillRect(x - rb, lv, tw, hl); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.35 : 0.9) + ")"; ctx.fillRect(x - rb, lv - 0.5, tw, 1.6);
          /* cristaux de solvant pur : la glace flotte, le benzène et l'acide acétique solides coulent */
          var d = sm ? 11.5 : 13.5, nr = Math.ceil(hl / (d * 0.88)), L = [], rr, cc; for (rr = 0; rr < nr; rr++){ var y = sv.haut ? lv + d * 0.52 + rr * d * 0.88 : tB - d * 0.55 - rr * d * 0.88; if (y > tB - 3 || y < lv + 4) continue; var hw = demiL(y) - d * 0.42, n = Math.max(1, Math.floor(2 * hw / d)); for (cc = 0; cc < n; cc++) L.push([x - hw + (cc + 0.5) * 2 * hw / n + (rr % 2 ? 1 : -1) * d * 0.12, y, rr + 0.9 * X.hs(cc + 3 * z, rr + 5)]); }
          L.sort(function(a, q){ return a[2] - q[2]; }); var nb = Math.max(f * L.length, z ? (ps ? 3.4 * st.g : 0) : (pr && f > 0 ? 1.6 : 0)); for (i = 0; i < L.length && i < nb; i++){ var rc = d * 0.60 * D.ease((nb - i) / 1.6); cristal(ctx, L[i][0], L[i][1], rc, X.hs(i, 31 + z), dk); if (z) bas = Math.max(bas, sv.haut ? L[i][1] + rc : tB - L[i][1] + rc); if (rc > d * 0.4) CR2[z].push([L[i][0], L[i][1], rc]); }
          ctx.restore(); });
        /* soluté : reste dans le liquide, dont la hauteur diminue */
        if (z && !nul){ var y0 = sv.haut ? lv + f * hl * 1.04 + 5 : lv + 6, y1 = sv.haut ? tB - 5 : tB - f * hl * 1.1 - 6, u = Math.max(1, Math.round(10 * b)), E = [], re = sm ? 3.4 : mob ? 3.8 : 4.5, mem = st.mem, M2 = {}, kr = 1 - Math.exp(-8 * st.dt), id = 0; if (u * sx.i > 36) re = Math.min(re, 3.7); if (f <= 0) y0 = lv + 6;
          /* les ions restent sous la glace (ou au-dessus des cristaux tombés au fond) : place de la première rangée laissée libre dès le départ, puis bord réel des cristaux, suivi en douceur */
          var dc = (sm ? 11.5 : 13.5) * 1.15 + 3, lim = sv.haut ? Math.max(y0, lv + dc, bas + 3) : Math.min(y1, tB - dc, tB - bas - 3), kl = 1 - Math.exp(-6 * st.dt); lim = mem.lim == null ? lim : D.lerp(mem.lim, lim, kl); if (bas) lim = sv.haut ? Math.max(lim, bas + 2) : Math.min(lim, tB - bas - 2); M2.lim = lim; if (sv.haut) y0 = lim; else y1 = lim;
          var MX = [], nT = u * sx.i; sx.e.forEach(function(e, w){ for (i = 0; i < u * e[2]; i++) MX.push([(i + 0.5 - 0.2 * w) / (u * e[2]), e[1]]); }); MX.sort(function(p, q){ return p[0] - q[0]; });   /* espèces mélangées de haut en bas */
          MX.forEach(function(e){ var h1 = (0.5 + 0.618034 * id) % 1, h2 = (id + 0.5) / nT, yy = D.lerp(y0 + re, y1 - re, h2) + Math.sin(st.T * 1.1 + id * 2.1) * 2.4, hw = demiL(yy) - re - 4, li = yy < yp + re + 3 ? re + 5.5 : 0, sg = h1 < 0.5 ? -1 : 1, xx = x + sg * (li + Math.abs(h1 - 0.5) * 2 * Math.max(0, hw - li)) + Math.cos(st.T * 0.9 + id * 1.7) * 2.4, m0 = mem[id]; if (m0){ xx = D.lerp(m0[0], xx, kr); yy = D.lerp(m0[1], yy, kr); } E.push({x:xx, y:yy, m:1, id:id, col:e[1], c:[[0, 0, re]]}); id++; });
          X.sep(E, 2, 14, function(e){ e.y = D.clamp(e.y, Math.min(y0 + re, y1 - re), y1 - re); var hw = Math.max(1, demiL(e.y) - re - 4); e.x = D.clamp(e.x, x - hw, x + hw); if (e.y < yp + re + 2 && Math.abs(e.x - x) < re + 4.6) e.x = x + (e.x < x ? -1 : 1) * (re + 4.6); });   /* rien derrière la sonde */ E.forEach(function(e){ M2[e.id] = [e.x, e.y]; X.ball(ctx, e.x, e.y, re, e.col); }); st.mem = M2; }
        /* sonde, verre */
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - 3, 0, x + 3, 0, [[0, "#8d99a9"], [0.45, "#f1f5f9"], [1, "#6d7a8c"]]); D.rr(ctx, x - 2.6, sy + 58, 5.2, yp - sy - 58, 2.6); ctx.fill();
          ctx.save(); tube(x); ctx.closePath(); ctx.clip(); ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(255,255,255," + (dk ? 0.14 : 0.55) + ")"], [0.14, "rgba(255,255,255," + (dk ? 0.05 : 0.2) + ")"], [0.3, "rgba(255,255,255,0)"], [0.85, "rgba(20,50,90,0)"], [1, "rgba(20,50,90,.16)"]]); ctx.fillRect(x - rb, tT, tw, tB - tT); ctx.restore();
          tube(x); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.stroke(); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rb - 4, tT); ctx.lineTo(x - rb, tT); ctx.moveTo(x + rb, tT); ctx.lineTo(x + rb + 4, tT); ctx.lineWidth = 3; ctx.stroke(); });
        var lw = sm ? 80 : 98; D.box(ctx, x - lw / 2 - 5, sy + 33, lw + 10, 29, "#dfe5ec", 6); D.lcd(ctx, x - lw / 2, sy + 37, lw, 21, dg(T) + " °C", sm ? 13.5 : 15.5, z && un ? "#ffd27a" : null); });
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx, bT); ctx.lineTo(bx, bB - 7); ctx.quadraticCurveTo(bx, bB, bx + 7, bB); ctx.lineTo(bx + bw - 7, bB); ctx.quadraticCurveTo(bx + bw, bB, bx + bw, bB - 7); ctx.lineTo(bx + bw, bT); ctx.stroke(); });
      var yb = sv.haut ? bB - 58 : bT + 34; D.T(ctx, "bain", W / 2, yb, {s:mob ? 13 : 14, w:700}); D.T(ctx, X.fx(M.Tb, 0) + " °C", W / 2, yb + 20, {s:mob ? 14 : 16, w:800});
      if (CR2[0].length){ var yc = sv.haut ? lv + 18 : tB - 24, lab = sv.haut && eau ? "glace" : "cristaux", lf = mob ? 12.5 : 14, hw2 = D.tw(ctx, lab, lf, 800) / 2 + 5; D.T(ctx, lab, W / 2, yc, {s:lf, w:800, c:"#3d6a96"});
        /* le trait finit sur le cristal le plus proche */
        [-1, 1].forEach(function(g, z){ var L = CR2[z]; if (!L.length) return; var q = L.slice().sort(function(p, r){ return (g * (p[0] - r[0])) + 1.4 * (Math.abs(p[1] - yc) - Math.abs(r[1] - yc)); })[0], ex = q[0] - g * q[2] * 0.35; D.line(ctx, [[W / 2 + g * hw2, yc], [ex, q[1]]], "rgba(61,106,150,.75)", 1.4); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#cfe0f5" : "#3d6a96"; ctx.beginPath(); ctx.arc(ex, q[1], 2.2, 0, 6.2832); ctx.fill(); }); }); }
      /* étiquettes sous le bain */
      var ly = sy + sh - 15, fz = mob ? 13 : 15; var tp = X.pick(ctx, [sv.p, sv.s + " pur"], fz - 1, 800, W * 0.41); D.T(ctx, tp, cxs[0], ly, {s:X.fit2(ctx, tp, W * 0.41, fz), w:800, c:CPu});
      var LG = nul ? [] : sx.e, lt = nul ? sv.p : LG.length > 1 ? sv.s + " + " : sv.s + " + ", wt = D.tw(ctx, lt, fz, 800), wl = LG.reduce(function(m, e){ return m + D.tw(ctx, e[0], fz, 800) + 17; }, 0), kz = 1; if (!nul && (wt + wl) * 0.85 > W * 0.46){ lt = "+ "; wt = D.tw(ctx, lt, fz, 800); } while (kz > 0.72 && (wt + wl) * kz > W * 0.46) kz -= 0.03; fz = Math.max(11, fz * kz); wt = D.tw(ctx, lt, fz, 800); wl = LG.reduce(function(m, e){ return m + D.tw(ctx, e[0], fz, 800) + 17; }, 0);
      var x0 = Math.min(cxs[1] - (wt + wl) / 2, W - 20 - wt - wl); D.T(ctx, lt, x0, ly, {s:fz, w:800, c:CSo, a:"left"}); x0 += wt; LG.forEach(function(e){ X.ball(ctx, x0 + 6, ly, 4.6, e[1]); D.T(ctx, e[0], x0 + 13, ly, {s:fz, w:800, c:CSo, a:"left"}); x0 += D.tw(ctx, e[0], fz, 800) + 17; });
      /* ---- courbe T(t) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      /* à droite des courbes, une bande libre où ΔT_f reste écrite : les points n’y passent jamais ; fa = courbe de l’essai précédent (démo) */
      var fa = st.fant, pw = W - 76, lr = dg(dT) + " K", LB = fa ? [[sx.s + " : " + lr, sx.s + " " + lr, lr], [fa.n + " : " + dg(fa.dT) + " K", fa.n + " " + dg(fa.dT) + " K", dg(fa.dT) + " K"]] : [["ΔT_{f} = " + lr, lr]], fr = mob ? 13 : 14, mr = pw * (fa ? 0.36 : 0.30), ta = X.pick(ctx, LB[0], fr, 800, mr), tb = fa ? X.pick(ctx, LB[1], fr - 1, 800, mr) : "", zr = nul ? 0 : Math.max(D.tw(ctx, ta, fr, 800), fa ? D.tw(ctx, tb, fr - 1, 800) : 0) + (fa ? 40 : 30);
      var tm = Math.max(M.tE, fa ? fa.m.tE : 0), dr = Math.max(dT, fa ? fa.dT : 0), lo = sv.Tf - Math.max(3.2, 1.72 * dr), hi = sv.Tf + DT0 + 0.5, x1 = tm / 60 / (1 - zr / pw), a = X.plot(ctx, {L:48, R:W - 28, T:gy + 32, B:gy + gh - 82, x0:0, x1:x1, y0:lo, y1:hi, xt:X.ticks(0, x1, mob ? 5 : 8), yt:X.ticks(lo, hi, 6), yl:"T (°C)", ylx:22, xl:"t (min)"}); G.ax = a; G.plot = [a.L, a.T, a.X(tm / 60) + 6, a.B];
      function P(f, t1, n){ var L = []; for (i = 0; i <= n; i++){ var tt = t1 * i / n; L.push([a.X(tt / 60), a.Y(f(tt))]); } return L; }
      var yA = a.Y(sv.Tf), yB = a.Y(Tfs), yG = fa ? a.Y(sv.Tf - fa.dT) : 0, GF = "#7f8b9a";
      X.clipFn(ctx, a, function(){ if (pr) D.line(ctx, [[a.L, yA], [a.R, yA]], D.rgba("#5f6b7a", 0.55), 1.2, [3, 4]); if (ps) D.line(ctx, [[a.L, yB], [a.R, yB]], D.rgba("#1a5fa8", 0.6), 1.2, [3, 4]); if (fa){ D.line(ctx, P(fa.m.Ts, fa.m.tE, 160), GF, 2.4, [7, 5]); D.line(ctx, [[a.X(fa.m.tB / 60), yG], [a.R, yG]], GF, 1.1, [3, 4]); } D.line(ctx, P(M.Tp, t, 160), CPu, 3); if (!nul) D.line(ctx, P(M.Ts, t, 160), CSo, 3.2); });
      var hal = {halo:X.halo(ctx), hw:4.5}, xl = a.X(tm / 60 * 0.74); function et(t, x, y, z, col, al){ D.T(ctx, t, x, y, {s:z, w:800, c:col, a:al, halo:hal.halo, hw:hal.hw}); }
      if (pr) et(X.pick(ctx, [sv.p, "solvant pur", "pur"], 13.5, 800, (a.X(tm / 60) - a.X(M.tB / 60)) * 0.8), xl, yA - 13, 13.5, CPu, "center"); if (ps && !fa) { var ws = D.tw(ctx, "solution", 13.5, 800), xs0 = a.X(M.tB / 60) + 16; et("solution", xs0, Math.min(a.B - 7, a.Y(M.Ts((a.ix(xs0 + ws)) * 60)) + 14), 13.5, CSo, "left"); }
      var xq = a.X(tm / 60) + (fa ? 24 : 16); function fl(x, y, col){ if (y - yA < 6) return; var h = Math.min(7, (y - yA) * 0.4); D.arrow(ctx, x, yA + 1, x, y, col, 2.2, h); D.arrow(ctx, x, y - 1, x, yA, col, 2.2, h); }
      if (fa){ fl(xq - 11, yG, GF); et(tb, xq + 9, ps ? (Math.max(yB, yA + 14) + yG) / 2 + 2 : (yA + yG) / 2, fr - 1, D.MUT, "left"); }
      if (ps && dT > 0.02){ fl(xq, yB, CR); et(ta, xq + 9, yB - yA > 15 ? (yA + yB) / 2 : fa ? yA - 9 : yB + 13, fr, CR, "left"); }
      if (pr) X.dot(ctx, a.X(t / 60), a.Y(Tp), CPu, 5.5); X.dot(ctx, a.X(t / 60), a.Y(Ts), nul ? CPu : CSo, 6.5);
      /* calculs */
      var LL, l1 = sx.i + " × " + dg(sv.Kf) + " × " + dg(b) + " = ", rK = [dg(dT) + " K", CR], roule = (demo.on || st.play) && tS.value < 100, bc = X.sg(b / (1 - xs), roule ? 2 : 3) + " mol/kg", pg = X.fx(xs * 100, roule ? 0 : 1) + " %";   /* moins de décimales tant que le film avance */ if (nul) LL = [[["b = 0 : ΔT_{f} = 0 K", D.MUT]], {a:[[["ajoute du soluté pour abaisser le point de congélation", D.MUT]], [["ajoute du soluté pour abaisser T_{f}", D.MUT]]]}]; else if (!ps) LL = [[["ΔT_{f} = i·K_{f}·b", D.MUT]], {a:[[["i : particules par formule ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; b : molalité", D.MUT]]]}];
      else LL = [{a:[[["ΔT_{f} = i·K_{f}·b = " + l1], rK], [["ΔT_{f} = " + l1], rK]]}, st.mot2 ? {a:st.mot2.map(function(q){ return [[q, CSo]]; })} : un ? {a:[[["T_{f} = " + net(sv.Tf, 1) + " − " + dg(dT) + " = " + dg(Tfs) + " °C au premier cristal", CSo]], [["1^{er} cristal à " + dg(Tfs) + " °C", CSo]]]} : {a:[[[pg + " du solvant gelé : b vaut " + bc + ", la solution est à " + dg(Ts) + " °C", CSo]], [[pg + " du solvant gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b = " + bc, CSo]]]}];
      X.lines(ctx, LL, 24, gy + gh - 36, 22, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      var m1 = b * sx.M / 10, dE = sx.i * sv.Keb * b; ro.set(0, dg(dT) + " K"); ro.set(1, dg(Tfs) + " °C (pur : " + net(sv.Tf, 1) + " °C)"); ro.set(2, X.fx(m1, 2) + " g"); ro.set(3, nul ? "—" : X.fx(sx.M / sx.i, 1) + " g/mol (réelle : " + X.fx(sx.M, 1) + ")"); ro.set(4, X.fx(dE, 3) + " K"); ro.set(5, X.fx(sv.Teb + dE, 2) + " °C (pur : " + net(sv.Teb, 1) + " °C)");
      var wa = !nul && sx.i > 1 ? " Pour un électrolyte, l’écart à cette loi existe dès les faibles concentrations : les ions s’attirent. À faible concentration, l’i mesuré est un peu plus petit que " + sx.i + " ; à forte concentration, l’écart peut s’inverser." : "", wb = b > 1 ? " Au-delà d’environ 1 mol/kg, l’écart devient notable pour tous les solutés." : "";
      nt.set("Modèle simplifié : solution idéale, pas de surfusion, seul le solvant cristallise, et on s’arrête à 35 % de solvant gelé dans la solution." + (eau ? " En réalité, l’eau salée finit par se figer entièrement vers −21 °C (point eutectique)." : "") + (sx.i > 1 && !nul ? " Avec i = 1, on déduirait une masse molaire " + sx.i + " fois trop faible : il faut compter les ions." : "") + (eau ? "" : " b est limitée à " + net(sv.bm, 2) + " mol/kg : au-delà, le soluté finirait par cristalliser lui aussi pendant le refroidissement.") + " Dans le tube : une entité dissoute dessinée pour 0,1 mol/kg de chaque." + wa + wb, wb ? "warn" : "ok");
    }
    accorde(); k.draw(render);
    var SEL = refroidir(SLV.eau, 1.86, -20);   /* essai au NaCl, gardé en gris pendant l’essai au glucose */
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.fant = null; st.mot2 = null;
      if (demo.on){ st.t += dt; if (st.t > 30.4) st.t = 0; var u = st.t, q = u < 14.4 ? 0 : 1, w = Math.max(0, u - (q ? 15.2 : 0.25)); if (st.cfg !== q){ st.cfg = q; st.F = true; sl.set("eau"); accorde(); so.set(q ? "glu" : "nacl"); bS.set(0.5); st.mem = {}; } tS.set(film(w)); st.g = X.u(w, 3.4, 4.5);
        st.mot = q ? (w < 2.1 ? ["Même molalité, mais du glucose : i = 1", "Et avec du glucose (i = 1) ?"] : w < 3.4 ? ["Le glucose abaissera-t-il autant T_{f} ?", "T_{f} baissera-t-elle autant ?"] : w < 8 ? ["Deux fois moins de particules : ΔT_{f} ÷ 2", "Moitié moins de particules : ΔT_{f} ÷ 2", "2 fois moins de particules"] : null) : null; st.fant = q ? {m:SEL, dT:1.86, n:"NaCl"} : null;
        st.mot2 = q && w < 8 ? ["NaCl : i = 2, ΔT_{f} = 1,86 K ; glucose : i = 1, la moitié", "NaCl : i = 2 ; glucose : i = 1, la moitié"] : null; }
      else if (st.play){ st.w += dt; st.g = X.u(st.w, 3.4, 4.5); tS.set(film(st.w)); if (tS.value >= 100) st.play = false; }
      render(); }).play();
  }
});

})();
