/* Chapitre 4 · Acides et bases : couples, Ka et pH */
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
var KW = 1e-14;
function bis(f, lo, hi){ /* racine de f (croissante en h) par dichotomie en échelle log, h dans [1e-15, 20] */
  var a = Math.log(lo), b = Math.log(hi), m, i;
  for (i = 0; i < 80; i++){ m = (a + b) / 2; if (f(Math.exp(m)) > 0) b = m; else a = m; }
  return Math.exp((a + b) / 2);
}
/* acide HA (pKa) de concentration c : h = [HA-] ... électroneutralité h = Kw/h + c·Ka/(Ka+h) */
function phAcide(pKa, c){ var Ka = Math.pow(10, -pKa); return -Math.log10(bis(function(h){ return h - KW / h - c * Ka / (Ka + h); }, 1e-15, 20)); }
/* base B de couple BH+/B (pKa) de concentration c : h + c·h/(Ka+h) = Kw/h */
function phBase(pKa, c){ var Ka = Math.pow(10, -pKa); return -Math.log10(bis(function(h){ return h + c * h / (Ka + h) - KW / h; }, 1e-15, 20)); }
var ACI = [
  {nom: "HCl (acide fort)", pKa: -7, f: "HCl", b: "Cl⁻"},
  {nom: "HNO₃ (acide fort)", pKa: -1.4, f: "HNO₃", b: "NO₃⁻"},
  {nom: "Acide méthanoïque, pKa 3,75", pKa: 3.75, f: "HCOOH", b: "HCOO⁻"},
  {nom: "Acide fluorhydrique, pKa 3,17", pKa: 3.17, f: "HF", b: "F⁻"},
  {nom: "Acide éthanoïque, pKa 4,76", pKa: 4.76, f: "CH₃COOH", b: "CH₃COO⁻"},
  {nom: "Ion ammonium, pKa 9,25", pKa: 9.25, f: "NH₄⁺", b: "NH₃"},
  {nom: "Acide cyanhydrique, pKa 9,21", pKa: 9.21, f: "HCN", b: "CN⁻"}
];
function pct(a){ var v = a * 100; return v < 0.01 && v > 0 ? S_sci(v) + " %" : null; }
function S_sci(v){ return window.SFA.sci(v, 1); }
SFA.sim({
  id: "c6-c04-dissociation", ch: "c04", tag: "Classique",
  titre: "Dans le bécher : acide fort ou acide faible ?",
  resume: "Même concentration, deux acides : combien de molécules ont cédé leur proton ? Lis le pH et le taux de dissociation.",
  but: "Choisis un acide et dilue-le (curseur de pc = −log c ou bouton ×10). Regarde la part de molécules dissociées (ions rouge et bleu qui apparaissent et disparaissent) et compare le pH à celui d'un acide fort.",
  aRetenir: "Un acide fort est totalement dissocié (HA + H₂O → A⁻ + H₃O⁺). Un acide faible l'est partiellement : HA + H₂O ⇌ A⁻ + H₃O⁺, avec un taux α = [A⁻]/c qui augmente quand on dilue. La force d'un acide (pKa) n'a rien à voir avec sa concentration.",
  piege: "Fort ou faible ne veut pas dire concentré ou dilué. Un acide faible concentré peut être très dangereux, un acide fort très dilué est inoffensif. Et pour un acide faible, pH ≠ −log c.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, H = window.C6, N = 110, tt = 0;
    var ac = k.select("Acide", ACI.map(function(a, j){ return [j, a.nom]; }), 4);
    var pc = k.slider("pc (c = 10^−pc mol/L)", 0, 4, 0.1, 1, "");
    k.button("Diluer ×10", function(){ pc.set(Math.min(4, pc.value + 1)); }, true); k.button("Concentrer ×10", function(){ pc.set(Math.max(0, pc.value - 1)); });
    var ro = k.readouts(["Concentration c", "pH", "Taux de dissociation α", "pH d'un acide fort"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var a = ACI[ac.value], cc = Math.pow(10, -pc.value), ph = phAcide(a.pKa, cc), h = Math.pow(10, -ph), Ka = Math.pow(10, -a.pKa), ctx = c.ctx, i;
      var alpha = Math.min(1, Ka / (Ka + h)), phF = Math.max(0, -Math.log10(cc));
      var bx = 12, by = 46, bw = c.W - 24, bh = 196, nd = 0;
      ctx.save(); S.draw.rrect(c, bx, by, bw, bh, 12); var g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, "#e7f1fb"); g.addColorStop(1, "#cfe2f5"); ctx.fillStyle = g; ctx.fill(); ctx.clip();
      for (i = 0; i < N; i++){
        var p = H.wander(i, tt, 0.8), x = bx + 14 + p[0] * (bw - 28), y = by + 14 + p[1] * (bh - 28);
        var diss = ((tt * 0.33 + H.rnd(i, 9)) % 1) < alpha;
        if (!diss){
          ctx.fillStyle = "#8793a3"; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); ctx.fillStyle = "#f4f6fa"; ctx.beginPath(); ctx.arc(x + 7, y - 6, 4, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.25)"; ctx.lineWidth = 1; ctx.stroke();
        } else {
          nd++; var q = H.wander(300 + i, tt, 1.1), x2 = bx + 14 + q[0] * (bw - 28), y2 = by + 14 + q[1] * (bh - 28);
          ctx.fillStyle = P.red; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); S.draw.line(c, x - 4, y, x + 4, y, "#fff", 2);
          ctx.fillStyle = P.blue; ctx.beginPath(); ctx.arc(x2, y2, 6.5, 0, 7); ctx.fill(); S.draw.line(c, x2 - 3.5, y2, x2 + 3.5, y2, "#fff", 2); S.draw.line(c, x2, y2 - 3.5, x2, y2 + 3.5, "#fff", 2);
        }
      }
      ctx.restore(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; S.draw.rrect(c, bx, by, bw, bh, 12); ctx.stroke();
      /* légende */
      var lg = [["#8793a3", a.f], [P.red, a.b], [P.blue, "H₃O⁺"]];
      lg.forEach(function(it, j){ var lx = 14 + j * (c.W - 28) / 3; S.draw.dot(c, lx + 7, 22, 7, it[0]); S.draw.text(c, it[1], lx + 20, 22, {size: 13, align: "left", math: true, weight: 800}); });
      S.draw.text(c, "échantillon de " + N + " molécules (la dissociation va et vient)", c.W / 2, by + bh + 14, {size: 11, color: P.grey});
      /* pH-mètre et échelle de pH */
      S.draw.display(c, S.fmt(ph, 2), 76, by + bh + 64, {w: 118, h: 58, caption: "pH de la solution", size: 24});
      S.draw.text(c, "α ≈ " + (alpha > 0.995 ? "100 %" : alpha < 0.0095 ? S.fmt(alpha * 100, 2) + " %" : S.fmt(alpha * 100, 1) + " %"), 76, by + bh + 108, {size: 12.5, color: P.ink, weight: 800});
      var sx0 = 150, sx1 = c.W - 20, sy = by + bh + 70;
      for (i = 0; i < 70; i++){ ctx.fillStyle = H.phColor(i / 5); ctx.fillRect(sx0 + (sx1 - sx0) * i / 70, sy, (sx1 - sx0) / 70 + 1, 14); }
      S.draw.text(c, "0", sx0, sy + 26, {size: 10.5, color: P.grey}); S.draw.text(c, "7", sx0 + (sx1 - sx0) / 2, sy + 26, {size: 10.5, color: P.grey}); S.draw.text(c, "14", sx1, sy + 26, {size: 10.5, color: P.grey});
      var px = function(v){ return sx0 + (sx1 - sx0) * Math.max(0, Math.min(14, v)) / 14; };
      S.draw.dot(c, px(ph), sy + 7, 8, "#fff"); S.draw.dot(c, px(ph), sy + 7, 5, P.ink);
      S.draw.label(c, "ta solution " + S.fmt(ph, 2), Math.max(sx0 + 46, Math.min(sx1 - 46, px(ph))), sy - 12, {color: P.ink, size: 11});
      if (alpha < 0.995){ var tx = px(phF); ctx.save(); ctx.fillStyle = P.amber; ctx.beginPath(); ctx.moveTo(tx, sy + 17); ctx.lineTo(tx - 6, sy + 30); ctx.lineTo(tx + 6, sy + 30); ctx.closePath(); ctx.fill(); ctx.restore();
        S.draw.label(c, "acide fort : " + S.fmt(phF, 2), Math.max(sx0 + 56, Math.min(sx1 - 56, tx)), sy + 44, {color: P.amber, size: 11}); }
      ro.set(0, S.sci(cc, 2) + " mol/L"); ro.set(1, S.fmt(ph, 2)); ro.set(2, alpha > 0.995 ? "≈ 100 % (fort)" : pct(alpha) || (S.fmt(alpha * 100, alpha < 0.1 ? 2 : 1) + " %")); ro.set(3, S.fmt(phF, 2));
      if (alpha > 0.995) nt.set("Acide fort : toutes les molécules sont dissociées, pH = −log c.", "ok");
      else if (alpha < 0.03) nt.set("Acide faible très peu dissocié : sur " + N + " molécules, il en apparaît seulement " + S.fmt(alpha * N, 1) + " en moyenne (α ≈ " + (pct(alpha) || (S.fmt(alpha * 100, 2) + " %")) + "). Le pH (" + S.fmt(ph, 2) + ") est bien plus élevé que celui d'un acide fort de même concentration (" + S.fmt(phF, 2) + ").", "warn");
      else nt.set("Acide faible : le pH (" + S.fmt(ph, 2) + ") est plus élevé que celui d'un acide fort de même concentration (" + S.fmt(phF, 2) + ").", "ok");
    });
  }
});

SFA.sim({
  id: "c6-c04-calcul-ph", ch: "c04", tag: "Graphes",
  titre: "Calculer un pH : formule approchée ou calcul exact ?",
  resume: "Trace le pH en fonction de la dilution et compare le calcul exact aux formules pH = −log c et pH = ½(pKa − log c).",
  but: "Choisis acide ou base, règle le pKa et le pc (c = 10^−pc). Observe où chaque formule approchée colle à la courbe exacte.",
  aRetenir: "Acide fort : pH = −log c. Acide faible (peu dissocié, α < 5 %) : pH ≈ ½(pKa − log c). Base forte : pH = 14 − pc ; base faible : pH ≈ 7 + ½(pKa − pc). Ces formules ne valent que dans leur domaine : très dilué, l'eau impose son pH de 7 à 25 °C.",
  piege: "Un acide, même fort, ne peut pas donner un pH supérieur à 7 en solution diluée : à c = 10⁻⁸ mol/L, le pH de HCl vaut environ 6,98 et non 8. Et la formule de l'acide faible échoue quand l'acide est trop dilué ou trop fort.",
  build: function(k, S){
    var c = k.canvas(330), P = S.draw.palette;
    var ty = k.seg("Type", [["a", "Acide"], ["b", "Base"]], "a");
    var pk = k.slider("pKa du couple", -1, 13, 0.25, 4.75, "");
    var pc = k.slider("pc (c = 10^−pc mol/L)", 0, 6, 0.1, 1, "");
    var ro = k.readouts(["pH exact", "Formule approchée", "Écart", "Taux α (acide) ou β (base)"]);
    var nt = k.note("", "ok");
    c.pointer(function(type, pp){ if (type === "move" || type === "up" || !c._ax) return; pc.set(Math.round(Math.max(0, Math.min(6, c._ax.ix(pp.x))) * 10) / 10); k.redraw(); });
    function exact(p, q){ return ty.value === "a" ? phAcide(p, Math.pow(10, -q)) : phBase(p, Math.pow(10, -q)); }
    function faible(p, q){ return ty.value === "a" ? Math.max(0, 0.5 * (p + q)) : Math.min(14, 7 + 0.5 * (p - q)); }
    function fort(q){ return ty.value === "a" ? q : 14 - q; }
    k.draw(function(){
      c.clear();
      var ax = S.draw.axes(c, {x0: 0, x1: 6, y0: 0, y1: 14, stepX: 1, stepY: 2, xl: "pc = −log c", yl: "pH"}); c._ax = ax;
      S.draw.fn(c, ax, function(x){ return fort(x); }, P.amber, 2, [6, 4]);
      S.draw.fn(c, ax, function(x){ return faible(pk.value, x); }, P.violet, 2, [2, 4]);
      S.draw.fn(c, ax, function(x){ return exact(pk.value, x); }, P.green, 3);
      var ph = exact(pk.value, pc.value), cc = Math.pow(10, -pc.value), h = Math.pow(10, -ph), Ka = Math.pow(10, -pk.value);
      S.draw.dot(c, ax.X(pc.value), ax.Y(ph), 6, P.green);
      S.draw.legend(c, [[P.green, "exact"], [P.amber, ty.value === "a" ? "acide fort : pH = −log c" : "base forte : pH = 14 − pc", true], [P.violet, "formule du faible", true]], ax.L + 8, ty.value === "a" ? ax.T + 6 : ax.B - 62, {});
      var al = ty.value === "a" ? Ka / (Ka + h) : h / (Ka + h);
      var ap = faible(pk.value, pc.value), usable = ty.value === "a" ? (al < 0.05 && ph < 6.5) : (al < 0.05 && ph > 7.5);
      ro.set(0, S.fmt(ph, 2)); ro.set(1, S.fmt(ap, 2)); ro.set(2, S.fmt(Math.abs(ph - ap), 2)); ro.set(3, S.fmt(al * 100, al < 0.1 ? 2 : 0) + " %");
      var strong = ty.value === "a" ? pk.value < 0 : false;
      nt.set(usable ? "La formule du faible est valable ici (écart faible)." : "La formule du faible n'est pas valable ici : taux > 5 % ou solution trop diluée.", usable ? "ok" : "warn");
    });
  }
});

var SYS = [
  {nom: "Acide éthanoïque / ion éthanoate", pk: [4.76], sp: ["CH₃COOH", "CH₃COO⁻"]},
  {nom: "Ion ammonium / ammoniac", pk: [9.25], sp: ["NH₄⁺", "NH₃"]},
  {nom: "Acide fluorhydrique / ion fluorure", pk: [3.17], sp: ["HF", "F⁻"]},
  {nom: "Dioxyde de carbone dissous (H₂CO₃, HCO₃⁻, CO₃²⁻)", pk: [6.35, 10.33], sp: ["H₂CO₃", "HCO₃⁻", "CO₃²⁻"]},
  {nom: "Acide phosphorique (3 acidités)", pk: [2.15, 7.20, 12.35], sp: ["H₃PO₄", "H₂PO₄⁻", "HPO₄²⁻", "PO₄³⁻"]}
];
function fractions(pk, pH){
  var t = [1], i, s = 1, cum = 0;
  for (i = 0; i < pk.length; i++){ cum += pk[i]; t.push(Math.pow(10, (i + 1) * pH - cum)); }
  /* t_j = 10^(j pH − Σ pKa) ; pH petit : forme la plus protonée (j = 0) */
  var out = []; s = 0; for (i = 0; i < t.length; i++){ s += t[i]; }
  /* t_j ∝ [forme avec j protons perdus] */
  for (i = 0; i < t.length; i++) out.push(t[i] / s);
  return out;
}
SFA.sim({
  id: "c6-c04-predominance", ch: "c04", tag: "Graphes",
  titre: "Diagramme de prédominance : quelle forme domine à ce pH ?",
  resume: "Fais glisser le pH et vois la forme acide ou basique qui prédomine ; essaie les espèces à plusieurs acidités.",
  but: "Choisis un couple (ou un polyacide) puis déplace le pH (curseur ou en glissant sur le graphique). Repère les croisements à pH = pKa.",
  aRetenir: "pH < pKa : la forme acide prédomine. pH > pKa : la forme basique prédomine. pH = pKa : les deux formes sont à parts égales. Pour [A⁻]/[HA] = 10^(pH − pKa) : un pH d'une unité au-dessus du pKa donne 10 fois plus de base que d'acide. Un ampholyte (comme HCO₃⁻) est à la fois base d'un couple et acide d'un autre.",
  piege: "« Prédominer » ne veut pas dire « être seul » : à pH = pKa + 1, il reste encore 9 % de forme acide. Et un polyacide a un pKa par acidité : le diagramme se découpe en plusieurs zones.",
  build: function(k, S){
    var c = k.canvas(400), P = S.draw.palette, cols = [P.red, P.amber, P.green, P.acc];
    var sy = k.select("Espèce", SYS.map(function(s, i){ return [i, s.nom]; }), 0);
    var ph = k.slider("pH", 0, 14, 0.1, 4.8, "");
    var ro = k.readouts(["Forme prédominante", "Fractions"]);
    var nt = k.note("", "ok");
    c.pointer(function(t, p){ if (t === "move" || t === "up") return; var ax = c._ax; if (!ax) return; var v = Math.max(0, Math.min(14, ax.ix(p.x))); ph.set(Math.round(v * 10) / 10); k.redraw(); });
    k.draw(function(){
      c.clear();
      var s = SYS[sy.value], H = window.C6, frT = fractions(s.pk, ph.value), ctxT = c.ctx, xb = 14, wb = c.W - 28;
      H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      S.draw.text(c, "Composition à pH = " + S.fmt(ph.value, 1), 14, 14, {size: 12.5, color: P.ink, align: "left", weight: 800});
      ctxT.save(); S.draw.rrect(c, xb, 28, wb, 30, 10); ctxT.clip();
      frT.forEach(function(f, j){ ctxT.fillStyle = cols[j]; ctxT.fillRect(xb, 28, wb * f + 0.5, 30); if (f > 0.09){ S.draw.text(c, s.sp[j] + " " + S.fmt(f * 100, 0) + " %", xb + wb * f / 2, 43, {size: 11.5, color: "#fff", weight: 800, math: true}); } xb += wb * f; });
      ctxT.restore();
      var ax = S.draw.axes(c, {x0: 0, x1: 14, y0: 0, y1: 1.05, stepX: 2, stepY: 0.25, xl: "pH", yl: "fraction", t: 76}); c._ax = ax;
      var j;
      for (j = 0; j < s.sp.length; j++){ (function(jj){ S.draw.fn(c, ax, function(x){ return fractions(s.pk, x)[jj]; }, cols[jj], 2.6); })(j); }
      s.pk.forEach(function(p, i){ S.draw.line(c, ax.X(p), ax.T, ax.X(p), ax.B, P.light, 1.2, [4, 3]); S.draw.text(c, "pKa " + S.fmt(p, 2), ax.X(p) + 4, ax.T + 28 + i * 14, {size: 12, color: P.grey, align: "left"}); });
      S.draw.line(c, ax.X(ph.value), ax.T, ax.X(ph.value), ax.B, P.ink, 1.8);
      var fr = fractions(s.pk, ph.value), best = 0;
      fr.forEach(function(f, i){ if (f > fr[best]) best = i; S.draw.dot(c, ax.X(ph.value), ax.Y(f), 5, cols[i]); });
      var bx = ax.L, bw = ax.R - ax.L, yb = ax.B - 6, i2, x0 = 0, bounds = [0].concat(s.pk, [14]);
      for (i2 = 0; i2 < s.sp.length; i2++){
        S.draw.text(c, s.sp[i2], ax.X((bounds[i2] + bounds[i2 + 1]) / 2), ax.Y(0.5 + (i2 % 2) * 0.12), {size: 14, color: cols[i2]});
      }
      ro.set(0, s.sp[best]); ro.set(1, s.sp.map(function(n, i){ return n + " " + S.fmt(fr[i] * 100, 0) + " %"; }).join(" · "));
      var near = s.pk.filter(function(p){ return Math.abs(p - ph.value) < 0.06; });
      nt.set(near.length ? "pH ≈ pKa : les deux formes sont à parts à peu près égales (≈ 50 % / 50 %)." : "Rapport entre formes voisines : 10<sup>|pH − pKa|</sup> en faveur de la forme prédominante.", "ok");
    });
  }
});

var ANT = [
  {nom: "Carbonate de calcium CaCO₃", M: 100, z: 2},
  {nom: "Hydroxyde de magnésium Mg(OH)₂", M: 58, z: 2},
  {nom: "Hydrogénocarbonate de sodium NaHCO₃", M: 84, z: 1},
  {nom: "Hydroxyde d'aluminium Al(OH)₃", M: 78, z: 3}
];
/* ---------- antiacide : comprimé dans un bécher d'acide, suivi pH-métrique (refonte lot K, 13/12/2026) ---------- */
var ANTX = [
  {f:"CaCO_3", cat:"Ca²⁺", eq:"CaCO_3(s) + 2 H_{3}O⁺(aq) → Ca²⁺(aq) + CO_2(g) + 3 H_{2}O(l)", eqc:"CaCO_3 + 2 H_{3}O⁺ → Ca²⁺ + CO_2 + 3 H_{2}O", gaz:true, col:"#1a5fa8"},
  {f:"Mg(OH)_2", cat:"Mg²⁺", eq:"Mg(OH)_2(s) + 2 H_{3}O⁺(aq) → Mg²⁺(aq) + 4 H_{2}O(l)", eqc:"Mg(OH)_2 + 2 H_{3}O⁺ → Mg²⁺ + 4 H_{2}O", gaz:false, col:"#0f7a5c"},
  {f:"NaHCO_3", cat:"Na⁺", eq:"NaHCO_3(s) + H_{3}O⁺(aq) → Na⁺(aq) + CO_2(g) + 2 H_{2}O(l)", eqc:"NaHCO_3 + H_{3}O⁺ → Na⁺ + CO_2 + 2 H_{2}O", gaz:true, col:"#e08a1e"},
  {f:"Al(OH)_3", cat:"Al³⁺", eq:"Al(OH)_3(s) + 3 H_{3}O⁺(aq) → Al³⁺(aq) + 6 H_{2}O(l)", eqc:"Al(OH)_3 + 3 H_{3}O⁺ → Al³⁺ + 6 H_{2}O", gaz:false, col:"#6236c4"}
];
var BKR = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  /* bécher : corps droit, bec verseur, graduations ; renvoie le niveau du liquide */
  X.draw = function(ctx, D, x, y, w, h, lvl, fill, inside){
    var ly = y + h - h * lvl, dk = D.dk(ctx);
    D.shadow(ctx, x + w / 2, y + h + 3, w * 0.55, 5, 0.22);
    ctx.save(); D.rr(ctx, x + 1, y, w - 2, h - 1, 7); ctx.clip();
    if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(x, y, w, h); }); else { ctx.fillStyle = "rgba(248,251,254,.55)"; ctx.fillRect(x, y, w, h); }
    ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly);
    ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(x, ly - 0.5, w, 1.5);
    if (inside) inside(ly);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 6, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 8); ctx.quadraticCurveTo(x, y + h, x + 8, y + h); ctx.lineTo(x + w - 8, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 8); ctx.lineTo(x + w, y);
    ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
    for (var i = 1; i <= 4; i++){ var gy = y + h - i * h / 5.2; D.line(ctx, [[x + 6, gy], [x + (i % 2 ? 14 : 20), gy]], "rgba(19,35,58,.35)", 1); }
    X.shine(ctx, D, [[x + w - 9, y + 12], [x + w - 9, y + h - 16]]);
    return ly;
  };
  return X;
})();
SFA.sim({
  id: "c6-c04-antiacide", ch: "c04", tag: "Dans la vraie vie",
  titre: "Acide gastrique et antiacide : combien de comprimés ?",
  resume: "Un comprimé d'antiacide tombe dans un bécher d'acide chlorhydrique (le modèle de l'estomac) : il consomme les ions oxonium et le pH-mètre voit le pH remonter. Quatre antiacides à comparer.",
  but: "Regarde le comprimé se dissoudre : les ions H₃O⁺ disparaissent dans la loupe (un cation de l'antiacide, Ca²⁺, Mg²⁺…, apparaît à leur place) et la courbe du suivi pH-métrique monte. Attrape le comprimé pour le lâcher toi-même dans le bécher. Change d'antiacide ou de masse : les autres courbes restent en fond pour comparer.",
  aRetenir: "Un antiacide contient une base (CO₃²⁻, HCO₃⁻, HO⁻) qui capte des ions oxonium H₃O⁺ de l'acide. Pour que la solution reste neutre, chaque fois que z ions H₃O⁺ sont consommés, un cation (Ca²⁺, Mg²⁺, Na⁺, Al³⁺) passe en solution. Chaque entité d'antiacide consomme z ions H₃O⁺ (CaCO₃ : 2, Mg(OH)₂ : 2, NaHCO₃ : 1, Al(OH)₃ : 3), donc n(H₃O⁺) consommés = z × m/M. Il reste n = n₀ − z·m/M ions H₃O⁺ et pH = −log([H₃O⁺]/c°). Par gramme, Al(OH)₃ puis Mg(OH)₂ neutralisent le plus.",
  piege: "Neutraliser tout l'acide n'est pas le but : l'estomac a besoin d'un pH acide pour digérer. Le pH remonte lentement au début parce qu'il suit le logarithme de [H₃O⁺] : consommer la moitié des ions ne fait gagner que 0,3. Modèle simplifié : 300 mL d'acide chlorhydrique à pH 1,5, volume constant, CO₂ dégagé, pas de renouvellement de l'acide ; le pH n'est plus calculé au-delà de 3.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true});
    var V = 0.3, PH0 = 1.5, NH0 = Math.pow(10, -PH0) * V * 1000, XM = 900;   /* mmol */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 340 + 10 + 166 + 10 : 10 + 64 + 10 + 320 + 10 + 200 + 10; });
    function stop(){ demo.stop(); }
    var an = k.select("Antiacide", ANT.map(function(a, i){ return [i, a.nom]; }), 0, function(){ stop(); restart(); });
    var m = k.slider("Masse d'antiacide", 50, 900, 10, 250, "mg", function(){ stop(); restart(); });
    var demo = D.demo(k, function(){ restart(); });
    var ro = k.readouts(["n(H₃O⁺) au départ", "H₃O⁺ consommés", "pH final", "H₃O⁺ consommés par gramme"]);
    var nt = k.note("", "");
    var st = {T:0, ph:"wait", t:0, d:0, drag:null, tab:null, hint:true, tried:{}}, G = {};
    function restart(){ st.ph = "wait"; st.t = 0; st.d = 0; st.tab = null; }
    function pH(a, mg){ var nl = NH0 - a.z * mg / a.M; if (nl <= 0) return null; var p = -Math.log10(nl / 1000 / V); return p > 3 ? null : p; }
    function fx(v, d){ return v.toFixed(d).replace(".", ","); }
    c.pointer(function(type, pt){
      var tb = G.tab, on = tb && Math.hypot(pt.x - tb[0], pt.y - tb[1]) < tb[2] + 10 && (st.ph === "wait" || st.ph === "fall");
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; st.hint = false; st.ph = "wait"; st.t = 0; st.tab = [pt.x, pt.y]; }
      if (type === "drag" && st.drag){ st.tab = [pt.x, pt.y]; render(); }
      if (type === "up" && st.drag){ st.drag = false; var g = G.bk;
        if (pt.x > g.x && pt.x < g.x + g.w && pt.y < g.ly + 10){ st.ph = "fall"; st.t = 0; st.fall0 = [D.clamp(pt.x, g.x + 18, g.x + g.w - 18), pt.y]; }
        else { st.tab = null; } }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, ai = +an.value, a = ANT[ai], ax = ANTX[ai];
      var md = m.value * st.d, cons = Math.min(NH0, a.z * md / a.M), p = pH(a, md), pF = pH(a, m.value), consF = Math.min(NH0, a.z * m.value / a.M);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = p === null ? "pH > 3" : "pH = " + fx(p, 2);
      var pc = S.fmt(cons / NH0 * 100, 0) + " %", small = S.fmt(md, 0) + " mg dissous : " + fx(cons, 2) + " mmol de H_{3}O⁺ consommés sur " + fx(NH0, 2) + " (" + pc + ")";
      if (D.tw(ctx, small, 13, 600) > W - 50) small = fx(cons, 2) + " mmol de H_{3}O⁺ consommés sur " + fx(NH0, 2) + " (" + pc + ")";
      if (D.tw(ctx, small, 11.5, 600) > W - 44) small = fx(cons, 2) + " mmol de H_{3}O⁺ consommés (" + pc + ")";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = "antiacide : " + ax.f; if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 >= W) rt = ax.f;
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.GREEN});
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = mob ? 340 : 320; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bw = Math.min(190, (W - 20) * 0.4), bh = Math.min(bw * 0.95, sh - 112), bx = 10 + (W - 20) * 0.3 - bw / 2, by = sy + sh - 16 - 38 - bh;
      /* agitateur magnétique */
      var aw = Math.max(bw + 30, 150), ax0 = bx + bw / 2 - aw / 2, ay = by + bh + 4;
      D.shadow(ctx, ax0 + aw / 2, ay + 38, aw * 0.55, 5, 0.22); D.box(ctx, ax0, ay, aw, 34, "#e6eaf0", 8);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a4252" : "#cfd6df"; D.rr(ctx, ax0 + 6, ay + 3, aw - 12, 5, 2); ctx.fill(); });
      [[0.08, ""], [0.92, ""]].forEach(function(q){ var kx = ax0 + aw * q[0], ky = ay + 21; ctx.fillStyle = D.rad(ctx, kx - 2, ky - 2, 1, 8, [[0, "#ffffff"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 6.5, 0, 6.2832); ctx.fill(); });
      D.T(ctx, "agitateur magnétique", ax0 + aw / 2, ay + 21, {s:11, w:700, c:D.MUT});
      /* bécher + liquide */
      var t0 = st.T, fill = dk ? "rgba(90,140,200,.35)" : "rgba(196,222,244,.75)";
      var tabR = Math.max(9, Math.min(16, 6 + Math.sqrt(m.value) * 0.32)), dissR = tabR * Math.sqrt(Math.max(0, 1 - st.d));
      var ly = BKR.draw(ctx, D, bx, by, bw, bh, 0.68, fill, function(ly){
        /* barreau aimanté qui tourne */
        var cxb = bx + bw / 2, cyb = by + bh - 7, an2 = t0 * 7, L = bw * 0.22;
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8edf3" : "#f4f6fa"; ctx.strokeStyle = dk ? "#9aa6b8" : "#8a95a3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cxb, cyb, Math.abs(Math.cos(an2)) * L + 4, 3.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); });
        /* comprimé au fond qui se dissout, nuage blanc et bulles de CO₂ */
        if ((st.ph === "diss" || st.ph === "hold") && dissR > 0.8){
          var tx = st.fall0 ? st.fall0[0] : bx + bw * 0.4, ty = by + bh - 6 - dissR * 0.5;
          ctx.save(); ctx.globalAlpha = 0.35 * (1 - st.d) + 0.1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(tx, ty - 8, dissR * 2.2, dissR * 1.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
          D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, ty - dissR * 0.5, 0, ty + dissR * 0.5, [[0, "#ffffff"], [1, dk ? "#b9c2cf" : "#cdd4dd"]]); ctx.strokeStyle = dk ? "#7d889a" : "#9aa3ae"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(tx, ty, dissR, dissR * 0.45, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); });
        }
        if (ax.gaz && st.ph === "diss"){ var tx2 = st.fall0 ? st.fall0[0] : bx + bw * 0.4; for (i = 0; i < 14; i++){ var u = (t0 * (0.9 + (i % 4) * 0.15) + i / 14) % 1, yb2 = by + bh - 10 - u * (by + bh - 10 - ly), xb2 = tx2 + Math.sin(i * 2.7 + u * 4) * (6 + u * bw * 0.18); ctx.strokeStyle = dk ? "rgba(230,240,255,.75)" : "rgba(50,70,100,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb2, yb2, 1.5 + (i % 3) * 0.7, 0, 6.2832); ctx.stroke(); } }
      });
      G.bk = {x:bx, y:by, w:bw, ly:ly};
      /* pH-mètre : électrode dans le bécher, câble, boîtier */
      var pw = Math.min(124, (W - 20) * 0.3), ph = 76, px = W - 10 - 14 - pw, py = sy + sh - 16 - ph;
      var exE = bx + bw * 0.82, eTop = by - 34, eBot = by + bh - 26;
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(exE, eTop); ctx.bezierCurveTo(exE, eTop - 26, px + pw * 0.3, py - 50, px + pw * 0.3, py); ctx.stroke(); });
      ctx.fillStyle = D.lin(ctx, exE - 5, 0, exE + 5, 0, [[0, "#3c4652"], [0.5, "#7d8796"], [1, "#2e3640"]]); D.rr(ctx, exE - 5, eTop, 10, (ly - eTop) + 4, 3); ctx.fill();
      ctx.fillStyle = "rgba(220,235,250,.55)"; D.rr(ctx, exE - 5, ly + 2, 10, eBot - ly, 4); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(170,200,230,.9)"; ctx.beginPath(); ctx.arc(exE, eBot - 4, 5, 0, 6.2832); ctx.fill();
      D.box(ctx, px, py, pw, ph, "#e6eaf0", 10);
      D.T(ctx, "pH-mètre", px + 10, py + 13, {s:11, w:800, c:D.MUT, a:"left"});
      D.lcd(ctx, px + 10, py + 24, pw - 20, 40, p === null ? "> 3" : fx(p, 2), 22);
      /* loupe : entités */
      var lr = Math.min(80, (W - 20 - (bx + bw - 10)) * 0.4, (py - sy - 30) / 2), lx = Math.min(px + pw / 2, W - 24 - lr), lyC = sy + 12 + lr + 4;
      if (lr > 34){
        var remain = (NH0 - cons) / NH0, N0 = 8, Nv = N0 * remain, OC = dk ? "#ff6b5e" : "#d63a2f", HC = dk ? "#e9edf3" : "#eef1f5", CC = dk ? "#4fd07a" : "#2fa84f";
        D.line(ctx, [[lx - lr * 0.75, lyC + lr * 0.65], [bx + bw * 0.62, ly + 16]], "rgba(19,35,58,.22)", 1.2, [4, 3]);
        ctx.save(); ctx.beginPath(); ctx.arc(lx, lyC, lr, 0, 6.2832); ctx.fillStyle = dk ? "rgba(60,110,170,.25)" : "rgba(214,232,248,.95)"; ctx.fill(); ctx.clip();
        /* emplacements fixes (centre, 6 puis 10 sur deux cercles), petit tremblé : jamais deux entités l'une sur l'autre */
        var SL = [[0, 0]]; for (i = 0; i < 6; i++) SL.push([0.38 * Math.cos(i * 1.0472 + 0.5), 0.38 * Math.sin(i * 1.0472 + 0.5)]); for (i = 0; i < 10; i++) SL.push([0.72 * Math.cos(i * 0.6283), 0.72 * Math.sin(i * 0.6283)]);
        var clS = [1, 3, 5, 8, 10, 12, 14, 16], hS = [0, 2, 4, 6, 7, 9, 11, 13], jit = lr * 0.05;
        function pos(k, j){ return [lx + SL[k][0] * lr + Math.sin(st.T * (1.1 + (j % 5) * 0.17) + j * 2.3) * jit, lyC + SL[k][1] * lr + Math.cos(st.T * (0.9 + (j % 4) * 0.2) + j * 1.7) * jit]; }
        for (i = 0; i < N0; i++){ var q = pos(clS[i], i); D.raw(ctx, function(){ D.ball(ctx, q[0], q[1], 6, CC); }); }   /* Cl⁻ spectateurs */
        for (i = 0; i < N0; i++){ var al = D.clamp(Nv - i, 0, 1), q2 = pos(hS[i], i + 9); if (al <= 0.02) continue;
          ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ D.ball(ctx, q2[0] - 6.5, q2[1] - 5, 4.4, HC); D.ball(ctx, q2[0] + 6.5, q2[1] - 5, 4.4, HC); D.ball(ctx, q2[0], q2[1], 7.5, OC); D.ball(ctx, q2[0], q2[1] + 7.5, 4.4, HC); }); D.T(ctx, "+", q2[0] + 9, q2[1] + 4, {s:11, w:800, c:D.RED}); ctx.restore(); }
        /* cations de l'antiacide qui apparaissent à la place des H₃O⁺ consommés (1 pour z H₃O⁺) */
        var nCat = (N0 - Nv) / a.z, KC = dk ? "#ffb35c" : "#e08a1e";
        for (i = 0; i < Math.ceil(nCat - 1e-6); i++){ var alc = D.clamp(nCat - i, 0, 1), sk = hS[Math.max(0, N0 - 1 - i * a.z)], q3 = pos(sk, i + 30); ctx.save(); ctx.globalAlpha = alc; D.raw(ctx, function(){ D.ball(ctx, q3[0], q3[1], 8.5, KC); }); D.T(ctx, ax.cat.replace(/^[A-Za-z]+/, ""), q3[0] + 11, q3[1] - 7, {s:11, w:800, c:D.INK, a:"left"}); ctx.restore(); }
        ctx.restore();
        ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx, lyC, lr, 0, 6.2832); ctx.stroke();
        D.tag(ctx, "H_{3}O⁺ : " + Math.round(Nv) + (mob ? "" : " sur " + N0), lx, lyC + lr + 2, {s:mob ? 11 : 12.5, c:D.RED});
        if (W > 320){ D.raw(ctx, function(){ ctx.fillStyle = CC; ctx.beginPath(); ctx.arc(lx - lr + 4, lyC - lr + 6, 5, 0, 6.2832); ctx.fill(); }); D.T(ctx, "Cl⁻", lx - lr + 11, lyC - lr + 6, {s:11, w:700, c:D.MUT, a:"left"}); }
        if (W > 320){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(lx + lr - 34, lyC - lr + 6, 5, 0, 6.2832); ctx.fill(); }); D.T(ctx, ax.cat, lx + lr - 27, lyC - lr + 6, {s:11, w:700, c:D.MUT, a:"left"}); }
      }
      var lab1 = "acide chlorhydrique", lab2 = bw > 170 ? "300 mL · pH initial 1,5" : "300 mL · pH 1,5";
      var lbx = 22, lby = by - 36, lbw = Math.max(D.tw(ctx, lab1, 11, 800), D.tw(ctx, lab2, 11, 700));
      D.line(ctx, [[lbx + 18, lby + 22], [lbx + 18, ly + 14], [bx + 16, ly + 14]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)", 1.2);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#13233a"; ctx.beginPath(); ctx.arc(bx + 16, ly + 14, 2.5, 0, 6.2832); ctx.fill(); });
      var hl = dk ? null : "rgba(255,255,255,.95)"; if (dk) D.raw(ctx, function(){ D.T(ctx, lab1, lbx, lby, {s:11, w:800, c:"#e8eef8", a:"left", halo:"#16243a", hw:5}); D.T(ctx, lab2, lbx, lby + 14, {s:11, w:700, c:"#a8b4c6", a:"left", halo:"#16243a", hw:5}); }); else { D.T(ctx, lab1, lbx, lby, {s:11, w:800, c:D.INK, a:"left", halo:hl, hw:5}); D.T(ctx, lab2, lbx, lby + 14, {s:11, w:700, c:D.MUT, a:"left", halo:hl, hw:5}); }
      /* comprimé : en attente au-dessus du bécher, chute, puis dissolution */
      var hold = [bx + bw * 0.4, sy + 28];
      if (st.ph === "wait" || st.ph === "fall"){
        var tp = st.tab || hold;
        if (st.ph === "fall"){ var f0 = st.fall0 || hold, u2 = D.clamp(st.t / 0.7, 0, 1); tp = [f0[0], D.lerp(f0[1], by + bh - 10, u2 * u2)]; }
        G.tab = [tp[0], tp[1], tabR];
        D.shadow(ctx, tp[0] + 2, tp[1] + tabR * 0.6, tabR, 3, 0.2);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, tp[1] - tabR * 0.5, 0, tp[1] + tabR * 0.5, [[0, "#ffffff"], [1, dk ? "#b9c2cf" : "#d5dbe3"]]); ctx.strokeStyle = dk ? "#7d889a" : "#9aa3ae"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(tp[0], tp[1], tabR, tabR * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.strokeStyle = dk ? "#9aa6b8" : "#b9c0c9"; ctx.beginPath(); ctx.moveTo(tp[0] - tabR * 0.6, tp[1]); ctx.lineTo(tp[0] + tabR * 0.6, tp[1]); ctx.stroke(); });
        var tlab = S.fmt(m.value, 0) + " mg de " + ax.f; if (tp[0] + tabR + 8 + D.tw(ctx, tlab, 11, 800) > lx - lr - 6) tlab = S.fmt(m.value, 0) + " mg";
        if (st.ph === "wait") D.T(ctx, tlab, tp[0] + tabR + 8, tp[1], {s:11, w:800, c:D.INK, a:"left"});
        if (st.ph === "wait" && st.hint && !st.drag) D.T(ctx, tp[0] + tabR + 8 + D.tw(ctx, "attrape le comprimé", 11, 700) > lx - lr - 6 ? "attrape-le" : "attrape le comprimé", tp[0] + tabR + 8, tp[1] + 15, {s:11, w:700, c:D.MUT, a:"left"});
      } else G.tab = null;
      /* ---- suivi pH-métrique : pH = f(masse dissoute) ---- */
      var gy0 = sy + sh + 10, gh = H - gy0 - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var efs = 12.5, eqT = ax.eq; while (efs > 11 && D.tw(ctx, eqT, efs, 800) > W - 44) efs -= 0.5;
      if (D.tw(ctx, eqT, efs, 800) > W - 44){ eqT = ax.eqc; efs = 12.5; while (efs > 11 && D.tw(ctx, eqT, efs, 800) > W - 44) efs -= 0.5; }
      D.T(ctx, eqT, W / 2, gy0 + 17, {s:efs, w:800, c:D.INK});
      var gL = 46, gR = W - 24, gT = gy0 + 40, gB = gy0 + gh - 30;
      function X(v){ return gL + v / XM * (gR - gL); } function Y(v){ return gB - (v - 1) / 2.5 * (gB - gT); }
      ctx.strokeStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.07)"; ctx.lineWidth = 1;
      for (i = 0; i <= 9; i++){ ctx.beginPath(); ctx.moveTo(X(i * 100), gT); ctx.lineTo(X(i * 100), gB); ctx.stroke(); if (!mob || i % 3 === 0) D.T(ctx, String(i * 100), X(i * 100), gB + 10, {s:11, w:600, c:D.MUT}); }
      for (i = 1; i <= 3.5; i += 0.5){ ctx.beginPath(); ctx.moveTo(gL, Y(i)); ctx.lineTo(gR, Y(i)); ctx.stroke(); if (i % 1 === 0) D.T(ctx, String(i), gL - 8, Y(i), {s:11, w:600, c:D.MUT, a:"right"}); }
      D.line(ctx, [[gL, gT - 4], [gL, gB], [gR, gB]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
      D.T(ctx, "pH", gL + 6, gT - 2, {s:11, w:800, c:D.MUT, a:"left"}); D.T(ctx, "masse dissoute (mg)", gR, gB + 22, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[gL, Y(3)], [gR, Y(3)]], dk ? "rgba(200,210,230,.35)" : "rgba(19,35,58,.3)", 1.2, [4, 4]);
      if (p !== null) D.T(ctx, mob ? "limite du modèle" : "pH 3 : limite du modèle", gR - 4, Y(3) - 9, {s:11, w:700, c:D.MUT, a:"right"});
      function curve(aa, mx, col, lw, alpha){ var pts = []; for (var v = 0; v <= mx + 0.01; v += 5){ var pp = pH(aa, v); if (pp === null) break; pts.push([X(v), Y(pp)]); } ctx.save(); ctx.globalAlpha = alpha; D.line(ctx, pts, col, lw); ctx.restore(); return pts; }
      var ends = [];
      ANT.forEach(function(aa, j){ var cc = curve(aa, XM, ANTX[j].col, j === ai ? 2.4 : 1.8, j === ai ? 0.45 : 0.3); ends[j] = cc[cc.length - 1]; });
      var cp = curve(a, md, ax.col, 6, 1);
      if (p !== null) { D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffffff" : "#ffffff"; ctx.beginPath(); ctx.arc(X(md), Y(p), 6, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = ax.col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X(md), Y(p), 6, 0, 6.2832); ctx.stroke(); }
      else if (cp.length){ var tg = mob ? "pH > 3 : hors modèle" : "pH > 3 : presque tout l'acide est neutralisé"; D.tag(ctx, tg, gR - 8 - D.tagW(ctx, tg, {s:11}) / 2, Y(1.22), {s:11, c:D.ORANGE}); }
      /* nom au bout de chaque courbe (Al(OH)₃ à gauche de son bout, les autres à droite) */
      var LSg = mob ? 11 : 12;
      ANT.forEach(function(aa, j){ var e2 = ends[j]; if (!e2) return; var left = j === 3; ctx.save(); ctx.globalAlpha = j === ai ? 1 : 0.6;
        D.T(ctx, ANTX[j].f, e2[0] + (left ? -5 : 5), e2[1] + (left ? 2 : 10), {s:LSg, w:800, c:ANTX[j].col, a:left ? "right" : "left"}); ctx.restore(); });
      /* lectures */
      ro.set(0, fx(NH0, 2) + " mmol"); ro.set(1, fx(consF, 2) + " mmol (" + S.fmt(consF / NH0 * 100, 0) + " %)");
      ro.set(2, pF === null ? "> 3 (hors modèle)" : fx(pF, 2)); ro.set(3, S.fmt(a.z / a.M * 1000, 1) + " mmol/g");
      if (pF === null) nt.set("Avec " + S.fmt(m.value, 0) + " mg de " + a.nom.split(" ").slice(-1)[0] + ", le pH dépasse 3 : presque tout l'acide est neutralisé (au-delà, le modèle ne calcule plus le pH). Un tel excès est inutile.", "warn");
      else nt.set("n(H₃O⁺) consommés = z × m/M = " + a.z + " × " + S.fmt(m.value, 0) + "/" + a.M + " = " + fx(consF, 2) + " mmol. Il en reste " + fx(NH0 - consF, 2) + " mmol dans 0,300 L : pH = −log(" + fx((NH0 - consF) / 1000 / V, 4) + ") = " + fx(pF, 2) + ".", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.t += dt;
      if (st.ph === "wait"){ if (!st.drag && st.t > 0.5){ st.ph = "fall"; st.t = 0; st.fall0 = null; } }
      else if (st.ph === "fall"){ if (st.t > 0.7){ st.ph = "diss"; st.t = 0; if (!st.fall0) st.fall0 = [G.bk.x + G.bk.w * 0.4, 0]; } }
      else if (st.ph === "diss"){ st.d = Math.min(1, st.d + dt / 6.5); if (st.d >= 1){ st.ph = "hold"; st.t = 0; } }
      else if (st.ph === "hold"){ if (st.t > 3.5){ if (demo.on) an.set((+an.value + 1) % ANT.length); restart(); } }
      render();
    });
    lp.play();
  }
});
})();
