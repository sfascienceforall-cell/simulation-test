/* Chapitre 2 · Estérification, hydrolyse et saponification */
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
var K = 4;   /* constante d'équilibre d'estérification (alcool primaire), valeur arrondie */
function xeq(a, b, f){
  /* K (a-x)(b-x) = x^2 (1-f)  avec f = fraction de l'eau formée retirée */
  var A = K - (1 - f), B = -K * (a + b), C = K * a * b;
  return (-B - Math.sqrt(B * B - 4 * A * C)) / (2 * A);
}
SFA.sim({
  id: "c6-c02-equilibre", ch: "c02", tag: "Classique",
  titre: "Estérification : une réaction qui s'arrête à un équilibre",
  resume: "Acide + alcool ⇌ ester + eau : regarde les molécules réagir dans les deux sens, jusqu'à ce que Q rejoigne K = 4.",
  but: "Choisis les quantités d'acide et d'alcool puis lance la réaction. Les molécules changent de couleur : à l'équilibre elles continuent de réagir dans les deux sens, mais les quantités ne bougent plus. Ajoute de l'alcool en cours de route pour voir l'équilibre se déplacer.",
  aRetenir: "L'estérification est limitée (≈ 67 % de rendement avec des quantités égales d'acide et d'alcool primaire) : la réaction inverse, l'hydrolyse, se produit en même temps. À l'équilibre, Q = [ester][eau] / ([acide][alcool]) = K.",
  piege: "Un rendement de 67 % ne veut pas dire que la réaction est « ratée » ou qu'elle s'arrête faute de temps : à l'équilibre, la composition ne change plus parce que les deux réactions se compensent. Un catalyseur (H⁺) accélère, il ne change pas K.",
  build: function(k, S){
    var c = k.canvas(450), P = S.draw.palette, H = window.C6, NPM = 12;
    var a = k.slider("n(acide) au départ", 0.1, 3, 0.1, 1, "mol", function(){ clampX(); });
    var b = k.slider("n(alcool) au départ", 0.1, 3, 0.1, 1, "mol", function(){ clampX(); });
    var x = 0, tt = 0, hist = [], hnext = 0, run = true;
    function lim(){ return Math.min(a.value, b.value); }
    function clampX(){ x = Math.min(x, lim() * 0.999); }
    function restart(){ x = 0; tt = 0; hist = []; hnext = 0; lp.play(); }
    k.button("↺ Relancer", restart, true);
    k.button("+ 0,5 mol d'alcool", function(){ b.set(Math.min(3, b.value + 0.5)); lp.play(); });
    var ro = k.readouts(["Q", "K", "n(ester)", "Rendement"]);
    k.note("Modèle simplifié : volume constant, K = 4 (alcool primaire, 25 °C environ), eau non solvant.");
    var lp = k.loop(function(dt, t){ tt += dt; var xe = xeq(a.value, b.value, 0); x += (xe - x) * (1 - Math.exp(-dt / 1.1)); clampX();
      if (tt >= hnext && tt <= 10){ hist.push([tt, a.value - x, b.value - x, x, x]); hnext = tt + 0.1; } k.redraw(); });
    lp.play();
    var COL = [P.red, P.amber, P.green, P.teal], NAM = ["acide", "alcool", "ester", "eau"];
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var A = a.value, B = b.value, xe = xeq(A, B, 0), ctx = c.ctx, i;
      /* palpitation de l'équilibre dynamique : ±1 molécule qui va et vient */
      var fl = (Math.abs(x - xe) < 0.04 * Math.max(1, xe)) ? (Math.sin(tt * 3.1) + Math.sin(tt * 5.3) > 1.15 ? 1 : (Math.sin(tt * 3.1) + Math.sin(tt * 5.3) < -1.15 ? -1 : 0)) : 0;
      var nA0 = Math.round(A * NPM), nB0 = Math.round(B * NPM), nE = Math.max(0, Math.min(Math.min(nA0, nB0), Math.round(x * NPM) + fl));
      var nAc = nA0 - nE, nAl = nB0 - nE;
      /* boîte de réaction */
      var bx = 12, by = 40, bw = c.W - 24, bh = 190;
      ctx.save(); S.draw.rrect(c, bx, by, bw, bh, 12); var g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, "#e8f2fc"); g.addColorStop(1, "#d5e7f8"); ctx.fillStyle = g; ctx.fill(); ctx.clip();
      for (i = 0; i < nA0; i++){ var p = H.wander(i, tt, 0.9), px = bx + 14 + p[0] * (bw - 28), py = by + 14 + p[1] * (bh - 28), est = i < nE; H.ball(c, px, py, est ? 12.5 : 11, est ? P.green : P.red, est ? "E" : "A", {size: 11}); }
      for (i = 0; i < nB0; i++){ var q = H.wander(100 + i, tt, 0.9), qx = bx + 14 + q[0] * (bw - 28), qy = by + 14 + q[1] * (bh - 28), ea = i < nE; H.ball(c, qx, qy, ea ? 7 : 9.5, ea ? P.teal : P.amber, ea ? "" : "B", {size: 11}); }
      ctx.restore(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; S.draw.rrect(c, bx, by, bw, bh, 12); ctx.stroke();
      /* compteurs */
      var cnt = [nAc, nAl, nE, nE], cw = (c.W - 24) / 4;
      for (i = 0; i < 4; i++){ S.draw.dot(c, 12 + cw * i + 8, 20, 6, COL[i]); S.draw.text(c, NAM[i] + " : " + cnt[i], 12 + cw * i + 20, 20, {size: 12, color: P.ink, align: "left"}); }
      /* jauge Q / K */
      var Q = (A - x) * (B - x) > 1e-9 ? x * x / ((A - x) * (B - x)) : 0, gy = by + bh + 22, gx0 = 54, gx1 = c.W - 20, gk = gx0 + (gx1 - gx0) * 4 / 5.2;
      S.draw.text(c, "Q", 18, gy, {size: 14, color: P.acc, weight: 800});
      ctx.save(); S.draw.rrect(c, gx0, gy - 6, gx1 - gx0, 12, 6); ctx.fillStyle = "#e3e7ed"; ctx.fill(); ctx.clip(); ctx.fillStyle = Math.abs(Q - 4) < 0.1 ? P.green : P.acc; ctx.fillRect(gx0, gy - 6, (gx1 - gx0) * Math.min(1, Q / 5.2), 12); ctx.restore();
      S.draw.line(c, gk, gy - 12, gk, gy + 12, P.red, 2.6); S.draw.label(c, "K = 4", gk, gy + 22, {color: P.red});
      S.draw.text(c, S.fmt(Q, 2), Math.min(gx1 - 14, gx0 + (gx1 - gx0) * Math.min(1, Q / 5.2) + 20), gy - 17, {size: 12, color: P.acc, weight: 800});
      /* courbes n(t) */
      var ymax = Math.max(A, B, 0.3) * 1.1, ax = S.draw.axes(c, {x0: 0, x1: 10, y0: 0, y1: ymax, t: gy + 40, b: 30, l: 44, xl: "temps (unités arbitraires)", yl: "mol"});
      [1, 2, 3].forEach(function(col){ ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); ctx.clip(); ctx.strokeStyle = COL[col - 1]; ctx.lineWidth = col === 3 ? 3 : 2; ctx.setLineDash(col === 2 ? [6, 3] : []); ctx.beginPath();
        hist.forEach(function(h, j){ var X = ax.X(h[0]), Y = ax.Y(h[col]); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.restore(); });
      S.draw.line(c, ax.L, ax.Y(xe), ax.R, ax.Y(xe), "rgba(36,119,90,.45)", 1.2, [3, 4]);
      ro.set(0, S.fmt(Q, 2)); ro.set(1, "4"); ro.set(2, S.fmt(x, 2) + " mol"); ro.set(3, S.fmt(x / lim() * 100, 0) + " %");
    });
  }
});

SFA.sim({
  id: "c6-c02-deplacer", ch: "c02", tag: "Défi",
  titre: "Déplacer l'équilibre : excès de réactif et élimination de l'eau",
  resume: "Avec 1 mol d'acide, combien d'alcool en excès ou quelle part d'eau retirée pour atteindre 90 % de rendement ?",
  but: "Fais varier la quantité d'alcool ajoutée (acide fixé à 1,0 mol) et la fraction d'eau éliminée. Défi : atteins 90 % de rendement.",
  aRetenir: "Pour améliorer le rendement d'une estérification : mettre un réactif en excès (en général le moins cher) et/ou éliminer un produit, l'eau (par distillation, Dean-Stark, déshydratant). Dans les deux cas, on déplace l'équilibre vers la droite : K ne change pas.",
  piege: "Le rendement se calcule par rapport au réactif limitant. Si l'alcool est en excès, c'est l'acide qui est limitant ; quand l'alcool est en défaut (moins de 1 mol), c'est lui le limitant.",
  build: function(k, S){
    var c = k.canvas(320), P = S.draw.palette;
    var b = k.slider("n(alcool) ajouté", 0.5, 10, 0.1, 1, "mol");
    var f = k.slider("Eau retirée (fraction de l'eau formée)", 0, 100, 5, 0, "%");
    var ro = k.readouts(["n(ester) obtenu", "Réactif limitant", "Rendement"]);
    var nt = k.note("", "ok");
    function rend(bb, ff){ var x = xeq(1, bb, ff); return x / Math.min(1, bb); }
    k.draw(function(){
      c.clear();
      var ax = S.draw.axes(c, {x0: 0, x1: 10, y0: 0, y1: 105, stepX: 1, stepY: 20, xl: "n(alcool) / mol", yl: "rendement (%)"});
      S.draw.fn(c, ax, function(x){ return x < 0.5 ? NaN : 100 * rend(x, 0); }, P.grey, 2, [6, 4]);
      S.draw.fn(c, ax, function(x){ return x < 0.5 ? NaN : 100 * rend(x, f.value / 100); }, P.green, 3);
      S.draw.line(c, ax.L, ax.Y(90), ax.R, ax.Y(90), P.amber, 1.4, [4, 4]);
      S.draw.text(c, "objectif 90 %", ax.X(7.2), ax.Y(90) + 12, {size: 12, color: P.amber, align: "left"});
      var r = rend(b.value, f.value / 100) * 100, x = xeq(1, b.value, f.value / 100);
      S.draw.dot(c, ax.X(b.value), ax.Y(r), 6, P.green);
      S.draw.text(c, "- - sans retrait d'eau", ax.X(2.2), ax.Y(45), {size: 12, color: P.grey, align: "left"}); S.draw.text(c, "— avec le retrait réglé", ax.X(2.2), ax.Y(35), {size: 12, color: P.green, align: "left"});
      ro.set(0, S.fmt(x, 2) + " mol"); ro.set(1, b.value < 1 ? "l'alcool" : b.value > 1 ? "l'acide" : "les deux"); ro.set(2, S.fmt(r, 0) + " %");
      if (r >= 90) nt.set("Objectif atteint : " + S.fmt(r, 0) + " % ≥ 90 %. Combien de matière coûteuse as-tu mise en excès ?", "ok");
      else nt.set("Rendement " + S.fmt(r, 0) + " % : augmente l'excès d'alcool ou retire de l'eau.", "warn");
    });
  }
});

/* ---------- saponification : montage à reflux et entités (refonte lot K, 13/12/2026) ---------- */
var SAPO = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  X.fx = function(v, d){ return v.toFixed(d).replace(".", ","); };   /* décimales fixes */
  /* chauffe-ballon : coque, cavité, bouton ; renvoie le bouton {x, y, r} */
  X.mantle = function(ctx, D, cx, yb, w, h, heat, T, front){
    if (!front) D.shadow(ctx, cx, yb + 3, w * 0.55, 6, 0.22);
    D.box(ctx, cx - w / 2, yb - h, w, h, "#d5dbe3", 12);
    /* cavité (dessus) */
    ctx.fillStyle = D.lin(ctx, 0, yb - h, 0, yb - h + 16, [[0, "#4a5260"], [1, "#2c323c"]]);
    if (!front){ ctx.beginPath(); ctx.ellipse(cx, yb - h + 2, w * 0.42, 9, 0, 0, 6.2832); ctx.fill(); }
    else { ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, yb - h + 2, w * 0.42, 9, 0, 0, Math.PI); ctx.stroke(); }
    /* face avant : fente d'aération, voyant, bouton */
    for (var i = 0; i < 4; i++) D.line(ctx, [[cx - w * 0.36, yb - h + 22 + i * 6], [cx - w * 0.08, yb - h + 22 + i * 6]], "rgba(19,35,58,.18)", 2);
    var on = heat > 0.02;
    D.raw(ctx, function(){ ctx.fillStyle = on ? "#f08a24" : (D.dk(ctx) ? "#3a4252" : "#9aa3ae"); ctx.beginPath(); ctx.arc(cx + w * 0.06, yb - h + 30, 4, 0, 6.2832); ctx.fill(); });
    var kx = cx + w * 0.3, ky = yb - h / 2 + 4, kr = Math.min(13, h * 0.26);
    ctx.fillStyle = D.rad(ctx, kx - kr * 0.3, ky - kr * 0.35, 1, kr * 1.1, [[0, "#ffffff"], [0.5, "#c9d0d9"], [1, "#7d8796"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
    var an = -2.4 + 4.8 * heat; D.line(ctx, [[kx + Math.cos(an - 1.5708) * kr * 0.3, ky + Math.sin(an - 1.5708) * kr * 0.3], [kx + Math.cos(an - 1.5708) * kr * 0.85, ky + Math.sin(an - 1.5708) * kr * 0.85]], "#13233a", 2.2);
    for (i = 0; i <= 4; i++){ var a2 = -2.4 + 1.2 * i - 1.5708; D.line(ctx, [[kx + Math.cos(a2) * (kr + 3), ky + Math.sin(a2) * (kr + 3)], [kx + Math.cos(a2) * (kr + 6), ky + Math.sin(a2) * (kr + 6)]], "rgba(19,35,58,.4)", 1.2); }
    return {x:kx, y:ky, r:kr};
  };
  /* bord avant de la coque : redessine la face sous la lèvre avant de la cavité, par-dessus le fond du ballon */
  X.front = function(ctx, D, cx, yb, w, h, heat, T){
    var top = yb - h;
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx - w / 2 - 12, top + 2); ctx.lineTo(cx - w * 0.42, top + 2); ctx.ellipse(cx, top + 2, w * 0.42, 9, 0, Math.PI, 0, true);
    ctx.lineTo(cx + w / 2 + 12, top + 2); ctx.lineTo(cx + w / 2 + 12, yb + 12); ctx.lineTo(cx - w / 2 - 12, yb + 12); ctx.closePath(); ctx.clip();
    var k = X.mantle(ctx, D, cx, yb, w, h, heat, T, true); ctx.restore(); return k;
  };
  /* ballon à fond rond : sphère de rayon R centrée en (cx, cy), col de largeur nw jusqu'à yTop */
  X.NC = {"#3b4452":"#7d889a", "#d63a2f":"#ff6b5e", "#eef1f5":"#e9edf3", "#8a5cd6":"#b69cff"};
  X.atom = function(ctx, D, x, y, r, col){ if (D.dk(ctx)){ var cn = X.NC[col] || col; D.raw(ctx, function(){ D.ball(ctx, x, y, r, cn); }); } else D.ball(ctx, x, y, r, col); };
  X.flaskPath = function(ctx, cx, cy, R, nw, yTop){
    var a = Math.asin(nw / 2 / R);
    ctx.beginPath(); ctx.moveTo(cx - nw / 2, yTop); ctx.lineTo(cx - nw / 2, cy - R * Math.cos(a));
    ctx.arc(cx, cy, R, -Math.PI / 2 - a, -Math.PI / 2 + a, true); ctx.lineTo(cx + nw / 2, yTop);
  };
  return X;
})();
SFA.sim({
  id: "c6-c02-saponification", ch: "c02", tag: "Dans la vraie vie",
  titre: "Saponification : fabriquer du savon",
  resume: "Un montage à reflux chauffe l'huile avec la soude : le triglycéride réagit avec les ions hydroxyde et donne le savon (ions carboxylate) et le glycérol. Les quantités de matière évoluent jusqu'à l'épuisement du réactif limitant.",
  but: "Regarde le mélange chauffer à reflux : les deux couches (huile et soude) disparaissent, le savon se forme. À l'échelle des entités, trois ions HO⁻ coupent les trois liaisons ester du triglycéride. Tourne le bouton du chauffe-ballon, règle les masses d'huile et de soude et lis le réactif limitant sur les barres de quantité de matière.",
  aRetenir: "Saponification : triglycéride(l) + 3 HO⁻(aq) → glycérol(aq) + 3 RCOO⁻(aq), les ions carboxylate formant le savon (avec les ions Na⁺(aq) spectateurs). Elle est totale. Il faut 3 mol d'ions hydroxyde par mole de triglycéride : x<sub>max</sub> = min(n(huile) ; n(NaOH)/3). Le chauffage à reflux accélère la transformation sans perte de matière : les vapeurs se condensent dans le réfrigérant et retombent dans le ballon. La masse se conserve.",
  piege: "Les masses proposées (jusqu'à 500 g d'huile) sont des quantités de savonnerie, pas de laboratoire : au lycée, on saponifie quelques grammes à quelques dizaines de grammes d'huile. Le réfrigérant ne refroidit pas le mélange : il condense les vapeurs pour qu'elles retombent dans le ballon. L'eau froide entre par le bas et sort par le haut. Un excès de soude donne un savon caustique, un défaut laisse de l'huile non saponifiée. Modèle : huile = trioléine pure (C<sub>57</sub>H<sub>104</sub>O<sub>6</sub>, M = 884 g/mol) ; oléate de sodium M = 304 g/mol ; glycérol M = 92 g/mol ; NaOH M = 40 g/mol. La durée de chauffage montrée est accélérée.",
  build: function(k, S){
    var D = LABC, SP = SAPO, c = k.canvas(600, {studio:true});
    var MH = 884, MN = 40, MS = 304, MG = 92, RUN = 9;
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 290 + 10 + 220 + 10 + 170 + 10 : 10 + 64 + 10 + 310 + 10 + 240 + 10 + 180 + 10; });
    function stop(){ demo.stop(); }
    var mh = k.slider("Masse d'huile", 50, 500, 10, 200, "g", function(){ stop(); restart(); });
    var mn = k.slider("Masse de soude NaOH", 5, 80, 1, 27, "g", function(){ stop(); restart(); });
    k.button("Proportions exactes", function(){ stop(); mn.set(Math.max(5, Math.min(80, Math.round(3 * mh.value / MH * MN)))); restart(); k.redraw(); }, true);
    var demo = D.demo(k, function(){ st.heat = 0.8; restart(); });
    var ro = k.readouts(["Réactif limitant", "Avancement maximal x<sub>max</sub>", "Savon formé", "Reste"]);
    var nt = k.note("", "");
    var st = {T:0, p:0, ph:"run", hold:0, heat:0.8, drag:false, hint:true, ent:0}, G = {};
    function restart(){ st.p = 0; st.ph = "run"; st.hold = 0; st.ent = 0; }
    c.pointer(function(type, pt){
      var kn = G.knob, on = kn && Math.hypot(pt.x - kn.x, pt.y - kn.y) < kn.r + 12;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      if (type === "down" && on){ st.drag = true; st.hint = false; stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        var an = Math.atan2(pt.y - kn.y, pt.x - kn.x) + 1.5708; if (an > Math.PI) an -= 2 * Math.PI;
        st.heat = Math.round(D.clamp((an + 2.4) / 4.8, 0, 1) * 20) / 20; render(); }
      if (type === "up") st.drag = false;
    });
    function calc(){
      var nh = mh.value / MH, nn = mn.value / MN, xm = Math.min(nh, nn / 3), x = xm * D.ease(st.p);
      return {nh:nh, nn:nn, xm:xm, x:x, exact:Math.abs(nn / (3 * nh) - 1) < 0.02, lim:nn / 3 > nh ? "huile" : "soude"};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, q = calc(), LS = mob ? 11 : 12.5;
      var sav = 3 * q.x * MS, gly = q.x * MG, savF = 3 * q.xm * MS, glyF = q.xm * MG, oilF = (q.nh - q.xm) * MH, naF = (q.nn - 3 * q.xm) * MN;
      var running = st.heat > 0.02 && st.p < 1;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "savon : " + S.fmt(sav, 0) + " g", limT = q.exact ? "proportions stœchiométriques" : "réactif limitant : " + (q.lim === "huile" ? "l'huile" : "la soude");
      var small = "x = " + SP.fx(q.x, 3) + " mol sur x_{max} = " + SP.fx(q.xm, 3) + " mol · masse conservée : " + S.fmt(mh.value + mn.value, 0) + " g";
      if (D.tw(ctx, small, 13, 600) > W - 50) small = "x = " + SP.fx(q.x, 3) + " mol · x_{max} = " + SP.fx(q.xm, 3) + " mol";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = q.exact ? "proportions exactes" : "limitant : " + q.lim;
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:q.exact ? D.GREEN : D.ORANGE});
      /* ---- scène : montage à reflux ---- */
      var sy = 10 + ch + 10, sh = mob ? 290 : 310;
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var mw = W - 20, mx0 = 10;
      var cx = mx0 + mw * 0.5, yb = sy + sh - 22, R = Math.min(mob ? 48 : 52, mw * 0.17, sh * 0.155), hw = R * 2.6, hh = Math.max(44, R * 0.9);
      var fcy = yb - hh - R * 0.55, nw = R * 0.42, neckTop = fcy - R - R * 0.55;
      var rodX = cx - R * 2.2;
      /* statif */
      ctx.fillStyle = D.lin(ctx, 0, yb - 8, 0, yb, [[0, "#9aa3ae"], [1, "#6c7682"]]); D.rr(ctx, rodX - 26, yb - 8, 64, 8, 3); ctx.fill();
      ctx.fillStyle = D.lin(ctx, rodX - 3, 0, rodX + 3, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(rodX - 3, sy + 14, 6, yb - 8 - sy - 14);
      /* réfrigérant à boules */
      var rTop = sy + 26, rBot = neckTop - 6, rw = Math.max(16, nw * 1.25), jw = rw + 16;
      ctx.fillStyle = dk ? "rgba(90,150,220,.22)" : "rgba(160,205,240,.45)"; D.rr(ctx, cx - jw / 2, rTop + 10, jw, rBot - rTop - 16, 6); ctx.fill();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; D.rr(ctx, cx - jw / 2, rTop + 10, jw, rBot - rTop - 16, 6); ctx.stroke();
      /* tube intérieur à boules */
      var nb = 4, bh2 = (rBot - rTop - 30) / nb;
      ctx.save(); ctx.beginPath(); ctx.moveTo(cx - rw * 0.32, rTop); ctx.lineTo(cx - rw * 0.32, rTop + 14);
      for (i = 0; i < nb; i++){ var yy0 = rTop + 14 + i * bh2; ctx.bezierCurveTo(cx - rw * 0.9, yy0 + bh2 * 0.15, cx - rw * 0.9, yy0 + bh2 * 0.85, cx - rw * 0.32, yy0 + bh2); }
      ctx.lineTo(cx - rw * 0.32, rBot + 8); ctx.lineTo(cx + rw * 0.32, rBot + 8);
      for (i = nb - 1; i >= 0; i--){ var yy1 = rTop + 14 + i * bh2; ctx.lineTo(cx + rw * 0.32, yy1 + bh2); ctx.bezierCurveTo(cx + rw * 0.9, yy1 + bh2 * 0.85, cx + rw * 0.9, yy1 + bh2 * 0.15, cx + rw * 0.32, yy1); }
      ctx.lineTo(cx + rw * 0.32, rTop); ctx.closePath();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.12)"; ctx.fill(); }); else { ctx.fillStyle = "rgba(250,252,255,.95)"; ctx.fill(); } ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      /* gouttes qui retombent (reflux) */
      if (running) for (i = 0; i < 5; i++){ var u = (st.T * 0.55 + i / 5) % 1, yd = rTop + 40 + u * (rBot - rTop - 30); ctx.fillStyle = dk ? "rgba(170,210,255,.85)" : "rgba(60,120,190,.65)"; ctx.beginPath(); ctx.ellipse(cx + Math.sin(i * 2.1) * rw * 0.12, yd, 2.2, 3.2, 0, 0, 6.2832); ctx.fill(); }
      /* tubulures d'eau : entrée en bas, sortie en haut */
      var tInY = rBot - 20, tOutY = rTop + 22, tx = cx + jw / 2;
      [[tInY, true], [tOutY, false]].forEach(function(tt){ ctx.fillStyle = dk ? "#3a4a62" : "#dfe6ef"; ctx.fillRect(tx, tt[0] - 4, 18, 8); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.strokeRect(tx, tt[0] - 4, 18, 8); });
      var wf = (st.T * 0.8) % 1;
      D.arrow(ctx, tx + 40, tInY, tx + 21, tInY, D.BLUE, 2, 7); D.arrow(ctx, tx + 21, tOutY, tx + 40, tOutY, D.BLUE, 2, 7);
      for (i = 0; i < 3; i++){ var yw = tInY - ((wf + i / 3) % 1) * (tInY - tOutY); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,180,255,.7)" : "rgba(26,95,168,.45)"; ctx.beginPath(); ctx.arc(cx + jw / 2 - 5, yw, 2, 0, 6.2832); ctx.fill(); }); }
      /* pince + noix */
      var pyC = (rTop + rBot) / 2;
      ctx.fillStyle = D.lin(ctx, 0, pyC - 3, 0, pyC + 3, [[0, "#b9c0c9"], [1, "#6c7682"]]); ctx.fillRect(rodX, pyC - 3, cx - jw / 2 - rodX, 6);
      D.box(ctx, rodX - 7, pyC - 8, 14, 16, "#8a929c", 3); D.box(ctx, cx - jw / 2 - 5, pyC - 9, 10, 18, "#c8372d", 3);
      /* chauffe-ballon : coque derrière, ballon, puis bord avant de la coque qui cache le fond du ballon */
      G.knob = SP.mantle(ctx, D, cx, yb, hw, hh, st.heat, st.T);
      var lvl = D.clamp(0.4 + 0.25 * (mh.value + 3.5 * mn.value) / (500 + 280), 0.42, 0.66), ly = fcy + R - 2 * R * lvl;
      var e = D.ease(st.p), oilH = (1 - e) * 2 * R * lvl * 0.4;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, fcy, R - 1.5, 0, 6.2832); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.10)"; ctx.fillRect(cx - R, fcy - R, 2 * R, 2 * R); }); else { ctx.fillStyle = "rgba(248,251,254,.9)"; ctx.fillRect(cx - R, fcy - R, 2 * R, 2 * R); }
      ctx.fillStyle = D.lin(ctx, 0, ly, 0, fcy + R, [[0, D.rgb([0.98 - 0.2 * (1 - e), 0.94 - 0.06 * (1 - e), 0.8 + 0.12 * (1 - e)])], [1, D.rgb([0.92 - 0.25 * (1 - e), 0.87 - 0.07 * (1 - e), 0.7 + 0.22 * (1 - e)])]]);
      ctx.fillRect(cx - R, ly, 2 * R, fcy + R - ly);
      if (oilH > 0.6){ ctx.fillStyle = "rgba(232,190,50,.92)"; ctx.fillRect(cx - R, ly, 2 * R, oilH); ctx.fillStyle = "rgba(150,110,20,.35)"; ctx.fillRect(cx - R, ly + oilH - 1, 2 * R, 1.5); }
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(cx - R, ly - 0.5, 2 * R, 1.5);
      [[-0.3, 0.6], [0.05, 0.66], [0.34, 0.58]].forEach(function(s){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#8a94a4" : "#7d8796"; ctx.beginPath(); ctx.ellipse(cx + s[0] * R, fcy + s[1] * R, 4, 3, s[0], 0, 6.2832); ctx.fill(); }); });
      if (st.heat > 0.02){ var nbb = Math.round(4 + st.heat * 10); for (i = 0; i < nbb; i++){ var ub = (st.T * (0.6 + st.heat) * (0.7 + (i % 4) * 0.12) + i / nbb) % 1, yb2 = fcy + R * 0.6 - ub * (fcy + R * 0.6 - ly), xb2 = cx + Math.sin(i * 1.9) * R * 0.6; ctx.strokeStyle = dk ? "rgba(230,240,255,.7)" : "rgba(60,80,110,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb2, yb2, 1.6 + (i % 3) * 0.6, 0, 6.2832); ctx.stroke(); } }
      ctx.restore();
      SP.flaskPath(ctx, cx, fcy, R, nw, neckTop); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      SP.shine(ctx, D, [[cx - R * 0.62, fcy - R * 0.45], [cx - R * 0.78, fcy - R * 0.05]]);
      G.knob = SP.front(ctx, D, cx, yb, hw, hh, st.heat, st.T);
      /* pince sur le col du ballon */
      var pyN = neckTop + (fcy - R - neckTop) * 0.45;
      ctx.fillStyle = D.lin(ctx, 0, pyN - 3, 0, pyN + 3, [[0, "#b9c0c9"], [1, "#6c7682"]]); ctx.fillRect(rodX, pyN - 3, cx - nw / 2 - 4 - rodX, 6);
      D.box(ctx, rodX - 7, pyN - 8, 14, 16, "#8a929c", 3); D.box(ctx, cx - nw / 2 - 7, pyN - 8, nw + 14, 16, "#c8372d", 4);
      /* raccord rodé ballon / réfrigérant */
      ctx.fillStyle = dk ? "#3a4a62" : "#e8edf3"; ctx.fillRect(cx - nw / 2 - 2, neckTop - 8, nw + 4, 12); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.strokeRect(cx - nw / 2 - 2, neckTop - 8, nw + 4, 12);
      /* étiquettes du montage */
      var lx = cx + jw / 2 + 46, roomR = mx0 + mw - 8 - lx;
      if (roomR > D.tw(ctx, "sortie d'eau", 11, 700) + 2){
        D.T(ctx, "eau froide", lx, tInY, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "sortie d'eau", lx, tOutY, {s:11, w:700, c:D.BLUE, a:"left"});
      } else {
        lx = cx + jw / 2 + 42; D.T(ctx, "eau", lx, tInY - 7, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "froide", lx, tInY + 7, {s:11, w:700, c:D.BLUE, a:"left"});
        D.T(ctx, "sortie", lx, tOutY - 7, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "d'eau", lx, tOutY + 7, {s:11, w:700, c:D.BLUE, a:"left"});
      }
      var labL = rodX - 10;
      var lab = [["réfrigérant", pyC - 30], ["à boules", pyC - 16]];
      if (cx - jw / 2 - 12 - (mx0 + 8) > 70){ lab.forEach(function(l){ D.T(ctx, l[0], cx - jw / 2 - 12, l[1], {s:11, w:700, c:D.MUT, a:"right"}); }); }
      D.T(ctx, "ballon", cx + R + 8, fcy - R * 0.45, {s:11, w:700, c:D.MUT, a:"left"});
      D.T(ctx, "chauffe-ballon", cx, yb + 9, {s:11, w:700, c:D.MUT});
      if (st.hint && st.heat > 0 && cx + hw / 2 + 8 + D.tw(ctx, "↻ tourne le bouton", 11, 700) < mx0 + mw - 4) D.T(ctx, "↻ tourne le bouton", cx + hw / 2 + 8, G.knob.y, {s:11, w:700, c:D.MUT, a:"left"});
      else if (st.hint && st.heat > 0) D.T(ctx, "↻ bouton", cx + hw / 2 + 6, G.knob.y + 14, {s:11, w:700, c:D.MUT, a:"left"});
      if (st.heat <= 0.02) D.tag(ctx, "chauffage coupé", cx, fcy - R * 0.2, {s:11, c:D.RED});
      /* ---- entités ---- */
      var ex, ey, ew, eh;
      if (true){ ex = 10; ey = sy + sh + 10; ew = W - 20; eh = mob ? 220 : 240; D.card(ctx, ex, ey, ew, eh); }
      else { ex = 10 + mw; ey = sy + 10; ew = W - 20 - mw - 10; eh = sh - 20; D.line(ctx, [[ex, ey + 6], [ex, ey + eh - 6]], "rgba(19,35,58,.1)", 1); }
      entities(ex, ey, ew, eh);
      /* ---- bas : équation et barres de quantité de matière ---- */
      var by = ey + eh + 10, bh = H - by - 10; D.card(ctx, 10, by, W - 20, bh);
      var eq = "triglycéride(l) + 3 HO⁻(aq) → glycérol(aq) + 3 RCOO⁻(aq)", fs = 13;
      while (fs > 11 && D.tw(ctx, eq, fs, 800) > W - 50) fs -= 0.5;
      if (D.tw(ctx, eq, fs, 800) > W - 40) eq = "triglycéride + 3 HO⁻ → glycérol + 3 RCOO⁻";
      D.T(ctx, eq, W / 2, by + 18, {s:fs, w:800, c:D.INK});
      var bars = [["trioléine", q.nh - q.x, q.nh, "#d9a520"], ["HO⁻", q.nn - 3 * q.x, q.nn, D.RED], ["savon", 3 * q.x, 3 * q.xm, D.BLUE], ["glycérol", q.x, q.xm, D.GREEN]];
      var nmax = Math.max(q.nh, q.nn, 3 * q.xm), bx0 = 26, bw0 = W - 52, slot = bw0 / 4, bwid = Math.min(46, slot * 0.36), base = by + bh - 22, top = by + 54, bhMax = base - top;
      D.line(ctx, [[bx0, base], [bx0 + bw0, base]], "rgba(19,35,58,.35)", 1.2);
      bars.forEach(function(b, j){
        var xc = bx0 + slot * (j + 0.5), h1 = b[1] / nmax * bhMax, h0 = b[2] / nmax * bhMax;
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = dk ? "rgba(170,185,210,.45)" : "rgba(120,132,150,.55)"; ctx.lineWidth = 1.2; ctx.strokeRect(xc - bwid / 2, base - h0, bwid, h0); ctx.restore();
        if (h1 > 0.3){ ctx.fillStyle = D.lin(ctx, xc - bwid / 2, 0, xc + bwid / 2, 0, [[0, D.shade(b[3], 0.15)], [1, D.shade(b[3], -0.15)]]); ctx.fillRect(xc - bwid / 2, base - h1, bwid, h1); }
        var yv = Math.max(top - 10, base - Math.max(h1, h0) - 10);
        D.T(ctx, SP.fx(b[1], 3) + " mol", xc, yv, {s:LS, w:800, c:D.INK, halo:dk ? null : "rgba(255,255,255,.9)"});
        if (h0 - h1 > 34){ var mt = "max " + SP.fx(b[2], 3); if (dk) D.raw(ctx, function(){ D.T(ctx, mt, xc, base - h0 + 11, {s:11, w:700, c:"#7d8aa0", halo:"#16243a", hw:5}); }); else D.T(ctx, mt, xc, base - h0 + 11, {s:11, w:700, c:"#9aa3ae", halo:"#ffffff", hw:5}); }
        D.T(ctx, b[0], xc, base + 11, {s:11, w:700, c:D.MUT});
      });
      /* lectures */
      ro.set(0, q.exact ? "aucun (proportions exactes à 2 % près)" : q.lim === "huile" ? "l'huile (trioléine)" : "la soude (HO⁻)");
      ro.set(1, SP.fx(q.xm, 3) + " mol"); ro.set(2, S.fmt(savF, 0) + " g (+ " + S.fmt(glyF, 0) + " g de glycérol)");
      ro.set(3, q.exact ? "rien (à 2 % près)" : oilF > 0.5 ? S.fmt(oilF, 0) + " g d'huile" : naF > 0.05 ? S.fmt(naF, 1) + " g de soude" : "rien");
      var cons = q.xm * MH + 3 * q.xm * MN;
      if (st.heat <= 0.02) nt.set("Chauffage coupé : à froid, la saponification est très lente. Tourne le bouton du chauffe-ballon.", "warn");
      else if (!q.exact && naF > 0.05) nt.set("Soude en excès : " + S.fmt(naF, 1) + " g restent libres, ce savon serait caustique. x_max = n(huile) = " + SP.fx(q.xm, 3) + " mol.", "warn");
      else if (!q.exact && oilF > 0.5) nt.set("Huile en excès : " + S.fmt(oilF, 0) + " g ne sont pas saponifiés. x_max = n(NaOH)/3 = " + SP.fx(q.xm, 3) + " mol.", "warn");
      else nt.set("Proportions exactes. Masse conservée : " + S.fmt(cons, 0) + " g de réactifs consommés → " + S.fmt(savF + glyF, 0) + " g de savon et de glycérol.", "ok");
      /* entités : un triglycéride, trois HO⁻ ; le cycle montre les trois liaisons ester coupées */
      function entities(x, y, w, h){
        D.T(ctx, "à l'échelle des entités", x + 14, y + 14, {s:LS, w:800, c:D.MUT, a:"left"});
        /* la vue suit l'avancement : la liaison ester j est coupée quand x/x_max passe (j + 1)/3 */
        var fin = st.p >= 1, e2 = D.ease(st.p), cutA = [], appA = [], nCut = 0;
        for (var jj = 0; jj < 3; jj++){ appA.push(D.ease(D.clamp((e2 - jj / 3) / 0.17, 0, 1))); cutA.push(D.ease(D.clamp((e2 - jj / 3 - 0.17) / 0.16, 0, 1))); if (cutA[jj] > 0.5) nCut++; }
        var tl0 = 70, s = Math.min(1.7, (w - 90) / 215, (h - 62) / 130), dy = Math.max(30 * s, Math.min(58 * s, (h - 58 - 50 * s) / 2)), gyA = y + 26 + dy + 22 * s, gyB = y + h - 30 - dy - 28 * s, gy = (gyA + gyB) / 2, rC = 6 * s + 1, rO = 5.6 * s + 1, BC = dk ? "#8a97aa" : "#7d8796";
        var tl = tl0 * s, bw = (48 + 40 + tl0 + 46) * s, gx = x + Math.max(16, (w - bw) / 2) + 6 * s, lw = Math.max(2.4, 2.2 * s);
        for (var j = 0; j < 3; j++){
          var yy = gy + (j - 1) * dy, cut = cutA[j], app = appA[j];
          var oX = gx + 20 * s, cxe = gx + 46 * s + cut * 40 * s, cye = yy + cut * (j - 1) * 4 * s;
          if (j < 2) D.line(ctx, [[gx, yy], [gx, yy + dy]], BC, lw);
          D.line(ctx, [[gx, yy], [oX, yy]], BC, lw);
          if (cut < 0.5) D.line(ctx, [[oX, yy], [cxe, cye]], BC, lw);
          /* chaîne grasse (C₁₇H₃₃) en zigzag */
          var pts = [[cxe, cye]], nz = 6; for (var z = 1; z <= nz; z++) pts.push([cxe + z * tl / nz, cye + (z % 2 ? -4.5 : 4.5) * s]);
          D.line(ctx, pts, dk ? "#e6c25a" : "#c9951b", Math.max(3, 2.6 * s));
          D.line(ctx, [[cxe - 2.2 * s, cye], [cxe - 2.2 * s, cye - 15 * s]], BC, lw * 0.7); D.line(ctx, [[cxe + 2.2 * s, cye], [cxe + 2.2 * s, cye - 15 * s]], BC, lw * 0.7);
          SP.atom(ctx, D, cxe, cye - 16 * s, rO, "#d63a2f");
          /* ion HO⁻ (avec son Na⁺) : attend sous la chaîne, puis se lie au carbone de l'ester */
          var hx = D.lerp(cxe + 34 * s, cxe, app), hy = D.lerp(yy + 21 * s, cye + 15 * s, app);
          if (cut > 0.5){ hx = cxe; hy = cye + 15 * s; }
          if (app > 0.9) D.line(ctx, [[cxe, cye], [hx, hy]], BC, lw);
          SP.atom(ctx, D, hx, hy, rO, "#d63a2f");
          if (cut <= 0.5) SP.atom(ctx, D, hx + 7 * s, hy + 3 * s, rO * 0.68, "#eef1f5");
          D.T(ctx, "−", hx - rO - 5, hy + 1, {s:Math.max(12, 9 * s), w:800, c:D.RED});
          var nax = cut > 0.5 ? cxe + 14 * s : hx + 18 * s, nay = cut > 0.5 ? cye + 20 * s : hy + 6 * s;
          SP.atom(ctx, D, nax, nay, 4.6 * s + 1, "#8a5cd6"); if (j === 2 || cut > 0.5 && j === 0) D.T(ctx, "Na⁺", nax + 6 * s + 4, nay, {s:LS, w:700, c:D.MUT, a:"left"});
          SP.atom(ctx, D, cxe, cye, rC, "#3b4452");
          SP.atom(ctx, D, gx, yy, rC, "#3b4452"); SP.atom(ctx, D, oX, yy, rO, "#d63a2f");
          if (cut > 0.5) SP.atom(ctx, D, oX + 6 * s, yy + 7 * s, rO * 0.68, "#eef1f5");
        }
        var mid = !fin && e2 > 0.02, lt = fin ? "les trois liaisons ester sont coupées" : mid ? "3 HO⁻ coupent les 3 liaisons ester (" + nCut + " / 3)" : "triglycéride + 3 HO⁻";
        D.T(ctx, lt, x + w / 2, y + h - 13, {s:LS, w:800, c:fin ? D.GREEN : mid ? D.RED : D.INK});
      }
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.heat > 0.02){ st.ent += dt * (0.6 + st.heat * 0.5);
        if (st.ph === "run"){ st.p += dt * st.heat * 1.25 / RUN; if (st.p >= 1){ st.p = 1; st.ph = "hold"; st.hold = 0; } }
        else { st.hold += dt; if (st.hold > 3.5) restart(); } }
      render();
    });
    lp.play();
  }
});

var ACI = [["méthan", 1], ["éthan", 2], ["propan", 3], ["butan", 4]];
var ALC = [["méthyle", 1, "méthanol"], ["éthyle", 2, "éthanol"], ["propyle", 3, "propan-1-ol"], ["butyle", 4, "butan-1-ol"], ["pentyle", 5, "pentan-1-ol"], ["octyle", 8, "octan-1-ol"]];
var ODEUR = {"4_1": "pomme / ananas", "4_2": "ananas", "4_5": "abricot", "2_5": "banane", "2_8": "orange", "1_2": "framboise", "2_2": "solvant fruité (dissolvant)"};
function fb(n, H, O){ return "C" + (n > 1 ? "<sub>" + n + "</sub>" : "") + "H" + (H > 1 ? "<sub>" + H + "</sub>" : "") + (O ? "O" + (O > 1 ? "<sub>" + O + "</sub>" : "") : ""); }
SFA.sim({
  id: "c6-c02-aromes", ch: "c02", tag: "Défi",
  titre: "Arômes d'esters : choisis l'acide et l'alcool",
  resume: "Combine un acide et un alcool : regarde l'ester se former en libérant une molécule d'eau, et sens l'arôme obtenu.",
  but: "Choisis l'acide et l'alcool, puis fais glisser « Réaction » : le OH de l'acide et le H de l'alcool partent sous forme d'eau, les deux morceaux se soudent. Lis le nom de l'ester et son odeur. Défi : fabrique l'ester d'un arôme demandé.",
  aRetenir: "Nom d'un ester : [acide → -oate] de [alcool → -yle] (éthanoate de pentyle). L'équation conserve les atomes : M(ester) = M(acide) + M(alcool) − 18 g/mol (l'eau formée). Beaucoup d'arômes de fruits sont des esters.",
  piege: "La pièce de l'alcool devient le « de … yle » et celle de l'acide le « …oate » : l'éthanoate de méthyle et le méthanoate d'éthyle sont deux esters différents. Odeurs : indications usuelles, la perception varie d'une personne à l'autre ; pour les couples non listés, l'odeur n'est pas retenue ici.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, H = window.C6;
    var ac = k.select("Acide carboxylique", ACI.map(function(a, i){ return [i, "acide " + a[0] + "oïque"]; }), 1);
    var al = k.select("Alcool", ALC.map(function(a, i){ return [i, a[2]]; }), 4);
    var rx = k.slider("Réaction", 0, 100, 1, 100, "%");
    var cib = k.select("Défi : arôme à fabriquer", [["", "— libre —"], ["banane", "banane"], ["ananas", "ananas"], ["orange", "orange"], ["abricot", "abricot"], ["framboise", "framboise"]], "");
    var ro = k.readouts(["Ester", "Formule brute", "Masse molaire", "Odeur"]);
    var nt = k.note("", "ok");
    var FRU = {banane: "#f2d444", ananas: "#e8b630", orange: "#f08a1c", abricot: "#f2a65a", framboise: "#c42a62", pomme: "#8cc63f"};
    k.button("▶ Animer", function(){ rx.set(0); go = true; lp.play(); }, true);
    var go = false, tt = 0, lp = k.loop(function(dt, t){ tt = t; if (go){ var v = rx.value + dt * 38; if (v >= 100){ v = 100; go = false; } rx.set(v); } k.redraw(); if (!go && tt > 0.3) lp.pause(); });
    function drawEster(cx, cy, na, nb, dx, alpha, t){
      /* alcool (ambre) – O – C(=O) – acide (rouge) sur une même ligne brisée */
      var M = nb + 1 + na, a = dx * 0.3, ctx = c.ctx, i, x0 = cx - dx * (M - 1) / 2;
      function X(j){ return x0 + j * dx; } function Y(j){ return cy + (j % 2 === 0 ? a : -a); }
      ctx.save(); ctx.globalAlpha = alpha;
      for (i = 0; i < M - 1; i++){ var col = i < nb - 1 ? P.amber : i === nb - 1 || i === nb ? P.green : P.red; S.draw.line(c, X(i), Y(i), X(i + 1), Y(i + 1), col, 3); }
      var cj = nb + 1, s = (cj % 2 === 0) ? 1 : -1;
      H.bond(c, X(cj), Y(cj), X(cj), Y(cj) + s * dx * 0.8, 2, P.red, 2.6); H.at(c, "O", X(cj), Y(cj) + s * (dx * 0.8 + 10), P.red);
      H.at(c, "O", X(nb), Y(nb), P.green, 15);
      ctx.restore();
      return {ox: X(nb), oy: Y(nb)};
    }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var A = ACI[ac.value], B = ALC[al.value], na = A[1], nb = B[1], ne = na + nb, f = rx.value / 100, ctx = c.ctx;
      var nom = A[0] + "oate de " + B[0], key = na + "_" + nb, od = ODEUR[key] || "peu caractéristique (non retenue)";
      var Ma = 14 * na + 32, Mb = 14 * nb + 18, Me = 14 * ne + 32;
      var dx = Math.min(34, (c.W - 40) / (Math.max(na, nb, ne + 1)));
      var rowY = [66, 148], ya = 1 - 0.7 * f, ye = 0.15 + 0.85 * f;
      /* réactifs */
      S.draw.label(c, "acide " + A[0] + "oïque · " + fb(na, 2 * na, 2).replace(/<sub>(\d+)<\/sub>/g, function(m, d){ return d.split("").map(function(z){ return "₀₁₂₃₄₅₆₇₈₉"[+z]; }).join(""); }), 14, 18, {color: P.red, align: "left"});
      var sk = H.skel(c, {n: na, p: 1, form: "oic", x: c.W / 2, y: rowY[0], dx: dx, alpha: ya, col: P.red});
      S.draw.text(c, "+", 24, 104, {size: 24, color: P.grey});
      S.draw.label(c, B[2] + " · " + fb(nb, 2 * nb + 2, 1).replace(/<sub>(\d+)<\/sub>/g, function(m, d){ return d.split("").map(function(z){ return "₀₁₂₃₄₅₆₇₈₉"[+z]; }).join(""); }), 14, 124, {color: P.amber, align: "left"});
      H.skel(c, {n: nb, p: 1, form: "ol", x: c.W / 2, y: rowY[1] + 6, dx: dx, alpha: ya, col: P.amber});
      /* flèche d'équilibre */
      S.draw.text(c, "⇌", c.W / 2, 218, {size: 28, color: P.ink});
      S.draw.text(c, "H⁺ (catalyseur)", c.W / 2 + 34, 218, {size: 11, color: P.grey, align: "left"});
      /* ester */
      var by = 300; S.draw.label(c, "ester : " + nom, 14, 246, {color: P.green, align: "left"});
      var es = drawEster(c.W / 2 - (f > 0 ? 18 : 0), by, na, nb, dx, ye, f);
      /* eau libérée */
      var wx = c.W - 62, wy = by + 52 - 34 * f;
      ctx.save(); ctx.globalAlpha = f; H.ball(c, wx - 11, wy, 7, "H", ""); H.ball(c, wx + 11, wy, 7, "H", ""); H.ball(c, wx, wy - 5, 11, "O", "O", {size: 11}); ctx.restore();
      S.draw.text(c, "H₂O", wx, wy + 22, {size: 12, color: P.teal, weight: 800, });
      /* zones qui partent : OH de l'acide et H de l'alcool */
      if (f < 0.98){
        ctx.save(); ctx.setLineDash([4, 3]); ctx.lineWidth = 2; ctx.strokeStyle = P.teal;
        var oy = sk.fy + 1 * (dx * 0.82) + 11; ctx.globalAlpha = 1 - f; ctx.beginPath(); ctx.ellipse(sk.fx, oy, 20, 13, 0, 0, 7); ctx.stroke();
        var hx = c.W / 2 + (nb % 2 === 1 ? 0 : 0); ctx.beginPath(); ctx.ellipse(c.W / 2 - dx * (nb - 1) / 2, rowY[1] + 6 + dx * 0.3 + dx * 0.82 + 11, 20, 13, 0, 0, 7); ctx.stroke(); ctx.restore();
      }
      S.draw.text(c, f < 0.5 ? "Le –OH de l'acide et le H de l'alcool partent en eau…" : "…les deux morceaux se soudent : liaison ester –COO–", c.W / 2, by + 78, {size: 12, color: P.teal, weight: 700});
      /* arôme */
      var fr = (ODEUR[key] || "").split(" ")[0].replace("solvant", ""), fcol = FRU[fr] || "#d0d6df";
      var sx = c.W / 2, sy = c.H - 30;
      ctx.save(); H.ball(c, sx - 74, sy, 14, fcol, ""); ctx.restore();
      S.draw.text(c, ODEUR[key] ? "arôme : " + ODEUR[key] : "arôme : peu caractéristique", sx - 52, sy, {size: 13, color: P.ink, align: "left", weight: 800});
      ro.set(0, nom); ro.set(1, fb(ne, 2 * ne, 2)); ro.set(2, Me + " g/mol"); ro.set(3, od);
      if (cib.value){
        if (ODEUR[key] && ODEUR[key].indexOf(cib.value) >= 0) nt.set("Réussi : " + nom + " sent la " + cib.value + ". Bilan des masses : " + (Ma + Mb) + " = " + Me + " + 18. Quelle serait l'équation de sa formation ?", "ok");
        else nt.set("Pas encore : « " + nom + " » → " + od + ". Essaie une autre combinaison.", "warn");
      } else nt.set("Bilan des masses : " + (Ma + Mb) + " g/mol = " + Me + " + 18. Choisis un arôme dans le défi, ou explore librement.", "ok");
    });
  }
});
})();
