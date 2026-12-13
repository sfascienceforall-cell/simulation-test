/* Physique 4e · chapitre 10 · Lentilles, œil et couleurs */
(function(){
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
SFA.sim({
  id:"p4-c10-banc-optique", ch:"c10", tag:"Classique",
  titre:"Banc d'optique : l'image par une lentille convergente",
  resume:"Un vrai banc d'optique : objet lumineux, lentille convergente et écran sur un rail gradué. L'image n'est nette qu'à une seule position de l'écran.",
  but:"Glisse l'écran le long du rail jusqu'à ce que l'image soit nette (regarde la vignette « sur l'écran »). Glisse aussi l'objet (vers la lentille, ou vers le haut pour l'agrandir) ou change la distance focale. Les trois rayons particuliers construisent l'image B′ du point B. Essaie de cacher la moitié de la lentille. (Échelle verticale agrandie.)",
  aRetenir:"Trois rayons particuliers issus de B : parallèle à l'axe → ressort en passant par le foyer image F′ ; passant par le centre optique O → non dévié ; passant par le foyer objet F → ressort parallèle à l'axe. Ils se croisent en B′ : c'est là qu'il faut placer l'écran pour une image nette. Grandissement γ = A′B′ / AB (négatif : image renversée). Objet au-delà de F : image réelle et renversée ; objet entre F et la lentille : image virtuelle, droite et agrandie (loupe), qu'on ne peut pas recevoir sur un écran.",
  piege:"L'image ne se forme pas « sur la lentille » mais en A′B′ : ailleurs, l'écran reçoit une tache floue. Cacher la moitié de la lentille ne coupe pas la moitié de l'image : l'image reste entière, mais moins lumineuse. Et si on retire l'écran, l'image réelle existe toujours dans l'air. (En Première, la position de l'image se calcule avec la relation de conjugaison.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(520, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 286 + 10 + 140 + 10 : 10 + 60 + 10 + 340 + 10 + 140 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var f = k.slider("Distance focale f′", 5, 30, 1, 12, "cm", stop);
    var p = k.slider("Distance objet – lentille", 3, 42, 1, 30, "cm", stop);
    var h = k.slider("Hauteur de l'objet AB", 1, 4, 0.5, 3, "cm", stop);
    var sd = k.slider("Position de l'écran (après la lentille)", 2, 54, 0.5, 20, "cm", stop);
    var mk = k.toggle("Cacher la moitié haute de la lentille", false, stop);
    var demo = D.demo(k, function(){ st.dt = 0; f.set(12); h.set(3); mk.set(false); });
    var ro = k.readouts(["Position de l'image OA′", "Grandissement γ", "Nature de l'image", "Sur l'écran", "Vergence C = 1/f′ (vue en Première)"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, drag:null, hint:true}, G = null;
    var RL = 90, RMIN = 46, RMAX = 146, LR = 4, DL = 6, C1 = "#b45309", C2 = "#0f7a5c", C3 = "#1a5fa8";
    /* démo : on cherche la position nette de l'écran, puis on rapproche l'objet, puis on passe en loupe */
    var TRK = [[0, 30, 20, 3], [1.6, 30, 8, 3], [3.9, 30, 34, 3], [5.9, 30, 20, 3], [8.6, 30, 20, 3], [10.2, 18, 20, 3], [12.4, 18, 36, 3], [15, 18, 36, 3], [16.6, 7, 36, 1.5], [20.6, 7, 36, 1.5], [22.2, 30, 20, 3], [23, 30, 20, 3]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var a = TRK[i - 1], b = TRK[i], u = D.ease((t - a[0]) / (b[0] - a[0])); return [D.lerp(a[1], b[1], u), D.lerp(a[2], b[2], u), D.lerp(a[3], b[3], u)]; } return [30, 20, 3]; }
    function optics(){ var F = f.value, P = p.value, inf = Math.abs(P - F) < 1e-9, q = inf ? Infinity : F * P / (P - F), g = inf ? NaN : -q / P; return {F:F, P:P, H:h.value, q:q, g:g, inf:inf, real:!inf && q > 0}; }
    function geom(){
      var W = c.W, mob = W < 460, ch = mob ? 62 : 60, by = 10 + ch + 10, bh = mob ? 286 : 340, sx = (W - 20 - 32) / (RMAX - RMIN), x0 = 10 + 16;
      var railY = by + bh - (mob ? 40 : 44), axY0 = by + 30 + (railY - 16 - by - 30) / 2, vs0 = (axY0 - by - 34) / (LR + 0.3);
      /* échelle verticale adaptée : l'objet et l'image (dans le cadre) tiennent entre le haut de la carte et le banc gradué */
      var o = optics(), up = Math.max(LR, o.H), dn = LR, cap = 3.2 * LR;
      if (o.real && RL + o.q <= RMAX) dn = Math.max(dn, Math.min(cap, Math.abs(o.g * o.H)));
      if (!o.real && !o.inf && RL + o.q >= RMIN) up = Math.max(up, Math.min(cap, o.g * o.H));
      var top = by + 40, bot = railY - 12, vs = Math.min(vs0, (bot - top) / (up + dn + 0.6)), axY = D.clamp(axY0, top + (up + 0.3) * vs, bot - (dn + 0.3) * vs);
      return {W:W, H:c.H, mob:mob, ch:ch, by:by, bh:bh, sx:sx, x0:x0, railY:railY, axY:axY, vs:vs, cap:cap, X:function(r){ return x0 + (r - RMIN) * sx; }, Y:function(y){ return axY - y * vs; }};
    }
    c.pointer(function(type, pt){
      if (!G) return;
      var o = optics(), xo = G.X(RL - o.P), xs = G.X(RL + sd.value);
      var onO = Math.abs(pt.x - xo) < 18 && pt.y > G.Y(o.H) - 18 && pt.y < G.railY + 10, onS = Math.abs(pt.x - xs) < 18 && pt.y > G.Y(LR) - 10 && pt.y < G.railY + 14;
      if (type === "move"){ c.cv.style.cursor = onO || onS ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = onS ? "s" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; } }
      if ((type === "down" || type === "drag") && st.drag){
        var r = (pt.x - G.x0) / G.sx + RMIN;
        if (st.drag === "o"){ p.set(Math.round(D.clamp(RL - r, 3, 42))); var hy = (G.axY - pt.y) / G.vs; if (pt.y < G.axY - 6) h.set(Math.round(D.clamp(hy, 1, 4) * 2) / 2); }
        else { var d = Math.round(D.clamp(r - RL, 2, 54) * 2) / 2, o2 = optics(); if (o2.real && Math.abs(d - o2.q) < 0.9) d = Math.round(o2.q * 2) / 2; sd.set(d); }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* lettre F tracée en traits : hauteur hh, centrée sur (x, y) ; inv : renversée (rotation de 180°) */
    /* flèche lumineuse (l'objet AB) : hauteur hh, centrée sur (x, y) ; inv : renversée */
    function glyphA(ctx, x, y, hh, inv, col, lw){
      var sg = inv ? 1 : -1, y0 = y - sg * hh / 2, y1 = y + sg * hh / 2, hs = Math.max(6, hh * 0.22);
      ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1 - sg * hs * 0.7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - hs * 0.6, y1 - sg * hs); ctx.lineTo(x + hs * 0.6, y1 - sg * hs); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    var hasF = (function(){ try { return "filter" in document.createElement("canvas").getContext("2d"); } catch (e){ return false; } })();
    function render(){
      var ctx = c.ctx; G = geom(); var W = G.W, H = G.H, mob = G.mob, X = G.X, Y = G.Y, o = optics(), i, d = sd.value, masked = mk.value;
      var spot = o.real ? DL * Math.abs(d - o.q) / o.q : NaN, sharp = o.real && spot <= 0.15, Hi = o.real ? o.g * o.H : NaN;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- le banc ---- */
      D.card(ctx, 10, G.by, W - 20, G.bh, {fill:"rgba(255,255,255,.9)"});
      var xL = X(RL), xA = X(RL - o.P), xS = X(RL + d), ax = G.axY;
      ctx.save(); ctx.beginPath(); ctx.rect(10, G.by, W - 20, G.railY - 3 - G.by); ctx.clip();
      D.line(ctx, [[X(0) - 8, ax], [X(RMAX) + 8, ax]], "rgba(95,107,122,.5)", 1, [6, 4]);
      /* foyers */
      [[-o.F, "F"], [o.F, "F′"]].forEach(function(q){ var xf = X(RL + q[0]); D.ball(ctx, xf, ax, 3.6, "#6236c4"); });
      /* rayons particuliers depuis B */
      var Bx = RL - o.P, By = o.H, xEnd = RL + d;   /* l'écran arrête la lumière */
      function seg(r1, y1, r2, y2, col, w, dash){ D.line(ctx, [[X(r1), Y(y1)], [X(r2), Y(y2)]], col, w || 2, dash); }
      function out(yl, col){   /* rayon sortant de la lentille à la hauteur yl : vers B′ réel, ou en s'écartant depuis B′ virtuel */
        if (o.inf){ seg(RL, yl, xEnd, yl - By / o.P * (xEnd - RL), col, 2.2); return; }
        var slope = (o.g * o.H - yl) / o.q;
        seg(RL, yl, xEnd, yl + slope * (xEnd - RL), col, 2.2);
        if (!o.real) seg(RL, yl, RL + o.q, o.g * o.H, col, 1.3, [4, 4]);
      }
      var rays = [];
      if (!masked){
        rays.push([By, C1]); rays.push([0, C2]);
        if (!o.inf){ var y3 = -By * o.F / (o.P - o.F); if (Math.abs(y3) <= LR) rays.push([y3, C3]); }
      } else { rays.push([-0.25 * LR, C3]); rays.push([-0.55 * LR, C3]); rays.push([-0.85 * LR, C3]); rays.push([0, C2]); }
      rays.forEach(function(r){ seg(Bx, By, RL, r[0], r[1], 2.2); out(r[0], r[1]); });
      if (masked){ /* rayons arrêtés par le cache */ [0.4, 0.75].forEach(function(u){ seg(Bx, By, RL, u * LR, "rgba(95,107,122,.5)", 1.4, [3, 3]); }); }
      /* image dans l'air (fantôme) si l'écran n'est pas dessus */
      var lateB = null;
      if (o.real && RL + o.q <= RMAX + 4 && Math.abs(Hi) <= G.cap){ ctx.save(); ctx.globalAlpha = sharp ? 0 : 0.45; D.arrow(ctx, X(RL + o.q), ax, X(RL + o.q), Y(Hi), D.RED, 3, 11, [5, 4]); ctx.restore(); if (!sharp) D.T(ctx, "B′", X(RL + o.q) + 9, Y(Hi), {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"}); }
      if (!o.real && !o.inf && o.g * o.H <= G.cap && RL + o.q >= RMIN){ ctx.save(); ctx.globalAlpha = 0.55; D.arrow(ctx, X(RL + o.q), ax, X(RL + o.q), Y(o.g * o.H), D.RED, 3, 11, [5, 4]); ctx.restore(); lateB = [X(RL + o.q) - 8, Y(o.g * o.H) + 2]; }
      /* image hors du cadre : repère au bord */
      var lateTag = null;
      var outTxt = null, outX = 0, outA = "left";
      if (o.real && RL + o.q > RMAX){ outTxt = "image à " + S.fmt(o.q, 0) + " cm →"; outX = W - 18; outA = "right"; }
      else if (!o.real && !o.inf && RL + o.q < RMIN){ outTxt = "← image virtuelle à " + S.fmt(-o.q, 0) + " cm"; outX = 22; }
      else if (!o.inf && Math.abs(o.g * o.H) > G.cap){ outTxt = "image plus grande que le cadre"; outX = o.real ? W - 18 : 22; outA = o.real ? "right" : "left"; }
      if (outTxt) lateTag = [outTxt, outX, o.real ? ax + 40 : G.railY - 24, outA];
      /* impulsions de lumière le long du rayon par O */
      var u = (st.T * 0.5) % 1, sl2 = -By / (RL - Bx), xp = Bx + (xEnd - Bx) * u; D.glow(ctx, X(xp), Y(By + sl2 * (xp - Bx)), 8, "#ffd27a", 0.9);
      ctx.restore();
      /* rail gradué */
      var ry = G.railY;
      ctx.fillStyle = D.lin(ctx, 0, ry, 0, ry + 14, [[0, "#e7ebf0"], [0.45, "#b9c2cc"], [1, "#8792a0"]]); D.rr(ctx, X(RMIN) - 6, ry, X(RMAX) - X(RMIN) + 12, 14, 4); ctx.fill();
      ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1; ctx.beginPath();
      for (i = RMIN; i <= RMAX; i += (mob ? 1 : 1)){ var tl = i % 10 === 0 ? 7 : i % 5 === 0 ? 5 : 3; ctx.moveTo(Math.round(X(i)) + 0.5, ry); ctx.lineTo(Math.round(X(i)) + 0.5, ry + tl); } ctx.stroke();
      for (i = 50; i <= 140; i += (mob ? 20 : 10)) D.T(ctx, String(i), X(i), ry + 23, {s:11, w:700, c:D.MUT});
      if (!mob) D.T(ctx, "cm", X(RMAX) + 6, ry + 23, {s:11, w:700, c:D.MUT, a:"right"});
      
      function rider(x, top){ ctx.fillStyle = D.lin(ctx, x - 2, 0, x + 2, 0, [[0, "#6d7884"], [0.5, "#c9d0d8"], [1, "#5b6570"]]); ctx.fillRect(x - 2, top, 4, ry - top); D.box(ctx, x - 11, ry - 7, 22, 12, "#3a4656", 3); }
      /* objet lumineux : lanterne + flèche AB */
      rider(xA, Y(0) + 2);
      /* boîtier de lampe (aérations, câble) qui éclaire une plaque où est découpée la flèche AB */
      var lbH = Math.max(40, o.H * G.vs + 16), lbW = mob ? 22 : 28, lbx = Math.max(12, xA - 7 - lbW), lby = ax - o.H * G.vs / 2 - lbH / 2;
      ctx.fillStyle = D.lin(ctx, lbx + lbW / 2 - 2, 0, lbx + lbW / 2 + 2, 0, [[0, "#6d7884"], [0.5, "#c9d0d8"], [1, "#5b6570"]]); ctx.fillRect(lbx + lbW / 2 - 2, lby + lbH, 4, ry - lby - lbH); D.box(ctx, lbx + lbW / 2 - 11, ry - 7, 22, 12, "#3a4656", 3);
      D.box(ctx, lbx, lby, lbW, lbH, "#cfd5dd", 6);
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (var vv = 0; vv < 4; vv++){ ctx.moveTo(lbx + 7, lby + 9 + vv * 6); ctx.lineTo(lbx + lbW - 7, lby + 9 + vv * 6); } ctx.stroke();
      D.glow(ctx, xA - 3, ax - o.H * G.vs / 2, o.H * G.vs * 0.7 + 10, "#ffe9a8", 0.55);
      ctx.fillStyle = "rgba(255,248,225,.75)"; ctx.fillRect(xA - 4, Y(o.H) - 4, 5, o.H * G.vs + 8); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.strokeRect(xA - 4, Y(o.H) - 4, 5, o.H * G.vs + 8);
      D.arrow(ctx, xA, ax, xA, Y(o.H), "#e0861a", 4, 12); D.ball(ctx, xA, ax, 3.5, "#e0861a");
      D.T(ctx, "B", xA + 9, Y(o.H) - 10, {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"});
      /* lentille */
      rider(xL, Y(-LR) + 2);
      ctx.fillStyle = D.lin(ctx, xL - 9, 0, xL + 9, 0, [[0, "rgba(150,195,235,.55)"], [0.5, "rgba(225,240,252,.85)"], [1, "rgba(130,180,225,.55)"]]); ctx.strokeStyle = "#2c4a6a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xL, Y(LR)); ctx.quadraticCurveTo(xL + 15, ax, xL, Y(-LR)); ctx.quadraticCurveTo(xL - 15, ax, xL, Y(LR)); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (masked){ ctx.fillStyle = "#3a4656"; D.rr(ctx, xL - 8, Y(LR) - 2, 16, Y(0) - Y(LR) + 2, 3); ctx.fill(); D.T(ctx, "cache", xL - 12, Y(LR * 0.85), {s:11, w:800, c:D.MUT, a:"right", halo:"#ffffff", hw:4}); }
      /* écran */
      var sH = LR - 0.4, sHd = Math.max(sH, o.real && RL + o.q <= RMAX ? Math.min(G.cap, Math.abs(Hi)) + 0.5 : 0);
      rider(xS, Y(-sHd) + 2);
      ctx.fillStyle = D.lin(ctx, xS - 4, 0, xS + 5, 0, [[0, "#f4f6f8"], [1, "#c3cad3"]]); D.rr(ctx, xS - 3, Y(sH), 7, Y(-sHd) - Y(sH), 2); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.4)"; ctx.lineWidth = 1; ctx.stroke();
      if (o.real && sharp) D.arrow(ctx, xS - 1, ax, xS - 1, Y(D.clamp(Hi, -sHd + 0.3, sH - 0.3)), D.RED, 4, 11);
      /* rangée d'étiquettes en haut de la carte : lentille, puis écran (décalé s'il touche) */
      var lt = "lentille f′ = " + S.fmt(o.F, 0) + " cm", lhw = D.tw(ctx, lt, 11, 800) / 2, lxc = D.clamp(xL, 22 + lhw, W - 22 - lhw), ehw = D.tw(ctx, "écran", 11, 800) / 2, exc = Math.max(xS, lxc + lhw + ehw + 10);
      if (exc + ehw > W - 18) exc = Math.min(xS, lxc - lhw - ehw - 10);
      D.T(ctx, lt, lxc, G.by + 16, {s:11, w:800, c:"#2c4a6a", halo:"#ffffff"}); D.T(ctx, "écran", exc, G.by + 16, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      /* étiquettes sous l'axe, sur deux rangées si elles se touchent */
      var labs = [[xA, "A", D.RED], [X(RL - o.F), "F", "#6236c4"], [xL, "O", D.INK], [X(RL + o.F), "F′", "#6236c4"]].sort(function(u, v){ return u[0] - v[0]; }), lastX = [-1e9, -1e9];
      labs.forEach(function(q){ var w2 = D.tw(ctx, q[1], 12, 800) / 2 + 3, row = q[0] - w2 < lastX[0] ? (q[0] - w2 < lastX[1] ? 2 : 1) : 0; if (row === 2) row = 1; var lx2 = q[0] + (row === 0 ? 0 : 0); lastX[row] = q[0] + w2 + 2;
        D.T(ctx, q[1], lx2 + (q[1] === "O" ? 8 : 0), ax + 14 + row * 15, {s:12, w:800, c:q[2], halo:"rgba(255,255,255,.95)", hw:4}); });
      if (lateB) D.T(ctx, "B′", lateB[0], lateB[1], {s:12, w:800, c:D.RED, a:"right", halo:"#ffffff", hw:4});
      if (lateTag) D.tag(ctx, lateTag[0], lateTag[1], lateTag[2], {s:11, c:D.RED, a:lateTag[3]});
      if (st.hint && !demo.on && !(lateTag && !o.real)) D.tag(ctx, "glisse l'écran", D.clamp(xS, 60, W - 60), G.by + 36, {s:11, c:D.MUT});
      /* ---- vignette : ce que montre l'écran ---- */
      var iy = G.by + G.bh + 10, ih = H - iy - 10;
      D.card(ctx, 10, iy, W - 20, ih);
      var sw = ih - 24, sxx = 22, syy = iy + 12, VIEW = 6;
      D.raw(ctx, function(){
        ctx.save(); D.rr(ctx, sxx, syy, sw, sw, 6); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, syy, 0, syy + sw, [[0, "#3b4350"], [1, "#2a313b"]]); ctx.fillRect(sxx, syy, sw, sw);
        var pxcm = sw / VIEW, lum = masked ? 0.5 : 1;
        if (o.real){
          var gh = Math.abs(Hi) * pxcm, bl = spot * pxcm / 3, a = lum * D.clamp(gh / (gh + 1.2 * bl), 0.3, 1), cx = sxx + sw / 2, cy = syy + sw / 2;
          var lw = Math.max(2.5, gh * 0.15);
          if (bl > 0.6){ var Rp = D.clamp((gh + spot * pxcm) / 2, 10, sw * 0.7); ctx.fillStyle = D.rad(ctx, cx, cy, 0, Rp, [[0, "rgba(255,241,194," + (0.42 * lum) + ")"], [0.6, "rgba(255,241,194," + (0.22 * lum) + ")"], [1, "rgba(255,241,194,0)"]]); ctx.fillRect(sxx, syy, sw, sw); }
          if (bl > 0.6 && hasF){ ctx.filter = "blur(" + Math.min(26, bl).toFixed(1) + "px)"; }
          ctx.globalAlpha = Math.max(0.12, a); glyphA(ctx, cx, cy, gh, true, "#fff1c2", lw);
          if (bl > 0.6 && !hasF){ for (var j = 0; j < 10; j++){ var an = j / 10 * 6.2832; ctx.globalAlpha = Math.max(0.05, a) / 4; glyphA(ctx, cx + Math.cos(an) * bl, cy + Math.sin(an) * bl, gh, true, "#fff1c2", lw); } }
          ctx.filter = "none"; ctx.globalAlpha = 1;
        } else { ctx.fillStyle = "rgba(255,241,194," + (0.18 * lum) + ")"; ctx.fillRect(sxx, syy, sw, sw); }
        ctx.restore(); D.rr(ctx, sxx + 0.5, syy + 0.5, sw - 1, sw - 1, 6); ctx.strokeStyle = "rgba(150,165,185,.5)"; ctx.lineWidth = 1; ctx.stroke();
      });
      var tx = sxx + sw + 16, l1, l2, l3, col1;
      if (o.inf){ l1 = "aucune image"; l2 = "objet au foyer F : rayons parallèles"; l3 = "l'écran reçoit une lumière diffuse"; col1 = D.MUT; }
      else if (!o.real){ l1 = "rien de net"; l2 = "objet entre F et la lentille"; l3 = mob ? "regarde à travers la lentille" : "image virtuelle : regarde à travers la lentille"; col1 = "#a85d00"; }
      else if (sharp){ l1 = "image nette"; l2 = "renversée, " + (Math.abs(o.g) > 1.005 ? "agrandie" : Math.abs(o.g) < 0.995 ? "réduite" : "même taille") + (masked ? ", moins lumineuse" : ""); l3 = "A′B′ = " + S.fmt(Math.abs(Hi), 1) + " cm · écran à " + S.fmt(d, 1) + " cm"; col1 = D.GREEN; }
      else { l1 = "image floue"; l2 = "tache de flou de " + S.fmt(spot * 10, 0) + " mm"; l3 = o.q > 70 ? "image nette au-delà du banc" : d < o.q ? "éloigne l'écran de la lentille" : "rapproche l'écran de la lentille"; col1 = D.RED; }
      D.T(ctx, "sur l'écran", tx, iy + 20, {s:11, w:800, c:D.MUT, a:"left"});
      D.T(ctx, l1, tx, iy + 44, {s:mob ? 17 : 20, w:800, c:col1, a:"left"});
      D.T(ctx, l2, tx, iy + 70, {s:mob ? 11 : 12, w:700, c:D.INK, a:"left"});
      D.T(ctx, l3, tx, iy + 90, {s:mob ? 11 : 12, w:600, c:D.MUT, a:"left"});
      /* légende des rayons (ordinateur) */
      if (!mob){ var lx = W - 156, ly = iy + 30; [[C1, "parallèle → par F′"], [C2, "par O : non dévié"], [C3, "par F → parallèle"]].forEach(function(q, j){ D.line(ctx, [[lx, ly + j * 22], [lx + 20, ly + j * 22]], q[0], 2.4); D.T(ctx, q[1], lx + 26, ly + j * 22, {s:11, w:700, c:D.MUT, a:"left"}); }); }
      /* ---- carte du haut ---- */
      var big = o.inf ? "image à l'infini" : !o.real ? "image virtuelle (loupe)" : sharp ? "image nette sur l'écran" : "image floue sur l'écran";
      var small = o.inf ? "OA = −" + S.fmt(o.P, 0) + " cm = −f′ : pas d'image" : "OA = −" + S.fmt(o.P, 0) + " cm · OA′ = " + S.fmt(o.q, 1) + " cm · γ = " + S.fmt(o.g, 2);
      D.head(ctx, 10, 10, W - 20, G.ch, big, small, {bs:mob ? 19 : 24, ss:mob ? 11.5 : 13, c:o.real && sharp ? D.INK : D.INK});
      if (!mob && fitR(big, 24, small, 13, "réelle, renversée")) D.T(ctx, o.inf ? "rayons parallèles" : o.real ? "réelle, renversée" : "droite, agrandie", W - 26, 10 + G.ch / 2, {s:13, w:800, a:"right", c:o.real && sharp ? D.GREEN : o.real ? D.MUT : "#a85d00"});
      ro.set(0, o.inf ? "à l'infini" : S.fmt(o.q, 1) + " cm" + (o.real ? "" : " (du côté de l'objet)"));
      ro.set(1, o.inf ? "—" : S.fmt(o.g, 2));
      ro.set(2, o.inf ? "pas d'image (rayons parallèles)" : (o.real ? "réelle, renversée" : "virtuelle, droite") + (Math.abs(o.g) > 1.005 ? ", agrandie" : Math.abs(o.g) < 0.995 ? ", réduite" : ", même taille"));
      ro.set(3, !o.real ? "rien de net" : sharp ? "nette" + (masked ? " (moins lumineuse)" : "") : "floue (tache " + S.fmt(spot * 10, 0) + " mm)");
      ro.set(4, S.fmt(100 / o.F, 1) + " δ");
      nt.set(o.inf ? "Objet au foyer objet F : les rayons ressortent parallèles, ils ne se croisent jamais. Pas d'image sur l'écran."
        : !o.real ? "L'objet est entre F et la lentille : les rayons ressortent en s'écartant. Leurs prolongements (pointillés) se croisent en une image virtuelle, droite et agrandie, qu'on voit en regardant à travers la lentille : c'est la loupe (vue en Première)."
        : sharp ? "Les trois rayons se croisent en B′, exactement sur l'écran : image nette, " + (masked ? "entière même avec la moitié de la lentille cachée (moins de lumière seulement)." : "renversée, A′B′ = " + S.fmt(Math.abs(Hi), 1) + " cm pour AB = " + S.fmt(o.H, 1) + " cm (γ = " + S.fmt(o.g, 2) + ").")
        : "Les rayons se croisent en B′ à " + S.fmt(o.q, 1) + " cm de la lentille, mais l'écran est à " + S.fmt(d, 1) + " cm : chaque point de l'objet donne une tache. " + (o.q > 70 ? "Ici l'image nette est au-delà du bout du banc : éloigne l'objet." : "Déplace l'écran jusqu'à B′."), o.real && !sharp ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); p.set(Math.round(q[0])); sd.set(Math.round(q[1] * 2) / 2); h.set(Math.round(q[2] * 2) / 2); }
      render();
    });
    lp.play();
  }
});

var EYE = {normal:{d:20.0, n:"Œil normal"}, myope:{d:21.5, n:"Œil myope (trop long)"}, hyper:{d:18.5, n:"Œil hypermétrope (trop court)"}};
SFA.sim({
  id:"p4-c10-oeil-lunettes", ch:"c10", tag:"Santé",
  titre:"L'œil et ses lunettes : myopie et hypermétropie",
  resume:"Le cristallin accommode, mais un œil trop long ou trop court ne forme pas l'image sur la rétine sans lunettes.",
  but:"Choisis un type d'œil, la distance de l'objet et la vergence des lunettes (en dioptries) : glisse aussi les lunettes vers le haut ou le bas. L'image doit se former exactement sur la rétine pour être nette : regarde le point de convergence et la lettre vue par la personne. (Échelle verticale agrandie.)",
  aRetenir:"L'œil est une lentille convergente (cristallin) qui forme l'image sur la rétine ; il accommode en augmentant sa vergence pour voir de près. Myopie : image en avant de la rétine, corrigée par une lentille DIVERGENTE (vergence négative). Hypermétropie : image en arrière, corrigée par une lentille CONVERGENTE. Vergence C = 1/f (en dioptries δ).",
  piege:"Une lentille divergente rend le faisceau plus divergent : elle recule l'image, utile pour le myope (image trop avant). Les lunettes ne « grossissent » pas l'œil : elles changent la vergence totale. (Modèle d'œil réduit simplifié : lentille unique de 50 δ au repos et rétine à 20 mm (l'œil réel fait ≈ 60 δ pour ≈ 17 mm), pupille de 6 mm.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.55, 0.85), st = {hint:true}, geo = {};
    var EYE = {normal:{d:20.0, n:"Œil normal"}, myope:{d:21.5, n:"Œil myope (trop long)"}, hyper:{d:18.5, n:"Œil hypermétrope (trop court)"}};
    var ty = k.seg("Œil", [["normal","Normal"],["myope","Myope"],["hyper","Hypermétrope"]], "myope");
    var ac = k.seg("Accommodation", [[8,"Jeune (8 δ)"],[1,"Presbyte (1 δ)"]], 8);
    var inf = k.toggle("Objet très lointain (∞)", true);
    var dp = k.slider("Distance de l'objet (si non lointain)", 0.1, 5, 0.05, 1, "m");
    var cc = k.slider("Lunettes : vergence C", -6, 6, 0.25, 0, "δ", function(){ st.hint = false; });
    var ro = k.readouts(["Image sur la rétine ?", "Accommodation utilisée", "Verre pour voir net à l'infini", "Plage de vision nette"]);
    var nt = k.note("", "");
    PX.drag(k, c, function(){ return geo.gx == null ? [] : [{x:geo.gx, y:geo.gy, r:16, set:function(px, py){ st.hint = false; cc.set(Math.max(-6, Math.min(6, Math.round((geo.cy - py) / 38 * 6 * 4) / 4))); }}]; });
    function blurLetter(g, ch, x, y, size, blur, col){
      var ctx = g.ctx, n = blur < 0.4 ? 1 : 12, i;
      ctx.save(); ctx.font = "800 " + size + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = col; ctx.globalAlpha = n === 1 ? 1 : 1 / Math.sqrt(n) * 0.75;
      for (i = 0; i < n; i++){ var an = i / n * 6.2832; ctx.fillText(ch, x + Math.cos(an) * blur, y + Math.sin(an) * blur); if (n > 1 && i % 3 === 0) ctx.fillText(ch, x + Math.cos(an) * blur * 0.5, y + Math.sin(an) * blur * 0.5); }
      ctx.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, E = EYE[ty.value], d = E.d / 1000, Am = +ac.value, C0 = 50, Cc = cc.value, invP = inf.value ? 0 : 1 / dp.value, ph = PX.phone(c);
      var need = invP + 1 / d - C0 - Cc, a = Math.max(0, Math.min(Am, need)), Ceff = C0 + a + Cc, V = Ceff - invP;
      var sharp = Math.abs(a - need) <= 0.25, qmm = V > 1e-3 ? 1000 / V : Infinity;
      /* géométrie : x en mm depuis le cristallin, échelle sc px/mm ; échelle verticale sv exagérée */
      var sc = Math.min((c.W * (ph ? 0.5 : 0.46)) / 26, (c.H - 40) / 26), sv = Math.min(sc * 1.7, (c.H / 2 - 16) / (11.5 * 0.82)), xL = c.W - (E.d + 4.5) * sc - 16, cy = c.H / 2 + 4;
      var X = function(mm){ return xL + mm * sc; }, retX = X(E.d), pup = 3 * sv;
      geo.cy = cy;
      c.clear(); PX.bg(c, "#eef3fa", "#dfe7f2");
      /* globe oculaire */
      var ex = X((E.d - 4.5) / 2), rx = (E.d + 4.5) / 2 * sc + 2, ry = 11.5 * sv * 0.82;
      var gr = ctx.createRadialGradient(ex, cy, 4, ex, cy, rx); gr.addColorStop(0, "#fffdf5"); gr.addColorStop(1, "#f1e3d1");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(ex, cy, rx, ry, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#8a7e72"; ctx.lineWidth = 2; ctx.stroke();
      /* rétine */
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(ex, cy, rx - 2, ry - 2, 0, -1.0, 1.0); ctx.stroke();
      S.draw.label(c, "rétine", retX + 4, cy + ry * 0.78 + 8, {color:P.red, size:PX.fs(c, 11.5), align:"center"});
      /* cornée + pupille / iris */
      ctx.fillStyle = "rgba(180,220,255,.55)"; ctx.beginPath(); ctx.ellipse(X(-3.8), cy, 5 * sc * 0.55, ry * 0.62, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,90,130,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#6a8a5a"; ctx.fillRect(xL - 2, cy - ry * 0.72, 4, ry * 0.72 - pup); ctx.fillRect(xL - 2, cy + pup, 4, ry * 0.72 - pup);
      /* cristallin : s'épaissit avec l'accommodation */
      var lw = (1.6 + a * 0.22) * sc;
      ctx.fillStyle = "rgba(255,214,120,.85)"; ctx.strokeStyle = "#a9741a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(xL, cy, Math.max(3, lw), pup * 1.02, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      S.draw.label(c, "cristallin", xL, cy - ry - 8, {color:"#a9741a", size:PX.fs(c, 11.5)});
      /* lunettes */
      var xg = Math.max(34, xL - (ph ? 70 : 96)), gy = cy - 50;
      geo.gx = xg; geo.gy = gy;
      if (Math.abs(Cc) > 0.01){
        var th = 2 + Math.abs(Cc) * 1.5, hh = 38;
        ctx.fillStyle = "rgba(14,127,150,.22)"; ctx.strokeStyle = P.teal; ctx.lineWidth = 2; ctx.beginPath();
        if (Cc > 0){ ctx.moveTo(xg, cy - hh); ctx.quadraticCurveTo(xg + th * 2, cy, xg, cy + hh); ctx.quadraticCurveTo(xg - th * 2, cy, xg, cy - hh); }
        else { ctx.moveTo(xg - th, cy - hh); ctx.lineTo(xg + th, cy - hh); ctx.quadraticCurveTo(xg - th * 0.2, cy, xg + th, cy + hh); ctx.lineTo(xg - th, cy + hh); ctx.quadraticCurveTo(xg + th * 0.2, cy, xg - th, cy - hh); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        S.draw.label(c, "lunettes " + S.fmt(Cc, 2) + " δ", xg, cy + hh + 14, {color:P.teal, size:PX.fs(c, 11.5)});
      } else S.draw.line(c, xg, cy - 38, xg, cy + 38, "rgba(14,127,150,.35)", 2, [3, 4]);
      PX.grip(c, xg, gy, P.teal, st.hint ? "glisse les lunettes" : null, 7);
      /* rayons */
      var x0 = 8, Lobj = xg - x0;
      [-1, 1].forEach(function(sg){
        var hObj = inf.value ? pup : pup * (1 + Lobj / Math.max(1, Math.min(dp.value * 1000 * sc, 1e5)) * 0.0), yStart = inf.value ? sg * pup : sg * pup * (0.25 + 0.75 * Math.min(1, 0.4 / dp.value));
        S.draw.line(c, x0, cy + yStart, xL, cy + sg * pup, P.amber, 2);
        var xEnd = isFinite(qmm) ? Math.min(c.W - 4, retX + 26, xL + qmm * sc) : retX + 20;
        var yAt = function(x){ return cy + sg * pup * (1 - (x - xL) / (isFinite(qmm) ? qmm * sc : 1e9)); };
        S.draw.line(c, xL, cy + sg * pup, xEnd, yAt(xEnd), sharp ? P.green : P.red, 2);
      });
      var fx = isFinite(qmm) ? xL + qmm * sc : null;
      if (fx != null && fx < c.W - 6) S.draw.dot(c, fx, cy, 4.5, sharp ? P.green : P.red);
      var blur = Math.min(40, Math.abs(a - need) * 6);
      if (!sharp){ ctx.fillStyle = "rgba(192,50,29,.35)"; ctx.beginPath(); ctx.ellipse(retX, cy, 3 + blur * 0.3, 3 + blur, 0, 0, 6.2832); ctx.fill(); }
      else S.draw.glow(c, retX, cy, 16, P.green, 0.8);
      S.draw.label(c, inf.value ? "objet à l'infini : rayons parallèles" : "objet à " + S.fmt(dp.value, 2) + " m : rayons divergents", x0 + 4, 14, {color:P.amber, align:"left", size:PX.fs(c, 11.5)});
      /* vue du patient */
      var bw = ph ? 62 : 74, bx = x0 + 4, by = c.H - bw - 8;
      S.draw.panel(c, bx, by, bw, bw, {fill:"#fff", stroke:sharp ? P.green : P.red, shadow:false});
      blurLetter(c, "E", bx + bw / 2, by + bw / 2 - 2, bw * 0.62, sharp ? 0 : Math.min(9, Math.abs(a - need) * 1.7 + 1), "#0f1b2d");
      S.draw.label(c, sharp ? "net" : "flou", bx + bw / 2, by - 10, {color:sharp ? P.green : P.red, size:11});
      var cinf = 1 / d - C0, far = C0 + Cc - 1 / d, near = Am + C0 + Cc - 1 / d;
      var farTxt = far > 1e-9 ? S.fmt(100 / far, 0) + " cm" : "∞", nearTxt = near > 1e-9 ? S.fmt(100 / near, 0) + " cm" : "∞";
      ro.set(0, sharp ? "NETTE" : (need < 0 ? "floue : image devant la rétine" : "floue : image derrière la rétine")); ro.set(1, S.fmt(a, 2) + " δ (max " + Am + ")"); ro.set(2, S.fmt(cinf, 2) + " δ"); ro.set(3, near < -1e-9 ? "aucune (même à l'infini, image derrière la rétine)" : near < 1e-9 ? "à l'infini seulement" : "de " + nearTxt + " à " + farTxt);
      nt.set(E.n + ". " + (sharp ? "L'image se forme sur la rétine : vision nette." : need < 0 ? "Le cristallin ne peut pas se « relâcher » davantage : trop convergent pour cet œil. Essaie une lentille divergente (C < 0)." : "Le cristallin ne peut pas accommoder assez : manque de convergence. Essaie une lentille convergente (C > 0)."), sharp ? "" : "warn");
    });
  }
});

var OBJ = [["rouge",[1,0,0]],["vert",[0,1,0]],["bleu",[0,0,1]],["jaune",[1,1,0]],["cyan",[0,1,1]],["magenta",[1,0,1]],["blanc",[1,1,1]]];
SFA.sim({
  id:"p4-c10-couleurs", ch:"c10", tag:"Couleurs",
  titre:"Mélanger les couleurs : lumières, pigments et objets éclairés",
  resume:"Trois lumières rouge, verte et bleue se superposent sur un écran noir (synthèse additive), des pigments cyan, magenta et jaune se superposent sur une feuille blanche (synthèse soustractive), un objet ne renvoie que certaines lumières.",
  but:"Choisis le mode. Lumières : règle les sources R, V, B, glisse les taches de lumière sur l'écran noir, touche une pastille R, V ou B pour allumer ou éteindre. Pigments : règle les quantités de cyan, magenta et jaune sur la feuille blanche. Objet éclairé : suis les rayons ; l'objet renvoie (pointillés) les lumières qu'il diffuse et absorbe les autres. Choisis la couleur de l'objet (ou touche-le) et la lumière qui l'éclaire. Essaie les défis.",
  aRetenir:"Lumières (additif) : rouge + vert = jaune, vert + bleu = cyan, rouge + bleu = magenta, R + V + B = blanc. Pigments et filtres (soustractif) : cyan + jaune = vert, magenta + jaune = rouge, cyan + magenta = bleu, C + M + J ≈ noir. Un objet n'a la couleur que de la lumière qu'il renvoie (diffuse).",
  piege:"Ne mélange pas les deux synthèses : le jaune est « rouge + vert » en lumière mais c'est une couleur primaire en peinture. Un objet rouge n'est pas « rouge » sous une lumière verte : il paraît noir, car il n'a aucune lumière rouge à renvoyer. (Modèle idéal : trois couleurs pures, pigments et objets parfaits ; un vrai mélange C + M + J donne plutôt un brun très foncé.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(580, Math.round(w * 1.3)) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    var md = k.seg("Mode", [["add","Lumières (additif)"],["sub","Pigments (soustractif)"],["obj","Objet éclairé"]], "add", stop);
    var a = k.slider("Rouge (R) / Cyan (C)", 0, 100, 5, 100, "%", stop);
    var b = k.slider("Vert (V) / Magenta (M)", 0, 100, 5, 100, "%", stop);
    var d = k.slider("Bleu (B) / Jaune (J)", 0, 100, 5, 0, "%", stop);
    var ob = k.select("Couleur de l'objet (mode « Objet éclairé »)", OBJ.map(function(o){ return [o[0], o[0]]; }), "rouge", stop);
    var defi = k.select("Défi", [["0","Aucun"],["j","Obtenir du jaune en lumières"],["w","Obtenir du blanc en lumières"],["v","Obtenir du vert avec des pigments"],["k","Obtenir du noir avec des pigments"],["n","Faire paraître un objet rouge noir (mode objet)"]], "0", stop);
    var demo = D.demo(k, function(){ st.di = -1; st.dt = 99; });
    var ro = k.readouts(["Résultat au centre"]);
    var nt = k.note("", "");
    var st = {T:0, di:-1, dt:99, from:null, to:null, drag:null, pos:[[0.5, 0.37], [0.38, 0.62], [0.62, 0.62]], hint:true}, G = null;
    var SEQ = [["add", 100, 100, 0], ["add", 100, 100, 100], ["add", 0, 100, 100], ["add", 100, 0, 100], ["sub", 100, 0, 100], ["sub", 100, 100, 100], ["sub", 0, 100, 100], ["obj", 100, 100, 100, "rouge"], ["obj", 0, 100, 0, "rouge"], ["obj", 100, 100, 0, "vert"]];
    var PURE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], PIG = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
    function NAME(v){ var q = v.map(function(x){ return x > 0.9 ? 1 : x < 0.1 ? 0 : -1; });
      if (q.indexOf(-1) < 0) return ["noir", "rouge", "vert", "jaune", "bleu", "magenta", "cyan", "blanc"][q[0] + 2 * q[1] + 4 * q[2]];
      if (Math.abs(v[0] - v[1]) < 0.06 && Math.abs(v[1] - v[2]) < 0.06) return "gris";
      return "nuance intermédiaire"; }
    function FEM(n){ return {blanc:"blanche", vert:"verte", bleu:"bleue", gris:"grise", noir:"noire", "nuance intermédiaire":"mélangée"}[n] || n; }
    function objCol(){ return OBJ.filter(function(q){ return q[0] === ob.value; })[0][1]; }
    function resOf(){ var A = a.value / 100, B = b.value / 100, Dd = d.value / 100, m = md.value;
      if (m === "add") return [A, B, Dd]; if (m === "sub") return [1 - A, 1 - B, 1 - Dd];
      var o = objCol(); return [A * o[0], B * o[1], Dd * o[2]]; }
    c.pointer(function(type, p){
      if (!G) return;
      if (type === "move"){ var hit = G.hit(p); c.cv.style.cursor = hit ? (hit.k === "disk" ? "grab" : "pointer") : "default"; return; }
      if (type === "down"){ var h = G.hit(p); if (!h) return; demo.stop(); st.hint = false;
        if (h.k === "src"){ var sl = [a, b, d][h.i]; sl.set(sl.value > 0 ? 0 : 100); k.redraw(); }
        else if (h.k === "obj"){ var ix = OBJ.map(function(o){ return o[0]; }).indexOf(ob.value); ob.set(OBJ[(ix + 1) % OBJ.length][0]); k.redraw(); }
        else st.drag = h; return; }
      if (type === "drag" && st.drag && st.drag.k === "disk"){ st.pos[st.drag.i] = [D.clamp((p.x - G.px) / G.pw, 0.15, 0.85), D.clamp((p.y - G.py) / G.ph, 0.18, 0.82)]; render(); }
      if (type === "up") st.drag = null;
    });
    /* étiquette d'une zone de recouvrement, si elle existe vraiment */
    function inside(x, y, g){ return Math.hypot(x - g[0], y - g[1]) < g[2]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, m = md.value, A = a.value / 100, B = b.value / 100, Dd = d.value / 100, amt = [A, B, Dd], res = resOf(), i;
      var ch = mob ? 64 : 60, top = 10 + ch + 10, px = 14, pw = W - 28, py = top + (mob ? 34 : 34), ph = H - py - (mob ? 30 : 28);
      G = {px:px, py:py, pw:pw, ph:ph, src:[], disk:[], obj:null, hit:function(p){ var j;
        for (j = 0; j < this.src.length; j++) if (Math.hypot(p.x - this.src[j][0], p.y - this.src[j][1]) < 18) return {k:"src", i:j};
        if (this.obj && Math.hypot(p.x - this.obj[0], p.y - this.obj[1]) < this.obj[2] + 8) return {k:"obj"};
        for (j = this.disk.length - 1; j >= 0; j--) if (Math.hypot(p.x - this.disk[j][0], p.y - this.disk[j][1]) < this.disk[j][2] * 0.85) return {k:"disk", i:j};
        return null; }};
      c.clear(); D.paper(ctx, W, H);
      /* pastilles R V B (ou C M J) au-dessus de la zone : touche pour allumer ou éteindre */
      var lab3 = m === "sub" ? ["C", "M", "J"] : ["R", "V", "B"], colS = m === "sub" ? ["#00a3d1", "#d4148a", "#e8c400"] : ["#e0281e", "#1f9e3a", "#2457d6"];
      var srcY = top + 14;
      lab3.forEach(function(t, j){ var x = W / 2 - 12 + (j - 1) * 76, on = amt[j] > 0.01;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = on ? colS[j] : "#ffffff"; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.strokeStyle = colS[j]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.stroke();
        D.T(ctx, t, x, srcY + 0.5, {s:13, w:800, c:on ? "#ffffff" : colS[j]}); D.T(ctx, Math.round(amt[j] * 100) + " %", x + 20, srcY, {s:11, w:700, c:D.MUT, a:"left"});
        G.src.push([x, srcY]); });
      if (m === "add" || m === "sub"){
        /* l'écran (noir) ou la feuille (blanche) ; en studio, couleurs physiques posées telles quelles (sans traduction de nuit) */
        var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; D.rr(ctx, px, py, pw, ph, 10); ctx.fillStyle = m === "add" ? "#11151c" : "#fdfcf8"; ctx.fill(); ctx.restore();
        if (dkS){ D.rr(ctx, px + 0.5, py + 0.5, pw - 1, ph - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.save(); D.rr(ctx, px, py, pw, ph, 10); ctx.clip();
        var R = Math.min(pw, ph) * 0.27;
        ctx.globalCompositeOperation = m === "add" ? "lighter" : "multiply";
        st.pos.forEach(function(q, j){ var dx = px + q[0] * pw, dy = py + q[1] * ph; G.disk.push([dx, dy, R]);
          var v = m === "add" ? PURE[j].map(function(x){ return x * amt[j]; }) : PIG[j].map(function(x){ return 1 - (1 - x) * amt[j]; });
          if (m === "add" && amt[j] < 0.01) return;
          ctx.fillStyle = D.rad(ctx, dx, dy, R - 2.5, R, [[0, D.rgb(v)], [1, m === "add" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)"]]); ctx.beginPath(); ctx.arc(dx, dy, R, 0, 6.2832); ctx.fill(); });
        ctx.restore();
        /* contour des taches éteintes */
        G.disk.forEach(function(g, j){ if (amt[j] < 0.01){ ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = m === "add" ? "rgba(220,226,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(g[0], g[1], g[2], 0, 6.2832); ctx.stroke(); ctx.restore(); } });
        /* noms des zones : chaque couleur seule, puis les recouvrements réels */
        var gc = [0, 0]; G.disk.forEach(function(g){ gc[0] += g[0] / 3; gc[1] += g[1] / 3; });
        function zoneCol(x, y){ var v = m === "add" ? [0, 0, 0] : [1, 1, 1]; G.disk.forEach(function(g, j){ if (!inside(x, y, g)) return; if (m === "add") for (var q = 0; q < 3; q++) v[q] += PURE[j][q] * amt[j]; else for (var r = 0; r < 3; r++) v[r] *= 1 - (1 - PIG[j][r]) * amt[j]; }); return v.map(function(x){ return Math.min(1, x); }); }
        var spots = [];
        G.disk.forEach(function(g){ var ux = g[0] - gc[0], uy = g[1] - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([g[0] + ux / ul * g[2] * 0.55, g[1] + uy / ul * g[2] * 0.55]); });
        [[0, 1], [1, 2], [0, 2]].forEach(function(pr){ var g1 = G.disk[pr[0]], g2 = G.disk[pr[1]], mx = (g1[0] + g2[0]) / 2, my = (g1[1] + g2[1]) / 2, ux = mx - gc[0], uy = my - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([mx + ux / ul * R * 0.28, my + uy / ul * R * 0.28]); });
        spots.push(gc);
        var need = [[0], [1], [2], [0, 1], [1, 2], [0, 2], [0, 1, 2]], used = {};
        spots.forEach(function(sp, si){ if (need[si].some(function(j){ return amt[j] < 0.05; })) return; var nIn = G.disk.filter(function(g){ return inside(sp[0], sp[1], g); }).length; if (!nIn) return; var v = zoneCol(sp[0], sp[1]), nm = NAME(v); if (nm === "nuance intermédiaire") return;
          if (m === "add" && nm === "noir") return; if (m === "sub" && nm === "blanc") return; if (used[nm]) return; used[nm] = 1;
          var lum = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; D.T(ctx, nm, sp[0], sp[1], lum > 0.5 ? {s:12, w:800, c:"#0f1b2d"} : {s:12, w:800, c:"#ffffff", halo:"rgba(0,0,0,.35)", hw:3}); });
        ctx._raw = raw0;
        D.T(ctx, m === "add" ? "écran dans le noir" : "feuille blanche éclairée en lumière blanche", px + 10, py + ph + 13, {s:11, w:700, c:D.MUT, a:"left"});
      } else {
        /* objet éclairé : rayons incidents (traits pleins) et lumière renvoyée (pointillés) vers l'œil */
        var oc = objCol(), ox = px + pw * 0.52, oy = py + ph * 0.6, orad = Math.min(pw * 0.2, ph * 0.21), ex = px + pw - 30, ey = py + ph * 0.16;
        var see = [A * oc[0], B * oc[1], Dd * oc[2]];
        /* lampes à gauche */
        var lampX = px + 28;
        [0, 1, 2].forEach(function(j){ var ly = py + ph * (0.14 + j * 0.16), on = amt[j] > 0.01, col = colS[j];
          D.box(ctx, lampX - 22, ly - 14, 38, 28, on ? "#e9edf2" : "#f4f6f8", 6); ctx.fillStyle = on ? col : "#c8cfd8"; D.rr(ctx, lampX + 11, ly - 11, 6, 22, 2); ctx.fill(); D.T(ctx, lab3[j], lampX - 4, ly + 0.5, {s:13, w:800, c:on ? col : "#9aa4b2"});
          if (!on) return;
          var tx = ox - orad * 0.72, ty = oy - orad * 0.55 + (j - 1) * orad * 0.35, ph2 = (st.T * 0.6 + j * 0.3) % 1;
          ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, lampX + 18, ly, tx, ty, col, 2.8, 11); ctx.restore();
          var qx = lampX + 18 + (tx - lampX - 18) * ph2, qy = ly + (ty - ly) * ph2; D.glow(ctx, qx, qy, 7, col, 0.8);
          if (oc[j] > 0.5){ var rx = ex - 10, ry = ey + (j - 1) * 8, ph3 = (st.T * 0.6 + j * 0.3 + 0.5) % 1; ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, tx + 4, ty, rx, ry, col, 2.6, 10, [8, 5]); ctx.restore(); D.glow(ctx, tx + (rx - tx) * ph3, ty + (ry - ty) * ph3, 6, col, 0.7); }
          else { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 4, ty - 4); ctx.lineTo(tx + 4, ty + 4); ctx.moveTo(tx + 4, ty - 4); ctx.lineTo(tx - 4, ty + 4); ctx.stroke(); }
        });
        /* l'objet : sa couleur = lumière reçue × ce qu'il renvoie */
        D.shadow(ctx, ox + 5, oy + orad * 1.05, orad * 1.1, orad * 0.22, 0.3);
        var base = see.map(function(x){ return 0.05 + 0.85 * x; }), raw1 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* couleur physique de l'objet : telle quelle en studio */
        ctx.fillStyle = D.rad(ctx, ox - orad * 0.35, oy - orad * 0.4, orad * 0.05, orad * 1.05, [[0, D.rgb(base.map(function(x){ return x + 0.18; }))], [0.4, D.rgb(base)], [1, D.rgb(base.map(function(x){ return x * 0.45; }))]]);
        ctx.beginPath(); ctx.arc(ox, oy, orad, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); ctx._raw = raw1;
        G.obj = [ox, oy, orad];
        D.T(ctx, "objet " + ob.value, ox, oy + orad + 16, {s:12, w:800, c:D.INK});
        D.T(ctx, "(couleur en lumière blanche)", ox, oy + orad + 31, {s:11, w:600, c:D.MUT});
        /* œil */
        ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.atan2(oy - ey, ox - ex)); ctx.fillStyle = "#fff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -11, 13, 0); ctx.quadraticCurveTo(0, 11, -13, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(-4, 0, 4.5, 0, 6.2832); ctx.fill(); ctx.restore();
        D.T(ctx, "œil", ex, ey - 20, {s:12, w:800, c:D.INK});
        /* légende des tracés */
        var ly2 = py + ph + 12; D.line(ctx, [[px + 4, ly2], [px + 24, ly2]], D.INK, 2.2); var w1 = D.T(ctx, "lumière reçue", px + 29, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        D.line(ctx, [[px + 44 + w1, ly2], [px + 64 + w1, ly2]], D.INK, 2.2, [6, 4]); var w2 = D.T(ctx, "renvoyée (diffusée)", px + 69 + w1, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (!mob) D.T(ctx, "× absorbée", px + 90 + w1 + w2, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (st.hint && !demo.on) D.tag(ctx, "touche l'objet : autre couleur", ox, py + 12, {s:12, c:D.MUT});
      }
      /* carte : la couleur obtenue, en grand */
      var nm = NAME(res), parts = m === "add" ? ["rouge", "vert", "bleu"].filter(function(t, j){ return amt[j] > 0.05; }) : m === "sub" ? ["cyan", "magenta", "jaune"].filter(function(t, j){ return amt[j] > 0.05; }) : null;
      var sub2 = m === "obj" ? (A + B + Dd < 0.03 ? "objet " + ob.value + " dans le noir" : "objet " + ob.value + " sous lumière " + FEM(NAME([A, B, Dd]))) : (parts.length ? parts.join(" + ") : (m === "add" ? "sources éteintes" : "feuille blanche")) + (m === "sub" ? " (pigments)" : " (lumières)");
      D.card(ctx, 10, 10, W - 20, ch);
      var sw = 38, raw2 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* pastille : la couleur obtenue, telle quelle en studio */
      ctx.beginPath(); ctx.arc(22 + sw / 2, 10 + ch / 2, sw / 2, 0, 6.2832); ctx.fillStyle = D.rgb(res); ctx.fill(); ctx._raw = raw2; ctx.strokeStyle = "#9aa4b2"; ctx.lineWidth = 1; ctx.stroke();
      D.T(ctx, (m === "obj" ? "on voit : " : "") + nm, 22 + sw + 12, 10 + ch * 0.38, {s:mob ? 20 : 22, w:800, a:"left"});
      D.T(ctx, sub2, 22 + sw + 12, 10 + ch * 0.74, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, m === "add" ? "synthèse additive" : m === "sub" ? "synthèse soustractive" : "lumière diffusée", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:m === "add" ? D.BLUE : m === "sub" ? "#a3206e" : D.GREEN});
      if (st.hint && !demo.on && m !== "obj") D.tag(ctx, m === "sub" ? "glisse les taches de pigment" : "glisse les taches · touche R, V ou B", W / 2, py + ph - 14, {s:12, c:D.MUT});
      ro.set(0, '<span style="display:inline-block;width:18px;height:18px;vertical-align:middle;border:1px solid #8a95a3;background:' + D.rgb(res) + '"></span> ' + nm + '<br><span style="font-size:12px;font-weight:600;color:#5f6b7a">' + (m === "add" ? "lumière" : "lumière renvoyée") + " : R " + Math.round(res[0] * 100) + " % · V " + Math.round(res[1] * 100) + " % · B " + Math.round(res[2] * 100) + " %</span>");
      var df = defi.value, msg = "", ok = false;
      if (df === "j"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd < 0.05; msg = "Défi jaune (lumières) : il faut R et V à fond, B à 0. " + (ok ? "Réussi !" : "Pas encore. Passe en mode additif."); }
      else if (df === "w"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi blanc (lumières) : R + V + B à fond. " + (ok ? "Réussi !" : "Pas encore."); }
      else if (df === "v"){ ok = m === "sub" && A > 0.95 && B < 0.05 && Dd > 0.95; msg = "Défi vert (pigments) : cyan + jaune, sans magenta. " + (ok ? "Réussi !" : "Pas encore. Passe en mode soustractif."); }
      else if (df === "k"){ ok = m === "sub" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi noir (pigments) : C + M + J à fond. " + (ok ? "Réussi ! (en vrai on obtient plutôt un brun foncé : les pigments ne sont pas idéaux)" : "Pas encore."); }
      else if (df === "n"){ ok = m === "obj" && ob.value === "rouge" && A < 0.05 && (B > 0.5 || Dd > 0.5); msg = "Défi : objet rouge qui paraît noir : éclaire-le sans lumière rouge (R = 0), avec du vert ou du bleu. " + (ok ? "Réussi !" : "Pas encore."); }
      else msg = m === "add" ? "Lumières : plus on ajoute de lumière, plus c'est clair. Les trois à fond donnent du blanc." : m === "sub" ? "Pigments : chaque couche absorbe une partie de la lumière blanche. Plus on en ajoute, plus c'est sombre." : "Un objet renvoie seulement les couleurs qu'il contient : couleur vue = lumière reçue × couleur de l'objet.";
      nt.set(msg, df !== "0" && !ok ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt;
        if (st.dt > 3.4){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; var q = SEQ[st.di]; st.from = [a.value, b.value, d.value]; if (md.value !== q[0]){ md.set(q[0]); st.from = q.slice(1, 4); } if (q[4]) ob.set(q[4]); st.to = q.slice(1, 4); }
        if (st.to){ var u = D.ease(st.dt / 0.8); a.set(Math.round(D.lerp(st.from[0], st.to[0], u))); b.set(Math.round(D.lerp(st.from[1], st.to[1], u))); d.set(Math.round(D.lerp(st.from[2], st.to[2], u))); }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c10-sthenope-lentille", ch:"c10", tag:"Comparaison",
  titre:"Sténopé ou lentille : netteté et lumière",
  resume:"Deux bancs côte à côte : une bougie, un trou d'épingle (sténopé) ou une lentille, et un écran. Le sténopé est net à toute distance mais sombre ; la lentille est lumineuse mais n'est nette qu'à la bonne distance.",
  but:"Glisse l'écran (les deux écrans bougent ensemble) ou la bougie, et compare les deux images renversées dans les vignettes du bas. Règle le diamètre du sténopé et l'ouverture de la lentille (distance focale f′ = 10 cm) : regarde la netteté et la luminosité. (Échelle verticale agrandie.)",
  aRetenir:"Sténopé : la lumière passe en ligne droite par le trou ; chaque point de la bougie donne sur l'écran une petite tache de diamètre « trou × (1 + distance trou–écran / distance bougie–trou) », proche de la taille du trou, quelle que soit la position de l'écran (image nette partout, renversée, mais très peu lumineuse). Lentille : chaque point donne un point, mais seulement si l'écran est à la bonne distance ; ailleurs, une tache floue. Elle capte beaucoup plus de lumière : (ouverture / diamètre du trou)² fois plus.",
  piege:"Agrandir le trou du sténopé rend l'image plus lumineuse, mais aussi plus floue : les taches grossissent. Et une lentille grande ouverte n'est nette que dans une plage étroite de positions de l'écran. (Optique géométrique : la diffraction par le très petit trou est négligée ; tache jugée nette en dessous de 2 mm.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(520, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 2 * 150 + 8 + 10 + 176 + 10 : 10 + 60 + 10 + 2 * 210 + 8 + 10; });
    function stop(){ demo.stop(); }
    var A = k.slider("Ouverture de la lentille", 2, 25, 1, 12, "mm", stop);
    var a = k.slider("Diamètre du sténopé", 0.1, 3, 0.1, 1, "mm", stop);
    var dd = k.slider("Distance trou (ou lentille) – écran", 5, 30, 0.5, 15, "cm", stop);
    var po = k.slider("Distance bougie – trou (ou lentille)", 15, 45, 1, 30, "cm", stop);
    var demo = D.demo(k, function(){ st.dt = 0; A.set(12); po.set(30); });
    var ro = k.readouts(["Tache du sténopé", "Tache de la lentille", "Lumière lentille / sténopé", "Écran net (lentille) à"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, drag:null, hint:true}, G = null, F = 10, HO = 5, NET = 2;
    /* démo : l'écran se promène (la lentille devient floue, pas le sténopé), puis le trou grossit */
    var TRK = [[0, 15, 1], [3, 15, 1], [5.4, 30, 1], [8.4, 8, 1], [10.4, 15, 1], [11.4, 15, 1], [13.6, 15, 3], [15.8, 15, 3], [17.8, 15, 0.2], [20.6, 15, 0.2], [21.8, 15, 1], [22.4, 15, 1]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var u = D.ease((t - TRK[i - 1][0]) / (TRK[i][0] - TRK[i - 1][0])); return [D.lerp(TRK[i - 1][1], TRK[i][1], u), D.lerp(TRK[i - 1][2], TRK[i][2], u)]; } return [15, 1]; }
    function model(){ var P = po.value, d = dd.value, q = F * P / (P - F); return {P:P, d:d, q:q, hi:HO * d / P, sp:a.value * (P + d) / P, sl:A.value * Math.abs(d - q) / q, rel:Math.pow(A.value / a.value, 2)}; }
    function geom(){
      var W = c.W, mob = W < 460, ch = mob ? 62 : 60, rh = mob ? 150 : 210, r0 = 10 + ch + 10, ins = mob ? 0 : 168, bw = W - 20 - (mob ? 0 : ins + 10), sx = (bw - 34) / 79, x0 = 10 + 18;
      return {W:W, H:c.H, mob:mob, ch:ch, rh:rh, ins:ins, bw:bw, rows:[r0, r0 + rh + 8], sx:sx, X:function(x){ return x0 + (x + 47) * sx; }, iy:r0 + 2 * rh + 8 + 10};
    }
    c.pointer(function(type, pt){
      if (!G) return;
      var m = model(), onS = false, onO = false;
      G.rows.forEach(function(r0){ if (pt.y < r0 || pt.y > r0 + G.rh) return; if (Math.abs(pt.x - G.X(m.d)) < 16) onS = true; else if (Math.abs(pt.x - G.X(-m.P)) < 18) onO = true; });
      if (type === "move"){ c.cv.style.cursor = onS || onO ? "ew-resize" : "default"; return; }
      if (type === "down"){ st.drag = onS ? "s" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; } }
      if ((type === "down" || type === "drag") && st.drag){
        var x = (pt.x - G.X(0)) / G.sx;
        if (st.drag === "s"){ var d = Math.round(D.clamp(x, 5, 30) * 2) / 2, q = F * po.value / (po.value - F); if (Math.abs(d - q) < 0.8) d = Math.round(q * 2) / 2; dd.set(d); }
        else po.set(Math.round(D.clamp(-x, 15, 45)));
        render(); }
      if (type === "up") st.drag = null;
    });
    /* bougie : corps + flamme ; base en (x, y), hauteur hh (px), renversée si inv */
    function candle(ctx, x, y, hh, inv, fl){
      var s = inv ? -1 : 1, bw = Math.max(4, hh * 0.22), hb = hh * 0.68;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, s);
      ctx.fillStyle = D.lin(ctx, -bw / 2, 0, bw / 2, 0, [[0, "#e9dcc4"], [0.45, "#fffaf0"], [1, "#d8c7a8"]]); ctx.fillRect(-bw / 2, -hb, bw, hb);
      ctx.strokeStyle = "#3a3a3a"; ctx.lineWidth = Math.max(1, hh * 0.02); ctx.beginPath(); ctx.moveTo(0, -hb); ctx.lineTo(0, -hb - hh * 0.05); ctx.stroke();
      var fh = hh * (0.3 + 0.02 * Math.sin(fl * 9)), fw = bw * 0.5;
      ctx.fillStyle = D.rad(ctx, 0, -hb - fh * 0.35, 1, fh * 0.6, [[0, "#fffbe0"], [0.5, "#ffd34d"], [1, "rgba(255,140,30,.9)"]]);
      ctx.beginPath(); ctx.moveTo(0, -hb - fh); ctx.quadraticCurveTo(fw * 1.3, -hb - fh * 0.35, 0, -hb - 1); ctx.quadraticCurveTo(-fw * 1.3, -hb - fh * 0.35, 0, -hb - fh); ctx.fill();
      ctx.restore();
    }
    var hasF = (function(){ try { return "filter" in document.createElement("canvas").getContext("2d"); } catch (e){ return false; } })();
    function render(){
      var ctx = c.ctx; G = geom(); var W = G.W, H = G.H, mob = G.mob, X = G.X, m = model(), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var xd = X(m.d), xo = X(-m.P), x0 = X(0);
      /* échelle verticale commune aux deux bancs, bornée pour que la lumière arrive toujours sur l'écran dans le cadre */
      var AXF = mob ? 0.56 : 0.54, ra = a.value / 10, rA = A.value / 10, lowPin = ra / 2 + (HO + ra / 2) / m.P * m.d, lowLens = HO * m.q / m.P * m.d / m.q + rA / 2 * Math.abs(1 - m.d / m.q);
      var low = Math.max(4.6, lowPin, lowLens), high = Math.max(4.6, HO * 1.38), vs = Math.min(G.rh * 0.42 / HO, (G.rh * (1 - AXF) - 10) / low, (G.rh * AXF - 26) / high);
      G.rows.forEach(function(r0, j){
        var pin = j === 0, rh = G.rh, ax = r0 + rh * AXF, Y = function(y){ return ax - y * vs; };
        D.card(ctx, 10, r0, G.bw, rh, {fill:"rgba(255,255,255,.92)"});
        ctx.save(); D.rr(ctx, 10, r0, G.bw, rh, 12); ctx.clip();
        D.line(ctx, [[X(-47), ax], [X(32), ax]], "rgba(95,107,122,.4)", 1, [6, 4]);
        /* faisceaux : depuis le haut de la flamme (jaune) et le pied de la bougie (orange) */
        var ap = pin ? a.value / 10 : A.value / 10, srcs = [[HO, "rgba(240,170,20,"], [0.2, "rgba(214,98,40,"]];
        srcs.forEach(function(sv){
          var ys = sv[0], yi = -ys * (pin ? m.d / m.P : m.q / m.P), xI = pin ? m.d : m.q;
          var top = [X(-m.P), Y(ys)], h1 = [x0, Y(ap / 2)], h2 = [x0, Y(-ap / 2)];
          function onScreen(yl){ if (pin) return yl + (yl - ys) / m.P * m.d; return yl + (yi - yl) / m.q * m.d; }
          var s1 = [xd, Y(onScreen(ap / 2))], s2 = [xd, Y(onScreen(-ap / 2))];
          ctx.fillStyle = sv[1] + ".28)"; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(h1[0], h1[1]); ctx.lineTo(h2[0], h2[1]); ctx.closePath(); ctx.fill();
          ctx.fillStyle = sv[1] + ".45)"; ctx.beginPath(); ctx.moveTo(h1[0], h1[1]);
          if (!pin && m.q < m.d){ var c0 = [X(m.q), Y(yi)]; ctx.lineTo(c0[0], c0[1]); ctx.lineTo(h2[0], h2[1]); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(s2[0], s2[1]); ctx.lineTo(s1[0], s1[1]); }
          else { ctx.lineTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.lineTo(h2[0], h2[1]); }
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = sv[1] + ".7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(h1[0], h1[1]); ctx.lineTo(s1[0], s1[1]); ctx.moveTo(top[0], top[1]); ctx.lineTo(h2[0], h2[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
          var chief = [top, [x0, Y(0)], [xd, Y(onScreen(0))]]; D.line(ctx, chief, sv[1] + ".95)", 2); var pu = D.along(chief, (st.T * 0.45 + (sv[0] > 1 ? 0 : 0.5)) % 1); D.glow(ctx, pu[0], pu[1], 7, "#ffd27a", 0.85);
          /* tache sur l'écran */
          var ya = Y(onScreen(ap / 2)), yb = Y(onScreen(-ap / 2)); ctx.fillStyle = sv[1] + "1)"; ctx.fillRect(xd - 4, Math.min(ya, yb) - 1, 4, Math.abs(yb - ya) + 2);
        });
        /* bougie */
        candle(ctx, xo, Y(0), HO * vs, false, st.T);
        ctx.fillStyle = "#8a7a62"; ctx.fillRect(xo - 9, Y(0), 18, 4);
        /* plaque percée ou lentille avec diaphragme */
        var ph = 4.6;
        if (pin){
          var gap = Math.max(1.2, ap * vs);
          ctx.fillStyle = D.lin(ctx, x0 - 3, 0, x0 + 3, 0, [[0, "#2a313b"], [0.5, "#4a5462"], [1, "#2a313b"]]);
          ctx.fillRect(x0 - 3, Y(ph), 6, Y(0) - gap / 2 - Y(ph)); ctx.fillRect(x0 - 3, Y(0) + gap / 2, 6, Y(-ph) - Y(0) - gap / 2);
        } else {
          var LRd = 2.2;
          ctx.fillStyle = D.lin(ctx, x0 - 7, 0, x0 + 7, 0, [[0, "rgba(150,195,235,.55)"], [0.5, "rgba(225,240,252,.9)"], [1, "rgba(130,180,225,.55)"]]); ctx.strokeStyle = "#2c4a6a"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(x0, Y(LRd)); ctx.quadraticCurveTo(x0 + 11, ax, x0, Y(-LRd)); ctx.quadraticCurveTo(x0 - 11, ax, x0, Y(LRd)); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#2a313b"; var gp = ap * vs / 2; ctx.fillRect(x0 - 10, Y(ph), 4, Y(0) - gp - Y(ph)); ctx.fillRect(x0 - 10, Y(0) + gp, 4, Y(-ph) - Y(0) - gp);
          [[-F, "F"], [F, "F′"]].forEach(function(q){ D.ball(ctx, X(q[0]), ax, 3, "#6236c4"); D.T(ctx, q[1], X(q[0]), ax + 11, {s:11, w:800, c:"#6236c4", halo:"#ffffff"}); });
        }
        /* écran */
        ctx.fillStyle = D.lin(ctx, xd - 2, 0, xd + 5, 0, [[0, "#f4f6f8"], [1, "#bcc4ce"]]); ctx.fillRect(xd, Y(ph), 5, Y(-ph) - Y(ph)); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.strokeRect(xd + 0.5, Y(ph), 4, Y(-ph) - Y(ph));
        ctx.restore();
        /* titres de ligne */
        /* titre de ligne : version courte si la pastille n'a pas la place à côté */
        var tagT = !pin && (pin ? m.sp : m.sl) < 0.05 ? "point net" : "tache " + S.fmt(pin ? m.sp : m.sl, (pin ? m.sp : m.sl) < 10 ? 1 : 0) + " mm", room = G.bw - 30 - D.tagW(ctx, tagT, {s:11}) - 10;
        var rt = pin ? "sténopé : trou de " + S.fmt(a.value, 1) + " mm" : "lentille f′ = 10 cm, ouverture " + S.fmt(A.value, 0) + " mm";
        if (D.tw(ctx, rt, 12, 800) > room) rt = pin ? "trou de " + S.fmt(a.value, 1) + " mm" : "lentille, ouverture " + S.fmt(A.value, 0) + " mm";
        if (D.tw(ctx, rt, 12, 800) > room) rt = pin ? "sténopé" : "lentille";
        D.T(ctx, rt, 22, r0 + 14, {s:12, w:800, c:pin ? "#8a4a10" : D.BLUE, a:"left"});
        var spot = pin ? m.sp : m.sl, ok = spot <= NET;
        D.tag(ctx, !pin && spot < 0.05 ? "point net" : "tache " + S.fmt(spot, spot < 10 ? 1 : 0) + " mm", 10 + G.bw - 8, r0 + 14, {s:11, c:ok ? D.GREEN : D.RED, a:"right"});
      });
      if (st.hint && !demo.on) D.tag(ctx, "glisse l'écran ou la bougie", 10 + G.bw / 2, G.rows[1] - 4, {s:11, c:D.MUT});
      /* ---- vignettes : ce que montrent les deux écrans ---- */
      var iw = mob ? (W - 30) / 2 : G.ins, ih = mob ? H - G.iy - 10 : G.rh;
      [0, 1].forEach(function(j){
        var pin = j === 0, bx = mob ? 10 + j * (iw + 10) : W - 10 - iw, iy = mob ? G.iy : G.rows[j], spot = pin ? m.sp : m.sl, ok = spot <= NET;
        D.card(ctx, bx, iy, iw, ih);
        var sq = Math.min(iw - 20, ih - 46), sx0 = bx + (iw - sq) / 2, sy0 = iy + 26, VIEW = 4;
        D.T(ctx, pin ? "écran du sténopé" : "écran de la lentille", bx + iw / 2, iy + 13, {s:11, w:800, c:pin ? "#8a4a10" : D.BLUE});
        D.raw(ctx, function(){
          ctx.save(); D.rr(ctx, sx0, sy0, sq, sq, 6); ctx.clip();
          ctx.fillStyle = D.lin(ctx, 0, sy0, 0, sy0 + sq, [[0, "#363d48"], [1, "#262c35"]]); ctx.fillRect(sx0, sy0, sq, sq);
          var pxcm = sq / VIEW, hh = m.hi * pxcm, bl = spot <= NET ? 0 : spot / 10 * pxcm / 4;
          /* luminosité relative : la plus lumineuse des deux images est à 1 (rapport de lumière (ouverture / trou)²) */
          var lum = 0.12 + 0.88 * Math.pow(Math.min(1, pin ? 1 / m.rel : m.rel), 0.35);
          if (!pin && bl < 3) D.glow(ctx, sx0 + sq / 2, sy0 + sq / 2 + hh * 0.3, hh * 0.55, "#ffe6a8", 0.35);
          if (bl > 2){ var cxp = sx0 + sq / 2, cyp = sy0 + sq / 2, Rp = D.clamp((hh + spot / 10 * pxcm) / 2, 10, sq * 0.7); ctx.fillStyle = D.rad(ctx, cxp, cyp, 0, Rp, [[0, "rgba(255,236,190," + (0.4 * lum) + ")"], [0.6, "rgba(255,236,190," + (0.2 * lum) + ")"], [1, "rgba(255,236,190,0)"]]); ctx.fillRect(sx0, sy0, sq, sq); }
          ctx.globalAlpha = lum * D.clamp(hh / (hh + 1.5 * bl), 0.3, 1);
          if (bl > 0.5 && hasF) ctx.filter = "blur(" + Math.min(24, bl).toFixed(1) + "px)";
          candle(ctx, sx0 + sq / 2, sy0 + sq / 2 - hh / 2, hh, true, st.T);
          ctx.filter = "none"; ctx.globalAlpha = 1;
          if (bl > 0.5 && !hasF){ for (var q = 0; q < 8; q++){ var an = q / 8 * 6.2832; ctx.globalAlpha = 0.12 * lum; candle(ctx, sx0 + sq / 2 + Math.cos(an) * bl, sy0 + sq / 2 - hh / 2 + Math.sin(an) * bl, hh, true, st.T); } ctx.globalAlpha = 1; }
          ctx.restore(); D.rr(ctx, sx0 + 0.5, sy0 + 0.5, sq - 1, sq - 1, 6); ctx.strokeStyle = "rgba(150,165,185,.5)"; ctx.lineWidth = 1; ctx.stroke();
        });
        D.T(ctx, (ok ? "nette" : spot < 2 * NET ? "un peu floue" : "floue") + (Math.abs(m.rel - 1) < 0.15 ? " · même lumière" : (pin === (m.rel > 1)) ? (Math.max(m.rel, 1 / m.rel) > 20 ? " · très sombre" : " · plus sombre") : " · plus lumineuse"), bx + iw / 2, iy + ih - 11, {s:11, w:800, c:ok ? D.GREEN : D.RED});
      });
      /* ---- carte du haut ---- */
      var relTxt = S.fmt(m.rel, m.rel < 10 ? 1 : 0);
      var hb = m.rel >= 1 ? "lentille : × " + relTxt + " de lumière" : "sténopé : × " + S.fmt(1 / m.rel, 1) + " de lumière", hs = "tache : sténopé " + S.fmt(m.sp, 1) + " mm · lentille " + (m.sl < 0.05 ? "point net" : S.fmt(m.sl, 1) + " mm");
      if (demo.on){ var tph = st.dt % TRK[TRK.length - 1][0];
        if (tph >= 3 && tph < 11.4){ hb = "sténopé : net partout"; hs = "lentille : nette à un seul endroit"; }
        else if (tph >= 11.4 && tph < 16.6){ hb = "trou plus grand = plus flou"; hs = "mais plus de lumière sur l'écran"; }
        else if (tph >= 16.6 && tph < 21.4){ hb = "petit trou = net mais sombre"; hs = "très peu de lumière passe par le trou"; } }
      D.head(ctx, 10, 10, W - 20, G.ch, hb, hs, {bs:mob ? 20 : 24, ss:mob ? 11.5 : 13});
      if (!mob && D.tw(ctx, hb, 24, 800) + D.tw(ctx, "image renversée", 13, 800) + 70 < W) D.T(ctx, "image renversée", W - 26, 10 + G.ch / 2, {s:13, w:800, a:"right", c:D.MUT});
      ro.set(0, S.fmt(m.sp, 2) + " mm"); ro.set(1, S.fmt(m.sl, 2) + " mm"); ro.set(2, "× " + S.fmt(m.rel, m.rel < 10 ? 2 : 0)); ro.set(3, S.fmt(m.q, 1) + " cm");
      nt.set("Bougie à " + S.fmt(m.P, 0) + " cm, écran à " + S.fmt(m.d, 1) + " cm : image renversée de " + S.fmt(m.hi, 1) + " cm. Sténopé → tache de " + S.fmt(m.sp, 2) + " mm" + (m.sp <= NET ? " (net)" : " (flou)") + " ; lentille → tache de " + S.fmt(m.sl, 2) + " mm" + (m.sl <= NET ? " (net)" : " (flou : l'écran net est à " + S.fmt(m.q, 1) + " cm)") + (m.rel >= 1 ? ". La lentille capte " + relTxt + " fois plus de lumière que ce trou." : ". Ici le trou est plus large que l'ouverture de la lentille : le sténopé capte " + S.fmt(1 / m.rel, 2) + " fois plus de lumière.") + (m.rel > 2 ? " (Image la plus sombre éclaircie à l'écran pour rester visible.)" : ""), "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); dd.set(Math.round(q[0] * 2) / 2); a.set(Math.round(q[1] * 10) / 10); }
      render();
    });
    lp.play();
  }
});
})();
