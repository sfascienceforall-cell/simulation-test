/* Chapitre 4 · Courant alternatif, transformateur et réseau */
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
  id: "p6-c04-oscilloscope", ch: "c04", tag: "Classique",
  titre: "L'oscilloscope : lire une tension alternative",
  resume: "Règle l'écran (ms/div, V/div) et lis l'amplitude, la période, la fréquence et la valeur efficace.",
  but: "Un signal sinusoïdal u(t) = U_max·sin(2π·f·t) s'affiche sur un écran de 10 × 8 divisions. Change le signal et les réglages de l'oscilloscope ; vérifie tes lectures avec les valeurs affichées. Le bouton « Prise du secteur » charge le réseau.",
  aRetenir: "On lit la période T sur l'axe horizontal (nombre de divisions × base de temps), puis f = 1/T ; on lit l'amplitude U_max sur l'axe vertical (divisions × sensibilité). La valeur efficace est U_eff = U_max/√2 : c'est la tension continue qui chaufferait autant. La prise du secteur : U_eff = 230 V, U_max ≈ 325 V, f = 50 Hz, T = 20 ms.",
  piege: "Les 230 V d'une prise sont une valeur efficace, pas la valeur maximale (325 V). Le voltmètre indique U_eff, l'oscilloscope montre U_max. Si la sensibilité est trop grande ou la base de temps mal choisie, le signal paraît écrasé ou trop serré : adapte les réglages.",
  build: function(k, S){
    var c = k.canvas(330), P = S.draw.palette;
    var U = k.slider("Tension maximale U_max", 1, 340, 1, 5, "V");
    var f = k.slider("Fréquence f", 5, 1000, 5, 100, "Hz");
    var tb = k.select("Base de temps", [["0.1", "0,1 ms/div"], ["0.2", "0,2 ms/div"], ["0.5", "0,5 ms/div"], ["1", "1 ms/div"], ["2", "2 ms/div"], ["5", "5 ms/div"], ["10", "10 ms/div"], ["20", "20 ms/div"]], "2");
    var sv = k.select("Sensibilité verticale", [["0.5", "0,5 V/div"], ["1", "1 V/div"], ["2", "2 V/div"], ["5", "5 V/div"], ["10", "10 V/div"], ["50", "50 V/div"], ["100", "100 V/div"]], "2");
    var eff = k.toggle("Montrer ±U_eff (pointillés)", false);
    k.button("Prise du secteur : 230 V, 50 Hz", function(){ U.set(325); f.set(50); tb.set("5"); sv.set("100"); });
    k.button("Signal de départ", function(){ U.set(5); f.set(100); tb.set("2"); sv.set("2"); });
    var ro = k.readouts(["Période T", "Fréquence f", "U_max", "U_eff = U_max/√2", "U crête à crête"]);
    var nt = k.note("", "ok");
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, L = 12, R = 12, T = 12, B = 24, gw = (W - L - R) / 10, gh = (H - T - B) / 8;
      var tbv = parseFloat(tb.value), svv = parseFloat(sv.value);
      ctx.fillStyle = "#0f1b2d"; ctx.fillRect(L, T, W - L - R, H - T - B);
      ctx.strokeStyle = "rgba(120,200,160,.28)"; ctx.lineWidth = 1;
      for (var i = 0; i <= 10; i++){ ctx.beginPath(); ctx.moveTo(L + i * gw, T); ctx.lineTo(L + i * gw, T + 8 * gh); ctx.stroke(); }
      for (i = 0; i <= 8; i++){ ctx.beginPath(); ctx.moveTo(L, T + i * gh); ctx.lineTo(L + 10 * gw, T + i * gh); ctx.stroke(); }
      ctx.strokeStyle = "rgba(120,200,160,.6)"; ctx.beginPath(); ctx.moveTo(L, T + 4 * gh); ctx.lineTo(L + 10 * gw, T + 4 * gh); ctx.moveTo(L + 5 * gw, T); ctx.lineTo(L + 5 * gw, T + 8 * gh); ctx.stroke();
      /* trace */
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, 10 * gw, 8 * gh); ctx.clip(); ctx.strokeStyle = "#7CFC9A"; ctx.lineWidth = 2.4; ctx.beginPath();
      var n = Math.round(10 * gw);
      for (i = 0; i <= n; i++){ var t = (i / n * 10 * tbv) / 1000, u = U.value * Math.sin(2 * Math.PI * f.value * t), y = T + 4 * gh - u / svv * gh; if (i) ctx.lineTo(L + i, y); else ctx.moveTo(L, y); }
      ctx.stroke();
      if (eff.value){ ctx.setLineDash([6, 5]); ctx.strokeStyle = "#f4c542"; ctx.lineWidth = 1.8; var ue = U.value / Math.SQRT2; [1, -1].forEach(function(s){ var yy = T + 4 * gh - s * ue / svv * gh; ctx.beginPath(); ctx.moveTo(L, yy); ctx.lineTo(L + 10 * gw, yy); ctx.stroke(); }); }
      ctx.restore();
      ctx.fillStyle = "#5f6b7a"; ctx.font = "600 12px Mulish, system-ui"; ctx.textAlign = "center";
      ctx.fillText("10 divisions × " + S.fmt(tbv, 1) + " ms = " + S.fmt(10 * tbv, 1) + " ms      1 division = " + S.fmt(svv, 1) + " V", W / 2, H - 6);
      var Tms = 1000 / f.value, divT = Tms / tbv, divU = U.value / svv;
      ro.set(0, S.fmt(Tms, Tms < 1 ? 3 : 2) + " ms"); ro.set(1, S.fmt(f.value, 0) + " Hz"); ro.set(2, S.fmt(U.value, 0) + " V");
      ro.set(3, S.fmt(U.value / Math.SQRT2, 1) + " V"); ro.set(4, S.fmt(2 * U.value, 0) + " V");
      var msg = "Une période occupe " + S.fmt(divT, 2) + " div ; l'amplitude occupe " + S.fmt(divU, 2) + " div.", kind = "ok";
      if (divU > 4){ msg += " Le signal dépasse l'écran : augmente la sensibilité (V/div)."; kind = "warn"; }
      else if (divU < 0.4){ msg += " Signal trop petit : diminue la sensibilité (V/div)."; kind = "warn"; }
      if (divT < 0.5){ msg += " Périodes trop serrées : diminue la base de temps (ms/div)."; kind = "warn"; }
      else if (divT > 10){ msg += " Moins d'une période visible : augmente la base de temps (ms/div)."; kind = "warn"; }
      nt.set(msg, kind);
    });
  }
});

SFA.sim({
  id: "p6-c04-transformateur", ch: "c04", tag: "Transformateur",
  titre: "Le transformateur : tensions, intensités, puissances",
  resume: "U₂/U₁ = N₂/N₁ et I₂/I₁ = N₁/N₂ : la puissance se conserve (aux pertes près).",
  but: "Règle les nombres de spires, la tension d'entrée, la résistance de la charge et le rendement. Compare les barres : la tension monte, l'intensité descend, la puissance ne dépasse jamais celle qu'on fournit.",
  aRetenir: "Transformateur idéal alimenté en alternatif : U₂/U₁ = N₂/N₁. La puissance se conserve : U₁·I₁ = U₂·I₂, donc I₂/I₁ = N₁/N₂ : si la tension est multipliée, l'intensité est divisée. Un transformateur réel a des pertes : P₂ = η·P₁ avec η < 1. Il ne fonctionne qu'en régime variable (alternatif).",
  piege: "Un transformateur ne crée pas d'énergie : si U₂ > U₁, c'est I₂ < I₁. Branché sur une pile (courant continu), il ne donne rien : le flux ne varie pas, donc pas d'induction. Modèle : tensions et intensités efficaces, charge purement résistive.",
  build: function(k, S){
    var c = k.canvas(270), g = k.canvas(130), P = S.draw.palette;
    var N1 = k.slider("Spires du primaire N₁", 100, 2000, 100, 1000, "");
    var N2 = k.slider("Spires du secondaire N₂", 50, 2000, 50, 100, "");
    var U1 = k.slider("Tension du primaire U₁ (efficace)", 10, 400, 10, 230, "V");
    var R = k.slider("Résistance de la charge R", 5, 500, 5, 50, "Ω");
    var eta = k.slider("Rendement η", 80, 100, 1, 100, "%");
    var src = k.seg("Source", [["ac", "Alternatif (prise)"], ["dc", "Continu (pile)"]], "ac");
    var ro = k.readouts(["U₂", "I₂", "I₁", "P₂ (reçue par la charge)", "P₁ (fournie)"]);
    var nt = k.note("", "ok"), tt = 0;
    var lpf = k.loop(function(dt){ tt += dt; k.redraw(); }); lpf.play();
    function ac2(){ return src.value === "ac"; }
    k.draw(function(){
      c.clear(); g.clear(); window.PH6.bg(c); var ctx = c.ctx, W = c.W, H = c.H;
      var m = N2.value / N1.value, ac = src.value === "ac", u2 = ac ? U1.value * m : 0, i2 = u2 / R.value, p2 = u2 * i2, p1 = p2 / (eta.value / 100), i1 = ac ? p1 / U1.value : 0;
      if (!ac){ i1 = U1.value / 1e9; }
      /* noyau */
      var cx = W / 2, cy = H / 2 + 6, cw = Math.max(150, Math.min(220, W - 200)), ch = 150;
      var cg = ctx.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0); cg.addColorStop(0, "#7d8795"); cg.addColorStop(0.5, "#b9c2cf"); cg.addColorStop(1, "#7d8795"); ctx.lineWidth = 22; ctx.strokeStyle = cg; ctx.strokeRect(cx - cw / 2, cy - ch / 2, cw, ch); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.strokeRect(cx - cw / 2 - 11, cy - ch / 2 - 11, cw + 22, ch + 22); ctx.strokeRect(cx - cw / 2 + 11, cy - ch / 2 + 11, cw - 22, ch - 22);
      if (ac2()){ var ph = Math.sin(tt * 2 * Math.PI * 0.8), dirF = ph >= 0 ? 1 : -1, al = Math.abs(ph); for (var q = 0; q < 8; q++){ var u = ((q / 8) + (dirF > 0 ? 1 : -1) * 0) % 1, per = 2 * (cw + ch), d0 = u * per, px, py, ang; if (d0 < cw){ px = cx - cw / 2 + d0; py = cy - ch / 2; ang = 0; } else if (d0 < cw + ch){ px = cx + cw / 2; py = cy - ch / 2 + (d0 - cw); ang = Math.PI / 2; } else if (d0 < 2 * cw + ch){ px = cx + cw / 2 - (d0 - cw - ch); py = cy + ch / 2; ang = Math.PI; } else { px = cx - cw / 2; py = cy + ch / 2 - (d0 - 2 * cw - ch); ang = -Math.PI / 2; } if (dirF < 0) ang += Math.PI; ctx.globalAlpha = 0.25 + 0.75 * al; S.draw.arrow(c, px - Math.cos(ang) * 6, py - Math.sin(ang) * 6, px + Math.cos(ang) * 6, py + Math.sin(ang) * 6, "#ffd54a", 3); ctx.globalAlpha = 1; } }
      function bob(x, n, col){
        var t = Math.max(3, Math.min(14, Math.round(n / 150)));
        ctx.strokeStyle = col; ctx.lineWidth = 3;
        for (var j = 0; j < t; j++){ var y = cy - 40 + j * 80 / (t - 1 || 1); ctx.beginPath(); ctx.ellipse(x, y, 20, 5, 0, 0, 7); ctx.stroke(); }
      }
      bob(cx - cw / 2, N1.value, P.acc); bob(cx + cw / 2, N2.value, P.red);
      S.draw.text(c, "primaire", cx - cw / 2, cy + ch / 2 - 4 + 22, {size: 12, color: P.acc}); S.draw.text(c, "N₁ = " + N1.value, cx - cw / 2, cy + ch / 2 + 40 - 10, {size: 12, color: P.acc});
      S.draw.text(c, "secondaire", cx + cw / 2, cy + ch / 2 + 18, {size: 12, color: P.red}); S.draw.text(c, "N₂ = " + N2.value, cx + cw / 2, cy + ch / 2 + 30, {size: 12, color: P.red});
      S.draw.label(c, "U₁ = " + S.fmt(U1.value, 0) + " V", Math.max(46, cx - cw / 2 - 54), cy - 20, {size: 13, color: P.acc});
      S.draw.label(c, "U₂ = " + S.fmt(u2, 1) + " V", Math.min(W - 46, cx + cw / 2 + 54), cy - 20, {size: 13, color: P.red});
      S.draw.text(c, ac ? "~" : "=", Math.max(46, cx - cw / 2 - 54), cy + 14, {size: 22, color: P.ink});
      S.draw.label(c, m > 1 ? "élévateur (U₂ > U₁)" : m < 1 ? "abaisseur (U₂ < U₁)" : "rapport 1", cx, 18, {size: 13, color: P.ink});
      ro.set(0, S.fmt(u2, 1) + " V"); ro.set(1, S.fmt(i2, 3) + " A"); ro.set(2, ac ? S.fmt(i1, 3) + " A" : "≈ 0 (régime continu)");
      ro.set(3, S.fmt(p2, 2) + " W"); ro.set(4, ac ? S.fmt(p1, 2) + " W" : "0 W");
      nt.set(ac ? "Rapport de transformation m = N₂/N₁ = " + S.fmt(m, 3) + ". I₁/I₂ = " + S.fmt(i2 > 0 ? i1 / i2 : 0, 3) + (eta.value === 100 ? " = m (transformateur idéal)." : " : les pertes augmentent I₁.") + (p2 > 10000 ? " Puissance de " + S.fmt(p2 / 1000, 0) + " kW : bien au-delà d'un transformateur de laboratoire (ordre de grandeur d'un poste de quartier) ; le calcul idéal reste valable mais l'appareil réel chaufferait." : "") : "Sur courant continu, le flux est constant : aucune tension induite au secondaire (après l'instant d'enclenchement).", ac ? (p2 > 10000 ? "warn" : "ok") : "warn");
      /* barres comparées */
      var mx = Math.max(U1.value, u2, 1), items = [["Tension", U1.value, u2, P.acc, "V"], ["Intensité", i1, i2, P.green, "A"], ["Puissance", p1, p2, P.amber, "W"]];
      var bw = (g.W - 40) / 3; S.draw.text(g, "à gauche (gris) : primaire · à droite (couleur) : secondaire", g.W / 2, 118, {size: 11.5, color: P.grey, weight: 600});
      items.forEach(function(it, j){
        var x0 = 20 + j * bw, big = Math.max(it[1], it[2], 1e-9), h1 = (it[1] / big) * 62, h2 = (it[2] / big) * 62;
        g.ctx.fillStyle = "#c5cedb"; g.ctx.fillRect(x0 + 10, 84 - h1, bw / 2 - 16, h1); g.ctx.fillStyle = it[3]; g.ctx.fillRect(x0 + bw / 2 + 2, 84 - h2, bw / 2 - 16, h2);
        S.draw.text(g, it[0], x0 + bw / 2, 100, {size: 12}); 
        S.draw.text(g, S.fmt(it[1], 2), x0 + 10 + (bw / 2 - 16) / 2, 78 - h1 - 6, {size: 12}); S.draw.text(g, S.fmt(it[2], 2), x0 + bw / 2 + 2 + (bw / 2 - 16) / 2, 78 - h2 - 6, {size: 12});
      });
    });
  }
});

SFA.sim({
  id: "p6-c04-ligne-ht", ch: "c04", tag: "Réseau",
  titre: "Pourquoi transporter l'énergie sous très haute tension",
  resume: "Pour la même puissance, élever la tension réduit l'intensité et divise les pertes par effet Joule par le carré. Défi : moins de 1 % de pertes.",
  but: "Une centrale envoie une puissance P dans une ligne de résistance R. Fais varier la tension de transport : l'intensité, l'échauffement de la ligne et la lumière de la ville changent. Lance le défi : trouve la tension qui limite les pertes à 1 %.",
  aRetenir: "Pour transporter P = U·I, l'intensité vaut I = P/U. La ligne dissipe P_perdue = R·I² = R·P²/U² : doubler U divise les pertes par 4. Voilà pourquoi on élève la tension à 150 ou 380 kV pour les longues distances, puis on l'abaisse avec des transformateurs.",
  piege: "Ce ne sont pas les volts qui chauffent la ligne mais l'intensité : les pertes dépendent de I², pas de U. Modèle simplifié : ligne monophasée, facteur de puissance 1 (le réseau réel est triphasé).",
  build: function(k, S){
    var c = k.canvas(300), g = k.canvas(220), P = S.draw.palette, Pm = window.PH6;
    var Pw = k.slider("Puissance transportée P", 1, 200, 1, 100, "MW");
    var Rl = k.slider("Résistance de la ligne R", 1, 30, 1, 10, "Ω");
    var Uk = k.slider("Tension de transport U", 10, 400, 10, 380, "kV");
    var goal = false, t = 0;
    k.button("Défi : pertes ≤ 1 %", function(){ goal = true; var p0, r0; do { p0 = 40 + Math.round(Math.random() * 16) * 10; r0 = 8 + Math.round(Math.random() * 14); } while (p0 * r0 > 1500); /* R·P ≤ 1 500 Ω·MW : 1 % atteignable avec U ≤ 400 kV */ Pw.set(p0); Rl.set(r0); Uk.set(60); }, true);
    var ro = k.readouts(["Intensité I = P/U", "Perte R·I²", "Perte relative", "Puissance reçue"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt){ t += dt; k.redraw(); }); lp.play();
    function loss(p, R, U){ var I = p * 1e6 / (U * 1e3); return R * I * I / 1e6; }
    k.draw(function(){
      c.clear(); g.clear(); Pm.bg(c, "#f4f8ff", "#e9eff7"); var ctx = c.ctx, W = c.W, H = c.H;
      var I = Pw.value * 1e6 / (Uk.value * 1e3), lo = loss(Pw.value, Rl.value, Uk.value), pc = lo / Pw.value * 100, impossible = lo >= Pw.value, heat = Math.min(1, pc / 15);
      var gy = H - 52;
      /* sol */
      ctx.fillStyle = "#cfe0cf"; ctx.fillRect(0, gy, W, H - gy); ctx.fillStyle = "#b7cdb7"; ctx.fillRect(0, gy, W, 3);
      /* barre de bilan */
      var bx = 12, bw = W - 24, by = 12;
      ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, bx, by, bw, 18, 6); ctx.fill();
      var fr = impossible ? 0 : 1 - lo / Pw.value;
      ctx.fillStyle = P.green; S.draw.rrect(c, bx, by, bw * fr, 18, 6); ctx.fill();
      if (fr < 1){ ctx.fillStyle = P.red; ctx.save(); S.draw.rrect(c, bx, by, bw, 18, 6); ctx.clip(); ctx.fillRect(bx + bw * fr, by, bw * (1 - fr), 18); ctx.restore(); }
      S.draw.text(c, "reçue par la ville : " + S.fmt(impossible ? 0 : Pw.value - lo, 1) + " MW", bx + 8, by + 9, {size: 11.5, color: "#fff", align: "left"});
      if (!impossible && pc < 12) S.draw.text(c, "", bx + bw - 6, by + 9, {size: 11, color: "#fff", align: "right"});
      /* centrale */
      var cxp = 14, cw = Math.min(78, W * 0.2);
      Pm.metal(c, cxp, gy - 56, cw, 56, 4, "#8d9bb0"); Pm.metal(c, cxp + cw * 0.62, gy - 92, 14, 40, 3, "#6f7d92");
      for (var q = 0; q < 3; q++){ var sy = gy - 100 - ((t * 24 + q * 22) % 66), a = 0.5 - ((t * 24 + q * 22) % 66) / 140; ctx.beginPath(); ctx.arc(cxp + cw * 0.62 + 7 + (66 - (t * 24 + q * 22) % 66) * -0.12, sy, 7 + ((t * 24 + q * 22) % 66) * 0.12, 0, 7); ctx.fillStyle = "rgba(120,130,145," + Math.max(0, a) + ")"; ctx.fill(); }
      S.draw.text(c, "centrale", cxp + cw / 2, gy + 14, {size: 11.5, color: P.grey});
      /* transformateurs */
      var tw = 24, xa = cxp + cw + 14, xb = W - 14 - Math.min(78, W * 0.2) - 14 - tw;
      [[xa, "↑U"], [xb, "↓U"]].forEach(function(tr){ Pm.metal(c, tr[0], gy - 34, tw, 34, 3, "#d6a24b"); S.draw.text(c, tr[1], tr[0] + tw / 2, gy - 17, {size: 11.5, color: "#5b3b05"}); });
      /* pylônes et câbles */
      var x0 = xa + tw, x1 = xb, np = 4, ph = 76, cableY = gy - ph, wire = "rgb(" + Math.round(70 + 185 * heat) + "," + Math.round(90 - 50 * heat) + "," + Math.round(120 - 90 * heat) + ")";
      var px = []; for (var i = 0; i < np; i++) px.push(x0 + 16 + (x1 - x0 - 32) * i / (np - 1));
      px.forEach(function(x){ ctx.strokeStyle = "#5a6575"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x - 9, gy); ctx.lineTo(x, cableY - 4); ctx.lineTo(x + 9, gy); ctx.moveTo(x - 6, gy - 22); ctx.lineTo(x + 6, gy - 22); ctx.moveTo(x - 12, cableY + 2); ctx.lineTo(x + 12, cableY + 2); ctx.stroke(); });
      var lw = 3 + 5 * Math.min(1, I / 4000);
      function cable(yoff, glow){
        ctx.beginPath(); ctx.moveTo(x0, gy - 28);
        for (var s2 = 0; s2 < px.length; s2++){ var xs = px[s2]; ctx.lineTo(xs, cableY + 2 + yoff); if (s2 < px.length - 1){ var xm = (xs + px[s2 + 1]) / 2; ctx.quadraticCurveTo(xm, cableY + 2 + yoff + 16, px[s2 + 1], cableY + 2 + yoff); } }
        ctx.lineTo(x1, gy - 28); ctx.strokeStyle = glow ? "rgba(255,120,40," + (0.15 + 0.5 * heat) + ")" : wire; ctx.lineWidth = glow ? lw + 10 : lw; ctx.lineJoin = "round"; ctx.setLineDash(glow ? [] : [3 + 10 / Math.max(0.3, Math.min(6, I / 600)), 3]); ctx.lineDashOffset = -t * 40; ctx.stroke(); ctx.setLineDash([]);
      }
      if (heat > 0.03) cable(0, true); cable(0, false);
      /* chaleur qui monte */
      var nh = Math.round(4 + 14 * heat);
      for (var h = 0; h < nh; h++){ var hx = x0 + 10 + ((h * 53.7) % 1000) / 1000 * (x1 - x0 - 20), hp = ((t * 0.7 + h * 0.37) % 1), hy = cableY - 6 - hp * 40; ctx.globalAlpha = (1 - hp) * Math.min(1, 0.25 + heat); S.draw.text(c, "~", hx + Math.sin(t * 3 + h) * 3, hy, {size: 15, color: P.red}); ctx.globalAlpha = 1; }
      /* ville */
      var vw = Math.min(78, W * 0.2), vx = W - 14 - vw, lit = impossible ? 0 : Math.max(0, 1 - lo / Pw.value), rng = [0.2, 0.7, 0.4, 0.9, 0.1, 0.6, 0.3, 0.8, 0.5, 0.95, 0.15, 0.55];
      [[0, 46], [vw * 0.36, 62], [vw * 0.68, 38]].forEach(function(bd, bi){ ctx.fillStyle = "#9aa8bd"; ctx.fillRect(vx + bd[0], gy - bd[1], vw * 0.3, bd[1]);
        for (var wy = 0; wy < Math.floor(bd[1] / 12) ; wy++) for (var wx = 0; wx < 2; wx++){ var on = rng[(bi * 4 + wy * 2 + wx) % 12] < lit; ctx.fillStyle = on ? "#ffe27a" : "#6c7a90"; ctx.fillRect(vx + bd[0] + 4 + wx * vw * 0.13, gy - bd[1] + 5 + wy * 12, vw * 0.1, 7); } });
      S.draw.text(c, "ville", vx + vw / 2, gy + 14, {size: 11.5, color: P.grey});
      S.draw.label(c, "U = " + S.fmt(Uk.value, 0) + " kV · I = " + S.fmt(I, 0) + " A", (x0 + x1) / 2, cableY - 46, {color: P.ink, size: 12});
      S.draw.text(c, impossible ? "la ligne dissiperait tout !" : "chaleur perdue : " + S.fmt(lo, 2) + " MW", (x0 + x1) / 2, gy + 14, {size: 12, color: P.red});
      ro.set(0, S.fmt(I, 0) + " A"); ro.set(1, impossible ? "> P" : S.fmt(lo, 2) + " MW"); ro.set(2, impossible ? "> 100 %" : S.fmt(pc, 2) + " %"); ro.set(3, impossible ? "0 MW" : S.fmt(Pw.value - lo, 1) + " MW");
      if (goal){ var ok = !impossible && pc <= 1; nt.set("<b>Défi :</b> avec P = " + Pw.value + " MW et R = " + Rl.value + " Ω, règle U pour que les pertes ne dépassent pas 1 %. " + (ok ? "Réussi : " + S.fmt(pc, 2) + " % à " + Uk.value + " kV." : "Actuellement : " + (impossible ? "ligne impossible" : S.fmt(pc, 1) + " %") + ". Rappel : pertes ∝ 1/U²."), ok ? "ok" : "warn"); }
      else nt.set(impossible ? "Avec ces valeurs, la ligne dissiperait plus que la puissance envoyée : le transport est impossible. Augmente la tension !" : pc > 10 ? "Plus de 10 % de pertes : réseau très peu rentable. Augmente U." : "Les pertes sont raisonnables.", impossible ? "bad" : pc > 10 ? "warn" : "ok");
      /* graphe */
      var ymax = 30, ax = S.draw.axes(g, {x0: 0, x1: 400, y0: 0, y1: ymax, xl: "U (kV)", yl: "pertes (%)", l: 54, t: 22, stepX: 100, stepY: 10});
      S.draw.fn(g, ax, function(U){ return U < 5 ? NaN : Math.min(100, Rl.value * Pw.value * 1e6 / Math.pow(U * 1e3, 2) * 100); }, P.red, 3);
      if (goal) S.draw.line(g, ax.L, ax.Y(1), ax.R, ax.Y(1), P.green, 1.6, [5, 4]);
      S.draw.dot(g, ax.X(Uk.value), ax.Y(Math.min(ymax, pc)), 7, P.ink);
      if (pc > ymax) S.draw.label(g, "hors échelle (" + (impossible ? ">100" : S.fmt(pc, 0)) + " %)", ax.X(Uk.value) + 8, ax.Y(ymax) + 14, {align: "left", color: P.ink, size: 11.5});
    });
  }
});

SFA.sim({
  id: "p6-c04-redressement", ch: "c04", tag: "Niche · Électronique",
  titre: "Redresser et lisser : du réseau au continu",
  resume: "Diode, pont de diodes, condensateur : le circuit et l'oscilloscope montrent comment l'alternatif devient (presque) continu.",
  but: "Regarde le circuit : les diodes qui conduisent s'allument et le courant circule dans la boucle active. L'oscilloscope trace en ralenti la tension d'entrée u<sub>e</sub> (jaune) et la tension de sortie u<sub>s</sub> aux bornes de R (verte). Choisis une diode ou un pont de 4 diodes, ajoute le condensateur et vois l'ondulation diminuer quand C ou R augmentent. Glisse sur l'écran pour choisir un instant.",
  aRetenir: "Une diode ne laisse passer le courant que dans un sens. Avec une diode, on ne garde que les alternances positives (valeur moyenne U<sub>max</sub>/π) ; avec un pont de 4 diodes, deux diodes conduisent à chaque alternance et la charge reçoit toujours le courant dans le même sens (valeur moyenne 2·U<sub>max</sub>/π). Un condensateur en parallèle sur la charge se recharge au sommet de chaque alternance et se décharge dans R entre deux sommets : plus R·C est grand devant la période, plus la tension est lisse.",
  piege: "Redressé ne veut pas dire continu : la tension reste pulsée. Et la valeur moyenne d'un signal redressé n'est pas U<sub>eff</sub>. Modèle : diodes idéales (en vrai, chute d'environ 0,6 à 0,7 V par diode passante), source de 50 Hz sans résistance interne.",
  build: function(k, S){
    var D = LABC, c = k.canvas(510, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 214 + 10 + 206 + 10 : 10 + 60 + 10 + 212 + 10 + 214 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var Um = k.slider("Tension maximale U<sub>max</sub>", 5, 20, 1, 12, "V", stop);
    var type = k.seg("Redressement", [["none", "Aucun"], ["half", "Une diode (simple alternance)"], ["full", "Pont de 4 diodes"]], "full", stop);
    var lis = k.toggle("Condensateur de lissage", true, stop);
    var C = k.slider("Capacité C", 100, 5000, 100, 1000, "µF", stop);
    var R = k.slider("Charge R", 50, 500, 10, 100, "Ω", stop);
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; apply(SEQ[0]); });
    var ro = k.readouts(["Valeur moyenne (sortie)", "Ondulation (max − min)", "Constante de temps τ = R·C", "Période de u<sub>e</sub>"]);
    var nt = k.note("", "");
    var f = 50, Tp = 1 / f, dt = 5e-5, tw = 3 * Tp, SLOW = 6.5;   /* 60 ms de signal balayés en 6,5 s */
    var st = {T:0, cur:0, scrub:false, held:0, di:0, dt:0}, G = null, data = null, key = "";
    var SEQ = [["none", false, 1000], ["half", false, 1000], ["full", false, 1000], ["full", true, 1000]];   /* démo : aucun → une diode → pont → pont + condensateur */
    function apply(q){ type.set(q[0]); lis.set(q[1]); C.set(q[2]); }
    apply(SEQ[0]);
    function compute(){
      var kk = [Um.value, type.value, lis.value, C.value, R.value].join("|"); if (kk === key && data) return data; key = kk;
      var tau = R.value * C.value * 1e-6, vc = 0, warm = 12 * Tp, steps = Math.round((warm + tw) / dt), pts = [], ins = [], cd = [], sum = 0, cnt = 0, mn = 1e9, mx = -1e9, ty = type.value;
      function rect(u){ return ty === "half" ? Math.max(u, 0) : ty === "full" ? Math.abs(u) : u; }
      for (var i = 0; i <= steps; i++){
        var t = i * dt, u = Um.value * Math.sin(2 * Math.PI * f * t), r = rect(u), out, on;
        if (lis.value && ty !== "none"){ if (r >= vc){ vc = r; on = r > 0.01; } else { vc *= Math.exp(-dt / tau); on = false; } out = vc; } else { out = r; on = ty === "none" ? true : r > 0.01; }
        if (t >= warm){ pts.push(out); ins.push(u); cd.push(on); if (t >= warm + 2 * Tp){ sum += out; cnt++; mn = Math.min(mn, out); mx = Math.max(mx, out); } }
      }
      data = {pts:pts, ins:ins, cd:cd, mean:sum / cnt, mn:mn, mx:mx, tau:tau}; return data;
    }
    c.pointer(function(tp, p){
      if (!G) return;
      var inS = p.x >= G.sl && p.x <= G.sr && p.y >= G.oy && p.y <= G.oy + G.oh;
      if (tp === "move"){ c.cv.style.cursor = inS ? "ew-resize" : "default"; return; }
      if (tp === "down" && inS){ demo.stop(); st.scrub = true; }
      if ((tp === "down" || tp === "drag") && st.scrub){ st.cur = D.clamp((p.x - G.sl) / (G.sr - G.sl), 0, 1); st.held = 0; render(); }
      if (tp === "up"){ st.scrub = false; st.held = 0.001; }
    });
    /* diode : triangle + barre, orientée de a vers b ; allumée si elle conduit */
    function diode(ctx, x, y, ang, on, lab){
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      if (on){ D.glow(ctx, 0, 0, 20, "#ffd27a", 0.75); }
      ctx.fillStyle = on ? "#f4c542" : "#eef1f5"; ctx.strokeStyle = on ? "#9a5a08" : "#5f6b7a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(-8, 9); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(9, -10); ctx.lineTo(9, 10); ctx.stroke(); ctx.restore();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, d = compute(), ty = type.value, i;
      var n = d.pts.length, j = Math.min(n - 1, Math.round(st.cur * (n - 1))), u = d.ins[j], uo = d.pts[j], on = d.cd[j], smooth = lis.value && ty !== "none";
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, cy0 = 10 + ch + 10, chh = mob ? 214 : 212, oy = cy0 + chh + 10, oh = H - oy - 10;
      /* ---- circuit ---- */
      D.card(ctx, 10, cy0, W - 20, chh, {fill:"rgba(255,255,255,.92)"});
      var yT = cy0 + 40, yB = cy0 + chh - 30, ym = (yT + yB) / 2, cw = W - 20;
      var xa = 10 + cw * (mob ? 0.11 : 0.09), xb = 10 + cw * (mob ? 0.43 : 0.37), xC = 10 + cw * (mob ? 0.6 : 0.56), xR = 10 + cw * (mob ? 0.74 : 0.71), xM = 10 + cw * 0.93;
      var WIRE = "#3a4656", HOT = "#c26a0c";
      function wire(pts, hot){ D.line(ctx, pts, hot ? HOT : WIRE, hot ? 3 : 2.2); }
      var pos = u >= 0, cond = ty !== "none" && on;
      /* chemins du courant (sens conventionnel) pour les grains qui circulent */
      var path = null, pathC = null;
      if (ty === "full"){
        /* pont en échelle : branche gauche (xa) et droite (xb), source entre les deux, rails + (haut) et − (bas) */
        var m1 = [xa, ym], m2 = [xb, ym];
        wire([[xa, yT], [xR, yT]], cond); wire([[xa, yB], [xR, yB]], cond);
        wire([[xa, yT], [xa, yB]], false); wire([[xb, yT], [xb, yB]], false);
        var sx = (xa + xb) / 2, sr = Math.min(18, (xb - xa) * 0.18);
        wire([m1, [sx - sr, ym]], cond); wire([[sx + sr, ym], m2], cond);
        D.ball(ctx, xa, ym, 3.5, WIRE); D.ball(ctx, xb, ym, 3.5, WIRE);
        var dU = (yT + ym) / 2, dL = (ym + yB) / 2;
        diode(ctx, xa, dU, -Math.PI / 2, cond && pos, null); diode(ctx, xa, dL, -Math.PI / 2, cond && !pos, null);
        diode(ctx, xb, dU, -Math.PI / 2, cond && !pos, null); diode(ctx, xb, dL, -Math.PI / 2, cond && pos, null);
        [[xa, dU, "D₁"], [xa, dL, "D₃"], [xb, dU, "D₂"], [xb, dL, "D₄"]].forEach(function(q){ var lit = cond && ((q[2] === "D₁" || q[2] === "D₄") ? pos : !pos); D.T(ctx, q[2], q[0] - 14, q[1], {s:11, w:800, c:lit ? "#9a5a08" : D.MUT, a:"right", halo:"#ffffff"}); });
        /* source alternative */
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sx, ym, sr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); for (i = 0; i <= 20; i++){ var xx = sx - sr * 0.55 + i * sr * 0.055, yy = ym - sr * 0.3 * Math.sin(i / 20 * 6.2832); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
        D.T(ctx, "u_e", sx, ym - sr - 11, {s:12, w:800, c:D.BLUE, halo:"#ffffff"});
        if (cond) path = pos ? [[sx - sr, ym], m1, [xa, yT], [xR, yT], [xR, yB], [xb, yB], m2, [sx + sr, ym]] : [[sx + sr, ym], m2, [xb, yT], [xR, yT], [xR, yB], [xa, yB], m1, [sx - sr, ym]];
      } else {
        /* source verticale à gauche, diode éventuelle sur le rail du haut */
        var sxx = xa, srr = 18;
        wire([[sxx, yT], [sxx, ym - srr]], cond || ty === "none"); wire([[sxx, ym + srr], [sxx, yB]], cond || ty === "none");
        if (ty === "half"){ var xd = (xa + xC) / 2 - 10; wire([[sxx, yT], [xd - 10, yT]], cond); wire([[xd + 10, yT], [xR, yT]], cond); diode(ctx, xd, yT, 0, cond, null); D.T(ctx, "D", xd, yT + 19, {s:11, w:800, c:cond ? "#9a5a08" : D.MUT}); }
        else wire([[sxx, yT], [xR, yT]], true);
        wire([[sxx, yB], [xR, yB]], cond || ty === "none");
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sxx, ym, srr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); for (i = 0; i <= 20; i++){ var x2 = sxx - srr * 0.55 + i * srr * 0.055, y2 = ym - srr * 0.3 * Math.sin(i / 20 * 6.2832); if (i) ctx.lineTo(x2, y2); else ctx.moveTo(x2, y2); } ctx.stroke();
        D.T(ctx, "u_e", sxx + srr + 8, ym, {s:12, w:800, c:D.BLUE, a:"left", halo:"#ffffff"});
        if (ty === "none" || cond){ var fw = [[sxx, ym - srr], [sxx, yT], [xR, yT], [xR, yB], [sxx, yB], [sxx, ym + srr]]; path = ty === "none" && !pos ? fw.slice().reverse() : fw; }
      }
      /* condensateur (si présent) et charge R */
      if (smooth){
        wire([[xC, yT], [xC, ym - 6]], false); wire([[xC, ym + 6], [xC, yB]], false);
        [[-1, "#c8372d"], [1, D.BLUE]].forEach(function(q){ var yy = ym + q[0] * 6; ctx.fillStyle = D.lin(ctx, 0, yy - 3, 0, yy + 3, [[0, "#8f9aa6"], [0.5, "#e4e9ee"], [1, "#6d7884"]]); ctx.fillRect(xC - 18, yy - 2.5, 36, 5); });
        D.T(ctx, "C", xC - 24, ym - 9, {s:12, w:800, c:D.INK, a:"right"}); if (!mob) D.T(ctx, S.fmt(C.value, 0) + " µF", xC - 24, ym + 9, {s:11, w:700, c:D.MUT, a:"right"});
        if (!cond && ty !== "none") pathC = [[xC, ym - 6], [xC, yT], [xR, yT], [xR, yB], [xC, yB], [xC, ym + 6]];
      }
      var hotR = cond || ty === "none" || !!pathC; wire([[xR, yT], [xR, ym - 22]], hotR); wire([[xR, ym + 22], [xR, yB]], hotR);
      ctx.fillStyle = "#ffffff"; D.rr(ctx, xR - 9, ym - 22, 18, 44, 3); ctx.fill(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.stroke();
      D.T(ctx, "R", xR + 15, ym - (mob ? 0 : 9), {s:12, w:800, c:D.INK, a:"left"}); if (!mob) D.T(ctx, S.fmt(R.value, 0) + " Ω", xR + 15, ym + 9, {s:11, w:700, c:D.MUT, a:"left"});
      if (pathC){ wire([[xC, yT], [xR, yT]], true); wire([[xC, yB], [xR, yB]], true); }
      /* grains de courant */
      var gp = path || pathC, spd = path ? 0.55 : 0.3;
      if (gp){ for (i = 0; i < 7; i++){ var pp = D.along(gp, (st.T * spd + i / 7) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pp[0], pp[1], 3.2, 0, 6.2832); ctx.fill(); } }
      /* voltmètre aux bornes de R */
      var vw = mob ? 54 : 66, vx = Math.min(xM - vw / 2, W - 16 - vw), vh = 48;
      if (!mob || true){ D.box(ctx, vx, ym - vh / 2, vw, vh, "#e9edf2", 7); D.lcd(ctx, vx + 5, ym - vh / 2 + 6, vw - 10, 22, S.fmt(uo, 1), 13); D.T(ctx, "u_s (V)", vx + vw / 2, ym + vh / 2 - 9, {s:11, w:800, c:D.MUT}); }
      D.line(ctx, [[xR, yT], [vx + vw / 2, yT], [vx + vw / 2, ym - vh / 2]], "rgba(58,70,86,.55)", 1.3); D.line(ctx, [[xR, yB], [vx + vw / 2, yB], [vx + vw / 2, ym + vh / 2]], "rgba(58,70,86,.55)", 1.3);
      /* état */
      var stTxt = ty === "none" ? "pas de diode : la charge reçoit l'alternatif" : on ? (ty === "full" ? (pos ? "D₁ et D₄ conduisent" : "D₂ et D₃ conduisent") : "la diode conduit") : smooth ? (ty === "half" ? "diode bloquée : C alimente R" : "diodes bloquées : C alimente R") : ty === "half" ? "diode bloquée : u_s = 0" : "diodes bloquées";
      D.T(ctx, stTxt, 22, cy0 + 16, {s:12, w:800, c:on && ty !== "none" ? "#9a5a08" : smooth && !on ? D.BLUE : D.MUT, a:"left"});
      /* ---- oscilloscope ---- */
      var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, 10, oy, W - 20, oh, 10); ctx.fillStyle = "#18222c"; ctx.fill(); ctx.restore();
      if (dkS){ D.rr(ctx, 10.5, oy + 0.5, W - 21, oh - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
      var sl = 10 + 40, sr2 = W - 22, stp = oy + (mob ? 42 : 30), sb = oy + oh - 24, ymax = Um.value * 1.2, Ys = function(v){ return (stp + sb) / 2 - v / ymax * (sb - stp) / 2; }, Xs = function(f0){ return sl + f0 * (sr2 - sl); };
      G = {sl:sl, sr:sr2, oy:oy, oh:oh};
      ctx.strokeStyle = "rgba(160,220,190,.12)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 12; i++){ var gx = Math.round(Xs(i / 12)) + 0.5; ctx.moveTo(gx, stp); ctx.lineTo(gx, sb); } for (i = 0; i <= 4; i++){ var gy = Math.round(stp + (sb - stp) * i / 4) + 0.5; ctx.moveTo(sl, gy); ctx.lineTo(sr2, gy); } ctx.stroke();
      ctx.strokeStyle = "rgba(160,220,190,.28)"; ctx.beginPath(); ctx.moveTo(sl, Math.round(Ys(0)) + 0.5); ctx.lineTo(sr2, Math.round(Ys(0)) + 0.5); ctx.stroke();
      D.T(ctx, mob ? "oscilloscope (ralenti, 3 périodes)" : "oscilloscope (ralenti)", 22, oy + 13, {s:11, w:800, c:"#9fd8b8", a:"left"});
      /* légende avec échantillons de trait */
      var lgy = mob ? oy + 29 : oy + 13, mTxt = "moyenne " + S.fmt(d.mean, 1) + " V", lgw = 3 * 36 + D.tw(ctx, "u_e (entrée)", 11, 800) + D.tw(ctx, "u_s (sortie)", 11, 800) + D.tw(ctx, mTxt, 11, 800), lgx = mob ? 22 : W - 22 - lgw;
      function lg(x, col, dash, w, txt){ D.line(ctx, [[x, lgy], [x + 18, lgy]], col, w, dash); return 24 + D.T(ctx, txt, x + 23, lgy, {s:11, w:800, c:col, a:"left"}) + 12; }
      lgx += lg(lgx, "#f4d35e", [5, 3], 1.8, "u_e (entrée)"); lgx += lg(lgx, "#7dffb0", null, 2.4, "u_s (sortie)"); lg(lgx, "#ff9a88", [6, 4], 1.4, "moyenne " + S.fmt(d.mean, 1) + " V");
      [Um.value, 0, -Um.value].forEach(function(v){ D.T(ctx, S.fmt(v, 0) + " V", sl - 6, Ys(v), {s:11, w:700, c:"#9fd8b8", a:"right"}); });
      for (i = 0; i <= 3; i++) D.T(ctx, (i * 20) + (i === 3 ? " ms" : ""), Xs(i / 3), sb + 12, {s:11, w:700, c:"#9fd8b8", a:i === 3 ? "right" : "center"});
      ctx.save(); ctx.beginPath(); ctx.rect(sl, stp - 4, sr2 - sl, sb - stp + 8); ctx.clip();
      /* trace déjà balayée (vive) et reste de la trace précédente (pâle) */
      function trace(arr, col, a0, a1, w, glow, dash){ ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); if (glow){ ctx.shadowColor = col; ctx.shadowBlur = 6; } ctx.beginPath(); var i0 = Math.round(a0 * (n - 1)), i1 = Math.round(a1 * (n - 1)), stepI = 1; for (var q = i0; q <= i1; q += stepI){ var x = Xs(q / (n - 1)), y = Ys(arr[q]); if (q === i0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } if (i1 > i0){ ctx.lineTo(Xs(i1 / (n - 1)), Ys(arr[i1])); } ctx.stroke(); ctx.shadowBlur = 0; ctx.setLineDash([]); }
      ctx.globalAlpha = 0.3; trace(d.ins, "#f4d35e", st.cur, 1, 1.6, false, [5, 3]); trace(d.pts, "#7dffb0", st.cur, 1, 2, false); ctx.globalAlpha = 1;
      trace(d.ins, "#f4d35e", 0, st.cur, 1.6, false, [5, 3]); trace(d.pts, "#7dffb0", 0, st.cur, 2.4, true);
      /* valeur moyenne */
      ctx.strokeStyle = "rgba(255,154,136,.8)"; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(sl, Ys(d.mean)); ctx.lineTo(sr2, Ys(d.mean)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      var hx = Xs(st.cur); ctx.strokeStyle = "rgba(230,240,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, stp); ctx.lineTo(hx, sb); ctx.stroke();
      D.ball(ctx, hx, Ys(u), 3.5, "#f4d35e"); D.ball(ctx, hx, Ys(uo), 4.5, "#7dffb0");
      ctx._raw = raw0;
      /* ---- carte du haut ---- */
      var ripple = d.mx - d.mn, sub = ty === "none" ? "aucune diode : alternatif, valeur moyenne nulle" : (ty === "full" ? "pont de 4 diodes" : "une diode") + (smooth ? " + condensateur · ondulation " + S.fmt(ripple, 1) + " V" : " · tension redressée, pulsée");
      D.head(ctx, 10, 10, W - 20, ch, "U_{moy} = " + S.fmt(d.mean, 1) + " V", mob ? sub.replace("pont de 4 diodes", "pont").replace(" · tension redressée, pulsée", " · pulsée") : sub, {bs:mob ? 22 : 24, ss:mob ? 11.5 : 13});
      if (!mob && fitR("U_{moy} = " + S.fmt(d.mean, 1) + " V", 24, sub, 13, "U_{max} = 20 V")) D.T(ctx, "U_{max} = " + S.fmt(Um.value, 0) + " V", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:D.BLUE});
      var th = ty === "half" ? Um.value / Math.PI : ty === "full" ? 2 * Um.value / Math.PI : 0;
      ro.set(0, S.fmt(d.mean, 2) + " V" + (!smooth ? " (théorie : " + S.fmt(th, 2) + " V)" : "")); ro.set(1, S.fmt(ripple, 2) + " V"); ro.set(2, S.fmt(d.tau * 1000, 0) + " ms"); ro.set(3, "20 ms");
      nt.set(ty === "none" ? "Sans diode, u<sub>s</sub> = u<sub>e</sub> : la valeur moyenne est nulle (autant de positif que de négatif)."
        : !smooth ? (ty === "half" ? "Une seule alternance sur deux passe : valeur moyenne U<sub>max</sub>/π = " + S.fmt(th, 2) + " V." : "Les deux alternances passent, toujours dans le même sens dans R : valeur moyenne 2·U<sub>max</sub>/π = " + S.fmt(th, 2) + " V. Ajoute le condensateur pour lisser.")
        : "τ = R·C = " + S.fmt(d.tau * 1000, 0) + " ms, à comparer à l'intervalle entre deux recharges (" + (ty === "full" ? "10" : "20") + " ms) : ondulation de " + S.fmt(ripple, 2) + " V. Augmente C ou R pour lisser davantage.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dtt){
      st.T += dtt;
      if (st.held > 0){ st.held += dtt; if (st.held > 2.5) st.held = 0; }
      if (!st.scrub && st.held === 0){ st.cur += dtt / SLOW; if (st.cur > 1){ st.cur = 0; if (demo.on){ st.dt++; if (st.dt >= 1){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; apply(SEQ[st.di]); } } } }
      render();
    });
    lp.play();
  }
});
