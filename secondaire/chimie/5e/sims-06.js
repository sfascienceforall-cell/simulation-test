/* Chapitre 6 · Calorimétrie et pouvoir calorifique */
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
/* ---------- le calorimètre en coupe : on verse, on agite, la courbe T(t) se trace, on extrapole (refonte lot J, 25/12/2026 : labo épuré) ---------- */
SFA.sim({
  id: "c5-c06-calorimetre", ch: "c06", tag: "Expérience virtuelle",
  titre: "Le calorimètre : mesurer ΔH et corriger les pertes",
  resume: "Un vrai calorimètre en coupe (vase isolant, agitateur, thermomètre) : on y ajoute le réactif, la courbe T(t) se trace, puis on extrapole pour corriger les pertes et on calcule ΔH par mole.",
  but: "Regarde l'expérience : on verse le réactif à t = 60 s, l'agitateur mélange, le thermomètre monte (ou descend) et la courbe se trace. Compare le ΔT lu à l'extremum de la courbe (maximum ou minimum) et le ΔT extrapolé (droite ajustée entre 100 et 220 s, prolongée jusqu'à t = 60 s), puis les deux ΔH avec la valeur de table. Change l'isolation (τ) et la capacité C du calorimètre. Glisse sur le graphe pour revoir un instant, clique sur le calorimètre pour recommencer.",
  aRetenir: "Énergie reçue par la solution et le calorimètre : Q = (m·c + C)·ΔT. Enthalpie molaire de réaction (énergie échangée par mole) : ΔH = −Q / n. Si la température monte, la réaction libère de l'énergie : elle est exothermique, ΔH < 0. Avec des pertes, l'extremum lu (maximum si la réaction est exothermique, minimum si elle est endothermique) sous-estime |ΔT| : on ajuste une droite sur le retour vers la température ambiante et on la prolonge jusqu'à l'instant du mélange.",
  piege: "Oublier la capacité C du calorimètre, ou prendre l'extremum de la courbe sans correction, donne un |ΔH| trop petit. Modèle simplifié : la masse du soluté est négligée devant celle de l'eau, c(solution) = c(eau) = 4,18 J/(g·K), pertes proportionnelles à (T − T<sub>ambiante</sub>) et volontairement exagérées pour être visibles (un calorimètre bien isolé perd beaucoup moins), mélange en ≈ 8 s. Valeurs de table arrondies.",
  build: function(k, S){
    var D = LABC, c = k.canvas(620, {studio:true}), CW = 4.18;
    D.adapt(c, function(w){ return w < 420 ? 600 : 620; });
    var R = {
      neu:["Neutralisation HCl + NaOH", -57, "liq"], naoh:["Dissolution de NaOH(s)", -44, "sol"], cacl2:["Dissolution de CaCl₂(s)", -83, "sol"],
      nh4no3:["Dissolution de NH₄NO₃(s)", 26, "sol"], kno3:["Dissolution de KNO₃(s)", 35, "sol"], nacl:["Dissolution de NaCl(s)", 4, "sol"]
    };
    var rx = k.select("Réaction", Object.keys(R).map(function(x){ return [x, R[x][0] + " (ΔH tabulé " + String(R[x][1]).replace("-", "−") + " kJ/mol)"]; }), "naoh", function(){ demo.stop(); run(); });
    var n = k.slider("Quantité n de réactif limitant", 0.01, 0.10, 0.005, 0.05, "mol", function(){ demo.stop(); run(); });
    var mw = k.slider("Masse d'eau", 50, 250, 10, 100, "g", function(){ demo.stop(); run(); });
    var Cc = k.slider("Capacité du calorimètre C", 0, 60, 5, 20, "J/K", function(){ demo.stop(); run(); });
    var tau = k.slider("Constante de pertes τ (grande = bien isolé)", 100, 3000, 50, 300, "s", function(){ demo.stop(); run(); });
    var useC = k.toggle("Tenir compte de C dans le calcul", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.di = 0; rx.set(SEQ[0]); run(); });
    var ro = k.readouts(["ΔT vrai (sans pertes)", "ΔT lu à l'extremum", "ΔT extrapolé", "ΔH (extremum)", "ΔH (extrapolé)", "ΔH tabulé"]);
    var nt = k.note("", "");
    var SEQ = ["naoh", "nh4no3", "neu", "cacl2"], st = {ts:0, hold:0, T:0, di:0, scrub:false}, G = {}, M = null;
    var T0 = 20, t0 = 60, TM = 8, W0 = 40, W1 = 160;
    var ADD = {neu:"ajout de soude NaOH(aq)", naoh:"ajout de NaOH(s)", cacl2:"ajout de CaCl₂(s)", nh4no3:"ajout de NH₄NO₃(s)", kno3:"ajout de KNO₃(s)", nacl:"ajout de NaCl(s)"};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    /* horloge de l'expérience : rapide, sauf autour de l'ajout (55 → 90 s) où elle ralentit */
    function speed(ts){ return ts < 55 ? 50 : ts < 90 ? 10 : 70; }
    function model(){
      var dH = R[rx.value][1] * 1000, C = Cc.value, mc = mw.value * CW + C, dTv = -n.value * dH / mc, tl = tau.value, Ts = [], T = T0, t, sub, tt;
      /* chaleur libérée en ≈ 8 s (source exponentielle, intégrée exactement sur chaque pas : total = ΔT vrai) ; pertes proportionnelles à (T − T0), constante τ */
      for (t = 0; t <= 600; t += 1){ Ts.push(T); for (sub = 0; sub < 4; sub++){ tt = t + sub * 0.25; T += (tt >= t0 ? dTv * (Math.exp(-(tt - t0) / TM) - Math.exp(-(tt + 0.25 - t0) / TM)) : 0) - (T - T0) / tl * 0.25; } }
      var imax = 0; Ts.forEach(function(v, i){ if (Math.abs(v - T0) > Math.abs(Ts[imax] - T0)) imax = i; });
      var xs = [], ys = [], i; for (i = t0 + W0; i <= t0 + W1; i++){ xs.push(i); ys.push(Ts[i]); }
      var mx = xs.reduce(function(a, b){ return a + b; }, 0) / xs.length, my = ys.reduce(function(a, b){ return a + b; }, 0) / ys.length, num = 0, den = 0;
      for (i = 0; i < xs.length; i++){ num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) * (xs[i] - mx); }
      var a = num / den, b0 = my - a * mx, Tex = a * t0 + b0;
      return {Ts:Ts, dTv:dTv, imax:imax, a:a, b0:b0, Tex:Tex, dTex:Tex - T0, dTmax:Ts[imax] - T0, dH:dH, mc:mc};
    }
    function run(){ M = model(); st.ts = 0; st.hold = 0; }
    function Tat(ts){ var i = Math.floor(ts), f = ts - i; if (i >= 600) return M.Ts[600]; return M.Ts[i] + (M.Ts[i + 1] - M.Ts[i]) * f; }
    function f2(v, sg){ return (sg && v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ","); }
    function pellet(x, y){ var ctx = c.ctx, dk = D.dk(ctx), f = function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1; D.ball(ctx, x, y, 3.3, "#f4f6f9"); ctx.restore(); ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x, y, 3.3, 0, 6.2832); ctx.stroke(); ctx.restore(); }; if (dk) D.raw(ctx, f); else f(); }   /* blancs aussi en studio */
    function f1(v){ return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1).replace(".", ","); }
    c.pointer(function(type, p){
      var g = G.gr, onG = g && p.x > g.l - 8 && p.x < g.r + 8 && p.y > g.t - 8 && p.y < g.b + 14, onC = G.cal && p.x > G.cal.x && p.x < G.cal.x + G.cal.w && p.y > G.cal.y && p.y < G.cal.y + G.cal.h;
      if (type === "move"){ c.cv.style.cursor = onG || st.scrub ? "ew-resize" : onC ? "pointer" : "default"; return; }
      if (type === "down" && onC){ demo.stop(); run(); return; }
      if (type === "down" && onG){ demo.stop(); st.scrub = true; }
      if ((type === "down" || type === "drag") && st.scrub){ st.ts = D.clamp((p.x - g.l) / (g.r - g.l) * 600, 0, 600); st.hold = 0; render(); }
      if (type === "up") st.scrub = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), r = R[rx.value], ts = st.ts, Tn = Tat(ts), exo = M.dTv > 0, i;
      var Cuse = useC.value ? Cc.value : 0, dHm = -(mw.value * CW + Cuse) * M.dTmax / n.value, dHe = -(mw.value * CW + Cuse) * M.dTex / n.value, Qex = (mw.value * CW + Cuse) * M.dTex;
      var tA = t0 + W0, tB2 = t0 + W1, showMax = ts >= M.imax + 3, showEx = ts >= tB2 + 10, fitU = D.clamp((ts - tB2 - 10) / 60, 0, 1), exU = D.clamp((ts - tB2 - 70) / 60, 0, 1), corr = exU >= 1, done = ts >= 600;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête, par étapes : T en direct → ΔT lu → ΔT corrigé → ΔH ---- */
      var hh = 72, big, small, bcol = D.INK; D.card(ctx, 10, 10, W - 20, hh);
      if (done){ big = "ΔH ≈ " + (dHe > 0 ? "+" : "") + f1(dHe / 1000) + " kJ/mol"; small = "Q = (m·c" + (useC.value ? " + C" : "") + ")·ΔT = " + f2(Qex / 1000) + " kJ · ΔH = −Q / n, n = " + n.value.toFixed(3).replace(".", ",") + " mol"; }
      else if (corr){ big = "ΔT corrigé = " + f2(M.dTex, 1) + " K"; small = "droite ajustée entre 100 et 220 s, prolongée jusqu'à t = 60 s"; bcol = D.RED; }
      else if (showMax){ big = "ΔT lu = " + f2(M.dTmax, 1) + " K"; small = "au " + (exo ? "maximum" : "minimum") + " de la courbe : les pertes ne sont pas corrigées"; bcol = D.ORANGE; }
      else { big = "T = " + f2(Tn) + " °C"; small = ADD[rx.value] + " à t = 60 s · n = " + n.value.toFixed(3).replace(".", ",") + " mol"; }
      var bs = mob ? 24 : 28; while (bs > 18 && D.tw(ctx, big, bs, 800) > W - 60 - (mob ? 0 : 130)) bs -= 0.5;
      D.T(ctx, big, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left", c:bcol});
      var chip = exo ? "exothermique" : "endothermique"; if (showMax && 26 + D.tw(ctx, big, bs, 800) + 24 + D.tagW(ctx, chip, {s:12}) < W - 24) D.tag(ctx, chip, W - 26, 10 + hh * 0.4, {s:12, a:"right", c:exo ? D.RED : D.BLUE});
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50 && done) small = "Q = " + f2(Qex / 1000) + " kJ · ΔH = −Q / n";
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- calorimètre en coupe ---- */
      var sy0 = 10 + hh + 10, sh = mob ? 262 : 272, cx0 = 10, cw = W - 20; D.card(ctx, cx0, sy0, cw, sh, {fill:"rgba(255,255,255,.9)"});
      var benchY = sy0 + sh - 20; ctx.fillStyle = dk ? "rgba(140,160,190,.12)" : D.lin(ctx, 0, benchY, 0, sy0 + sh, [[0, "#dfe4ea"], [1, "#eef1f5"]]); ctx.fillRect(cx0 + 1, benchY, cw - 2, sy0 + sh - benchY - 1);
      var dw = Math.min(180, cw * 0.44), dh = Math.min(166, sh - 100), dx = cx0 + cw * 0.3 - dw / 2, dy = benchY - dh, wall = 17;
      G.cal = {x:dx - 10, y:dy - 60, w:dw + 20, h:dh + 60};
      D.shadow(ctx, dx + dw / 2, benchY + 2, dw * 0.6, 5, 0.25);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, dx, dy, dw, dh, 14); ctx.fillStyle = dk ? D.lin(ctx, dx, 0, dx + dw, 0, [[0, "#2c3849"], [0.5, "#3a475a"], [1, "#222c3a"]]) : D.lin(ctx, dx, 0, dx + dw, 0, [[0, "#c9d0d8"], [0.45, "#f3f5f8"], [1, "#b7bfc9"]]); ctx.fill(); ctx.restore(); });
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; D.rr(ctx, dx, dy, dw, dh, 14); ctx.stroke();
      var ix = dx + wall, iy = dy + 8, iw = dw - 2 * wall, ih = dh - wall - 8;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, ix - 5, iy - 2, iw + 10, ih + 7, 12); ctx.fillStyle = dk ? "#141c29" : D.lin(ctx, ix - 5, 0, ix + iw + 5, 0, [[0, "#9aa4b1"], [0.15, "#e9edf2"], [0.5, "#ffffff"], [0.85, "#e9edf2"], [1, "#9aa4b1"]]); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(91,110,134,.55)"; ctx.lineWidth = 1; D.rr(ctx, ix - 5, iy - 2, iw + 10, ih + 7, 12); ctx.stroke(); ctx.restore();
      /* solution incolore */
      var lvl = 0.42 + 0.4 * (mw.value - 50) / 200, ly = iy + ih - ih * lvl, after = ts - t0;
      ctx.save(); D.rr(ctx, ix, iy, iw, ih, 9); ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "#f8fafc"; ctx.fill(); ctx.clip(); ctx.fillStyle = dk ? "rgba(180,200,225,.16)" : "rgba(214,226,238,.6)"; ctx.fillRect(ix, ly, iw, iy + ih - ly); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(ix, ly - 0.5, iw, 1.5);
      /* ajout : les grains (ou la soude) passent par l'entonnoir en ≈ 1 s, puis se dissolvent */
      var fx = ix + iw * 0.42, lidY = dy - 16;
      if (r[2] === "sol") for (i = 0; i < 28; i++){ var t1 = 57 + (i % 9) * 1.1 + Math.floor(i / 9) * 0.3, fall = D.clamp((ts - t1) / 4, 0, 1), al = D.clamp(1 - (ts - t1 - 6 - (i % 5) * 2) / 14, 0, 1);
        if (fall > 0 && fall < 1 || (fall >= 1 && al > 0)){ var gy = lidY + 4 + fall * (iy + ih - 10 - lidY - 4), gx = fx + Math.sin(i * 2.3) * (fall > 0.45 ? (fall - 0.45) * 70 : 0); if (gy > ly) gy = Math.min(gy, iy + ih - 8); ctx.globalAlpha = al; pellet(gx, gy); ctx.globalAlpha = 1; } }
      if (r[2] === "liq" && after > -3 && after < 8){ ctx.fillStyle = "rgba(200,225,245,.9)"; ctx.fillRect(fx - 2, lidY + 4, 4, (ly - lidY) * D.clamp((after + 3) / 2, 0, 1)); }
      ctx.restore();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; D.rr(ctx, ix, iy, iw, ih, 9); ctx.stroke();
      D.line(ctx, [[ix + iw - 9, iy + 10], [ix + iw - 9, iy + ih - 12]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.95)", 3);
      /* couvercle isolant */
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, dx - 6, lidY, dw + 12, 20, 6); ctx.fillStyle = dk ? D.lin(ctx, 0, lidY, 0, lidY + 20, [[0, "#3b4658"], [1, "#2a3344"]]) : D.lin(ctx, 0, lidY, 0, lidY + 20, [[0, "#ffffff"], [1, "#dfe4ea"]]); ctx.fill(); ctx.restore(); });
      ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, dx - 6, lidY, dw + 12, 20, 6); ctx.stroke();
      /* agitateur */
      var axS = ix + iw * 0.2, rotA = st.T * 9;
      ctx.fillStyle = D.lin(ctx, axS - 2, 0, axS + 2, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(axS - 2, lidY - 30, 4, iy + ih - 18 - (lidY - 30));
      var pwid = Math.abs(Math.cos(rotA)) * 16 + 3; ctx.fillStyle = dk ? "#9aa6b5" : "#6c7682"; D.rr(ctx, axS - pwid, iy + ih - 24, 2 * pwid, 7, 2); ctx.fill();
      D.ball(ctx, axS, lidY - 33, 6, "#2b3442"); D.T(ctx, "agitateur", axS - 10, lidY - 33, {s:11, w:700, a:"right", c:D.MUT});
      /* sonde */
      var pxP = ix + iw * 0.74; ctx.fillStyle = D.lin(ctx, pxP - 3, 0, pxP + 3, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(pxP - 2.5, lidY - 34, 5, iy + ih - 20 - (lidY - 34)); D.ball(ctx, pxP, iy + ih - 20, 3.6, "#8a939e");
      /* entonnoir et étiquette de l'ajout */
      ctx.fillStyle = dk ? "rgba(160,190,230,.15)" : "rgba(230,238,246,.95)"; ctx.beginPath(); ctx.moveTo(fx - 15, lidY - 28); ctx.lineTo(fx + 15, lidY - 28); ctx.lineTo(fx + 3, lidY - 9); ctx.lineTo(fx + 3, lidY + 4); ctx.lineTo(fx - 3, lidY + 4); ctx.lineTo(fx - 3, lidY - 9); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.stroke();
      if (r[2] === "sol") for (i = 0; i < 10; i++){ var tg = 55 + i * 1.1, fz = D.clamp((ts - tg) / 2, 0, 1); if (ts > tg - 3 && fz < 1){ var gy2 = lidY - 36 + fz * 34 + (i % 3) * 2; pellet(fx - 6 + (i * 5) % 12, gy2); } }
      if (ts > 45 && ts < 95){ var la = D.clamp(Math.min((ts - 45) / 5, (95 - ts) / 5), 0, 1), aw = D.tagW(ctx, ADD[rx.value], {s:13}); ctx.save(); ctx.globalAlpha = la; D.tag(ctx, ADD[rx.value], D.clamp(fx, cx0 + 8 + aw / 2, cx0 + cw - 8 - aw / 2), sy0 + 16, {s:13, c:D.ORANGE}); ctx.restore(); }
      D.T(ctx, "vase isolant (vide entre deux parois)", dx + dw / 2, benchY + 10, {s:11, w:700, c:D.MUT});
      /* thermomètre numérique */
      var tw = mob ? 118 : 138, th2 = 78, tx = cx0 + cw - tw - 14, ty = sy0 + 30;
      D.box(ctx, tx, ty, tw, th2, "#e9edf2", 10); D.lcd(ctx, tx + 10, ty + 10, tw - 20, 36, f2(Tn) + " °C", mob ? 17 : 20);
      D.T(ctx, "t = " + Math.round(ts) + " s", tx + tw / 2, ty + th2 - 14, {s:12, w:800, c:D.MUT});
      ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#3a3f47"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(pxP, lidY - 34); ctx.bezierCurveTo(pxP + 2, lidY - 46, tx - 40, ty + th2 * 0.6, tx, ty + th2 * 0.6); ctx.stroke(); ctx.restore();
      var iso = tau.value < 800 ? "modèle : pertes exagérées" : "modèle : pertes faibles";
      var lines = [["n = " + n.value.toFixed(3).replace(".", ",") + " mol", D.INK], ["m(eau) = " + mw.value + " g", D.MUT], ["C = " + Cc.value + " J/K", D.MUT], [iso, D.MUT]];
      lines.forEach(function(L, j){ D.T(ctx, L[0], tx + tw, ty + th2 + 22 + j * 18, {s:j === 3 && mob ? 11 : 12, w:j ? 700 : 800, a:"right", c:L[1]}); });
      /* ---- courbe T(t) ---- */
      var gy0 = sy0 + sh + 10, gh = H - gy0 - 10; D.card(ctx, cx0, gy0, cw, gh);
      var gl = cx0 + 46, gr = cx0 + cw - 18, gt = gy0 + 30, gb = gy0 + gh - 34;
      var lo = Math.min(T0, T0 + M.dTv, M.Tex), hi = Math.max(T0, T0 + M.dTv, M.Tex), fr = 24 / (gb - gt), pad = Math.max(1, fr * (hi - lo + 1) / (1 - fr));   /* au moins 24 px du côté du point corrigé, pour son étiquette */
      if (exo){ lo -= 1; hi += pad; } else { lo -= pad; hi += 1; } if (hi - lo < 4){ lo -= 1.5; hi += 1.5; }
      function X(t){ return gl + t / 600 * (gr - gl); } function Y(v){ return gb - (v - lo) / (hi - lo) * (gb - gt); }
      G.gr = {l:gl, r:gr, t:gt, b:gb};
      D.T(ctx, "T (°C)", cx0 + 14, gy0 + 13, {s:11, w:800, a:"left", c:D.INK}); D.T(ctx, "t (s)", gr, gb + 24, {s:11, w:800, a:"right", c:D.INK});
      D.T(ctx, mob ? "↔ glisse pour revoir" : "↔ glisse sur la courbe pour revoir un instant", cx0 + cw - 14, gy0 + 13, {s:11, w:700, a:"right", c:D.MUT});
      var stp = (hi - lo) > 30 ? 10 : (hi - lo) > 12 ? 4 : (hi - lo) > 6 ? 2 : 1;
      for (var v = Math.ceil(lo / stp) * stp; v <= hi; v += stp){ D.line(ctx, [[gl, Y(v)], [gr, Y(v)]], "rgba(19,35,58,.07)", 1); D.T(ctx, String(v), gl - 6, Y(v), {s:11, w:700, a:"right", c:D.MUT}); }
      for (var tt = 0; tt <= 600; tt += 100) D.T(ctx, String(tt), X(tt), gb + 12, {s:11, w:700, c:D.MUT});
      D.line(ctx, [[gl, gt], [gl, gb], [gr, gb]], "rgba(19,35,58,.35)", 1.2);
      D.line(ctx, [[X(t0), gt], [X(t0), gb]], "rgba(19,35,58,.15)", 1, [3, 3]);
      /* fenêtre d'ajustement 100-220 s, légèrement surlignée */
      if (showEx){ ctx.save(); ctx.globalAlpha = Math.min(1, fitU * 3); ctx.fillStyle = dk ? "rgba(255,122,122,.13)" : "rgba(200,55,45,.08)"; ctx.fillRect(X(tA), gt, X(tB2) - X(tA), gb - gt); ctx.restore(); }
      var pts = []; for (i = 0; i <= Math.floor(ts); i += 2) pts.push([X(i), Y(M.Ts[i])]); pts.push([X(ts), Y(Tn)]);
      D.line(ctx, pts, D.BLUE, 2.6);
      /* droite ajustée : trait plein sur sa fenêtre, puis prolongée en pointillés jusqu'à t = 60 s ; décalée de 3 px pour rester lisible sur la courbe */
      if (showEx){ var offY = exo ? -3 : 3, LY = function(t){ return Y(M.a * t + M.b0) + offY; }, xf = D.lerp(tB2, tA, fitU), wh = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.95)";
        D.line(ctx, [[X(tB2), LY(tB2)], [X(xf), LY(xf)]], wh, 6); D.line(ctx, [[X(tB2), LY(tB2)], [X(xf), LY(xf)]], D.RED, 3);
        if (exU > 0){ var xe = D.lerp(tA, t0, exU); D.line(ctx, [[X(tA), LY(tA)], [X(xe), LY(xe)]], wh, 6); D.line(ctx, [[X(tA), LY(tA)], [X(xe), LY(xe)]], D.RED, 3, [5, 5]); }
        if (!corr){ var lt = exU > 0 ? "droite prolongée jusqu'à t = 60 s" : "droite ajustée : 100 à 220 s", lw = D.tw(ctx, lt, 12, 800);
          D.T(ctx, lt, D.clamp(X(t0) + 12, gl + 4, gr - 4 - lw), Y(M.Tex) + (exo ? -15 : 15), {s:12, w:800, a:"left", c:D.RED, halo:dk ? null : "rgba(255,255,255,.92)"}); } }
      if (corr){ var xa = X(t0) - 9, y0a = Y(T0), y1a = Y(M.Tex); D.arrow(ctx, xa, (y0a + y1a) / 2, xa, y1a + (exo ? 1 : -1), D.RED, 2, 7); D.arrow(ctx, xa, (y0a + y1a) / 2, xa, y0a + (exo ? -1 : 1), D.RED, 2, 7);
        if (xa - 26 > gl) D.T(ctx, "ΔT", xa - 5, (y0a + y1a) / 2, {s:13, w:800, a:"right", c:D.RED});
        D.ball(ctx, X(t0), Y(M.Tex), 5, D.RED); D.tag(ctx, "corrigé : " + f2(M.dTex, 1) + " K", X(t0) + 12, Y(M.Tex) + (exo ? -15 : 15), {s:14, a:"left", c:D.RED}); }
      if (showMax){ D.ball(ctx, X(M.imax), Y(M.Ts[M.imax]), 5.5, D.ORANGE);
        var ymx = Y(M.Ts[M.imax]), lyM = exo ? ymx + Math.max(42, (gb - ymx) * 0.7) : ymx - Math.max(42, (ymx - gt) * 0.7), lxM = X(M.imax) + 28;
        D.line(ctx, [[X(M.imax) + 3, ymx + (exo ? 4 : -4)], [lxM - 3, lyM + (exo ? -7 : 7)]], D.ORANGE, 1.2, [3, 3]);
        D.T(ctx, (exo ? "max" : "min") + " : " + f2(M.dTmax, 1) + " K", lxM, lyM, {s:14, w:800, a:"left", c:D.ORANGE, halo:dk ? null : "rgba(255,255,255,.92)"}); }
      D.T(ctx, "ajout à t = 60 s", X(t0) + 5, exo ? gb - 9 : gt + 9, {s:11, w:700, a:"left", c:D.MUT});
      D.ball(ctx, X(ts), Y(Tn), 4.5, D.BLUE);
      /* lectures */
      ro.set(0, f2(M.dTv, 1) + " K"); ro.set(1, f2(M.dTmax, 1) + " K"); ro.set(2, f2(M.dTex, 1) + " K");
      ro.set(3, (dHm > 0 ? "+" : "") + f1(dHm / 1000) + " kJ/mol"); ro.set(4, (dHe > 0 ? "+" : "") + f1(dHe / 1000) + " kJ/mol"); ro.set(5, (r[1] > 0 ? "+" : "") + String(r[1]).replace("-", "−") + " kJ/mol");
      var dr = Math.abs(dHe / 1000 - r[1]) / Math.abs(r[1]);
      nt.set((exo ? "Température qui monte : réaction exothermique (ΔH < 0). " : "Température qui baisse : réaction endothermique (ΔH > 0). ") + (!useC.value && Cc.value > 0 ? "Tu ne comptes pas C : les deux ΔH sont trop petits en valeur absolue." : "Le point orange est le " + (exo ? "maximum" : "minimum") + " lu sur la courbe ; le point rouge est l'extrapolation à t = 60 s (droite ajustée entre 100 et 220 s, puis prolongée) : elle se rapproche du ΔT vrai (sans pertes) quand l'isolation est meilleure (τ grand).") + " Écart de ΔH extrapolé par rapport à la table : " + S.fmt(dr * 100, 0) + " %.", !useC.value && Cc.value > 0 ? "warn" : "ok");
    }
    k.draw(function(){ if (!M) M = model(); render(); });
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt;
      if (!st.scrub){ if (st.ts < 600) st.ts = Math.min(600, st.ts + dt * speed(st.ts)); else { st.hold += dt; if (st.hold > 3.5){ if (demo.on){ st.di = (st.di + 1) % SEQ.length; rx.set(SEQ[st.di]); } run(); } } }
      render();
    });
    run(); lp.play();
  }
});

SFA.sim({
  id: "c5-c06-combustibles", ch: "c06", tag: "Comparaison",
  titre: "Quel combustible ? Énergie, encombrement et CO₂",
  resume: "Hydrogène, méthane, butane, essence, éthanol, charbon, bois : par kg, par litre, et CO₂ émis.",
  but: "Fixe l'énergie dont tu as besoin. Compare la masse ou le volume de chaque combustible, et le CO₂ émis. Bascule « par kg » / « par litre », puis règle l'humidité du bois.",
  aRetenir: "Le pouvoir calorifique est l'énergie libérée par unité de masse (MJ/kg) ou de volume (MJ/L). L'hydrogène gagne par kg (≈ 143 MJ/kg) mais perd par litre à l'état gazeux (≈ 0,012 MJ/L). Les hydrocarbures émettent d'autant plus de CO₂ par MJ qu'ils sont riches en carbone ; l'hydrogène n'émet pas de CO₂ à la combustion.",
  piege: "Le classement change selon l'unité : kg ou litre. Un bois humide donne moins d'énergie utile : une partie sert à évaporer l'eau. Valeurs calculées à partir des enthalpies de combustion (eau liquide) et de masses molaires arrondies ; volumes : gaz à 20 °C sous 1 atm (24 L/mol), masses volumiques arrondies.",
  build: function(k, S){
    var pal = S.draw.palette;
    var F = [
      {id: "H2", n: "Hydrogène (gaz)", dh: 286, M: 2, nC: 0, rho: 2 / 24 / 1000, col: "#6fb3e8"},
      {id: "CH4", n: "Méthane (gaz)", dh: 890, M: 16, nC: 1, rho: 16 / 24 / 1000, col: "#7bc8a4"},
      {id: "C4", n: "Butane (liquide)", dh: 2877, M: 58, nC: 4, rho: 0.58, col: "#f1c071"},
      {id: "C8", n: "Essence (octane)", dh: 5470, M: 114, nC: 8, rho: 0.70, col: "#e08f6a"},
      {id: "EtOH", n: "Éthanol", dh: 1367, M: 46, nC: 2, rho: 0.79, col: "#b79adf"},
      {id: "C", n: "Charbon", dh: 394, M: 12, nC: 1, rho: 0.85, col: "#777"},
      {id: "bois", n: "Bois", dh: 2820, M: 162, nC: 6, rho: 0.45, col: "#b58b5e"}
    ];
    var RH = function(w){ return w < 460 ? 50 : 56; };
    var c = k.canvas(0, {ratio: 0.8}); Object.defineProperty(c, "ratio", {get: function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return (102 + F.length * RH(w) + 8) / w; }, configurable: true}); c.resize();
    var g = k.canvas(250);
    var per = k.seg("Comparer par", [["kg", "masse (kg)"], ["L", "volume (litres)"]], "kg");
    var E = k.slider("Énergie utile voulue", 1, 100, 1, 17, "MJ");
    var hum = k.slider("Humidité du bois", 0, 60, 5, 20, "%");
    var ro = k.readouts(["Meilleur par " + "unité choisie", "Le moins de CO₂"]);
    var nt = k.note("100 L d'eau de 15 °C à 55 °C demandent 100 000 × 4,18 × 40 ≈ 16,7 MJ.", "");
    var tm = 0, disp = null, dispC = null;
    k.loop(function(dt, t){ tm = t; k.redraw(); }).play();
    function data(f){
      var e = f.dh / f.M;   /* MJ/kg : kJ/mol ÷ g/mol = kJ/g = MJ/kg */
      if (f.id === "bois"){ var h = hum.value / 100; e = (1 - h) * e - h * 2.44; }
      var mass = E.value / e;     /* kg de combustible */
      var rhoKgL = f.rho;    /* masse volumique en kg par litre */
      var vol = mass / rhoKgL;    /* litres */
      var co2 = f.nC > 0 ? (f.id === "bois" ? mass * (1 - hum.value / 100) * 6 * 44 / 162 : mass * 1000 / f.M * f.nC * 44 / 1000) : 0;   /* kg de CO2 */
      return {e: e, mass: mass, vol: vol, co2: co2, ev: e * rhoKgL};
    }
    function lin(ctx, x0, y0, x1, y1, st){ var gg = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(q){ gg.addColorStop(q[0], q[1]); }); return gg; }
    /* objets dessinés : bouteille de gaz, cartouche, bidon, bouteille, charbon, bûche (centrés en x, posés sur y) */
    function icon(ctx, id, x, y, s, col){
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.fillStyle = "rgba(15,27,45,.14)"; ctx.beginPath(); ctx.ellipse(0, 0, 17, 3.2, 0, 0, 6.2832); ctx.fill();
      if (id === "H2" || id === "CH4"){   /* bouteille de gaz haute pression */
        ctx.fillStyle = lin(ctx, -9, 0, 9, 0, [[0, C5.shade(col, -0.35)], [0.4, C5.shade(col, 0.35)], [1, C5.shade(col, -0.45)]]);
        S.draw.rrect({ctx: ctx}, -9, -36, 18, 36, 8); ctx.fill(); ctx.fillRect(-9, -8, 18, 8);
        ctx.fillStyle = "#8b96a5"; ctx.fillRect(-3, -42, 6, 7); ctx.fillStyle = "#5b6676"; ctx.fillRect(-7, -45, 14, 4); ctx.fillRect(3, -41, 6, 3);
        ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.font = "800 8px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(id === "H2" ? "H₂" : "CH₄", 0, -18);
      } else if (id === "C4"){   /* cartouche de camping */
        ctx.fillStyle = lin(ctx, -13, 0, 13, 0, [[0, "#1f4f9e"], [0.4, "#4f86d8"], [1, "#183f80"]]);
        ctx.beginPath(); ctx.moveTo(-13, -4); ctx.lineTo(-13, -20); ctx.quadraticCurveTo(-13, -28, 0, -29); ctx.quadraticCurveTo(13, -28, 13, -20); ctx.lineTo(13, -4); ctx.quadraticCurveTo(13, 0, 0, 0); ctx.quadraticCurveTo(-13, 0, -13, -4); ctx.fill();
        ctx.fillStyle = "#f1c071"; ctx.fillRect(-13, -17, 26, 7); ctx.fillStyle = "#9aa5b3"; ctx.fillRect(-3, -34, 6, 6);
      } else if (id === "C8"){   /* bidon d'essence */
        ctx.fillStyle = lin(ctx, -14, 0, 14, 0, [[0, "#a8261a"], [0.45, "#e04a35"], [1, "#8f1f15"]]);
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-14, -26); ctx.lineTo(-6, -32); ctx.lineTo(14, -32); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#7a170e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-2, -32); ctx.lineTo(-2, -38); ctx.lineTo(10, -38); ctx.lineTo(10, -32); ctx.stroke();
        ctx.fillStyle = "#3b3f46"; ctx.fillRect(-15, -36, 6, 6);
        ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-9, -6); ctx.lineTo(9, -24); ctx.moveTo(-9, -24); ctx.lineTo(9, -6); ctx.stroke();
      } else if (id === "EtOH"){   /* bouteille d'alcool à brûler */
        ctx.fillStyle = "rgba(200,225,240,.55)"; ctx.strokeStyle = "#7d8ea3"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-9, -22); ctx.quadraticCurveTo(-9, -28, -4, -30); ctx.lineTo(-4, -38); ctx.lineTo(4, -38); ctx.lineTo(4, -30); ctx.quadraticCurveTo(9, -28, 9, -22); ctx.lineTo(9, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(183,154,223,.85)"; ctx.fillRect(-8.4, -16, 16.8, 15.4); ctx.fillStyle = "#fff"; ctx.fillRect(-7, -14, 14, 7);
        ctx.fillStyle = "#6236c4"; ctx.fillRect(-4.5, -42, 9, 5); ctx.fillStyle = "#6236c4"; ctx.font = "800 5.5px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("ÉTHANOL", 0, -10.5);
      } else if (id === "C"){   /* tas de charbon */
        [[-10, -6, 7], [0, -7, 8], [10, -6, 7], [-5, -15, 7], [6, -15, 7], [0, -23, 6]].forEach(function(q, i){
          ctx.fillStyle = lin(ctx, q[0] - q[2], q[1] - q[2], q[0] + q[2], q[1] + q[2], [[0, "#6c7480"], [0.5, "#2c3138"], [1, "#16191d"]]);
          ctx.beginPath(); for (var a = 0; a < 6; a++){ var an = a / 6 * 6.2832 + i, rr = q[2] * (0.8 + 0.2 * ((a + i) % 2)); a ? ctx.lineTo(q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr) : ctx.moveTo(q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); });
      } else {   /* bûches */
        [[-1, -7], [1, -7], [0, -18]].forEach(function(q){
          var cx = q[0] * 8, cy = q[1];
          ctx.fillStyle = lin(ctx, 0, cy - 6, 0, cy + 6, [[0, "#a0703f"], [0.5, "#7a4f28"], [1, "#5e3a1c"]]); S.draw.rrect({ctx: ctx}, cx - 16, cy - 6, 26, 12, 4); ctx.fill();
          ctx.fillStyle = "#e7c48e"; ctx.beginPath(); ctx.ellipse(cx + 10, cy, 4.5, 6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#b8874f"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(cx + 10, cy, 2.5, 3.5, 0, 0, 6.2832); ctx.stroke();
        });
      }
      ctx.restore();
    }
    /* chauffe-eau : la tâche à accomplir, avec sa flamme */
    function heater(ctx, x, y, h){
      var w = h * 0.55;
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.12)"; ctx.beginPath(); ctx.ellipse(x, y + 2, w * 0.7, 4, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#c9d2de"], [0.4, "#f7f9fc"], [1, "#b3becc"]]); S.draw.rrect(c, x - w / 2, y - h, w, h - 10, w * 0.3); ctx.fill(); ctx.strokeStyle = "#8a97a8"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "rgba(47,127,209,.18)"; S.draw.rrect(c, x - w / 2 + 4, y - h * 0.62, w - 8, h * 0.48, 4); ctx.fill();
      var fl = 9 + Math.sin(tm * 9) * 1.5 + Math.sin(tm * 14) * 1;
      ctx.fillStyle = "rgba(255,140,30,.9)"; C5.flame(ctx, x, y - 2, fl, 5, Math.sin(tm * 7) * 1.5); ctx.fill(); ctx.fillStyle = "rgba(80,120,255,.85)"; C5.flame(ctx, x, y - 2, fl * 0.45, 3, 0); ctx.fill();
      ctx.restore();
    }
    k.draw(function(){
      c.clear(); g.clear();
      var D = F.map(data), byL = per.value === "L", i, ctx = c.ctx, W = c.W, rh = RH(W), phn = W < 460;
      var vals = D.map(function(d){ return byL ? d.vol : d.mass; }), mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      var len = function(v){ return byL ? (Math.log(v / mn) / Math.LN10 + 0.3) / (Math.log(mx / mn) / Math.LN10 + 0.3) : v / mx; };
      if (!disp || disp.byL !== byL) disp = {byL: byL, v: vals.map(function(){ return 0; })};
      vals.forEach(function(v, j){ disp.v[j] += (len(v) - disp.v[j]) * 0.12; });
      /* en-tête : la tâche (chauffer de l'eau) */
      var hb = ctx.createLinearGradient(0, 0, 0, 78); hb.addColorStop(0, "#fff7ec"); hb.addColorStop(1, "#fdecd6"); ctx.fillStyle = hb; S.draw.rrect(c, 6, 6, W - 12, 70, 10); ctx.fill();
      heater(ctx, 40, 72, 62);
      S.draw.text(c, "Besoin : " + S.fmt(E.value, 0) + " MJ utiles", 74, 26, {size: phn ? 14 : 16, align: "left", color: pal.ink, weight: 800});
      S.draw.text(c, "≈ de quoi chauffer " + S.fmt(E.value * 1e6 / (4180 * 40), 0) + " L d'eau de 15 °C à 55 °C", 74, 48, {size: 11.5, align: "left", color: "#8a5a12"});
      S.draw.text(c, byL ? "Volume à emporter (litres) · échelle logarithmique" : "Masse à emporter (kg)", 10, 90, {size: 12, align: "left", color: pal.grey});
      var ix = phn ? 26 : 36, lx = phn ? 56 : 74, Wb = W - lx - 66, y0 = 102;
      var best = 0, low = 0; for (i = 1; i < F.length; i++){ if (vals[i] < vals[best]) best = i; if (D[i].co2 < D[low].co2) low = i; }
      F.forEach(function(f, j){
        var yb = y0 + j * rh, yc = yb + rh * 0.62, w = Math.max(3, disp.v[j] * Wb);
        if (j % 2 === 0){ ctx.fillStyle = "#f7f9fc"; ctx.fillRect(4, yb, W - 8, rh); }
        if (j === best) S.draw.glow(c, ix, yb + rh * 0.55, rh * 0.75, "#f4c542", 0.5);
        icon(ctx, f.id, ix, yb + rh - 5, (rh - 8) / 44, f.col);
        S.draw.text(c, f.n, lx, yb + 13, {size: 11.5, align: "left", color: j === best ? pal.green : pal.ink, weight: j === best ? 800 : 700});
        ctx.fillStyle = lin(ctx, 0, yc - 8, 0, yc + 8, [[0, C5.shade(f.col, 0.35)], [1, C5.shade(f.col, -0.15)]]); S.draw.rrect(c, lx, yc - 8, w, 16, 5); ctx.fill();
        S.draw.text(c, S.fmt(vals[j], vals[j] < 1 ? 3 : vals[j] < 100 ? 1 : 0) + (byL ? " L" : " kg"), lx + w + 5, yc, {size: 12, align: "left", color: pal.ink});
      });
      /* CO₂ : barres « fumée » avec bouffées qui montent */
      var cm = Math.max.apply(null, D.map(function(d){ return d.co2; })); cm = Math.max(cm, 0.001);
      if (!dispC) dispC = D.map(function(){ return 0; });
      S.draw.text(g, "CO₂ émis (kg) pour cette énergie", 8, 12, {size: 12, align: "left", color: pal.grey});
      var rh2 = (g.H - 26) / F.length, gx0 = phn ? 96 : 112, gctx = g.ctx;
      F.forEach(function(f, j){ var y = 24 + j * rh2 + rh2 / 2; dispC[j] += (D[j].co2 / cm - dispC[j]) * 0.12; var w = Math.max(0, dispC[j] * (g.W - gx0 - 70));
        S.draw.text(g, f.n.replace(" (gaz)", "").replace(" (liquide)", "").replace(" (octane)", ""), 8, y, {size: 12, align: "left"});
        gctx.fillStyle = lin(gctx, 0, y - rh2 * 0.3, 0, y + rh2 * 0.3, [[0, "#9aa4b1"], [1, "#69737f"]]); S.draw.rrect(g, gx0, y - rh2 * 0.3, Math.max(0.1, w), rh2 * 0.6, 4); gctx.fill();
        if (D[j].co2 > 0.005){ for (var q = 0; q < 3; q++){ var ph = (tm * 0.35 + q / 3 + j * 0.17) % 1, rr = (3 + 5 * Math.sqrt(D[j].co2 / cm)) * (0.6 + ph); gctx.fillStyle = "rgba(120,130,145," + (0.35 * (1 - ph)) + ")"; gctx.beginPath(); gctx.arc(gx0 + w + 4 + ph * 14, y - ph * rh2 * 0.6, rr, 0, 6.2832); gctx.fill(); } }
        S.draw.text(g, D[j].co2 > 0 ? S.fmt(D[j].co2, 2) : "0 (seulement H₂O)", gx0 + w + (D[j].co2 > 0.005 ? 24 : 5), y, {size: 12, align: "left", color: D[j].co2 > 0 ? pal.ink : pal.teal}); });
      ro.set(0, F[best].n + " : " + S.fmt(vals[best], vals[best] < 1 ? 3 : 1) + (byL ? " L" : " kg")); ro.set(1, F[low].n + " : " + S.fmt(D[low].co2, 1) + " kg");
      var eh = D[0].e, ehv = D[0].ev;
      nt.set("Énergie par kg : H₂ " + S.fmt(eh, 0) + " MJ/kg, mais seulement " + S.fmt(ehv * 1000, 1) + " kJ par litre de gaz (≈ 20 °C, 1 atm) ; essence " + S.fmt(D[3].e, 1) + " MJ/kg et " + S.fmt(D[3].ev, 1) + " MJ/L. Bois à " + hum.value + " % d'humidité : " + S.fmt(D[6].e, 1) + " MJ/kg utiles.", "");
    });
  }
});

SFA.sim({
  id: "c5-c06-hess", ch: "c06", tag: "Puzzle",
  titre: "Loi de Hess : construis une réaction avec ce que tu connais",
  resume: "Combine trois combustions pour obtenir l'enthalpie de formation du méthane.",
  but: "Objectif : C(s) + 2 H₂(g) → CH₄(g). Règle les coefficients a, b, c de chaque équation donnée (négatif = on l'inverse) jusqu'à ce que toutes les espèces intermédiaires s'annulent. Lis alors ΔH.",
  aRetenir: "L'enthalpie est une fonction d'état : ΔH ne dépend que de l'état initial et final, pas du chemin. On combine des réactions connues : on multiplie une équation par un coefficient (ΔH aussi) ; si on l'inverse, ΔH change de signe. ΔH_cible = a·ΔH₁ + b·ΔH₂ + c·ΔH₃.",
  piege: "Quand on inverse une équation, le signe de ΔH s'inverse ; quand on la multiplie, ΔH est multiplié aussi. Les valeurs sont arrondies : on trouve −76 kJ/mol ici (valeur de table : environ −75 kJ/mol).",
  build: function(k, S){
    var pal = S.draw.palette;
    var SP = ["C", "H₂", "CH₄", "O₂", "CO₂", "H₂O"];
    var EQ = [
      {t: "(1) C + O₂ → CO₂", dh: -394, v: [-1, 0, 0, -1, 1, 0]},
      {t: "(2) H₂ + ½ O₂ → H₂O", dh: -286, v: [0, -1, 0, -0.5, 0, 1]},
      {t: "(3) CH₄ + 2 O₂ → CO₂ + 2 H₂O", dh: -890, v: [0, 0, -1, -2, 1, 2]}
    ];
    var TG = [-1, -2, 1, 0, 0, 0];
    var c = k.canvas(290);
    var co = [k.slider("a (équation 1, −394 kJ)", -2, 2, 0.5, 1, ""), k.slider("b (équation 2, −286 kJ)", -2, 2, 0.5, 1, ""), k.slider("c (équation 3, −890 kJ)", -2, 2, 0.5, 1, "")];
    var hint = false;
    k.button("Indice", function(){ hint = !hint; });
    var ro = k.readouts(["Somme pondérée des ΔH", "Espèces qui ne s'annulent pas", "État"]);
    var nt = k.note("", "");
    k.draw(function(){
      var cf = co.map(function(s){ return s.value; }), net = [0, 0, 0, 0, 0, 0], tot = 0, i, j;
      for (i = 0; i < 3; i++){ tot += cf[i] * EQ[i].dh; for (j = 0; j < 6; j++) net[j] += cf[i] * EQ[i].v[j]; }
      var resid = []; for (j = 0; j < 6; j++){ var d = Math.abs(net[j] - TG[j]); if (d > 1e-9) resid.push(SP[j] + " (" + (net[j] - TG[j] > 0 ? "+" : "") + S.fmt(net[j] - TG[j], 1) + ")"); }
      var ok = resid.length === 0;
      c.clear();
      var x0 = 16, bw = (c.W - 40) / 4, sc = 1, cum = 0, vals = [cf[0] * EQ[0].dh, cf[1] * EQ[1].dh, cf[2] * EQ[2].dh], mx = 100, mn = -100, run = 0;
      for (i = 0; i < 3; i++){ run += vals[i]; mx = Math.max(mx, run, 0); mn = Math.min(mn, run); }
      mx += 40; mn -= 40; if (mx - mn < 200) mx = mn + 200;
      var Y = function(v){ return 22 + (mx - v) / (mx - mn) * (c.H - 100); }, y0 = Y(0);
      S.draw.line(c, x0, y0, c.W - 10, y0, pal.grey, 1.5);
      S.draw.text(c, "enthalpie cumulée (kJ/mol)", 6, 8, {size: 12, align: "left", color: pal.grey});
      cum = 0;
      for (i = 0; i < 3; i++){
        var from = cum, to = cum + vals[i]; cum = to;
        c.ctx.fillStyle = vals[i] < 0 ? "#f2b7b0" : "#b7c9f2"; var yt = Math.min(Y(from), Y(to)), hh = Math.abs(Y(from) - Y(to));
        c.ctx.fillRect(x0 + i * bw + 4, yt, bw - 12, Math.max(1, hh));
        S.draw.text(c, "×" + S.fmt(cf[i], 1).replace("−", "−") + " éq. " + (i + 1), x0 + i * bw + bw / 2 - 2, c.H - 38, {size: 12});
        S.draw.text(c, S.fmt(vals[i], 0), x0 + i * bw + bw / 2 - 2, Y(to) + (vals[i] < 0 ? 12 : -12), {size: 12});
      }
      c.ctx.fillStyle = ok ? "#9fd3bd" : "#d9dde3"; var yt2 = Math.min(Y(0), Y(tot)); c.ctx.fillRect(x0 + 3 * bw + 4, yt2, bw - 12, Math.max(1, Math.abs(Y(tot) - Y(0))));
      S.draw.text(c, "total", x0 + 3 * bw + bw / 2 - 2, c.H - 38, {size: 12}); S.draw.text(c, S.fmt(tot, 0), x0 + 3 * bw + bw / 2 - 2, Y(tot) + (tot < 0 ? 12 : -12), {size: 12, color: ok ? pal.green : pal.ink});
      S.draw.text(c, ok ? "ΔH(C + 2 H₂ → CH₄) = −76 kJ/mol" : "les espèces ne s'annulent pas encore", c.W / 2, c.H - 12, {size: 13, color: ok ? pal.green : pal.red});
      ro.set(0, S.fmt(tot, 0) + " kJ/mol"); ro.set(1, ok ? "aucune" : resid.join(" ; ")); ro.set(2, ok ? "cible atteinte" : "à ajuster");
      nt.set(ok ? "Réussi : (1) + 2 × (2) − (3) donne C + 2 H₂ → CH₄ : ΔH = −394 + 2(−286) − (−890) = −76 kJ/mol." : hint ? "Indice : CH₄ doit être un PRODUIT : inverse l'équation 3 (c = −1). C est un réactif comme dans (1) : a = 1. Il faut 2 H₂ : b = 2." : "Regarde la liste des espèces en trop ; les nombres entre parenthèses indiquent l'excès (+) ou le manque (−) dans le bilan.", ok ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "c5-c06-canette", ch: "c06", tag: "Niche utile",
  titre: "Une calorie alimentaire : brûler un aliment sous une canette",
  resume: "On brûle un aliment sous une canette d'eau : combien d'énergie dans 1 g ? Et que perd-on ?",
  but: "Choisis un aliment, la masse brûlée, l'eau de la canette et le rendement du montage. Calcule l'énergie mesurée et compare-la à la valeur réelle : qu'est-ce qui change quand tu améliores le rendement ?",
  aRetenir: "Q reçue par l'eau = m(eau)·c·ΔT. Énergie par gramme mesurée = Q / m(aliment brûlé). 1 kcal = 4,18 kJ. Une partie de la chaleur s'échappe dans l'air : la valeur mesurée est toujours INFÉRIEURE à la valeur réelle (rendement η = Q reçue / Q libérée).",
  piege: "Ne divise pas par la masse de l'aliment avant brûlage, mais par la masse effectivement brûlée (différence de pesée). Le rendement d'un montage « canette » est faible (20 à 50 %). Les valeurs énergétiques sont des valeurs de tables arrondies (± quelques %).",
  build: function(k, S){
    var pal = S.draw.palette, CW = 4.18;
    var A = {
      cac: ["Cacahuète", 24, "#c9a06a"], noix: ["Noix", 27, "#a97d52"], choc: ["Chocolat noir", 23, "#5a3a2a"], sucre: ["Sucre", 17, "#f2efe6"], pain: ["Pain", 11, "#d9b57a"], huile: ["Huile", 38, "#e8c840"]
    };
    var c = k.canvas(352), g = k.canvas(190);
    var al = k.select("Aliment", Object.keys(A).map(function(x){ return [x, A[x][0] + " (≈ " + A[x][1] + " kJ/g)"]; }), "cac", function(){ rerun(); });
    var dm = k.slider("Masse d'aliment brûlée", 0.2, 2, 0.1, 0.8, "g", function(){ rerun(); });
    var mw = k.slider("Eau dans la canette", 100, 300, 10, 200, "g");
    var eta = k.slider("Rendement du montage η", 10, 70, 5, 30, "%");
    var burn = {p: 0, on: true};
    function rerun(){ burn.p = 0; burn.on = true; }
    k.button("Allumer l'aliment (relancer)", rerun, true);
    var ro = k.readouts(["Énergie libérée (réelle)", "Énergie reçue par l'eau", "ΔT de l'eau", "Valeur mesurée", "Valeur réelle"]);
    var nt = k.note("", "");
    var tm = 0;
    k.loop(function(dt, t){ tm = t; if (burn.on){ burn.p += dt / 6; if (burn.p >= 1){ burn.p = 1; burn.on = false; } } k.redraw(); }).play();
    k.draw(function(){
      var e = A[al.value][1], Qr = e * dm.value, Qe = Qr * eta.value / 100, dT = Qe * 1000 / (mw.value * CW), emes = Qe / dm.value, p = burn.p, ctx = c.ctx;
      c.clear(); g.clear();
      var cx = c.W / 2 + 14, base = 276, Tnow = 20 + dT * p;
      C5.bench(c, base);
      /* potence */
      ctx.fillStyle = "#5b6678"; ctx.fillRect(cx - 120, 20, 7, base - 20); S.draw.rrect(c, cx - 138, base - 8, 44, 10, 4); ctx.fill(); ctx.fillRect(cx - 120, 22, 86, 6);
      /* canette (coupe) : eau qui se réchauffe */
      var hot = Math.min(1, Math.max(0, (Tnow - 20) / 60)), wc = "rgb(" + Math.round(190 + 50 * hot) + "," + Math.round(224 - 30 * hot) + "," + Math.round(246 - 70 * hot) + ")";
      C5.beaker(c, cx - 62, 30, 124, 138, wc, 0.84, {taper: 0});
      S.draw.text(c, "canette : " + mw.value + " g d'eau", cx, 18, {size: 12, color: pal.grey});
      C5.thermo(c, cx + 36, 44, 96, Tnow, 15, 100, S.fmt(Tnow, 1) + " °C");
      /* aliment + flamme */
      var left = Math.max(0, 1 - p), fl = (burn.on || p < 1) ? (30 + 28 * dm.value) * (0.55 + 0.45 * left) : 0;
      ctx.fillStyle = "#6b7686"; ctx.fillRect(cx - 2, base - 22, 4, 22); ctx.beginPath(); ctx.moveTo(cx - 16, base); ctx.lineTo(cx + 16, base); ctx.lineTo(cx, base - 8); ctx.closePath(); ctx.fillStyle = "#4a5568"; ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, base - 30, 13 * (0.4 + 0.6 * left), 8 * (0.4 + 0.6 * left), 0, 0, 6.3); ctx.fillStyle = left > 0.02 ? A[al.value][2] : "#33302c"; ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.4)"; ctx.stroke();
      if (fl > 2){
        var wob = Math.sin(tm * 9) * 2.5;
        S.draw.glow(c, cx, base - 30 - fl / 2, 46 + fl * 0.4, "#ffb23a", 0.35);
        ctx.fillStyle = "rgba(255,120,30,.8)"; C5.flame(ctx, cx, base - 34, fl, 12 + fl * 0.08, wob); ctx.fill();
        ctx.fillStyle = "rgba(255,210,70,.9)"; C5.flame(ctx, cx, base - 34, fl * 0.7, 7 + fl * 0.04, wob * 0.7); ctx.fill();
        ctx.fillStyle = "rgba(80,110,255,.8)"; C5.flame(ctx, cx, base - 34, fl * 0.25, 4, 0); ctx.fill();
      }
      S.draw.text(c, A[al.value][0], cx, base + 16, {size: 12, color: pal.grey});
      /* flux d'énergie : utile (vert) et perdue (rouge) */
      var fu = 10 + 60 * eta.value / 100, fp = 10 + 60 * (1 - eta.value / 100);
      S.draw.arrow(c, cx + 2, base - 34 - fl - 4, cx + 2, 176, pal.green, 3.4);
      S.draw.label(c, S.fmt(Qe, 1) + " kJ utiles", cx + 12, 186, {color: pal.green, align: "left", size: 12});
      S.draw.arrow(c, cx - 22, base - 70, cx - 22 - fp * 0.8, base - 100, pal.red, 3); S.draw.arrow(c, cx + 24, base - 70, cx + 24 + fp * 0.8, base - 100, pal.red, 3);
      S.draw.label(c, "perdu : " + S.fmt(Qr - Qe, 1) + " kJ", cx - 32, base - 78, {color: pal.red, align: "right", size: 12});
      /* balance */
      S.draw.display(c, S.fmt(dm.value + 0.6 - dm.value * p, 2) + " g", 62, base - 30, {w: 98, h: 46, caption: "balance (aliment)", size: 18});
      /* bilan : part utile / perdue */
      var bw = c.W - 40, yb = base + 36;
      ctx.fillStyle = pal.red; ctx.fillRect(20, yb, bw, 12); ctx.fillStyle = pal.green; ctx.fillRect(20, yb, bw * eta.value / 100, 12);
      S.draw.text(c, "η = " + eta.value + " % reçus par l'eau", 24, yb + 22, {size: 11.5, color: pal.green, align: "left"}); S.draw.text(c, (100 - eta.value) + " % perdus", c.W - 24, yb + 22, {size: 11.5, color: pal.red, align: "right"});
      var ax = S.draw.axes(g, {x0: 0, x1: 2, y0: 0, y1: 120, xl: "masse brûlée (g)", yl: "ΔT (K)", stepX: 0.5, stepY: 20, l: 50});
      S.draw.fn(g, ax, function(x){ return e * x * eta.value / 100 * 1000 / (mw.value * CW); }, pal.acc, 2.6);
      S.draw.line(g, ax.X(0), ax.Y(80), ax.X(2), ax.Y(80), pal.red, 1, [3, 4]); S.draw.dot(g, ax.X(dm.value), ax.Y(Math.min(dT, 120)), 6, pal.red);
      ro.set(0, S.fmt(Qr, 1) + " kJ"); ro.set(1, S.fmt(Qe, 1) + " kJ"); ro.set(2, "+" + S.fmt(dT, 1) + " K"); ro.set(3, S.fmt(emes, 1) + " kJ/g = " + S.fmt(emes / 4.18, 1) + " kcal/g"); ro.set(4, e + " kJ/g = " + S.fmt(e / 4.18, 1) + " kcal/g");
      nt.set(dT > 80 ? "L'eau approcherait de l'ébullition (20 + " + S.fmt(dT, 0) + " > 100 °C) : le modèle n'est plus valable. Augmente la masse d'eau ou brûle moins." : "Valeur mesurée = " + S.fmt(emes, 1) + " kJ/g : seulement " + eta.value + " % de la valeur réelle. Un meilleur montage (η plus grand) rapproche la mesure de " + e + " kJ/g.", dT > 80 ? "warn" : "");
    });
  }
});
