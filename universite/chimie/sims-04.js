/* Chimie BA1 · c04 · Liquides, solides et forces intermoléculaires — contenu SFA original */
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
(function(){
/* aides communes aux simulations refaites le 26/12/2026 (style « labo épuré » et « schéma 2D », bloc LABC) */
var D = window.LABC;
/* horloge réelle : la démo garde son rythme même si la page dessine lentement */
function clock(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; }
/* premier texte de la liste qui tient dans la largeur */
function pick(ctx, L, s, w, mx){ for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; }
/* texte en plusieurs couleurs : P = [[texte, couleur], …] ; renvoie la largeur */
function segW(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; }
function segT(ctx, P, x, y, s, a, halo){ var w = segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo}); }); return w; }
/* bandeau du haut : grande valeur, phrase (du plus long au plus court), pastille facultative à droite */
function headCard(ctx, W, big, small, chip){
  var mob = W < 420, hh = 72, s = mob ? 23 : 27; D.card(ctx, 10, 10, W - 20, hh);
  while (s > 15 && segW(ctx, big, s) > W - 52) s -= 0.5;
  var bw = segT(ctx, big, 26, 10 + hh * 0.4, s, "left");
  if (chip){ var cs = 12; if (26 + bw + 14 + D.tagW(ctx, chip.t, {s:cs}) < W - 24) D.tag(ctx, chip.t, W - 26, 10 + hh * 0.4, {s:cs, a:"right", c:chip.c}); }
  var L = Array.isArray(small) ? small : [small], ss = mob ? 12 : 13, t = pick(ctx, L, ss, 600, W - 50); while (ss > 11 && D.tw(ctx, t, ss, 600) > W - 50) ss -= 0.5;
  D.T(ctx, t, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
  return 10 + hh + 10;   /* y de la carte suivante */
}
/* nombre à d décimales, zéros gardés (« 1,50 ») */
function fx(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); }
function sg(n){ return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }
/* hauteur selon la largeur, et téléphones étroits : sous 335 px de large, on dessine pour 335 px puis on réduit l'ensemble (souris comprise) */
function adaptN(c, hf){ var LW = 335, w0 = c.W, h0 = c.H, ptr = c.pointer; function f(){ return Math.min(1, w0 / LW); }
  Object.defineProperty(c, "W", {configurable:true, get:function(){ return Math.max(LW, w0); }, set:function(v){ w0 = v; }}); Object.defineProperty(c, "H", {configurable:true, get:function(){ return h0 / f(); }, set:function(v){ h0 = v; }});
  c.clear = function(){ var d = c.cv.width / w0 * f(); c.ctx.setTransform(d, 0, 0, d, 0, 0); c.ctx.clearRect(0, 0, c.W, c.H); };
  c.pointer = function(fn){ ptr(function(type, p){ var z = window.SFA && SFA.studio ? 1 : f(); fn(type, {x:p.x / z, y:p.y / z}); }); };
  D.adapt(c, function(w){ return w < LW ? hf(LW) * w / LW : hf(w); }); }
/* projection 3D : rotation (yaw, pitch) puis léger effet de perspective */
function rot3(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
var ACOL = {H:"#eef1f5", C:"#4b5563", N:"#2f5fd0", O:"#d63a2f", F:"#6cbf4f", Cl:"#2fa84f", Br:"#a33a2a", I:"#7b3fa8", B:"#e08a5a", S:"#d9b92b", P:"#e08a1e", Xe:"#3aa6b9", Na:"#8a5cc4", K:"#6d4fc4", Li:"#9a6ad0", Mg:"#5aa88a", Si:"#c9a15a", Cu:"#c8774a", Fe:"#8a93a3", Si2:"#c9a15a"};
/* boule d'atome avec liseré (l'hydrogène reste visible sur fond blanc) ; couleurs vraies aussi en mode studio */
function atom3(ctx, x, y, r, el, lab, ls){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, ACOL[el] || "#8a93a3"); ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore();
  if (lab) D.T(ctx, lab, x, y + 0.5, {s:ls || Math.max(11, r * 0.9), w:800, c:el === "H" ? "#13233a" : "#ffffff"}); }); }
/* liaison en bâtonnet clair */
function stick3(ctx, x1, y1, x2, y2, w){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; [[dk ? "#4a586e" : "#7c8796", w], [dk ? "#8a99b0" : "#c3cbd6", w * 0.62], [dk ? "#b9c5d8" : "#f1f4f8", w * 0.22]].forEach(function(q){ ctx.strokeStyle = q[0]; ctx.lineWidth = q[1]; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }); ctx.restore(); }); }
/* fond de carte (blanc, ou bleu nuit en mode studio), posé sans traduction de couleur */
function cardFill(ctx, day){ D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#16243a" : day || "#ffffff"; }); }
var R = 8.314, NA = 6.022e23, G = 9.81;
function rot(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
}

/* ---------- 1. Forces intermoléculaires et températures d'ébullition (refonte lot CB, 26/12/2026 : tubes dans une enceinte qu'on réchauffe) ---------- */
/* composé : [formule, nom, Téb (°C), Tfus (°C), électrons, M (g/mol), force dominante H / D / L, dessin] */
var EB = (function(){
  var X = {C:"#4b5563", Si:"#8a8f99", Ge:"#6f8796", Sn:"#9aa0a6", N:"#2f5fd0", P:"#e08a1e", As:"#8a6ab0", Sb:"#6f7d8c", O:"#d63a2f", S:"#d9b92b", Se:"#c87a3a", Te:"#9a7a5a", F:"#6cbf4f", Cl:"#2fa84f", Br:"#a33a2a", I:"#7b3fa8"};
  function hy(f, n, t, m, e, M, k, el, nh){ return {f:f, n:n, t:t, m:m, e:e, M:M, k:k, el:el, nh:nh}; }
  var H = {
    "14":[hy("CH₄", "méthane", -161.5, -182.5, 10, 16.0, "L", "C", 4), hy("SiH₄", "silane", -111.9, -185, 18, 32.1, "L", "Si", 4), hy("GeH₄", "germane", -88.5, -165, 36, 76.7, "L", "Ge", 4), hy("SnH₄", "stannane", -52, -146, 54, 122.7, "L", "Sn", 4)],
    "15":[hy("NH₃", "ammoniac", -33.3, -77.7, 10, 17.0, "H", "N", 3), hy("PH₃", "phosphine", -87.7, -133, 18, 34.0, "D", "P", 3), hy("AsH₃", "arsine", -62.5, -116, 36, 77.9, "D", "As", 3), hy("SbH₃", "stibine", -17, -88, 54, 124.8, "D", "Sb", 3)],
    "16":[hy("H₂O", "eau", 100, 0, 10, 18.0, "H", "O", 2), hy("H₂S", "sulfure d'hydrogène", -60.3, -85.5, 18, 34.1, "D", "S", 2), hy("H₂Se", "séléniure d'hydrogène", -41.3, -65.7, 36, 81.0, "D", "Se", 2), hy("H₂Te", "tellurure d'hydrogène", -2, -49, 54, 129.6, "D", "Te", 2)],
    "17":[hy("HF", "fluorure d'hydrogène", 19.5, -83.6, 10, 20.0, "H", "F", 1), hy("HCl", "chlorure d'hydrogène", -85, -114.2, 18, 36.5, "D", "Cl", 1), hy("HBr", "bromure d'hydrogène", -66.4, -86.9, 36, 80.9, "D", "Br", 1), hy("HI", "iodure d'hydrogène", -35.4, -50.8, 54, 127.9, "D", "I", 1)]
  };
  /* squelettes (longueur de liaison = 1) */
  function zig(n){ var P = [], i; for (i = 0; i < n; i++) P.push([i * 0.866, i % 2 ? 0.5 : 0]); return P; }
  function sk(n, br){ var P = zig(n), B = [], i; for (i = 1; i < n; i++) B.push([i - 1, i]); (br || []).forEach(function(b){ P.push([b[1], b[2]]); B.push([b[0], P.length - 1]); }); return {P:P.map(function(p){ return ["C", p[0], p[1]]; }), B:B}; }
  var neo = {P:[["C", 0, 0], ["C", 1, 0], ["C", -1, 0], ["C", 0, 1], ["C", 0, -1]], B:[[0, 1], [0, 2], [0, 3], [0, 4]]};
  function al(f, n, t, m, e, M, s){ return {f:f, n:n, t:t, m:m, e:e, M:M, k:"L", s:s}; }
  var CH = [["CH₄", "méthane", -161.5, -182.5], ["C₂H₆", "éthane", -88.6, -182.8], ["C₃H₈", "propane", -42.1, -187.7], ["C₄H₁₀", "butane", -0.5, -138.3], ["C₅H₁₂", "pentane", 36.1, -129.7], ["C₆H₁₄", "hexane", 68.7, -95.3], ["C₇H₁₆", "heptane", 98.4, -90.6], ["C₈H₁₈", "octane", 125.7, -56.8]].map(function(a, i){ return al(a[0], a[1], a[2], a[3], 8 * (i + 1) + 2, +(12.011 * (i + 1) + 1.008 * (2 * i + 4)).toFixed(1), sk(i + 1)); });
  var IS = [al("C₅H₁₂", "pentane", 36.1, -129.7, 42, 72.2, sk(5)), al("C₅H₁₂", "2-méthylbutane", 27.8, -159.9, 42, 72.2, sk(4, [[1, 0.866, 1.5]])), al("C₅H₁₂", "2,2-diméthylpropane", 9.5, -16.6, 42, 72.2, neo),
    al("C₆H₁₄", "hexane", 68.7, -95.3, 50, 86.2, sk(6)), al("C₆H₁₄", "3-méthylpentane", 63.3, -163, 50, 86.2, sk(5, [[2, 1.732, -1]])), al("C₆H₁₄", "2-méthylpentane", 60.3, -153.7, 50, 86.2, sk(5, [[1, 0.866, 1.5]])), al("C₆H₁₄", "2,3-diméthylbutane", 58.0, -128.5, 50, 86.2, sk(4, [[1, 0.866, 1.5], [2, 1.732, -1]])), al("C₆H₁₄", "2,2-diméthylbutane", 49.7, -99.8, 50, 86.2, sk(4, [[1, 0.366, 1.366], [1, 1.366, 1.366]]))];
  /* masses voisines : seconde molécule placée par rot (degrés) et translation ; hb = [molécule, atome, molécule, atome] */
  var MM = [al("C₄H₁₀", "butane", -0.5, -138.3, 34, 58.1, sk(4)),
    {f:"C₃H₆O", n:"propanone", t:56, m:-94.7, e:32, M:58.1, k:"D", s:{P:[["C", 0, 0], ["O", 0, 1.05], ["C", -0.87, -0.5], ["C", 0.87, -0.5]], B:[[0, 1, 2], [0, 2], [0, 3]], rot:180, tr:[1.95, 0.9], ds:[[0, "δ+"], [1, "δ−"]]}},
    {f:"C₃H₈O", n:"propan-1-ol", t:97, m:-126, e:34, M:60.1, k:"H", s:{P:[["C", 0, 0], ["C", 0.866, 0.5], ["C", 1.732, 0], ["O", 2.598, 0.5], ["H", 3.4, 0.12]], B:[[0, 1], [1, 2], [2, 3], [3, 4]], Q:[["C", 7, 0.14], ["C", 6.14, -0.36], ["C", 5.27, 0.14], ["O", 4.41, -0.36], ["H", 4.41, -1.22]], hb:[[0, 4, 1, 3]], go:0}},
    {f:"C₂H₄O₂", n:"acide éthanoïque", t:118, m:16.6, e:32, M:60.1, k:"H", s:{P:[["C", -1, 0], ["C", 0, 0], ["O", 0.55, 1.05], ["O", 0.6, -1.05], ["H", 1.5, -1.12]], B:[[0, 1], [1, 2, 2], [1, 3], [3, 4]], rot:180, tr:[3.75, 0], hb:[[0, 4, 1, 2], [1, 4, 0, 2]]}}];
  var TEN = [H["14"][0], H["15"][0], H["17"][0], H["16"][0]];
  /* seconde molécule d'un hydrocarbure : décalée vers le bas jusqu'au contact (distance minimale 1,5) ; contacts = paires proches */
  CH.concat(IS, MM).forEach(function(q){ var s = q.s, P = s.P; if (s.Q) s.rot = 0; else if (s.rot === undefined){ var d = 0; P.forEach(function(a){ P.forEach(function(b){ var dx = a[1] - b[1], r = 1.5 * 1.5 - dx * dx; if (r > 0) d = Math.max(d, a[2] - b[2] + Math.sqrt(r)); }); }); s.tr = [0, d]; s.rot = 0; s.ct = []; P.forEach(function(a, i){ P.forEach(function(b, j){ var D2 = Math.hypot(a[1] - b[1], b[2] + d - a[2]); if (D2 < 1.62) s.ct.push([i, j]); }); }); }
    var c = Math.cos(s.rot * Math.PI / 180), z = Math.sin(s.rot * Math.PI / 180); if (!s.Q) s.Q = P.map(function(a){ return [a[0], a[1] * c - a[2] * z + s.tr[0], a[1] * z + a[2] * c + s.tr[1]]; });
    var xs = P.concat(s.Q).map(function(a){ return a[1]; }), ys = P.concat(s.Q).map(function(a){ return a[2]; }); s.cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2; s.cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2; s.R = 0; P.concat(s.Q).forEach(function(a){ s.R = Math.max(s.R, Math.hypot(a[1] - s.cx, a[2] - s.cy)); }); });
  /* μ (D) : tables de moments en phase gazeuse (NIST CCCBDB), null = très faible ; nh4 = liaisons H par molécule dans le liquide */
  var MUH = {"NH₃":1.47, "PH₃":0.58, "AsH₃":0.20, "SbH₃":0.12, "H₂O":1.85, "H₂S":0.98, "H₂Se":0.63, "H₂Te":null, "HF":1.83, "HCl":1.11, "HBr":0.83, "HI":0.45}, NHB = {"H₂O":4, "HF":2, "NH₃":2};
  Object.keys(H).forEach(function(g){ H[g].forEach(function(q){ q.mu = g === "14" ? 0 : MUH[q.f]; q.hb = NHB[q.f] || 0; }); }); CH.concat(IS).forEach(function(q){ q.mu = 0; q.hb = 0; }); [[0, 0], [2.88, 0], [1.58, 2], [1.70, 2]].forEach(function(v, i){ MM[i].mu = v[0]; MM[i].hb = v[1]; });
  return {X:X, H:H, ch:CH, is:IS, mm:MM, ten:TEN};
})();
SFA.sim({
  id:"uc-c04-forces-ebullition", ch:"c04", tag:"Forces",
  titre:"Forces intermoléculaires et température d'ébullition",
  resume:"Réchauffe une rangée de tubes : chaque liquide bout à son tour. Hydrures des groupes 14 à 17, molécules à 10 électrons, chaînes d'alcanes, isomères, masses voisines : la température d'ébullition révèle la force des interactions entre molécules.",
  but:"La température de l'enceinte monte : dès qu'un liquide atteint sa température d'ébullition, il bout, et son point s'inscrit sur le graphe, juste sous son tube. La loupe montre ce qui retenait ses molécules : liaisons hydrogène, dipôles, ou forces de London seules. Choisis une série, clique sur un tube, ou règle toi-même la température.",
  aRetenir:"London (toutes les molécules ; croît avec le nombre d'électrons, donc avec la polarisabilité du nuage, et avec la surface de contact) &lt; dipôle–dipôle (molécules polaires) &lt; liaison hydrogène (X–H···Y avec X, Y = F, O, N), à tailles comparables. Dans un groupe sans liaison hydrogène, T<sub>éb</sub> croît avec le nombre d'électrons ; NH₃, H₂O et HF sortent de la série à cause des liaisons H.",
  piege:"Quand un liquide bout, on sépare les molécules les unes des autres : on ne casse pas leurs liaisons covalentes. HF (19,5 °C) bout plus bas que H₂O bien que sa liaison H soit plus forte : il en forme environ 2 par molécule, contre 4 au plus pour H₂O (2 H donneurs et 2 doublets accepteurs). Le nombre de liaisons H compte autant que leur force. La tendance tracée est une droite sur trois points : un repère, pas une loi.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    var md = k.seg("Série", [["hyd", "Hydrures"], ["ten", "10 électrons"], ["ch", "Chaînes"], ["is", "Isomères"], ["mm", "Même M"]], "hyd", function(){ demo.stop(); run(); });
    var gp = k.seg("Groupe des hydrures", [["14", "14"], ["15", "15"], ["16", "16"], ["17", "17"]], "16", function(){ demo.stop(); md.set("hyd"); run(); });
    var ts = k.slider("Température de l'enceinte", -190, 135, 1, -95, "°C", function(){ demo.stop(); st.run = false; st.cool = 0; st.hold = 9; });
    var tend = k.toggle("Tendance des périodes 3 à 5 (hydrures)", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.step = 0; tend.set(true); md.set("hyd"); gp.set("16"); run(); });
    k.button("Réchauffer à nouveau", function(){ demo.stop(); run(); });
    var ro = k.readouts(["Composé", "T d'ébullition", "Électrons · masse molaire", "Force qui domine", "Écart à la tendance"]);
    var nt = k.note("", "");
    var SEQ = [["hyd", "16", 5.4], ["ten", "", 7.6], ["is", "", 7.6], ["ch", "", 7.6], ["mm", "", 9.3], ["hyd", "17", 5.4]], KC = {L:"#5f6b7a", D:"#e08a1e", H:"#1a5fa8"};
    var st = {T:0, u:0, run:true, sel:-1, lv:[], seen:[], step:0, hold:0, bub:[], last:null}, G = {tb:[]}, tick = clock(), i;
    for (i = 0; i < 12; i++) st.bub.push([Math.random(), Math.random(), 0.7 + Math.random() * 0.6]);
    /* force qui fixe l'ordre : pour les hydrures des périodes 3 à 5, c'est London, même s'ils sont un peu polaires */
    function dom(q){ return q.k === "H" ? "H" : q.k === "D" && !q.el ? "D" : "L"; }
    function kname(q){ return q.k === "H" ? "liaisons hydrogène" : q.el && q.k === "D" ? "London (molécule un peu polaire)" : q.k === "D" ? "dipôle–dipôle" : "London"; }
    /* série figée au départ : dans la démo, seulement les trois isomères de C₅H₁₂ */
    function list(){ return st.L; }
    function serie(){ return md.value === "hyd" ? EB.H[gp.value] : md.value === "is" && demo.on ? EB.is.slice(0, 3) : EB[md.value]; }
    function rng(){ var a = list().map(function(q){ return q.t; }); return [Math.max(-190, Math.min.apply(null, a) - (md.value === "is" ? 14 : 26)), Math.max.apply(null, a)]; }
    function run(){ st.L = serie(); var r = rng(); st.u = 0; st.run = true; st.hold = 0; st.sel = -1; st.auto = -1; st.last = null; st.wait = 0; st.cool = 0; st.pre = 2.4; st.seen = list().map(function(){ return 0; }); st.lv = list().map(function(){ return 1; }); st.at = list().map(function(){ return -9; }); st.Tx = Math.max(-190, r[0] - 20); ts.set(st.Tx); }
    run();
    function fit(L){ var xs = [3, 4, 5], y = [L[1].t, L[2].t, L[3].t], my = (y[0] + y[1] + y[2]) / 3, a = (y[2] - y[0]) / 2; return {a:a, b:my - 4 * a, at:function(x){ return a * x + my - 4 * a; }}; }
    c.pointer(function(type, p){
      var h = -1; G.tb.forEach(function(q, j){ if (p.x > q.x - q.s / 2 && p.x < q.x + q.s / 2 && p.y > q.y0 && p.y < G.yb) h = j; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : "default"; return; }
      if (type === "down" && h >= 0){ demo.stop(); st.sel = h; if (st.cool > 0) st.cool = 0, st.hold = 9; render(); }
    });
    function ball2(ctx, x, y, r, el){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, el === "H" ? "#eef1f5" : EB.X[el]); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    /* loupe : ce qui retient les molécules ; phase = 0 liquide (ou solide), 1 ébullition, 2 gaz */
    function loupe(ctx, q, x, y, r, phase, cyc){
      var dk = D.dk(ctx), u = r / 74, i, vib = phase ? 1.6 : 0.9;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; cardFill(ctx); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = phase === 2 ? (dk ? "rgba(120,160,220,.05)" : "#fbfcfe") : dk ? "rgba(110,160,230,.18)" : "#e8f2fb"; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); });
      /* liaison hydrogène : dessinée seulement si le H pointe vers l'atome voisin (angle X–H···Y > 150°) à la bonne distance, sinon elle est rompue */
      function hbok(d, h, a, d0){ var ux = d[0] - h[0], uy = d[1] - h[1], vx = a[0] - h[0], vy = a[1] - h[1], L = Math.hypot(vx, vy); return L < d0 * 1.25 && L > d0 * 0.65 && (ux * vx + uy * vy) / (Math.hypot(ux, uy) * L || 1) < -0.8660; }
      function hb(a, b, str){ D.line(ctx, [a, b], str ? D.ORANGE : "#1f6fd1", 3, [4, 4]); }
      function osc(j){ return [Math.sin(st.T * 5 + j * 2.1) * vib, Math.cos(st.T * 4.3 + j * 1.7) * vib]; }
      var out = phase === 1 ? D.ease(D.clamp(cyc * 1.35 - 0.2, 0, 1)) * 1.7 * r : 0;
      if (q.el){   /* hydrure : trois molécules */
        var big = q.el === "N" || q.el === "O" || q.el === "F", rc = (big ? 15 : q.el === "C" ? 16 : 19) * u, rh = 8.2 * u, M = [], ds = (q.k === "H" ? 37 : 32) * u;
        for (i = 0; i < 3; i++){ var a = (90 + 120 * i) * Math.PI / 180 + 0.12 * Math.sin(st.T * 0.6), o = osc(i), px = x + Math.cos(a) * ds + o[0], py = y - Math.sin(a) * ds + 4 * u + o[1], lx0 = px, ly0 = py; if (phase === 1 && i === 0) py -= out; if (phase === 2){ var g = 0.55 + 0.35 * Math.sin(st.T * 0.9 + i * 2); px = x + Math.cos(a + st.T * 0.25) * r * g * 1.15; py = y - Math.sin(a + st.T * 0.25) * r * g * 1.15; } M.push({x:px, y:py, lx:lx0, ly:ly0}); }
        /* orientation : dans le liquide, un H de chaque molécule pointe vers la suivante ; elle la garde quand une molécule s'en va */
        M.forEach(function(m, j){ var n = M[(j + 1) % 3], base = phase === 2 ? j * 2.1 + 0.9 + st.T * 0.5 : Math.atan2(-(n.ly - m.ly), n.lx - m.lx), spread = q.nh === 1 ? [0] : q.nh === 2 ? [0, -104.5] : q.nh === 3 ? [0, -115, 125] : [0, -90, 90, 180]; m.h = spread.map(function(s){ var b = base + s * Math.PI / 180; return [m.x + Math.cos(b) * (rc + rh * 0.5), m.y - Math.sin(b) * (rc + rh * 0.5), Math.cos(b), -Math.sin(b)]; }); });
        if (q.k !== "H") M.forEach(function(m, j){ cloudL(ctx, m.x, m.y, rc * 1.75, j, q.k, dk); });
        if (q.k === "H" && phase < 2) M.forEach(function(m, j){ var n = M[(j + 1) % 3], h = m.h[0], vx = n.x - h[0], vy = n.y - h[1], L = Math.hypot(vx, vy) || 1; if (!hbok([m.x, m.y], h, [n.x, n.y], ds * 1.7321 - rc - rh * 0.5)) return; hb([h[0] + vx / L * rh, h[1] + vy / L * rh], [n.x - vx / L * (rc + 1), n.y - vy / L * (rc + 1)], phase === 1 && j !== 1 && out > 3); });
        M.forEach(function(m){ m.h.forEach(function(h){ ball2(ctx, h[0], h[1], rh, "H"); }); ball2(ctx, m.x, m.y, rc, q.el); if (rc > 11.5) D.raw(ctx, function(){ D.T(ctx, q.el, m.x, m.y + 0.5, {s:Math.max(11, rc * 0.85), w:800, c:"#ffffff"}); }); });
      } else {     /* molécule carbonée : deux molécules face à face */
        var s = q.s, sc = Math.min(26 * u, (r - 12 * u) / (s.R + 0.35)), br = sc * 0.5, A = [s.P, s.Q].map(function(P, j){ var o = osc(j), dx = o[0], dy = o[1]; if (phase === 1 && j === (s.go === 0 ? 0 : 1)) dy -= out; if (phase === 2){ dx += (j ? 1 : -1) * r * (0.25 + 0.2 * Math.sin(st.T * 0.7)); dy += (j ? -1 : 1) * r * (0.62 + 0.2 * Math.cos(st.T * 0.6)); } return P.map(function(a){ return [a[0], x + (a[1] - s.cx) * sc + dx, y - (a[2] - s.cy) * sc + dy]; }); });
        if (s.ct && phase < 2 && out < 14 * u) s.ct.forEach(function(p){ var a = A[0][p[1]], b = A[1][p[0]]; a = A[0][p[0]]; b = A[1][p[1]]; D.line(ctx, [[a[1], a[2]], [b[1], b[2]]], dk ? "rgba(255,190,90,.75)" : "rgba(224,138,30,.75)", Math.max(4, br * 0.9)); });
        A.forEach(function(P){ s.B.forEach(function(b){ var a = P[b[0]], d = P[b[1]]; if (b[2] === 2){ var L = Math.hypot(d[1] - a[1], d[2] - a[2]) || 1, nx = -(d[2] - a[2]) / L * 3 * u, ny = (d[1] - a[1]) / L * 3 * u; stick3(ctx, a[1] + nx, a[2] + ny, d[1] + nx, d[2] + ny, 4 * u); stick3(ctx, a[1] - nx, a[2] - ny, d[1] - nx, d[2] - ny, 4 * u); } else stick3(ctx, a[1], a[2], d[1], d[2], 5.5 * u); }); });
        if (s.hb && phase < 2) s.hb.forEach(function(h){ var a = A[h[0]][h[1]], b = A[h[2]][h[3]], dn = s.B.filter(function(w){ return w[1] === h[1]; })[0][0], d = A[h[0]][dn], a0 = (h[0] ? s.Q : s.P)[h[1]], b0 = (h[2] ? s.Q : s.P)[h[3]]; if (!hbok([d[1], d[2]], [a[1], a[2]], [b[1], b[2]], Math.hypot(a0[1] - b0[1], a0[2] - b0[2]) * sc)) return; var vx = b[1] - a[1], vy = b[2] - a[2], L = Math.hypot(vx, vy) || 1; hb([a[1] + vx / L * br * 0.7, a[2] + vy / L * br * 0.7], [b[1] - vx / L * (br + 1), b[2] - vy / L * (br + 1)], out > 3); });
        A.forEach(function(P){ P.forEach(function(a){ ball2(ctx, a[1], a[2], a[0] === "H" ? br * 0.6 : br, a[0]); if (br > 9 && (a[0] === "O")) D.raw(ctx, function(){ D.T(ctx, a[0], a[1], a[2] + 0.5, {s:11, w:800, c:"#ffffff"}); }); }); if (s.ds) s.ds.forEach(function(d){ var a = P[d[0]]; D.T(ctx, d[1], a[1] + (P === A[0] ? -1 : 1) * br * 1.7, a[2], {s:13, w:800, c:d[1] === "δ+" ? "#1f6fbf" : "#c0321d", halo:dk ? null : "#e8f2fb"}); }); });
      }
      ctx.restore(); ctx.save(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore();
    }
    /* nuage : dipôle permanent (D) ou instantané, qui change de sens (L) */
    function cloudL(ctx, x, y, r, j, kd, dk){ var a = kd === "D" ? 0.6 : 0.6 + st.T * 0.5, f = kd === "D" ? 1 : Math.sin(st.T * 3.2), ox = Math.cos(a) * r * 0.45 * f, oy = -Math.sin(a) * r * 0.45 * f; ctx.save(); ctx.globalAlpha = dk ? 0.16 : 0.2; ctx.fillStyle = dk ? "#9fb3d6" : "#5f6b7a"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); var al = kd === "D" ? 0.42 : 0.42 * Math.abs(f); D.glow(ctx, x + ox, y + oy, r * 0.95, "#e0452f", al); D.glow(ctx, x - ox, y - oy, r * 0.95, "#2f7fd1", al); }
    function mini(ctx, s, x, y, w, col){ var xs = s.P.map(function(p){ return p[1]; }), ys = s.P.map(function(p){ return p[2]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), sc = Math.min(w / Math.max(4.33, x1 - x0), 9); s.B.forEach(function(b){ var A = s.P[b[0]], B = s.P[b[1]]; D.line(ctx, [[x + (A[1] - (x0 + x1) / 2) * sc, y - (A[2] - (y0 + y1) / 2) * sc], [x + (B[1] - (x0 + x1) / 2) * sc, y - (B[2] - (y0 + y1) / 2) * sc]], col, 1.8); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), L = list(), n = L.length, T = st.run || st.cool > 0 ? st.Tx : ts.value, hyd = md.value === "hyd", F = fit(hyd ? L : EB.H[gp.value]), i;
      var allSeen = st.seen.every(function(v){ return v; }), fin = !st.run, tol = st.run ? 1e-6 : 0.5;
      var sel = st.sel >= 0 ? st.sel : st.auto >= 0 ? st.auto : 0, q = L[sel];
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var big, small, chip = null, g2 = gp.value, trd = Math.round(F.at(2) * 10) / 10, gap = hyd ? Math.round((L[0].t - trd) * 10) / 10 : 0, tt2 = fx(T, 1) + " °C", T1 = function(v){ return S.fmt(v, 1); }, nomq = function(o){ return md.value === "is" ? o.n : o.f; };
      var bas = Math.min.apply(null, L.slice(0, md.value === "is" ? 3 : n).map(function(o){ return o.t; })), haut = Math.max.apply(null, L.slice(0, md.value === "is" ? 3 : n).map(function(o){ return o.t; }));
      var ASK = {hyd:g2 === "14" ? "CH₄ bout-il le plus bas ?" : g2 === "15" ? "NH₃ bout-il le plus bas ?" : "lequel bout en dernier ?", ten:"10 électrons : même T_{éb} ?", ch:"plus long : bout plus haut ?", is:"même formule : même T_{éb} ?", mm:"même masse : même T_{éb} ?"}[md.value];
      var DESC = {hyd:["hydrures du groupe " + g2 + " : chaque liquide bout à son tour", "hydrures du groupe " + g2], ten:["quatre molécules à 10 électrons chacune", "10 électrons chacune"], ch:["alcanes linéaires, de C₁ à C₈"], is:n === 3 ? ["trois isomères de formule C₅H₁₂"] : ["isomères de C₅H₁₂ et de C₆H₁₄"], mm:["masses molaires voisines : 58 à 60 g/mol", "M ≈ 58 à 60 g/mol"]}[md.value];
      if (st.sel >= 0 && (st.seen[st.sel] || fin)){ big = [[nomq(q) + " bout à ", D.INK], [T1(q.t) + " °C", D.RED]]; small = [q.n + " · " + q.e + " électrons · M = " + S.fmt(q.M, 1) + " g/mol", q.e + " électrons · M = " + S.fmt(q.M, 1) + " g/mol"]; }
      else if (st.run || !allSeen){ var bo = st.run && st.wait > 0 && st.last !== null ? L[st.last] : null; big = st.run && st.pre > 0 ? [[ASK, D.BLUE]] : bo ? [[nomq(bo) + " bout à ", D.INK], [T1(bo.t) + " °C", D.RED]] : [["on réchauffe : ", D.INK], [tt2, D.RED]]; small = DESC; }
      else {   /* réponse à la question ; la phrase suit la molécule montrée dans la loupe */
        big = hyd ? (g2 === "14" ? [["oui : CH₄ bout à ", D.INK], [T1(L[0].t) + " °C", D.RED]] : g2 === "15" ? [["non : NH₃ bout à ", D.INK], [T1(L[0].t) + " °C", D.RED]] : [["en dernier : ", D.INK], [L[0].f + ", à " + T1(L[0].t) + " °C", D.RED]]) : [[md.value === "ch" ? "oui : " : md.value === "is" && n > 3 ? "C₅H₁₂ : " : "non : ", D.INK], ["de " + T1(bas) + " à " + T1(haut) + " °C", D.RED]];
        small = hyd ? (gap > 30 ? [S.fmt(gap, 0) + " K au-dessus de la tendance du groupe : liaisons hydrogène", S.fmt(gap, 0) + " K au-dessus de la tendance : liaisons H"] : ["il suit la tendance (écart : " + S.fmt(Math.abs(gap), 1) + " K) : pas de liaison hydrogène", "il suit la tendance (écart " + S.fmt(Math.abs(gap), 1) + " K)"]) : [nomq(q) + ", " + T1(q.t) + " °C : " + (md.value === "is" ? {"pentane":"allongé, beaucoup de contact", "2-méthylbutane":"un peu ramifié", "2,2-diméthylpropane":"compact, peu de contact", "hexane":"allongé, beaucoup de contact"}[q.n] || "ramifié" : md.value === "ch" ? q.e + " électrons, London" : {H:"liaisons hydrogène", D:"dipôle–dipôle", L:"London seul"}[dom(q)])]; }
      var y0 = headCard(ctx, W, big, small, chip);
      /* ---- carte : à gauche l'enceinte et le graphe (alignés), à droite la loupe ---- */
      var cx0 = 10, cw = W - 20, ch = H - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.94)"});
      var rw = mob ? 122 : 172, ax = cx0 + (mob ? 38 : 44), aw = cw - rw - (mob ? 50 : 62), slot = aw / n, eh = mob ? 198 : 222, ey = y0 + 12, ex = cx0 + 10, ew = ax + aw - ex + 12;
      /* enceinte thermostatée vitrée */
      var w01 = D.clamp((T + 190) / 325, 0, 1); D.box(ctx, ex, ey, ew, eh, "#d5dbe3", 9);
      D.raw(ctx, function(){ var a = [0.80, 0.88, 0.97], b = [1.0, 0.93, 0.84], m = dk ? 0.17 : 1; D.rr(ctx, ex + 6, ey + 6, ew - 12, eh - 42, 5); ctx.fillStyle = dk ? D.rgb([0.07 + 0.12 * w01, 0.12, 0.2 - 0.1 * w01]) : D.rgb([D.lerp(a[0], b[0], w01), D.lerp(a[1], b[1], w01), D.lerp(a[2], b[2], w01)]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); });
      D.lcd(ctx, ex + ew - 88, ey + eh - 30, 78, 23, tt2, 14); D.T(ctx, pick(ctx, ["enceinte thermostatée", "enceinte"], 12, 700, ew - 108), ex + 10, ey + eh - 18, {s:12, w:700, a:"left", c:D.MUT});
      /* tubes */
      var tw = Math.min(mob ? 26 : 34, slot * 0.64), t0 = ey + 22, th = eh - 42 - (mob ? 48 : 52); D.box(ctx, ex + 8, t0 + 4, ew - 16, 7, "#aeb7c3", 2); G.tb = [];
      L.forEach(function(o, j){ var x = ax + slot * (j + 0.5), on = j === sel, lv = st.lv[j] === undefined ? 1 : st.lv[j], sol = T < o.m, boil = T >= o.t - tol && lv > 0.02, yb = t0 + th, yl = yb - (th * 0.56) * lv; G.tb.push({x:x, s:slot, y0:t0 - 8});
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - tw / 2, t0); ctx.lineTo(x - tw / 2, yb - tw / 2); ctx.arc(x, yb - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw / 2, t0); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(200,220,250,.08)" : "rgba(255,255,255,.55)"; ctx.fill(); }); ctx.clip();
        D.raw(ctx, function(){ if (lv > 0.02){ ctx.fillStyle = sol ? D.lin(ctx, 0, yl, 0, yb, [[0, "#f4f8fc"], [1, "#cddbe9"]]) : D.lin(ctx, 0, yl, 0, yb, [[0, "#8fc3ee"], [1, "#5b9fdb"]]); ctx.fillRect(x - tw / 2, yl, tw, yb - yl + 2); ctx.fillStyle = sol ? "#aebfd1" : "#3c80c4"; ctx.fillRect(x - tw / 2, yl, tw, 1.6); }
          if (sol){ ctx.strokeStyle = "rgba(90,120,155,.45)"; ctx.lineWidth = 1; for (var z = 0; z < 5; z++){ var zx = x - tw / 2 + ((z * 0.37 + 0.13) % 1) * tw, zy = yl + 6 + z * (yb - yl - 12) / 5; ctx.beginPath(); ctx.moveTo(zx - 5, zy + 4); ctx.lineTo(zx + 2, zy - 2); ctx.lineTo(zx + 6, zy + 3); ctx.stroke(); } }
          if (boil){ st.bub.forEach(function(b){ var yy = yl + ((b[1] - st.T * b[2] * 1.2) % 1 + 1) % 1 * (yb - yl - 3); ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.beginPath(); ctx.arc(x - tw / 2 + 4 + b[0] * (tw - 8), yy, 1.4 + 2 * (1 - (yy - yl) / (yb - yl + 1)), 0, 6.2832); ctx.fill(); }); }
          if (T >= o.t - tol) for (var v = 0; v < 7; v++){ var vy = ((v * 0.31 - st.T * 0.35 * (1 + v % 3 * 0.2)) % 1 + 1) % 1, vx = (v * 0.618) % 1; ctx.fillStyle = "rgba(224,138,30," + (0.75 * Math.min(1, (1 - lv) * 3 + 0.4)).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(x - tw / 2 + 4 + vx * (tw - 8), t0 + 4 + vy * (yl - t0 - 4), 2, 0, 6.2832); ctx.fill(); } });
        ctx.restore();
        ctx.save(); ctx.strokeStyle = on ? D.BLUE : dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = on ? 2.6 : 1.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - tw / 2 - 2, t0); ctx.lineTo(x - tw / 2, t0); ctx.lineTo(x - tw / 2, yb - tw / 2); ctx.arc(x, yb - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw / 2, t0); ctx.lineTo(x + tw / 2 + 2, t0); ctx.stroke(); ctx.restore();
        if (on){ ctx.fillStyle = D.BLUE; ctx.beginPath(); ctx.moveTo(x - 6, t0 - 13); ctx.lineTo(x + 6, t0 - 13); ctx.lineTo(x, t0 - 4); ctx.closePath(); ctx.fill(); }   /* tube montré dans la loupe */
        var lb = o.f, ly = yb + 13, lc = boil ? D.RED : on ? D.BLUE : D.INK; if (md.value === "is") mini(ctx, o.s, x, ly + 1, slot * 0.8, lc); else { var fs = n > 4 ? 11 : 13, two = md.value === "mm" && L.some(function(z){ return D.tw(ctx, z.f, 11, 800) > slot - 4; }); if (two){ fs = 11; ly += j % 2 ? 7 : -5; } if (md.value === "ch" && D.tw(ctx, lb, fs, 800) > slot - 1) lb = "C" + "₀₁₂₃₄₅₆₇₈".charAt(o.s.P.length); while (!two && fs > 11 && D.tw(ctx, lb, fs, 800) > slot - 3) fs -= 0.5; D.T(ctx, lb, x, ly, {s:fs, w:800, c:lc}); }
      });
      /* graphe aligné sous les tubes */
      var gt = ey + eh + 30, gb = y0 + ch - (mob ? 34 : 36), y1 = 140, yy0 = -185; G.yb = gb + 20; function Y(v){ return gb - (v - yy0) / (y1 - yy0) * (gb - gt); } function X(j){ return ax + slot * (j + 0.5); }
      D.T(ctx, "T_{éb} (°C)", cx0 + 12, gt - 14, {s:12, w:800, a:"left"});
      for (i = -150; i <= 100; i += 50){ D.line(ctx, [[ax, Y(i)], [ax + aw, Y(i)]], i ? "rgba(19,35,58,.08)" : "rgba(19,35,58,.3)", 1); D.T(ctx, String(i).replace("-", "−"), ax - 5, Y(i), {s:11, w:700, a:"right", c:D.MUT}); }
      D.line(ctx, [[ax, gt - 4], [ax, gb], [ax + aw, gb]], "rgba(19,35,58,.4)", 1.3);
      var xl = {hyd:"période", ten:"", ch:"nombre de carbones", is:"", mm:""}[md.value]; L.forEach(function(o, j){ if (hyd) D.T(ctx, String(j + 2), X(j), gb + 11, {s:11, w:700, c:D.MUT}); else if (md.value === "ch") D.T(ctx, String(j + 1), X(j), gb + 11, {s:11, w:700, c:D.MUT}); }); if (xl) D.T(ctx, xl, ax + aw, gb + 24, {s:11, w:700, a:"right", c:D.MUT});
      if (md.value === "is"){ [["C₅H₁₂", 0, 2], ["C₆H₁₄", 3, 7]].slice(0, n > 3 ? 2 : 1).forEach(function(b){ D.line(ctx, [[X(b[1]) - slot * 0.35, gb + 6], [X(b[2]) + slot * 0.35, gb + 6]], D.MUT, 1.6); D.T(ctx, b[0], (X(b[1]) + X(b[2])) / 2, gb + 17, {s:12, w:800, c:D.MUT}); }); }
      if (md.value === "ten") D.T(ctx, "10 électrons chacun", ax + aw / 2, gb + 14, {s:12, w:700, c:D.MUT}); if (md.value === "mm") D.T(ctx, "M ≈ 58 à 60 g/mol", ax + aw / 2, gb + 14, {s:12, w:700, c:D.MUT});
      var hl = dk ? null : "rgba(255,255,255,.95)", yT = Y(D.clamp(T, yy0, y1)); D.line(ctx, [[ax, yT], [ax + aw, yT]], D.RED, 1.8, [6, 4]);
      if (md.value === "hyd" || md.value === "ch"){ var pts = []; L.forEach(function(o, j){ if (st.seen[j]) pts.push([X(j), Y(o.t)]); }); if (pts.length > 1 && (hyd ? st.seen[1] && st.seen[2] : 1)) D.line(ctx, pts, D.BLUE, 2.4); } else L.forEach(function(o, j){ if (st.seen[j]) D.line(ctx, [[X(j), gb], [X(j), Y(o.t)]], KC[dom(o)], Math.min(12, slot * 0.34)); });
      if (hyd && allSeen) Object.keys(EB.H).forEach(function(z){ if (z === g2) return; var O = EB.H[z], gc = dk ? "#7c8798" : "#c3cad4"; D.line(ctx, O.map(function(o, j){ return [X(j), Y(o.t)]; }), gc, 1.6); O.forEach(function(o, j){ ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(X(j), Y(o.t), 3.4, 0, 6.2832); ctx.fill(); }); });
      if (hyd && tend.value && allSeen){ D.line(ctx, [[X(0), Y(F.at(2))], [X(3), Y(F.at(5))]], D.MUT, 1.8, [6, 5]); ctx.save(); cardFill(ctx); ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(X(0), Y(F.at(2)), 5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); if (gap > 30) D.arrow(ctx, X(0) - 11, Y(F.at(2)), X(0) - 11, Y(L[0].t), D.RED, 3, 9); }
      L.forEach(function(o, j){ if (!st.seen[j]) return; var on = j === sel, y = Y(o.t), pop = D.ease(D.clamp((st.T - st.at[j]) / 0.3, 0, 1)); if (on) D.glow(ctx, X(j), y, 16, "#c8372d", 0.4); D.ball(ctx, X(j), y, (on ? 7 : 5.5) * pop + 0.01, on ? "#c8372d" : KC[dom(o)]); });
      L.forEach(function(o, j){ if (!st.seen[j]) return; var on = j === sel, y = Y(o.t), show = n <= 4 || on; if (!show) return; var tx = S.fmt(o.t, 1), up = hyd && j === 1 && L[0].t > L[1].t ? 1 : -1; D.T(ctx, tx, D.clamp(X(j), ax + 4 + D.tw(ctx, tx, on ? 13 : 12, 800) / 2, ax + aw - 10), y + up * 16, {s:on ? 13 : 12, w:800, c:on ? D.RED : D.INK, halo:hl, hw:4}); });
      if (hyd && allSeen) Object.keys(EB.H).forEach(function(z){ if (z !== g2) D.T(ctx, EB.H[z][0].f, X(0) + 7, Y(EB.H[z][0].t), {s:11, w:700, a:"left", c:D.MUT, halo:hl, hw:3}); });
      if (hyd && tend.value && allSeen && gap > 30){ D.tag(ctx, "+" + S.fmt(gap, 0) + " K", X(0) + 24, Y(L[0].t) - 7, {s:13, a:"left", c:D.RED}); D.T(ctx, fx(trd, 1), X(0) + 8, Y(trd) + 12, {s:12, w:800, a:"left", c:D.MUT, halo:hl, hw:4}); }
      /* loupe et échelle des forces */
      var lr = mob ? 54 : 76, lx = cx0 + cw - rw / 2 - 2, lyy = y0 + 18 + lr, tbx = X(sel) + tw / 2, tby = t0 + th - 18, ph = T < q.t - tol ? 0 : T < q.t + 3 ? 1 : 2; if (st.cool > 0 && st.sel < 0) ph = 0; if (st.run && st.wait > 0 && sel === st.last) ph = 1;
      loupe(ctx, q, lx, lyy, lr, ph, ((st.T - (st.at[sel] > 0 ? st.at[sel] : 0)) / 1.5) % 1);
      var yy = lyy + lr + 17, nw = rw - 14, nm = q.n, ns = mob ? 12 : 13; if (D.tw(ctx, nm, ns, 800) > nw){ var ct = nm.indexOf(" ") > 0 ? nm.indexOf(" ") + 1 : nm.lastIndexOf("-") + 1; if (ct > 1){ D.T(ctx, nm.slice(0, ct).trim(), lx, yy, {s:ns, w:800}); yy += 15; nm = nm.slice(ct); } } D.T(ctx, nm, lx, yy, {s:ns, w:800}); D.T(ctx, q.e + " électrons", lx, yy + 17, {s:12, w:700, c:D.MUT}); D.T(ctx, ph === 0 ? (T < q.m ? "solide" : "dans le liquide") : ph === 1 ? "il bout" : "gaz", lx, yy + 33, {s:12, w:800, c:ph === 1 ? D.RED : ph === 2 ? D.ORANGE : D.BLUE});
      var rh = mob ? 27 : 30, fx0 = cx0 + cw - rw + 2, fw = rw - 12, dq = dom(q), hb2 = q.hb ? (q.hb === 4 ? "donne 2, reçoit 2" : q.n === "acide éthanoïque" ? "en dimère" : "donne 1, reçoit 1") : "", bh = 22 + 3 * rh + (hb2 ? 15 : 0), fy = Math.min(y0 + ch - bh - 4, Math.max(yy + 64, y0 + ch - bh - (mob ? 60 : 70))); D.T(ctx, pick(ctx, ["ce qui les retient :", "elles tiennent par"], 12, 800, fw), fx0 + 4, fy, {s:12, w:800, a:"left"});
      [["L", ["London, " + q.e + " électrons", "London, " + q.e + " e⁻"]], ["D", q.mu === null ? ["dipôle, μ très faible", "dipôle, μ faible"] : q.mu ? ["dipôle, μ = " + fx(q.mu, 2) + " D"] : ["dipôle, μ ≈ 0"]], ["H", q.hb === 4 ? ["liaisons H : jusqu'à 4", "liaisons H : ≤ 4"] : q.hb ? ["liaisons H : " + (q.n === "acide éthanoïque" ? "2" : "≈ 2")] : ["liaison H : aucune"]]].forEach(function(f, j){ var fyy = fy + 22 + j * rh, act = f[0] === dq, hh2 = f[0] === "H" && hb2 ? 15 : 0;
        if (act){ D.rr(ctx, fx0, fyy - 11, fw, 22 + hh2, 7); ctx.fillStyle = D.rgba(KC[f[0]], 0.14); ctx.fill(); ctx.strokeStyle = KC[f[0]]; ctx.lineWidth = 1.6; ctx.stroke(); }
        var tt = pick(ctx, f[1], 12, act ? 800 : 700, fw - 12), ff = 12; while (ff > 11 && D.tw(ctx, tt, ff, act ? 800 : 700) > fw - 12) ff -= 0.5; D.T(ctx, tt, fx0 + 7, fyy + 0.5, {s:ff, w:act ? 800 : 700, a:"left", c:act ? D.INK : D.MUT}); if (hh2) D.T(ctx, hb2, fx0 + 7, fyy + 15, {s:11, w:700, a:"left", c:act ? D.INK : D.MUT}); });
      /* ---- lectures ---- */
      var kn = st.seen[sel] || st.sel >= 0; ro.set(0, q.f + " · " + q.n); ro.set(1, kn ? S.fmt(q.t, 1) + " °C" : "…"); ro.set(2, q.e + " e⁻ · " + S.fmt(q.M, 1) + " g/mol"); ro.set(3, kname(q)); ro.set(4, hyd && allSeen ? (gap >= 0 ? "+" : "") + S.fmt(gap, 1) + " K pour " + L[0].f : "—");
      nt.set({hyd:gp.value === "14" ? "Groupe 14 : molécules apolaires, forces de London seules. T<sub>éb</sub> monte avec le nombre d'électrons, et CH₄ est dans la tendance." : "Des périodes 3 à 5, T<sub>éb</sub> monte avec le nombre d'électrons (London). Sans liaison hydrogène, " + L[0].f + " bouillirait vers " + fx(trd, 1) + " °C ; " + (gp.value === "16" ? "avec 2 H donneurs et 2 doublets accepteurs, H₂O forme jusqu'à 4 liaisons H par molécule, d'où l'écart maximal." : gp.value === "15" ? "NH₃ n'a qu'un doublet pour recevoir : en moyenne ≈ 2 liaisons H par molécule (1 donnée + 1 reçue), plus faibles que celles de l'eau car N est moins électronégatif que O. L'écart est plus petit." : "HF forme des liaisons H fortes, mais en chaînes : ≈ 2 par molécule (1 donnée + 1 reçue)."),
        ten:"CH₄, NH₃, HF et H₂O ont tous 10 électrons : leurs forces de London sont faibles et du même ordre. L'écart de T<sub>éb</sub> vient surtout des liaisons hydrogène, de leur force et de leur nombre.", ch:"Chaque CH₂ ajoute 8 électrons et de la surface de contact : T<sub>éb</sub> monte de 73 K de CH₄ à C₂H₆, mais seulement de 27 K de C₇ à C₈, car l'effet relatif de chaque CH₂ diminue.", is:"Même formule, même nombre d'électrons : la ramification rend la molécule plus compacte, la surface de contact diminue, les forces de London baissent et T<sub>éb</sub> aussi.", mm:"À masse et taille voisines, la nature des forces fixe l'ordre : London &lt; dipôle–dipôle &lt; liaison hydrogène. L'acide éthanoïque forme des dimères tenus par deux liaisons H."}[md.value], "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(), L = list(), r = rng(), q; st.T += dt;
      var n = L.length, hl = md.value !== "hyd" || gp.value === "14" || gp.value === "15", mn = Math.min.apply(null, L.map(function(o){ return o.t; }));
      if (st.run){ if (st.pre > 0){ st.pre -= dt; st.Tx = D.lerp(r[0], Math.max(-190, r[0] - 20), D.clamp(st.pre / 2.4, 0, 1)); } else if (st.wait > 0) st.wait -= dt; else { st.u = Math.min(1, st.u + dt / 4.6); st.Tx = D.lerp(r[0], r[1], st.u);
            /* palier : la température ne bouge plus tant que le liquide bout */
            var nb = null; L.forEach(function(o, j){ if (!st.seen[j] && st.Tx >= o.t - 1e-6 && (!nb || o.t < nb.t)) nb = o; }); if (nb){ st.Tx = nb.t; st.u = (nb.t - r[0]) / (r[1] - r[0]); st.wait = n > 4 ? 0.45 : 0.8; } }
        ts.set(st.Tx); if (st.u >= 1 && st.wait <= 0){ st.run = false; st.hold = 0; ts.set(r[1]); } }
      else { st.hold += dt; if (hl && st.sel < 0 && st.cool === 0 && st.hold > 1.3 && st.auto >= 0 && Math.abs(ts.value - r[1]) < 1) st.cool = 0.001;
        if (st.cool > 0){ st.cool += dt; st.Tx = D.lerp(r[1], Math.max(-188, mn - 8), D.ease(D.clamp(st.cool / 1.1, 0, 1))); ts.set(st.Tx); } }
      var T = st.run || st.cool > 0 ? st.Tx : ts.value; /* pendant le réchauffage, un liquide n'est « vu » qu'à sa température d'ébullition exacte ; à la main, le curseur va de degré en degré (tolérance 0,5 °C) */
      var tol = st.run ? 1e-6 : 0.5; L.forEach(function(o, j){ var b = T >= o.t - tol; if (b && !st.seen[j]){ st.seen[j] = 1; st.at[j] = st.T; st.last = j; } st.lv[j] = b ? Math.max(T < o.t + 3 ? 0.55 : 0, st.lv[j] - dt / (T < o.t + 3 ? 8 : 1.5)) : Math.min(1, st.lv[j] + dt * 1.5); });
      /* composé montré dans la loupe : celui qui bout, puis le prochain à bouillir */
      if (st.cool > 1.1){ var cy = {is:[0, 1, 2], mm:[0, 1, 2, 3], ten:[0, 2, 3], ch:[0, 3, 7]}[md.value] || [0]; st.auto = cy[Math.floor((st.cool - 1.1) / 1.7) % cy.length]; }
      else if (st.cool > 0){ /* refroidissement : la loupe garde la dernière molécule */ }
      else if (st.last !== null && st.run && st.wait > 0) st.auto = st.last; else { var nx = -1; L.forEach(function(o, j){ if (T < o.t - tol && (nx < 0 || o.t < L[nx].t)) nx = j; }); st.auto = nx >= 0 ? nx : {hyd:0, ten:3, ch:7, is:0, mm:3}[md.value]; }
      if (demo.on && !st.run && st.hold > SEQ[st.step][2]){ st.step = (st.step + 1) % SEQ.length; q = SEQ[st.step]; md.set(q[0]); if (q[1]) gp.set(q[1]); run(); }
      render();
    });
    lp.play();
  }
});

/* ---------- 2. Mailles cristallines ---------- */
var MAILLE = {
  cs:{nom:"cubique simple", Z:1, N:6, comp:Math.PI / 6, a:function(r){ return 2 * r; }, pts:[[0,0,0]]},
  cc:{nom:"cubique centrée", Z:2, N:8, comp:Math.PI * Math.sqrt(3) / 8, a:function(r){ return 4 * r / Math.sqrt(3); }, pts:[[0,0,0],[.5,.5,.5]]},
  cfc:{nom:"cubique à faces centrées", Z:4, N:12, comp:Math.PI * Math.sqrt(2) / 6, a:function(r){ return 2 * Math.sqrt(2) * r; }, pts:[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]]}
};
var MET = [["Po","polonium (cs)","cs",168,209],["Na","sodium (cc)","cc",186,22.99],["Fe","fer α (cc)","cc",124,55.845],["Al","aluminium (cfc)","cfc",143,26.98],["Cu","cuivre (cfc)","cfc",128,63.546],["Au","or (cfc)","cfc",144,196.97]];
SFA.sim({
  id:"uc-c04-mailles-cubiques", ch:"c04", tag:"Solides",
  titre:"Mailles cubiques : atomes par maille, compacité et masse volumique",
  resume:"Cubique simple, centrée ou à faces centrées : compte les atomes par maille, calcule la compacité et la masse volumique à partir du rayon.",
  but:"Choisis une maille (ou un métal) et ajuste le rayon atomique et la masse molaire. Glisse pour tourner la maille, réduis les atomes pour voir le réseau, et repère la ligne rouge où les atomes se touchent : elle donne la relation entre a et r.",
  aRetenir:"Z = 1 (cs), 2 (cc), 4 (cfc). Contacts selon : arête (cs, a = 2r), grande diagonale (cc, a = 4r/√3), diagonale de face (cfc, a = 2√2·r). Compacité = Z·(4/3)πr³/a³ : 52,4 % (cs), 68,0 % (cc), 74,0 % (cfc). ρ = Z·M/(N<sub>A</sub>·a³).",
  piege:"Un atome de sommet appartient à 8 mailles (1/8), un atome de face à 2 (1/2). Convertis les pm en cm avant de calculer ρ : 1 pm = 10⁻¹⁰ cm. Le modèle des sphères dures donne des rayons « effectifs » : le calcul de ρ à partir du rayon peut s'écarter de quelques % de la valeur mesurée.",
  build:function(k, S){
    var c = k.canvas(430);
    var st = {a:0.6, b:0.4};
    var tp = k.seg("Maille", [["cs","simple"],["cc","centrée"],["cfc","faces centrées"]], "cfc");
    var rr, mm;
    var ps = k.select("Préréglage métal", MET.map(function(m){ return [m[0], m[0] + " — " + m[1]]; }), "Cu", function(v){
      var m = MET.filter(function(x){ return x[0] === v; })[0]; tp.set(m[2]); rr.set(m[3]); mm.set(m[4]);
    });
    rr = k.slider("Rayon atomique r", 100, 250, 1, 128, "pm");
    mm = k.slider("Masse molaire M", 6, 210, 0.5, 63.5, "g/mol");
    var fz = k.slider("Taille des atomes affichés", 0.25, 1, 0.05, 0.55, "× r");
    var tc = k.toggle("Montrer la ligne de contact (a en fonction de r)", true);
    var ro = k.readouts(["Atomes par maille Z", "Coordinence", "Arête a", "Compacité", "Masse volumique"]);
    var nt = k.note("", "ok");
    UC.view(k, c, st, true);
    k.draw(function(){
      var P = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, M = MAILLE[tp.value], r = rr.value, a = M.a(r), ph = W < 420;
      UC.bg(c, "#f6f9fc", "#ffffff");
      var sc = Math.min(W * 0.4, H * 0.36), cx = W / 2, cy = H * 0.5 - 6;
      UC.floor(c, cx, cy + sc * 0.95, sc * 0.9, sc * 0.16);
      var corners = []; for (var i = 0; i < 8; i++) corners.push([(i & 1) - 0.5, ((i >> 1) & 1) - 0.5, ((i >> 2) & 1) - 0.5]);
      var edges = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
      var cp = corners.map(function(q){ return UC.proj(q, st, sc, cx, cy); });
      /* arêtes de la maille : celles du fond plus pâles */
      edges.forEach(function(e){ var z = (cp[e[0]].z + cp[e[1]].z) / 2; ctx.save(); ctx.globalAlpha = z < 0 ? 0.4 : 0.9; S.draw.line(c, cp[e[0]].x, cp[e[0]].y, cp[e[1]].x, cp[e[1]].y, "#64748b", z < 0 ? 1.3 : 2); ctx.restore(); });
      var atoms = [];
      corners.forEach(function(q){ atoms.push({p:q, col:UC.COL.A, k:"s"}); });
      if (tp.value === "cc") atoms.push({p:[0,0,0], col:"#d6392f", k:"c"});
      if (tp.value === "cfc") [[0,0,.5],[0,0,-.5],[0,.5,0],[0,-.5,0],[.5,0,0],[-.5,0,0]].forEach(function(q){ atoms.push({p:q, col:"#e08a2a", k:"f"}); });
      atoms.forEach(function(at){ at.pp = UC.proj(at.p, st, sc, cx, cy); });
      var rad = (r / a) * sc * fz.value;
      /* ligne de contact (derrière ou devant selon la profondeur : tracée avant les atomes du devant) */
      var contact = null;
      if (tc.value){
        var A0 = corners[0], A1 = tp.value === "cs" ? corners[1] : tp.value === "cc" ? corners[7] : corners[3];
        contact = {p:UC.proj(A0, st, sc, cx, cy), q:UC.proj(A1, st, sc, cx, cy), lab:tp.value === "cs" ? "a = 2r" : tp.value === "cc" ? "a√3 = 4r" : "a√2 = 4r"};
      }
      atoms.sort(function(p, q){ return p.pp.z - q.pp.z; });
      var cDone = false;
      atoms.forEach(function(at){
        if (contact && !cDone && at.pp.z > 0){ cDone = true; ctx.save(); ctx.globalAlpha = 0.95; S.draw.line(c, contact.p.x, contact.p.y, contact.q.x, contact.q.y, P.red, 3.4); ctx.restore(); }
        UC.ball(ctx, at.pp.x, at.pp.y, rad * at.pp.s, at.col, fz.value < 0.9 ? 1 : 0.88);
      });
      if (contact){ if (!cDone) S.draw.line(c, contact.p.x, contact.p.y, contact.q.x, contact.q.y, P.red, 3.4);
        S.draw.label(c, contact.lab, (contact.p.x + contact.q.x) / 2, (contact.p.y + contact.q.y) / 2 - 14, {color:P.red, size:12, fill:"#fff"}); }
      /* légende : comptage */
      var rows = tp.value === "cs" ? [["#1f4b9e", "8 sommets × 1/8 = 1"]] : tp.value === "cc" ? [["#1f4b9e", "8 sommets × 1/8 = 1"], ["#d6392f", "1 centre × 1 = 1"]] : [["#1f4b9e", "8 sommets × 1/8 = 1"], ["#e08a2a", "6 faces × 1/2 = 3"]];
      var lh = 19, bw = ph ? 168 : 190, bh = rows.length * lh + 34;
      S.draw.panel(c, 10, 10, bw, bh, {title:"Atomes par maille", shadow:false});
      rows.forEach(function(rw, i){ UC.ball(ctx, 24, 36 + i * lh, 6, rw[0]); S.draw.text(c, rw[1], 36, 36 + i * lh, {size:11.5, align:"left", weight:600, color:P.ink}); });
      S.draw.text(c, "Z = " + M.Z, 24, 36 + rows.length * lh - 2, {size:12.5, align:"left", color:P.mat, weight:800});
      S.draw.text(c, "glisse pour tourner", W - 10, H - 12, {size:10.5, color:P.grey, align:"right", weight:600});
      var rho = M.Z * mm.value / (NA * Math.pow(a * 1e-10, 3));
      ro.set(0, String(M.Z)); ro.set(1, String(M.N)); ro.set(2, S.fmt(a, 1) + " pm"); ro.set(3, S.fmt(M.comp * 100, 1) + " %"); ro.set(4, S.fmt(rho, 2) + " g/cm³");
      nt.set("a = " + S.fmt(a, 1) + " pm = " + S.sci(a * 1e-10, 3) + " cm ; ρ = Z·M/(N<sub>A</sub>·a³) = " + M.Z + " × " + S.fmt(mm.value, 1) + " / (6,022·10²³ × (" + S.sci(a * 1e-10, 3) + ")³) = " + S.fmt(rho, 2) + " g/cm³. Compacité indépendante de r : " + S.fmt(M.comp * 100, 1) + " %.", "ok");
    });
  }
});

/* ---------- 3. Pression de vapeur : Clausius–Clapeyron (refonte lot CB, 26/12/2026 : récipient fermé, manomètre, courbe puis droite) ---------- */
/* [clé, nom, ΔHvap (kJ/mol) et T d'ébullition (K) sous 101,325 kPa, couleur du liquide, nom avec article, T minimale du curseur (benzène : solide sous 5,5 °C)] */
var LIQ = [["h2o", "eau", 40.65, 373.15, "#7db8ea", "l'eau", 0], ["etoh", "éthanol", 38.6, 351.45, "#a9cfe0", "l'éthanol", 0], ["meoh", "méthanol", 35.2, 337.7, "#9fd3cf", "le méthanol", 0], ["ace", "propanone", 29.1, 329.2, "#c3cfe8", "la propanone", 0], ["eth", "éther diéthylique", 26.5, 307.7, "#d5d3ea", "l'éther diéthylique", 0], ["benz", "benzène", 30.8, 353.2, "#e6d9b0", "le benzène", 6]];
SFA.sim({
  id:"uc-c04-clausius-clapeyron", ch:"c04", tag:"Liquides",
  titre:"Pression de vapeur, ébullition et équation de Clausius–Clapeyron",
  resume:"Chauffe un récipient fermé : de plus en plus de molécules passent dans la vapeur, le manomètre monte, la courbe P(T) se trace. Passe en ln P et 1/T : la courbe devient une droite de pente −ΔH<sub>vap</sub>/R.",
  but:"À gauche, un récipient fermé, vidé de son air : liquide et vapeur sont en équilibre et le manomètre donne la pression de vapeur. À droite, le même liquide dans un bécher ouvert : il bout quand sa pression de vapeur atteint la pression extérieure. Glisse sur le graphe pour changer T, ou attrape la ligne rouge pour changer P<sub>ext</sub> (altitude, autocuiseur). Puis choisis ln P (1/T).",
  aRetenir:"À l'équilibre liquide ⇌ vapeur, autant de molécules s'évaporent que de molécules se condensent ; pour un liquide donné, la pression de vapeur ne dépend que de la température et croît exponentiellement avec elle. ln(P₂/P₁) = −(ΔH<sub>vap</sub>/R)(1/T₂ − 1/T₁) : ln P en fonction de 1/T est une droite de pente −ΔH<sub>vap</sub>/R. Un liquide bout dès que P<sub>vap</sub> atteint ou dépasse P<sub>ext</sub> : à température plus basse en altitude, plus haut dans un autocuiseur ou un autoclave.",
  piege:"T en kelvins dans la formule. Dans le récipient fermé, le liquide ne bout pas : la pression au-dessus de lui suit sa pression de vapeur. Ce récipient est vidé de son air : sinon, le manomètre indiquerait la pression totale, air compris. ΔH<sub>vap</sub> est supposée constante, prise à la température d'ébullition normale : loin de ce point, l'écart peut atteindre 10 à 20 % (l'eau à 25 °C : 3,8 kPa calculés, 3,17 kPa mesurés). Une bille représente un très grand nombre de molécules.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    function L(){ return LIQ.filter(function(x){ return x[0] === ls.value; })[0]; }
    function Pv(l, T){ return 101.325 * Math.exp(-l[2] * 1000 / R * (1 / T - 1 / l[3])); }
    function Tb(l, P){ return 1 / (1 / l[3] - R * Math.log(P / 101.325) / (l[2] * 1000)); }
    /* situation réelle de cette pression : altitude (atmosphère standard) ou autocuiseur */
    function lieu(P){ if (P >= 30 && P <= 95) return "en altitude (≈ " + S.fmt(Math.round((1 - Math.pow(P / 101.325, 1 / 5.25588)) / 2.25577e-5 / 100) * 100, 0).replace(/(\d)(\d{3})$/, "$1 $2") + " m)"; return P >= 150 && P <= 210 ? "dans un autocuiseur" : ""; }
    function tmax(l){ return Math.floor(Tb(l, 300) - 273.15); }   /* le manomètre va jusqu'à 300 kPa */
    var ls = k.select("Liquide", LIQ.map(function(l){ return [l[0], l[1] + " (ΔH = " + S.fmt(l[2], 2) + " kJ/mol, bout à " + S.fmt(Tb(l, 101.3) - 273.15, 1) + " °C)"]; }), "h2o", function(){ demo.stop(); var m = tmax(L()); tt.el.min = L()[6]; tt.el.max = m; tt.set(Math.min(tt.value, m)); });
    var md = k.seg("Graphe", [["pt", "P(T)"], ["ln", "ln P (1/T)"]], "pt", function(){ demo.stop(); });
    var tt = k.slider("Température T", 0, 133, 1, 20, "°C", function(){ demo.stop(); });
    var pp = k.slider("Pression extérieure P<sub>ext</sub>", 10, 300, 0.1, 101.3, "kPa", function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.tr = 20; st.m = 0; ls.set("h2o"); tt.el.min = 0; tt.el.max = tmax(L()); tt.set(20); pp.set(101.3); md.set("pt"); });
    var ro = k.readouts(["P<sub>vap</sub> à T", "T d'ébullition sous P<sub>ext</sub>", "Bécher ouvert", "Pente −ΔH<sub>vap</sub>/R"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, m:0, tr:20, mol:[], drag:null, nd:0, ev:0, co:0, bub:[]}, G = {}, tick = clock(), i;
    /* 60 billes dans le liquide (un réservoir immense) ; la vapeur a ses propres billes, en nombre proportionnel à P/T */
    var NC = 15, NR = 4, seed = 11; function rnd(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    st.vap = []; for (i = 0; i < NC * NR; i++) st.mol.push({sx:(i % NC + 0.5 + (rnd() - 0.5) * 0.35) / NC, sy:(Math.floor(i / NC) + 0.5 + (rnd() - 0.5) * 0.35) / NR, h:rnd() * 6.28, u:1, px:0});
    for (i = 0; i < 16; i++) st.bub.push({x:rnd(), y:rnd(), v:0.6 + rnd() * 0.7, s:rnd()});
    function target(l, T){ return Math.round(1 + 41 * (Pv(l, T) / T) / (300 / 407)); }
    c.pointer(function(type, p){
      var g = G.gr, inn = g && p.x > g.x0 - 10 && p.x < g.x1 + 10 && p.y > g.y1 - 10 && p.y < g.y0 + 16, near = inn && Math.abs(p.y - G.yp) < 10;
      if (type === "move"){ c.cv.style.cursor = near ? "ns-resize" : inn ? "ew-resize" : "default"; return; }
      if (type === "up"){ st.drag = null; return; }
      if (type === "down" && inn){ demo.stop(); st.drag = near && Math.abs(p.x - G.xt) > 14 ? "p" : "t"; }
      if (!st.drag) return;
      if (st.drag === "p"){ var f = D.clamp((g.y0 - p.y) / (g.y0 - g.y1), 0, 1), v = st.m > 0.5 ? Math.exp(-0.5 + f * 6.5) : f * 300; pp.set(D.clamp(Math.round(v), 10, 300)); }
      else { var q = D.clamp((p.x - g.x0) / (g.x1 - g.x0), 0, 1), tv = st.m > 0.5 ? 1000 / (2.4 + q * 1.3) - 273.15 : q * 140; tt.set(D.clamp(Math.round(tv), L()[6], tmax(L()))); }
      k.redraw();
    });
    function stepMol(dt, l, T){
      var B = G.ves; if (!B) return; var vap = st.vap, n = target(l, T), sp = 62 * Math.sqrt(T / 330), rate = 0.5 + 5 * Math.min(1, Pv(l, T) / 200), live = vap.filter(function(m){ return m.out === undefined; }).length;
      /* évaporation : pour rattraper l'équilibre, puis échanges à égalité ; la place laissée dans le liquide est aussitôt reprise */
      st.nd += dt * (live < n ? 16 : live > n ? 0 : rate);
      while (st.nd > 1){ st.nd -= 1; var m0 = st.mol[Math.floor(Math.random() * NC)]; m0.u = 0; vap.push({x:m0.px, y:B.ys - 3, vx:(Math.random() - 0.5) * sp, vy:-sp * (0.7 + 0.5 * Math.random())}); live++; st.ev += 1; }
      vap.forEach(function(m){ if (m.out !== undefined){ m.out += dt * 2.4; m.y += dt * 26; return; }
        var f = sp / (Math.hypot(m.vx, m.vy) || 1); m.vx *= 1 + (f - 1) * Math.min(1, dt * 2); m.vy *= 1 + (f - 1) * Math.min(1, dt * 2); m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < B.x0 + 5){ m.x = B.x0 + 5; m.vx = Math.abs(m.vx); } if (m.x > B.x1 - 5){ m.x = B.x1 - 5; m.vx = -Math.abs(m.vx); } if (m.y < B.y0 + 6){ m.y = B.y0 + 6; m.vy = Math.abs(m.vy); }
        if (m.y > B.ys - 3){ if (m.vy > 0 && live >= n && live > 1){ m.out = 0; live--; st.co += 1; } else { m.y = B.ys - 3; m.vy = -Math.abs(m.vy); } } });
      st.vap = vap.filter(function(m){ return !(m.out > 1); });
      st.mol.forEach(function(m){ if (m.u < 1) m.u = Math.min(1, m.u + dt * 1.6); });
      var kf = Math.pow(0.25, dt); st.ev *= kf; st.co *= kf;
      st.bub.forEach(function(b){ b.y -= dt * b.v * 1.3; if (b.y < 0){ b.y = 1; b.x = Math.random(); } });
    }
    function glass(ctx, x, y, w, h, r){ var dk = D.dk(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h - r); ctx.arcTo(x, y + h, x + r, y + h, r); ctx.lineTo(x + w - r, y + h); ctx.arcTo(x + w, y + h, x + w, y + h - r, r); ctx.lineTo(x + w, y); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore(); D.line(ctx, [[x + 7, y + 10], [x + 7, y + h - 14]], dk ? "rgba(220,235,255,.2)" : "rgba(255,255,255,.85)", 3); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), l = L(), tc = tt.value, T = tc + 273.15, P = Pv(l, T), Pe = pp.value, tb = Tb(l, Pe) - 273.15, boil = tc >= tb - 0.05, e = D.ease(st.m), slope = l[2] * 1000 / R, tbs = S.fmt(tb, 1), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ask = demo.on ? ASK.filter(function(q){ return st.dt >= q[0] && st.dt < q[1]; })[0] : null, atb = Math.abs(tc - tb) < 0.75, pf = fx(P, P < 9.995 ? 2 : 1), li = l[0] === "h2o" ? lieu(Pe) : "", acu = /autocuiseur/.test(li) || (demo.on && st.dt >= 29.2), ln1 = md.value === "ln", y0;
      if (ask) y0 = headCard(ctx, W, [[ask[2], D.BLUE]], ask[3], null);
      else if (ln1) y0 = headCard(ctx, W, st.m < 1 ? [["ln P en fonction de 1/T", D.INK]] : [["une droite, de pente ", D.INK], ["−" + S.fmt(Math.round(slope), 0).replace(/(\d)(\d{3})$/, "$1 $2") + " K", D.BLUE]], ["pente = −ΔH_{vap}/R, donc ΔH_{vap} = " + S.fmt(l[2], 2) + " kJ/mol pour " + l[5], "pente = −ΔH_{vap}/R : ΔH_{vap} = " + S.fmt(l[2], 2) + " kJ/mol"], null);
      else if (boil) y0 = headCard(ctx, W, [[l[5] + " bout à ", D.INK], [tbs + " °C", D.RED]], !atb ? [(li ? li + " · " : "") + "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext} = " + S.fmt(Pe, 1) + " kPa", "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext} = " + S.fmt(Pe, 1) + " kPa", "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext}"] : [(li ? li + " · " : "") + "P_{vap} = " + pf + " kPa atteint P_{ext} = " + S.fmt(Pe, 1) + " kPa", li ? li + " : P_{ext} = " + S.fmt(Pe, 1) + " kPa" : "P_{vap} = " + pf + " kPa, P_{ext} = " + S.fmt(Pe, 1) + " kPa"], null);
      else y0 = headCard(ctx, W, [["P = " + pf + " kPa", D.BLUE], ["  à " + S.fmt(tc, 0) + " °C", D.ORANGE]], [l[1] + " : pression de vapeur à l'équilibre, dans le récipient fermé", l[1] + " : pression de vapeur à l'équilibre"], null);
      /* ---- montage : plaque chauffante, récipient fermé avec manomètre, bécher ouvert ---- */
      var gh = mob ? 218 : 226, sh = H - y0 - gh - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh, {fill:"rgba(255,255,255,.92)"});
      var py = y0 + sh - 46, hot = D.clamp((tc - 15) / 110, 0, 1), px0 = cx0 + 12, pw = cw - 24;
      D.shadow(ctx, cx0 + cw / 2, y0 + sh - 8, cw * 0.46, 8, 0.22); D.box(ctx, px0, py + 8, pw, 32, "#dfe4eb", 7);
      D.raw(ctx, function(){ D.rr(ctx, px0 + 6, py, pw - 12, 9, 3); ctx.fillStyle = D.rgb([D.lerp(0.32, 0.84, hot), D.lerp(0.36, 0.29, hot), D.lerp(0.42, 0.18, hot)]); ctx.fill(); });
      D.lcd(ctx, px0 + 10, py + 13, 74, 22, S.fmt(tc, 0) + " °C", 14); D.T(ctx, pick(ctx, boil ? (acu ? ["plaque chauffante · l'autocuiseur reste à " + tbs + " °C", "l'autocuiseur reste à " + tbs + " °C"] : ["plaque chauffante · le bécher ouvert reste à " + tbs + " °C", "le bécher ouvert reste à " + tbs + " °C", "bécher : " + tbs + " °C"]) : ["plaque chauffante : même température pour les deux", "même T pour les deux"], 12, 700, pw - 110), px0 + 94, py + 24.5, {s:12, w:700, a:"left", c:D.MUT});
      var vw = mob ? 138 : 190, vx = px0 + 12, vt = y0 + 40, vb = py - 1, vh = vb - vt, ys = vt + vh * 0.62; G.ves = {x0:vx + 2, x1:vx + vw - 2, y0:vt + 6, ys:ys, y1:vb};
      /* intérieur : vapeur légèrement teintée, liquide */
      ctx.save(); ctx.beginPath(); ctx.rect(vx, vt, vw, vh); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,160,220,.08)" : "rgba(232,241,250," + (0.35 + 0.6 * Math.min(1, P / 300)).toFixed(3) + ")"; ctx.fillRect(vx, vt, vw, vh); ctx.fillStyle = D.lin(ctx, 0, ys, 0, vb, [[0, D.rgba(l[4], dk ? 0.5 : 0.62)], [1, D.rgba(l[4], dk ? 0.75 : 0.95)]]); ctx.fillRect(vx, ys, vw, vb - ys); ctx.fillStyle = D.rgba(D.shade(l[4], -0.3), 0.9); ctx.fillRect(vx, ys, vw, 1.6); }); ctx.restore();
      var br = mob ? 3.9 : 4.7, bc = "#1f6fd1"; st.mol.forEach(function(m){ var am = 1.2 + 1.6 * hot; var X = vx + 8 + m.sx * (vw - 16) + Math.sin(st.T * 7 + m.h) * am, Y = ys + 6 + m.sy * (vb - ys - 11) + Math.cos(st.T * 6 + m.h * 2) * am; m.px = X; if (m.u > 0.05) D.ball(ctx, X, Y, br * D.ease(m.u), bc); });
      st.vap.forEach(function(m){ ctx.save(); if (m.out !== undefined) ctx.globalAlpha = Math.max(0, 1 - m.out); D.ball(ctx, m.x, m.y, br, D.ORANGE); ctx.restore(); });
      glass(ctx, vx, vt, vw, vh, 10);
      /* couvercle métallique boulonné et manomètre */
      D.box(ctx, vx - 7, vt - 9, vw + 14, 12, "#aeb7c3", 3); [0.08, 0.92].forEach(function(f){ D.box(ctx, vx + vw * f - 5, vt - 14, 10, 6, "#8a95a3", 2); });
      var gr = mob ? 44 : 52, gxx = vx + vw + gr + (mob ? 8 : 4), gyy = y0 + 10 + gr; D.line(ctx, [[vx + vw + 4, vt - 3], [gxx - gr * 0.7, vt - 3]], "#8a95a3", 6);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#c3cad3"; ctx.beginPath(); ctx.arc(gxx, gyy, gr + 4, 0, 6.2832); ctx.fill(); ctx.restore(); cardFill(ctx); ctx.beginPath(); ctx.arc(gxx, gyy, gr, 0, 6.2832); ctx.fill();
      function ga(v){ return (135 + 270 * v / 300) * Math.PI / 180; }
      var an = ga(Math.min(300, P)); ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(19,35,58,.10)"; ctx.beginPath(); ctx.arc(gxx, gyy, gr - 4.5, ga(0), ga(300)); ctx.stroke(); ctx.strokeStyle = D.BLUE; ctx.beginPath(); ctx.arc(gxx, gyy, gr - 4.5, ga(0), Math.max(ga(0) + 0.01, an)); ctx.stroke(); ctx.restore();
      for (i = 0; i <= 300; i += 50){ var a = ga(i), mj = i % 100 === 0; D.line(ctx, [[gxx + Math.cos(a) * (gr - (mj ? 11 : 9)), gyy + Math.sin(a) * (gr - (mj ? 11 : 9))], [gxx + Math.cos(a) * (gr - 2), gyy + Math.sin(a) * (gr - 2)]], mj ? D.INK : "#9aa6b5", mj ? 2 : 1.2); if (mj) D.T(ctx, String(i), gxx + Math.cos(a) * (gr - 21), gyy + Math.sin(a) * (gr - 19), {s:mob ? 11 : 12, w:800, c:D.INK}); }
      D.line(ctx, [[gxx - Math.cos(an) * 6, gyy - Math.sin(an) * 6], [gxx + Math.cos(an) * (gr - 31), gyy + Math.sin(an) * (gr - 31)]], D.RED, 3.4); D.ball(ctx, gxx, gyy, 4, "#2b3442");
      D.T(ctx, "kPa", gxx, gyy + gr - 9, {s:11, w:800, c:D.MUT}); if (!mob) D.T(ctx, "manomètre", gxx, gyy + gr + 16, {s:12, w:700, c:D.MUT});
      /* échanges à la surface */
      var ey = ys - (mob ? 0 : 0), l1 = 10 + Math.min(24, st.ev * 4), l2 = 10 + Math.min(24, st.co * 4), ex = vx + vw - 30;
      if (!mob || 1){ D.arrow(ctx, ex, ys - 5, ex, ys - 5 - l1 - 6, D.ORANGE, 3, 8); D.arrow(ctx, ex + 14, ys - 11 - l2, ex + 14, ys - 5, D.BLUE, 3, 8); }
      /* bécher ouvert */
      var bw = mob ? 74 : 104, bx = px0 + pw - bw - (mob ? 8 : 14), bt = py - (mob ? 76 : 88), bh = py - 1 - bt, bs = bt + bh * 0.32;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, bs, 0, py, [[0, D.rgba(l[4], dk ? 0.5 : 0.62)], [1, D.rgba(l[4], dk ? 0.75 : 0.95)]]); ctx.save(); D.rr(ctx, bx + 1, bs, bw - 2, py - 2 - bs, 8); ctx.fill(); ctx.restore(); });
      if (boil){ st.bub.forEach(function(b){ var yb = bs + b.y * (py - bs - 8), rb = 2 + 3.6 * (1 - b.y); D.raw(ctx, function(){ ctx.strokeStyle = "#ffffff"; ctx.fillStyle = dk ? "rgba(220,235,255,.45)" : "rgba(255,255,255,.6)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(bx + 9 + b.x * (bw - 18), yb, rb, 0, 6.2832); ctx.fill(); ctx.stroke(); }); });
        for (i = 0; i < 7; i++){ var ph = (st.T * 0.45 + i * 0.143) % 1, fx1 = bx + bw * (0.2 + 0.6 * ((i * 0.618) % 1)) + Math.sin(st.T * 1.3 + i * 2) * 5; D.glow(ctx, fx1, bs - 4 - ph * (bs - bt + 14), 8 + 9 * ph, "#9aa8ba", 0.34 * Math.sin(Math.PI * ph)); } }
      D.line(ctx, [[bx + 2, bs], [bx + bw - 2, bs]], D.shade(l[4], -0.3), 1.6); glass(ctx, bx, bt, bw, bh, 9);
      /* autocuiseur : couvercle à soupape */
      if (acu){ D.box(ctx, bx - 5, bt - 4, bw + 10, 8, "#aeb7c3", 3); D.box(ctx, bx + bw / 2 - 4, bt - 10, 8, 7, "#8a95a3", 2); }
      var bcx = bx + bw / 2, tg = boil ? "il bout à " + tbs + " °C" : "il ne bout pas", cl = function(w){ return Math.min(bcx, cx0 + cw - 8 - w / 2); }; D.tag(ctx, tg, cl(D.tagW(ctx, tg, {s:13})), bt - (mob ? 17 : 28), {s:13, c:boil ? D.RED : D.MUT});
      if (mob){ var ot = [[acu ? "autocuiseur, " : "ouvert, ", D.INK], [S.fmt(Pe, 1) + " kPa", D.RED]]; segT(ctx, ot, cl(segW(ctx, ot, 12)), bt - 37, 12, "center"); } else { if (acu) D.T(ctx, "dans l'autocuiseur", cx0 + cw - 9, bt - 65, {s:12, w:800, a:"right"}); else D.T(ctx, "bécher ouvert", bcx, bt - 65, {s:12, w:800}); D.T(ctx, S.fmt(Pe, 1) + " kPa", bcx, bt - 49, {s:12, w:800, c:D.RED}); }
      D.T(ctx, "fermé, sans air", vx - 4, y0 + 15, {s:12, w:800, a:"left"});
      /* ---- graphe : P(T), puis ln P (1/T), en fondu ---- */
      var gy = y0 + sh + 10; D.card(ctx, cx0, gy, cw, gh);
      var x0 = cx0 + 44, x1 = cx0 + cw - 20, yt = gy + 34, yb0 = gy + gh - 32; G.gr = {x0:x0, x1:x1, y0:yb0, y1:yt};
      function XA(t){ return x0 + t / 140 * (x1 - x0); } function YA(p){ return yb0 - p / 300 * (yb0 - yt); }
      function XB(t){ return x0 + (1000 / (t + 273.15) - 2.4) / 1.3 * (x1 - x0); } function YB(p){ return yb0 - (Math.log(p) + 0.5) / 6.5 * (yb0 - yt); }
      var aA = D.clamp(1 - e * 1.7, 0, 1), aB = D.clamp(e * 1.7 - 0.7, 0, 1);
      ctx.save(); ctx.globalAlpha = aA; if (aA > 0){ for (i = 0; i <= 300; i += 100){ D.line(ctx, [[x0, YA(i)], [x1, YA(i)]], "rgba(19,35,58," + (i ? 0.08 : 0.45) + ")", i ? 1 : 1.4); D.T(ctx, String(i), x0 - 7, YA(i), {s:11, w:700, a:"right", c:D.MUT}); } for (i = 0; i <= 140; i += 20) D.T(ctx, String(i), XA(i), yb0 + 13, {s:11, w:700, c:D.MUT}); D.T(ctx, "P_{vap} (kPa)", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "T (°C)", x1, yb0 + 25, {s:11, w:800, a:"right"}); } ctx.restore();
      ctx.save(); ctx.globalAlpha = aB; if (aB > 0){ for (i = 0; i <= 6; i += 2){ D.line(ctx, [[x0, yb0 - (i + 0.5) / 6.5 * (yb0 - yt)], [x1, yb0 - (i + 0.5) / 6.5 * (yb0 - yt)]], "rgba(19,35,58,.08)", 1); D.T(ctx, String(i), x0 - 7, yb0 - (i + 0.5) / 6.5 * (yb0 - yt), {s:11, w:700, a:"right", c:D.MUT}); } D.line(ctx, [[x0, yb0], [x1, yb0]], "rgba(19,35,58,.45)", 1.4);
        [2.4, 2.7, 3.0, 3.3, 3.6].forEach(function(v){ D.T(ctx, fx(v, 1), x0 + (v - 2.4) / 1.3 * (x1 - x0), yb0 + 13, {s:11, w:700, c:D.MUT}); }); D.T(ctx, "ln P (P en kPa)", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "1/T (10⁻³ K⁻¹)", x1, yb0 + 25, {s:11, w:800, a:"right"}); } ctx.restore();
      function plot(lnm, al){ if (al <= 0) return; var X = lnm ? XB : XA, Y = lnm ? YB : YA; ctx.save(); ctx.globalAlpha = al;
      ctx.save(); ctx.beginPath(); ctx.rect(x0 - 8, yt - 12, x1 - x0 + 16, yb0 - yt + 14); ctx.clip();
      /* courbe : tracée jusqu'à la température atteinte pendant la démo, entière ensuite */
      var tm = tmax(l), t1 = demo.on ? Math.min(tm, st.tr) : tm, t0 = demo.on ? 20 : l[6], pts = [], v2; for (v2 = t0; v2 < t1; v2 += 1.5) pts.push([X(v2), Y(Pv(l, v2 + 273.15))]); pts.push([X(t1), Y(Pv(l, t1 + 273.15))]);
      D.line(ctx, pts, D.BLUE, 3.2);
      var yp = Y(Pe); if (lnm === st.m > 0.5) G.yp = yp; D.line(ctx, [[x0, yp], [x1, yp]], D.RED, 1.8, [6, 5]);
      for (v2 = 20; v2 <= t1 + 0.01; v2 += 10){ ctx.save(); cardFill(ctx); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(v2), Y(Pv(l, v2 + 273.15)), 3.6, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
      ctx.restore();
      var bxp = X(tb), hl = dk ? null : "rgba(255,255,255,.95)"; if (tb <= t1 + 1 && tb >= 0){ D.line(ctx, [[bxp, yp], [bxp, yb0]], D.RED, 1.4, [3, 3]); D.ball(ctx, bxp, yp, 6, "#c8372d"); }
      var px = X(tc), pyy = Y(P); if (lnm === st.m > 0.5) G.xt = px; D.glow(ctx, px, pyy, 17, "#e08a1e", 0.45 * al); D.grip(ctx, px, pyy, D.ORANGE, 7);
      /* étiquettes P_ext et T_éb : la première paire de places libres, au plus près du point, sans toucher la courbe ni se recouvrir */
      var full = [], lE = "P_{ext} = " + S.fmt(Pe, 1) + " kPa", wE = D.tw(ctx, lE, 12, 800), tl = "T_{éb} = " + tbs + " °C", wT = D.tw(ctx, tl, 13, 800), vis = tb <= t1 + 1 && tb >= 0, bst = null; for (v2 = l[6]; v2 <= tm; v2 += 0.5) full.push([X(v2), Y(Pv(l, v2 + 273.15))]);
      function box(x, y, w, h){ return [x - 2, y - (h || 8), x + w + 2, y + (h || 8)]; } function meet(a, b){ return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; }
      function bad(a){ return a[0] < x0 || a[2] > x1 + 8 || a[1] < yt - 10.5 || a[3] > yb0 + 1 ? 300 : full.some(function(p){ return p[0] > a[0] - 3 && p[0] < a[2] + 3 && p[1] > a[1] - 3 && p[1] < a[3] + 3; }) || (vis && meet(a, [bxp - 7, yp - 7, bxp + 7, yp + 7])) ? 60 : 0; }
      var CE = [[x0 + 8, yp - 11], [x1 - 4 - wE, yp - 11], [x0 + 8, yp + 13], [x1 - 4 - wE, yp + 13]], ts = tbs + " °C", wS = D.tw(ctx, ts, 13, 800), xs = Math.max(x0 + 4, bxp - 11 - wS), xl = Math.max(x0 + 4, bxp - 11 - wT), CT = [[bxp + 11, yp + 17], [xl, yp - 13], [xl, yp + 17], [bxp + 11, yp - 13], [xl, yp - 20], [xl, yp - 26], [bxp + 11, yp - 24], [xl, yp - 32], [bxp + 14, yp + 8], [bxp + 11, yp - 34], [xl, yp + 30], [bxp + 11, yp + 30], [xl - 12, yp + 17], [xl - 20, yp + 17], [xl - 12, yp - 13], [xl - 28, yp + 19], [xs, yp - 16, 1], [xs, yp - 20, 1], [xs, yp + 17, 1], [bxp + 11, yp + 17, 1], [xs - 12, yp + 17, 1], [xs, yp - 25, 1], [bxp + 36, yp + 17], [bxp + 48, yp + 17], [bxp + 60, yp + 17], [bxp + 60, yp + 17, 1], [bxp + 44, yp + 17, 1], [xs, yp + 26, 1], [xs - 20, yp + 19, 1]];   /* 1 : version courte, sans « T_éb = » */ if (lnm){ CE = [CE[1], CE[0], CE[3], CE[2]]; CT = [CT[2], CT[3], CT[1], CT[0]].concat(CT.slice(4), [[bxp + 8, yb0 - 13], [xl, yb0 - 13]]); }   /* en ln P, en dernier recours : au pied du trait pointillé, sur l'axe */
      CE.forEach(function(e, i1){ var a = box(e[0], e[1], wE, 6), s1 = i1 * 2.5 + bad(a); if (!vis){ if (!bst || s1 < bst[0]) bst = [s1, e, null]; return; } CT.forEach(function(t, i2){ var b = box(t[0], t[1], t[2] ? wS : wT), s2 = s1 + i2 + bad(b) + (meet(a, b) ? 60 : 0); if (!bst || s2 < bst[0]) bst = [s2, e, t]; }); });
      D.T(ctx, lE, bst[1][0], bst[1][1], {s:12, w:800, a:"left", c:D.RED, halo:hl}); if (bst[2]) D.T(ctx, bst[2][2] ? ts : tl, bst[2][0], bst[2][1], {s:13, w:800, a:"left", c:D.RED, halo:hl});
      ctx.restore(); }
      plot(false, aA); plot(true, aB);
      D.T(ctx, "↔ glisse : T   ↕ ligne rouge : P_{ext}", cx0 + cw - 14, gy + 16, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, fx(P, P < 9.995 ? 2 : 1) + " kPa"); ro.set(1, S.fmt(tb, 1) + " °C"); ro.set(2, boil ? "il bout" : "il ne bout pas"); ro.set(3, "−" + S.fmt(Math.round(slope), 0).replace(/(\d)(\d{3})$/, "$1 $2") + " K");
      nt.set("À " + S.fmt(tc, 0) + " °C : P<sub>vap</sub> = 101,325·exp[−(" + S.fmt(l[2], 2) + "·10³/8,314)(1/" + fx(T, 2) + " − 1/" + fx(l[3], 2) + ")] = " + fx(P, 2) + " kPa. " + (boil ? "Elle atteint ou dépasse P<sub>ext</sub> : " + (acu ? "dans l'autocuiseur, l'eau" : "dans le bécher ouvert, le liquide") + " bout (dès " + S.fmt(tb, 1) + " °C)." : "Elle est inférieure à P<sub>ext</sub> : " + (acu ? "dans l'autocuiseur, l'eau" : "dans le bécher ouvert, le liquide") + " s'évapore seulement par sa surface.") + (Math.abs(T - l[3]) > 50 ? " Loin de la température d'ébullition normale, ΔH<sub>vap</sub> varie : résultat approché." : "") + (l[0] === "benz" ? " Le benzène est solide sous 5,5 °C : le curseur commence à 6 °C." : ""), "");
    }
    /* questions de la démo : [début, fin, question, phrase] */
    var ASK = [[0, 2.5, "quand l'eau bout-elle ?", ["on chauffe : de plus en plus de molécules passent dans la vapeur", "on chauffe : la vapeur se remplit de molécules"]], [14.0, 16.4, "et si on trace ln P ?", ["les mêmes mesures : ln P en fonction de 1/T"]], [21.6, 24.0, "et en altitude ?", ["la pression extérieure P_{ext} est plus basse"]], [29.2, 31.7, "et dans un autocuiseur ?", ["la pression extérieure P_{ext} est plus élevée"]]];
    k.draw(render);
    /* démo : [fin (s), T visée, Pext visée, graphe] */
    var SEQ = [[0.2, 20, 101.3, "pt"], [7.6, 100, 101.3, "pt"], [12.8, 100, 101.3, "pt"], [13.8, 120, 101.3, "pt"], [14.0, 120, 101.3, "pt"], [21.6, 120, 101.3, "ln"], [22.8, 84, 56.3, "pt"], [29.2, 84, 56.3, "pt"], [31.4, 121, 203.7, "pt"], [37.0, 121, 203.7, "pt"]];
    var lp = k.loop(function(){
      var dt = tick(), q; st.T += dt;
      if (demo.on){ st.dt += dt; if (st.dt >= SEQ[SEQ.length - 1][0]){ st.dt = 0; st.tr = 20; tt.set(20); pp.set(101.3); md.set("pt"); st.m = 0; }
        for (q = 0; st.dt >= SEQ[q][0]; q++); var s1 = SEQ[q], s0 = SEQ[q - 1] || [0, 20, 101.3, "pt"], u = (st.dt - s0[0]) / (s1[0] - s0[0]); tt.set(Math.round(D.lerp(s0[1], s1[1], u))); pp.set(Math.round(D.lerp(s0[2], s1[2], D.ease(u)) * 10) / 10); if (md.value !== s1[3]) md.set(s1[3]); st.tr = Math.max(st.tr, tt.value); }
      var g = md.value === "ln" ? 1 : 0; st.m = g ? Math.min(1, st.m + dt / 1.3) : Math.max(0, st.m - dt / 1.1);
      for (q = dt; q > 1e-6; q -= 0.05) stepMol(Math.min(q, 0.05), L(), tt.value + 273.15);
      render();
    });
    lp.play();
  }
});

/* ---------- 4. Tension superficielle : Jurin et Laplace (refonte lot CB, 26/12/2026 : tubes capillaires, loupes, alvéoles) ---------- */
/* [clé, nom, γ (N/m), ρ (kg/m³), angle de contact sur le verre (°), couleurs du liquide, nom avec article] */
var SURF = [["eau", "eau (25 °C)", 0.0720, 997, 0, "#8fc3ee", "#4f94d4", "l'eau"], ["etoh", "éthanol (20 °C)", 0.0223, 789, 0, "#d6e6c9", "#a3c58c", "l'éthanol"], ["hg", "mercure (25 °C)", 0.485, 13534, 140, "#d5dbe3", "#8f9aa8", "le mercure"], ["surf", "eau + surfactant (20 °C)", 0.025, 998, 0, "#b9d3ee", "#7ea6cf", "l'eau"]];
SFA.sim({
  id:"uc-c04-tension-superficielle", ch:"c04", tag:"Liquides",
  titre:"Tension superficielle : capillarité et alvéole pulmonaire",
  resume:"L'eau grimpe toute seule dans un tube fin, le mercure y descend : ménisque, angle de contact et loi de Jurin. Puis deux alvéoles reliés : ΔP = 2γ/r montre pourquoi le petit se vide dans le grand, et ce que change le surfactant.",
  but:"Regarde le liquide monter dans les trois tubes : deux fois plus fin, deux fois plus haut. Tire la poignée orange pour changer le rayon du tube du milieu, change le liquide, et observe les deux loupes : l'angle de contact sur le verre, et les molécules de surface, attirées vers l'intérieur. Passe ensuite en mode Alvéole.",
  aRetenir:"Une molécule de surface (un atome, pour le mercure) a moins de voisines : le liquide réduit sa surface, d'où la tension superficielle γ (N/m = J/m²). Loi de Jurin : h = 2γ·cos θ/(ρ·g·r) : plus le tube est fin, plus le liquide monte ; si θ > 90° (mercure sur verre), il descend. Laplace pour une sphère à une seule interface (alvéole) : ΔP = 2γ/r : à γ égale, le plus petit alvéole est à la plus haute pression et se vide dans le grand ; le surfactant abaisse γ.",
  piege:"Ne confonds pas tension superficielle (N/m) et pression (Pa) : ΔP = 2γ/r vaut pour une seule interface ; une bulle de savon a deux faces, ΔP = 4γ/r. La loi de Jurin suppose un tube étroit (r petit devant la longueur capillaire, ≈ 2,7 mm pour l'eau) et θ ≈ 0° suppose un verre propre. Dans le poumon, le surfactant est plus concentré dans un petit alvéole : γ y est encore plus basse, ce que ce modèle (même γ partout) ne montre pas. La largeur des tubes est agrandie sur le dessin.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    var md = k.seg("Mode", [["cap", "Capillarité"], ["alv", "Alvéole"]], "cap", function(){ demo.stop(); vis(); });
    var ls = k.select("Liquide", SURF.map(function(s){ return [s[0], s[1] + " (γ = " + S.fmt(s[2] * 1000, 1) + " mN/m)"]; }), "eau", function(){ demo.stop(); });
    var rr = k.slider("Rayon du tube du milieu", 0.1, 2, 0.01, 0.5, "mm", function(){ demo.stop(); });
    var ga = k.slider("Tension superficielle γ dans les alvéoles", 5, 72, 1, 50, "mN/m", function(){ demo.stop(); });
    var ra = k.slider("Rayon de l'alvéole 1", 20, 300, 5, 100, "µm", function(){ demo.stop(); });
    var rb = k.slider("Rayon de l'alvéole 2", 20, 300, 5, 150, "µm", function(){ demo.stop(); });
    var fl = k.toggle("Ouvrir le passage entre les alvéoles", false, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.q = -1; md.set("cap"); ls.set("eau"); rr.set(0.5); ga.set(50); ra.set(100); rb.set(150); fl.set(false); st.h = [0, 0, 0]; vis(); });
    var ro = k.readouts(["Hauteur h", "Angle de contact θ", "Tension superficielle γ"]), RL = ro.el.querySelectorAll("small");
    var nt = k.note("", "");
    var G0 = 9.81, REF = [1, null, 0.25], st = {T:0, dt:0, q:-1, h:[0, 0, 0], sc:60, y0:0.78, drag:null, liq:"eau", mol:[]}, G = {}, tick = clock(), i;
    function box(q){ return q.el ? q.el.parentNode : null; }
    function vis(){ var cap = md.value === "cap"; [ls, rr].forEach(function(q){ box(q).style.display = cap ? "" : "none"; }); [ga, ra, rb].forEach(function(q){ box(q).style.display = cap ? "none" : ""; }); fl.box.style.display = cap ? "none" : "";
      ["Hauteur h", "Angle de contact θ", "Tension superficielle γ"].forEach(function(t, j){ RL[j].textContent = cap ? t : ["ΔP dans l'alvéole 1", "ΔP dans l'alvéole 2", "Écart de pression"][j]; }); }
    fl.box = (function(){ var L = k.ctrl.querySelectorAll(".ctl.tg"); return L[L.length - 1]; })(); vis();
    function liq(){ return SURF.filter(function(s){ return s[0] === ls.value; })[0]; }
    function H(s, r){ return 2 * s[2] * Math.cos(s[4] * Math.PI / 180) / (s[3] * G0 * r / 1000) * 1000; }   /* mm, r en mm */
    function rad(j){ return j === 1 ? rr.value : REF[j]; }
    /* largeur dessinée : agrandie, proportionnelle au rayon (plus l'épaisseur minimale pour rester visible) */
    function tubeW(r, mob){ return mob ? 7 + 22 * r : 8 + 26 * r; }
    c.pointer(function(type, p){
      var g = G.grip, on = md.value === "cap" && g && Math.hypot(p.x - g[0], p.y - g[1]) < 20, ha = -1; if (md.value === "alv" && G.al) G.al.forEach(function(a, j){ if (Math.abs(Math.hypot(p.x - a.x, p.y - a.y) - a.r) < 14) ha = j; });
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : ha >= 0 ? "nwse-resize" : "default"; return; }
      if (type === "up"){ st.drag = null; return; }
      if (type === "down"){ if (on){ demo.stop(); st.drag = {k:"r", x:p.x, r:rr.value}; } else if (ha >= 0){ demo.stop(); fl.set(false); st.drag = {k:"a", j:ha}; } }
      if (!st.drag) return;
      if (st.drag.k === "r"){ rr.set(D.clamp(Math.round(st.drag.r * Math.exp((p.x - st.drag.x) / 42) * 100) / 100, 0.1, 2)); }
      else { var a = G.al[st.drag.j]; (st.drag.j ? rb : ra).set(D.clamp(Math.round(Math.hypot(p.x - a.x, p.y - a.y) / G.pm / 5) * 5, 20, Math.min(300, Math.floor((c.W - 20) * 0.245 / G.pm / 5) * 5))); }
      k.redraw();
    });
    function lens(ctx, x, y, r, title, fn){ var dk = D.dk(ctx); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; cardFill(ctx); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); fn(); ctx.restore(); ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, title, x, y - r - 11, {s:12, w:800}); }
    function capil(ctx, W, H0, mob, dk){
      var s = liq(), r = rr.value, h = H(s, r), hs = st.h, th = s[4], up = h >= 0, i, wait = Math.abs(hs[1] - h) > Math.abs(h) * 0.03 + 0.05;
      var hv = hs[1], fixe = Math.abs(hs[1] - h) < 1e-6, ask = demo.on && st.ask && st.T < st.ask[1] ? st.ask[0] : null;
      var nomL = s[0] === "surf" ? [["avec surfactant : ", D.INK], [fx(hv, 1) + " mm", D.BLUE]] : [[s[7] + (up ? " monte de " : " descend de "), D.INK], [fx(Math.abs(hv), 1) + " mm", up ? D.BLUE : D.RED]], h5 = H(s, 0.5), demi = Math.abs(r - 0.25) < 0.004;
      var y0 = headCard(ctx, W, ask ? [[ask, D.BLUE]] : nomL, !fixe || ask ? [s[1] + ", r = " + fx(r, 2) + " mm" + (Math.abs(hv) < Math.abs(h) - 0.05 ? " : la colonne " + (up ? "monte" : "descend") : ""), s[1] + ", r = " + fx(r, 2) + " mm"] : s[0] === "surf" ? ["γ = 25 mN/m au lieu de 72 : la colonne monte moins, r = " + fx(r, 2) + " mm", "γ = 25 mN/m au lieu de 72, r = " + fx(r, 2) + " mm"] : demi ? ["deux fois plus fin, deux fois plus " + (up ? "haut" : "bas")] : ["h = 2γ·cos θ/(ρ·g·r) = " + fx(h, 1) + " mm, pour r = " + fx(r, 2) + " mm", "h = 2γ·cos θ/(ρ·g·r), r = " + fx(r, 2) + " mm"], null);
      var cx0 = 10, cw = W - 20, ch = H0 - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.92)"});
      var rw = mob ? 122 : 166, bx = cx0 + (mob ? 40 : 44), bw = cw - rw - (mob ? 42 : 50), by1 = y0 + ch - 34, base = y0 + 40 + (by1 - y0 - 40) * st.y0, mm = st.sc, Y = function(v){ return base - v * mm; };
      /* cuve de verre et liquide */
      var dt = Math.max(base - 46, y0 + 30); D.shadow(ctx, bx + bw / 2, by1 + 12, bw * 0.55, 9, 0.24);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, base, bw, by1 - base + 6, 10); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, base, 0, by1, [[0, D.rgba(s[5], dk ? 0.7 : 0.92)], [1, D.rgba(s[6], dk ? 0.85 : 1)]]); ctx.fillRect(bx, base, bw, by1 - base + 8); ctx.restore(); });
      /* règle graduée : 0 au niveau libre */
      var top = y0 + 26, vmax = (base - top) / mm, vmin = -(by1 - 14 - base) / mm, stp = [2, 5, 10, 20, 50].filter(function(q){ return q * mm > 24; })[0] || 100; D.line(ctx, [[bx - 9, top], [bx - 9, by1 - 14]], D.MUT, 1.4);
      for (i = Math.ceil(vmin / stp) * stp; i <= vmax; i += stp){ D.line(ctx, [[bx - 14, Y(i)], [bx - 9, Y(i)]], D.MUT, 1.4); D.T(ctx, String(i).replace("-", "−"), bx - 17, Y(i), {s:11, w:700, a:"right", c:D.MUT}); } D.T(ctx, "mm", bx - 9, top - 10, {s:11, w:800, c:D.MUT});
      /* trois tubes plongés dans la cuve */
      var pos = [0.17, 0.5, 0.83], yB = Math.min(by1 - 12, base + (up ? 0.72 : 0.95) * (by1 - base)); G.tubes = [];
      var lr = mob ? 51 : 70, lx = cx0 + cw - rw / 2 - 1, l1 = y0 + 34 + lr, l2 = l1 + 2 * lr + (mob ? 64 : 60), xm = bx + bw * 0.5, ymm = Math.min(yB - 10, Math.max(top + 2, Y(hs[1])));
      D.line(ctx, [[xm, ymm - 5], [lx - lr * 0.8, l1 - lr * 0.6]], "rgba(95,107,122,.38)", 1.1); D.line(ctx, [[xm, ymm + 5], [lx - lr * 0.85, l1 + lr * 0.55]], "rgba(95,107,122,.38)", 1.1);
      [0, 2, 1].forEach(function(j){ var x = bx + bw * pos[j], rj = rad(j), w = tubeW(rj, mob), hj = hs[j], ym = Math.min(yB - 10, Math.max(top + 2, Y(hj))), tt = Math.max(top - 6, Math.min(Y(Math.max(0, H(s, rj))) - 46, base - 60)), main = j === 1, wall = main ? 4 : 3; if (!main) tt = Math.min(tt, base - 60);
        /* ménisque : demi-ellipse tangente aux parois si θ ≈ 0° ; arc de cercle qui rencontre la paroi à 140° pour le mercure (h se lit au creux ou au sommet) */
        var f50 = (th - 90) * Math.PI / 180, Rc = up ? 0 : w / 2 / Math.sin(f50), dp = up ? Math.min(w / 2, 15) : Rc * (1 - Math.cos(f50)), yct = up ? ym - dp : ym + dp;
        ctx.save(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#101a2a" : "#fbfcfd"; ctx.fillRect(x - w / 2, tt, w, yB - tt); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(s[6], -0.12)], [0.4, s[5]], [1, D.shade(s[6], -0.05)]]); ctx.beginPath(); ctx.moveTo(x - w / 2, yB);
          ctx.lineTo(x - w / 2, yct); if (up) ctx.ellipse(x, ym - dp, w / 2, dp, 0, Math.PI, 0, true); else ctx.arc(x, ym + Rc, Rc, -Math.PI / 2 - f50, -Math.PI / 2 + f50); ctx.lineTo(x + w / 2, yB); ctx.closePath(); ctx.fill(); }); ctx.restore();
        /* parois de verre */
        [-1, 1].forEach(function(z){ var xx = x + z * (w / 2 + wall / 2); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xx - wall / 2, 0, xx + wall / 2, 0, dk ? [[0, "#5f7390"], [0.5, "#a9bdd8"], [1, "#4d5f7a"]] : [[0, "#9fb2c6"], [0.5, "#eef4fa"], [1, "#8198b0"]]); ctx.fillRect(xx - wall / 2, tt, wall, yB - tt); }); D.line(ctx, [[xx + z * wall / 2, tt], [xx + z * wall / 2, yB]], dk ? "#8a97aa" : "#6d8098", 0.9); });
        var hw = w / 2 + wall; G.tubes[j] = {x:x, w:w, hw:hw, ym:ym, tt:tt, yc:yct};
        var lb = main ? "r = " + fx(rj, 2) : fx(rj, 2) + " mm"; if (D.tw(ctx, "r = 0,50", 13, 800) / 2 + D.tw(ctx, "1,00 mm", 12, 800) / 2 > bw * 0.33 - 5 && !main) lb = fx(rj, 2); D.T(ctx, lb, x, by1 + 22, {s:main ? 13 : 12, w:800, c:main ? D.ORANGE : D.MUT});
        D.T(ctx, fx(hs[j], 1), x, tt - 10, {s:main ? 14 : 12, w:800, c:main ? D.RED : D.MUT, halo:"rgba(255,255,255,.95)"}); });
      D.line(ctx, [[bx, base], [bx + bw, base]], D.shade(s[6], -0.25), 2);
      ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(bx, dt); ctx.lineTo(bx, by1 - 4); ctx.arcTo(bx, by1 + 6, bx + 10, by1 + 6, 10); ctx.lineTo(bx + bw - 10, by1 + 6); ctx.arcTo(bx + bw, by1 + 6, bx + bw, by1 - 4, 10); ctx.lineTo(bx + bw, dt); ctx.stroke(); ctx.restore();
      /* forces sur la colonne du milieu : tension au bord, poids */
      var t1 = G.tubes[1], sg = up ? -1 : 1, fl2 = up ? 26 : 22, gapR = G.tubes[2].x - G.tubes[2].hw - t1.x - t1.hw, gapL = t1.x - t1.hw - G.tubes[0].x - G.tubes[0].hw;
      [-1, 1].forEach(function(z){ D.arrow(ctx, t1.x + z * (t1.w / 2 - 1), t1.yc, t1.x + z * (t1.w / 2 - 1), t1.yc + sg * fl2, D.GREEN, 3, 8); });
      if (Math.abs(base - t1.ym) > 50){ var yp = (t1.ym + base) / 2 - 12, y5 = Y(h5); if (Math.abs(r - 0.5) > 0.02 && y5 > Math.min(yp, yp + (up ? 30 : -30)) - 10 && y5 < Math.max(yp, yp + (up ? 30 : -30)) + 10) yp = y5 + (up ? 14 : 48); D.arrow(ctx, t1.x, yp, t1.x, yp + (up ? 30 : -30) , "#7b3fa8", 3.4, 9); }
      /* cote h */
      /* liseré clair le jour, sombre en mode studio (traduit) : lisible aussi sur le mercure */
      var hx = t1.x + t1.hw + 11, hl = "rgba(255,255,255,.95)"; if (Math.abs(base - t1.ym) > 8){ if (!up) D.line(ctx, [[hx, base], [hx, t1.ym]], "rgba(255,255,255,.8)", 6); D.arrow(ctx, hx, base, hx, t1.ym, D.RED, 2.2, 8); D.line(ctx, [[t1.x + t1.hw, t1.ym], [hx + 5, t1.ym]], D.RED, 1.2, [3, 3]); D.T(ctx, "h", gapR > 34 ? hx + 14 : hx, (base + t1.ym) / 2, {s:16, w:800, c:D.RED, halo:hl, hw:5}); }
      /* repère : hauteur pour r = 0,50 mm, pour comparer quand on change le rayon */
      if (Math.abs(r - 0.5) > 0.02 && gapL > 26 && Math.abs(Y(h5) - t1.ym) > 9 && Y(h5) > t1.tt + 6 && Y(h5) < yB - 6){ D.line(ctx, [[t1.x - t1.hw - 8, Y(h5)], [t1.x + t1.hw, Y(h5)]], D.ORANGE, 2.4); D.T(ctx, fx(h5, 1), t1.x - t1.hw - 4, Y(h5) - 9, {s:12, w:800, a:"right", c:D.ORANGE, halo:hl}); }
      /* poignée du rayon */
      G.grip = [t1.x + t1.hw + 2, Math.max(t1.tt + 6, y0 + 36)]; D.line(ctx, [[t1.x + t1.hw, G.grip[1]], [G.grip[0] + 6, G.grip[1]]], D.ORANGE, 2.4); D.grip(ctx, G.grip[0] + 8, G.grip[1], D.ORANGE, 7); G.grip[0] += 8; if (gapR > 34) D.T(ctx, "↔", G.grip[0] + 11, G.grip[1], {s:14, w:800, a:"left", c:D.ORANGE});
      /* ---- loupes ---- */
      lens(ctx, lx, l1, lr, "au bord du verre", function(){
        var gx = lx - lr * 0.42, a = th * Math.PI / 180, yc = l1 + (up ? 0 : -lr * 0.05); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0f1828" : "#fbfcfd"; ctx.fillRect(lx - lr, l1 - lr, 2 * lr, 2 * lr); });
        /* surface du liquide : tangente à la paroi (θ ≈ 0°), ou à 140° dans le mercure, puis horizontale */
        var pts = [], n = 40, z; for (z = 0; z <= n; z++){ var f = z / n, m1 = 1 - f; if (up) pts.push([gx + 3 * m1 * f * f * 0.24 * lr + f * f * f * 1.05 * lr, l1 + lr * (m1 * m1 * m1 * -0.42 + 3 * m1 * m1 * f * 0.16 + 3 * m1 * f * f * 0.3 + f * f * f * 0.3)]); else { var sl = 1 / Math.tan(Math.PI - a), k2 = lr * 0.42, x = gx + f * 2 * lr; pts.push([x, yc + sl * k2 * Math.exp(-(x - gx) / k2) - sl * k2 + lr * 0.25]); } }
        pts.push([lx + lr + 2, pts[n][1]]);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, l1 - lr, 0, l1 + lr, [[0, s[5]], [1, s[6]]]); ctx.beginPath(); ctx.moveTo(gx, l1 + lr); pts.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(lx + lr, l1 + lr); ctx.closePath(); ctx.fill(); });
        D.line(ctx, pts, D.shade(s[6], -0.4), 2.2);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, lx - lr, 0, gx, 0, dk ? [[0, "#33445e"], [1, "#7f95b5"]] : [[0, "#c3d2e1"], [0.8, "#eaf1f8"], [1, "#a9bccf"]]); ctx.fillRect(lx - lr, l1 - lr, gx - lx + lr, 2 * lr); }); D.line(ctx, [[gx, l1 - lr], [gx, l1 + lr]], dk ? "#a9bdd8" : "#6d8098", 1.6);
        /* γ : force qui tire le liquide au bord, le long de sa surface, comme sur le tube (vers le haut pour l'eau, vers le bas pour le mercure) */
        var P0 = pts[0], len = lr * 0.56; if (up){ D.arrow(ctx, gx + 2, P0[1] + 3, gx + 2, P0[1] - len * 0.72, D.GREEN, 3.6, 10); D.T(ctx, "γ", gx + 14, P0[1] - len * 0.36, {s:16, w:800, c:D.GREEN, halo:hl}); D.T(ctx, "θ ≈ 0°", gx + lr * 0.62, l1 + lr * 0.62, {s:14, w:800, c:D.INK}); }
        else { ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(gx, P0[1], lr * 0.3, Math.PI / 2 - a, Math.PI / 2, false); ctx.stroke(); ctx.restore(); var ex = gx - len * Math.sin(Math.PI - a), ey = P0[1] + len * Math.cos(Math.PI - a); D.arrow(ctx, gx, P0[1], ex, ey, D.GREEN, 3.6, 10); D.T(ctx, "γ", ex + 1, ey + 11, {s:16, w:800, c:D.GREEN, halo:hl}); D.T(ctx, "θ = 140°", gx + lr * 0.6, l1 + lr * 0.64, {s:14, w:800, c:D.INK, halo:"rgba(255,255,255,.7)"}); }
        D.T(ctx, "verre", lx - lr * 0.66 + (mob ? 2 : 0), l1 - lr * (up ? -0.1 : 0.4), {s:11, w:800, c:D.INK});
      });
      D.T(ctx, up ? "il mouille le verre" : "il ne mouille pas", lx, l1 + lr + 15, {s:12, w:800, c:up ? D.GREEN : "#b4560c"});
      /* molécules : en surface, moins de voisines, donc une attraction dirigée vers l'intérieur */
      lens(ctx, lx, l2, lr, "à la surface", function(){
        var ys = l2 - lr * 0.36, d = lr * 0.5, br = lr * 0.2, row, q, col = {eau:"#7fb2e2", etoh:"#a9c795", hg:"#b4bdc9", surf:"#8fb3da"}[s[0]], wo = "rgba(255,255,255,.95)"; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0f1828" : "#fbfcfd"; ctx.fillRect(lx - lr, l2 - lr, 2 * lr, 2 * lr); ctx.fillStyle = D.lin(ctx, 0, ys, 0, l2 + lr, [[0, D.rgba(s[5], 0.45)], [1, D.rgba(s[6], 0.6)]]); ctx.fillRect(lx - lr, ys - br, 2 * lr, 2 * lr); });
        function P(rw2, q2){ return [lx - d * 0.55 + (q2 + (rw2 % 2 ? 0.5 : 0)) * d + Math.sin(st.T * 5 + q2 * 3 + rw2) * 1.2, ys + rw2 * d * 0.87 + Math.cos(st.T * 4.4 + q2 * 2 + rw2 * 2) * 1.2]; }
        for (row = 0; row < 4; row++) for (q = -3; q <= 4; q++){ var p = P(row, q), sf = row === 0 && q === 0, bk = row === 2 && q === 1; D.raw(ctx, function(){ D.ball(ctx, p[0], p[1], br, sf ? "#e08a1e" : bk ? "#1a5fa8" : col); }); }
        if (s[0] === "surf") for (q = -3; q <= 4; q += 2){ var p3 = P(0, q - 1 + (q === 1 ? 1 : 0)); if (Math.abs(p3[0] - P(0, 0)[0]) < 4) continue; D.line(ctx, [[p3[0], p3[1] - br], [p3[0] - 3 + Math.sin(st.T * 2 + q) * 2, p3[1] - br - d * 0.6]], "#b06a10", 3); D.ball(ctx, p3[0], p3[1] - br * 0.5, br * 0.85, "#f0b429"); }
        function pull(C, an){ var c1 = Math.cos(an), s1 = Math.sin(an); D.arrow(ctx, C[0] + c1 * br * 0.7, C[1] + s1 * br * 0.7, C[0] + c1 * d * 1.02, C[1] + s1 * d * 1.02, wo, 5.4, 10); D.arrow(ctx, C[0] + c1 * br * 0.8, C[1] + s1 * br * 0.8, C[0] + c1 * d * 0.98, C[1] + s1 * d * 0.98, D.INK, 2.2, 7); }
        var A = P(0, 0), B = P(2, 1); for (q = 0; q < 4; q++) pull(A, q * Math.PI / 3); for (q = 0; q < 6; q++) pull(B, q * Math.PI / 3);
        D.arrow(ctx, A[0], A[1] - 1, A[0], A[1] + d * 1.32, wo, 8, 15); D.arrow(ctx, A[0], A[1], A[0], A[1] + d * 1.26, D.RED, 4.6, 12);
      });
      var at0 = s[0] === "hg", vi = at0 ? "attiré vers l'intérieur" : "attirée vers l'intérieur"; D.T(ctx, mob ? vi : at0 ? "atome de surface :" : "molécule de surface :", lx, l2 + lr + 14, {s:mob ? 11 : 12, w:700, c:D.RED}); if (!mob) D.T(ctx, vi, lx, l2 + lr + 29, {s:12, w:700, c:D.RED});
      if (!mob && l2 + lr + 66 < y0 + ch){ var ky = l2 + lr + 56; D.line(ctx, [[lx - 78, ky], [lx - 62, ky]], D.GREEN, 3.4); D.T(ctx, "tension", lx - 57, ky, {s:12, w:700, a:"left", c:D.MUT}); D.line(ctx, [[lx + 6, ky], [lx + 22, ky]], "#7b3fa8", 3.4); D.T(ctx, up ? "poids" : "pression", lx + 27, ky, {s:12, w:700, a:"left", c:D.MUT}); }
      ro.set(0, fixe ? fx(h, 1) + " mm" : "…"); ro.set(1, th === 0 ? "≈ 0°" : th + "°"); ro.set(2, S.fmt(s[2] * 1000, 1) + " mN/m");
      nt.set("h = 2 × " + S.fmt(s[2], 4) + " × cos " + th + "° / (" + S.fmt(s[3], 0) + " × 9,81 × " + S.sci(r / 1000, 2) + ") = " + S.fmt(+h.toFixed(1) / 1000, 4) + " m, soit " + fx(h, 1) + " mm" + (up ? " (θ ≈ 0°, donc cos θ ≈ 1). " : ". ") + (up ? "La tension tire sur le bord du ménisque (longueur 2πr), le poids à porter grandit avec la section (πr²) : deux fois plus fin, deux fois plus haut." : "Angle de contact supérieur à 90° : le mercure ne mouille pas le verre, le ménisque est bombé et le niveau descend.") + (r > 1.5 ? " Pour un tube aussi large, la formule n'est plus qu'une approximation (r doit rester petit devant la longueur capillaire)." : ""), r > 1.5 ? "warn" : "");
    }
    function alveo(ctx, W, H0, mob, dk){
      var g = ga.value / 1000, A = Math.round(ra.value), B = Math.round(rb.value), RP = function(v){ return v < 99.95 ? Math.round(v * 10) / 10 : Math.round(v); }, Pa = RP(2 * g / (A * 1e-6)), Pb = RP(2 * g / (B * 1e-6)), dir = A === B ? 0 : A < B ? 1 : -1, i, op = fl.value, small = dir >= 0 ? 0 : 1;
      var P3 = function(v){ return S.fmt(v, 1).replace(/^(\d+)(\d{3})(,\d+)?$/, "$1 $2$3"); };
      var ask = demo.on && st.ask && st.T < st.ask[1] ? st.ask[0] : null, vide = op && dir !== 0 && Math.min(A, B) <= 20, X5 = function(gm){ return P3(RP(Math.abs(2 * gm / (A * 1e-6) - 2 * gm / (B * 1e-6)))); }, ec = X5(g), hp = P3(Math.max(Pa, Pb)), bp = P3(Math.min(Pa, Pb)), deux = "ΔP = 2γ/r : " + hp + " Pa contre " + bp + " Pa";
      var y0 = headCard(ctx, W, ask ? [[ask, D.BLUE]] : dir === 0 ? [["mêmes rayons : ", D.INK], ["l'air ne bouge pas", D.GREEN]] : vide ? [["le petit s'est vidé dans le grand", D.RED]] : op ? [["le petit se vide dans le grand", D.RED]] : ga.value <= 30 ? [["avec surfactant : ", D.INK], ["écart de " + ec + " Pa", D.GREEN]] : [["plus petit, ", D.INK], ["plus haute pression", D.RED]],
        ask ? ["même γ = " + S.fmt(ga.value, 0) + " mN/m des deux côtés, rayons différents", "même γ = " + S.fmt(ga.value, 0) + " mN/m, rayons différents"] : dir === 0 ? ["ΔP = " + P3(Pa) + " Pa des deux côtés"] : vide ? ["un seul alvéole reste gonflé : ΔP = " + bp + " Pa"] : !op && ga.value <= 30 ? ["au lieu de " + X5(0.05) + " Pa sans surfactant (γ = 50 mN/m)", "au lieu de " + X5(0.05) + " Pa sans surfactant"] : [deux], null);
      var cx0 = 10, cw = W - 20, ch = H0 - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.93)"});
      var pm = st.drag && G.pm ? G.pm : Math.min(cw * 0.232 - 9, (ch - 190) / 2) / Math.max(130, A, B); G.pm = pm;
      var yc = y0 + ch * 0.545, xs = [cx0 + cw * 0.27, cx0 + cw * 0.73], rs = [Math.max(16, A * pm), Math.max(16, B * pm)], ym = y0 + 92; G.al = [{x:xs[0], y:yc, r:rs[0]}, {x:xs[1], y:yc, r:rs[1]}];
      /* bronchiole en Y */
      var cxm = cx0 + cw / 2, tw = 12, edge = dk ? "#c98f98" : "#c98a86"; function tube(P, w, c2){ ctx.save(); ctx.strokeStyle = c2; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.beginPath(); P.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); }
      var L = [[xs[0], yc - rs[0] + 6], [xs[0], ym], [xs[1], ym], [xs[1], yc - rs[1] + 6]], up2 = [[cxm, ym], [cxm, y0 + 32]]; [[L, 0], [up2, 0]].forEach(function(q){ tube(q[0], tw + 5, edge); }); D.raw(ctx, function(){ [[L, 0], [up2, 0]].forEach(function(q){ tube(q[0], tw, dk ? "#1c2a40" : "#fdf5f4"); }); });
      D.box(ctx, cxm - tw / 2 - 5, y0 + 40, tw + 10, 8, "#aeb7c3", 2); D.T(ctx, "bouché", cxm + tw / 2 + 10, y0 + 44, {s:12, w:700, a:"left", c:D.MUT});
      /* robinet entre les deux */
      var va = op ? 0 : Math.PI / 2; ctx.save(); ctx.translate(cxm + (dir >= 0 ? 0 : 0), ym); D.raw(ctx, function(){ D.ball(ctx, 0, 0, 14, "#c9d1dc"); }); ctx.rotate(va); D.rr(ctx, -13, -3.5, 26, 7, 3); ctx.fillStyle = op ? D.GREEN : D.RED; ctx.fill(); ctx.restore(); D.T(ctx, op ? "ouvert" : "fermé", cxm, ym + 26, {s:13, w:800, c:op ? D.GREEN : D.RED});
      /* alvéoles : paroi rose, capillaires, film d'eau, surfactant */
      [0, 1].forEach(function(j){ var x = xs[j], r = rs[j], c3 = j ? D.BLUE : D.RED, P = j ? Pb : Pa, z;
        D.shadow(ctx, x, yc + r + 16, r * 0.8 + 4, 7, 0.16);
        ctx.save(); ctx.beginPath(); ctx.arc(x, yc, r + 8, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x - r * 0.3, yc - r * 0.3, r * 0.2, r + 8, [[0, dk ? "#7a4d58" : "#fbe3e0"], [1, dk ? "#5a3640" : "#e9a9a3"]]); ctx.fill(); ctx.restore();
        
        D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, yc, r + 3, 0, 6.2832); ctx.fillStyle = "#7db8ea"; ctx.fill(); ctx.beginPath(); ctx.arc(x, yc, Math.max(1, r - 2), 0, 6.2832); ctx.fillStyle = dk ? "#1c2a40" : D.rad(ctx, x - r * 0.3, yc - r * 0.35, 0, r * 1.1, [[0, "#ffffff"], [1, "#e6f0fa"]]); ctx.fill(); });
        /* ouverture vers le tube */
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1c2a40" : "#fdf5f4"; ctx.fillRect(x - tw / 2, yc - r - 10, tw, 16); });
        /* surfactant : d'autant plus dense que γ est basse */
        var ns = Math.round((72 - ga.value) / 67 * r * 0.42); for (z = 0; z < ns; z++){ var a2 = z / ns * 6.2832 - Math.PI / 2 + 0.04; if (Math.cos(a2 + Math.PI / 2) > 0 && Math.abs(Math.cos(a2)) * r < tw / 2 + 3) continue; var ca = Math.cos(a2), sa = Math.sin(a2); D.line(ctx, [[x + ca * (r - 2), yc + sa * (r - 2)], [x + ca * (r - 10), yc + sa * (r - 10)]], "#b06a10", 1.6); D.ball(ctx, x + ca * (r - 1), yc + sa * (r - 1), 3, "#f0b429"); }
        /* pression : flèches vers l'extérieur, longueur ∝ ΔP */
        var pl = D.clamp(P / 2000 * 46, 3, r * 0.55), vd = vide && (j ? B <= 20 : A <= 20); for (z = 0; z < 8; z++){ var a4 = z * Math.PI / 4 + Math.PI / 8; if (r > 24 && !vd) D.arrow(ctx, x + Math.cos(a4) * r * 0.3, yc + Math.sin(a4) * r * 0.3, x + Math.cos(a4) * (r * 0.3 + pl), yc + Math.sin(a4) * (r * 0.3 + pl), c3, 2.4, 7); }
        var yl = Math.min(y0 + ch - 58, yc + Math.max(rs[0], rs[1]) + 38); D.tag(ctx, vd ? "vidé" : "ΔP = " + P3(P) + " Pa", x, yl, {s:14, c:vd ? D.MUT : c3}); if (!vd) D.T(ctx, "r = " + S.fmt(j ? B : A, 0) + " µm", x, yl + 24, {s:13, w:800, c:D.MUT}); D.grip(ctx, x + (j ? 1 : -1) * r * 0.7071, yc + r * 0.7071, D.ORANGE, 6); });
      if (op && dir && Math.min(A, B) > 20){ for (i = 0; i < 9; i++){ var f = ((i / 9 + st.T * D.clamp(Math.abs(Pa - Pb) / 900, 0.12, 0.6)) % 1), q3 = D.along(dir > 0 ? L : L.slice().reverse(), f); D.raw(ctx, function(){ D.ball(ctx, q3[0], q3[1], 3.6, "#4f94d4"); }); } D.arrow(ctx, cxm - dir * 24, ym - 22, cxm + dir * 24, ym - 22, D.BLUE, 3.4, 10); D.T(ctx, "air", cxm - dir * 40, ym - 21, {s:13, w:800, c:D.BLUE}); }
      D.T(ctx, mob ? "surfactant" : "surfactant : têtes dans le film d'eau", cx0 + 26, y0 + ch - 14, {s:11, w:700, a:"left", c:D.MUT}); D.ball(ctx, cx0 + 17, y0 + ch - 14, 4, "#f0b429"); D.T(ctx, "↔ tire une poignée", cx0 + cw - 14, y0 + ch - 14, {s:11, w:700, a:"right", c:D.MUT});
      var v1 = vide && A <= 20, v2 = vide && B <= 20, An = v1 ? B : A, Pn = v1 ? Pb : Pa; ro.set(0, v1 ? "vidé" : P3(Pa) + " Pa"); ro.set(1, v2 ? "vidé" : P3(Pb) + " Pa"); ro.set(2, vide ? "—" : ec + " Pa");
      nt.set("ΔP = 2γ/r = 2 × " + S.fmt(g, 3) + " / " + S.sci(An * 1e-6, 2) + " = " + P3(Pn) + " Pa ≈ " + S.fmt(Pn / 98.07, 1) + " cmH₂O dans l'alvéole " + (v1 ? 2 : 1) + ". " + (vide ? "Le petit alvéole s'est vidé dans le grand (le modèle s'arrête à 20 µm)." : dir ? "Le plus petit est à la plus haute pression : si le passage est ouvert, il se vide dans le grand." : "Rayons égaux : pressions égales.") + " Diminuer γ (surfactant) diminue toutes les pressions dans le même rapport, donc aussi l'écart entre les deux.", "");
    }
    function render(){ var ctx = c.ctx, W = c.W, H0 = c.H, mob = W < 420, dk = D.dk(ctx); c.clear(); D.bg(ctx, W, H0, 24); if (md.value === "cap") capil(ctx, W, H0, mob, dk); else alveo(ctx, W, H0, mob, dk); }
    k.draw(render);
    /* démo : [début (s), action] */
    function q0(t){ st.ask = [t, st.T + 2.5]; }
    var SEQ = [[0, function(){ md.set("cap"); ls.set("eau"); rr.set(0.5); st.h = [0, 0, 0]; vis(); q0("jusqu'où l'eau monte-t-elle ?"); }], [6.0, 0.25], [14.2, function(){ ls.set("hg"); rr.set(0.5); q0("et le mercure ?"); }], [22.0, function(){ ls.set("surf"); q0("et avec du surfactant ?"); }], [29.8, function(){ md.set("alv"); ga.set(50); ra.set(100); rb.set(150); fl.set(false); vis(); q0("lequel se vide dans l'autre ?"); }], [33.5, function(){ fl.set(true); }], [41.5, function(){ fl.set(false); ra.set(100); rb.set(150); st.g = [st.T, 50, 5]; q0("et avec du surfactant ?"); }], [49.1, "fin"]];
    var lp = k.loop(function(){
      var dt = tick(), q; st.T += dt;
      if (demo.on){ st.dt += dt; for (q = st.q + 1; q < SEQ.length && st.dt >= SEQ[q][0]; q++){ st.q = q; if (SEQ[q][1] === "fin"){ st.dt = 0; st.q = -1; st.g = null; break; } if (typeof SEQ[q][1] === "function") SEQ[q][1](); }
        if (st.q === 1) rr.set(Math.round(D.lerp(0.5, 0.25, D.ease(D.clamp((st.dt - 6.0) / 1.6, 0, 1))) * 100) / 100); if (st.g && st.q === 6) ga.set(Math.round(D.lerp(st.g[1], st.g[2], D.ease(D.clamp((st.T - st.g[0] - 0.4) / 1.8, 0, 1))))); } else st.g = null;
      if (md.value === "cap"){ if (st.liq !== ls.value){ st.liq = ls.value; st.h = [0, 0, 0]; }   /* autre liquide : les tubes sont replongés */
        var s = liq(), tg = [0, 1, 2].map(function(j){ return H(s, rad(j)); }), mx = Math.max.apply(null, tg), mn = Math.min.apply(null, tg), kk = 1 - Math.pow(0.03, dt);
        for (q = 0; q < 3; q++){ var df = tg[q] - st.h[q], stp = Math.max(Math.abs(df) * (1 - Math.pow(0.12, dt)), Math.max(2, Math.abs(tg[q]) * 0.12) * dt); st.h[q] += Math.abs(df) <= stp ? df : (df > 0 ? stp : -stp); }
        /* échelle verticale (figée pendant qu'on tire la poignée) et niveau de la cuve */
        var ph = c.H - 92 - 10 - 40 - 34, y0t = mx > 0 ? 0.76 : 0.22, sct = mx > 0 ? (ph * 0.76 - 46) / Math.max(62, mx) : (ph * 0.78 - 40) / Math.max(20, -mn); if (!st.drag){ st.sc += (sct - st.sc) * (st.ini ? kk : 1); } st.y0 += (y0t - st.y0) * (st.ini ? kk : 1); st.ini = 1; }
      else if (fl.value){ var A = ra.value, B = rb.value; if (Math.abs(A - B) > 1){ /* le volume total d'air est conservé ; le petit s'arrête à 20 µm (vidé), le grand à 300 µm */
        var pt = A < B ? A : B, gd = A < B ? B : A, Vp = pt * pt * pt, Vt = Vp + gd * gd * gd, dV = Math.min((1 / pt - 1 / gd) * 2.2e8 * dt * ga.value / 50, Vp * 2.4 * dt), np = Math.cbrt(Math.max(8000, Vp - dV)), ng = Math.cbrt(Vt - np * np * np); if (pt > 20 && ng <= 300){ ra.set(A < B ? np : ng); rb.set(A < B ? ng : np); } } }
      render();
    });
    lp.play();
  }
});

/* ---------- 5. Types de solides : le détective (refonte lot CB, 26/12/2026 : cristaux en 3D qu'on teste) ---------- */
/* structures cristallines réelles (Å), taillées en petits blocs ; y vertical, plan de glissement en y = 0 */
var CRI = (function(){
  var X = {};
  /* suite à faible discrépance : places bien réparties dans le liquide */
  function qr(j){ return [(j * 0.7548777 + 0.5) % 1, (j * 0.5698403 + 0.5) % 1, (j * 0.6180340 + 0.5) % 1]; }
  function dist(a, b){ return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  function mk(at, bo, o){ var c = [0, 0, 0], i; if (o.center !== false){ at.forEach(function(a){ for (i = 0; i < 3; i++) c[i] += a.p[i] / at.length; }); if (o.cy === 0) c[1] = 0; at.forEach(function(a){ a.p = [a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]]; }); }
    var R = 0, Y = 0, XM = 0, xe = 0, Z = 0, mr = 0, mol = {}; at.forEach(function(a, j){ a.h = qr(j); R = Math.max(R, Math.hypot(a.p[0], a.p[2])); XM = Math.max(XM, Math.abs(a.p[0])); Y = Math.max(Y, Math.abs(a.p[1])); if (a.m !== undefined) (mol[a.m] = mol[a.m] || []).push(j); });
    Object.keys(mol).forEach(function(m){ var L = mol[m], g = [0, 0, 0]; L.forEach(function(j){ for (i = 0; i < 3; i++) g[i] += at[j].p[i] / L.length; }); L.forEach(function(j){ at[j].g = g; at[j].h = qr(+m + 3); mr = Math.max(mr, dist(at[j].p, g)); }); });
    at.forEach(function(a){ xe = Math.max(xe, Math.abs(a.p[0]) + o.r[a.e]); Z = Math.max(Z, Math.abs(a.p[2]) + o.r[a.e]); });
    return {at:at, b:bo, hb:o.hb || [], R:R, X:XM, Y:Y, xe:xe, Z:Z, mr:mr, nm:Object.keys(mol).length, sl:o.sl || [0, 0, 0], r:o.r}; }
  function near(at, d0, d1, f){ var B = [], i, j; for (i = 0; i < at.length; i++) for (j = i + 1; j < at.length; j++){ var d = dist(at[i].p, at[j].p); if (d > d0 && d < d1 && (!f || f(at[i], at[j]))) B.push([i, j]); } return B; }
  function sel(d){ var at = [], i, j, l; for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) for (l = 0; l < 3; l++) at.push({e:(i + j + l) % 2 ? "-" : "+", p:[(i - 1.5) * d, (j - 1.5) * d, (l - 1) * d]}); return mk(at, near(at, 0, d * 1.05), {center:false, sl:[d, 0, 0], r:{"+":0.27 * d, "-":0.42 * d}}); }
  X.NaCl = sel(2.82); X.MgO = sel(2.106);
  /* cuivre : cubique à faces centrées, vu selon ses couches compactes (glissement le long d'une rangée compacte) */
  X.Cu = (function(){ var n = 2.556, at = [], L, i, j; for (L = 0; L < 4; L++) for (i = -4; i <= 4; i++) for (j = -3; j <= 3; j++){ var x = i * n + j * n / 2 + L % 3 * n / 2 - n * 0.5, z = j * n * 0.8660 + L % 3 * n * 0.2887 - n * 0.29; if (Math.abs(x) < 1.75 * n && Math.abs(z) < 1.2 * n) at.push({e:"M", p:[x, (L - 1.5) * n * 0.8165, z]}); } return mk(at, [], {center:false, sl:[n, 0, 0], r:{M:0.42 * n}}); })();
  /* fer et sodium : cubique centré */
  function bcc(a){ var at = [], i, j, l; for (j = 0; j < 2; j++){ for (i = -1; i <= 1; i++) for (l = -1; l <= 1; l++) at.push({e:"M", p:[i * a, (j - 0.75) * a, l * a]}); for (i = 0; i < 2; i++) for (l = 0; l < 2; l++) at.push({e:"M", p:[(i - 0.5) * a, (j - 0.25) * a, (l - 0.5) * a]}); } return mk(at, near(at, 0, a * 0.88), {center:false, sl:[a, 0, 0], r:{M:0.31 * a}}); }
  X.Fe = bcc(2.866); X.Na = bcc(4.291);
  function prune(at, d1, f, min){ var B, ok = true; while (ok){ B = near(at, 0, d1, f); var n = at.map(function(){ return 0; }); B.forEach(function(b){ n[b[0]]++; n[b[1]]++; }); ok = n.some(function(v){ return v < min; }); at = at.filter(function(a, i){ return n[i] >= min; }); } return [at, near(at, 0, d1, f)]; }
  X.C = (function(){ var a = 3.567, F = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]], at = [], i, j, l; for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) for (l = -2; l <= 2; l++) F.forEach(function(f){ [0, 0.25].forEach(function(q){ var p = [(i + f[0] + q - 0.125) * a, (j + f[1] + q - 0.125) * a, (l + f[2] + q - 0.125) * a]; if (Math.abs(p[0]) < 1.02 * a && Math.abs(p[1]) < 0.9 * a && Math.abs(p[2]) < 0.78 * a) at.push({e:"C", p:p}); }); }); var P = prune(at, 1.7, null, 2), s = mk(P[0], P[1], {center:false, r:{C:0.4}}), G = [], n = s.at.length, left = s.at.slice().sort(function(u, v){ return v.p[1] - u.p[1]; });
    /* graphite formé avec les mêmes atomes : 3 feuillets distants de 3,35 Å, liaisons de 1,42 Å */
    for (l = 0; l < 3; l++){ var H = [], b0 = 1.42, sh = l % 2 ? b0 : 0, nl = Math.floor(n / 3) + (l < n % 3 ? 1 : 0); for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++) [0, 1].forEach(function(q){ var x = (i + j / 2) * b0 * 1.7321, z = j * b0 * 1.5 + q * b0 + (sh ? b0 : 0); H.push([x, (1 - l) * 3.35, z - b0]); }); H.sort(function(u, v){ return Math.hypot(u[0], u[2]) - Math.hypot(v[0], v[2]); }); H = H.slice(0, nl); left.splice(0, nl).forEach(function(a){ var best = 0; H.forEach(function(h, q){ if (dist(h, a.p) < dist(H[best], a.p)) best = q; }); a.gr = H.splice(best, 1)[0]; }); }
    s.gb = near(s.at.map(function(a){ return {p:a.gr}; }), 0, 1.6); return s; })();
  /* quartz α (P3₂21, a = 4,913 Å, c = 5,405 Å) : chaque Si lié à 4 O, chaque O à 2 Si */
  X.Q = (function(){ var a = 4.9134, c = 5.4052, r3 = Math.sqrt(3) / 2, op = [function(x, y, z){ return [x, y, z]; }, function(x, y, z){ return [-y, x - y, z + 2 / 3]; }, function(x, y, z){ return [-x + y, -x, z + 1 / 3]; }, function(x, y, z){ return [y, x, -z]; }, function(x, y, z){ return [x - y, -y, -z + 1 / 3]; }, function(x, y, z){ return [-x, -x + y, -z + 2 / 3]; }], Si = [], O = [];
    function put(L, x, y, z){ op.forEach(function(f){ var q = f(x, y, z).map(function(v){ return ((v % 1) + 1) % 1; }); if (!L.some(function(w){ return [0, 1, 2].every(function(i){ var d = Math.abs(w[i] - q[i]); return Math.min(d, 1 - d) < 1e-3; }); })) L.push(q); }); }
    put(Si, 0.4697, 0, 2 / 3); put(O, 0.4135, 0.2669, 0.7858); var S1 = [], O1 = [], i, j, l; for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) for (l = -2; l <= 2; l++) [[Si, S1], [O, O1]].forEach(function(t){ t[0].forEach(function(q){ var x = q[0] + i, y = q[1] + j; t[1].push([a * (x - y / 2), c * (q[2] + l), a * r3 * y]); }); });
    S1 = S1.filter(function(p){ return Math.abs(p[0]) < 5.6 && Math.abs(p[1]) < 4.3 && Math.abs(p[2]) < 3.9; }); O1 = O1.filter(function(p){ return S1.some(function(s){ return dist(s, p) < 1.75; }); }); var at = S1.map(function(p){ return {e:"Si", p:p}; }).concat(O1.map(function(p){ return {e:"O", p:p}; })); return mk(at, near(at, 0, 1.75, function(u, v){ return u.e !== v.e; }), {r:{Si:0.52, O:0.46}}); })();
  /* glace Ih (a = 4,52 Å, c = 7,36 Å) : O en réseau wurtzite ; chaque O garde 2 H proches et en reçoit 2 (règle de la glace) */
  X.Ice = (function(){ var a = 4.52, c = 7.36, r3 = Math.sqrt(3) / 2, z = 0.0622, B = [[1 / 3, 2 / 3, z], [2 / 3, 1 / 3, 0.5 + z], [2 / 3, 1 / 3, -z], [1 / 3, 2 / 3, 0.5 - z]], O = [], i, j, l; for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) for (l = -2; l <= 2; l++) B.forEach(function(b){ var x = b[0] + i, y = b[1] + j, p = [a * (x - y / 2), a * r3 * y - 2.61, c * (b[2] + l) - 1.84]; if (Math.hypot(p[0], p[1] * 1.12) < 6.9 && Math.abs(p[2]) < 2.6) O.push({e:"O", p:p}); });   /* axe c vers nous : les hexagones se voient de face */
    var P = prune(O, 2.95, null, 2); O = P[0]; var E = P[1], nb = O.map(function(){ return []; }); E.forEach(function(e, q){ nb[e[0]].push([e[1], q]); nb[e[1]].push([e[0], q]); });
    /* orientation des liaisons H : parcours eulérien (autant d'H donnés que reçus à chaque sommet intérieur) */
    var used = {}, out = O.map(function(){ return []; }); function walk(s){ var u = s, n; while ((n = nb[u].filter(function(w){ return !used[w[1]]; })[0])){ used[n[1]] = 1; out[u].push(n[0]); u = n[0]; } } O.forEach(function(o, q){ if (nb[q].length % 2) walk(q); }); O.forEach(function(o, q){ while (nb[q].some(function(w){ return !used[w[1]]; })) walk(q); });
    var at = O.map(function(o, q){ return {e:"O", p:o.p, m:q}; }), bo = [], hb = []; O.forEach(function(o, q){ var dirs = nb[q].map(function(w){ var d = dist(O[w[0]].p, o.p); return [0, 1, 2].map(function(k2){ return (O[w[0]].p[k2] - o.p[k2]) / d; }); }), give = out[q].slice(0, 2); give.forEach(function(t){ var d = dist(O[t].p, o.p), v = [0, 1, 2].map(function(k2){ return (O[t].p[k2] - o.p[k2]) / d; }); at.push({e:"H", p:[0, 1, 2].map(function(k2){ return o.p[k2] + v[k2] * 0.98; }), m:q}); bo.push([q, at.length - 1]); hb.push([at.length - 1, t]); });
      /* H manquants (bord du bloc) : dans une direction libre du tétraèdre */
      for (var g = give.length; g < 2; g++){ var s = [0, 0, 0]; dirs.forEach(function(v){ for (var k2 = 0; k2 < 3; k2++) s[k2] -= v[k2]; }); var ax = dirs.length > 1 ? [dirs[0][1] * dirs[1][2] - dirs[0][2] * dirs[1][1], dirs[0][2] * dirs[1][0] - dirs[0][0] * dirs[1][2], dirs[0][0] * dirs[1][1] - dirs[0][1] * dirs[1][0]] : [0, 0, 0]; if (dirs.length === 2) for (var k3 = 0; k3 < 3; k3++) s[k3] += (g ? -1 : 1) * ax[k3] * 1.5; var n = Math.hypot(s[0], s[1], s[2]) || 1; s = s.map(function(v){ return v / n; }); dirs.push(s); at.push({e:"H", p:[0, 1, 2].map(function(k2){ return o.p[k2] + s[k2] * 0.98; }), m:q}); bo.push([q, at.length - 1]); } });
    return mk(at, bo, {hb:hb, r:{O:0.62, H:0.36}}); })();
  /* diiode (Cmca, a = 7,27 Å, b = 4,79 Å, c = 9,79 Å) */
  X.I2 = (function(){ var a = 7.27, b = 4.79, c = 9.79, y = 0.154, z = 0.1174, M = [[0, 0, 0, 1], [0.5, 0.5, 0, 1], [0, 0.5, 0.5, -1], [0.5, 0, 0.5, -1]], at = [], bo = [], m = 0, i, j, l; for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) for (l = -1; l <= 1; l++) M.forEach(function(q){ var g = [(q[1] + j) * b, (q[2] + l) * c, (q[0] + i) * a]; if (Math.abs(g[0]) > 7.4 || Math.abs(g[1]) > 5.2 || Math.abs(g[2]) > 4) return; [1, -1].forEach(function(s){ at.push({e:"I", p:[g[0] + s * y * b * q[3], g[1] + s * z * c, g[2]], m:m}); }); bo.push([at.length - 2, at.length - 1]); m++; }); return mk(at, bo, {r:{I:0.92}}); })();
  /* naphtalène (P2₁/a, a = 8,235, b = 6,003, c = 8,658 Å, β = 122,92°) */
  X.Np = (function(){ var a = 8.235, b = 6.003, c = 8.658, be = 122.92 * Math.PI / 180, F = [[0.0856, 0.0186, 0.3251], [0.1148, 0.1588, 0.2200], [0.0472, 0.1025, 0.0351], [0.0749, 0.2471, -0.0784], [0.0116, 0.1869, -0.2541]], at = [], bo = [], m = 0, i, j, l; F = F.concat(F.map(function(f){ return [-f[0], -f[1], -f[2]]; })); var K = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 2], [7, 8], [8, 9], [9, 0]];
    function ct(f){ return [a * f[0] + c * f[2] * Math.cos(be), c * f[2] * Math.sin(be), b * f[1]]; }
    for (i = -2; i <= 2; i++) for (j = -1; j <= 1; j++) for (l = -1; l <= 1; l++) [0, 1].forEach(function(g2){ var g = ct([i + g2 * 0.5, j + g2 * 0.5, l]); if (Math.abs(g[0]) > 8.6 || Math.abs(g[1]) > 7.6 || Math.abs(g[2]) > 3.2) return; var n0 = at.length, P = F.map(function(f){ return ct(g2 ? [f[0] + i + 0.5, -f[1] + j + 0.5, f[2] + l] : [f[0] + i, f[1] + j, f[2] + l]); }); P.forEach(function(p){ at.push({e:"C", p:p, m:m}); }); K.forEach(function(q){ bo.push([n0 + q[0], n0 + q[1]]); });
      P.forEach(function(p, q){ var N = K.filter(function(w){ return w[0] === q || w[1] === q; }).map(function(w){ return P[w[0] === q ? w[1] : w[0]]; }); if (N.length !== 2) return; var s = [0, 1, 2].map(function(k2){ return 2 * p[k2] - N[0][k2] - N[1][k2]; }), n = Math.hypot(s[0], s[1], s[2]); at.push({e:"H", p:[0, 1, 2].map(function(k2){ return p[k2] + s[k2] / n * 1.08; }), m:m}); bo.push([n0 + q, at.length - 1]); }); m++; });
    return mk(at, bo, {r:{C:0.62, H:0.4}}); })();
  /* saccharose : α-D-glucopyranosyl-(1→2)-β-D-fructofuranoside (glucose C1 R, C2 R, C3 S, C4 S, C5 R ; fructose C2 S, C3 S, C4 S, C5 R), C–C 1,52 Å, C–O 1,42 Å.
     6 molécules, H non dessinés ; maille P2₁ réelle (a = 10,86, b = 8,71, c = 7,76 Å, β = 102,9°), empilement simplifié. L : x, y, z des 23 atomes, molécule par molécule */
  X.Suc = (function(){ var E = "CCCCCCOOCCCCOCOOOCOOOOO", B = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [10, 15], [9, 16], [8, 17], [17, 18], [4, 19], [3, 20], [2, 21], [0, 22], [6, 1], [12, 8]], L = [[5.22,-6.13,-0.74, 4.16,-5.37,0.05, 2.98,-6.27,0.39, 1.91,-5.46,1.11, 1.54,-4.23,0.30, 2.79,-3.45,-0.06, 3.72,-4.27,-0.74, 3.41,-2.91,1.11, 3.56,-1.50,1.11, 4.62,-1.18,2.16, 5.88,-1.48,1.38, 5.50,-0.93,0.01, 4.10,-1.00,-0.11, 6.16,-1.69,-1.13, 5.89,-1.01,-2.36, 7.01,-0.83,1.95, 4.53,-1.98,3.34, 2.25,-0.80,1.44, 1.31,-0.95,0.38, 0.60,-3.48,1.06, 0.77,-6.28,1.31, 3.37,-7.36,1.22, 6.40,-5.35,-0.81], [-2.53,-6.21,-0.39, -3.59,-5.45,0.39, -4.77,-6.34,0.74, -5.84,-5.54,1.45, -6.21,-4.31,0.64, -4.96,-3.52,0.28, -4.03,-4.35,-0.40, -4.34,-2.99,1.45, -4.19,-1.57,1.46, -3.13,-1.26,2.50, -1.87,-1.56,1.72, -2.25,-1.00,0.36, -3.66,-1.08,0.23, -1.59,-1.76,-0.79, -1.86,-1.09,-2.02, -0.74,-0.90,2.29, -3.22,-2.06,3.68, -5.50,-0.87,1.79, -6.45,-1.02,0.73, -7.15,-3.56,1.40, -6.98,-6.35,1.65, -4.38,-7.43,1.56, -1.35,-5.43,-0.47], [-2.49,2.02,2.44, -3.55,2.78,3.22, -4.73,1.89,3.57, -5.79,2.70,4.28, -6.16,3.93,3.47, -4.91,4.71,3.11, -3.99,3.88,2.43, -4.30,5.25,4.28, -4.15,6.66,4.29, -3.09,6.97,5.33, -1.83,6.67,4.55, -2.20,7.23,3.19, -3.61,7.15,3.06, -1.55,6.47,2.04, -1.82,7.14,0.82, -0.70,7.33,5.12, -3.18,6.17,6.51, -5.46,7.36,4.62, -6.40,7.21,3.56, -7.11,4.68,4.23, -6.94,1.88,4.49, -4.34,0.80,4.39, -1.31,2.80,2.36], [5.26,2.10,2.10, 4.20,2.86,2.88, 3.02,1.96,3.22, 1.96,2.77,3.94, 1.59,4.00,3.13, 2.84,4.79,2.77, 3.77,3.96,2.09, 3.45,5.32,3.94, 3.60,6.74,3.95, 4.66,7.05,4.99, 5.92,6.75,4.21, 5.55,7.30,2.85, 4.14,7.23,2.72, 6.20,6.54,1.70, 5.93,7.22,0.47, 7.06,7.40,4.78, 4.57,6.25,6.17, 2.29,7.43,4.27, 1.35,7.28,3.22, 0.64,4.75,3.89, 0.82,1.96,4.14, 3.42,0.87,4.05, 6.44,2.88,2.02], [-5.25,-0.40,-3.87, -4.18,0.68,-4.03, -3.01,0.17,-4.85, -1.93,1.24,-4.92, -1.55,1.71,-3.53, -2.80,2.12,-2.76, -3.74,1.05,-2.73, -3.40,3.26,-3.35, -3.54,4.38,-2.48, -4.59,5.28,-3.11, -5.86,4.58,-2.68, -5.48,4.17,-1.26, -4.07,4.02,-1.21, -6.15,2.87,-0.82, -5.88,2.65,0.56, -6.98,5.45,-2.72, -4.51,5.38,-4.53, -2.22,5.12,-2.32, -1.28,4.34,-1.58, -0.60,2.75,-3.67, -0.80,0.71,-5.59, -3.41,-0.18,-6.17, -6.42,0.18,-3.33], [2.50,-0.32,-4.21, 3.57,0.75,-4.37, 4.75,0.25,-5.19, 5.82,1.31,-5.26, 6.20,1.78,-3.87, 4.96,2.19,-3.10, 4.02,1.13,-3.07, 4.35,3.34,-3.69, 4.21,4.46,-2.82, 3.16,5.36,-3.46, 1.89,4.65,-3.02, 2.27,4.25,-1.60, 3.68,4.10,-1.55, 1.60,2.95,-1.16, 1.87,2.73,0.22, 0.77,5.53,-3.06, 3.24,5.45,-4.87, 5.53,5.20,-2.66, 6.47,4.42,-1.92, 7.15,2.83,-4.01, 6.95,0.78,-5.93, 4.34,-0.10,-6.51, 1.33,0.26,-3.67]], at = [], bo = []; L.forEach(function(M, m){ for (var q = 0; q < 23; q++) at.push({e:E.charAt(q), p:[M[3 * q], M[3 * q + 1], M[3 * q + 2]], m:m}); B.forEach(function(w){ bo.push([23 * m + w[0], 23 * m + w[1]]); }); });
    return mk(at, bo, {hb:near(at, 2.5, 3.2, function(u, v){ return u.m !== v.m && u.e === "O" && v.e === "O"; }), r:{C:0.8, O:0.86}}); })();
  return X;
})();
SFA.sim({
  id:"uc-c04-types-solides", ch:"c04", tag:"Solides",
  titre:"Le détective des solides : ionique, covalent, métallique ou moléculaire ?",
  resume:"Dix vrais cristaux et un modèle simplifié du sucre, en 3D (sel, oxyde de magnésium, cuivre, fer, sodium, diamant, quartz, glace, diiode, naphtalène) : chauffe-les, frappe-les, branche une pile. Les quatre résultats révèlent le type de solide.",
  but:"Fais tourner le cristal, puis lance les tests : chauffer, frapper, brancher le solide, puis le fondre (ou le dissoudre) et brancher encore. Chaque résultat s'inscrit dans le carnet ; quand les quatre sont faits, le type de solide apparaît avec les forces qui l'expliquent. Tu peux cliquer sur une case du carnet pour refaire un test.",
  aRetenir:"Ionique : fond à haute température, cassant, isolant à l'état solide mais conducteur fondu ou dissous. Covalent en réseau (diamant, quartz) : très dur, isolant, il faut une température très élevée pour rompre ses liaisons. Métallique : conducteur à l'état solide, malléable, température de fusion très variable (sodium 98 °C, fer 1 538 °C). Moléculaire : fond à basse température, mou ou fragile, isolant, même fondu ou dissous (sucre).",
  piege:"Une solution qui conduit ne prouve pas à elle seule un solide ionique : il faut aussi qu'il ne conduise pas à l'état solide. Le graphite, covalent, conduit : c'est l'exception classique. Le sucre (moléculaire) se dissout très bien sans rendre l'eau conductrice. Quand un solide moléculaire fond, les liaisons covalentes de ses molécules ne sont pas rompues (le sucre fait exception : il fond en se décomposant). « Dur » ne veut pas dire incassable : un choc violent peut cliver un diamant. À pression ordinaire, le diamant ne fond pas : chauffé sans air, il devient du graphite, qui se sublime vers 3 600 °C. Et 1 713 °C est la température de fusion de la cristobalite, la forme que prend le quartz chauffé lentement.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 595 : 610; });
    var TC = {ionique:"#7b3fa8", covalent:"#1a5fa8", "métallique":"#b4560c", "moléculaire":"#0f7a5c"};
    /* n nom, f court, a avec article, fs / fl nom du solide et du liquide, t type, s structure, T repère (°C), ft texte de fusion, hit coup de marteau, cs solide conducteur ?, cst accordé, cf fondu ou dissous (−1 : il ne fond pas), cft accordé, sol : dissous dans l'eau */
    var SO = {
      NaCl:{n:"NaCl (sel de cuisine)", f:"NaCl", a:"NaCl", fs:"NaCl solide", fl:"NaCl dissous", t:"ionique", s:"NaCl", T:801, ft:"fond à 801 °C", hit:"il casse net", cs:0, cst:"isolant", cf:1, cft:"conducteur", sol:1, du:"dur, cassant", eau:"très soluble", col:{"+":"#8a5cc4", "-":"#2fa84f"}, leg:[["+", "Na⁺"], ["-", "Cl⁻"]]},
      Cu:{n:"Cuivre Cu", f:"Cuivre", a:"Le cuivre", fs:"cuivre solide", fl:"cuivre fondu", t:"métallique", s:"Cu", T:1085, ft:"fond à 1 085 °C", hit:"il se déforme", cs:1, cst:"conducteur", cf:1, cft:"conducteur", du:"malléable, ductile", eau:"insoluble", col:{M:"#c8774a"}, leg:[["M", "cation de cuivre"], ["e", "électron libre"]]},
      I2:{n:"Diiode I₂", f:"I₂", a:"Le diiode", fs:"I₂ solide", fl:"I₂ fondu", t:"moléculaire", s:"I2", T:114, ft:"fond à 114 °C", hit:"il s'effrite", cs:0, cst:"isolant", cf:0, cft:"isolant", du:"mou", eau:"peu soluble dans l'eau", col:{I:"#7b3fa8"}, leg:[["I", "molécule I₂"]], lon:1},
      C:{n:"Diamant C", f:"Diamant", a:"Le diamant", fs:"diamant", fl:"diamant", t:"covalent", s:"C", T:3600, ft:"ne fond pas", hit:"très dur", cs:0, cst:"isolant", cf:-1, cft:"il ne fond pas", du:"le plus dur", eau:"insoluble", col:{C:"#4b5563"}, leg:[["C", "atome C"]]},
      MgO:{n:"MgO (oxyde de magnésium)", f:"MgO", a:"MgO", fs:"MgO solide", fl:"MgO fondu", t:"ionique", s:"MgO", T:2850, ft:"fond à ≈ 2 850 °C", hit:"il casse net", cs:0, cst:"isolant", cf:1, cft:"conducteur", du:"très dur, cassant", eau:"quasi insoluble", col:{"+":"#5aa88a", "-":"#d63a2f"}, leg:[["+", "Mg²⁺"], ["-", "O²⁻"]], q:2},
      Q:{n:"Quartz SiO₂", f:"Quartz", a:"Le quartz", fs:"quartz", fl:"silice fondue", t:"covalent", s:"Q", T:1713, ft:"fond à 1 713 °C", hit:"dur, cassant", cs:0, cst:"isolant", cf:0, cft:"presque isolante", du:"dur, cassant", eau:"insoluble", col:{Si:"#c9a15a", O:"#d63a2f"}, leg:[["Si", "Si, 4 liaisons"], ["O", "O, 2 liaisons"]]},
      Fe:{n:"Fer Fe", f:"Fer", a:"Le fer", fs:"fer solide", fl:"fer fondu", t:"métallique", s:"Fe", T:1538, ft:"fond à 1 538 °C", hit:"il se déforme", cs:1, cst:"conducteur", cf:1, cft:"conducteur", du:"dur, malléable, ductile", eau:"insoluble", col:{M:"#8a93a3"}, leg:[["M", "cation de fer"], ["e", "électron libre"]]},
      Na:{n:"Sodium Na", f:"Sodium", a:"Le sodium", fs:"sodium solide", fl:"sodium fondu", t:"métallique", s:"Na", T:98, ft:"fond à 98 °C", hit:"il s'écrase, très mou", cs:1, cst:"conducteur", cf:1, cft:"conducteur", du:"très mou (coupe au couteau)", eau:"réagit avec l'eau", col:{M:"#a9b4c6"}, leg:[["M", "cation Na⁺"], ["e", "électron libre"]]},
      Ice:{n:"Glace H₂O", f:"Glace", a:"La glace", fs:"glace", fl:"eau pure", t:"moléculaire", s:"Ice", T:0, ft:"fond à 0 °C", hit:"elle se brise", cs:0, cst:"isolante", cf:0, cft:"presque isolante", du:"fragile", eau:"—", col:{O:"#d63a2f", H:"#eef1f5"}, leg:[["O", "molécule H₂O"], ["h", "liaison H"]]},
      Np:{n:"Naphtalène C₁₀H₈", f:"Naphtalène", a:"Le naphtalène", fs:"naphtalène", fl:"naphtalène fondu", t:"moléculaire", s:"Np", T:80, ft:"fond à 80 °C", hit:"il s'effrite", cs:0, cst:"isolant", cf:0, cft:"isolant", du:"mou", eau:"insoluble dans l'eau", col:{C:"#4b5563", H:"#eef1f5"}, leg:[["C", "molécule C₁₀H₈"]], lon:1},
      Suc:{n:"Sucre (saccharose C₁₂H₂₂O₁₁)", f:"Sucre", a:"Le sucre", fs:"sucre solide", fl:"sucre dissous", t:"moléculaire", s:"Suc", T:186, ft:"fond vers 186 °C", hit:"il se brise", cs:0, cst:"isolant", cf:0, cft:"isolant", sol:1, du:"fragile", eau:"très soluble", col:{C:"#4b5563", O:"#d63a2f"}, leg:[["C", "C"], ["O", "O"], ["h", "liaison H"], ["", "forme simplifiée"]], lc:"#b5651d"}
    };
    var EXPL = {ionique:["ions + et − : attraction électrostatique forte", "attraction entre ions + et −"], covalent:["liaisons covalentes dans tout le cristal", "liaisons covalentes partout"], "métallique":["cations dans un nuage d'électrons mobiles", "cations + électrons mobiles"]};
    function expl(o){ return o.t !== "moléculaire" ? EXPL[o.t] : o.lon ? ["molécules tenues par les seules forces de London", "molécules tenues par London seul"] : ["molécules tenues par des liaisons hydrogène", "molécules + liaisons hydrogène"]; }
    /* ce que montre chaque test, une fois le résultat obtenu */
    function why(o, q){ return q === "chauffe" ? (o.s === "C" ? ["il devient graphite, sublimé vers 3 600 °C"] : o.s === "Suc" ? ["il se décompose en fondant : il brunit"] : {ionique:["les ions quittent leur place"], covalent:["des liaisons covalentes se rompent"], "métallique":["les cations quittent leur place"], "moléculaire":["les molécules quittent leur place, intactes"]}[o.t])
      : q === "frappe" ? {ionique:["ions de même signe face à face : ils se repoussent", "même signe face à face : répulsion"], covalent:["liaisons rigides : aucune couche ne glisse"], "métallique":["les couches glissent, le métal tient"], "moléculaire":["les molécules se détachent, intactes"]}[o.t]
      : q === "pile" ? [o.cs ? "les électrons libres traversent le cristal" : o.t === "ionique" ? "les ions sont bloqués à leur place" : "aucune charge mobile"]
      : o.cf < 0 ? ["à pression ordinaire : aucun liquide à brancher"] : o.t === "ionique" ? ["les ions sont libres : + vers −, − vers +"] : o.t === "métallique" ? ["les électrons traversent aussi le métal fondu", "les électrons traversent le liquide"] : o.s === "Suc" ? ["des molécules entières dans l'eau, aucun ion"] : o.s === "Ice" ? ["presque aucun ion dans l'eau pure"] : o.s === "Q" ? ["le réseau reste lié, presque rien ne bouge"] : ["des molécules neutres, aucune charge mobile"]; }
    var ORD = Object.keys(SO), TE = ["chauffe", "frappe", "pile", "fondu"], DUR = {chauffe:3.7, frappe:3.2, pile:3.0, fondu:3.7}, OK = {chauffe:2.05, frappe:1.45, pile:1.0, fondu:1.5};
    var sel = k.select("Solide", ORD.map(function(q){ return [q, SO[q].n]; }), "NaCl", function(){ demo.stop(); take(sel.value); });
    function test(q){ demo.stop(); run(q); }
    k.button("Chauffer", function(){ test("chauffe"); }); k.button("Frapper", function(){ test("frappe"); }); k.button("Brancher le solide", function(){ test("pile"); }); k.button("Fondre ou dissoudre, puis brancher", function(){ test("fondu"); });
    k.button("Solide suivant", function(){ demo.stop(); var q = ORD[(ORD.indexOf(sel.value) + 1) % ORD.length]; sel.set(q); take(q); });
    var demo = D.demo(k, function(){ st.step = 0; sel.set(ORD[0]); take(ORD[0]); });
    var ro = k.readouts(["Type de solide", "Fusion", "Conduit solide", "Conduit fondu ou dissous", "Dureté", "Dans l'eau"]);
    var nt = k.note("", "");
    var st = {T:0, test:null, t:0, res:{}, wait:0, step:0, yaw:0.5, pitch:0.24, drag:null, idle:9, fit:null, el:[], endT:0}, G = {cell:[]}, tick = clock(), i;
    for (i = 0; i < 44; i++) st.el.push([Math.random(), Math.random(), Math.random(), 0.7 + 0.6 * Math.random()]);
    function take(q){ st.res = {}; st.lt = null; st.test = null; st.t = 0; st.wait = 0; st.endT = 0; st.fit = null; st.snap = null; st.last = null; st.pv = null; }
    /* chaque changement part de la dernière image dessinée (en 0,35 s), au moment où le titre change */
    function keep(){ st.snap = st.last; st.sn = 0; st.pv = st.vq; }
    function run(q){ keep(); st.hx = null; st.test = q; st.lt = q; st.t = 0; delete st.res[q]; st.endT = 0; }
    function full(){ return TE.every(function(q){ return st.res[q]; }); }
    c.pointer(function(type, p){
      var hc = -1; G.cell.forEach(function(q, j){ if (p.x > q[0] && p.x < q[0] + q[2] && p.y > q[1] && p.y < q[1] + q[3]) hc = j; }); var sc = G.sc && p.y > G.sc[0] && p.y < G.sc[1];
      if (type === "move"){ c.cv.style.cursor = hc >= 0 ? "pointer" : st.drag ? "grabbing" : sc ? "grab" : "default"; return; }
      if (type === "down"){ if (hc >= 0) test(TE[hc]); else if (sc){ demo.stop(); st.drag = [p.x, p.y]; } }
      else if (type === "drag" && st.drag){ st.yaw += (p.x - st.drag[0]) * 0.011; st.pitch = D.clamp(st.pitch + (p.y - st.drag[1]) * 0.011, -1.3, 1.3); st.drag = [p.x, p.y]; st.idle = 0; render(); }
      else if (type === "up") st.drag = null;
    });
    /* pictogrammes du carnet */
    function icon(ctx, q, x, y, on){ var dk = D.dk(ctx); if (q === "chauffe"){ ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 2.2; ctx.strokeStyle = D.RED; ctx.beginPath(); for (var z = -1; z <= 1; z++){ ctx.moveTo(x + z * 7, y + 3); ctx.bezierCurveTo(x + z * 7 - 5, y - 1, x + z * 7 + 5, y - 5, x + z * 7, y - 10); } ctx.stroke(); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 12, y + 9); ctx.lineTo(x + 12, y + 9); ctx.stroke(); ctx.restore(); }
      else if (q === "frappe"){ ctx.save(); ctx.translate(x, y); ctx.rotate(0.7); D.rr(ctx, -1.8, -5, 3.6, 16, 1.5); ctx.fillStyle = "#b98a5a"; ctx.fill(); D.rr(ctx, -8, -11, 16, 8, 2); ctx.fillStyle = "#6b7788"; ctx.fill(); ctx.restore(); }
      else { bulb(ctx, x, y - 1, 9, on); if (q === "fondu"){ ctx.save(); ctx.strokeStyle = "#1f6fd1"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 10, y + 13); ctx.quadraticCurveTo(x - 5, y + 10, x, y + 13); ctx.quadraticCurveTo(x + 5, y + 16, x + 10, y + 13); ctx.stroke(); ctx.restore(); } } }
    /* couleur éclaircie vers le fond de la carte (atomes du fond) */
    function mix(h, dk, f){ var a = D.hex(h), b = dk ? [22, 36, 58] : [255, 255, 255]; return "#" + a.map(function(v, i){ return ("0" + Math.round(v + (b[i] - v) * f).toString(16)).slice(-2); }).join(""); }
    function ebead(ctx, x, y, r, dk){ D.raw(ctx, function(){ ctx.fillStyle = "#ffcf3a"; ctx.strokeStyle = dk ? "#0d1420" : "#5a4100"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }
    function bulb(ctx, x, y, r, on){ var dk = D.dk(ctx); if (on === 1) D.glow(ctx, x, y, r * 2.5, "#ffd34d", 0.8); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = on === 1 ? D.rad(ctx, x - r * 0.25, y - r * 0.3, r * 0.1, r, [[0, "#fffbe6"], [0.6, "#ffe27a"], [1, "#f2b61f"]]) : dk ? "rgba(160,190,230,.14)" : "#f3f6f9"; ctx.fill(); ctx.strokeStyle = on === 1 ? "#b87a00" : "#7d8a9b"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); for (var z = 0; z <= 6; z++){ var xx = x - r * 0.5 + z * r / 6, yy = y + (z % 2 ? -1 : 1) * r * 0.22; if (z) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.strokeStyle = on === 1 ? "#b86b00" : "#7d8a9b"; ctx.stroke(); }); }
    function sig(e, q){ return e === "+" ? (q === 2 ? "2+" : "+") : e === "-" ? (q === 2 ? "2−" : "−") : e === "M" ? "+" : ""; }
    /* demi-largeur et demi-hauteur apparentes du bloc, sur toute l'oscillation de la vue (cadrage stable) */
    function bounds(s, yaw, pit){ var key = [yaw < 0 || yaw > 0.95 ? yaw.toFixed(2) : "", pit.toFixed(2)].join("/"); if (s.bk === key) return s.bv; var hw = 0, hh = 0; [0.08, 0.28, 0.48, 0.68, 0.88, D.clamp(yaw, -9, 99)].forEach(function(y){ s.at.forEach(function(a){ var r = rot3(a.p, y, pit), q = s.r[a.e]; hw = Math.max(hw, Math.abs(r[0]) + q); hh = Math.max(hh, Math.abs(r[1]) + q); }); }); s.bk = key; s.bv = [hw, hh]; return s.bv; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), o = SO[sel.value], s = CRI[o.s], all = full() && !st.test, q = st.test || (!all && st.lt && st.res[st.lt] ? st.lt : null), t = st.test ? st.t : q ? DUR[q] : 0, col = TC[o.t], i, j, T0 = o.s === "Ice" ? -40 : 20, dia = o.s === "C";
      c.clear(); D.bg(ctx, W, H, 24);
      st.vq = q; var hu = q === "chauffe" ? D.ease(D.clamp((t - 0.15) / 1.75, 0, 1)) : 0, Tn = Math.round(D.lerp(T0, o.T, hu)), T1 = S.fmt(Tn, 0).replace(/(\d)(\d{3})$/, "$1 $2").replace("-", "−") + " °C";
      var gr = dia && q === "chauffe" ? D.ease(D.clamp((Tn - 1700) / 900, 0, 1)) : 0;   /* diamant → graphite */
      /* bandeau : le nom de l'état testé, puis le résultat ; entre deux tests, le dernier résultat reste */
      var qq = q, nom = {chauffe:o.f, frappe:o.f, pile:o.fs.charAt(0).toUpperCase() + o.fs.slice(1), fondu:o.fl.charAt(0).toUpperCase() + o.fl.slice(1)};
      var big = all ? [[o.f + " : ", D.INK], ["solide " + o.t, col]] : q === "chauffe" ? [[o.f + " : ", D.INK], [st.res.chauffe ? o.ft : T1, D.RED]] : qq ? [[nom[qq] + " : ", D.INK], [st.res[qq] ? {chauffe:o.ft, frappe:o.hit, pile:o.cst, fondu:o.cft}[qq] : "…", st.res[qq] ? (qq === "chauffe" ? D.RED : D.BLUE) : D.MUT]] : [[o.f + " : ", D.INK], ["quel type de solide ?", D.BLUE]];
      var todo = {chauffe:gr > 0.4 ? "il devient du graphite" : "on chauffe", frappe:"on frappe", pile:"on branche le solide", fondu:o.cf < 0 ? "peut-on le fondre, puis le brancher ?" : o.sol ? "on le dissout dans l'eau, on branche" : "on le fond, on branche"};
      var small = all ? expl(o) : qq ? (st.res[qq] ? why(o, qq) : [todo[qq]]) : ["quatre tests pour le découvrir"];
      var y0 = headCard(ctx, W, big, small, null);
      /* ---- la scène ---- */
      var cx0 = 10, cw = W - 20, nh = mob ? 172 : 168, sh = H - y0 - nh - 20; D.card(ctx, cx0, y0, cw, sh, {fill:"rgba(255,255,255,.93)"}); G.sc = [y0, y0 + sh];
      var el = q === "pile" || q === "fondu", yaw = st.yaw, pit = st.pitch, ly = y0 + 34, fr0 = q === "frappe";
      /* récipient posé sur la plaque (chauffer, fondre, dissoudre) */
      var V = q === "chauffe" ? {x0:cx0 + 20, x1:cx0 + cw - 86, y0:y0 + 40, y1:y0 + sh - 48} : q === "fondu" ? {x0:cx0 + 16, x1:cx0 + cw - 16, y0:y0 + 72, y1:y0 + sh - 48} : null, e0 = V ? V.x0 + 18 : 0, e1 = V ? V.x1 - 18 : 0, lx0 = V ? (q === "fondu" ? e0 + 7 : V.x0 + 5) : 0, lx1 = V ? (q === "fondu" ? e1 - 7 : V.x1 - 5) : 0, ly1 = V ? V.y1 - 4 : 0;
      var ax0 = V ? lx0 + 3 : cx0 + (el ? 34 : fr0 ? 50 : 12), ax1 = V ? lx1 - 3 : cx0 + cw - (el ? 34 : 12), ay0 = V ? V.y0 + 12 : y0 + (el ? 58 : fr0 ? 36 : 30), ay1 = V ? ly1 - 2 : y0 + sh - (el ? 34 : fr0 && o.t === "moléculaire" ? 46 : 32);
      /* coup de marteau : les couches glissent ; le solide reste comme il est jusqu'au test suivant */
      var hs = fr0 ? t : 99, hp = fr0 ? D.ease(D.clamp((hs - 0.55) / 0.7, 0, 1)) : 0, cut = o.t === "ionique" && fr0 ? D.ease(D.clamp((hs - 1.35) / 0.5, 0, 1)) : 0;
      var melt = dia ? 0 : q === "chauffe" ? D.ease(D.clamp((t - 2.0) / 0.6, 0, 1)) : q === "fondu" ? D.ease(D.clamp((t - 0.35) / 0.75, 0, 1)) : 0;
      var fr = fr0, slip = (fr && s.sl[0]) ? s.sl[0] * 0.5 : 0, rm = Math.max.apply(null, Object.keys(s.r).map(function(z){ return s.r[z]; })), B0 = bounds(s, yaw, pit), hw = B0[0] * 1.07 + slip, hh = B0[1] * 1.06 + (o.t === "ionique" && fr ? s.sl[0] * 0.4 : 0), sp0 = fr && o.t === "moléculaire" ? 1.42 : 1; hw *= sp0;
      /* avec les électrodes : le cadrage tient compte de leurs coins */
      if (q === "pile"){ [0.16, 0.32].forEach(function(y){ [-1, 1].forEach(function(a1){ [-1, 1].forEach(function(b1){ [-1, 1].forEach(function(c1){ var v = rot3([a1 * (s.xe + 0.12 * s.xe), b1 * (s.Y + rm * 1.1), c1 * s.Z], y, pit), sp = 1 / (1 - 0.104 * v[2] / s.R); hw = Math.max(hw, Math.abs(v[0]) * sp); hh = Math.max(hh, Math.abs(v[1]) * sp); }); }); }); }); }
      var sct = Math.min((ax1 - ax0) / 2 / hw, (ay1 - ay0) / 2 / hh), ytc = V ? ay1 - hh * sct : (ay0 + ay1) / 2;
      if (!st.fit) st.fit = {sc:sct, x:(ax0 + ax1) / 2, y:ytc}; var F = st.fit, kk = st.kk || 0.15; F.sc += (sct - F.sc) * kk; F.x += ((ax0 + ax1) / 2 - slip * sct * 0.9 - F.x) * kk; F.y += (ytc - F.y) * kk; var sc = F.sc, ccx = F.x, ccy = F.y;
      var amp = rm * (0.05 + 0.2 * hu), sg1 = Math.cos(yaw) < 0 ? -1 : 1, cond = (q === "pile" && o.cs && t > 0.6) || (q === "fondu" && o.cf === 1 && t > 1.2 && melt > 0.5), ion = q === "fondu" && o.t === "ionique" && t > 1.0, u = st.T * 0.9;
      function pj(p){ var r = rot3(p, yaw, pit), sp = 1 / (1 - 0.104 * r[2] / s.R); return [ccx + r[0] * sc * sp, ccy - r[1] * sc * sp, r[2], sp]; }
      /* liquide : l'eau remplit le récipient ; un solide fondu garde à peu près son volume (la glace en perd) */
      var wat = q === "fondu" && o.sol, lH = V ? ly1 - V.y0 : 0, lvl = 0; if (V) lvl = wat ? ly1 - lH * 0.9 : ly1 - D.clamp(3.1 * B0[0] * B0[1] * sc * sc * (o.s === "Ice" ? 0.9 : 1.12) / (lx1 - lx0), Math.min(lH * 0.9, 1.5 * (s.mr + rm) * sc + 6), lH * 0.9);
      if (V){ var gw0 = wat ? D.clamp(t / 0.3, 0, 1) : melt, hot = o.T > 600; if (gw0 > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = gw0; ctx.beginPath(); ctx.moveTo(V.x0 + 2, lvl); ctx.lineTo(V.x1 - 2, lvl); ctx.lineTo(V.x1 - 2, V.y1 - 12); ctx.quadraticCurveTo(V.x1 - 2, V.y1 - 2, V.x1 - 12, V.y1 - 2); ctx.lineTo(V.x0 + 12, V.y1 - 2); ctx.quadraticCurveTo(V.x0 + 2, V.y1 - 2, V.x0 + 2, V.y1 - 12); ctx.closePath(); ctx.fillStyle = wat || o.s === "Ice" ? (dk ? "rgba(110,170,240,.20)" : "rgba(150,200,240,.34)") : hot ? (dk ? "rgba(255,150,70,.18)" : "rgba(255,190,130,.36)") : D.rgba(mix(o.lc || o.col[Object.keys(o.col)[0]], dk, 0.35), dk ? 0.24 : o.lc ? 0.36 : 0.2); ctx.fill(); ctx.strokeStyle = wat || o.s === "Ice" ? "#5b9bd8" : hot ? "#e08a4a" : mix(o.lc || o.col[Object.keys(o.col)[0]], dk, 0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(V.x0 + 2, lvl); ctx.lineTo(V.x1 - 2, lvl); ctx.stroke(); ctx.restore(); }); }
      var ext = {}; function off(a){ var g = a.g, h = a.h; return rot3([a.p[0] - g[0], a.p[1] - g[1], a.p[2] - g[2]], yaw + melt * (h[0] * 6 + u * 0.35), pit + melt * (h[1] * 6 + u * 0.25)); }
      if (melt > 0) s.at.forEach(function(a){ if (a.m === undefined) return; var f = off(a), e = ext[a.m] || (ext[a.m] = [0, 0]), rr = s.r[a.e]; e[0] = Math.max(e[0], (Math.abs(f[0]) + rr) * sc); e[1] = Math.max(e[1], (Math.abs(f[1]) + rr) * sc); });
      var pts = s.at.map(function(a, n){
        var p = a.p.slice(), w = st.T * 9, g = a.g || a.p, h = a.h, d, al = 1;
        if (gr) for (d = 0; d < 3; d++) p[d] = D.lerp(p[d], a.gr[d], gr);
        for (d = 0; d < 3; d++) p[d] += amp * Math.sin(w * (0.9 + 0.1 * d) + h[d] * 6.28) * (1 - melt);
        if (hp){ if (s.sl[0]){ if (g[1] > 0){ p[0] += s.sl[0] * hp * sg1; p[1] += cut * s.sl[0] * 0.75; } } else if (o.t === "moléculaire"){ p[0] += hp * (h[0] - 0.5) * s.X * 0.9; p[1] -= hp * (g[1] + s.Y) * 0.38 * (0.6 + h[1] * 0.8); p[2] += hp * (h[2] - 0.5) * s.X * 0.6; } }
        if (q === "frappe" && o.t === "covalent") p[0] += Math.sin(t * 70) * 0.05 * Math.max(0, 1 - Math.abs(t - 0.62) * 4);
        var A = pj(p), r0 = s.r[a.e] * sc * A[3];
        if (melt > 0){ var B;
          /* silice fondue : le réseau se désorganise mais reste lié (liquide visqueux) */
          if (o.s === "Q"){ B = pj([0, 1, 2].map(function(i2){ return a.p[i2] * (i2 === 1 ? 0.8 : 1.12) + (((n * [0.7549, 0.5698, 0.6180][i2]) % 1) - 0.5) * 1.9 + 0.25 * Math.sin(u + n * 1.7 + i2); })); B[1] += (ly1 + lvl) / 2 - ccy; B[0] = D.clamp(B[0], lx0 + r0, lx1 - r0); B[1] = D.clamp(B[1], lvl + r0 * 0.6, ly1 - r0); }
          else { var mo = a.m !== undefined, mx = Math.max(0, (lx1 - lx0) / 2 - (mo ? ext[a.m][0] : r0) - 1), my = Math.max(0, (ly1 - lvl) / 2 - (mo ? ext[a.m][1] : r0) - 1), f = (h[0] - 0.5) * 2.05 + 0.16 * Math.sin(u + h[1] * 6.28);
            if (ion){ f = ((h[0] + (a.e === "+" ? -1 : 1) * st.T * 0.13) % 1 + 1) % 1; al = D.clamp(Math.min(f, 1 - f) * 14, 0, 1); al = D.lerp(1, al, D.clamp((t - 1) / 0.4, 0, 1)); f = (f - 0.5) * 2; }
            /* peu de molécules dissoutes : on les répartit dans toute l'eau */
            var g1 = (h[1] - 0.5) * 2.05, nm = s.nm; if (wat && mo){ f = (a.m + 0.5) / nm * 2 - 1 + 0.12 * Math.sin(u + h[1] * 6.28); g1 = a.m % 2 ? 0.62 : -0.62; }
            B = [(lx0 + lx1) / 2 + D.clamp(f, -1, 1) * mx, (lvl + ly1) / 2 + D.clamp(g1 + 0.16 * Math.sin(u * 1.2 + h[2] * 6.28), -1, 1) * my, (h[2] - 0.5) * 1.6 * s.R];
            if (mo){ var of = off(a); B[0] += of[0] * sc; B[1] -= of[1] * sc; B[2] += of[2]; } }
          A = [D.lerp(A[0], B[0], melt), D.lerp(A[1], B[1], melt), D.lerp(A[2], B[2], melt)]; }
        if (V){ A[0] = D.clamp(A[0], V.x0 + 3 + r0, V.x1 - 3 - r0); A[1] = Math.min(A[1], V.y1 - 3 - r0); }
        return {x:A[0], y:A[1], z:A[2], a:a, al:al, r:r0}; });
      var su = st.snap && st.snap.length === pts.length ? D.ease(D.clamp(st.sn / 0.35, 0, 1)) : 1; if (su < 1) pts.forEach(function(P, n){ var z = st.snap[n]; P.x = D.lerp(z[0], P.x, su); P.y = D.lerp(z[1], P.y, su); P.r = D.lerp(z[2], P.r, su); if (V) P.x = D.clamp(P.x, V.x0 + 3 + P.r, V.x1 - 3 - P.r); });
      var intact = !st.pv || st.pv === "pile" || (o.t === "covalent" && st.pv === "frappe") || (dia && st.pv === "fondu");   /* solide resté entier : ses liaisons ne clignotent pas */
      st.last = pts.map(function(P){ return [P.x, P.y, P.r]; });
      var it = [], far = function(z){ return D.clamp(0.42 - 0.42 * (z / s.R + 1) / 2 * 1.25, 0, 0.42); }, sw0 = Math.max(2.4, sc * (o.s === "I2" ? 0.42 : 0.2));
      function bond(P, Q, al, io){ it.push({z:Math.max(P.z, Q.z) - 0.02, f:function(){ var f2 = far((P.z + Q.z) / 2); if (P.a.m === undefined && !intact) al *= su; ctx.save(); ctx.globalAlpha = al * (1 - f2) * Math.min(P.al, Q.al); if (io) D.line(ctx, [[P.x, P.y], [Q.x, Q.y]], dk ? "#5d6a80" : "#a9b4c2", 1.6); else { var L = Math.hypot(Q.x - P.x, Q.y - P.y) || 1, f0 = Math.min(0.45, P.r * 0.75 / L), f1 = Math.min(0.45, Q.r * 0.75 / L); stick3(ctx, D.lerp(P.x, Q.x, f0), D.lerp(P.y, Q.y, f0), D.lerp(Q.x, P.x, f1), D.lerp(Q.y, P.y, f1), sw0); } ctx.restore(); }}); }
      s.b.forEach(function(b){ var P = pts[b[0]], Q = pts[b[1]]; if (melt > 0.05 && P.a.g === undefined && (o.s !== "Q" || Math.hypot(P.x - Q.x, P.y - Q.y) > 2.7 * sc)) return; if (P.a.m === undefined && hp > 0.02 && s.sl[0] && (P.a.p[1] > 0) !== (Q.a.p[1] > 0)) return; if (gr < 0.45) bond(P, Q, 1 - gr / 0.45, o.t === "ionique" || o.t === "métallique"); });
      if (gr > 0.6) s.gb.forEach(function(b){ bond(pts[b[0]], pts[b[1]], (gr - 0.6) / 0.4); });
      if (melt < 0.05 && hp < 0.05 && su > 0.95) s.hb.forEach(function(b){ var P = pts[b[0]], Q = pts[b[1]]; it.push({z:Math.max(P.z, Q.z) - 0.02, f:function(){ ctx.save(); ctx.globalAlpha = 1 - far((P.z + Q.z) / 2); D.line(ctx, [[P.x, P.y], [Q.x, Q.y]], "#1f6fd1", 2, [3, 4]); ctx.restore(); }}); });
      /* atomes : ceux du fond sont plus clairs, jamais transparents */
      pts.forEach(function(P){ it.push({z:P.z, f:function(){ ctx.save(); ctx.globalAlpha = P.al; D.raw(ctx, function(){ D.ball(ctx, P.x, P.y, P.r, mix(dk && P.a.e === "C" ? "#8391a6" : o.col[P.a.e], dk, far(P.z))); if (P.a.e === "H"){ ctx.strokeStyle = dk ? "rgba(220,230,245,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(P.x, P.y, P.r, 0, 6.2832); ctx.stroke(); } var g = sig(P.a.e, o.q); if (g && P.r > 9.5) D.T(ctx, g, P.x, P.y + 0.5, {s:Math.max(11, Math.min(17, P.r * (g.length > 1 ? 0.8 : 1.05))), w:800, c:"rgba(255,255,255,.96)"}); }); ctx.restore(); }}); });
      /* électrons libres : dans le métal seulement ; pile branchée, ils vont d'une électrode à l'autre */
      if (o.t === "métallique") st.el.forEach(function(e, n){ var f = cond ? (e[0] + st.T * 0.2 * e[3]) % 1 : 0.5 + 0.38 * Math.sin(u * e[3] + e[0] * 6.28), y = (e[1] - 0.5) * 1.6 * s.Y, p = [(f * 2 - 1) * (cond ? s.xe : s.X), y + (cond ? 0 : 0.2 * Math.sin(st.T * 1.4 + n)), (e[2] - 0.5) * 1.3 * s.Z]; if (hp && y > 0) p[0] += s.sl[0] * hp * sg1; var A = pj(p), x = A[0], yy = A[1]; if (melt > 0){ x = D.lerp(x, cond ? D.lerp(lx0, lx1, f) : D.lerp(lx0 + 8, lx1 - 8, f), melt); yy = D.lerp(yy, D.lerp(lvl + 7, ly1 - 6, e[1]) + 2 * Math.sin(st.T * 1.4 + n), melt); } it.push({z:A[2] + rm * 1.1, f:function(){ ebead(ctx, x, yy, 2.8, dk); }}); });
      /* électrodes plaquées contre le cristal, en 3D */
      var pl = [];
      if (q === "pile"){ var th = 7 / sc, yh = s.Y + rm * 1.1, zh = s.Z, ea0 = D.clamp((t - 0.12) / 0.28, 0, 1), gap = (1 - D.ease(ea0)) * 26 / sc; [-1, 1].forEach(function(z){ var xi = z * (s.xe + gap), xo = z * (s.xe + gap + th), Q8 = [[xi, -yh, -zh], [xi, yh, -zh], [xi, yh, zh], [xi, -yh, zh], [xo, -yh, -zh], [xo, yh, -zh], [xo, yh, zh], [xo, -yh, zh]].map(pj), nz = rot3([z, 0, 0], yaw, pit)[2], top = pj([z * (s.xe + gap + th / 2), yh, 0]); pl.push(top);
          it.push({z:nz > 0 ? 99 : -99, f:function(){ ctx.save(); ctx.globalAlpha = ea0 * (nz > 0.35 ? 0.55 : 1); D.raw(ctx, function(){ [[[0, 1, 2, 3], [-z, 0, 0], "#d3dae3"], [[4, 5, 6, 7], [z, 0, 0], "#c3ccd7"], [[1, 2, 6, 5], [0, 1, 0], "#eef1f5"], [[0, 3, 7, 4], [0, -1, 0], "#8d98a7"], [[2, 3, 7, 6], [0, 0, 1], "#9fabb9"], [[0, 1, 5, 4], [0, 0, -1], "#9fabb9"]].forEach(function(fc){ if (rot3(fc[1], yaw, pit)[2] <= 0) return; ctx.beginPath(); fc[0].forEach(function(v, k2){ if (k2) ctx.lineTo(Q8[v][0], Q8[v][1]); else ctx.moveTo(Q8[v][0], Q8[v][1]); }); ctx.closePath(); ctx.fillStyle = fc[2]; ctx.fill(); ctx.strokeStyle = "#5d6877"; ctx.lineWidth = 1; ctx.stroke(); }); }); ctx.restore(); }}); }); }
      if (!V) D.shadow(ctx, ccx + slip * sc * 0.9, Math.min(y0 + sh - 30, ccy + B0[1] * sc + 5), hw * sc * 0.85, 7, 0.16);
      /* plaque chauffante : elle rougit avec la température */
      if (V){ var pw = q === "chauffe" ? hu : wat || dia ? 0 : melt, gl = pw * D.clamp(0.25 + o.T * (q === "chauffe" ? hu : 1) / 1600, 0, 1), pc = "rgb(" + [[104, 255], [116, 84], [134, 40]].map(function(v){ return Math.round(D.lerp(v[0], v[1], gl)); }).join(",") + ")"; D.raw(ctx, function(){ if (gl > 0.02){ ctx.save(); ctx.globalAlpha = gl; ctx.fillStyle = D.lin(ctx, 0, V.y1 - 26, 0, V.y1 + 4, [[0, "rgba(255,110,50,0)"], [1, "rgba(255,110,50,.42)"]]); ctx.fillRect(V.x0 + 3, V.y1 - 26, V.x1 - V.x0 - 6, 28); ctx.restore(); } D.rr(ctx, V.x0 - 8, V.y1 + 3, V.x1 - V.x0 + 16, 9, 4); ctx.fillStyle = pc; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke(); }); }
      ctx.save(); D.rr(ctx, cx0 + 1, y0 + 1, cw - 2, sh - 2, 12); ctx.clip();
      /* électrodes qui plongent dans le liquide */
      if (q === "fondu") [e0, e1].forEach(function(x){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - 6, 0, x + 6, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); D.rr(ctx, x - 6, V.y0 - 8, 12, V.y1 - 8 - V.y0 + 4, 2); ctx.fill(); }); });
      it.sort(function(a, b){ return a.z - b.z; }).forEach(function(v){ v.f(); });
      /* verre du récipient, par-dessus */
      if (V){ ctx.save(); ctx.strokeStyle = dk ? "#8fa3bf" : "#6f7f94"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(V.x0 - 4, V.y0); ctx.lineTo(V.x0, V.y0 + 4); ctx.lineTo(V.x0, V.y1 - 12); ctx.quadraticCurveTo(V.x0, V.y1, V.x0 + 12, V.y1); ctx.lineTo(V.x1 - 12, V.y1); ctx.quadraticCurveTo(V.x1, V.y1, V.x1, V.y1 - 12); ctx.lineTo(V.x1, V.y0 + 4); ctx.lineTo(V.x1 + 4, V.y0); ctx.stroke(); ctx.restore(); }
      ctx.restore();
      /* thermomètre : même échelle pour tous les solides */
      if (q === "chauffe"){ var tx = cx0 + cw - 20, tT = y0 + 34, tB = y0 + sh - 46, y00 = tB - 14, yT = function(v){ return y00 - v / 3600 * (y00 - tT - 8); }; D.rr(ctx, tx - 6, tT, 12, tB - tT, 6); ctx.fillStyle = dk ? "#1b2638" : "#eef1f5"; ctx.fill(); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1.3; ctx.stroke(); D.raw(ctx, function(){ var yv = yT(Math.max(-60, Tn)); ctx.fillStyle = "#c8372d"; ctx.fillRect(tx - 4, yv, 8, tB - yv + 2); D.ball(ctx, tx, tB + 5, 11, "#c8372d"); });
        for (i = 0; i <= 3600; i += 200){ var gd = i % 1000 === 0 || i === 3600; D.line(ctx, [[tx - (gd ? 13 : 10), yT(i)], [tx - 6, yT(i)]], D.MUT, gd ? 1.6 : 1); if (gd) D.T(ctx, i ? S.fmt(i, 0).replace(/(\d)(\d{3})$/, "$1 $2") : "0", tx - 16, yT(i), {s:11, w:700, a:"right", c:D.MUT}); } D.T(ctx, "°C", tx, tT - 11, {s:12, w:800, c:D.MUT}); D.line(ctx, [[tx - 6, yT(o.T)], [tx + 9, yT(o.T)]], D.ORANGE, 3); }
      /* marteau */
      if (q === "frappe" && t < 1.5){ var hy = Math.max(y0 + 96, ccy - s.Y * sc * 0.5); if (t <= 0.56 || !st.hx){ var bl = 1e9; pts.forEach(function(P){ var dy = Math.max(0, Math.abs(P.y - hy) - 14); if (dy < P.r) bl = Math.min(bl, P.x - Math.sqrt(P.r * P.r - dy * dy)); }); st.hx = bl < 1e8 ? bl : ccx - hw * sc * 0.8; } var hx = st.hx, sw = t < 0.55 ? -1.0 + 1.0 * D.ease(t / 0.55) : -(t - 0.55) * 0.75, al2 = t > 1.05 ? Math.max(0, 1 - (t - 1.05) / 0.45) : 1; ctx.save(); ctx.globalAlpha = al2; ctx.translate(hx - 20, hy - 72); ctx.rotate(sw); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, -5, 0, 5, 0, [[0, "#a77a48"], [0.5, "#d8b07c"], [1, "#7f5730"]]); D.rr(ctx, -5, 0, 10, 72, 4); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, 54, 0, 92, [[0, "#eef1f5"], [0.35, "#bcc4ce"], [1, "#5d6672"]]); D.rr(ctx, -16, 56, 36, 34, 4); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke(); }); ctx.restore(); if (t > 0.5 && t < 0.85) for (i = 0; i < 7; i++){ var a6 = i / 7 * 6.2832; D.line(ctx, [[hx + 8 + Math.cos(a6) * 9, hy + Math.sin(a6) * 9], [hx + 8 + Math.cos(a6) * 19, hy + Math.sin(a6) * 19]], D.ORANGE, 2.4); } }
      /* ions de même signe face à face */
      if (o.t === "ionique" && fr && hp > 0.9){ pts.forEach(function(P){ if (Math.abs(P.a.p[1] - s.sl[0] / 2) > 0.01 || P.a.p[2] < s.sl[0] * 0.9) return; var Q = pts.filter(function(z){ return Math.abs(z.a.p[1] + s.sl[0] / 2) < 0.01 && Math.abs(z.a.p[0] - P.a.p[0] - s.sl[0] * sg1) < 0.01 && Math.abs(z.a.p[2] - P.a.p[2]) < 0.01; })[0]; if (!Q) return; [P, Q].forEach(function(z){ ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(z.x, z.y, z.r + 3, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }); }
      /* circuit : pile, lampe, fils jusqu'aux électrodes */
      if (el){ var wc = dk ? "#8a97aa" : "#5b6e86", w0 = q === "pile" ? pl[0] : [e0, V.y0 - 8], w1 = q === "pile" ? pl[1] : [e1, V.y0 - 8]; if (w0[0] > w1[0]){ var wz = w0; w0 = w1; w1 = wz; } var xL = cx0 + 20, xR = cx0 + cw - 20; if (q === "fondu"){ xL = e0; xR = e1; } else { xL = Math.min(xL, w0[0]); xR = Math.max(xR, w1[0]); } var xb = xL + (xR - xL) * 0.3, xl = xL + (xR - xL) * 0.68, ea = Math.min(1, t * 5), pA = q === "pile" ? [[w0[0], w0[1]], [w0[0], ly]] : [[e0, w0[1]], [e0, ly]], pB = q === "pile" ? [[w1[0], w1[1]], [w1[0], ly]] : [[e1, w1[1]], [e1, ly]];
        ctx.save(); ctx.globalAlpha = ea; D.line(ctx, pA.concat([[xb - 6, ly]]), wc, 2.2); D.line(ctx, [[xb + 6, ly], [xl - 15, ly]], wc, 2.2); D.line(ctx, [[xl + 15, ly]].concat(pB.slice().reverse()), wc, 2.2); D.line(ctx, [[xb - 5, ly - 8], [xb - 5, ly + 8]], D.INK, 4.5); D.line(ctx, [[xb + 5, ly - 14], [xb + 5, ly + 14]], D.INK, 2.2); D.T(ctx, "pile", xb, ly - 23, {s:12, w:800, c:D.MUT});
        D.T(ctx, "−", w0[0] + 13, w0[1] - (q === "pile" ? 16 : 8), {s:18, w:800, c:D.BLUE}); D.T(ctx, "+", w1[0] - 13, w1[1] - (q === "pile" ? 16 : 8), {s:18, w:800, c:D.RED}); bulb(ctx, xl, ly, 15, cond ? 1 : 0); if (cond) D.glow(ctx, xl, ly, 48, "#ffd34d", 0.5);
        if (cond){ var pa = pB.concat([[xl + 15, ly], [xl - 15, ly], [xb + 6, ly], [xb - 6, ly]]).concat(pA.slice().reverse()); for (i = 0; i < 12; i++){ var q2 = D.along(pa, (st.T * 0.12 + i / 12) % 1); ebead(ctx, q2[0], q2[1], 3.2, dk); } } ctx.restore(); }
      /* nom, geste et légende */
      if (!el) D.T(ctx, o.n, cx0 + 14, y0 + 17, {s:mob && o.n.length > 26 ? 12 : 13, w:800, a:"left"}); if (!q && !(mob && o.n.length > 26)) D.T(ctx, "↻ fais tourner", cx0 + cw - 14, y0 + 17, {s:11, w:700, a:"right", c:D.MUT});
      var lx = cx0 + 14, ylg = y0 + sh - 15, leg = wat ? o.leg.filter(function(z){ return z[0] !== "h"; }).concat([["w", "eau"]]) : gr > 0.6 ? [["C", "C du graphite, en feuillets"]] : o.leg; leg.forEach(function(g){ var iw = g[0] ? 17 : -4; if (g[0] === "e") ebead(ctx, lx + 6, ylg, 4, dk); else if (g[0] === "h") D.line(ctx, [[lx - 2, ylg], [lx + 12, ylg]], "#1f6fd1", 2.4, [3, 4]); else if (g[0] === "w") D.raw(ctx, function(){ D.rr(ctx, lx - 1, ylg - 6, 13, 12, 3); ctx.fillStyle = dk ? "#2b4b70" : "#cfe5f8"; ctx.fill(); ctx.strokeStyle = "#5b9bd8"; ctx.lineWidth = 1.4; ctx.stroke(); }); else if (g[0]) D.raw(ctx, function(){ D.ball(ctx, lx + 6, ylg, 6, dk && g[0] === "C" ? "#8391a6" : o.col[g[0]]); }); lx += iw + D.T(ctx, g[1], lx + iw, ylg, {s:12, w:700, a:"left", c:D.MUT}) + 14; });
      /* ---- carnet : quatre tests ---- */
      var ny = y0 + sh + 10, gw = 8, cwd = (cw - gw) / 2, chh = (nh - gw) / 2; G.cell = [];
      [["chauffer", dia ? "ne fond pas" : [o.ft, o.ft.replace("fond à ≈", "≈").replace("fond vers", "≈").replace("fond à ", "")]], ["frapper", [o.hit].concat(o.s === "Na" ? ["il s'écrase"] : [])], [["brancher (solide)", "solide, branché", "solide"], o.cs ? "conducteur" : "isolant"], [o.sol ? ["dissous, on branche", "dissous, branché", "dissous"] : ["fondu, on branche", "fondu, branché", "fondu"], o.cft.replace("isolante", "isolant")]].forEach(function(z, j){ var x = cx0 + (j % 2) * (cwd + gw), y = ny + Math.floor(j / 2) * (chh + gw), kq = TE[j], done = st.res[kq], act = st.test === kq; G.cell.push([x, y, cwd, chh]); D.card(ctx, x, y, cwd, chh, {r:10}); if (act || done){ D.rr(ctx, x + 1, y + 1, cwd - 2, chh - 2, 9); ctx.strokeStyle = act ? D.ORANGE : D.rgba(col, all ? 0.9 : 0.35); ctx.lineWidth = act || all ? 2.4 : 1.6; ctx.stroke(); }
        var lit = j === 2 ? o.cs : j === 3 ? (o.cf > 0 ? 1 : 0) : 0; icon(ctx, kq, x + 24, y + chh / 2 - (j === 3 ? 4 : 0), done && lit ? 1 : 0); var tx2 = x + 46, tw2 = cwd - 54; D.T(ctx, pick(ctx, [].concat(z[0]), 12, 700, tw2), tx2, y + 19, {s:12, w:700, a:"left", c:D.MUT}); var rs = done ? pick(ctx, [].concat(z[1]), 12.5, 800, tw2) : "?", fs = mob ? 14 : 16; while (fs > 11 && D.tw(ctx, rs, fs, 800) > tw2) fs -= 0.5; D.T(ctx, rs, tx2, y + (j === 0 && done ? 38 : 45), {s:fs, w:800, a:"left", c:done ? D.INK : "#9aa6b5"});
        if (j === 0 && done){ var bw2 = Math.min(tw2, 150); D.rr(ctx, tx2, y + 53, bw2, 8, 4); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, tx2, 0, tx2 + bw2, 0, [[0, "#8fc3ee"], [0.5, "#f0b429"], [1, "#c8372d"]]); ctx.fill(); }); var xm = tx2 + bw2 * D.clamp(o.T / 3600, 0, 1); D.grip(ctx, D.clamp(xm, tx2 + 4, tx2 + bw2 - 4), y + 57, D.INK, 5); } });
      /* ---- lectures ---- */
      ro.set(0, all || full() ? o.t : "…"); ro.set(1, st.res.chauffe ? (dia ? "ne fond pas : devient graphite, sublimé vers 3 600 °C" : o.s === "Suc" ? "vers 186 °C, en se décomposant" : o.ft) : "…"); ro.set(2, st.res.pile ? (o.cs ? "oui" : o.s === "Ice" ? "non (très faible)" : "non") : "…"); ro.set(3, st.res.fondu ? (o.cf < 0 ? "il ne fond pas" : (o.cf ? "oui" : /presque/.test(o.cft) ? "presque pas" : "non") + (o.sol ? " (dissous)" : " (fondu)")) : "…"); ro.set(4, st.res.frappe ? o.du : "…"); ro.set(5, o.eau);
      nt.set(full() ? o.a + " est un solide <b>" + o.t + "</b> : " + (o.t === "moléculaire" ? "des molécules tenues entre elles par des " + (o.lon ? "forces de London seulement (molécule apolaire)" : "liaisons hydrogène, plus des forces de London et dipôle–dipôle") + ". " + (o.s === "Suc" ? "Il se dissout très bien, mais en molécules entières : l'eau sucrée ne conduit pas. Dessin simplifié, sans les atomes H." : (o.s === "Ice" ? "Elle" : "Il") + " fond à basse température et reste isolant" + (o.s === "Ice" ? "e." : ".")) : {ionique:"réseau d'ions tenus par l'attraction électrostatique. Il fond à haute température, il est cassant, isolant à l'état solide, conducteur fondu ou dissous.", covalent:"liaisons covalentes sur tout le cristal. Il est très dur, il faut une température très élevée pour le désorganiser, et aucune charge n'y est mobile.", "métallique":"cations dans une « mer » d'électrons mobiles : conducteur, malléable, avec une température de fusion très variable d'un métal à l'autre."}[o.t]) + (o.s === "MgO" ? " Presque insoluble dans l'eau, on le teste fondu." : "") : "Lance les tests dans l'ordre que tu veux : chacun révèle une propriété. Rien n'est noté, tu peux tout recommencer.", full() ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(); st.T += dt; st.idle += dt; st.sn = (st.sn || 0) + dt; st.kk = 1 - Math.pow(0.004, dt);
      if (!st.drag && st.idle > 2.5){ var ty = st.vq === "frappe" ? 0.26 : st.vq === "pile" ? 0.24 + 0.08 * Math.sin(st.T * 0.5) : st.vq ? 0.3 + 0.1 * Math.sin(st.T * 0.5) : 0.48 + 0.4 * Math.sin(st.T * 0.42), kv = 1 - Math.pow(st.test ? 0.02 : 0.2, dt); st.yaw += (ty - st.yaw) * kv; st.pitch += ((st.test === "frappe" ? 0.12 : 0.24) - st.pitch) * kv; }
      if (st.test){ st.t += dt; if (st.t >= OK[st.test]) st.res[st.test] = 1; if (st.t >= DUR[st.test]){ st.test = null; st.endT = 0; if (full()) keep(); } } else st.endT += dt;
      if (demo.on && !st.test){ var nx = TE.filter(function(q){ return !st.res[q]; })[0]; if (nx){ if (st.endT > (nx === "chauffe" ? 2.3 : 0.12)) run(nx); } else if (st.endT > 5.2){ st.step = (st.step + 1) % 4; sel.set(ORD[st.step]); take(ORD[st.step]); } }
      render();
    });
    lp.play();
  }
});

})();
