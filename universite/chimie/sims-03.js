/* Chimie BA1 · c03 · VSEPR et polarité — contenu SFA original */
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
var DEBYE = 3.336e-30, QE = 1.602e-19, KB = 1.381e-23;
var ELCOL = {H:"#d9dee6", C:"#3b4350", O:"#c0392b", N:"#2f5fb3", F:"#5aa469", Cl:"#2e8b57", B:"#d08a3c", Xe:"#7b5cb8", S:"#d4b200", P:"#d17a22", Br:"#8b3a2e"};

/* projection orthographique après rotation autour de y (a) puis de x (b) */
function rot(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  var y2 = y * Math.cos(b) - z * Math.sin(b), z2 = y * Math.sin(b) + z * Math.cos(b);
  return [x, y2, z2];
}
function dragger(c, st){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b += (p.y - st.ly) * 0.012; st.lx = p.x; st.ly = p.y; c.redrawFn(); }
    if (type === "up") st.lx = null;
  });
}

/* ---------- 1. Géométries VSEPR en 3D ---------- */
var UNIT = {
  2:[[0,0,1],[0,0,-1]],
  3:[[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]],
  4:[[0.577,0.577,0.577],[0.577,-0.577,-0.577],[-0.577,0.577,-0.577],[-0.577,-0.577,0.577]],
  5:[[0,0,1],[0,0,-1],[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]],
  6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
};
var LPIDX = {3:[2], 4:[3,2], 5:[4,3,2], 6:[5,4]};
var GEO = {
  "2,0":["AX₂","linéaire","180°","sp","CO₂, BeCl₂"],
  "3,0":["AX₃","trigonale plane","120°","sp²","BF₃, SO₃"],
  "3,1":["AX₂E","en V (angulaire)","≈ 117–119° (inférieur à 120°)","sp²","SO₂, O₃"],
  "4,0":["AX₄","tétraédrique","109,5°","sp³","CH₄, CCl₄"],
  "4,1":["AX₃E","pyramidale à base triangulaire","≈ 107°","sp³","NH₃, PCl₃"],
  "4,2":["AX₂E₂","en V (angulaire)","≈ 104,5°","sp³","H₂O, H₂S"],
  "5,0":["AX₅","bipyramide trigonale","90° et 120°","sp³d","PCl₅"],
  "5,1":["AX₄E","en bascule (balançoire)","≈ 102° et ≈ 173°","sp³d","SF₄"],
  "5,2":["AX₃E₂","en T","≈ 87,5°","sp³d","ClF₃"],
  "5,3":["AX₂E₃","linéaire","180°","sp³d","XeF₂, I₃⁻"],
  "6,0":["AX₆","octaédrique","90°","sp³d²","SF₆"],
  "6,1":["AX₅E","pyramide à base carrée","≈ 85–90°","sp³d²","BrF₅"],
  "6,2":["AX₄E₂","plan carré","90°","sp³d²","XeF₄"]
};
SFA.sim({
  id:"uc-c03-vsepr-3d", ch:"c03", tag:"Géométrie",
  titre:"VSEPR en 3D : de AXₙEₘ à la forme et à la polarité",
  resume:"Choisis le nombre de domaines et de doublets libres, fais tourner la molécule à la souris : forme, angles, hybridation et polarité.",
  but:"Fixe le nombre total de domaines d'électrons autour de l'atome central, puis le nombre de doublets non liants. Glisse sur le dessin pour tourner la molécule. La polarité est calculée comme somme vectorielle des dipôles de liaison identiques.",
  aRetenir:"Les domaines se placent le plus loin possible les uns des autres ; les doublets non liants, plus répulsifs, se mettent en équatorial (bipyramide trigonale) ou en trans (octaèdre) et compriment les angles de liaison. On décrit la forme avec les atomes seuls (pas avec les doublets) : AX₃E est pyramidale, AX₂E₂ est en V.",
  piege:"Le nombre de domaines compte les doublets liants (un domaine par liaison, simple, double ou triple) et les doublets libres. La forme n'est pas la géométrie des domaines : NH₃ est tétraédrique pour ses domaines mais pyramidale par ses atomes. L'hybridation sp³d et sp³d² pour les hypervalents est une description d'enseignement, la contribution des orbitales d est discutée.",
  build:function(k, S){
    var c = k.canvas(430);
    var st = {a:0.6, b:0.3};
    var sn = k.seg("Domaines d'électrons", [[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]], 4);
    var es = k.seg("Doublets non liants E", [[0,"0"],[1,"1"],[2,"2"],[3,"3"]], 0);
    var tp = k.toggle("Afficher le polyèdre des domaines", true);
    var ro = k.readouts(["Notation", "Forme", "Angles", "Hybridation", "Exemples", "Molécule polaire ?"]);
    var nt = k.note("", "ok");
    UC.view(k, c, st, true);
    function norm(v){ var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
    function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function ad(a, b, s, t){ return [a[0] * s + b[0] * t, a[1] * s + b[1] * t, a[2] * s + b[2] * t]; }
    /* directions réelles des liaisons (angles comprimés par les doublets libres quand ils sont connus) */
    function geom(n, e){
      var U = UNIT[n], lpi = (LPIDX[n] || []).slice(0, e), bonds = [], lps = [];
      U.forEach(function(p, i){ (lpi.indexOf(i) >= 0 ? lps : bonds).push(p.slice()); });
      if (n === 3 && e === 1){ var d = norm([-lps[0][0], -lps[0][1], 0]), a0 = Math.atan2(d[1], d[0]), h = 59 * Math.PI / 180; bonds = [[Math.cos(a0 + h), Math.sin(a0 + h), 0], [Math.cos(a0 - h), Math.sin(a0 - h), 0]]; }
      if (n === 4 && e === 1){ var dd = norm([-lps[0][0], -lps[0][1], -lps[0][2]]), ca = Math.sqrt((Math.cos(107 * Math.PI / 180) + 0.5) / 1.5), sa = Math.sqrt(1 - ca * ca);
        bonds = bonds.map(function(v){ var u = norm(ad(v, dd, 1, -dot(v, dd))); return ad(dd, u, ca, sa); }); }
      if (n === 4 && e === 2){ var m = norm(ad(bonds[0], bonds[1], 1, 1)), u2 = norm(ad(bonds[0], bonds[1], 1, -1)), hh = 52.25 * Math.PI / 180;
        bonds = [ad(m, u2, Math.cos(hh), Math.sin(hh)), ad(m, u2, Math.cos(hh), -Math.sin(hh))]; }
      return {bonds:bonds, lps:lps};
    }
    k.draw(function(){
      var P = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, n = +sn.value, e = +es.value, ph = W < 420;
      var maxE = {2:0, 3:1, 4:2, 5:3, 6:2}[n], warn = "";
      if (e > maxE){ e = maxE; warn = "Avec " + n + " domaines, on ne place pas plus de " + maxE + " doublet(s) non liant(s) dans les cas usuels (E = " + maxE + " affiché)."; }
      UC.bg(c, "#f4f8fc", "#ffffff");
      var g = geom(n, e), sc = Math.min(W * 0.36, H * 0.34), cx = W / 2, cy = H / 2 - 4, it = [];
      UC.floor(c, cx, cy + sc * 1.12, sc * 0.8, sc * 0.16);
      /* polyèdre des domaines (arêtes entre sommets voisins) */
      var U = UNIT[n], pv = U.map(function(p){ return UC.proj(p, st, sc, cx, cy); });
      if (tp.value){
        var dmin = 9; for (var i = 0; i < U.length; i++) for (var j = i + 1; j < U.length; j++) dmin = Math.min(dmin, Math.hypot(U[i][0] - U[j][0], U[i][1] - U[j][1], U[i][2] - U[j][2]));
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(100,116,139,.45)"; ctx.lineWidth = 1.2;
        for (var i2 = 0; i2 < U.length; i2++) for (var j2 = i2 + 1; j2 < U.length; j2++) if (n > 2 && Math.hypot(U[i2][0] - U[j2][0], U[i2][1] - U[j2][1], U[i2][2] - U[j2][2]) < dmin * 1.05){ ctx.beginPath(); ctx.moveTo(pv[i2].x, pv[i2].y); ctx.lineTo(pv[j2].x, pv[j2].y); ctx.stroke(); }
        ctx.restore();
      }
      g.bonds.forEach(function(v){ var q = UC.proj(v, st, sc, cx, cy); it.push({t:"b", q:q, z:q.z / 2}); });
      g.lps.forEach(function(v){ var q = UC.proj(v.map(function(x){ return x * 0.95; }), st, sc, cx, cy); it.push({t:"l", q:q, z:q.z}); });
      it.push({t:"c", z:0});
      it.sort(function(p, q){ return p.z - q.z; });
      it.forEach(function(o){
        if (o.t === "b"){ UC.stick(ctx, cx, cy, o.q.x, o.q.y, 6.5 * o.q.s, "#9aa5b4"); UC.ball(ctx, o.q.x, o.q.y, 14 * o.q.s, UC.COL.X); S.draw.text(c, "X", o.q.x, o.q.y + 0.5, {size:12 * o.q.s, color:"#fff"}); }
        else if (o.t === "l"){
          var ang = Math.atan2(o.q.y - cy, o.q.x - cx), L = Math.hypot(o.q.x - cx, o.q.y - cy);
          UC.lobe(ctx, cx, cy, ang, Math.max(L, 14), 24 * o.q.s, "#6236c4", 0.4);
          var tx = cx + Math.cos(ang) * Math.max(L, 14) * 0.62, ty = cy + Math.sin(ang) * Math.max(L, 14) * 0.62, nx = -Math.sin(ang) * 4.5, ny = Math.cos(ang) * 4.5;
          S.draw.dot(c, tx + nx, ty + ny, 2.8, "#4a1fa0"); S.draw.dot(c, tx - nx, ty - ny, 2.8, "#4a1fa0");
        } else { UC.ball(ctx, cx, cy, 20, UC.COL.A); S.draw.text(c, "A", cx, cy + 0.5, {size:15, color:"#fff"}); }
      });
      /* angle entre les deux premières liaisons : arc 3D + valeur */
      var gg = GEO[n + "," + e], b0 = norm(g.bonds[0]), b1 = norm(g.bonds[1] || g.bonds[0]);
      var cosA = dot(b0, b1), ang0 = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;
      if (g.bonds.length > 1){
        var mid = norm(ad(b0, b1, 1, 1)), perp = norm(ad(b1, b0, 1, -cosA)), pts = [], N = 18, tt;
        for (tt = 0; tt <= N; tt++){ var a = Math.acos(Math.max(-1, Math.min(1, cosA))) * tt / N; pts.push(UC.proj(ad(b0, perp, Math.cos(a), Math.sin(a)).map(function(x){ return x * 0.42; }), st, sc, cx, cy)); }
        ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.beginPath(); pts.forEach(function(q, i){ i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.stroke(); ctx.restore();
        var lq = UC.proj(mid.map(function(x){ return x * (Math.abs(cosA) > 0.99 ? 0.3 : 0.62); }), st, sc, cx, cy);
        S.draw.label(c, S.fmt(ang0, ang0 % 1 > 0.01 ? 1 : 0) + "°", lq.x, lq.y, {color:P.amber, size:12});
      }
      /* moment dipolaire net (somme des dipôles X–A, X identiques) */
      var sum = [0, 0, 0]; g.bonds.forEach(function(v){ sum = ad(sum, v, 1, 1); });
      var net = Math.hypot(sum[0], sum[1], sum[2]); if (net < 1e-6) net = 0;
      if (net > 0){ var q1 = UC.proj(sum.map(function(x){ return -x * 0.5; }), st, sc, cx, cy), q2 = UC.proj(sum.map(function(x){ return x * 0.5; }), st, sc, cx, cy); S.draw.arrow(c, q1.x + 0, q1.y + sc * 0.0, q2.x, q2.y, P.red, 3); S.draw.label(c, "μ net", q2.x + 6, q2.y - 12, {color:P.red, size:11}); }
      /* légende */
      var ly = H - (ph ? 56 : 46), lx = 12;
      S.draw.panel(c, lx - 4, ly - 12, ph ? W - 16 : 332, ph ? 50 : 38, {shadow:false});
      UC.ball(ctx, lx + 8, ly + 2, 6, UC.COL.A); S.draw.text(c, "atome central A", lx + 20, ly + 2, {size:11, align:"left", color:P.ink, weight:600});
      UC.ball(ctx, lx + 118, ly + 2, 6, UC.COL.X); S.draw.text(c, "atome lié X", lx + 130, ly + 2, {size:11, align:"left", color:P.ink, weight:600});
      UC.lobe(ctx, lx + 205, ly + 2, 0, 16, 5, "#6236c4", 0.4); S.draw.text(c, "doublet non liant", lx + 227, ly + 2, {size:11, align:"left", color:P.ink, weight:600});
      S.draw.text(c, "glisse pour tourner · polyèdre en pointillés", lx + 4, ly + 22, {size:10.5, align:"left", color:P.grey, weight:600});
      var lab = n + " domaines · " + (n - e) + " liés + " + e + " libre" + (e > 1 ? "s" : "");
      S.draw.label(c, lab, ph ? W / 2 : W - 10, ph ? 44 : 18, {color:P.mat, align:ph ? "center" : "right", size:12});
      S.draw.label(c, gg[0] + " · " + gg[1], W / 2, 18, {color:P.ink, size:ph ? 12 : 13.5});
      ro.set(0, gg[0]); ro.set(1, gg[1]); ro.set(2, gg[2]); ro.set(3, gg[3]); ro.set(4, gg[4]);
      ro.set(5, (net < 1e-6 ? "non (dipôles qui s'annulent)" : "oui (somme ≠ 0)"));
      nt.set((warn ? warn + " " : "") + "Domaines : " + n + " dont " + e + " non liant(s). Somme vectorielle des " + (n - e) + " dipôles X–A égaux : " + S.fmt(net, 2) + " (en unités d'un dipôle de liaison). Un doublet libre n'est pas ajouté ici : si X est le même partout, la polarité vient de la forme.", warn ? "warn" : "ok");
    });
  }
});

/* ---------- 2. Moment dipolaire : la somme vectorielle se construit (refonte lot CB, 26/12/2026 : molécule 3D + addition bout à bout) ---------- */
/* géométries réelles (Å) ; bd = [atome δ+, atome δ−, moment de liaison en D (0 = liaison prise apolaire), ordre] */
var MU = (function(){
  var r3 = Math.sqrt(3), q9 = Math.sqrt(8) / 3, h3 = 1 / r3, k3 = Math.sqrt(2) * h3,
    /* tétraèdre posé sur trois sommets (T) ou, pour CH₂Cl₂, sur son axe vertical (T2) : μ est vertical, aucune liaison n'est vue de bout */
    T = [[0, 1, 0], [0, -1 / 3, q9], [-q9 * r3 / 2, -1 / 3, -q9 / 2], [q9 * r3 / 2, -1 / 3, -q9 / 2]], T2 = [[0, -h3, k3], [0, -h3, -k3], [k3, h3, 0], [-k3, h3, 0]], LG = {H:1.09, Cl:1.77}, PI = Math.PI;
  function tetra(L, T1){ var at = [["C", 0, 0, 0]], bd = []; L.forEach(function(s, i){ at.push([s].concat((T1 || T)[i].map(function(x){ return x * LG[s]; }))); bd.push([0, i + 1, s === "Cl" ? 1.5 : 0, 1]); }); return {at:at, bd:bd}; }
  function ring(sub, off){ var at = [], bd = [], i, a0 = PI / 2 + (off || 0) * PI / 180; for (i = 0; i < 6; i++){ var a = a0 - i * PI / 3; at.push(["C", 1.39 * Math.cos(a), 1.39 * Math.sin(a), 0]); } for (i = 0; i < 6; i++) bd.push([i, (i + 1) % 6, 0, i % 2 ? 1 : 2]);
    for (i = 0; i < 6; i++){ var b = a0 - i * PI / 3, cl = sub.indexOf(i) >= 0, r = 1.39 + (cl ? 1.74 : 1.09); at.push([cl ? "Cl" : "H", r * Math.cos(b), r * Math.sin(b), 0]); bd.push([i, 6 + i, cl ? 1.5 : 0, 1]); } return {at:at, bd:bd}; }
  function dce(trans){ var a = 56 * PI / 180, h = 57 * PI / 180, x = 0.665, cl = [Math.cos(a) * 1.72, Math.sin(a) * 1.72], hy = [Math.cos(h) * 1.09, Math.sin(h) * 1.09], s = trans ? -1 : 1;
    return {at:[["C", -x, 0, 0], ["C", x, 0, 0], ["Cl", -x - cl[0], cl[1], 0], ["Cl", x + cl[0], s * cl[1], 0], ["H", -x - hy[0], -hy[1], 0], ["H", x + hy[0], -s * hy[1], 0]], bd:[[0, 1, 0, 2], [0, 2, 1.5, 1], [1, 3, 1.5, 1], [0, 4, 0, 1], [1, 5, 0, 1]]}; }
  function deg(d){ return d * PI / 180; }
  var hw = deg(52.25), cn = Math.sqrt((1 + 2 * Math.cos(deg(107))) / 3), sn = Math.sqrt(1 - cn * cn), M = {
    h2o:{f:"H₂O", n:"H₂O (eau)", exp:1.85, l:"O–H", at:[["O", 0, 0, 0], ["H", -0.957 * Math.sin(hw), 0.957 * Math.cos(hw), 0], ["H", 0.957 * Math.sin(hw), 0.957 * Math.cos(hw), 0]], bd:[[1, 0, 1.51, 1], [2, 0, 1.51, 1]], v:[0.42, 0.16]},
    co2:{f:"CO₂", n:"CO₂", exp:0, l:"C=O", at:[["C", 0, 0, 0], ["O", -1.16, 0, 0], ["O", 1.16, 0, 0]], bd:[[0, 1, 2.3, 2], [0, 2, 2.3, 2]], v:[0.35, 0.25]},
    nh3:{f:"NH₃", n:"NH₃ (ammoniac)", exp:1.47, l:"N–H", at:[["N", 0, 0, 0], ["H", 1.012 * sn, -1.012 * cn, 0], ["H", -0.506 * sn, -1.012 * cn, 1.012 * sn * 0.8660], ["H", -0.506 * sn, -1.012 * cn, -1.012 * sn * 0.8660]], bd:[[1, 0, 1.31, 1], [2, 0, 1.31, 1], [3, 0, 1.31, 1]], v:[0.35, 0.32]},
    bf3:{f:"BF₃", n:"BF₃", exp:0, l:"B–F", at:[["B", 0, 0, 0], ["F", 0, 1.31, 0], ["F", -1.1345, -0.655, 0], ["F", 1.1345, -0.655, 0]], bd:[[0, 1, 1.5, 1], [0, 2, 1.5, 1], [0, 3, 1.5, 1]], v:[0.3, 0.3]},
    ccl4:Object.assign({f:"CCl₄", n:"CCl₄", exp:0, l:"C–Cl", v:[0.46, 0.3]}, tetra(["Cl", "Cl", "Cl", "Cl"])),
    chcl3:Object.assign({f:"CHCl₃", n:"CHCl₃ (chloroforme)", exp:1.04, l:"C–Cl", v:[0.46, 0.3]}, tetra(["H", "Cl", "Cl", "Cl"])),
    ch2cl2:Object.assign({f:"CH₂Cl₂", n:"CH₂Cl₂", exp:1.60, l:"C–Cl", v:[0.12, 0.24]}, tetra(["H", "H", "Cl", "Cl"], T2)),
    ch3cl:Object.assign({f:"CH₃Cl", n:"CH₃Cl", exp:1.87, l:"C–Cl", v:[0.12, 0.24]}, tetra(["Cl", "H", "H", "H"])),
    ch2o:{f:"H₂C=O", n:"H₂C=O (méthanal)", exp:2.33, l:"C=O", at:[["C", 0, 0, 0], ["O", 0, 1.21, 0], ["H", 0.94, -0.58, 0], ["H", -0.94, -0.58, 0]], bd:[[0, 1, 2.3, 2], [0, 2, 0, 1], [0, 3, 0, 1]], v:[0.4, 0.2]},
    cis:Object.assign({f:"cis-C₂H₂Cl₂", n:"cis-1,2-dichloroéthène", exp:1.90, l:"C–Cl", v:[0.3, 0.25]}, dce(false)),
    trans:Object.assign({f:"trans-C₂H₂Cl₂", n:"trans-1,2-dichloroéthène", exp:0, l:"C–Cl", v:[0.3, 0.25]}, dce(true)),
    ortho:Object.assign({f:"ortho-C₆H₄Cl₂", n:"ortho-dichlorobenzène", exp:2.50, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 1], 30)),
    meta:Object.assign({f:"méta-C₆H₄Cl₂", n:"méta-dichlorobenzène", exp:1.72, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 2], 60)),
    para:Object.assign({f:"para-C₆H₄Cl₂", n:"para-dichlorobenzène", exp:0, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 3])),
    xef4:{f:"XeF₄", n:"XeF₄ (plan carré)", exp:0, l:"Xe–F", at:[["Xe", 0, 0, 0], ["F", 1.95, 0, 0], ["F", 0, 1.95, 0], ["F", -1.95, 0, 0], ["F", 0, -1.95, 0]], bd:[[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1], [0, 4, 1, 1]], v:[0.35, 0.45]}
  };
  Object.keys(M).forEach(function(q){ var m = M[q], c = [0, 0, 0], R = 0, s = [0, 0, 0]; m.at.forEach(function(a){ for (var i = 0; i < 3; i++) c[i] += a[i + 1] / m.at.length; }); m.at = m.at.map(function(a){ return {e:a[0], p:[a[1] - c[0], a[2] - c[1], a[3] - c[2]], q:0}; });
    m.at.forEach(function(a){ R = Math.max(R, Math.hypot(a.p[0], a.p[1], a.p[2])); }); m.R = R; m.V = [];
    m.bd.forEach(function(b){ if (!b[2]) return; var A = m.at[b[0]].p, B = m.at[b[1]].p, L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), v = [0, 1, 2].map(function(i){ return b[2] * (B[i] - A[i]) / L; }); m.V.push({a:b[0], b:b[1], v:v, m:b[2]}); m.at[b[0]].q += b[2]; m.at[b[1]].q -= b[2]; for (var i = 0; i < 3; i++) s[i] += v[i]; });
    m.S = s; m.mu = Math.hypot(s[0], s[1], s[2]); if (m.mu < 1e-3){ m.mu = 0; m.S = [0, 0, 0]; }
    /* demi-hauteur apparente (vue de départ), pour cadrer la molécule au plus grand */
    m.hy = m.hx = 0; [-0.34, -0.17, 0, 0.17, 0.34].forEach(function(da){ m.at.forEach(function(a){ var q = rot3(a.p, m.v[0] + da, m.v[1]); m.hy = Math.max(m.hy, Math.abs(q[1])); m.hx = Math.max(m.hx, Math.abs(q[0])); }); }); });
  return M;
})();
SFA.sim({
  id:"uc-c03-moment-dipolaire", ch:"c03", tag:"Polarité",
  titre:"Moment dipolaire : somme vectorielle des dipôles de liaison",
  resume:"Fais tourner la molécule : les dipôles de liaison s'envolent et s'additionnent bout à bout. CO₂, BF₃ et CCl₄ reviennent au point de départ (μ = 0), H₂O et NH₃ non. 15 molécules, comparées à la valeur mesurée.",
  but:"Regarde les flèches orange (dipôles de liaison, de δ+ vers δ−) quitter la molécule et se mettre bout à bout : la flèche rouge qui ferme le trajet est le moment dipolaire μ. Attrape la molécule pour la faire tourner : l'addition tourne avec elle. Choisis ensuite une autre molécule dans la liste.",
  aRetenir:"μ = Σ des moments de liaison (grandeurs vectorielles) : une molécule est polaire si cette somme n'est pas nulle. Des liaisons polaires peuvent donner une molécule apolaire quand les vecteurs se compensent : CO₂, BF₃, CCl₄, trans-C₂H₂Cl₂, para-C₆H₄Cl₂, XeF₄. Unité : le debye, 1 D = 3,336·10⁻³⁰ C·m.",
  piege:"L'addition des dipôles de liaison est un modèle simplifié : les liaisons C–H sont prises apolaires, les doublets non liants ne sont pas ajoutés (leur effet est compris dans les moments O–H et N–H choisis), et chaque dipôle est supposé indépendant des autres. Il prédit bien « polaire » ou « apolaire », mais seulement l'ordre de grandeur de μ : pour CHCl₃, il donne 1,5 D alors qu'on mesure 1,04 D.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 590 : 610; });
    var ms = k.select("Molécule", Object.keys(MU).map(function(q){ return [q, MU[q].n]; }), "h2o", function(){ demo.stop(); go(ms.value); });
    var tq = k.toggle("Montrer les charges partielles δ+ et δ−", true, function(){ demo.stop(); }), tr = k.toggle("Rotation lente", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.step = 0; ms.set(SEQ[0]); go(SEQ[0]); });
    k.button("Refaire l'addition", function(){ demo.stop(); st.t = 0.2; });
    var ro = k.readouts(["μ calculé (modèle)", "μ mesuré", "Polaire ?"]);
    var nt = k.note("", "");
    var SEQ = ["h2o", "co2", "nh3", "bf3", "cis", "trans"], st = {key:"h2o", t:0, T:0, step:0, lag:2.5, a:MU.h2o.v[0], b:MU.h2o.v[1], drag:null, idle:9, sc:0}, G = {}, tick = clock();
    var RAD = {H:0.30, C:0.42, N:0.42, O:0.44, F:0.40, Cl:0.56, B:0.42, Xe:0.60};
    /* démo : 2,5 s pour lire la question avant l'envol des flèches */
    function go(q){ st.key = q; st.t = 0; st.lab = -1; st.lag = demo.on ? 2.5 : 1.3; st.a = MU[q].v[0]; st.b = MU[q].v[1]; st.phi = 0; }
    c.pointer(function(type, p){
      var inn = G.sc && p.y > G.sc.y && p.y < G.sc.y + G.sc.h + 200;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : inn ? "grab" : "default"; return; }
      if (type === "down" && inn){ demo.stop(); st.drag = {x:p.x, y:p.y}; }
      else if (type === "drag" && st.drag){ st.a += (p.x - st.drag.x) * 0.011; st.b = D.clamp(st.b + (p.y - st.drag.y) * 0.011, -1.5, 1.5); st.drag = {x:p.x, y:p.y}; st.idle = 0; render(); }
      else if (type === "up") st.drag = null;
    });
    /* calendrier : flèches sur la molécule (0,25 à 0,9 s), envol une à une, puis la somme */
    function cal(m){ var n = m.V.length, d = n > 2 ? 0.62 : 0.85; return {on:0.25, fly:st.lag, d:d, sum:st.lag + n * d + 0.1, end:st.lag + n * d + 0.95}; }
    /* flèche de dipôle : barre transversale côté δ+, pointe côté δ− */
    function dip(ctx, x, y, vx, vy, col, w, al){ var L = Math.hypot(vx, vy); if (L < 3 || al <= 0) { if (al > 0 && L > 0.5){ ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 6.2832); ctx.fill(); ctx.restore(); } return; } var ux = vx / L, uy = vy / L, dk = D.dk(ctx);
      ctx.save(); ctx.globalAlpha = al; if (!dk) D.arrow(ctx, x - ux * 1.5, y - uy * 1.5, x + vx + ux * 2.5, y + vy + uy * 2.5, "rgba(255,255,255,.95)", w + 4, 6 + w * 2.6 + 4); D.arrow(ctx, x, y, x + vx, y + vy, col, w, 5 + w * 2.6); var q = Math.min(9, L * 0.22), h = 4 + w * 0.8; if (L > 16) D.line(ctx, [[x + ux * q - uy * h, y + uy * q + ux * h], [x + ux * q + uy * h, y + uy * q - ux * h]], col, w * 0.85); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, m = MU[st.key], K = cal(m), t = st.t, n = m.V.length, a = st.a + (tr.value ? 0.34 * Math.sin(st.phi || 0) : 0), b = st.b, i;
      var su = D.ease(D.clamp((t - K.sum) / 0.75, 0, 1)), done = t >= K.end, pol = m.mu > 0;
      c.clear(); D.bg(ctx, W, H, 24);
      var y0 = headCard(ctx, W, [[m.f + " : ", D.INK], done ? [pol ? (Math.abs(m.mu - m.exp) > 0.4 ? "polaire" : "polaire, μ = " + fx(m.mu, 2) + " D") : "apolaire, μ = 0", pol ? D.RED : D.GREEN] : t < K.fly ? ["polaire ou apolaire ?", D.BLUE] : ["μ = …", D.MUT]],
        t < K.fly ? [n + " dipôle" + (n > 1 ? "s" : "") + " de liaison " + m.l + " de " + fx(m.V[0].m, 2) + " D" + (n > 1 ? " chacun" : "") + ", de δ+ vers δ−", n + " dipôle" + (n > 1 ? "s" : "") + " " + m.l + " de " + fx(m.V[0].m, 2) + " D"] : !done ? n > 1 ? ["on met les vecteurs bout à bout"] : ["un seul dipôle : la somme est ce dipôle"] :
        pol && Math.abs(m.mu - m.exp) > 0.4 ? ["μ : " + fx(m.mu, 2) + " D calculé, " + fx(m.exp, 2) + " D mesuré (le modèle est trop simple)", "μ : " + fx(m.mu, 2) + " D calculé, " + fx(m.exp, 2) + " D mesuré"] :
        [pol ? "calculé avec les dipôles de liaison · mesuré : " + fx(m.exp, 2) + " D" : "les dipôles se compensent · mesuré : 0 D", pol ? "calculé · mesuré : " + fx(m.exp, 2) + " D" : "les dipôles se compensent"], null);
      /* ---- la molécule en 3D ---- */
      /* PD : pixels par debye, la même échelle pour toutes les flèches et toutes les molécules */
      var chH = mob ? 202 : 214, PD = mob ? 54 : 58, sh = H - y0 - chH - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh, {fill:"rgba(255,255,255,.93)"}); G.sc = {y:y0, h:sh};
      var pad = 0.5, scT = Math.min((cw / 2 - (mob ? 48 : 76)) / (m.hx + pad), (sh / 2 - 23) / (m.hy + pad), 165), ccx = cx0 + cw / 2, ccy = y0 + sh / 2 + 9; st.sc = scT; var sc = scT;
      D.shadow(ctx, ccx, y0 + sh - 20, sc * (m.R * 0.8 + 0.2), 9, 0.16);
      var P = m.at.map(function(at){ var r = rot3(at.p, a, b), s = 1 / (1 - r[2] * 0.045); return {x:ccx + r[0] * sc * s, y:ccy - r[1] * sc * s, z:r[2], s:s, e:at.e, q:at.q, r:RAD[at.e] * sc * s}; });
      var it = []; m.bd.forEach(function(q){ it.push({z:Math.max(P[q[0]].z, P[q[1]].z) - 0.01, b:q}); }); P.forEach(function(q, j){ it.push({z:q.z, a:q}); }); it.sort(function(p, q){ return p.z - q.z; });
      if (tq.value){ ctx.save(); D.rr(ctx, cx0 + 1, y0 + 1, cw - 2, sh - 2, 12); ctx.clip(); P.forEach(function(q){ if (q.q) D.glow(ctx, q.x, q.y, q.r * 2, q.q < 0 ? "#e0452f" : "#2f7fd1", 0.26); }); ctx.restore(); }
      it.forEach(function(o){ if (o.a) atom3(ctx, o.a.x, o.a.y, o.a.r, o.a.e, o.a.e, Math.max(12, Math.min(20, o.a.r * 0.72))); else { var A = P[o.b[0]], B = P[o.b[1]], pa = m.at[o.b[0]].p, pb = m.at[o.b[1]].p, L3 = Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]), f0 = RAD[A.e] * 0.9 / L3, f1 = 1 - RAD[B.e] * 0.9 / L3; A = {x:D.lerp(P[o.b[0]].x, P[o.b[1]].x, f0), y:D.lerp(P[o.b[0]].y, P[o.b[1]].y, f0)}; B = {x:D.lerp(P[o.b[0]].x, P[o.b[1]].x, f1), y:D.lerp(P[o.b[0]].y, P[o.b[1]].y, f1)}; var w = sc * 0.13, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * w * 0.75, oy = dx / L * w * 0.75; if (o.b[3] === 2){ stick3(ctx, A.x + ox, A.y + oy, B.x + ox, B.y + oy, w * 0.75); stick3(ctx, A.x - ox, A.y - oy, B.x - ox, B.y - oy, w * 0.75); } else stick3(ctx, A.x, A.y, B.x, B.y, w); } });
      /* ---- addition bout à bout ---- */
      var ay = y0 + sh + 10; D.card(ctx, cx0, ay, cw, chH);
      D.T(ctx, "addition bout à bout", cx0 + 14, ay + 16, {s:13, w:800, a:"left"});
      var ch = [[0, 0, 0]], mid = [0, 0, 0]; m.V.forEach(function(v){ var l = ch[ch.length - 1]; ch.push([l[0] + v.v[0], l[1] + v.v[1], l[2] + v.v[2]]); }); for (i = 0; i < 3; i++){ var lo = 1e9, hi = -1e9; ch.forEach(function(q){ lo = Math.min(lo, q[i]); hi = Math.max(hi, q[i]); }); mid[i] = (lo + hi) / 2; }
      var s2 = PD, ox = cx0 + cw / 2, oy = ay + 24 + (chH - 50) / 2, C = ch.map(function(q){ var r = rot3([q[0] - mid[0], q[1] - mid[1], q[2] - mid[2]], a, b); return [ox + r[0] * s2, oy - r[1] * s2]; });
      /* deux vecteurs opposés sur la même droite : on écarte un peu l'aller et le retour pour les voir tous les deux */
      var flat = n === 2 && !pol, nx = 0, ny = 0; if (flat){ var fx0 = C[1][0] - C[0][0], fy0 = C[1][1] - C[0][1], fl = Math.hypot(fx0, fy0) || 1; nx = -fy0 / fl * 7; ny = fx0 / fl * 7; if (ny > 0){ nx = -nx; ny = -ny; } }
      /* échelle : 1 D */
      var xs = cx0 + 16, ys = ay + chH - 16; D.line(ctx, [[xs, ys], [xs + s2, ys]], D.MUT, 2); D.line(ctx, [[xs, ys - 4], [xs, ys + 4]], D.MUT, 2); D.line(ctx, [[xs + s2, ys - 4], [xs + s2, ys + 4]], D.MUT, 2); D.T(ctx, "1 D", xs + s2 + 7, ys, {s:12, w:800, a:"left", c:D.MUT}); D.T(ctx, pick(ctx, ["échelle vraie dans le plan de l'écran", "échelle vraie, plan de l'écran", "échelle vraie"], 11, 700, cw - 66 - s2), cx0 + cw - 14, ys, {s:11, w:700, a:"right", c:D.MUT});
      if (t > K.fly){ ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C[0][0], C[0][1], 5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      var redA = null, arr = []; m.V.forEach(function(v, j){
        var A = P[v.a], B = P[v.b], r = rot3(v.v, a, b), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, mxx = (A.x + B.x) / 2, myy = (A.y + B.y) / 2, pxx = -dy / L, pyy = dx / L; if (pxx * (mxx - ccx) + pyy * (myy - ccy) < -0.5 || (Math.abs(pxx * (mxx - ccx) + pyy * (myy - ccy)) <= 0.5 && pyy > 0)){ pxx = -pxx; pyy = -pyy; }
        var off = sc * 0.13 / 2 + 13, vx = r[0] * PD, vy = -r[1] * PD, tx = mxx + pxx * off - vx / 2, ty = myy + pyy * off - vy / 2, ap = D.clamp((t - K.on - j * 0.12) / 0.3, 0, 1);
        /* deux vecteurs opposés partant du même atome (CO₂) : au-dessus des atomes, écartés de part et d'autre du carbone */
        if (flat && m.V[0].a === m.V[1].a){ var lv = Math.hypot(vx, vy) || 1, rm = Math.max(P[0].r, P[1].r, P[2].r) + 13; if (pyy > 0){ pxx = -pxx; pyy = -pyy; } tx = A.x + pxx * rm + vx / lv * 13; ty = A.y + pyy * rm + vy / lv * 13; }
        arr.push({x:tx, y:ty, vx:vx * D.ease(ap), vy:vy * D.ease(ap), al:ap, r:r, j:j}); });
      arr.forEach(function(q){ var u = D.ease(D.clamp((t - K.fly - q.j * K.d) / (K.d * 0.9), 0, 1)), e = q.j === 1 ? 1 : 0; dip(ctx, q.x, q.y, q.vx, q.vy, D.ORANGE, 3.2, q.al * (u > 0 ? 0.55 : 1));
        if (u > 0){ var X = C[q.j][0] + (flat ? (e ? nx : -nx) * 0.5 : 0), Y = C[q.j][1] + (flat ? (e ? ny : -ny) * 0.5 : 0); dip(ctx, D.lerp(q.x, X, u), D.lerp(q.y, Y, u) - Math.sin(u * Math.PI) * 14, D.lerp(q.vx, q.r[0] * s2, u), D.lerp(q.vy, -q.r[1] * s2, u), D.ORANGE, 3.4, 1); } });
      /* la somme : flèche rouge dans l'addition, puis sur la molécule ; ou retour au départ */
      if (su > 0 && pol){ var e2 = C[n]; if (n > 1) dip(ctx, C[0][0], C[0][1], (e2[0] - C[0][0]) * su, (e2[1] - C[0][1]) * su, D.RED, 4.6, 1); else { var pl = Math.hypot(e2[0] - C[0][0], e2[1] - C[0][1]) || 1, ex9 = -(e2[1] - C[0][1]) / pl * 9, ey9 = (e2[0] - C[0][0]) / pl * 9; dip(ctx, C[0][0] + ex9, C[0][1] + ey9, (e2[0] - C[0][0]) * su, (e2[1] - C[0][1]) * su, D.RED, 4.6, 1); }
        var rs = rot3(m.S, a, b), qx = rs[0] * PD * su, qy = -rs[1] * PD * su, ql = Math.hypot(qx, qy) || 1, sx = cx0 + (mob ? 38 : Math.max(44, cw / 2 - (m.hx + 0.5) * sc - 34)), sy = ccy - qy / 2, nxl = Math.abs(qy / ql) > 0.2 ? -Math.abs(qy / ql) : 0, nyl = qx * qy > 0 ? Math.abs(qx / ql) : -Math.abs(qx / ql); sx = Math.max(cx0 + 38 + Math.max(0, -qx), sx - qx / 2); dip(ctx, sx, sy, qx, qy, D.RED, 5, 1); redA = {x:sx, y:sy, vx:qx, vy:qy}; if (su > 0.4) D.T(ctx, "μ", sx + qx / 2 + nxl * 19, sy + qy / 2 + nyl * 19, {s:17, w:800, c:D.RED, halo:D.dk(ctx) ? null : "rgba(255,255,255,.95)"});
        /* étiquette de la somme : à côté de la flèche rouge, jamais sur un vecteur du trajet */
        if (done){ var txt = "μ = " + fx(m.mu, 2) + " D", tw = D.tagW(ctx, txt, {s:14}), mx = (C[0][0] + e2[0]) / 2, my = (C[0][1] + e2[1]) / 2, seg = [], cand = []; for (i = 0; i < n; i++) seg.push([C[i], C[i + 1]]); seg.push([C[0], e2]);
          [0, -26, 26, -48, 48].forEach(function(dy){ [14, 40, 70, 100].forEach(function(dx){ [1, -1].forEach(function(z){ cand.push([mx + z * (tw / 2 + dx), my + dy]); }); }); });
          var free = function(q){ if (!q || q[0] - tw / 2 < cx0 + 8 || q[0] + tw / 2 > cx0 + cw - 8 || q[1] < ay + 42 || q[1] > ay + chH - 40) return false; return !seg.some(function(z){ for (var f = 0; f <= 1.001; f += 0.05) if (Math.abs(D.lerp(z[0][0], z[1][0], f) - q[0]) < tw / 2 + 7 && Math.abs(D.lerp(z[0][1], z[1][1], f) - q[1]) < 19) return true; return false; }); };
          var ci = st.lab >= 0 && free(cand[st.lab]) ? st.lab : -1; if (ci < 0) for (i = 0; i < cand.length; i++) if (free(cand[i])){ ci = i; break; } st.lab = ci; var lp0 = ci >= 0 ? cand[ci] : [cx0 + cw - 12 - tw / 2, ay + 44]; D.tag(ctx, txt, lp0[0], lp0[1], {s:14, c:D.RED}); } }
      if (su > 0 && !pol){ ctx.save(); ctx.globalAlpha = su; ctx.strokeStyle = D.GREEN; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(C[0][0], C[0][1], 9 + 14 * (1 - su), 0, 6.2832); ctx.stroke(); ctx.restore(); if (done) D.tag(ctx, pick(ctx, ["retour au départ : somme nulle", "somme nulle"], 13, 800, cw - 180), cx0 + cw - 12, ay + 18, {s:13, a:"right", c:D.GREEN}); }
      /* étiquettes δ+ et δ−, vers l'extérieur de la molécule, jamais sur un autre atome */
      if (redA) arr.push(redA);
      if (tq.value){ var used = []; P.slice().sort(function(p, q){ return q.z - p.z; }).forEach(function(q){ if (!q.q) return; var base = Math.atan2(q.y - ccy, q.x - ccx); if (Math.hypot(q.x - ccx, q.y - ccy) < 6) base = Math.PI / 2; var ok = null;
          /* jamais sur une liaison ; si l'atome est entouré, un peu plus loin de lui */
          [[0, 1], [9, 1], [18, 1], [0, 0]].some(function(z){ return [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, 2, -2, 2.6, -2.6, 3.1].some(function(d){ var X = q.x + Math.cos(base + d) * (q.r + 12 + z[0]), Y = q.y + Math.sin(base + d) * (q.r + 11 + z[0]), bad = (z[1] && m.bd.some(function(o){ var A = P[o[0]], B = P[o[1]], vx = B.x - A.x, vy = B.y - A.y, l2 = vx * vx + vy * vy || 1, f = D.clamp(((X - A.x) * vx + (Y - A.y) * vy) / l2, 0, 1); return Math.hypot(X - A.x - vx * f, Y - A.y - vy * f) < 15; })) || X < cx0 + 14 || X > cx0 + cw - 14 || Y < y0 + 28 || Y > y0 + sh - 10 || P.some(function(o){ return o !== q && Math.hypot(o.x - X, o.y - Y) < o.r + 11; }) || used.some(function(o){ return Math.hypot(o[0] - X, o[1] - Y) < 22; }) || arr.some(function(o){ var L4 = Math.hypot(o.vx, o.vy); if (L4 < 2) return false; var f = D.clamp(((X - o.x) * o.vx + (Y - o.y) * o.vy) / L4 / L4, 0, 1); return Math.hypot(X - o.x - o.vx * f, Y - o.y - o.vy * f) < 13; }); if (!bad){ ok = [X, Y]; return true; } return false; }); });
          if (ok){ used.push(ok); D.T(ctx, q.q < 0 ? "δ−" : "δ+", ok[0], ok[1], {s:15, w:800, c:q.q < 0 ? "#c0321d" : "#1f6fbf", halo:D.dk(ctx) ? null : "rgba(255,255,255,.95)"}); } }); }
      D.T(ctx, m.n, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.T(ctx, "↻ fais tourner", cx0 + cw - 14, y0 + 17, {s:11, w:700, a:"right", c:D.MUT});
      ro.set(0, done ? (pol ? fx(m.mu, 2) + " D" : "0 D") : "…"); ro.set(1, !done ? "…" : m.exp ? fx(m.exp, 2) + " D" : "0 D"); ro.set(2, done ? (pol ? "oui" : "non") : "…");
      var df = Math.abs(m.mu - m.exp);
      nt.set(!done ? "Chaque flèche va de δ+ vers δ− (l'atome le plus électronégatif) ; sa longueur est proportionnelle au moment de la liaison (même échelle pour toutes les molécules)." : pol ? "Les dipôles de liaison ne se compensent pas : " + fx(m.mu, 2) + " D calculés, " + fx(m.exp, 2) + " D mesurés." + (df > 0.4 ? " L'écart vient du modèle : dipôles supposés indépendants, liaisons C–H prises apolaires." : "") : "Les liaisons " + m.l + " sont polaires, mais leurs vecteurs se compensent par symétrie : la molécule est apolaire.", done && pol && df > 0.4 ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(); st.T += dt; st.t += dt; st.idle += dt; if (!st.drag && tr.value && st.idle > 1.5) st.phi = (st.phi || 0) + dt * 0.55;
      if (demo.on && st.t > cal(MU[st.key]).end + 5.0){ st.step = (st.step + 1) % SEQ.length; ms.set(SEQ[st.step]); go(SEQ[st.step]); }
      render();
    });
    lp.play();
  }
});

/* ---------- 3. Pourcentage ionique : le nuage de la liaison se déforme (refonte lot CB, 26/12/2026 : schéma 2D animé) ---------- */
/* [formule, μ mesuré (D), distance (pm), Δχ, atome δ+, atome δ−, position de l'étiquette sur le graphe] ; molécules isolées, en phase gazeuse */
var HX = {
  h2:["H₂", 0, 74.1, 0, "H", "H", [12, -11, "left"]], hi:["HI", 0.45, 160.9, 0.46, "H", "I", [0, -14, "center"]], hbr:["HBr", 0.83, 141.4, 0.76, "H", "Br", [9, 10, "left"]], hcl:["HCl", 1.11, 127.4, 0.96, "H", "Cl", [-7, -13, "right"]],
  hf:["HF", 1.83, 91.7, 1.78, "H", "F", [11, 12, "left"]], nacl:["NaCl", 9.00, 236.1, 2.23, "Na", "Cl", [-10, -11, "right"]], kcl:["KCl", 10.27, 266.7, 2.34, "K", "Cl", [4, 17, "left"]], lif:["LiF", 6.33, 156.4, 3.00, "Li", "F", [4, 17, "center"]]
};
SFA.sim({
  id:"uc-c03-pourcentage-ionique", ch:"c03", tag:"Polarité",
  titre:"Caractère ionique d'une liaison : μ = δ·e·d",
  resume:"Regarde le nuage d'électrons de la liaison glisser vers l'atome le plus électronégatif quand Δχ augmente. De μ mesuré et de la distance d, on déduit le pourcentage ionique, comparé à la courbe de Pauling.",
  but:"De H₂ à LiF, l'écart d'électronégativité Δχ augmente et le nuage de la liaison se déforme : partagé, puis penché, puis presque tout entier sur un seul atome. Compare la flèche rouge (μ mesuré) à la flèche grise e·d, le moment qu'on aurait si un électron entier était passé d'un atome à l'autre : leur rapport est le pourcentage ionique. Glisse sur le graphe pour choisir Δχ.",
  aRetenir:"μ = δ·e·d, donc δ = μ/(e·d) : le pourcentage ionique est δ × 100 %. Pour une liaison 100 % ionique, μ = e·d (≈ 4,8 D par Å). Le caractère ionique grandit avec Δχ ; la formule de Pauling 100·(1 − e<sup>−Δχ²/4</sup>) en donne la tendance. Exemple HCl : 1,11 D mesurés pour e·d = 6,12 D, soit 18 % (Pauling : 21 %).",
  piege:"Ne confonds pas un moment dipolaire élevé (grand μ, qui peut venir d'une grande distance d) et un caractère ionique élevé (δ proche de 1). HI est moins polaire que HF non parce que d serait plus petit, mais parce que δ est plus faible. Le seuil Δχ ≈ 1,7 n'est qu'indicatif : HF (Δχ = 1,78) reste une molécule covalente très polaire. Aucune de ces liaisons n'est ionique à 100 %, même LiF. Les valeurs de NaCl, KCl et LiF sont celles de molécules isolées en phase gazeuse, pas des cristaux ; le nuage dessiné est un modèle.",
  build:function(k, S){
    var c = k.canvas(600, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 585 : 600; });
    var ms = k.select("Molécule diatomique", Object.keys(HX).map(function(q){ var h = HX[q]; return [q, h[0] + (h[4] === "H" ? "" : " (gaz)") + " · Δχ = " + S.fmt(h[3], 2)]; }).concat([["libre", "Δχ au choix (formule de Pauling)"]]), "h2", function(){ demo.stop(); if (ms.value !== "libre") go(ms.value); else free(st.x); });
    var sl = k.slider("Différence d'électronégativité Δχ", 0, 3.3, 0.01, 0, "", function(v){ demo.stop(); free(v); });
    var demo = D.demo(k, function(){ st.step = 0; st.t0 = st.T; st.seen = {}; st.trace = 0; st.x = 0; st.p = 0; st.d = 74.1; st.key = st.pk = "h2"; go(SEQ[0]); });
    var ro = k.readouts(["μ mesuré", "e·d (100 % ionique)", "Charge partielle δ", "% ionique (mesuré)", "% ionique (Pauling)"]);
    var nt = k.note("", "");
    var E = 1.602e-19, SEQ = ["h2", "hcl", "hf", "nacl", "lif"], HOLD = [2.8, 2.8, 2.0, 5.2, 5.2];
    function ed(h){ return E * h[2] * 1e-12 / DEBYE; }
    function pct(h){ return h[1] / ed(h) * 100; }
    function paul(x){ return 100 * (1 - Math.exp(-x * x / 4)); }
    var st = {key:"h2", pk:"h2", x:0, p:0, d:74.1, x0:0, p0:0, d0:74.1, u:1, t:0, T:0, t0:0, step:0, seen:{}, trace:0, drag:false}, G = {}, tick = clock();
    var dots = []; for (var i0 = 0; i0 < 110; i0++) dots.push({l:Math.random(), v:0.6 + Math.random() * 0.9, w:Math.random(), n:null});
    function go(q){ st.pk = st.u < 1 ? st.pk : st.key; st.key = q; st.dur = demo.on && q === "nacl" ? 2 : 1; st.x0 = st.x; st.p0 = st.p; st.d0 = st.d; st.u = 0; st.f = 0; st.t = 0; ms.set(q); }
    function free(v){ v = Math.round(v * 100) / 100; st.key = st.pk = "libre"; st.d = 150; st.x = v; st.p = paul(v); st.u = 1; st.t = 9; st.trace = Math.max(st.trace, v); ms.set("libre"); sl.set(v); }
    c.pointer(function(type, p){
      var g = G.gr, inn = g && p.x > g.x0 - 12 && p.x < g.x1 + 12 && p.y > g.y1 - 14 && p.y < g.y0 + 18;
      if (type === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; }
      if (type === "up"){ st.drag = false; return; }
      if (type === "down" && inn){ st.drag = true; demo.stop(); var hit = null; Object.keys(HX).forEach(function(q){ var h = HX[q]; if (Math.hypot(g.X(h[3]) - p.x, g.Y(pct(h)) - p.y) < 13) hit = q; }); if (hit){ st.drag = false; go(hit); return; } }
      if (st.drag){ free(D.clamp((p.x - g.x0) / (g.x1 - g.x0) * 3.3, 0, 3.3)); render(); }
    });
    /* nuage de la paire liante : ψ = cA·φA + cB·φB (gaussiennes) → trois taches : sur A, sur B et entre les deux */
    function cloud(p, sep, smax){ var q = D.clamp(p / 100, 0, 1), cA = Math.sqrt((1 - q) / 2), cB = Math.sqrt((1 + q) / 2), s = Math.min(smax || 99, sep * 0.33), ov = Math.exp(-sep * sep / (4 * s * s)), w = [cA * cA, cB * cB, 2 * cA * cB * ov], n = w[0] + w[1] + w[2]; return {w:w.map(function(v){ return v / n; }), s:s}; }
    function gauss(){ var u = Math.random() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * Math.random()); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), ar = st.u >= 1, kd = ar || st.f >= 0.27 ? st.key : st.pk, fr = st.key === "libre", h = fr ? null : HX[st.key], i;
      var x = st.x, p = st.p, fd = kd === "libre", at = fd ? ["A", "B"] : [HX[kd][4], HX[kd][5]];
      c.clear(); D.paper(ctx, W, H);
      var pt = Math.round(p), type = fr ? (x < 0.4 ? "covalente apolaire" : x < 1.5 ? "covalente polaire" : x <= 2.1 ? "entre les deux" : "plutôt ionique") : p < 4 ? "covalente apolaire" : p < 35 ? "covalente polaire" : p < 51.5 ? "covalente très polaire" : "plutôt ionique", tc = /apolaire/.test(type) ? D.GREEN : /ionique/.test(type) ? D.RED : D.ORANGE;
      var ask = demo.on && st.step === 0 && st.T - st.t0 < 2.5, y0 = headCard(ctx, W, ask ? [["covalente ou ionique ?", D.BLUE]] : !ar ? [["Δχ = " + fx(x, 2), D.INK]] : [[(fr ? "Δχ = " + fx(x, 2) : h[0]) + " : ", D.INK], [type + ", " + pt + " %", tc]],
        ask ? ["cela dépend de l'écart d'électronégativité Δχ entre les deux atomes", "cela dépend de l'écart d'électronégativité Δχ"] : !ar ? ["l'écart d'électronégativité augmente"] : fr ? ["caractère ionique selon Pauling : 100·(1 − exp(−Δχ²/4)) = " + pt + " %", "Pauling : 100·(1 − exp(−Δχ²/4)) = " + pt + " %"] : st.key === "h2" ? ["deux atomes identiques : la paire est partagée à égalité, 0 % ionique", "deux atomes identiques : 0 % ionique"] : ["caractère ionique : μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + pt + " %", "ionique : μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + pt + " %"], null);
      /* ---- les deux atomes et le nuage de la liaison ---- */
      var gh = mob ? 206 : 214, sh = H - y0 - gh - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh);
      var sep = (mob ? 112 : 136) + (st.d - 74) / 193 * (mob ? 34 : 46), cx = cx0 + cw / 2, cy = y0 + 32 + (sh - 100) / 2, xA = cx - sep / 2, xB = cx + sep / 2, C = cloud(p, sep, (sh - 100) / 2 / 2.12), ctrs = [xA, xB, cx];
      var tr0 = !ar ? (st.pk === "libre" ? "A–B" : HX[st.pk][0]) + " → " + h[0] : fr ? ["atomes A et B quelconques", "A et B quelconques", "A–B"] : h[4] === "H" ? h[0] : [h[0] + " en phase gazeuse", h[0] + " (gaz)"], tl0 = "nuage de la paire liante"; D.T(ctx, tl0, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.T(ctx, pick(ctx, [].concat(tr0), 12, 700, cw - 40 - D.tw(ctx, tl0, 13, 800)), cx0 + cw - 14, y0 + 17, {s:12, w:700, a:"right", c:D.MUT});
      ctx.save(); D.rr(ctx, cx0 + 1, y0 + 28, cw - 2, sh - 29, 10); ctx.clip();
      var base = dk ? "#6aa8ff" : "#2f6fc4"; D.raw(ctx, function(){
        C.w.forEach(function(w, q){ if (w < 0.004) return; var R = C.s * 2.15; ctx.fillStyle = D.rad(ctx, ctrs[q], cy, 0, R, [0, 0.2, 0.4, 0.6, 0.8, 1].map(function(f){ return [f, D.rgba(base, (Math.min(0.62, w * 1.05) * Math.exp(-f * f * R * R / (2 * C.s * C.s)) * (f === 1 ? 0 : 1)).toFixed(3))]; })); ctx.beginPath(); ctx.arc(ctrs[q], cy, R, 0, 6.2832); ctx.fill(); });
        /* contour : vraie ligne de niveau de la densité (marching squares, interpolation sur les arêtes) ; elle peut se couper en deux */
        var lev = 0.13, gs = 5, x0g = xA - C.s * 2.6, y0g = cy - C.s * 2.4, nxg = Math.ceil((sep + C.s * 5.2) / gs), nyg = Math.ceil(C.s * 4.8 / gs), RO = [], ex = [], q0, u0;
        for (i = 0; i <= nxg; i++){ var xx = x0g + i * gs; ex.push(C.w.map(function(w, q){ return w * Math.exp(-(xx - ctrs[q]) * (xx - ctrs[q]) / (2 * C.s * C.s)); }).reduce(function(a, b){ return a + b; }, 0)); }
        for (q0 = 0; q0 <= nyg; q0++){ var yy = y0g + q0 * gs, ey = Math.exp(-(yy - cy) * (yy - cy) / (2 * C.s * C.s)); RO.push(ex.map(function(v){ return v * ey - lev; })); }
        /* nuage détaché : le petit reste de contour autour de A n'est pas tracé s'il est plus petit que l'atome */
        var rA = Math.sqrt(Math.max(0, -2 * C.s * C.s * Math.log(lev / Math.max(1e-6, C.w[0])))), cut = rA < 32 && ctrs.length && (function(){ for (var z = 0; z <= 20; z++){ var xx = xA + sep * z / 20, v = C.w.reduce(function(a, w, q){ return a + w * Math.exp(-(xx - ctrs[q]) * (xx - ctrs[q]) / (2 * C.s * C.s)); }, 0); if (v < lev) return true; } return false; })();
        ctx.strokeStyle = D.rgba(base, 0.75); ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.beginPath();
        for (q0 = 0; q0 < nyg; q0++) for (i = 0; i < nxg; i++){ var v0 = RO[q0][i], v1 = RO[q0][i + 1], v2 = RO[q0 + 1][i + 1], v3 = RO[q0 + 1][i], E4 = []; if ((v0 > 0) === (v1 > 0) && (v1 > 0) === (v2 > 0) && (v2 > 0) === (v3 > 0)) continue;
          var X0 = x0g + i * gs, Y0 = y0g + q0 * gs; if ((v0 > 0) !== (v1 > 0)) E4.push([X0 + gs * v0 / (v0 - v1), Y0]); if ((v1 > 0) !== (v2 > 0)) E4.push([X0 + gs, Y0 + gs * v1 / (v1 - v2)]); if ((v2 > 0) !== (v3 > 0)) E4.push([X0 + gs * v3 / (v3 - v2), Y0 + gs]); if ((v3 > 0) !== (v0 > 0)) E4.push([X0, Y0 + gs * v0 / (v0 - v3)]);
          for (u0 = 0; u0 + 1 < E4.length; u0 += 2){ if (cut && E4[u0][0] < xA + sep * 0.3) continue; ctx.moveTo(E4[u0][0], E4[u0][1]); ctx.lineTo(E4[u0 + 1][0], E4[u0 + 1][1]); } }
        ctx.stroke();
        /* scintillement : positions possibles des deux électrons de la liaison */
        dots.forEach(function(q){ if (!q.n) return; var X = ctrs[q.n[0]] + q.n[1] * C.s, Y = cy + q.n[2] * C.s, al = Math.sin(Math.PI * q.l); ctx.globalAlpha = 0.75 * al; ctx.fillStyle = dk ? "#cfe2ff" : "#123f7d"; ctx.beginPath(); ctx.arc(X, Y, 1.7, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = 1;
      });
      ctx.restore();
      /* noyaux (avec leurs électrons internes) */
      var big = {H:15, F:19, Cl:23, Br:25, I:27, Li:18, Na:22, K:25, A:21, B:21};
      [[xA, at[0], 0], [xB, at[1], 1]].forEach(function(q){ var r = big[q[1]] || 21; if (fd) D.raw(ctx, function(){ D.ball(ctx, q[0], cy, r, q[2] ? "#5b6e86" : "#9aa6b5"); D.T(ctx, q[1], q[0], cy + 0.5, {s:17, w:800, c:"#ffffff"}); }); else atom3(ctx, q[0], cy, r, q[1], q[1], 16); });
      /* charges partielles : leur taille suit δ */
      if (p > 1){ var fs = 15 + 9 * p / 100, dl = ar ? "0," + ("0" + pt).slice(-2) : ""; if (pt >= 100) dl = "1,00";
        D.T(ctx, "δ+", xA - (big[at[0]] || 21) - 20, cy - 24, {s:fs, w:800, c:D.BLUE, halo:dk ? null : "rgba(255,255,255,.95)"}); D.T(ctx, "δ−", xB + (big[at[1]] || 21) + 20, cy - 24, {s:fs, w:800, c:D.RED, halo:dk ? null : "rgba(255,255,255,.95)"});
      }
      /* moments comparés : e·d (de noyau à noyau) et μ, à la même échelle */
      var yq = y0 + sh - 54, yr = y0 + sh - 24, len = sep * p / 100, ga = "#8a97a8";
      [xA, xB].forEach(function(q){ D.line(ctx, [[q, cy + 30], [q, yq - 6]], "rgba(95,107,122,.4)", 1.2, [3, 4]); });
      D.arrow(ctx, xA, yq, xB, yq, ga, 5, 14); D.line(ctx, [[xA + 9, yq - 8], [xA + 9, yq + 8]], ga, 3.4);
      if (len > 2){ D.arrow(ctx, xA, yr, xA + len, yr, D.RED, 5, Math.min(14, len * 0.7)); if (len > 24) D.line(ctx, [[xA + 9, yr - 8], [xA + 9, yr + 8]], D.RED, 3.4); } else { ctx.fillStyle = D.RED; ctx.beginPath(); ctx.arc(xA, yr, 4, 0, 6.2832); ctx.fill(); }
      var lm = ar && !fr ? (h[1] ? "μ = " + fx(h[1], 2) + " D" : "μ = 0") : "μ", le = ar && !fr ? "e·d = " + fx(ed(h), 2) + " D" : "e·d", rx = xB + 12, room = cx0 + cw - 12 - rx, ls = mob ? 13 : 14, crt = D.tw(ctx, le, 12, 800) > room; if (crt) le = fx(ed(h), 2) + " D";   /* trop étroit : « e·d » passe à gauche de la flèche */
      D.T(ctx, le, rx, yq, {s:D.tw(ctx, le, ls, 800) > room ? 12 : ls, w:800, a:"left", c:D.MUT}); D.T(ctx, lm, Math.max(xA + len + 12, mob ? 0 : 0), yr, {s:ls, w:800, a:"left", c:D.RED, halo:dk ? null : "#ffffff"});
      var lft = xA - 12 - cx0 - 14; if (crt) D.T(ctx, "e·d", xA - 12, yq, {s:ls, w:800, a:"right", c:D.MUT}); else if (lft > 60){ D.T(ctx, pick(ctx, ["100 % ionique", "si 100 %"], 12, 700, lft), xA - 12, yq, {s:12, w:700, a:"right", c:D.MUT}); D.T(ctx, pick(ctx, [fr ? "Pauling" : "mesuré", ""], 12, 700, lft), xA - 12, yr, {s:12, w:700, a:"right", c:D.RED}); }
      /* ---- courbe : pourcentage ionique en fonction de Δχ ---- */
      var gy = y0 + sh + 10; D.card(ctx, cx0, gy, cw, gh);
      var gx0 = cx0 + 42, gx1 = cx0 + cw - 18, gt = gy + 32, gb = gy + gh - 38, X = function(v){ return gx0 + v / 3.3 * (gx1 - gx0); }, Y = function(v){ return gb - v / 100 * (gb - gt); }; G.gr = {X:X, Y:Y, x0:gx0, x1:gx1, y0:gb, y1:gt};
      [[0, 0.4, "#e6f3ee"], [0.4, 1.5, "#fdf3e4"], [2.1, 3.3, "#fbeceb"]].forEach(function(z){ ctx.fillStyle = z[2]; ctx.fillRect(X(z[0]), gt, X(z[1]) - X(z[0]), gb - gt); });
      /* pas de frontière nette : passage en fondu entre 1,5 et 2,1 (HF s'y trouve) */
      ctx.fillStyle = D.lin(ctx, X(1.5), 0, X(2.1), 0, [[0, "#fdf3e4"], [1, "#fbeceb"]]); ctx.fillRect(X(1.5) - 0.5, gt, X(2.1) - X(1.5) + 1, gb - gt);
      for (i = 0; i <= 100; i += 25){ D.line(ctx, [[gx0, Y(i)], [gx1, Y(i)]], i ? "rgba(19,35,58,.08)" : "rgba(19,35,58,.45)", i ? 1 : 1.4); D.T(ctx, String(i), gx0 - 7, Y(i), {s:11, w:700, a:"right", c:D.MUT}); }
      for (i = 0; i <= 3; i++) D.T(ctx, String(i), X(i), gb + 13, {s:11, w:700, c:D.MUT});
      D.T(ctx, "% ionique", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "Δχ", gx1, gb + 27, {s:13, w:800, a:"right"}); D.T(ctx, "↔ glisse sur le graphe", gx0, gb + 27, {s:11, w:700, a:"left", c:D.MUT});
      var lgs = mob ? 11 : 12, lgx = cx0 + cw - 14 - D.tw(ctx, "points : mesurés", lgs, 700); D.T(ctx, "points : mesurés", lgx, gy + 16, {s:lgs, w:700, a:"left", c:D.INK}); D.ball(ctx, lgx - 9, gy + 16, 4.6, "#5f6b7a"); lgx -= (mob ? 24 : 32) + D.tw(ctx, "courbe : Pauling", lgs, 700); D.T(ctx, "courbe : Pauling", lgx, gy + 16, {s:lgs, w:700, a:"left", c:D.BLUE}); D.line(ctx, [[lgx - 20, gy + 16], [lgx - 5, gy + 16]], D.BLUE, 3);
      D.T(ctx, "polaire", X(1.05), gt + 11, {s:12, w:800, c:"#b06a10"}); D.T(ctx, "plutôt ionique", X(2.68), gb - 12, {s:12, w:800, c:D.RED});
      function curve(a, b2, col, w, dash){ var P = [], v; for (v = a; v < b2; v += 0.04) P.push([X(v), Y(paul(v))]); P.push([X(b2), Y(paul(b2))]); D.line(ctx, P, col, w, dash); }
      curve(0, 3.3, "rgba(95,107,122,.55)", 1.6, [4, 5]); if (st.trace > 0.02) curve(0, Math.min(3.3, st.trace), D.BLUE, 3);
            /* repère du réglage actuel, puis points mesurés et étiquettes au-dessus */
      D.line(ctx, [[X(x), gb], [X(x), Y(Math.max(p, paul(x)))]], "rgba(19,35,58,.35)", 1.4, [3, 3]);
      ctx.save(); cardFill(ctx); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(X(x), Y(paul(x)), 5.5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
      Object.keys(HX).forEach(function(q){ var hh = HX[q], on = q === st.key && ar, vis = st.seen[q] || !demo.on; if (!vis && !on) return; var px = X(hh[3]), py = Y(pct(hh)); if (on) D.glow(ctx, px, py, 17, "#c8372d", 0.4); D.ball(ctx, px, py, on ? 7 : 4.6, on ? "#c8372d" : "#5f6b7a"); });
      Object.keys(HX).forEach(function(q){ var hh = HX[q], on = q === st.key && ar, vis = st.seen[q] || !demo.on; if (!vis && !on) return; var o = hh[6]; D.T(ctx, hh[0], X(hh[3]) + o[0], Y(pct(hh)) + o[1], {s:on ? 14 : 12, w:800, a:o[2], c:on ? D.RED : D.INK, halo:dk ? null : "rgba(255,255,255,.95)"}); });
      /* ---- lectures ---- */
      ro.set(0, fr ? "—" : h[1] ? fx(h[1], 2) + " D" : "0 D"); ro.set(1, fr ? "—" : fx(ed(h), 2) + " D"); ro.set(2, fr ? fx(p / 100, 2) : fx(pct(h) / 100, 2)); ro.set(3, fr ? "—" : Math.round(pct(h)) + " %"); ro.set(4, Math.round(paul(fr ? x : h[3])) + " %");
      nt.set(fr ? "Avec Δχ = " + fx(x, 2) + ", la formule de Pauling donne " + pt + " % de caractère ionique : une tendance, pas une mesure. Clique sur un point pour voir une vraie molécule." : st.key === "h2" ? "Δχ = 0 : la paire liante est partagée à égalité, la liaison est covalente apolaire et μ = 0." :
        h[0] + " : δ = μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + fx(pct(h) / 100, 2) + ", soit " + Math.round(pct(h)) + " % ionique. La formule de Pauling donne " + Math.round(paul(h[3])) + " %" + (Math.abs(paul(h[3]) - pct(h)) > 9.5 ? " : l'écart rappelle que ce n'est qu'une tendance." : "."), "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(), r, q; st.T += dt; st.t += dt;
      if (st.u < 1){ st.u = Math.min(1, st.u + dt / (0.9 * (st.dur || 1))); var h = HX[st.key], e = D.ease(st.u); st.f = e; /* les atomes changent au premier quart du passage (Δχ ≈ 1,9 de HF à NaCl), avant que le nuage ne se détache */ st.x = D.lerp(st.x0, h[3], e); st.p = D.lerp(st.p0, pct(h), e); st.d = D.lerp(st.d0, h[2], e); sl.set(st.x); if (st.u >= 1){ st.x = h[3]; st.p = pct(h); st.d = h[2]; } }
      if (st.u >= 1 && st.key !== "libre") st.seen[st.key] = 1; st.trace = Math.max(st.trace, st.x);
      var C = cloud(st.p, 200); dots.forEach(function(o){ o.l += dt * o.v; if (o.l >= 1 || !o.n){ o.l = o.n ? 0 : o.l % 1; r = Math.random(); q = r < C.w[0] ? 0 : r < C.w[0] + C.w[1] ? 1 : 2; do { o.n = [q, gauss(), gauss()]; } while (Math.hypot(o.n[1], o.n[2]) > 2.3); } });
      if (demo.on && st.u >= 1 && st.t > 0.9 + HOLD[st.step]){ st.step = (st.step + 1) % SEQ.length; if (!st.step){ st.t0 = st.T; st.seen = {}; st.trace = 0; st.x = 0; st.p = 0; st.d = 74.1; st.key = st.pk = "h2"; } go(SEQ[st.step]); }
      render();
    });
    lp.play();
  }
});

/* ---------- 4. Dipôle dans un champ électrique ---------- */
var DIP = [["h2o","H₂O",1.85],["hcl","HCl",1.11],["nh3","NH₃",1.47],["chcl3","CHCl₃",1.04],["co2","CO₂ (apolaire)",0],["ch4","CH₄ (apolaire)",0]];
SFA.sim({
  id:"uc-c03-dipole-champ", ch:"c03", tag:"Polarité",
  titre:"Molécules polaires dans un champ électrique : orientation et agitation",
  resume:"Fais varier le champ et la température : l'orientation moyenne ⟨cos θ⟩ = coth x − 1/x, avec x = μE/(kT).",
  but:"Choisis une molécule, règle le champ (échelle logarithmique) et la température : les molécules (δ− en rouge, δ+ en bleu) s'alignent plus ou moins sur le champ. Tu peux aussi faire glisser le point rouge sur la courbe de droite pour imposer x.",
  aRetenir:"L'orientation résulte d'une compétition entre l'énergie d'orientation μE et l'agitation thermique kT : x = μE/(kT). Si x ≪ 1, l'alignement est faible (⟨cos θ⟩ ≈ x/3) ; si x ≫ 1, il est quasi total. Une molécule apolaire (μ = 0) ne s'oriente pas : c'est pourquoi les micro-ondes chauffent l'eau mais pas le CO₂ ou les graisses apolaires.",
  piege:"Modèle simplifié : molécules indépendantes (gaz dilué), sans polarisabilité ni interactions entre molécules. Dans l'eau liquide, la liaison hydrogène limite fortement l'orientation et la constante diélectrique (≈ 78) vient aussi de la corrélation entre molécules. Les champs usuels de laboratoire (≈ 10⁵ V/m) donnent x ≈ 10⁻⁴ : orientation infime.",
  build:function(k, S){
    var c = k.canvas(470);
    var ms = k.select("Molécule", DIP.map(function(d){ return [d[0], d[1] + (d[2] ? " (μ = " + S.fmt(d[2], 2) + " D)" : "")]; }), "h2o");
    var ef = k.slider("Champ E (10<sup>p</sup> V/m) : p", 3, 10, 0.1, 8, "");
    var tt = k.slider("Température T", 100, 500, 5, 298, "K");
    var ro = k.readouts(["E", "x = μE/(kT)", "⟨cos θ⟩", "Énergie d'orientation / kT"]);
    var nt = k.note("", "ok");
    var N = 48, mol = [], i0;
    for (i0 = 0; i0 < N; i0++) mol.push({u:((i0 * 61 + 17) % N + 0.5) / N, ph:((i0 * 37 + 5) % N) / N * 2 * Math.PI, cs:0, tg:0, tm:Math.random() * 0.6, x:(i0 % 8), y:Math.floor(i0 / 8), jx:0, jy:0});
    var cur = {x:0, mu:0}, geo = {}, drag = false;
    function samp(u, x, mu){ var cs; if (x < 1e-6 || !mu) cs = 2 * u - 1; else cs = Math.log(Math.exp(-x) + u * (Math.exp(x) - Math.exp(-x))) / x; if (!isFinite(cs)) cs = x > 0 ? 1 : 2 * u - 1; return Math.max(-1, Math.min(1, cs)); }
    /* glisser le point de la courbe de Langevin : x = μE/(kT) → p = log10(E) */
    c.pointer(function(type, p){
      var g = geo; if (!g.ax) return;
      if (type === "down" && p.x > g.px && p.y > g.py - 6 && p.y < g.py + g.ph + 6) drag = true;
      if (type === "up") drag = false;
      if (drag && (type === "drag" || type === "down") && cur.mu){
        var lx = -4 + (p.x - g.px - 26) / (g.pw - 38) * 6, x = Math.pow(10, Math.max(-4, Math.min(2, lx))), E = x * KB * tt.value / cur.mu;
        ef.set(Math.max(3, Math.min(10, Math.log(E) / Math.LN10))); k.redraw();
      }
    });
    var lp = k.loop(function(dt){
      mol.forEach(function(m){
        m.tm -= dt; if (m.tm <= 0){ m.u = Math.random(); m.tg = samp(m.u, cur.x, cur.mu); m.tm = 0.35 + Math.random() * 0.7; m.dph = (Math.random() - 0.5) * 2.5; }
        m.cs += (m.tg - m.cs) * Math.min(1, dt * 7); m.ph += (m.dph || 0) * dt;
      });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var P = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, d = DIP.filter(function(q){ return q[0] === ms.value; })[0], ph = W < 560;
      var E = Math.pow(10, ef.value), mu = d[2] * DEBYE, T = tt.value, x = mu * E / (KB * T);
      var avg = x < 1e-3 ? x / 3 : (1 / Math.tanh(x) - 1 / x);
      if (Math.abs(x - cur.x) > 1e-9 || mu !== cur.mu){ cur.x = x; cur.mu = mu; mol.forEach(function(m){ m.tm = 0; }); }
      UC.bg(c, "#f7f9fc", "#ffffff");
      /* boîte entre les deux plaques */
      var bx = 12, by = 12, bw = ph ? W - 24 : Math.round(W * 0.58), bh = ph ? Math.round(H * 0.56) : H - 24;
      var pl = 22;
      ctx.save(); ctx.fillStyle = "#fbfcfe"; ctx.strokeStyle = P.light; S.draw.rrect(c, bx, by, bw, bh, 12); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = "#c0321d"; S.draw.rrect(c, bx + 6, by + 6, bw - 12, 14, 7); ctx.fill(); ctx.fillStyle = "#1f6fbf"; S.draw.rrect(c, bx + 6, by + bh - 20, bw - 12, 14, 7); ctx.fill(); ctx.restore();
      for (var q = 0; q < 9; q++){ var qx = bx + 22 + q * (bw - 44) / 8; S.draw.text(c, "−", qx, by + 13, {size:13, color:"#fff", weight:800}); S.draw.text(c, "+", qx, by + bh - 13, {size:13, color:"#fff", weight:800}); }
      /* lignes de champ */
      ctx.save(); ctx.globalAlpha = 0.55;
      for (var f = 0; f < 5; f++){ var fx = bx + (f + 0.5) * bw / 5; S.draw.arrow(c, fx, by + bh - 28, fx, by + 34, "#8a95a3", 1.2); }
      ctx.restore();
      S.draw.label(c, "E", bx + 14, by + bh / 2, {color:P.grey, size:13, math:true});
      /* molécules */
      var cols = ph ? 8 : 8, rows = 6, cw = (bw - 24) / cols, chh = (bh - 70) / rows, L = Math.min(cw, chh) * 0.42;
      mol.forEach(function(m){
        var sn = Math.sqrt(Math.max(0, 1 - m.cs * m.cs)), vx = sn * Math.cos(m.ph), vy = m.cs;
        var cx = bx + 12 + m.x * cw + cw / 2, cy = by + 38 + m.y * chh + chh / 2;
        var tx = cx - vx * L, ty = cy + vy * L, hx = cx + vx * L, hy = cy - vy * L;
        UC.stick(ctx, tx, ty, hx, hy, 4, "#aab4c1");
        if (d[2]){ UC.ball(ctx, tx, ty, 5.2, "#e0452f"); UC.ball(ctx, hx, hy, 4, "#3b86d6"); }
        else { UC.ball(ctx, tx, ty, 4.6, "#8a95a3"); UC.ball(ctx, hx, hy, 4.6, "#8a95a3"); }
      });
      /* courbe de Langevin ⟨cos θ⟩(x), axe log */
      var px = ph ? 12 : bw + 24, py = ph ? bh + 28 : 12, pw = ph ? W - 24 : W - bw - 36, phh = ph ? H - bh - 40 : Math.round(H * 0.5);
      geo = {ax:1, px:px - 6, py:py, pw:pw + 6, ph:phh};
      S.draw.panel(c, px - 6, py, pw + 6, phh, {title:"Orientation moyenne", shadow:false});
      var ax0 = px + 26, ax1 = px + pw - 10, ay0 = py + phh - 26, ay1 = py + 32;
      function X(lx){ return ax0 + (lx + 4) / 6 * (ax1 - ax0); } function Y(v){ return ay0 + (ay1 - ay0) * v; }
      ctx.save(); ctx.strokeStyle = P.light; ctx.lineWidth = 1;
      [0, 0.5, 1].forEach(function(v){ ctx.beginPath(); ctx.moveTo(ax0, Y(v)); ctx.lineTo(ax1, Y(v)); ctx.stroke(); S.draw.text(c, S.fmt(v, 1), ax0 - 6, Y(v), {size:10, color:P.grey, align:"right"}); });
      for (var lx = -4; lx <= 2; lx += 2){ ctx.beginPath(); ctx.moveTo(X(lx), ay0); ctx.lineTo(X(lx), ay1); ctx.stroke(); S.draw.text(c, "10" + (lx < 0 ? "⁻" : "") + ["⁰", "¹", "²", "³", "⁴"][Math.abs(lx)], X(lx), ay0 + 12, {size:10, color:P.grey}); }
      ctx.restore();
      S.draw.text(c, "x = μE/(kT)", ax1, ay0 + 24 > py + phh - 4 ? py + phh - 6 : ay0 + 22, {size:10.5, color:P.grey, align:"right"});
      ctx.save(); ctx.strokeStyle = P.acc; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var s = 0; s <= 120; s++){ var l2 = -4 + 6 * s / 120, xx = Math.pow(10, l2), v = xx < 1e-3 ? xx / 3 : 1 / Math.tanh(xx) - 1 / xx; s ? ctx.lineTo(X(l2), Y(v)) : ctx.moveTo(X(l2), Y(v)); }
      ctx.stroke(); ctx.restore();
      if (d[2]){
        var lxc = Math.max(-4, Math.min(2, Math.log(Math.max(x, 1e-9)) / Math.LN10));
        S.draw.line(c, X(lxc), ay0, X(lxc), Y(avg), P.red, 1.4, [3, 3]);
        S.draw.dot(c, X(lxc), Y(avg), 7, P.red);
        S.draw.text(c, "⟨cos θ⟩ = " + S.fmt(avg, 2), ax0 + 8, Y(0.8), {size:11.5, color:P.red, align:"left"});
      } else S.draw.text(c, "μ = 0 : aucune orientation", (ax0 + ax1) / 2, (ay0 + ay1) / 2, {size:11.5, color:P.grey});
      /* légende */
      if (!ph){
        var lyy = py + phh + 24; S.draw.panel(c, px - 6, lyy, pw + 6, 74, {shadow:false});
        UC.ball(ctx, px + 8, lyy + 16, 5, "#e0452f"); S.draw.text(c, "pôle δ− (négatif)", px + 20, lyy + 16, {size:11, align:"left", weight:600});
        UC.ball(ctx, px + 8, lyy + 36, 5, "#3b86d6"); S.draw.text(c, "pôle δ+ (positif)", px + 20, lyy + 36, {size:11, align:"left", weight:600});
        S.draw.text(c, "Le dipôle s'aligne δ− → δ+ sur E", px + 2, lyy + 57, {size:10.5, align:"left", color:P.grey, weight:600});
      }
      ro.set(0, S.sci(E, 2) + " V/m"); ro.set(1, d[2] ? S.sci(x, 2) : "0"); ro.set(2, d[2] ? S.fmt(avg, 3) : "0"); ro.set(3, d[2] ? S.sci(x * avg, 2) : "0");
      nt.set(d[2] === 0 ? "μ = 0 : aucune orientation, quel que soit le champ (modèle sans polarisation induite)." : (x < 0.1 ? "x ≪ 1 : l'agitation thermique domine, orientation moyenne très faible (⟨cos θ⟩ ≈ x/3 = " + S.fmt(x / 3, 3) + ")." : x > 5 ? "x ≫ 1 : champ très intense ou température basse, molécules presque toutes alignées." : "Régime intermédiaire : alignement partiel."), "ok");
    });
  }
});

/* ---------- 5. Charges formelles : on partage les électrons, on compte (refonte lot CB, 26/12/2026 : schéma 2D animé) ---------- */
SFA.sim({
  id:"uc-c03-charge-formelle", ch:"c03", tag:"Lewis",
  titre:"Charges formelles : octet respecté ou liaisons doubles ?",
  resume:"On partage chaque liaison en deux, on compte les électrons de chaque atome, et la charge formelle apparaît. SO₄²⁻, PO₄³⁻, ClO₄⁻, CO₂, NCO⁻, N₂O : compare toutes les structures de Lewis possibles et repère la meilleure.",
  but:"Regarde le compte se faire : chaque liaison donne un électron à chacun de ses deux atomes, les doublets non liants restent à leur atome. Charge formelle = électrons de valence − électrons non liants − nombre de liaisons. Clique sur un atome pour refaire son compte, sur une liaison pour la changer, ou sur une petite structure en bas pour comparer.",
  aRetenir:"Charge formelle FC = électrons de valence − électrons non liants − nombre de liaisons (la moitié des électrons liants). La somme des FC vaut la charge de l'espèce. On retient la structure où les charges formelles sont les plus petites, puis, à égalité, celle où les charges − sont sur l'atome le plus électronégatif : SO₄²⁻ avec 2 liaisons doubles, PO₄³⁻ avec 1, ClO₄⁻ avec 3 ; O=C=O pour CO₂ ; N≡C–O⁻ pour l'ion cyanate ; N≡N–O pour N₂O.",
  piege:"La charge formelle n'est pas la charge réelle : c'est un compte qui partage chaque liaison moitié-moitié. Pour SO₄²⁻, la structure sans liaison double respecte l'octet ; les structures « à octet étendu » qui annulent la charge du soufre sont une convention d'enseignement discutée (les orbitales d ne participent guère). Les quatre liaisons S–O mesurées ont la même longueur : l'ion est décrit par plusieurs structures limites équivalentes. Le dessin est à plat : SO₄²⁻ est en réalité tétraédrique.",
  build:function(k, S){
    var c = k.canvas(600, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 590 : 600; });
    var VAL = {S:6, P:5, Cl:7, O:6, N:5, C:4}, CHI = {O:3.44, Cl:3.16, N:3.04, S:2.58, C:2.55, P:2.19};
    var SP = {
      so4:{n:"Sulfate SO₄²⁻", f:"SO₄²⁻", q:-2, X:"S", oxo:1}, po4:{n:"Phosphate PO₄³⁻", f:"PO₄³⁻", q:-3, X:"P", oxo:1}, clo4:{n:"Perchlorate ClO₄⁻", f:"ClO₄⁻", q:-1, X:"Cl", oxo:1},
      co2:{n:"Dioxyde de carbone CO₂", f:"CO₂", q:0, at:["O", "C", "O"], S:[[2, 2], [3, 1]], fn:["O=C=O", "O≡C–O"]},
      nco:{n:"Cyanate NCO⁻", f:"NCO⁻", q:-1, at:["N", "C", "O"], S:[[2, 2], [3, 1], [1, 3]], fn:["N=C=O", "N≡C–O", "N–C≡O"]},
      n2o:{n:"Protoxyde d'azote N₂O", f:"N₂O", q:0, at:["N", "N", "O"], S:[[2, 2], [3, 1], [1, 3]], fn:["N=N=O", "N≡N–O", "N–N≡O"]}
    };
    /* atomes, doublets et liaisons d'une structure ; O doublés dans l'ordre : haut, bas, droite, gauche */
    function make(key, i, mask){
      var s = SP[key], at = [], lp = [], bo = [], j;
      if (s.oxo){
        var th = [90, 270, 0, 180]; at.push({s:s.X, x:0, y:0, th:null});
        for (j = 0; j < 4; j++){ var d = mask ? mask[j] : j < i; at.push({s:"O", x:Math.cos(th[j] * Math.PI / 180), y:Math.sin(th[j] * Math.PI / 180), th:th[j], o:d ? 2 : 1}); bo.push([0, j + 1, d ? 2 : 1]); }
      } else {
        var o = s.S[i]; at = [{s:s.at[0], x:-1, y:0, th:180, o:o[0]}, {s:s.at[1], x:0, y:0, th:null}, {s:s.at[2], x:1, y:0, th:0, o:o[1]}]; bo = [[1, 0, o[0]], [1, 2, o[1]]];
      }
      at.forEach(function(a, q){ if (a.th === null) return; (a.o === 1 ? [0, 90, -90] : a.o === 2 ? [60, -60] : [0]).forEach(function(d){ lp.push({a:q, ang:a.th + d}); }); });
      at.forEach(function(a, q){ a.lp = 2 * lp.filter(function(l){ return l.a === q; }).length; a.nb = 0; bo.forEach(function(b){ if (b[0] === q || b[1] === q) a.nb += b[2]; }); a.fc = VAL[a.s] - a.lp - a.nb; });
      var P = []; lp.forEach(function(l){ P.push({t:0, a:l.a, ang:l.ang}); }); bo.forEach(function(b){ for (var m = 0; m < b[2]; m++) P.push({t:1, a:b[0], b:b[1], m:m, n:b[2]}); });
      /* groupes d'atomes équivalents, le central d'abord */
      var G = []; at.forEach(function(a, q){ var id = a.s + "/" + a.lp + "/" + a.nb + "/" + (s.oxo || a.th === null ? "" : q), g = G.filter(function(x){ return x.id === id; })[0]; if (!g){ g = {id:id, s:a.s, lp:a.lp, nb:a.nb, fc:a.fc, L:[], o:a.o}; G.push(g); } g.L.push(q); });
      if (s.oxo) G.sort(function(a, b){ return (a.L[0] === 0 ? 0 : a.o) - (b.L[0] === 0 ? 0 : b.o); });
      var sum = 0, abs = 0, neg = 0; at.forEach(function(a){ sum += a.fc; abs += Math.abs(a.fc); if (a.fc < 0) neg += -a.fc * CHI[a.s]; });
      return {at:at, bo:bo, P:P, G:G, sum:sum, abs:abs, neg:neg, c:at.filter(function(a){ return a.th === null; })[0]};
    }
    function count(key){ return SP[key].oxo ? 5 : SP[key].S.length; }
    /* meilleure structure : somme des |FC| minimale, puis charge − sur l'atome le plus électronégatif */
    var BEST = {}, ABS = {}; Object.keys(SP).forEach(function(key){ var L = [], i; for (i = 0; i < count(key); i++) L.push(make(key, i)); ABS[key] = L; var m = Math.min.apply(null, L.map(function(x){ return x.abs; })), b = -1; L.forEach(function(x, q){ if (x.abs === m && (b < 0 || x.neg > L[b].neg + 1e-9)) b = q; }); BEST[key] = {i:b, abs:m}; });
    var sp = k.select("Espèce", Object.keys(SP).map(function(q){ return [q, SP[q].n]; }), "so4", function(v){ demo.stop(); st.seen = {}; setRange(v); go(v, SP[v].oxo ? 0 : 0, true); });
    var kd = k.slider("Nombre de liaisons doubles", 0, 4, 1, 0, "", function(v){ demo.stop(); go(sp.value, SP[sp.value].oxo ? v : v - 1); });
    var kl = kd.el.parentNode.querySelector("label span");
    var demo = D.demo(k, function(){ st.seen = {}; st.step = 0; setRange("so4"); sp.set("so4"); go("so4", 0, true); st.ask = 1; st.dur = SEQ[0][4]; });
    k.button("Recompter", function(){ demo.stop(); st.t = 0; st.tr = 1; st.sel = -1; });
    var ro = k.readouts(["Charges formelles", "Somme des charges formelles", "Électrons autour de l'atome central", "Structure"]);
    var nt = k.note("", "");
    /* démo : [espèce, structure, rythme, tenue finale, durée du compte de chaque groupe d'atomes (0 = pas de recompte, la pastille s'affiche)] */
    var SEQ = [["so4", 0, 0.9, 1.1, [3.0, 2.5]], ["so4", 1, 0.6, 1.1, [0, 0, 0]], ["so4", 2, 0.6, 5.2, [1.6, 0, 0]], ["nco", 0, 0.9, 1.5, [1.8, 1.4, 1.8]], ["nco", 1, 0.9, 5.2, [1.7, 1.2, 1.7]], ["nco", 2, 0.75, 5.0, [1.7, 1.2, 1.7]]], KR = 0.5;
    var st = {key:"so4", i:0, cur:make("so4", 0), prev:null, tr:1, t:0, T:0, step:0, ask:1, dur:[3.0, 2.5], sel:-1, seen:{}, mask:null}, G = {at:[], bo:[], th:[], z:1}, tick = clock();
    function setRange(key){ var s = SP[key]; kd.el.min = s.oxo ? 0 : 1; kd.el.max = s.oxo ? 4 : s.S.length; kl.innerHTML = s.oxo ? "Nombre de liaisons doubles" : "Structure n°"; }
    function go(key, i, fresh, mask){ var n = make(key, i, mask); st.prev = fresh || st.key !== key ? null : st.cur; st.cur = n; st.key = key; st.i = i; st.tr = st.prev ? 0 : 1; st.t = 0; st.sel = -1; st.mask = mask || null; st.pace = 1; st.ask = 0; st.dur = null; kd.set(SP[key].oxo ? i : i + 1); }
    /* calendrier d'un compte : partage, puis chaque groupe d'atomes, puis la somme, puis le verdict */
    /* st.ask : début de démo, la question reste 2,5 s pendant que les liaisons se partagent */
    function cal(){ var p = st.pace || 1, d = st.dur, g = st.cur.G.length, no = d && !d.some(function(v){ return v; }), sh = st.ask ? 1.7 : no ? 0 : 0.5 * p, L = [], t = st.ask ? 2.5 : 0.15 + sh, i; for (i = 0; i < g; i++){ var q = d ? d[i] || 0 : i ? 1.6 : 1.8; L.push([t, t + q]); t += q; } return {sh:sh, G:L, sum:t, end:t + (d && !no && !st.ask ? 1.0 : 1.2)}; }
    c.pointer(function(type, p){
      var ha = -1, hb = -1, ht = -1;
      G.th.forEach(function(q, i){ if (p.x >= q.x && p.x <= q.x + q.w && p.y >= q.y && p.y <= q.y + q.h) ht = i; });
      G.at.forEach(function(q, i){ if (Math.hypot(p.x - q[0], p.y - q[1]) < 26) ha = i; });
      if (ha < 0) G.bo.forEach(function(q, i){ var vx = q[2] - q[0], vy = q[3] - q[1], L2 = vx * vx + vy * vy, u = D.clamp(((p.x - q[0]) * vx + (p.y - q[1]) * vy) / L2, 0, 1); if (Math.hypot(p.x - q[0] - vx * u, p.y - q[1] - vy * u) < 14) hb = i; });
      if (type === "move"){ c.cv.style.cursor = ha >= 0 || hb >= 0 || ht >= 0 ? "pointer" : "default"; return; }
      if (type !== "down") return;
      if (ht >= 0){ demo.stop(); if (ht !== st.i || st.mask) go(st.key, ht); else { st.t = 0; st.sel = -1; } }
      else if (ha >= 0){ demo.stop(); st.tr = 1; st.t = Math.max(st.t, cal().end); st.sel = st.cur.G.findIndex(function(g){ return g.L.indexOf(ha) >= 0; }); st.selT = 0; }
      else if (hb >= 0){ demo.stop(); if (SP[st.key].oxo){ var m = st.cur.bo.map(function(b){ return b[2] === 2; }); m[hb] = !m[hb]; go(st.key, m.filter(function(x){ return x; }).length, false, m); } else go(st.key, (st.i + 1) % count(st.key)); }
      render();
    });
    /* place d'un doublet à l'écran : deux électrons, et l'opacité du trait de liaison */
    function place(P, at, share){
      var A = at[P.a], z = G.z, r0 = 19 * z, u, v;
      if (!P.t){ u = [Math.cos(P.ang * Math.PI / 180), -Math.sin(P.ang * Math.PI / 180)]; v = [-u[1], u[0]]; var x = A.px + u[0] * (r0 + 11 * z), y = A.py + u[1] * (r0 + 11 * z), d6 = 6 * z; return {e:[[x + v[0] * d6, y + v[1] * d6], [x - v[0] * d6, y - v[1] * d6]], l:0}; }
      var B = at[P.b], L = Math.hypot(B.px - A.px, B.py - A.py) || 1; u = [(B.px - A.px) / L, (B.py - A.py) / L]; v = [-u[1], u[0]];
      var o = (P.m - (P.n - 1) / 2) * 11 * z, s = D.ease(share), f0 = D.lerp(L * 0.41, r0 + 8, s), f1 = D.lerp(L * 0.59, L - r0 - 8, s);
      return {e:[[A.px + u[0] * f0 + v[0] * o, A.py + u[1] * f0 + v[1] * o], [A.px + u[0] * f1 + v[0] * o, A.py + u[1] * f1 + v[1] * o]], l:1,
              a:[A.px + u[0] * r0 + v[0] * o, A.py + u[1] * r0 + v[1] * o], b:[B.px - u[0] * r0 + v[0] * o, B.py - u[1] * r0 + v[1] * o]};
    }
    /* correspondance entre les doublets de deux structures : mêmes doublets d'abord, puis le plus proche */
    function match(P0, P1){
      var used = {}, M = P1.map(function(){ return -1; });
      function key(p){ return p.t + "/" + p.a + "/" + (p.t ? p.b + "/" + p.m : Math.round(((p.ang % 360) + 360) % 360)); }
      P1.forEach(function(p, i){ P0.forEach(function(q, j){ if (M[i] < 0 && !used[j] && key(p) === key(q)){ M[i] = j; used[j] = 1; } }); });
      P1.forEach(function(p, i){ if (M[i] >= 0) return; var b = -1, bd = 1e9; P0.forEach(function(q, j){ if (used[j]) return; var same = (p.t ? [p.a, p.b] : [p.a]).some(function(z){ return z === q.a || (q.t && z === q.b); }); var d = (same ? 0 : 1000) + (p.t === q.t ? 0 : 100) + (p.t || q.t ? 0 : Math.abs(((p.ang - q.ang + 540) % 360) - 180)); if (d < bd){ bd = d; b = j; } }); M[i] = b; used[b] = 1; });
      return M;
    }
    /* convention du chapitre 3 : + en bleu, − en rouge, 0 en vert */
    function fcol(n){ return n === 0 ? D.GREEN : n > 0 ? D.BLUE : D.RED; }
    function badge(ctx, x, y, n, r, s){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = n === 0 ? "#0f7a5c" : n > 0 ? "#1a5fa8" : "#c8372d"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); if (s && r > 8) D.T(ctx, sg(n), x, y + 0.5, {s:s, w:800, c:"#ffffff"}); }); }
    function verdict(key, x){ var b = BEST[key], bs = ABS[key][b.i]; if (x.abs === b.abs && Math.abs(x.neg - bs.neg) < 1e-9) return 0; if (x.abs > b.abs) return 1; return 2; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), s = SP[st.key], cur = st.cur, K = cal(), t = st.tr < 1 ? -1 : st.t, i, j;
      var share = st.tr < 1 || !K.sh ? 0 : D.clamp((t - 0.15) / K.sh, 0, 1), gi = -1, gu = 0;
      for (i = 0; i < K.G.length; i++) if (t >= K.G[i][0] && t < K.G[i][1]){ gi = i; gu = (t - K.G[i][0]) / (K.G[i][1] - K.G[i][0]); }
      var done = t >= K.end, selG = st.sel >= 0 ? st.sel : gi, su = st.sel >= 0 ? D.clamp((st.selT || 0) / 2.4, 0, 1) : gu;
      if (st.sel >= 0){ gi = st.sel; gu = su; }
      function known(g){ return st.sel >= 0 ? (g !== st.sel || su > KR) : t >= 0 && K.G[g] && t >= K.G[g][0] + KR * (K.G[g][1] - K.G[g][0]); }
      if (t >= K.end){ st.seen[st.i] = 1;
        /* meilleure structure trouvée : le total des autres s'affiche aussi, une par une, pour justifier le choix */
        if (st.sel < 0 && verdict(st.key, cur) === 0){ var od = 0, later = function(z){ return demo.on && SEQ.some(function(q, n2){ return n2 > st.step && q[0] === st.key && q[1] === z; }); }; for (i = 0; i < count(st.key); i++) if (!st.seen[i] && !later(i)){ od++; if (t > K.end + 0.5 + 0.35 * od) st.seen[i] = 1; } } }
      c.clear(); D.paper(ctx, W, H);
      /* ---- bandeau ---- */
      var big, small, V = verdict(st.key, cur), chip = null;
      var dbl = cur.bo.filter(function(b){ return b[2] === 2; }).length, nm = s.oxo ? (dbl === 0 ? "aucune liaison double" : dbl + " liaison" + (dbl > 1 ? "s" : "") + " double" + (dbl > 1 ? "s" : "")) : s.fn[st.i];
      if (selG >= 0){ var g = cur.G[selG]; big = [[g.s + " : ", D.INK], [String(VAL[g.s]), su > 0.02 ? D.INK : "rgba(19,35,58,0)"]]; if (su > KR / 3) big.push([" − " + g.lp, D.ORANGE]); if (su > KR * 2 / 3) big.push([" − " + g.nb, D.BLUE]); if (su > KR) big.push([" = " + sg(g.fc), fcol(g.fc)]);
        small = ["électrons de valence − non liants − liaisons = charge formelle", "valence − non liants − liaisons = FC"]; if (g.L.length > 1) chip = {t:"× " + g.L.length + " atomes", c:D.MUT}; }
      else if (st.tr < 1){ big = [[s.f + " : " + nm, D.INK]]; var more = s.oxo && st.prev && cur.c.nb > st.prev.c.nb; small = s.oxo ? [more ? "un doublet non liant de O devient une liaison" : "un doublet de liaison redevient non liant sur O", more ? "un doublet de O devient liant" : "un doublet redevient non liant"] : ["mêmes atomes, mêmes électrons : seuls les doublets changent de place", "seuls les doublets changent de place"]; }
      else if (t < K.G[0][0]){ big = st.ask ? [[s.f + " : ", D.INK], ["quelle structure choisir ?", D.BLUE]] : [[s.f + " : " + nm, D.INK]]; small = ["on partage chaque liaison : un électron pour chaque atome", "une liaison = un électron pour chacun"]; }
      else if (!done){ big = [["Somme = ", D.INK]]; cur.G.forEach(function(q, z){ big.push([(z ? " + " : "") + (q.L.length > 1 ? q.L.length + "×(" + sg(q.fc) + ")" : q.fc < 0 && z ? "(" + sg(q.fc) + ")" : sg(q.fc).replace("+", z ? "" : "+")), fcol(q.fc)]); }); big.push([" = " + sg(cur.sum), D.INK]); small = ["c'est bien la charge de " + (s.q ? "l'ion " : "la molécule ") + s.f]; }
      else { var ng = function(X){ return X.at.filter(function(a){ return a.fc < 0; }).sort(function(p, q){ return CHI[p.s] - CHI[q.s]; })[0]; }, bad = ng(cur), bst = ng(ABS[st.key][BEST[st.key].i]), nn = [bad ? bad.s : ""];
        big = [[nm + " : ", D.INK], V === 0 ? ["la meilleure", D.GREEN] : ["écartée", D.ORANGE]];
        small = V === 0 ? (cur.abs === 0 ? ["selon les charges formelles : elles sont toutes nulles", "selon les FC : elles sont toutes nulles"] : ["selon les charges formelles : les plus petites, et le − sur " + nn[0] + ", très électronégatif", "selon les charges formelles : les plus petites, le − sur " + nn[0], "selon les FC : les plus petites, et le − est sur " + nn[0]]) : V === 1 ? ["total des charges : " + cur.abs + ", une autre structure descend à " + BEST[st.key].abs, "total : " + cur.abs + ", une autre descend à " + BEST[st.key].abs] : ["une charge − est sur " + bad.s + ", moins électronégatif que " + bst.s];
        small = small.concat([small[small.length - 1]]); }
      var y0 = headCard(ctx, W, big, small, chip);
      /* ---- la structure, en grand ---- */
      var thH = mob ? 140 : 144, mh = H - y0 - thH - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, mh);
      var ne = 2 * cur.c.nb + cur.c.lp, oct = ne === 8 ? "octet respecté" : cur.c.s + " : " + ne + " e⁻ (octet étendu)";
      var os = mob ? 11 : 12, tl = pick(ctx, [s.f + " · " + nm, s.f + " · " + nm.replace("aucune liaison double", "0 double").replace(/ liaisons? doubles?/, dbl > 1 ? " doubles" : " double"), s.f], 13, 800, cw - 34 - D.tagW(ctx, oct, {s:os})); D.T(ctx, tl, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.tag(ctx, oct, cx0 + cw - 12, y0 + 17, {s:os, a:"right", c:ne === 8 ? D.GREEN : D.ORANGE});
      var led = 38, areaT = y0 + 32, areaB = y0 + mh - led - 4, zz = G.z = s.oxo ? 1 : mob ? 1.4 : 1.7, R = s.oxo ? Math.min((areaB - areaT) / 2 - 45, cw / 2 - 48) : Math.min(cw / 2 - 47 * zz - 10, 150), ccx = cx0 + cw / 2, ccy = (areaT + areaB) / 2;
      cur.at.forEach(function(a){ a.px = ccx + a.x * R; a.py = ccy - a.y * R; }); if (st.prev) st.prev.at.forEach(function(a){ a.px = ccx + a.x * R; a.py = ccy - a.y * R; });
      G.at = cur.at.map(function(a){ return [a.px, a.py]; }); G.bo = cur.bo.map(function(b){ var A = cur.at[b[0]], B = cur.at[b[1]]; return [A.px, A.py, B.px, B.py]; });
      /* zone de l'atome dont on fait le compte */
      if (gi >= 0) cur.G[gi].L.forEach(function(q){ var a = cur.at[q]; ctx.save(); ctx.globalAlpha = Math.min(1, gu * 6); ctx.fillStyle = "rgba(224,138,30,.13)"; ctx.beginPath(); ctx.arc(a.px, a.py, 41 * zz, 0, 6.2832); ctx.fill(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "rgba(224,138,30,.75)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); });
      /* doublets : traits bleus (liants), points orange (non liants) */
      var u = st.tr < 1 ? D.ease(D.clamp((st.tr - 0.28) / 0.72, 0, 1)) : 1, sh0 = st.tr < 1 ? 1 - D.clamp(st.tr / 0.28, 0, 1) : 0, M = st.prev ? (st.mm = st.mm && st.mm.c === cur ? st.mm : {c:cur, m:match(st.prev.P, cur.P)}).m : null, dots = [];
      cur.P.forEach(function(P, q){
        var B = place(P, cur.at, share), a = B, fl = B.l, off = 0;
        if (st.tr < 1 && M){ var P0 = st.prev.P[M[q]], A = place(P0, st.prev.at, sh0), e = [0, 1].map(function(z){ return [D.lerp(A.e[z][0], B.e[z][0], u), D.lerp(A.e[z][1], B.e[z][1], u)]; }); fl = D.lerp(A.l, B.l, u);
          a = {e:e, l:fl}; if (A.l && B.l){ a.a = [D.lerp(A.a[0], B.a[0], u), D.lerp(A.a[1], B.a[1], u)]; a.b = [D.lerp(A.b[0], B.b[0], u), D.lerp(A.b[1], B.b[1], u)]; } else if (B.l && u > 0.95){ a.a = B.a; a.b = B.b; } off = A.l !== B.l && u > 0 && u < 1 ? 1 : 0; }
        if (a.a){ var al = st.tr < 1 ? 1 - 0.8 * D.ease(sh0) : 1 - 0.8 * D.ease(share); ctx.save(); ctx.globalAlpha = al * (B.l ? 1 : 0.4); D.line(ctx, [a.a, a.b], D.BLUE, 3); ctx.restore(); }
        a.e.forEach(function(e, z){ var own = P.t ? (z ? P.b : P.a) : P.a, hot = gi >= 0 && cur.G[gi].L.indexOf(own) >= 0, pl = hot && ((!P.t && gu > KR / 3 && gu < KR * 2 / 3) || (P.t && gu > KR * 2 / 3 && gu < KR + 0.12)) ? 1 : 0; dots.push([e[0], e[1], fl > 0.5 ? D.BLUE : D.ORANGE, (pl ? 5.4 : off ? 4.6 : 3.7) * zz]); });
      });
      dots.forEach(function(d){ ctx.save(); ctx.fillStyle = d[2]; ctx.beginPath(); ctx.arc(d[0], d[1], d[3], 0, 6.2832); ctx.fill(); ctx.restore(); });
      cur.at.forEach(function(a){ D.T(ctx, a.s, a.px, a.py + 1, {s:29 * zz, w:800, c:D.INK}); });
      /* charge formelle posée à côté de l'atome dès qu'elle est calculée */
      cur.G.forEach(function(g2, q){ if (st.tr < 1 || !known(q)) return; var ap = st.sel >= 0 || t >= K.end ? 1 : D.clamp((t - K.G[q][0] - KR * (K.G[q][1] - K.G[q][0])) / 0.2, 0, 1);
        g2.L.forEach(function(z){ var a = cur.at[z], an, ds = 42; if (a.th === null) { an = s.oxo ? 45 : 90; ds = 34; } else if (a.o === 2){ an = a.th; ds = 34; } else { an = a.th + 45; if (Math.sin((a.th - 45) * Math.PI / 180) > Math.sin(an * Math.PI / 180) + 0.01) an = a.th - 45; }
          badge(ctx, a.px + Math.cos(an * Math.PI / 180) * ds * zz, a.py - Math.sin(an * Math.PI / 180) * ds * zz, a.fc, 12.5 * zz * D.ease(ap), 13 * zz); }); });
      /* registre : une pastille par groupe d'atomes déjà compté */
      var L = cur.G.map(function(g3, q){ var nb = g3.L.length, el = g3.s + (nb > 1 ? " (× " + nb + ")" : ""); return {q:q, l:el + " : " + VAL[g3.s] + " − " + g3.lp + " − " + g3.nb + " = " + sg(g3.fc), s:(nb > 1 ? nb + " " : "") + g3.s + " : " + sg(g3.fc), fc:g3.fc}; }), fsL = 12, wl = 0; L.forEach(function(o){ wl += D.tagW(ctx, o.l, {s:fsL}) + 8; }); var short = wl - 8 > cw - 24;
      wl = 0; L.forEach(function(o){ o.t = short ? o.s : o.l; o.w = D.tagW(ctx, o.t, {s:fsL}); wl += o.w + 8; }); var lx = cx0 + cw / 2 - (wl - 8) / 2, ly = y0 + mh - 21;
      L.forEach(function(o){ if (st.tr >= 1 && known(o.q)) D.tag(ctx, o.t, lx, ly, {s:fsL, a:"left", c:fcol(o.fc)}); lx += o.w + 8; });
      if (st.tr < 1 || !known(0)){ var hx = cx0 + cw / 2, lgw = 0; D.T(ctx, mob ? "●" : "●", hx - (mob ? 122 : 150), ly, {s:13, w:800, c:D.BLUE}); D.T(ctx, "liant", hx - (mob ? 112 : 140), ly, {s:12, w:700, a:"left", c:D.MUT}); D.T(ctx, "●", hx - (mob ? 66 : 90), ly, {s:13, w:800, c:D.ORANGE}); D.T(ctx, "non liant", hx - (mob ? 56 : 80), ly, {s:12, w:700, a:"left", c:D.MUT}); D.T(ctx, mob ? "clique un atome" : "clique un atome ou une liaison", hx + (mob ? 150 : 200), ly, {s:12, w:700, a:"right", c:D.MUT}); }
      /* ---- les structures possibles, à comparer ---- */
      var ty = y0 + mh + 10, n = count(st.key); D.card(ctx, cx0, ty, cw, thH);
      D.T(ctx, "les " + n + " structures possibles", cx0 + 14, ty + 16, {s:12, w:800, a:"left"}); D.T(ctx, pick(ctx, ["total des charges, sans signe : le plus petit gagne", "total des charges : le plus petit gagne", "le plus petit total gagne", "le plus petit gagne"], 11, 700, cw - 44 - D.tw(ctx, "les " + n + " structures possibles", 12, 800)), cx0 + cw - 14, ty + 16, {s:11, w:700, a:"right", c:D.MUT});
      var gp = 6, tw = Math.min((cw - 20 - gp * (n - 1)) / n, 128), tx = cx0 + (cw - tw * n - gp * (n - 1)) / 2, tyy = ty + 30, thh = thH - 40; G.th = [];
      for (i = 0; i < n; i++){
        var x = tx + i * (tw + gp), X = ABS[st.key][i], on = i === st.i, seen = st.seen[i], vb = seen ? verdict(st.key, X) : -1;
        D.rr(ctx, x, tyy, tw, thh, 8); ctx.fillStyle = on ? "#eef4fb" : "#f7f9fb"; ctx.fill(); ctx.strokeStyle = vb === 0 ? D.GREEN : on ? D.BLUE : "rgba(19,35,58,.12)"; ctx.lineWidth = vb === 0 || on ? 2 : 1; ctx.stroke(); G.th.push({x:x, y:tyy, w:tw, h:thh});
        var mx = x + tw / 2, my = tyy + 33, Rm = s.oxo ? 21 : Math.min(34, tw / 2 - 13);
        X.bo.forEach(function(b){ var A = X.at[b[0]], B = X.at[b[1]], ux = B.x - A.x, uy = -(B.y - A.y), L3 = Math.hypot(ux, uy); ux /= L3; uy /= L3; for (var m = 0; m < b[2]; m++){ var o = (m - (b[2] - 1) / 2) * 3.4; D.line(ctx, [[mx + A.x * Rm + ux * 6.5 - uy * o, my - A.y * Rm + uy * 6.5 + ux * o], [mx + B.x * Rm - ux * 6.5 - uy * o, my - B.y * Rm - uy * 6.5 + ux * o]], D.BLUE, 1.5); } });
        X.at.forEach(function(a){ D.T(ctx, a.s, mx + a.x * Rm, my - a.y * Rm + 0.5, {s:11, w:800, c:D.INK}); });
        var yb = tyy + thh - 27; D.T(ctx, seen ? String(X.abs) : "?", mx, yb, {s:16, w:800, c:!seen ? "#9aa6b5" : vb === 0 ? D.GREEN : vb === 1 ? D.MUT : D.ORANGE});
        if (seen) D.T(ctx, vb === 0 ? "✓" : vb === 2 ? "− sur " + X.at.filter(function(a){ return a.fc < 0; }).sort(function(p, q){ return CHI[p.s] - CHI[q.s]; })[0].s : "", mx, tyy + thh - 10, {s:13, w:800, c:vb === 0 ? D.GREEN : D.ORANGE});
      }
      /* ---- lectures ---- */
      var kn = t >= K.sum || st.sel >= 0;
      ro.set(0, kn ? cur.G.map(function(q){ return (q.L.length > 1 ? q.L.length + " " : "") + q.s + " : " + sg(q.fc); }).join(" · ") : "…"); ro.set(1, kn ? sg(cur.sum) + (s.q ? " (charge de l'ion)" : " (molécule neutre)") : "…"); ro.set(2, ne + (ne === 8 ? " (octet)" : " (octet étendu)")); ro.set(3, nm);
      nt.set(!done && st.sel < 0 ? "Chaque liaison est coupée en deux : un électron pour chaque atome. Les doublets non liants restent entiers à leur atome." :
        "Autour de " + cur.c.s + " : " + cur.c.nb + " liaisons, donc " + ne + " électrons" + (ne > 8 ? " (octet dépassé : hypervalence formelle)" : " (octet respecté)") + ". FC(" + cur.c.s + ") = " + VAL[cur.c.s] + " − " + cur.c.lp + " − " + cur.c.nb + " = " + sg(cur.c.fc) + ". Total des charges, sans leur signe : " + cur.abs + (V === 0 ? " : aucune autre structure de cette liste ne fait mieux." : V === 1 ? " : la meilleure structure descend à " + BEST[st.key].abs + "." : " : même total que la meilleure, mais une charge − est sur un atome moins électronégatif."), V === 0 && done ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(); st.T += dt;
      if (demo.on){ var q = SEQ[st.step % SEQ.length]; st.pace = q[2]; if (st.tr >= 1 && st.t > cal().end + q[3]){ st.step = (st.step + 1) % SEQ.length; var n = SEQ[st.step]; if (n[0] !== st.key || st.step === 0){ st.seen = {}; setRange(n[0]); sp.set(n[0]); } var nw = n[0] !== st.key || st.step === 0; go(n[0], n[1], st.step === 0); st.pace = n[2]; st.ask = nw ? 1 : 0; st.dur = n[4]; } }
      if (st.tr < 1) st.tr = Math.min(1, st.tr + dt / (0.95 * (st.pace || 1) + 0.1)); else st.t += dt;
      if (st.sel >= 0) st.selT = (st.selT || 0) + dt;
      render();
    });
    lp.play();
  }
});

})();
